// Read the public official Naver Clip profile; never download or re-host video.
const { chromium } = require('playwright');
const fs = require('node:fs');
const OUT = '_data/naver_clips.json';
const PROFILE = 'https://clip.naver.com/@yakson17';
const SOURCE = 'H-m_CRYDAbjo9FPJ2KAv';
// Naver renders recent uploads as relative text (e.g. "9시간 전").
// Use the same Korean calendar for both the page and timestamp conversion.
const KST_DATE = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'});
const kstDate = t => KST_DATE.format(new Date(t));
function parsePublishedDate(label, now, knownDate) {
  const text = label.trim();
  const absolute = text.match(/^(\d{4})\.\s*(\d{1,2})\.\s*(\d{1,2})\.?$/);
  if (absolute) {
    const date = [absolute[1], absolute[2].padStart(2,'0'), absolute[3].padStart(2,'0')].join('-');
    const parsed = new Date(date + 'T00:00:00Z');
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0,10)!==date || date>kstDate(now)) throw Error('Invalid absolute clip date: '+text);
    return date;
  }
  if (text==='오늘' || text==='방금 전') return kstDate(now);
  if (text==='어제') return kstDate(now-86400000);
  const relative = text.match(/^(\d+)\s*(초|분|시간|일)\s*전$/);
  if (!relative) throw Error('Unrecognized clip date format: '+text);
  const unit = {초:1000,분:60000,시간:3600000,일:86400000}[relative[2]];
  const n = Number(relative[1]);
  // The displayed age is rounded down. Only infer a date if the whole
  // possible time interval falls within the same Korean calendar day.
  const earliest = kstDate(now-(n+1)*unit+1);
  const latest = kstDate(now-n*unit);
  if (earliest===latest) return latest;
  if (knownDate && knownDate>=earliest && knownDate<=latest) return knownDate;
  throw Error('Clip publication day is ambiguous near midnight: '+text+'; retain last verified list');
}
function testDates() {
  const assert = require('node:assert/strict');
  const now = Date.parse('2026-12-31T06:30:00Z');
  assert.equal(parsePublishedDate('9시간 전',now),'2026-12-31');
  assert.equal(parsePublishedDate('2026.12.11.',now),'2026-12-11');
  assert.equal(parsePublishedDate('어제',now),'2026-12-30');
  assert.throws(()=>parsePublishedDate('15시간 전',now), /ambiguous/);
  assert.equal(parsePublishedDate('15시간 전',now,'2026-12-31'),'2026-12-31');
}
testDates();
function validate(rows) {
  if (rows.length !== 3 || new Set(rows.map(x=>x.id)).size !== 3) throw Error('Expected three unique official clips');
  if (rows.some(x=>!(/^[A-F0-9]{36}$/.test(x.id)) || !(/^\d{4}-\d{2}-\d{2}$/.test(x.date)) || !x.title || x.title.length>150 || /[<>{}]/.test(x.title))) throw Error('Unexpected video metadata');
  if (rows.some((x,i)=>i>0&&x.date>rows[i-1].date)) throw Error('Unexpected order; retain last verified list');
  return rows;
}
async function collect(browser) {
  const p = await browser.newPage({viewport:{width:1280,height:900}, timezoneId:'Asia/Seoul', locale:'ko-KR'});
  try {
    const resp=await p.goto(PROFILE,{waitUntil:'domcontentloaded',timeout:30000});
    if (!resp?.ok() || new URL(p.url()).origin !== 'https://clip.naver.com' || new URL(p.url()).pathname !== '/@yakson17') throw Error('Unexpected profile response');
    await p.locator('button[data-nlog-area="list_contents.content"] [data-trailer-media-id]').first().waitFor({timeout:15000});
    const rows=await p.evaluate((source)=>{
      const list=[];
      for(const b of document.querySelectorAll('button[data-nlog-area="list_contents.content"]')){
        let m;try{m=JSON.parse(b.getAttribute('data-nlog-params')||'');}catch{continue;}
        const id=b.querySelector('[data-trailer-media-id]')?.getAttribute('data-trailer-media-id');
        if(m.content_type!=='short_form'||m.content_id_origin!=='media_id'||m.content_source0!==source||m.content_id!==id)continue;
        if(!Number.isInteger(m.rank)||m.rank<1)continue;
        const caption=(b.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim();
        const title=(caption.match(/^.{1,145}?[.?!](?=\s|$)/u)?.[0]||caption.split(' #')[0].slice(0,100)).trim();
        const dateLabel=b.innerText.trim().split(/\r?\n/).at(-1)?.trim();
        list.push({rank:m.rank,id,title,dateLabel});
      }
      return list.sort((a,b)=>a.rank-b.rank).slice(0,3);
    }, SOURCE);
    if(rows.some((x,i)=>x.rank!==i+1))throw Error('Profile first three items are not all validated public videos');
    const known=new Map(JSON.parse(fs.readFileSync(OUT,'utf8')).map(row=>[row.id,row.date]));
    const now=Date.now();
    return validate(rows.map(({id,title,dateLabel})=>({id,title,date:parsePublishedDate(dateLabel||'',now,known.get(id))})));
  } finally {await p.close();}
}
async function verifyPlayers(browser, rows) {
  for(const item of rows){
    const p=await browser.newPage();
    try{
      const url='https://clip-viewer.naver.com/oembed/?seedMediaId='+item.id+'&mediaType=SHORT_FORM&serviceType=CLIP';
      const response=await p.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
      if(!response?.ok()||new URL(p.url()).hostname!=='clip-viewer.naver.com')throw Error('Clip player endpoint failure: '+item.id);
      // Ensure the real player is rendered, not a plain HTTP or JS-disabled page.
      await p.locator('video, [role="button"][aria-label*="재생"], button[aria-label*="재생"]').first().waitFor({state:'attached',timeout:20000});
      console.log('Player loaded:',item.id);
    }finally{await p.close();}
  }
}
(async()=>{
 const browser=await chromium.launch();
 try{
   const rows=await collect(browser);
   await verifyPlayers(browser,rows);
   const content=JSON.stringify(rows,null,2)+'\n';
   if(!process.argv.includes('--probe')){
     const tmp=OUT+'.tmp';fs.writeFileSync(tmp,content);fs.renameSync(tmp,OUT);
   }
   console.log('VERIFIED CLIPS:',JSON.stringify(rows));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});

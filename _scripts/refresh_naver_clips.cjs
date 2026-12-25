// Read the public official Naver Clip profile; never download or re-host video.
const { chromium } = require('playwright');
const fs = require('node:fs');
const OUT = '_data/naver_clips.json';
const PROFILE = 'https://clip.naver.com/@yakson17';
const SOURCE = 'H-m_CRYDAbjo9FPJ2KAv';
function validate(rows) {
  if (rows.length !== 3 || new Set(rows.map(x=>x.id)).size !== 3) throw Error('Expected three unique official clips');
  if (rows.some(x=>!(/^[A-F0-9]{36}$/.test(x.id)) || !(/^\d{4}-\d{2}-\d{2}$/.test(x.date)) || !x.title || x.title.length>150 || /[<>{}]/.test(x.title))) throw Error('Unexpected video metadata');
  if (rows.some((x,i)=>i>0&&x.date>rows[i-1].date)) throw Error('Unexpected order; retain last verified list');
  return rows;
}
async function collect(browser) {
  const p = await browser.newPage({viewport:{width:1280,height:900}});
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
        const match=b.innerText.match(/\b(\d{4})\.(\d{2})\.(\d{2})\./);
        if(!match)continue;
        list.push({rank:m.rank,id,title,date:match.slice(1).join('-')});
      }
      return list.sort((a,b)=>a.rank-b.rank).slice(0,3);
    }, SOURCE);
    if(rows.some((x,i)=>x.rank!==i+1))throw Error('Profile first three items are not all validated public videos');
    return validate(rows.map(({id,title,date})=>({id,title,date})));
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

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const base = 'https://yaksonclinic.github.io/yakson-suwon-site/';
const endpoint = 'https://yaksonclinic.goatcounter.com/count';
const site = path.resolve('_site');
(async () => {
  const browser = await chromium.launch();
  try {
    for (const width of [390, 1280]) {
      const context = await browser.newContext({viewport:{width,height:900},
        userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'});
      await context.addInitScript(() => {
        Object.defineProperty(navigator, 'webdriver', {get: () => false});
        // Prevent actual phone calls/external navigation, but leave click capture intact.
        window.addEventListener('click', e => {
          const a = e.target.closest?.('a[href]');
          if (a && (a.href.startsWith('tel:') || a.origin !== location.origin)) e.preventDefault();
        });
      });
      const captured = [];
      await context.route('**/*', async route => {
        const req = route.request();
        const u = new URL(req.url());
        if (req.url().startsWith(endpoint + '?')) {
          const headers = await req.allHeaders();
          assert(!headers.referer, 'Analytics must not send HTTP Referer');
          assert(!headers.cookie, 'Analytics must not send cookies');
          assert.deepEqual([...u.searchParams.keys()].sort(), ['e','p','r','t']);
          captured.push(Object.fromEntries(u.searchParams));
          return route.fulfill({status:204, headers:{'cache-control':'no-store'}});
        }
        if (req.url().startsWith(base)) {
          let relative = decodeURIComponent(u.pathname.slice('/yakson-suwon-site/'.length));
          if (!relative || relative.endsWith('/')) relative += 'index.html';
          const file = path.resolve(site, relative);
          if (file.startsWith(site + path.sep) && fs.existsSync(file) && fs.statSync(file).isFile())
            return route.fulfill({path:file});
          return route.fulfill({status:404, body:'Not found'});
        }
        return route.fulfill({status:200, body:''});
      });
      const page = await context.newPage();
      async function waitEvent(action, p, e = '1') {
        const pending = page.waitForRequest(r => {
          if (!r.url().startsWith(endpoint + '?')) return false;
          const q = new URL(r.url()).searchParams;
          return q.get('p') === p && q.get('e') === e;
        });
        await action();
        await pending;
      }
      await waitEvent(() => page.goto(base + '?private-search=DO_NOT_SEND'), '/', '0');
      await waitEvent(() => page.locator('#site-nav .nav-call').click(), 'consult-click');
      await waitEvent(() => page.locator('.mobile-bottom-bar .bar-place').dispatchEvent('click'), 'place-click');
      await waitEvent(() => page.goto(base + 'symptom-check/'), '/symptom-check/', '0');
      await waitEvent(() => page.locator('input[name="topic"][value="digestive"]').check(), 'check-start');
      await page.locator('input[name="duration"]').first().check();
      await page.locator('input[name="impact"]').first().check();
      await waitEvent(() => page.locator('.check-submit').click(), 'check-complete');
      assert(await page.locator('#symptom-check-result').isVisible());
      await waitEvent(() => page.goto(base + 'symptom-check/autonomic/?private=DO_NOT_SEND'), '/symptom-check/', '0');
      for (let i=0;i<5;i++) {
        const input = page.locator('.topic-step:visible input').first();
        if (i === 0) await waitEvent(() => input.check(), 'check-start');
        else await input.check();
        if (i === 4) await waitEvent(() => page.locator('#topic-next').click(), 'check-complete');
        else await page.locator('#topic-next').click();
      }
      assert(await page.locator('#topic-result').isVisible());
      await waitEvent(() => page.locator('#topic-result a[href^="tel:"]').click(), 'consult-click');
      await waitEvent(() => page.goto(base+'symptom-check/fatigue/'), '/symptom-check/', '0');
      for(let i=0;i<5;i++) {
        const input = page.locator('.fatigue-step:visible input').first();
        if (i===0) await waitEvent(() => input.check(), 'check-start');
        else await input.check();
        if (i===4) await waitEvent(() => page.locator('#fatigue-next').click(), 'check-complete');
        else await page.locator('#fatigue-next').click();
      }
      assert(await page.locator('#fatigue-result').isVisible());
      await page.locator('#analytics-optout').click();
      const before = captured.length;
      await page.goto(base);
      await page.locator('#site-nav .nav-call').click();
      await page.waitForTimeout(150);
      assert.equal(captured.length,before,'Opt-out must suppress requests across pages');
      for (const q of captured) {
        assert(!JSON.stringify(q).includes('DO_NOT_SEND'));
        assert(!JSON.stringify(q).includes('autonomic'));
        assert(!JSON.stringify(q).includes('fatigue'));
        assert(!JSON.stringify(q).includes('digestive'));
        if (q.e === '1') assert(q.r === '' && /^[a-z-]+$/.test(q.p));
      }
      assert.equal(captured.filter(q => q.p === 'check-start').length,3);
      assert.equal(captured.filter(q => q.p === 'check-complete').length,3);
      console.log('Privacy-minimized analytics verified at '+width+'px; no live analytics traffic');
      await context.close();
    }
  } finally { await browser.close(); }
})().catch(e => {console.error(e);process.exit(1);});

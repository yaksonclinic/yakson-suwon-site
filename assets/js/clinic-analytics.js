/* Aggregate traffic only. No survey answers, health scores, search terms,
   full referrers, query strings, or visitor identifiers are transmitted. */
(() => {
  'use strict';
  const prefix = '/yakson-suwon-site';
  if (location.origin !== 'https://yaksonclinic.github.io' ||
      !location.pathname.startsWith(prefix + '/') || window.top !== window.self) return;
  const endpoint = 'https://yaksonclinic.goatcounter.com/count';
  const optoutKey = 'yakson-analytics-disabled';
  const optout = document.getElementById('analytics-optout');
  const privacySignal = navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === '1' || window.doNotTrack === '1';
  let disabled = false;
  try { disabled = localStorage.getItem(optoutKey) === '1'; } catch (_) {}
  function updateOptout() {
    if (!optout) return;
    optout.hidden = false;
    optout.disabled = privacySignal;
    optout.textContent = privacySignal ? '브라우저 추적 방지 적용 중' :
      disabled ? '방문 통계 허용' : '방문 통계 제외';
    optout.setAttribute('aria-pressed', String(disabled || privacySignal));
  }
  if (optout) optout.addEventListener('click', () => {
    disabled = !disabled;
    try {
      if (disabled) localStorage.setItem(optoutKey, '1');
      else localStorage.removeItem(optoutKey);
    } catch (_) {}
    updateOptout();
  });
  updateOptout();
  const blocked = () => disabled || privacySignal || navigator.webdriver ||
    document.prerendering || /bot|crawler|spider|headless/i.test(navigator.userAgent);
  // Only coarse public navigation groups or public article slugs.
  // All questionnaire pages share one analytics path.
  const raw = location.pathname.slice(prefix.length).replace(/\/index\.html$/, '/');
  const path = raw.endsWith('/') ? raw : raw + '/';
  const simple = new Set(['/', '/about/', '/clinic/', '/treatment/', '/herbal-medicine/',
    '/articles/', '/health-videos/', '/faq/', '/location/', '/first-visit/', '/clinic-facts/', '/editorial-policy/']);
  function pageGroup() {
    if (path.startsWith('/symptom-check/')) return '/symptom-check/';
    if (simple.has(path)) return path;
    if (/^\/health\/[a-z0-9-]+\/$/.test(path)) return path;
    if (path.startsWith('/health/')) return '/health/other/';
    if (path.startsWith('/clinic/')) return '/clinic/guides/';
    if (path.startsWith('/health-videos/')) return '/health-videos/watch/';
    return '/other/';
  }
  function source() {
    try {
      const u = new URL(document.referrer);
      const h = u.hostname.toLowerCase();
      if (u.origin === location.origin) return '';
      if (/(^|\.)google\.(com|co\.kr)$/.test(h)) return 'https://www.google.com/';
      if (h === 'blog.naver.com' || h === 'm.blog.naver.com') return 'https://blog.naver.com/';
      if (h === 'map.naver.com' || h === 'm.place.naver.com') return 'https://map.naver.com/';
      if (/(^|\.)naver\.com$/.test(h)) return 'https://www.naver.com/';
      if (/(^|\.)daum\.net$/.test(h)) return 'https://www.daum.net/';
      if (/(^|\.)instagram\.com$/.test(h)) return 'https://www.instagram.com/';
      if (/(^|\.)bing\.com$/.test(h)) return 'https://www.bing.com/';
      return 'other-referral';
    } catch (_) { return ''; }
  }
  function send(p, t, event = false) {
    if (blocked()) return;
    const params = new URLSearchParams({p, t, r: event ? '' : source(),
      e: event ? '1' : '0'});
    // Official browser counting endpoint, but never send cookies or Referer.
    // keepalive allows navigation clicks to be counted without delaying navigation.
    try {
      fetch(endpoint + '?' + params.toString(), {
        method: 'GET', mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer',
        cache: 'no-store', keepalive: true
      }).catch(() => {});
    } catch (_) {}
  }
  const events = new Map([
    ['check-start', '자가체크 시작'],
    ['check-complete', '자가체크 완료'],
    ['consult-click', '전화 문의 클릭'],
    ['place-click', '네이버 플레이스 클릭'],
    ['location-click', '오시는 길 클릭'],
    ['blog-click', '네이버 블로그 클릭'],
    ['clip-click', '네이버 클립 클릭']
  ]);
  const sent = new Set();
  function event(name) {
    if (blocked() || !events.has(name) || sent.has(name)) return;
    sent.add(name);
    send(name, events.get(name), true);
  }
  function pageview() { send(pageGroup(), pageGroup()); }
  if (document.prerendering) document.addEventListener('prerenderingchange', pageview, {once:true});
  else pageview();

  // No form data is read. Observe only interaction and result visibility.
  for (const [formId, resultId] of [
    ['symptom-check-form', 'symptom-check-result'],
    ['topic-check-form', 'topic-result'],
    ['fatigue-check-form', 'fatigue-result']
  ]) {
    const form = document.getElementById(formId);
    const result = document.getElementById(resultId);
    if (!form || !result) continue;
    let started = false;
    form.addEventListener('change', () => {
      if (form.hidden) return;
      started = true;
      event('check-start');
    });
    new MutationObserver(() => {
      if (started && !result.hidden && form.hidden) event('check-complete');
    }).observe(result, {attributes: true, attributeFilter: ['hidden']});
  }
  document.addEventListener('click', e => {
    const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.toLowerCase().startsWith('tel:')) { event('consult-click'); return; }
    try {
      const u = new URL(link.href, location.origin);
      if (u.origin === location.origin && u.pathname === prefix + '/location/') event('location-click');
      else if ((u.hostname === 'map.naver.com' || u.hostname === 'm.place.naver.com' ||
          u.hostname === 'place.naver.com' || u.hostname === 'naver.me')) event('place-click');
      else if (u.hostname === 'blog.naver.com' || u.hostname === 'm.blog.naver.com') event('blog-click');
      else if (u.hostname === 'clip.naver.com' || u.hostname === 'clip-viewer.naver.com') event('clip-click');
    } catch (_) {}
  }, true);
})();

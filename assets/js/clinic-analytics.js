(() => {
  'use strict';
  const ui = document.getElementById('clinic-analytics');
  if (!ui || !/^[a-z0-9][a-z0-9-]{1,62}$/.test(ui.dataset.account || '')) return;
  const endpoint = 'https://' + ui.dataset.account + '.goatcounter.com/count';
  const key = 'yakson-analytics-consent-v1';
  const prompt = document.getElementById('clinic-analytics-prompt');
  const check = document.querySelector('#symptom-check-form, #topic-check-form, #fatigue-check-form');
  const sent = new Set();
  const allowed = new Set(['/', 'check_open', 'check_complete', 'contact_click', 'consult_info_click', 'place_click']);
  let consent = '';
  try { consent = localStorage.getItem(key) || ''; } catch (_) {}
  const optedOut = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  function count(name) {
    if (consent !== 'yes' || optedOut || navigator.webdriver || !allowed.has(name) || sent.has(name)) return;
    sent.add(name);
    // Only fixed metric names. Never inspect answers, titles, link targets or page URLs for payload.
    const params = new URLSearchParams({p:name, e:name === '/' ? '0' : '1', rnd:String(Math.random())});
    fetch(endpoint + '?' + params, {method:'GET', mode:'no-cors', credentials:'omit', referrerPolicy:'no-referrer', cache:'no-store', keepalive:true}).catch(() => {});
  }
  function initial() { count('/'); if (check) count('check_open'); }
  function choose(value) {
    consent = value;
    try { localStorage.setItem(key, value); } catch (_) {}
    prompt.hidden = true;
    if (value === 'yes') initial();
  }
  ui.hidden = false;
  document.getElementById('clinic-analytics-settings').addEventListener('click', () => { prompt.hidden = !prompt.hidden; });
  document.getElementById('clinic-analytics-allow').addEventListener('click', () => choose('yes'));
  document.getElementById('clinic-analytics-deny').addEventListener('click', () => choose('no'));
  if (optedOut) { ui.hidden = true; return; }
  prompt.hidden = consent === 'yes' || consent === 'no';
  initial();
  document.addEventListener('clinic:check-completed', () => { if (check) count('check_complete'); });
  document.addEventListener('click', e => {
    const link = e.target.closest?.('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.startsWith('tel:')) count('contact_click');
    else if (link.classList.contains('fatigue-consult-card')) count('consult_info_click');
    else if (/^https:\/\/(?:map\.naver\.com|m\.place\.naver\.com|place\.naver\.com|naver\.me)(?:\/|$)/.test(href)) count('place_click');
  }, true);
})();

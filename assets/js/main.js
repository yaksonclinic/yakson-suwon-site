(() => {
  const btn = document.querySelector('.menu-btn');
  const nav = document.querySelector('#site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });
})();

(() => {
  const controls = document.querySelector('[data-symptom-search]');
  if (controls) {
    const input = document.getElementById('symptom-query');
    const cards = [...document.querySelectorAll('#symptom-cards .symptom-card')];
    const status = document.getElementById('symptom-status');
    const empty = document.getElementById('symptom-empty');
    const norm = s => s.toLowerCase().replace(/[\s·.,/]/g, '');
    function filter() {
      const query = norm(input.value.trim());
      let shown = 0;
      for (const card of cards) {
        const match = !query || norm(card.textContent + card.dataset.keywords).includes(query);
        card.hidden = !match;
        if (match) shown++;
      }
      status.textContent = query ? shown + '개 진료 분야' : '전체 ' + cards.length + '개 진료 분야';
      empty.hidden = shown !== 0;
    }
    input.addEventListener('input', filter);
    document.getElementById('symptom-clear').addEventListener('click', () => { input.value = ''; filter(); input.focus(); });
    controls.hidden = false;
  }
  const form = document.getElementById('symptom-check-form');
  if (!form) return;
  const result = document.getElementById('symptom-check-result');
  const links = new Map([...document.querySelectorAll('#check-links a')].map(a => [a.dataset.topic, a.href]));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const answers = new FormData(form);
    const selected = form.querySelector('input[name="topic"]:checked');
    if (!selected || !links.has(answers.get('topic'))) return;
    document.getElementById('check-topic').textContent = selected.parentElement.textContent.trim();
    document.getElementById('check-duration').textContent = answers.get('duration');
    document.getElementById('check-impact').textContent = answers.get('impact');
    document.getElementById('check-clinic-link').href = links.get(answers.get('topic'));
    form.hidden = true;
    result.hidden = false;
    result.focus();
  });
  document.getElementById('check-reset').addEventListener('click', () => {
    form.reset(); result.hidden = true; form.hidden = false;
    for (const id of ['check-topic','check-duration','check-impact']) document.getElementById(id).textContent = '';
    form.querySelector('input').focus();
  });
  form.hidden = false;
})();

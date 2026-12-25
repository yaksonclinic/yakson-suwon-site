(() => {
  const form = document.getElementById('fatigue-check-form');
  if (!form) return;
  const steps = [...form.querySelectorAll('.fatigue-step')];
  const back = document.getElementById('fatigue-back');
  const next = document.getElementById('fatigue-next');
  const progress = document.getElementById('fatigue-progress');
  const label = document.getElementById('fatigue-step-label');
  const result = document.getElementById('fatigue-result');
  const summary = document.getElementById('fatigue-summary');
  let current = 0;
  const render = (focus = false) => {
    steps.forEach((step, index) => { step.hidden = index !== current; step.disabled = index !== current; });
    label.textContent = '문항 ' + (current + 1) + ' / ' + steps.length;
    progress.value = current + 1;
    back.hidden = current === 0;
    next.textContent = current === steps.length - 1 ? '내 피로도 결과 보기 →' : '다음 →';
    if (focus) (steps[current].querySelector('input:checked') || steps[current].querySelector('input')).focus();
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!steps[current].querySelector('input:checked')) return;
    if (current < steps.length - 1) { current++; render(true); return; }
    const answers = steps.map(step => [step.dataset.question, step.querySelector('input:checked')?.value]);
    if (answers.some(([, answer]) => answer === undefined)) { current = 0; render(true); return; }
    const fatigue = Number(answers[0][1]), impact = Number(answers[3][1]);
    if (!Number.isInteger(fatigue) || fatigue < 0 || fatigue > 10 || !Number.isInteger(impact) || impact < 0 || impact > 10) return;
    document.getElementById('fatigue-score-value').textContent = String(fatigue);
    document.getElementById('fatigue-impact-value').textContent = String(impact);
    document.getElementById('fatigue-score-bar').value = fatigue;
    document.getElementById('fatigue-impact-bar').value = impact;
    summary.replaceChildren();
    for (const index of [1,2,4]) {
      const dt = document.createElement('dt'); dt.textContent = answers[index][0];
      const dd = document.createElement('dd'); dd.textContent = answers[index][1];
      summary.append(dt, dd);
    }
    form.hidden = true; result.hidden = false; result.focus();
    document.dispatchEvent(new Event('clinic:check-completed'));
  });
  back.addEventListener('click', () => { if (current > 0) { current--; render(true); } });
  document.getElementById('fatigue-reset').addEventListener('click', () => {
    form.reset(); summary.replaceChildren(); current = 0; result.hidden = true; form.hidden = false;
    document.getElementById('fatigue-score-value').textContent = '';
    document.getElementById('fatigue-impact-value').textContent = '';
    document.getElementById('fatigue-score-bar').value = 0;
    document.getElementById('fatigue-impact-bar').value = 0;
    render(true);
  });
  render(); form.hidden = false; document.getElementById('fatigue-load-note').hidden = true;
})();

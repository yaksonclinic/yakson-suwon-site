(() => {
  const form = document.getElementById('topic-check-form');
  if (!form) return;
  const steps = [...form.querySelectorAll('.topic-step')];
  const back = document.getElementById('topic-back');
  const next = document.getElementById('topic-next');
  const progress = document.getElementById('topic-progress');
  const label = document.getElementById('topic-step-label');
  const result = document.getElementById('topic-result');
  const summary = document.getElementById('topic-summary');
  let current = 0;
  const render = (focus = false) => {
    steps.forEach((step, index) => {
      step.hidden = index !== current;
      step.disabled = index !== current;
    });
    label.textContent = '문항 ' + (current + 1) + ' / ' + steps.length;
    progress.value = current + 1;
    back.hidden = current === 0;
    next.textContent = current === steps.length - 1 ? '내 증상 정리 결과 보기 →' : '다음 →';
    if (focus) (steps[current].querySelector('input:checked') || steps[current].querySelector('input')).focus();
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!steps[current].querySelector('input:checked')) return;
    if (current < steps.length - 1) { current++; render(true); return; }
    const answers = steps.map(step => [step.dataset.question, step.querySelector('input:checked')?.value]);
    if (answers.some(([, value]) => !value)) { current = 0; render(true); return; }
    summary.replaceChildren();
    for (const [question, value] of answers) {
      const dt = document.createElement('dt'); dt.textContent = question;
      const dd = document.createElement('dd'); dd.textContent = value;
      summary.append(dt, dd);
    }
    form.hidden = true; result.hidden = false; result.focus();
    document.dispatchEvent(new Event('clinic:check-completed'));
  });
  back.addEventListener('click', () => { if (current > 0) { current--; render(true); } });
  document.getElementById('topic-reset').addEventListener('click', () => {
    form.reset(); summary.replaceChildren(); current = 0; result.hidden = true; form.hidden = false; render(true);
  });
  render();
  form.hidden = false;
  document.getElementById('topic-load-note').hidden = true;
})();

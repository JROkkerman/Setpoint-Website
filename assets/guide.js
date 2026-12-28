// Closing the previous step can move the selected one above the phone viewport.
const steps = document.querySelectorAll(".guide details");

for (const step of steps) {
  step.querySelector("summary").addEventListener("click", () => {
    requestAnimationFrame(() => {
      if (!step.open) return;

      // Support browsers that don't yet group disclosures by name.
      for (const other of steps) {
        if (other !== step) other.open = false;
      }
      if (step.getBoundingClientRect().top < 0) {
        step.scrollIntoView({ behavior: "instant", block: "start" });
      }
    });
  });
}

// The watch plays one sample service game. Keep the point order for Undo.
function serviceGame(face) {
  const labels = face.dataset;
  const teams = [...face.querySelectorAll('.teams button')];
  const undo = face.querySelector('.undo');
  const names = teams.map(team => team.querySelector('.team').textContent);
  const points = [];

  function update() {
    const us = points.filter(team => team === 0).length;
    const them = points.length - us;
    const lead = Math.abs(us - them);
    const over = Math.max(us, them) >= 4 && lead >= 2;
    const leader = us > them ? 0 : 1;
    const atDeuce = Math.min(us, them) >= 3;
    const scores = [us, them].map((n, i) => n > 3 && lead && i === leader && !over ? labels.ad : [0, 15, 30, 40][Math.min(n, 3)]);
    const message = over ? labels.game + ' · ' + names[leader] : points.length % 2 ? labels.left : labels.right;

    teams.forEach((team, i) => {
      team.disabled = over;
      team.querySelector('b').textContent = over ? 0 : scores[i];
      team.querySelector('.games span').textContent = Number(over && i === leader);
    });
    face.querySelector('.games img').hidden = over;
    face.querySelector('.instruction').textContent = message;
    undo.disabled = !points.length;
    const score = atDeuce ? (lead ? labels.advantage + ' ' + names[leader] : labels.deuce)
      : names[0] + ' ' + scores[0] + ', ' + names[1] + ' ' + scores[1];
    face.querySelector('[role=status]').textContent = over ? message : score + '. ' + message;
    if (over) undo.focus({ preventScroll: true });
  }

  teams.forEach((team, i) => team.addEventListener('click', () => {
    points.push(i);
    update();
  }));
  undo.addEventListener('click', () => {
    points.pop();
    update();
    if (undo.disabled) teams[0].focus({ preventScroll: true });
  });
  return () => {
    points.length = 0;
    points.push(0, 1, 0);
    update();
  };
}

function deviceTours(dialog) {
  const stage = dialog.querySelector('.stage');
  const wrist = stage.querySelector('.wrist');
  const reset = serviceGame(wrist.querySelector('.face'));
  const frame = stage.querySelector('.frame');
  const image = frame.querySelector('img');
  const restart = dialog.querySelector('.restart');
  const title = dialog.querySelector('h2');
  const caption = dialog.querySelector('.slide');
  const counter = dialog.querySelector('.counter');
  const controls = dialog.querySelector('.controls');
  let slides, index, source;

  function move(delta) {
    index = (index + delta + slides.length) % slides.length;
    const slide = slides[index];
    const screen = slide.dataset.screen;
    const demo = screen === 'watch';
    wrist.hidden = restart.hidden = !demo;
    frame.hidden = controls.hidden = demo;
    caption.replaceChildren(slide.cloneNode(true));
    if (demo) {
      reset();
      return;
    }
    const root = document.documentElement;
    const file = [root.lang, root.dataset.theme, screen].join('-') + '.png';
    frame.className = 'frame ' + (dialog.dataset.device === 'phone' ? 'phone' : screen);
    image.src = new URL(file, source);
    image.dataset.preview = screen;
    image.alt = title.textContent + ' · ' + slide.querySelector('h3').textContent;
    counter.textContent = (index + 1) + ' / ' + slides.length;
  }

  for (const card of document.querySelectorAll('.device')) {
    const button = card.querySelector('.explore');
    button.hidden = false;
    button.addEventListener('click', () => {
      slides = card.querySelector('template').content.children;
      index = 0;
      source = card.querySelector('[data-preview]')?.src;
      title.textContent = card.querySelector('h2').textContent;
      dialog.dataset.device = card.dataset.device;
      move(0);
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }

  dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
  dialog.querySelector('.previous').addEventListener('click', () => move(-1));
  dialog.querySelector('.next').addEventListener('click', () => move(1));
  restart.addEventListener('click', reset);
  dialog.addEventListener('keydown', event => {
    if (controls.hidden || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  let start;
  stage.addEventListener('touchstart', event => {
    start = !controls.hidden && event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  stage.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(42, Math.abs(end.clientY - start.clientY))) move(dx < 0 ? 1 : -1);
    start = null;
  });
}

if (typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  deviceTours(document.querySelector('.tour'));
}

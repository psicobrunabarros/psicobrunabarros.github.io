const menu = document.querySelector('.menu');
const navigation = document.querySelector('#nav');
const mobile = window.matchMedia('(max-width: 760px)');

function setOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.hidden = mobile.matches && !open;
  menu.textContent = open ? 'Fechar' : 'Menu';
}
function updateLayout() {
  menu.hidden = !mobile.matches;
  setOpen(false);
}
menu.addEventListener('click', () => setOpen(navigation.hidden));
navigation.addEventListener('click', (event) => {
  if (mobile.matches && event.target.closest('a')) setOpen(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && !navigation.hidden) {
    setOpen(false);
    menu.focus();
  }
});
mobile.addEventListener('change', updateLayout);
updateLayout();

// Animate each section once, while keeping all content visible without JavaScript.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const sectionAnimations = new Set();
let sectionObserver;

function updateSectionMotion() {
  sectionObserver?.disconnect();
  sectionAnimations.forEach((animation) => animation.cancel());
  sectionAnimations.clear();
  if (motionPreference.matches || !('IntersectionObserver' in window)) return;

  sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionObserver.unobserve(entry.target);
      const animation = entry.target.animate(
        [
          { opacity: 0, transform: 'translateY(16px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ],
        { duration: 560, easing: 'cubic-bezier(.2,.7,.3,1)' }
      );
      sectionAnimations.add(animation);
      animation.finished.finally(() => sectionAnimations.delete(animation)).catch(() => {});
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.section > *, .foot').forEach((element) => sectionObserver.observe(element));
}
motionPreference.addEventListener('change', updateSectionMotion);
updateSectionMotion();

// Trace each drawing once when it scrolls into view. Without this script they are already complete.
if (!motionPreference.matches && 'IntersectionObserver' in window) {
  const drawingObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      drawingObserver.unobserve(entry.target);
      entry.target.classList.remove('waiting');
      entry.target.classList.add('drawn');
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.brain, .doodle').forEach((drawing) => {
    drawing.classList.add('waiting');
    drawingObserver.observe(drawing);
  });
}

// Show one step of the example at a time. Without this script all four are listed.
const cycleButtons = [...document.querySelectorAll('.cycle-steps button')];
function selectStep(selected) {
  cycleButtons.forEach((button) => {
    const active = button === selected;
    button.setAttribute('aria-pressed', String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  });
}
cycleButtons.forEach((button) => button.addEventListener('click', () => selectStep(button)));
if (cycleButtons.length) selectStep(cycleButtons[0]);

// Breathing pause: five slow cycles, stoppable at any moment.
const stage = document.querySelector('.breath-stage');
if (stage) {
  const circle = stage.querySelector('.breath-circle');
  const text = stage.querySelector('.breath-text');
  const toggle = stage.querySelector('.breath-button');
  let timer;
  let running = false;

  function stop(message) {
    running = false;
    clearTimeout(timer);
    circle.style.transitionDuration = '1s';
    circle.style.transform = '';
    text.textContent = message;
    toggle.textContent = 'Começar';
  }
  function breathe(inhale, remaining) {
    if (!remaining) return stop('Obrigada pela pausa');
    const seconds = inhale ? 4 : 6;
    text.textContent = inhale ? 'Inspire' : 'Solte o ar';
    circle.style.transitionDuration = `${seconds}s`;
    circle.style.transform = inhale ? 'scale(1)' : 'scale(.65)';
    timer = setTimeout(() => breathe(!inhale, inhale ? remaining : remaining - 1), seconds * 1000);
  }
  toggle.addEventListener('click', () => {
    if (running) return stop('Quando quiser');
    running = true;
    toggle.textContent = 'Parar';
    breathe(true, 5);
  });
  stage.hidden = false;
}

// Temas: destaca o tema em leitura e troca o desenho ao lado. Sem este script a lista fica como antes.
const themes = document.querySelector('.themes');
if (themes && 'IntersectionObserver' in window) {
  const articles = [...themes.querySelectorAll('.topics article')];
  const stageArts = [...themes.querySelectorAll('.theme-stage .theme-art')];
  const inlineArts = articles.map((article, i) => article.insertBefore(stageArts[i].cloneNode(true), article.firstChild));
  themes.classList.add('live');

  function play(art) {
    art.classList.remove('play');
    void art.getBoundingClientRect();
    art.classList.add('play');
  }
  let current = -1;
  function update() {
    const line = window.innerHeight * 0.5;
    const distance = (article) => {
      const box = article.getBoundingClientRect();
      return Math.abs((box.top + box.bottom) / 2 - line);
    };
    const next = articles.reduce((best, article, i) => (distance(article) < distance(articles[best]) ? i : best), 0);
    if (next === current) return;
    current = next;
    articles.forEach((article, i) => article.classList.toggle('on', i === next));
    stageArts.forEach((art, i) => art.classList.toggle('on', i === next));
    play(stageArts[next]);
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  // Cada desenho é traçado quando aparece na tela.
  const artObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) play(entry.target.matches('.theme-stage') ? stageArts[current] : entry.target); });
  }, { threshold: 0.6 });
  [...inlineArts, themes.querySelector('.theme-stage')].forEach((element) => artObserver.observe(element));
}

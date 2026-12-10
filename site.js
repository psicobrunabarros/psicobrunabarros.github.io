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

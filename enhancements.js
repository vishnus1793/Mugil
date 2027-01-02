// Independent of existing render, canvas, navigation and form handlers.
const root = document.querySelector('#app');
const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
if (root && 'IntersectionObserver' in window && 'MutationObserver' in window) {
  const seen = new WeakSet();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!motion.matches) continue;
      seen.add(entry.target);
      entry.target.classList.add('mugil-enter');
      entry.target.addEventListener('animationend', () => entry.target.classList.remove('mugil-enter'), {once:true});
    }
  }, {threshold: .15});
  function scan() {
    observer.disconnect();
    if (!motion.matches) return;
    for (const el of root.querySelectorAll('.examples-heading, .examples-grid article, .services-intro, .services-end')) {
      if (!seen.has(el)) observer.observe(el);
    }
  }
  new MutationObserver(scan).observe(root,{childList:true});
  motion.addEventListener('change', () => {
    if (!motion.matches) root.querySelectorAll('.mugil-enter').forEach(el => el.classList.remove('mugil-enter'));
    scan();
  });
  scan();
}

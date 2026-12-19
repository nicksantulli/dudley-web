// Run each illustration once, when it first becomes readable. All data is static HTML.
const diagrams = document.querySelectorAll('.sc-stage .sc-visual');
if (diagrams.length && 'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('od-enter');
      observer.unobserve(target);
    }
  }, {rootMargin: '0px 0px -10% 0px'});
  diagrams.forEach(diagram => observer.observe(diagram));
}

// Each service story ends at a readable destination. No loop, no sound.
const film = document.querySelector('.outcome-film.on-page video');
if (film && 'IntersectionObserver' in window) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let onScreen = false;
  function syncFilm() {
    if (preference.matches || !onScreen || document.hidden || document.querySelector('dialog[open]')) {
      film.pause();
      if (preference.matches && film.readyState) film.load();
    } else if (!film.ended) {
      film.play().catch(() => {});
    }
  }
  new IntersectionObserver(([e]) => {
    onScreen = e.intersectionRatio >= .3;
    syncFilm();
  }, {threshold:[0,.3]}).observe(film);
  preference.addEventListener('change', syncFilm);
  document.addEventListener('visibilitychange', syncFilm);
  document.addEventListener('audit-visibility', syncFilm);
}

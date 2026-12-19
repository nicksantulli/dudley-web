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

// Executado no head para preservar favoritos anteriores à criação da capa.
(() => {
  function redirect() {
    if (/^#(?:floratas|epigraph|story|traits-list|tracos|traco-\d+|reading-block-\d+)$/.test(location.hash)) {
      location.replace('floratas.html' + location.search + location.hash);
    }
  }
  redirect();
  addEventListener('hashchange', redirect);
})();

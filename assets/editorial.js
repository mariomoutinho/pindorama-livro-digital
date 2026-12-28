'use strict';
(() => {
  const dialog = document.querySelector('#search-dialog');
  const input = document.querySelector('#search-input');
  const results = document.querySelector('#search-results');
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f’']/g, '').toLowerCase();
  function render() {
    const query = normalize(input.value.trim());
    const entries = PINDORAMA_CAPITULOS.map(chapter => ({title:chapter.title, text:chapter.description, href:chapter.href}))
      .concat(ANCESTRALIDADES.map(name => ({title:name, text:'', href:ANCESTRALIDADE_LINKS[name]})));
    results.replaceChildren();
    for (const entry of entries.filter(entry => normalize(entry.title + ' ' + entry.text).includes(query))) {
      const item = document.createElement(entry.href ? 'a' : 'div');
      const title = document.createElement('strong'); title.textContent = entry.title; item.append(title);
      if (entry.href) { item.href = entry.href; item.addEventListener('click', () => dialog.close()); }
      else { const status = document.createElement('small'); status.textContent = 'Em desenvolvimento'; item.append(status); }
      results.append(item);
    }
    if (!results.children.length) results.textContent = 'Nenhum resultado encontrado.';
  }
  document.querySelector('#search-open').addEventListener('click', () => { dialog.showModal(); render(); input.focus(); });
  input.addEventListener('input', render);
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
})();

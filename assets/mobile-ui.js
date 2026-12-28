'use strict';
(() => {
  const media = matchMedia('(max-width:768px)');
  const paths = {
    home:'<path d="m3 11 9-8 9 8M6 10v11h12V10M10 21v-7h4v7"/>',
    world:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6zM12 1v4m0 14v4M1 12h4m14 0h4"/>',
    peoples:'<path d="M20 3C8 2 2 8 5 15c6 7 15 0 15-12ZM4 21 17 7M9 16l-1-6m5 2 5 1"/>',
    traits:'<path d="M12 5C8 2 4 3 2 4v16c4-2 7-1 10 1 3-2 6-3 10-1V4c-3-1-7-2-10 1Zm0 0v16M5 8l4 1m6 0 4-1"/>',
    up:'<path d="m6 14 6-6 6 6"/>',
    bookmark:'<path d="M6 3h12v19l-6-4-6 4z"/>',
    previous:'<path d="m15 5-7 7 7 7"/>',
    next:'<path d="m9 5 7 7-7 7"/>',
    search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>'
    ,divine:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>'
  };
  const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
  window.PindoramaIcons = icon;
  document.body.classList.add('has-mobile-ui');
  const onWorld = document.body.classList.contains('world-page');
  const editorial = document.body.classList.contains('editorial-page');
  const onHome = document.body.classList.contains('home-page');
  function makeDock(sheet = false) {
    const dock = document.createElement('nav');
    dock.className = 'mobile-dock' + (sheet ? ' sheet-dock' : '');
    dock.setAttribute('aria-label', sheet ? 'Navegação do painel de povos' : 'Navegação do livro');
    const items = [
      ['home','Início','index.html#inicio'], ['world','Mundo','mundo.html'],
      ['peoples','Povos',null], ['divine','Deuses','divindades.html#conteudo'],
      ['traits',editorial ? 'Capítulos' : 'Traços',editorial ? (onHome ? '#capitulos' : 'index.html#capitulos') : document.querySelector('#tracos') ? '#tracos' : 'floratas.html#tracos']
    ];
    for (const [section,label,href] of items) {
      const item = document.createElement(href ? 'a' : 'button');
      item.dataset.section = section; item.innerHTML = icon(section)+'<span>'+label+'</span>';
      if (href) item.href = href;
      else { item.type = 'button'; item.className = 'ancestry-open'; window.PindoramaNavigation.connect(item); }
      if (sheet) {
        if (section === 'peoples') {
          // Este botão representa o painel já aberto.
          item.addEventListener('click', event => { event.stopImmediatePropagation(); window.PindoramaNavigation.closePeoples(); }, {capture:true});
        } else item.addEventListener('click', () => document.querySelector('#ancestry-dialog').close());
      }
      dock.append(item);
    }
    return dock;
  }
  const dock = makeDock(); document.body.append(dock);
  document.querySelector('#ancestry-dialog').append(makeDock(true));

  const masthead = document.querySelector('.masthead');
  const spacer = document.createElement('div'); spacer.className = 'mobile-header-space';
  masthead.before(spacer); spacer.append(masthead);
  const search = document.querySelector('#search-open');
  const searchSlot = document.createComment('Posição desktop da pesquisa'); search.before(searchSlot);
  const searchLabel = search.innerHTML;
  function positionSearch() {
    if (media.matches) { masthead.append(search); search.classList.add('header-search'); search.innerHTML = icon('search'); }
    else { searchSlot.after(search); search.classList.remove('header-search'); search.innerHTML = searchLabel; }
  }
  media.addEventListener('change', positionSearch); positionSearch();

  const rail = document.createElement('div'); rail.className = 'reading-actions'; rail.setAttribute('aria-label','Ferramentas de leitura');
  const top = document.createElement('button'); top.type = 'button'; top.className = 'reading-top'; top.hidden = true; top.setAttribute('aria-label','Voltar ao topo da página'); top.innerHTML = icon('up');
  const save = document.createElement('button'); save.type = 'button'; save.className = 'reading-save'; save.setAttribute('aria-label','Salvar posição de leitura'); save.innerHTML = icon('bookmark');
  rail.append(top,save); document.body.append(rail);
  const feedback = document.createElement('div'); feedback.className = 'reading-feedback'; feedback.setAttribute('role','status'); document.body.append(feedback);
  let feedbackTimer;
  const notify = message => { clearTimeout(feedbackTimer); feedback.textContent = message; feedback.classList.add('is-visible'); feedbackTimer = setTimeout(() => feedback.classList.remove('is-visible'),3500); };
  const storageKey = 'pindorama:reading:' + location.pathname;
  if (document.body.classList.contains('floratas-page')) {
    try {
      const base = location.pathname.replace(/floratas\.html$/, '');
      const legacyKeys = ['pindorama:reading:' + base + 'index.html', 'pindorama:reading:' + base];
      const legacy = legacyKeys.map(key => localStorage.getItem(key)).find(Boolean);
      if (legacy && !localStorage.getItem(storageKey)) localStorage.setItem(storageKey, legacy);
      // Depois de transferido, esquecer a posição não deve importar o marcador antigo novamente.
      if (localStorage.getItem(storageKey)) legacyKeys.forEach(key => localStorage.removeItem(key));
    } catch { /* A migração é opcional se o armazenamento não estiver disponível. */ }
  }
  // IDs estáveis permitem retomar depois de mudar a largura da tela.
  const blocks = [...document.querySelectorAll('main .story p, main .trait, main .chapter-section p')];
  blocks.forEach((block,index) => { if (!block.id) block.id = 'reading-block-'+index; });
  const headerBottom = () => media.matches ? masthead.getBoundingClientRect().bottom + 14 : 24;
  save.addEventListener('click', () => {
    const edge = headerBottom();
    const block = blocks.find(element => element.getBoundingClientRect().bottom > edge) || blocks.at(-1);
    if (!block) return;
    const rect = block.getBoundingClientRect();
    const record = {anchor:block.id, fraction:Math.max(0,Math.min(1,(edge-rect.top)/rect.height)), y:scrollY};
    try { localStorage.setItem(storageKey,JSON.stringify(record)); save.classList.add('is-saved'); notify('Posição de leitura salva neste navegador.'); }
    catch { notify('Não foi possível salvar a posição neste navegador.'); }
  });
  try {
    const record = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (record && typeof record.anchor === 'string' && document.getElementById(record.anchor)) {
      save.classList.add('is-saved');
      const prompt = document.createElement('div'); prompt.className = 'reading-resume';
      const label = document.createElement('span'); label.textContent = 'Sua leitura está marcada.';
      const resume = document.createElement('button'); resume.type = 'button'; resume.textContent = 'Retomar leitura';
      const forget = document.createElement('button'); forget.type = 'button'; forget.textContent = '×'; forget.setAttribute('aria-label','Esquecer posição salva');
      resume.addEventListener('click', () => {
        document.body.classList.add('is-reading');
        requestAnimationFrame(() => {
          const target = document.getElementById(record.anchor), rect = target.getBoundingClientRect();
          const fraction = Number.isFinite(record.fraction) ? Math.max(0,Math.min(1,record.fraction)) : 0;
          window.scrollTo({top:rect.top+scrollY+fraction*rect.height-(media.matches?80:24),behavior:'instant'});
          target.setAttribute('tabindex','-1'); target.focus({preventScroll:true});
        });
      });
      forget.addEventListener('click', () => { try { localStorage.removeItem(storageKey); } catch {} prompt.remove(); save.classList.remove('is-saved'); notify('Posição de leitura removida.'); });
      prompt.append(label,resume,forget); document.querySelector('main').prepend(prompt);
    }
  } catch { /* Conteúdo continua disponível se o armazenamento estiver bloqueado. */ }
  top.addEventListener('click', () => {
    scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
    const heading = document.querySelector('h1'); heading.setAttribute('tabindex','-1'); heading.focus({preventScroll:true});
  });
  function updateReadingState() {
    const reading = scrollY > 100;
    document.body.classList.toggle('is-reading', reading); top.hidden = scrollY < 360;
    const traits = document.querySelector('#tracos');
    const section = onHome ? 'home' : document.body.classList.contains('divindades-page') ? 'divine' : traits && traits.getBoundingClientRect().top < innerHeight*.6 ? 'traits' : onWorld ? 'world' : 'peoples';
    document.querySelectorAll('.mobile-dock').forEach(nav => {
      nav.querySelectorAll('[data-section]').forEach(item => {
        const active = item.dataset.section === (nav.classList.contains('sheet-dock') ? 'peoples' : section);
        item.classList.toggle('is-active',active);
        if (active) item.setAttribute('aria-current','location'); else item.removeAttribute('aria-current');
      });
    });
    const bounds = rail.getBoundingClientRect();
    const overlapping = [...document.querySelectorAll('.ancestry-gallery, main .characters, main figure')].some(gallery => { const r = gallery.getBoundingClientRect(); return r.width && r.bottom > bounds.top && r.top < bounds.bottom && r.right > bounds.left; });
    rail.classList.toggle('gallery-overlap',overlapping);
  }
  let scheduled = false;
  function scheduleUpdate() { if (scheduled) return; scheduled = true; requestAnimationFrame(() => { scheduled = false; updateReadingState(); }); }
  addEventListener('scroll',scheduleUpdate,{passive:true}); addEventListener('resize',scheduleUpdate);
  addEventListener('pindorama:gallery-ready',scheduleUpdate);
  updateReadingState();
})();

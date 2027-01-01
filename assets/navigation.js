'use strict';
(() => {
  const mobile = matchMedia('(max-width:768px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion:reduce)');
  const dialog = document.querySelector('#ancestry-dialog');
  const list = document.querySelector('#ancestry-index');
  dialog.querySelector('.ancestry-close').setAttribute('aria-label','Fechar seletor de ancestralidades');
  const current = document.body.dataset.ancestry || (document.querySelector('#floratas') ? 'Floratas' : null);
  let opener = null, closingTimer = null;

  const directory = document.createElement('a');
  directory.className = 'ancestry-directory-link'; directory.href = 'ancestralidades.html';
  directory.textContent = 'Ver o índice ilustrado de ancestralidades →';
  list.after(directory);
  document.querySelectorAll('.chapters-menu').forEach(menu => {
    document.addEventListener('click', event => { if (!menu.contains(event.target)) menu.open = false; });
    menu.addEventListener('keydown', event => { if (event.key === 'Escape') { menu.open = false; menu.querySelector('summary').focus(); } });
  });

  document.querySelectorAll('.world-menu').forEach(menu => {
    const toggle = menu.querySelector('.world-toggle');
    function setOpen(open) { toggle.setAttribute('aria-expanded', String(open)); menu.classList.toggle('open', open); }
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('click', event => { if (!menu.contains(event.target)) setOpen(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
    });
  });

  // Um único catálogo oficial fornece nomes, links e disponibilidade.
  for (const name of ANCESTRALIDADES) {
    const li = document.createElement('li');
    li.dataset.name = name;
    const href = ANCESTRALIDADE_LINKS[name];
    const item = document.createElement(href ? 'a' : 'span');
    const label = document.createElement('span'); label.className = 'ancestry-label'; label.textContent = name;
    item.append(label);
    if (href) {
      item.href = href;
      if (name === current) item.setAttribute('aria-current', 'page');
      item.addEventListener('click', () => { clearTimeout(closingTimer); dialog.close(); });
    } else {
      item.setAttribute('aria-disabled', 'true');
      const status = document.createElement('small'); status.textContent = 'Em breve'; item.append(status);
    }
    li.append(item); list.append(li);
  }

  const grip = document.createElement('button');
  grip.type = 'button'; grip.className = 'sheet-grip'; grip.setAttribute('aria-label', 'Fechar painel de povos');
  grip.innerHTML = '<span aria-hidden="true"></span>';
  dialog.prepend(grip);
  const filter = document.createElement('div'); filter.className = 'ancestry-filter';
  const label = document.createElement('label'); label.className = 'visually-hidden'; label.htmlFor = 'ancestry-filter'; label.textContent = 'Buscar ancestralidade';
  const input = document.createElement('input'); input.id = 'ancestry-filter'; input.type = 'search'; input.placeholder = 'Buscar ancestralidade'; input.autocomplete = 'off';
  const empty = document.createElement('p'); empty.className = 'ancestry-empty'; empty.setAttribute('role', 'status'); empty.hidden = true;
  const count = document.createElement('span'); count.className = 'visually-hidden'; count.setAttribute('role', 'status');
  filter.append(label, input); list.before(filter); list.after(empty, count);
  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().trim();
  function filterPeoples() {
    let visible = 0;
    for (const li of list.children) { li.hidden = !normalize(li.dataset.name).includes(normalize(input.value)); if (!li.hidden) visible++; }
    empty.hidden = visible > 0; empty.textContent = visible ? '' : 'Nenhuma ancestralidade encontrada.';
    count.textContent = visible ? visible + (visible === 1 ? ' ancestralidade encontrada.' : ' ancestralidades encontradas.') : '';
  }
  input.addEventListener('input', filterPeoples);
  function openPeoples(button) {
    clearTimeout(closingTimer); dialog.classList.remove('is-closing');
    opener = button || document.activeElement; input.value = ''; filterPeoples();
    if (!dialog.open) dialog.showModal();
    document.querySelectorAll('.ancestry-open').forEach(element => element.setAttribute('aria-expanded', 'true'));
    dialog.querySelector('.ancestry-close').focus({preventScroll:true});
  }
  function closePeoples() {
    if (!dialog.open || dialog.classList.contains('is-closing')) return;
    if (mobile.matches && !reducedMotion.matches) {
      dialog.classList.add('is-closing'); closingTimer = setTimeout(() => dialog.close(), 170);
    } else dialog.close();
  }
  function connect(button) {
    button.setAttribute('aria-haspopup', 'dialog'); button.setAttribute('aria-controls', 'ancestry-dialog'); button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => openPeoples(button));
  }
  const floating = document.createElement('button'); floating.type = 'button'; floating.className = 'ancestry-open ancestry-floating'; floating.textContent = 'Ancestralidades';
  document.body.append(floating);
  document.querySelectorAll('.ancestry-open').forEach(connect);
  dialog.querySelector('.ancestry-close').addEventListener('click', closePeoples);
  dialog.addEventListener('cancel', event => { event.preventDefault(); closePeoples(); });
  dialog.addEventListener('close', () => {
    clearTimeout(closingTimer); dialog.classList.remove('is-closing');
    document.querySelectorAll('.ancestry-open').forEach(button => button.setAttribute('aria-expanded', 'false'));
    if (opener && opener.getClientRects().length) opener.focus({preventScroll:true});
  });

  // O gesto fica no puxador, permitindo a rolagem normal da lista.
  let dragStart = null, dragDistance = 0;
  grip.addEventListener('pointerdown', event => { if (!mobile.matches) return; dragStart = event.clientY; dragDistance = 0; grip.setPointerCapture(event.pointerId); });
  grip.addEventListener('pointermove', event => {
    if (dragStart === null) return;
    dragDistance = Math.max(0, event.clientY - dragStart);
    dialog.classList.add('is-dragging'); dialog.style.setProperty('--sheet-drag', Math.min(dragDistance, 200) + 'px');
  });
  function finishDrag() { const dismiss = dragDistance > 80; dragStart = null; dialog.classList.remove('is-dragging'); dialog.style.removeProperty('--sheet-drag'); if (dismiss) closePeoples(); }
  grip.addEventListener('pointerup', finishDrag); grip.addEventListener('pointercancel', finishDrag);
  grip.addEventListener('click', closePeoples);

  // O backdrop tem o dialog como alvo; cliques dentro da caixa não fecham o painel.
  function dismissOutside(element, close) {
    const outside = event => { const r = element.getBoundingClientRect(); return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom; };
    let pressedOutside = false;
    element.addEventListener('pointerdown', event => { pressedOutside = event.target === element && outside(event); });
    element.addEventListener('click', event => { if (pressedOutside && event.target === element && outside(event)) close(); pressedOutside = false; });
  }
  dismissOutside(dialog, closePeoples);
  const syncModalScroll = () => document.documentElement.classList.toggle('dialog-active', !!document.querySelector('dialog[open]'));
  new MutationObserver(records => { if (records.some(record => record.target.tagName === 'DIALOG')) syncModalScroll(); }).observe(document.body, {subtree:true, attributes:true, attributeFilter:['open']});
  document.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const modal = [...document.querySelectorAll('dialog[open]')].at(-1);
    if (!modal) return;
    const focusable = [...modal.querySelectorAll('button, a[href], input, select, textarea, [tabindex]')].filter(element => !element.disabled && element.tabIndex >= 0 && element.getClientRects().length);
    const first = focusable[0], last = focusable.at(-1);
    if (!first) { event.preventDefault(); modal.focus(); return; }
    if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
  });
  window.PindoramaNavigation = {openPeoples, closePeoples, connect, dismissOutside};
})();

// Acrescenta o índice de Guerreiro às pesquisas já existentes em cada página.
document.addEventListener('DOMContentLoaded',()=>{
 const input=document.querySelector('#search-input'),results=document.querySelector('#search-results');if(!input||!results)return;
 let dataPromise;const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 input.addEventListener('input',async()=>{const query=norm(input.value.trim());if(!query)return;dataPromise??=fetch('content/classes/guerreiro-busca.json').then(r=>r.ok?r.json():[]).catch(()=>[]);const entries=await dataPromise;if(norm(input.value.trim())!==query)return;results.querySelectorAll('[data-warrior-search]').forEach(e=>e.remove());const matches=entries.filter(e=>norm(e.title+' '+e.text).includes(query));if(matches.length&&!results.children.length)results.textContent='';for(const entry of matches){const a=document.createElement('a'),strong=document.createElement('strong');a.href=entry.href;a.dataset.warriorSearch='';strong.textContent=entry.title;a.append(strong);a.addEventListener('click',()=>document.querySelector('#search-dialog')?.close());results.append(a);}});
});

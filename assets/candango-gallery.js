'use strict';
(() => {
  const host = document.querySelector('[data-gallery="candango"]');
  if (!host || !window.AncestryGallery) return;
  const base = 'assets/ancestralidades/candango/';
  const data = [
    ['guerreiro', 'Guerreiro', 656, 730, 'Guerreiro candango com lança e escudo de madeira.'],
    ['mago', 'Mago', 895, 730, 'Mago candango conduzindo folhas numa espiral de vento dourado.'],
    ['ancia', 'Anciã', 841, 730, 'Anciã candanga sentada com ervas, bolsa e bengala.'],
    ['cangaceiro', 'Cangaceiro', 537, 730, 'Cangaceiro candango de chapéu de couro com a peixeira em punho.'],
    ['cleriga', 'Clériga', 478, 730, 'Clériga candanga de faixa azul com cajado de madeira ornamentado.'],
    ['ladino', 'Ladino', 712, 730, 'Ladino candango agachado com uma lâmina erguida.']
  ];
  const items = data.map(([file, label, width, height, alt]) => ({src: base + file + '.webp', srcset: base + file + '.webp ' + width + 'w', thumbnail: base + file + '.small.webp', width, height, alt, label}));
  const gallery = new window.AncestryGallery(host, items, 'Ilustrações dos Candangos');
  const root = host.querySelector('.ancestry-gallery');
  const toggle = document.createElement('button');
  toggle.type = 'button'; toggle.className = 'gallery-toggle';
  root.append(toggle);
  gallery.buttons.forEach((button, i) => button.setAttribute('aria-label', 'Mostrar ' + items[i].label));
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hovering = false, timer;
  function schedule() {
    clearInterval(timer);
    toggle.textContent = paused ? 'Retomar alternância' : 'Pausar alternância';
    toggle.setAttribute('aria-pressed', String(paused));
    if (!paused && !hovering && !host.contains(document.activeElement) && !gallery.dialog.open && !document.hidden) {
      timer = setInterval(() => gallery.select(gallery.index + 1), 6000);
    }
  }
  toggle.addEventListener('click', () => { paused = !paused; schedule(); });
  host.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { hovering = true; schedule(); } });
  host.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  host.addEventListener('focusin', schedule);
  host.addEventListener('focusout', () => setTimeout(schedule, 0));
  gallery.dialog.addEventListener('close', schedule);
  new MutationObserver(schedule).observe(gallery.dialog, {attributes: true, attributeFilter: ['open']});
  document.addEventListener('visibilitychange', schedule);
  host.classList.add('has-gallery');
  schedule();
})();

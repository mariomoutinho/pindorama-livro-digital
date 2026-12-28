'use strict';
(() => {
  class AncestryGallery {
    constructor(host, items, label, options = {}) {
      if (host.ancestryGallery) return host.ancestryGallery;
      this.host = host;
      this.items = items;
      this.index = 0;
      this.motion = matchMedia('(prefers-reduced-motion: reduce)');
      this.hovering = false;
      this.focused = false;
      this.dragging = false;
      this.inView = true;
      this.distance = 0;
      this.duration = 0;
      this.layouts = [];
      host.ancestryGallery = this;

      // Variantes reutilizam imagens e ampliação sem inicializar a esteira contínua.
      if (options.view === 'slideshow') return;

      this.root = document.createElement('div');
      this.root.className = 'ancestry-gallery ancestry-conveyor';
      this.root.setAttribute('role', 'region');
      this.root.setAttribute('aria-label', label);
      this.root.setAttribute('aria-roledescription', 'galeria de imagens');
      this.viewport = document.createElement('div');
      this.viewport.className = 'conveyor-viewport';
      this.track = document.createElement('div');
      this.track.className = 'conveyor-track';
      this.group = this.makeGroup();
      this.track.append(this.group);
      this.viewport.append(this.track);
      this.status = document.createElement('span');
      this.status.className = 'visually-hidden';
      this.status.setAttribute('role', 'status');
      this.root.append(this.viewport, this.status);
      host.append(this.root);
      this.buttons = [...this.group.querySelectorAll('button')];
      this.createDialog(label);
      this.connectInteraction();

      // A imagem estática só sai quando a esteira tem imagens carregadas.
      this.ready = Promise.all(this.buttons.map(button => new Promise(resolve => {
        const image = button.firstElementChild;
        if (image.complete) resolve(image.naturalWidth > 0);
        else {
          image.addEventListener('load', () => resolve(true), {once: true});
          image.addEventListener('error', () => resolve(false), {once: true});
        }
      }))).then(results => {
        if (!results.some(Boolean)) return;
        this.buttons.forEach((button, index) => {
          this.layouts[index] = this.measureImage(button.firstElementChild);
          this.applyLayout(button, this.layouts[index]);
        });
        this.normalized = true;
        this.updateMaxAspect();
        host.classList.add('has-gallery');
        this.rebuild();
        this.resizeObserver = new ResizeObserver(() => this.rebuild());
        this.resizeObserver.observe(this.viewport);
        this.intersectionObserver = new IntersectionObserver(entries => {
          this.inView = entries[0].isIntersecting;
          this.syncMotion();
        });
        this.intersectionObserver.observe(this.root);
        dispatchEvent(new Event('pindorama:gallery-ready'));
      });
    }

    setImage(image, item, large = false) {
      image.width = item.width;
      image.height = item.height;
      image.alt = item.alt;
      image.decoding = 'async';
      image.draggable = false;
      image.sizes = large ? '90vw' : '(max-width:768px) calc(100vw - 32px), 560px';
      image.srcset = item.srcset || '';
      image.src = item.src;
    }

    measureImage(image) {
      // Mede a arte visível para descontar apenas margens transparentes no layout.
      // O arquivo e seus pixels permanecem intactos, inclusive na ampliação.
      const ratio = image.naturalWidth / image.naturalHeight || image.width / image.height;
      const layout = {ratio, width: ratio, height: 1, x: 0, y: 0};
      if (!image.naturalWidth) return layout;
      try {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight));
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext('2d', {willReadFrequently: true});
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
        let left = canvas.width, top = canvas.height, right = -1, bottom = -1;
        for (let y = 0; y < canvas.height; y++) {
          for (let x = 0; x < canvas.width; x++) {
            if (pixels[(y * canvas.width + x) * 4 + 3] === 0) continue;
            left = Math.min(left, x); right = Math.max(right, x);
            top = Math.min(top, y); bottom = Math.max(bottom, y);
          }
        }
        if (bottom < top) return layout;
        const visibleHeight = (bottom - top + 1) / canvas.height;
        const fullWidth = ratio / visibleHeight;
        return {
          ratio: fullWidth * (right - left + 1) / canvas.width,
          width: fullWidth,
          height: 1 / visibleHeight,
          x: fullWidth * left / canvas.width,
          y: top / canvas.height / visibleHeight
        };
      } catch {
        return layout;
      }
    }

    applyLayout(button, layout) {
      for (const [name, value] of Object.entries(layout)) {
        button.style.setProperty('--art-' + name, value);
      }
    }

    updateMaxAspect() {
      this.root.style.setProperty('--conveyor-max-aspect', Math.max(1.5, ...this.layouts.map(layout => layout.ratio)));
    }

    makeGroup(duplicate = false) {
      const group = document.createElement('div');
      group.className = 'conveyor-group';
      if (duplicate) {
        group.classList.add('conveyor-copy');
        group.setAttribute('aria-hidden', 'true');
      }
      this.items.forEach((item, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'conveyor-item';
        button.dataset.index = index;
        button.setAttribute('aria-label', 'Ampliar ilustração: ' + item.alt);
        button.setAttribute('aria-haspopup', 'dialog');
        if (duplicate) button.tabIndex = -1;
        const image = document.createElement('img');
        image.className = 'gallery-image';
        this.setImage(image, item);
        if (duplicate) image.alt = '';
        button.append(image);
        if (this.layouts[index]) this.applyLayout(button, this.layouts[index]);
        if (!duplicate) image.addEventListener('load', () => {
          if (!this.normalized) return;
          this.layouts[index] = this.measureImage(image);
          this.applyLayout(button, this.layouts[index]);
          this.updateMaxAspect();
          // As cópias da emenda recebem as mesmas medidas após mudar o srcset.
          this.rebuild(true);
        });
        button.addEventListener('click', event => {
          if (performance.now() < (this.ignoreClickUntil || 0)) { event.preventDefault(); return; }
          this.open(index);
        });
        group.append(button);
      });
      return group;
    }

    createDialog(label) {
      this.dialog = document.createElement('dialog');
      this.dialog.className = 'art-dialog';
      this.dialog.setAttribute('aria-label', label + ' — imagem ampliada');
      const close = document.createElement('button');
      close.type = 'button'; close.className = 'art-close'; close.textContent = '×';
      close.setAttribute('aria-label', 'Fechar imagem ampliada');
      this.largeImage = document.createElement('img');
      this.dialog.append(close);
      document.body.append(this.dialog);
      close.addEventListener('click', () => this.dialog.close());
      window.PindoramaNavigation.dismissOutside(this.dialog, () => this.dialog.close());
      this.dialog.addEventListener('close', () => {
        this.largeImage.remove();
        this.select(this.index, true);
        this.syncMotion();
      });
    }

    open(index) {
      this.index = index;
      this.setImage(this.largeImage, this.items[index], true);
      this.dialog.append(this.largeImage);
      this.dialog.showModal();
      this.syncMotion();
    }

    offset() {
      if (!this.duration || !this.animation) return 0;
      return (((Number(this.animation.currentTime) || 0) % this.duration) + this.duration) % this.duration / this.duration * this.distance;
    }

    seek(offset) {
      if (!this.distance || !this.animation) return;
      const wrapped = ((offset % this.distance) + this.distance) % this.distance;
      this.animation.currentTime = wrapped / this.distance * this.duration;
    }

    rebuild(force = false) {
      const distance = this.group.getBoundingClientRect().width;
      const width = this.viewport.getBoundingClientRect().width;
      if (!distance || !width) return;
      const copies = Math.max(2, Math.ceil(width / distance) + 1);
      if (!force && Math.abs(distance - this.distance) < .1 && this.track.children.length === copies) return;
      const fraction = this.distance ? this.offset() / this.distance : 0;
      this.animation?.cancel();
      while (this.track.children.length > 1) this.track.lastElementChild.remove();
      for (let i = 1; i < copies; i++) this.track.append(this.makeGroup(true));
      this.distance = distance;
      this.duration = distance / 28 * 1000;
      this.animation = this.track.animate([
        {transform: 'translate3d(0,0,0)'},
        {transform: 'translate3d(' + -distance + 'px,0,0)'}
      ], {duration: this.duration, iterations: Infinity, easing: 'linear'});
      this.animation.pause();
      this.animation.currentTime = fraction * this.duration;
      this.syncMotion();
    }

    syncMotion() {
      if (!this.animation) return;
      this.focused = this.root.contains(document.activeElement);
      const paused = this.motion.matches || this.hovering || this.focused || this.dragging || this.dialog.open || document.hidden || !this.inView;
      if (paused) this.animation.pause();
      else this.animation.play();
    }

    select(index, focus = false) {
      this.index = (index + this.items.length) % this.items.length;
      const button = this.buttons[this.index];
      const bounds = button.getBoundingClientRect();
      const viewport = this.viewport.getBoundingClientRect();
      if (bounds.left < viewport.left || bounds.right > viewport.right) {
        this.seek(this.offset() + bounds.left - viewport.left);
      }
      if (focus) button.focus({preventScroll: true});
      this.status.textContent = 'Ilustração ' + (this.index + 1) + ' de ' + this.items.length;
    }

    connectInteraction() {
      this.root.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'touch') { this.hovering = true; this.syncMotion(); }
      });
      this.root.addEventListener('pointerleave', () => { this.hovering = false; this.syncMotion(); });
      this.root.addEventListener('focusin', event => {
        this.focused = true;
        this.syncMotion();
        const button = event.target.closest('.conveyor-item');
        if (button && !this.dragging && !button.closest('.conveyor-copy')) this.select(Number(button.dataset.index));
      });
      this.root.addEventListener('focusout', event => {
        this.focused = this.root.contains(event.relatedTarget);
        this.syncMotion();
      });
      this.root.addEventListener('keydown', event => {
        const button = event.target.closest('.conveyor-item');
        if (!button) return;
        const index = Number(button.dataset.index);
        const destinations = {ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: this.items.length - 1};
        if (Object.hasOwn(destinations, event.key)) {
          event.preventDefault(); this.select(destinations[event.key], true);
        }
      });
      let start = null;
      this.viewport.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) return;
        start = {x: event.clientX, y: event.clientY, offset: this.offset(), moved: false};
        this.dragging = true; this.syncMotion();
      });
      this.viewport.addEventListener('pointermove', event => {
        if (!start) return;
        const dx = start.x - event.clientX, dy = start.y - event.clientY;
        if (!start.moved && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          start.moved = true; this.viewport.setPointerCapture(event.pointerId);
        }
        if (start.moved) { event.preventDefault(); this.seek(start.offset + dx); }
      });
      const finish = () => {
        if (start?.moved) this.ignoreClickUntil = performance.now() + 350;
        start = null; this.dragging = false; this.syncMotion();
      };
      this.viewport.addEventListener('pointerup', finish);
      this.viewport.addEventListener('pointercancel', finish);
      this.viewport.addEventListener('lostpointercapture', event => {
        if (event.target === this.viewport) finish();
      });
      document.addEventListener('visibilitychange', () => this.syncMotion());
      this.motion.addEventListener('change', () => this.syncMotion());
    }
  }

  window.AncestryGallery = AncestryGallery;
  const host = document.querySelector('[data-gallery="floratas"]');
  if (host && window.FLORATAS_GALLERY) new AncestryGallery(host, FLORATAS_GALLERY, 'Ilustrações dos Floratas');
})();

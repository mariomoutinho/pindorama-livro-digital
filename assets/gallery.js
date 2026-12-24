'use strict';
(() => {
  class AncestryGallery {
    constructor(host, items, label) {
      this.items = items; this.index = 0; this.generation = 0;
      const icon = window.PindoramaIcons;
      const root = document.createElement('div'); root.className = 'ancestry-gallery'; root.setAttribute('role','region'); root.setAttribute('aria-label',label); root.setAttribute('aria-roledescription','galeria');
      const stage = document.createElement('div'); stage.className = 'gallery-stage';
      this.image = document.createElement('img'); this.image.className = 'gallery-image'; this.image.decoding = 'async';
      const zoom = document.createElement('button'); zoom.type = 'button'; zoom.className = 'gallery-zoom'; zoom.setAttribute('aria-label','Ampliar ilustração'); zoom.setAttribute('aria-haspopup','dialog'); zoom.append(this.image);
      const arrow = (direction, action) => {
        const button = document.createElement('button'); button.type = 'button'; button.className = 'gallery-arrow gallery-'+direction;
        button.setAttribute('aria-label',direction === 'previous' ? 'Ilustração anterior' : 'Próxima ilustração'); button.innerHTML = icon(direction); button.addEventListener('click',action); return button;
      };
      stage.append(arrow('previous',()=>this.select(this.index-1)),zoom,arrow('next',()=>this.select(this.index+1)));
      const thumbnails = document.createElement('div'); thumbnails.className = 'gallery-thumbnails'; thumbnails.setAttribute('role','group'); thumbnails.setAttribute('aria-label','Escolher ilustração');
      this.buttons = items.map((item,index) => {
        const button = document.createElement('button'); button.type = 'button'; button.setAttribute('aria-label','Mostrar ilustração '+(index+1)+' de '+items.length); button.setAttribute('aria-pressed',String(index===0));
        const thumbnail = document.createElement('img'); thumbnail.src = item.thumbnail; thumbnail.alt = ''; thumbnail.width = item.width; thumbnail.height = item.height; thumbnail.loading = 'lazy'; thumbnail.decoding = 'async';
        button.append(thumbnail); button.addEventListener('click',()=>this.select(index)); thumbnails.append(button); return button;
      });
      this.status = document.createElement('span'); this.status.className = 'visually-hidden'; this.status.setAttribute('role','status');
      root.append(stage,thumbnails,this.status); host.append(root);
      this.dialog = document.createElement('dialog'); this.dialog.className = 'art-dialog'; this.dialog.setAttribute('aria-label',label+' — imagem ampliada');
      const close = document.createElement('button'); close.type = 'button'; close.className = 'art-close'; close.textContent = '×'; close.setAttribute('aria-label','Fechar imagem ampliada');
      this.largeImage = document.createElement('img'); this.largeImage.decoding = 'async';
      this.dialog.append(close); document.body.append(this.dialog);
      close.addEventListener('click',()=>this.dialog.close());
      window.PindoramaNavigation.dismissOutside(this.dialog,()=>this.dialog.close());
      zoom.addEventListener('click',event=>{ if (this.suppressClick) { event.preventDefault(); this.suppressClick=false; return; } this.setImage(this.largeImage,this.items[this.index],true); this.dialog.append(this.largeImage); this.dialog.showModal(); });
      this.dialog.addEventListener('close',()=>{this.largeImage.remove();zoom.focus({preventScroll:true});});
      root.addEventListener('keydown',event=>{
        if (event.key==='ArrowRight'||event.key==='ArrowLeft') { event.preventDefault(); this.select(this.index+(event.key==='ArrowRight'?1:-1)); }
        else if (event.key==='Home'||event.key==='End') { event.preventDefault(); this.select(event.key==='Home'?0:items.length-1); }
      });
      let start = null;
      zoom.addEventListener('pointerdown',event=>{ start={x:event.clientX,y:event.clientY}; zoom.setPointerCapture(event.pointerId); });
      zoom.addEventListener('pointerup',event=>{
        if (!start) return;
        const dx=event.clientX-start.x,dy=event.clientY-start.y; start=null;
        if (Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3) { this.suppressClick=true; this.select(this.index+(dx<0?1:-1)); setTimeout(()=>{this.suppressClick=false;},350); }
      });
      zoom.addEventListener('pointercancel',()=>{start=null;});
      this.setImage(this.image,items[0]); this.update();
      dispatchEvent(new Event('pindorama:gallery-ready'));
    }
    setImage(image,item,large=false) {
      image.width=item.width; image.height=item.height; image.alt=item.alt;
      image.sizes=large?'90vw':'(max-width:512px) calc(100vw - 56px), 456px';
      image.srcset=item.srcset; image.src=item.src;
    }
    update() {
      this.buttons.forEach((button,index)=>button.setAttribute('aria-pressed',String(index===this.index)));
      const active=this.buttons[this.index],strip=active.parentElement;
      const itemBounds=active.getBoundingClientRect(),stripBounds=strip.getBoundingClientRect();
      if(itemBounds.left<stripBounds.left)strip.scrollLeft+=itemBounds.left-stripBounds.left-3;
      else if(itemBounds.right>stripBounds.right)strip.scrollLeft+=itemBounds.right-stripBounds.right+3;
      this.status.textContent='Ilustração '+(this.index+1)+' de '+this.items.length;
    }
    async select(index) {
      const selected=(index+this.items.length)%this.items.length, generation=++this.generation;
      if(selected===this.index)return;
      const next=new Image();this.setImage(next,this.items[selected]);
      try { await next.decode(); } catch { if(generation===this.generation)this.status.textContent='Não foi possível carregar esta ilustração.';return; }
      if(generation!==this.generation)return;
      this.index=selected;this.setImage(this.image,this.items[selected]);this.update();
      if(!matchMedia('(prefers-reduced-motion:reduce)').matches)this.image.animate([{opacity:.25},{opacity:1}],{duration:180});
    }
  }
  window.AncestryGallery=AncestryGallery;
  const host=document.querySelector('[data-gallery="floratas"]');
  if(host&&window.FLORATAS_GALLERY){
    const media=matchMedia('(max-width:768px)');let gallery;
    const initialize=()=>{if(media.matches&&!gallery)gallery=new AncestryGallery(host,FLORATAS_GALLERY,'Ilustrações dos Floratas');if(!media.matches&&gallery?.dialog.open)gallery.dialog.close();};
    media.addEventListener('change',initialize);initialize();
  }
})();

'use strict';
// Variante optativa: imagem principal e miniaturas; as esteiras existentes permanecem iguais.
(() => {
  class AncestrySlideshow extends window.AncestryGallery {
    constructor(host, items, label) {
      if (host.ancestryGallery) return host.ancestryGallery;
      super(host, items, label, {view:'slideshow'});
      this.interval = 6000;
      this.interacted = false;
      this.root = document.createElement('div');
      this.root.className = 'ancestry-gallery ancestry-slideshow'; this.root.hidden = true;
      this.root.setAttribute('role','region'); this.root.setAttribute('aria-label',label);
      this.preview = document.createElement('button'); this.preview.type = 'button'; this.preview.className = 'slideshow-main';
      this.preview.setAttribute('aria-haspopup','dialog');
      this.currentImage = this.makeImage(items[0]); this.preview.append(this.currentImage);
      this.preview.setAttribute('aria-label','Ampliar ilustração: '+items[0].alt);
      this.viewport = document.createElement('div'); this.viewport.className = 'slideshow-thumbnails';
      this.viewport.setAttribute('role','group'); this.viewport.setAttribute('aria-label','Selecionar personagem');
      this.buttons = items.map((item,index) => {
        const button = document.createElement('button'); button.type = 'button'; button.className = 'slideshow-thumbnail'; button.dataset.index = index;
        button.setAttribute('aria-label','Selecionar ilustração: '+item.alt); button.setAttribute('aria-pressed',String(index===0));
        const image = document.createElement('img'); image.src = item.thumbnail; image.width = item.thumbWidth; image.height = item.thumbHeight; image.alt = ''; image.decoding = 'async'; image.draggable = false;
        button.append(image); button.addEventListener('click',()=>this.select(index,false,true)); this.viewport.append(button); return button;
      });
      this.status = document.createElement('span'); this.status.className = 'visually-hidden'; this.status.setAttribute('role','status');
      this.root.append(this.preview,this.viewport,this.status); host.append(this.root); this.createDialog(label);
      this.preview.addEventListener('click',()=>{this.stop();this.open(this.index);});
      this.root.addEventListener('pointerdown',()=>this.stop(),{passive:true});
      this.root.addEventListener('keydown',event=>{
        this.stop(); const button=event.target.closest('.slideshow-thumbnail'); if(!button)return;
        const index=Number(button.dataset.index),destinations={ArrowRight:index+1,ArrowLeft:index-1,Home:0,End:items.length-1};
        if(Object.hasOwn(destinations,event.key)){event.preventDefault();this.select(destinations[event.key],true,true);}
      });
      this.root.addEventListener('focusin',()=>{this.focused=true;this.syncMotion();});
      this.root.addEventListener('focusout',event=>{this.focused=this.root.contains(event.relatedTarget);this.syncMotion();});
      this.root.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch'){this.hovering=true;this.syncMotion();}});
      this.root.addEventListener('pointerleave',()=>{this.hovering=false;this.syncMotion();});
      this.viewport.addEventListener('wheel',()=>this.stop(),{passive:true});
      document.addEventListener('visibilitychange',()=>this.syncMotion()); this.motion.addEventListener('change',()=>this.syncMotion());
      this.ready = this.currentImage.decode().then(()=>{
        this.root.hidden=false;host.classList.add('has-gallery');
        this.intersectionObserver = new IntersectionObserver(entries=>{this.inView=entries[0].isIntersecting;this.syncMotion();});
        this.intersectionObserver.observe(this.root);this.syncMotion();dispatchEvent(new Event('pindorama:gallery-ready'));return true;
      }).catch(()=>false);
    }
    makeImage(item) {
      const image=document.createElement('img');this.setImage(image,item);image.className='slideshow-image';
      image.sizes='(max-width:768px) 70vw, 360px';return image;
    }
    stop() {this.interacted=true;this.syncMotion();}
    syncMotion() {
      clearTimeout(this.timer);this.timer=null;
      if(this.interacted||this.motion.matches||this.focused||this.hovering||document.hidden||!this.inView||this.dialog?.open||this.root?.hidden)return;
      this.timer=setTimeout(()=>{this.timer=null;this.select(this.index+1,false,false);},this.interval);
    }
    async select(index,focus=false,manual=true) {
      if(manual)this.stop();
      const selected=(index+this.items.length)%this.items.length,button=this.buttons[selected];
      if(focus)button.focus({preventScroll:true});
      if(this.index===selected){this.syncMotion();return;}
      const token=this.selectionToken=(this.selectionToken||0)+1,next=this.makeImage(this.items[selected]);
      next.classList.add('is-entering');
      try {await next.decode();} catch {this.syncMotion();return;}
      if(token!==this.selectionToken)return;
      this.index=selected;const previous=this.currentImage;this.currentImage=next;this.preview.append(next);
      this.buttons.forEach((item,i)=>item.setAttribute('aria-pressed',String(i===selected)));
      this.preview.setAttribute('aria-label','Ampliar ilustração: '+this.items[selected].alt);
      if(manual)this.status.textContent=this.items[selected].alt;
      requestAnimationFrame(()=>{next.classList.remove('is-entering');previous.classList.add('is-leaving');});
      setTimeout(()=>previous.remove(),this.motion.matches?0:280);
      this.viewport.scrollTo({left:button.offsetLeft-(this.viewport.clientWidth-button.offsetWidth)/2,behavior:this.motion.matches?'instant':'smooth'});
      this.syncMotion();
    }
  }
  window.AncestrySlideshow=AncestrySlideshow;
})();

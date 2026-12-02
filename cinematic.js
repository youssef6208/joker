/* TM Medical cinematic motion system */
(() => {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const selectors = '.trust-grid > div,.section-heading,.catalog-tools,.product-card,.about-copy,.about-visual,.contact > .container,.detail-shell,.orders-wrap';
  const items=[...document.querySelectorAll(selectors)];
  items.forEach((el,i)=>{el.classList.add('cinematic-reveal');if(el.classList.contains('product-card'))el.style.transitionDelay=((i%4)*90)+'ms';});
  if(reduce||!('IntersectionObserver'in window)){items.forEach(el=>el.classList.add('is-visible'));}
  else{
    const io=new IntersectionObserver((entries,obs)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');obs.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -55px 0px'});
    items.forEach(el=>io.observe(el));
  }
  // Image shimmer is CSS-driven; this only adds a graceful loaded state.
  document.querySelectorAll('.product-image img,.detail-photo img,.hero-visual img').forEach(img=>{
    if(img.complete)img.classList.add('cinema-image-ready');
    else img.addEventListener('load',()=>img.classList.add('cinema-image-ready'),{once:true});
  });

})();

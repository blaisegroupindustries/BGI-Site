// Detalhes visuais da página inicial: inclinação das molduras, luz que segue o rato, cabeçalho.
(function(){
 var fine=window.matchMedia&&matchMedia('(pointer:fine)').matches,calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 var nav=document.querySelector('nav');
 function sc(){if(nav)nav.classList.toggle('scrolled',(window.pageYOffset||0)>8)}
 window.addEventListener('scroll',sc,{passive:true});sc();
 if(!fine||calm)return;
 // luz laranja que segue o rato dentro de cartões
 [].forEach.call(document.querySelectorAll('.niche,.price-card,.form-card,.founder-bar,.month-strip,.svc'),function(el){
  el.classList.add('spot');
  el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')});
 });
 // inclinação ligeira das molduras
 [].forEach.call(document.querySelectorAll('.tilt'),function(el){
  var raf;
  el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){el.style.transform='perspective(900px) rotateY('+(x*6)+'deg) rotateX('+(-y*5)+'deg) translateY(-3px)'})});
  el.addEventListener('pointerleave',function(){cancelAnimationFrame(raf);el.style.transform=''});
 });
})();

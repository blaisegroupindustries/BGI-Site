// Palco 3D do herói: segue o rato com inércia (só com rato, ecrã largo e sem "movimento reduzido").
(function(){
 var st=document.querySelector('.stage');if(!st)return;
 if(!matchMedia('(hover:hover) and (pointer:fine) and (min-width:901px)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 var hero=st.closest('.hero'),RX=4,RY=-9,tx=RX,ty=RY,cx=RX,cy=RY,raf=0,vis=true;
 function frame(){
  cx+=(tx-cx)*.085;cy+=(ty-cy)*.085;
  st.style.transform='rotateX('+cx.toFixed(2)+'deg) rotateY('+cy.toFixed(2)+'deg)';
  raf=(vis&&(Math.abs(tx-cx)>.01||Math.abs(ty-cy)>.01))?requestAnimationFrame(frame):0;
 }
 function go(){if(!raf&&vis)raf=requestAnimationFrame(frame)}
 hero.addEventListener('pointermove',function(e){
  var r=hero.getBoundingClientRect();
  ty=RY+((e.clientX-r.left)/r.width-.5)*9;tx=RX-((e.clientY-r.top)/r.height-.5)*6;go();
 });
 hero.addEventListener('pointerleave',function(){tx=RX;ty=RY;go()});
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(!vis&&raf){cancelAnimationFrame(raf);raf=0}}).observe(hero);
})();

// Inclinação 3D contida (≤3,2°) com inércia, só com rato e sem "movimento reduzido":
// molduras dos casos e as folhas dos serviços. Escreve só `transform`, sem variáveis CSS.
(function(){
 if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 function follow(area,el,base,fn,k){
  var tx=0,ty=0,cx=0,cy=0,raf=0,hov=false;
  function draw(){
   cx+=(tx-cx)*k;cy+=(ty-cy)*k;
   var rest=!hov&&Math.abs(cx)<.01&&Math.abs(cy)<.01;
   el.style.transform=rest?'':fn(cx,cy);
   raf=rest?0:requestAnimationFrame(draw);
  }
  area.addEventListener('pointermove',function(e){
   var r=area.getBoundingClientRect();
   ty=((e.clientX-r.left)/r.width-.5)*2;tx=((e.clientY-r.top)/r.height-.5)*2;hov=true;
   if(!raf)raf=requestAnimationFrame(draw);
  });
  area.addEventListener('pointerleave',function(){hov=false;tx=0;ty=0;if(!raf)raf=requestAnimationFrame(draw)});
 }
 [].forEach.call(document.querySelectorAll('.case .frame'),function(f){
  follow(f,f,'',function(x,y){return 'perspective(1100px) rotateX('+(-x*3.2).toFixed(2)+'deg) rotateY('+(y*3.2).toFixed(2)+'deg)'},.12);
 });
 var area=document.querySelector('.sec-head-split,.page-hero'),st=document.querySelector('.st-in');
 if(area&&st)follow(area,st,'',function(x,y){return 'rotateX('+(58-x*5).toFixed(2)+'deg) rotateZ('+(-34+y*7).toFixed(2)+'deg)'},.08);
})();

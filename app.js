// ---- Medição de visitas e cliques (WhatsApp, orçamento, telefone) ----
// Para ligar o Google Analytics 4, escreva o ID (ex.: 'G-XXXXXXXXXX') em BGI_GA_ID. Sem ID, nada é enviado.
var BGI_GA_ID='';
(function(){
 if(BGI_GA_ID){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+BGI_GA_ID;document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',BGI_GA_ID,{anonymize_ip:true})}
 window.bgiTrack=function(name,extra){
  try{var d=Object.assign({page:location.pathname},extra||{});
   if(window.gtag)gtag('event',name,d);
   if(window.plausible)plausible(name,{props:d});
   window.dataLayer=window.dataLayer||[];if(!window.gtag)dataLayer.push(Object.assign({event:name},d))}catch(e){}};
 document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var h=a.getAttribute('href')||'',n=a.getAttribute('data-track');
  var tipo=h.indexOf('wa.me')>-1?'whatsapp_clique':h.indexOf('pedido.html')>-1?'orcamento_clique':h.indexOf('tel:')===0?'telefone_clique':'';
  if(tipo)bgiTrack(tipo,{botao:n||'sem_nome'});
 },true);
})();

// Comportamento comum a todas as páginas (menu, progresso, animações, carrosséis)

// Endereços antigos do site de página única (#/pedido, #/portfolio...) -> páginas novas
function legacyRoute(){
 var h=location.hash;if(h.indexOf('#/')!==0)return;
 var p=h.slice(2).split('/').filter(Boolean),f=p[0]||'';
 var M={'':'/',branding:'branding.html',website:'website.html',marketing:'marketing.html',termos:'termos.html',pedido:'pedido.html'};
 var to;
 if(f==='portfolio'||f==='precos')to='/#'+f;
 else if(M[f]!==undefined)to=M[f]+(p.length>1?'#'+p.slice(1).join('/'):'');
 else to='/';
 location.replace(to);
}
legacyRoute();
window.addEventListener('hashchange',legacyRoute);

function toggleMenu(){
 var nl=document.getElementById('navLinks'),ic=document.querySelector('.menu-icon i');
 if(!nl)return;
 nl.classList.toggle('active');
 var mi0=document.querySelector('.menu-icon');if(mi0)mi0.setAttribute('aria-expanded',nl.classList.contains('active')?'true':'false');
 if(ic){ic.classList.toggle('fa-bars');ic.classList.toggle('fa-times')}
}
function closeMenu(){
 var nl=document.getElementById('navLinks');if(nl)nl.classList.remove('active');
 var mi0=document.querySelector('.menu-icon');if(mi0)mi0.setAttribute('aria-expanded','false');
 var ic=document.querySelector('.menu-icon i');if(ic){ic.classList.add('fa-bars');ic.classList.remove('fa-times')}
}
(function(){
 var mi=document.querySelector('.menu-icon');
 if(mi)mi.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleMenu()}});

 // barra de progresso de leitura
 var bar=document.getElementById('myBar');
 function prog(){
  if(!bar)return;
  var st=document.body.scrollTop||document.documentElement.scrollTop;
  var h=document.documentElement.scrollHeight-document.documentElement.clientHeight;
  bar.style.width=(h>0?(st/h)*100:0)+'%';
 }
 window.addEventListener('scroll',prog,{passive:true});prog();

 // cliques em links: fecha o menu; se o link aponta para a página atual, desliza em vez de recarregar
 function norm(p){return p.replace(/index\.html$/,'').replace(/\.html$/,'')}
 document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]');
  if(a&&!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.button===0&&!a.target){
   var u;try{u=new URL(a.href,location.href)}catch(x){u=null}
   if(u&&u.origin===location.origin&&norm(u.pathname)===norm(location.pathname)&&!u.search){
    if(!u.hash){e.preventDefault();closeMenu();window.scrollTo({top:0,behavior:'smooth'});return}
    var el=document.getElementById(decodeURIComponent(u.hash.slice(1)));
    if(el){e.preventDefault();closeMenu();el.scrollIntoView({behavior:'smooth'});
     try{history.pushState(null,'',u.pathname+u.hash)}catch(x){}return}
   }
  }
  if(!e.target.closest('.nav-links,.menu-icon'))closeMenu();
  else if(a)closeMenu();
 });

 // revelar elementos .reveal
 var rv=document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){
  var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible','active');o.unobserve(e.target)}})},{threshold:.08});
  [].forEach.call(rv,function(el){o.observe(el)});
 }else [].forEach.call(rv,function(el){el.classList.add('visible','active')});

 // deslizar o pop-up com o dedo
 var sp=document.getElementById('sp');
 if(sp){var x0=null;
  sp.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  sp.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;
   if(Math.abs(dx)>40)document.getElementById(dx<0?'sp-next':'sp-prev').click()},{passive:true});}
 // Esc fecha o menu
 document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});

 // imagens com carregamento suave
 [].forEach.call(document.querySelectorAll('img[loading=lazy]'),function(im){
  function ok(){im.classList.add('loaded')}
  if(im.complete)ok();else{im.addEventListener('load',ok);im.addEventListener('error',ok)}
 });

})();

// Atalho para o painel de administração: aparece só para quem já entrou como administrador neste navegador
(function(){
 try{if(localStorage.getItem('bgi_admin')!=='1')return}catch(e){return}
 var I='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>';
 function add(){
  var r=document.querySelector('.nav-right');
  if(r&&!r.querySelector('.btn-admin')){var a=document.createElement('a');a.href='/admin.html';a.className='btn-client btn-admin';a.setAttribute('aria-label','Abrir o painel de administração');a.innerHTML=I+'<span>Painel admin</span>';r.insertBefore(a,r.firstChild)}
  var l=document.getElementById('navLinks');
  if(l&&!l.querySelector('.nav-admin')){var li=document.createElement('li');li.className='only-m';li.innerHTML='<a href="/admin.html" class="nav-conta nav-admin">'+I+' Painel admin</a>';l.appendChild(li)}
  var m=document.querySelector('.mbar');
  if(m&&!m.querySelector('.mb-adm')){var b=document.createElement('a');b.className='mb-a mb-adm';b.href='/admin.html';b.innerHTML=I+'<span>Admin</span>';m.insertBefore(b,m.children[1]||null);m.style.gridTemplateColumns='1fr 1fr 1.7fr 1fr'}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();

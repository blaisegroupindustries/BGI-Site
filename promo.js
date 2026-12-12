// ============================================================
// PREÇOS DA BGI SERVIÇOS — único sítio para mudar valores e datas
// ------------------------------------------------------------
// Degrau 1 = preço de lançamento (até P.end). Degrau 2 = preço normal (depois).
// Cada item: id:[degrau1, degrau2]  (valores em MT, arredondados aos 100)
// Troca automática: depois de P.end o site mostra só o degrau 2,
// sem riscado, sem selo "Fundador" e sem temporizador.
// ============================================================
window.PROMO=(function(){
var P={
 // 31/12/2026 às 23:59 (hora de Moçambique, UTC+2)
 end:Date.parse('2026-12-31T23:59:59.999+02:00'),
 PRECOS:{
  start:[13500,16500],      // Pacote Start
  growth:[17000,21000],     // Pacote Growth (a partir de)
  site5:[13500,16500],      // Site institucional
  reservas:[18000,22000],   // Site com reservas (a partir de)
  loja:[32000,39000],       // Loja/catálogo online (a partir de)
  care:[5500,6500],         // Acompanhamento mensal
  seoa:[4800,6000],         // SEO avançado
  login:[7100,8900],        // Login de clientes
  pages:[4800,6000],        // +3 páginas
  cat:[9500,11900],         // Catálogo de produtos
  pay:[9500,11900],         // Pagamentos M-Pesa e E-Mola
  ia:[7100,8900],           // Assistente com IA
  book:[4800,6000],         // Reservas via WhatsApp
  dom:[4800,6000],          // Domínio e alojamento (1 ano)
  logo:[9500,11900],        // Logótipo e identidade visual
  posts:[6000,7500],        // 12 posts prontos
  ads:[4800,6000],          // Gestão de anúncios (mensal)
  more:[3600,4500]          // +8 posts por mês
 }
};
// Relógio: usa a hora do servidor (corrige relógios errados) e guarda a diferença na sessão.
var off=0;try{off=+sessionStorage.getItem('bgi_off')||0}catch(e){}
P.now=function(){return Date.now()+off};
P.on=function(){return P.now()<=P.end};
P.ep=function(k){var v=P.PRECOS[k];return P.on()?v[0]:v[1]};   // preço a cobrar agora
P.reg=function(k){return P.PRECOS[k][1]};                       // preço normal (degrau 2)
P.fm=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')};
P.price=function(k,u){var o=P.fm(P.ep(k))+' <span>'+(u||'MT')+'</span>';return P.on()?'<s class="p-old">'+P.fm(P.reg(k))+'</s> '+o:o};
P.sync=function(){
 if(!window.fetch||location.protocol==='file:')return;
 var t0=Date.now();
 fetch(location.pathname,{method:'HEAD',cache:'no-store'}).then(function(r){
  var d=Date.parse(r.headers.get('Date')||''),a=+(r.headers.get('Age')||0);if(isNaN(d))return;
  var t1=Date.now(),o=d+a*1000+(t1-t0)/2-t1;
  if(Math.abs(o)<120000)o=0;           // relógio certo (±2 min): não mexe
  var was=P.on();off=o;
  try{sessionStorage.setItem('bgi_off',String(o))}catch(e){return}
  if(P.on()!==was&&sessionStorage.getItem('bgi_off')===String(o))location.reload();
 }).catch(function(){});
};
function pad(x){return x<10?'0'+x:x}
function tick(){var d=P.end-P.now();if(d<=0){location.reload();return}
var s=Math.floor(d/1000),dd=Math.floor(s/86400),hh=Math.floor(s%86400/3600),mm=Math.floor(s%3600/60);
var t=dd+'d '+pad(hh)+'h '+pad(mm)+'m';var c=document.getElementById('pb-c');if(c)c.textContent=t;
var v=[dd,pad(hh),pad(mm),pad(s%60)],lb=['dias','horas','min','seg'];
[].forEach.call(document.querySelectorAll('[data-cd]'),function(e){
 var b=e.querySelectorAll('.u b');
 if(b.length!==4){e.innerHTML=lb.map(function(l,i){return '<span class="u"><b>'+v[i]+'</b><small>'+l+'</small></span>'}).join('');return}
 for(var i=0;i<4;i++)if(b[i].textContent!==String(v[i]))b[i].textContent=v[i]})}
P.apply=function(){
 [].forEach.call(document.querySelectorAll('[data-p]'),function(e){e.innerHTML=P.price(e.getAttribute('data-p'),e.getAttribute('data-u'))});
 [].forEach.call(document.querySelectorAll('[data-ps]'),function(e){var k=e.getAttribute('data-ps');e.textContent='Promoção: poupa '+P.fm(P.reg(k)-P.PRECOS[k][0])+' MT até 31/12';e.hidden=!P.on()});
 document.body.classList.toggle('promo-off',!P.on());
 if(P.on()){var b=document.getElementById('promo-bar');if(b)b.hidden=false;document.body.classList.add('promo-on');tick();setInterval(tick,15000)}
 P.sync()};
document.addEventListener('DOMContentLoaded',P.apply);
return P})();

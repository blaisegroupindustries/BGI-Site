(function(){
var h=document.querySelector('.bh');if(!h)return;
var st=h.querySelector('.bh-stage'),dots=h.querySelectorAll('.bh-dots i'),nav=document.querySelector('nav'),wait=0;
function set(k,v){h.style.setProperty(k,v)}
function sc(){var top=Math.max(0,nav.getBoundingClientRect().bottom);set('--top',top+'px');
 var len=h.offsetHeight-h.firstElementChild.offsetHeight;
 set('--s',innerWidth>900&&len>0?Math.max(0,Math.min(1,(top-h.getBoundingClientRect().top)/len)):0)}
addEventListener('scroll',sc,{passive:true});addEventListener('resize',sc);addEventListener('load',sc);sc();
h.addEventListener('mousemove',function(e){set('--mx',e.clientX/innerWidth*2-1);set('--my',e.clientY/innerHeight*2-1)});
function cur(){return Math.round(st.scrollLeft/st.clientWidth)}
['pointerdown','touchstart','wheel'].forEach(function(n){st.addEventListener(n,function(){wait=Date.now()+7000},{passive:true})});
st.addEventListener('scroll',function(){dots.forEach(function(d,i){d.classList.toggle('on',i===cur())})},{passive:true});
setInterval(function(){if(innerWidth<=900&&!document.hidden&&Date.now()>wait)st.scrollTo({left:(cur()+1)%3*st.clientWidth,behavior:'smooth'})},3000);
})();

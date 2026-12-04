(function(){var C=window.BGI_CFG;if(!C||C.url.indexOf('COLE')>-1||/\/(admin|conta)(\.html)?$/.test(location.pathname)||navigator.doNotTrack==='1'||/bgi_edit/.test(location.search)||localStorage.bgi_admin==='1')return;
var L=localStorage,U=C.url+'/rest/v1/',H={apikey:C.key,Authorization:'Bearer '+C.key,'Content-Type':'application/json',Prefer:'return=minimal'};
function post(t,b){return fetch(U+t,{method:'POST',headers:H,body:JSON.stringify(b),keepalive:true}).catch(function(){})}
function banner(){var d=document.createElement('div');d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;background:#0b1220;color:#e5edff;border:1px solid #2b4a8a;border-radius:12px;padding:12px 14px;font:14px system-ui;display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between';
d.innerHTML='<span>Usamos análise anónima (cliques, páginas, movimento do rato) para melhorar o site. Nunca gravamos o que escreve nos campos.</span><span><button id=bo style="background:#3b82f6;color:#fff;border:0;border-radius:8px;padding:8px 14px;margin-right:6px">Aceitar</button><button id=bn style="background:transparent;color:#9db4e8;border:1px solid #2b4a8a;border-radius:8px;padding:8px 14px">Recusar</button></span>';
document.body.appendChild(d);d.querySelector('#bo').onclick=function(){L.bgi_c='1';d.remove();go()};d.querySelector('#bn').onclick=function(){L.bgi_c='0';d.remove()}}
function go(){var vid=L.bgi_v||(L.bgi_v=crypto.randomUUID()),sid=crypto.randomUUID(),Q=[],R=[],seq=0,t0=Date.now(),ua=navigator.userAgent,q=new URLSearchParams(location.search),utm={},sd={},lc=[],lm=0,ls=0,rn=0;
['utm_source','utm_medium','utm_campaign'].forEach(function(k){if(q.get(k))utm[k]=q.get(k)});
var S={id:sid,visitor_id:vid,landing:location.pathname,referrer:document.referrer,utm:utm,device:/Mobi|Android/i.test(ua)?(/iPad|Tablet/i.test(ua)?'tablet':'mobile'):'desktop',browser:/Edg/.test(ua)?'Edge':/OPR/.test(ua)?'Opera':/Chrome/.test(ua)?'Chrome':/Firefox/.test(ua)?'Firefox':/Safari/.test(ua)?'Safari':'Outro',os:/Android/.test(ua)?'Android':/iPhone|iPad/.test(ua)?'iOS':/Windows/.test(ua)?'Windows':/Mac/.test(ua)?'macOS':'Outro',screen:screen.width+'x'+screen.height,lang:navigator.language,tz:(Intl.DateTimeFormat().resolvedOptions()||{}).timeZone};
fetch('https://ipapi.co/json/').then(function(r){return r.json()}).then(function(j){S.country=j.country_name;S.city=j.city}).catch(function(){}).then(function(){post('sessions',S)});
function ev(type,o){Q.push(Object.assign({session_id:sid,visitor_id:vid,type:type,page:location.pathname},o||{}))}
function rc(a){R.push([Date.now()-t0].concat(a))}
function flush(){if(Q.length)post('events',Q.splice(0));if(R.length)post('rec',{session_id:sid,seq:seq++,data:R.splice(0)})}
function doc(){var e=document.documentElement;return{w:e.scrollWidth,h:e.scrollHeight}}
ev('pageview',{data:{title:document.title}});rc(['r',innerWidth,innerHeight]);rc(['p',location.pathname]);
fetch(U+'experiments?active=eq.true&select=key,page,selector,variant_b',{headers:H}).then(function(r){return r.json()}).then(function(xs){(xs||[]).forEach(function(x){if(x.page!=='*'&&x.page!==location.pathname)return;var k='bgi_ab_'+x.key,v=L[k]||(L[k]=Math.random()<.5?'A':'B');if(v==='B'){var el=document.querySelector(x.selector);if(el)el.textContent=x.variant_b}ev('ab_view',{data:{exp:x.key,variant:v}})})}).catch(function(){});
addEventListener('click',function(e){var t=e.target,a=t.closest&&t.closest('a,button,[id]')||t,d=doc(),n=Date.now();
ev('click',{x:Math.round(e.pageX),y:Math.round(e.pageY),w:d.w,h:d.h,target:(a.tagName||'').toLowerCase()+(a.id?'#'+a.id:'')+' '+(a.innerText||'').trim().slice(0,40)});rc(['c',Math.round(e.pageX),Math.round(e.pageY)]);
lc=lc.filter(function(c){return n-c.t<1000});lc.push({t:n,x:e.pageX,y:e.pageY});if(lc.length>=3&&Math.abs(lc[0].x-e.pageX)<40&&Math.abs(lc[0].y-e.pageY)<40){ev('rage_click',{x:Math.round(e.pageX),y:Math.round(e.pageY)});lc=[]}
var l=t.closest&&t.closest('a[href]');if(l&&/wa\.me|whatsapp|^tel:|^mailto:/.test(l.href))ev('contact_click',{data:{href:l.href}})},true);
addEventListener('mousemove',function(e){var n=Date.now();if(n-lm>80&&R.length<4000){lm=n;rc(['m',Math.round(e.pageX),Math.round(e.pageY)])}},{passive:true});
addEventListener('scroll',function(){var n=Date.now();if(n-ls>150){ls=n;rc(['s',Math.round(scrollY)]);var d=doc(),p=Math.round((scrollY+innerHeight)/d.h*100);[25,50,75,100].forEach(function(m){if(p>=m-1&&!sd[location.pathname+m]){sd[location.pathname+m]=1;ev('scroll',{data:{pct:m}})}})}},{passive:true});
document.addEventListener('focusin',function(e){var f=e.target;if(/INPUT|TEXTAREA|SELECT/.test(f.tagName)&&f.type!=='password')ev('form_focus',{target:f.name||f.id||f.type})});
document.addEventListener('submit',function(e){ev('form_submit',{target:e.target.id||e.target.action})},true);
addEventListener('error',function(e){if(rn++<5)ev('js_error',{data:{msg:String(e.message).slice(0,200)}})});
setInterval(function(){if(!document.hidden)ev('ping')},10000);setInterval(flush,5000);addEventListener('pagehide',function(){ev('exit');flush()});
document.addEventListener('visibilitychange',function(){if(document.hidden)flush()})}
if(L.bgi_c==='1')go();else if(L.bgi_c!=='0'){if(document.body)banner();else addEventListener('DOMContentLoaded',banner)}})();

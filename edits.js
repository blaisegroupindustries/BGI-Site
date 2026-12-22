(function(){var C=window.BGI_CFG;if(!C||C.url.indexOf('COLE')>-1)return;
var H={apikey:C.key,Authorization:'Bearer '+C.key},U=C.url+'/rest/v1/',pg=location.pathname,ED=/bgi_edit/.test(location.search),L=localStorage;if(/\/$/.test(pg))pg+='index.html';
function Q(s){try{return document.querySelectorAll(s)}catch(e){return[]}}
function css(t){var s=document.createElement('style');s.textContent=t;document.head.appendChild(s)}
function ap(e){var v=e.value,a=e.action;if(a==='css'){css(v);return}
Q(e.selector).forEach(function(el){
if(a==='text')el.textContent=v;else if(a==='html')el.innerHTML=v;
else if(a==='image'){el.src=v;el.removeAttribute('srcset');if(el.parentNode&&el.parentNode.tagName==='PICTURE')el.parentNode.querySelectorAll('source').forEach(function(s){s.remove()})}
else if(a==='link')el.setAttribute('href',v);
else if(a==='style')el.style.cssText+=';'+v;
else if(a==='hide'){if(ED){el.style.opacity='.25';el.setAttribute('data-bgi-hidden','1')}else el.style.setProperty('display','none','important')}
else if(a==='remove')el.remove();
else if(a==='move'){var s=v==='up'?el.previousElementSibling:el.nextElementSibling;if(s){if(v==='up')el.parentNode.insertBefore(el,s);else el.parentNode.insertBefore(s,el)}}
else if(a==='clone')el.insertAdjacentElement('afterend',el.cloneNode(true));
else if(a==='add')el.insertAdjacentHTML('afterend',v)})}
window.BGI_apply=function(l){l.forEach(ap)};
function S(r){var m={};r.forEach(function(x){m[x.key]=x.value});
if(m.accent)css(':root{--yellow:'+m.accent+'!important;--accent:'+m.accent+'!important;--y1:'+m.accent+'!important;--y2:'+m.accent+'!important}');
if(m.whatsapp)Q('a[href*="wa.me"],a[href*="api.whatsapp.com"]').forEach(function(a){a.href=a.href.replace(/(wa\.me\/|phone=)\d+/,'$1'+m.whatsapp.replace(/\D/g,''))});
if(m.phone)Q('a[href^="tel:"]').forEach(function(a){a.href='tel:'+m.phone.replace(/\s/g,'')});
if(m.email)Q('a[href^="mailto:"]').forEach(function(a){a.href=a.href.replace(/^mailto:[^?]*/,'mailto:'+m.email)});
if(m.seo_desc){var d=document.querySelector('meta[name=description]');if(d)d.content=m.seo_desc}
if(m.custom_css)css(m.custom_css);
if(m.banner_on==='1'&&m.banner_text&&!sessionStorage.bgi_bn&&!ED){var b=document.createElement('div');b.style.cssText='position:relative;z-index:9999;background:'+(m.banner_bg||'#55c2f5')+';color:#053d6c;text-align:center;padding:10px 40px;font:600 14px system-ui';b.innerHTML=(m.banner_link?'<a href="'+m.banner_link+'" style="color:inherit;text-decoration:underline">':'<span>')+m.banner_text.replace(/</g,'&lt;')+(m.banner_link?'</a>':'</span>')+'<button aria-label="Fechar" style="position:absolute;right:10px;top:6px;background:none;border:0;font-size:20px;cursor:pointer;color:inherit">×</button>';b.querySelector('button').onclick=function(){sessionStorage.bgi_bn=1;b.remove()};document.body.insertBefore(b,document.body.firstChild)}
if(m.maint_on==='1'&&!L.bgi_admin&&!ED){document.body.innerHTML='<div style="min-height:100vh;display:grid;place-items:center;background:#053d6c;color:#ffffff;font:18px system-ui;text-align:center;padding:30px"><div><img src="/BGI_logo_branco.png" height="56" alt=""><h1 style="font-size:32px">Voltamos já</h1><p style="opacity:.8;max-width:420px">'+(m.maint_text||'Estamos a fazer melhorias no site.').replace(/</g,'&lt;')+'</p></div></div>'}}
function go(){Promise.all([fetch(U+'site_edits?select=*&order=created.asc&or=(page.eq.'+encodeURIComponent(pg)+',page.eq.*)',{headers:H}).then(function(r){return r.json()}),fetch(U+'site_settings?select=*',{headers:H}).then(function(r){return r.json()})]).then(function(a){if(Array.isArray(a[1]))S(a[1]);if(Array.isArray(a[0]))a[0].forEach(ap)}).catch(function(){})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();

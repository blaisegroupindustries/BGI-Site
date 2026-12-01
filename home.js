// Só na página inicial: formulário da análise gratuita (Formspree).
(function(){
 var f=document.getElementById('analise-form');if(!f)return;
 var ok=document.getElementById('analise-ok'),er=document.getElementById('analise-err'),b=f.querySelector('button[type=submit]');
 f.addEventListener('submit',function(e){
  e.preventDefault();er.classList.remove('show');
  var n=f.nome.value.trim(),t=f.whatsapp.value.replace(/[^\d+]/g,''),g=f.negocio.value.trim();
  if(n.length<2||t.replace(/\D/g,'').length<9||g.length<2){er.classList.add('show');(n.length<2?f.nome:t.replace(/\D/g,'').length<9?f.whatsapp:f.negocio).focus();return}
  b.disabled=true;var old=b.textContent;b.textContent='A enviar...';
  fetch(f.action,{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'}}).then(function(r){
   if(!r.ok)throw 0;f.style.display='none';ok.classList.add('show');ok.focus();
   if(window.bgiTrack)bgiTrack('analise_enviada');
  }).catch(function(){er.classList.add('show');b.disabled=false;b.textContent=old});
 });
})();

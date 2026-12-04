// Painel de voto da prévia (só para o Diogo e o Antigravity; não vai para julianaoliveira.es).
// Votos e comentários ficam neste navegador; «Copiar votos» gera o texto para colar no chat.
(function(){
var K='jo-voto-0412',d=document,pag=location.pathname.split('/').pop()||'index.html';
var V={};try{V=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
function salva(){try{localStorage.setItem(K,JSON.stringify(V))}catch(e){}}
var VER=[['index.html','Transformaciones B (ousada)'],['transformaciones-a.html','Transformaciones A (sóbria)'],['base.html','Sem fotos novas (como hoje)'],['resultados-r3.html','Resultados: atual × novo']];
var IT=[
 ['tx','Transformaciones (antes e depois)','#trabajos',['B ousada','A sóbria','Nenhuma, fica como está']],
 ['res','Resultados (anel de fotos)','#trabajos',['21 em cor','7 atuais','Mais ou menos fotos']],
 ['donde','«Cómo llegar» (bilhete novo)','#donde',['Aprovo','Mudar algo']],
 ['faq','Perguntas que deslizam','.faq',['Aprovo','Mudar algo']],
 ['ico','Ícone da aba (J Alex Brush)','',['Aprovo','Mudar algo']]];
var css='.vt-b{position:fixed;right:14px;top:14px;z-index:9999;min-height:48px;padding:0 18px;border-radius:999px;border:1.5px solid #D9B77E;background:#2E1426;color:#F3EBE1;font:700 15px/1 system-ui,sans-serif;box-shadow:0 8px 24px -8px #000}'
+'.vt-p{position:fixed;inset:auto 0 0 0;max-height:88svh;overflow:auto;z-index:10000;background:#F4EEE8;color:#1F1A22;border-radius:18px 18px 0 0;padding:18px 16px 28px;font:15px/1.45 system-ui,sans-serif;box-shadow:0 -12px 40px -10px #000}'
+'@media(min-width:760px){.vt-p{inset:14px 14px auto auto;width:400px;border-radius:18px}}'
+'.vt-p h3{margin:0 0 4px;font-size:18px}.vt-p .vt-s{margin:0 0 14px;color:#6B6270;font-size:13px}'
+'.vt-v{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 16px}.vt-v a{padding:10px 12px;border-radius:999px;border:1px solid #A57BB4;color:#4B1E5A;text-decoration:none;font-weight:600;font-size:13px}.vt-v a[aria-current]{background:#4B1E5A;color:#fff}'
+'.vt-i{border-top:1px dashed #9a8f86;padding:12px 0}.vt-i b{display:block;margin-bottom:6px}.vt-i b a{font-weight:400;font-size:13px;color:#4B1E5A;margin-left:6px}'
+'.vt-o{display:flex;flex-wrap:wrap;gap:6px}.vt-o button{min-height:44px;padding:0 12px;border-radius:10px;border:1px solid #b4aaa1;background:#fff;color:#1F1A22;font:600 14px system-ui,sans-serif}.vt-o button[aria-pressed=true]{background:#2E1426;color:#F3EBE1;border-color:#2E1426}'
+'.vt-i textarea{width:100%;margin-top:8px;min-height:44px;border-radius:10px;border:1px solid #b4aaa1;padding:8px;font:14px system-ui,sans-serif;box-sizing:border-box}'
+'.vt-a{display:flex;gap:8px;margin-top:14px}.vt-a button{flex:1;min-height:48px;border-radius:999px;border:0;font:700 15px system-ui,sans-serif}.vt-c{background:#4B1E5A;color:#fff}.vt-x{background:#e3dad3;color:#1F1A22}.vt-ok{margin:10px 0 0;font-size:13px;color:#4B1E5A;min-height:1em}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
var b=d.createElement('button');b.className='vt-b';b.type='button';b.textContent='Votar';d.body.appendChild(b);
var p=d.createElement('div');p.className='vt-p';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Votar');
var h='<h3>Prévia de 04/12 · votar</h3><p class="vt-s">Troque a versão aqui, role o site e marque. Fica salvo neste celular.</p><div class="vt-v">';
VER.forEach(function(v){h+='<a href="'+v[0]+(v[0]=='resultados-r3.html'?'':'#trabajos')+'"'+(v[0]==pag?' aria-current="page"':'')+'>'+v[1]+'</a>'});
h+='</div>';
IT.forEach(function(it){var x=V[it[0]]||{};h+='<div class="vt-i" data-k="'+it[0]+'"><b>'+it[1]+(it[2]?'<a href="'+(it[2][0]=='#'?it[2]:'#')+'" data-ir="'+it[2]+'">ver</a>':'')+'</b><div class="vt-o">';
 it[3].forEach(function(o){h+='<button type="button" aria-pressed="'+(x.o===o)+'">'+o+'</button>'});
 h+='</div><textarea placeholder="Comentário (opcional)">'+(x.c||'').replace(/</g,'&lt;')+'</textarea></div>'});
h+='<div class="vt-a"><button type="button" class="vt-c">Copiar votos</button><button type="button" class="vt-x">Fechar</button></div><p class="vt-ok" aria-live="polite"></p>';
p.innerHTML=h;d.body.appendChild(p);
b.onclick=function(){p.hidden=!p.hidden};p.querySelector('.vt-x').onclick=function(){p.hidden=true};
p.addEventListener('click',function(e){var t=e.target,i=t.closest('.vt-i');
 if(t.dataset.ir){e.preventDefault();var el=d.querySelector(t.dataset.ir);if(el){p.hidden=true;el.scrollIntoView({behavior:'smooth'})}return}
 if(i&&t.tagName=='BUTTON'){var k=i.dataset.k;V[k]=V[k]||{};V[k].o=t.textContent;i.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===t)});salva()}});
p.addEventListener('input',function(e){var i=e.target.closest('.vt-i');if(!i)return;var k=i.dataset.k;V[k]=V[k]||{};V[k].c=e.target.value;salva()});
p.querySelector('.vt-c').onclick=function(){var s='Votos da prévia 04/12 (Juliana):\n';IT.forEach(function(it){var x=V[it[0]]||{};s+='- '+it[1]+': '+(x.o||'sem voto')+(x.c?' — '+x.c:'')+'\n'});
 var ok=p.querySelector('.vt-ok');function feito(){ok.textContent='Copiado. Cole no chat.'}
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(s).then(feito,function(){prompt('Copie:',s)});else prompt('Copie:',s)};
})();

/* Perfil local: nome + telefone, sem login e sem servidor. Fica só neste aparelho (localStorage). */
(function(){
var W={
pt:{wt:'Bem-vindo(a) a Lições de vida',ws:'Crie seu perfil em 20 segundos. Sem senha e sem e-mail.',nm:'Seu nome',ph:'Telefone (com DDD)',cc:'País',go:'Entrar',ok:'Guardo meu nome e telefone apenas neste aparelho. Nenhum dado é enviado a servidor.',en1:'Digite seu nome (2 letras ou mais).',en2:'Telefone inválido. Use só números, com DDD.',en3:'Marque a caixa para continuar.',lg:'Idioma',
 pf:'Meu perfil',ed:'Editar perfil',sv:'Salvar',cn:'Cancelar',bk:'Backup do progresso',bkd:'Seu perfil e progresso ficam só neste aparelho. Baixe um arquivo para guardar ou levar para outro celular.',ex:'Baixar backup',im:'Restaurar backup',imok:'Backup restaurado.',imbad:'Arquivo inválido.',sh:'Convidar um amigo',shd:'Envie o link do app.',shb:'Compartilhar link',cp:'Link copiado.',hi:function(n){return 'Olá, '+n+'!';},wb:function(n){return 'Bem-vindo(a), '+n+'!';},vr:'Versão',unv:'O telefone é só um dado de perfil; não é verificado por SMS.',upd:'Nova versão disponível. Toque para atualizar.',inv:'Lições de vida: ideias de livros, histórias e erros famosos para decidir melhor. Abra pelo link:'},
en:{wt:'Welcome to Life Lessons',ws:'Create your profile in 20 seconds. No password, no email.',nm:'Your name',ph:'Phone number',cc:'Country',go:'Enter',ok:'I keep my name and phone only on this device. No data is sent to any server.',en1:'Enter your name (2+ letters).',en2:'Invalid phone. Use digits only.',en3:'Tick the box to continue.',lg:'Language',
 pf:'My profile',ed:'Edit profile',sv:'Save',cn:'Cancel',bk:'Progress backup',bkd:'Your profile and progress stay on this device only. Download a file to keep or move to another phone.',ex:'Download backup',im:'Restore backup',imok:'Backup restored.',imbad:'Invalid file.',sh:'Invite a friend',shd:'Send the app link.',shb:'Share link',cp:'Link copied.',hi:function(n){return 'Hi, '+n+'!';},wb:function(n){return 'Welcome, '+n+'!';},vr:'Version',unv:'The phone is just profile data; it is not verified by SMS.',upd:'New version available. Tap to update.',inv:'Life Lessons: ideas from books, stories and famous mistakes to decide better. Open it here:'},
es:{wt:'Bienvenido(a) a Lecciones de vida',ws:'Crea tu perfil en 20 segundos. Sin contraseña y sin correo.',nm:'Tu nombre',ph:'Teléfono',cc:'País',go:'Entrar',ok:'Guardo mi nombre y teléfono solo en este dispositivo. No se envían datos a ningún servidor.',en1:'Escribe tu nombre (2 letras o más).',en2:'Teléfono no válido. Usa solo números.',en3:'Marca la casilla para continuar.',lg:'Idioma',
 pf:'Mi perfil',ed:'Editar perfil',sv:'Guardar',cn:'Cancelar',bk:'Copia de seguridad',bkd:'Tu perfil y progreso quedan solo en este dispositivo. Descarga un archivo para guardarlo o llevarlo a otro móvil.',ex:'Descargar copia',im:'Restaurar copia',imok:'Copia restaurada.',imbad:'Archivo no válido.',sh:'Invitar a un amigo',shd:'Envía el enlace de la app.',shb:'Compartir enlace',cp:'Enlace copiado.',hi:function(n){return '¡Hola, '+n+'!';},wb:function(n){return '¡Bienvenido(a), '+n+'!';},vr:'Versión',unv:'El teléfono es solo un dato de perfil; no se verifica por SMS.',upd:'Nueva versión disponible. Toca para actualizar.',inv:'Lecciones de vida: ideas de libros, historias y errores famosos para decidir mejor. Ábrela aquí:'}};
var CCS=[['+55','🇧🇷 +55'],['+1','🇺🇸 +1'],['+351','🇵🇹 +351'],['+34','🇪🇸 +34'],['+44','🇬🇧 +44'],['+54','🇦🇷 +54'],['+56','🇨🇱 +56'],['+57','🇨🇴 +57'],['+52','🇲🇽 +52'],['+598','🇺🇾 +598'],['+595','🇵🇾 +595'],['+49','🇩🇪 +49'],['+39','🇮🇹 +39'],['+33','🇫🇷 +33'],['+81','🇯🇵 +81']];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var KEY='antes-do-erro.v1';
function lang(){return (window.LANG&&W[window.LANG])?window.LANG:'pt';}
function w(){return W[lang()];}
function store(){try{return JSON.parse(localStorage.getItem(KEY))||{};}catch(e){return {};}}
function getP(){return store().profile||null;}
function setP(p){var s=store();s.profile=p;try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}if(window.__S)window.__S.profile=p;}
function digits(x){return String(x||'').replace(/\D/g,'');}
function maskPhone(p){var d=digits(p.phone);return (p.cc||'')+' ••••'+d.slice(-3);}
function langChips(){return ['pt','en','es'].map(function(l){return '<button type="button" class="chip '+(lang()===l?'on':'')+'" data-pf="lang" data-k="'+l+'">'+({pt:'Português',en:'English',es:'Español'}[l])+'</button>';}).join('');}
function ccOptions(sel){return CCS.map(function(c){return '<option value="'+c[0]+'"'+(c[0]===sel?' selected':'')+'>'+c[1]+'</option>';}).join('');}
function form(p,edit){var t=w();
 return '<div class="pf-box"><h2>'+(edit?t.ed:t.wt)+'</h2>'+(edit?'':'<p class="sub">'+t.ws+'</p>')+
 (edit?'':'<div class="langsw" style="margin:14px 0">'+langChips()+'</div>')+
 '<label class="pf-l">'+t.nm+'<input id="pf-name" autocomplete="name" maxlength="60" value="'+esc(p?p.name:'')+'"></label>'+
 '<div class="pf-row"><label class="pf-l" style="flex:0 0 118px">'+t.cc+'<select id="pf-cc">'+ccOptions(p?p.cc:(lang()==='pt'?'+55':lang()==='es'?'+34':'+1'))+'</select></label>'+
 '<label class="pf-l" style="flex:1">'+t.ph+'<input id="pf-phone" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20" value="'+esc(p?p.phone:'')+'"></label></div>'+
 '<label class="pf-ck"><input type="checkbox" id="pf-ok"'+(edit?' checked':'')+'><span>'+t.ok+'</span></label>'+
 '<p class="small">'+t.unv+'</p><p class="pf-err" id="pf-err" role="alert"></p>'+
 '<button class="btn pri full" data-pf="save" style="margin-top:8px">'+(edit?t.sv:t.go)+'</button>'+(edit?'<button class="btn full" data-pf="cancel" style="margin-top:8px;text-align:center">'+t.cn+'</button>':'')+'</div>';}
var ov=null;
function show(p,edit){hide();ov=document.createElement('div');ov.id='welcome';ov.innerHTML=form(p,edit);document.body.appendChild(ov);document.body.classList.add('pf-open');var f=ov.querySelector('#pf-name');if(f&&!edit)setTimeout(function(){try{f.focus({preventScroll:true});}catch(e){}},100);}
function hide(){if(ov){ov.remove();ov=null;}document.body.classList.remove('pf-open');}
function validate(){var t=w(),n=ov.querySelector('#pf-name').value.trim().replace(/\s+/g,' '),ph=digits(ov.querySelector('#pf-phone').value),cc=ov.querySelector('#pf-cc').value,err=ov.querySelector('#pf-err');
 if(n.length<2){err.textContent=t.en1;return null;}
 if(ph.length<8||ph.length>12){err.textContent=t.en2;return null;}
 if(!ov.querySelector('#pf-ok').checked){err.textContent=t.en3;return null;}
 err.textContent='';return {name:n,cc:cc,phone:ph,created:(getP()||{}).created||new Date().toISOString().slice(0,10)};}
document.addEventListener('click',function(e){var b=e.target.closest('[data-pf]');if(!b)return;var a=b.dataset.pf;
 if(a==='lang'){var s=store();s.lang=b.dataset.k;try{localStorage.setItem(KEY,JSON.stringify(s));}catch(x){}location.reload();return;}
 if(a==='save'){var p=validate();if(!p)return;var first=!getP();setP(p);hide();if(window.__refreshMe)window.__refreshMe();if(first&&window.__toast)window.__toast(w().wb(p.name.split(' ')[0]));return;}
 if(a==='cancel'){hide();return;}
 if(a==='edit'){show(getP(),true);return;}
 if(a==='export'){var data=JSON.stringify(store());var bl=new Blob([data],{type:'application/json'});var u=URL.createObjectURL(bl);var l=document.createElement('a');l.href=u;l.download='licoes-de-vida-backup.json';document.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u);},1500);return;}
 if(a==='import'){var inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json';inp.onchange=function(){var f=inp.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o||typeof o!=='object'||!o.seen)throw 0;localStorage.setItem(KEY,JSON.stringify(o));location.reload();}catch(x){if(window.__toast)window.__toast(w().imbad);}};r.readAsText(f);};inp.click();return;}
 if(a==='share'){var url=location.href.split('#')[0];var txt=w().inv;if(navigator.share){navigator.share({title:'Lições de vida',text:txt,url:url}).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(txt+' '+url).then(function(){if(window.__toast)window.__toast(w().cp);});}return;}
});
/* bloco exibido no topo da aba Perfil */
window.__profileHTML=function(){var t=w(),p=getP();if(!p)return '';var ini=esc(p.name.trim().charAt(0).toUpperCase());
 return '<div class="pf-card"><div class="pf-av">'+ini+'</div><div style="flex:1;min-width:0"><b>'+esc(p.name)+'</b><div class="small">'+esc(maskPhone(p))+'</div></div><button class="chip" data-pf="edit">'+t.ed+'</button></div>'+
 '<div class="sec"><h3>'+t.sh+'</h3><p class="small">'+t.shd+'</p><button class="btn full" data-pf="share" style="margin-top:8px">'+t.shb+'</button></div>'+
 '<div class="sec"><h3>'+t.bk+'</h3><p class="small">'+t.bkd+'</p><div style="display:flex;gap:8px;margin-top:8px"><button class="btn" style="flex:1;text-align:center" data-pf="export">'+t.ex+'</button><button class="btn" style="flex:1;text-align:center" data-pf="import">'+t.im+'</button></div></div>';};
window.__profileName=function(){var p=getP();return p?p.name.split(' ')[0]:'';};
window.__profileInit=function(){if(!getP())show(null,false);};
/* aviso de nova versão (service worker) */
window.__updateBanner=function(){if(document.getElementById('upd'))return;var d=document.createElement('button');d.id='upd';d.textContent=w().upd;d.onclick=function(){location.reload();};document.body.appendChild(d);};
})();

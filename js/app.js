(function(){
'use strict';
var DATA=window.DATA;

/* ================= constantes ================= */
var REGION={BR:'Brasil',US:'Américas',AR:'Américas',MX:'Américas',CA:'Américas',UK:'Europa',DE:'Europa',FI:'Europa',DK:'Europa',SE:'Europa',ES:'Europa',IT:'Europa',GR:'Europa',AT:'Europa',CH:'Europa',FR:'Europa',PL:'Europa',NL:'Europa',PT:'Europa',RU:'Europa',TR:'Oriente Médio',IL:'Oriente Médio',EG:'África',ML:'África',ZA:'África',NG:'África',JP:'Ásia',KR:'Ásia',IN:'Ásia',CN:'Ásia',AU:'Oceania'};
var REGION_ORDER=['Brasil','Américas','Europa','Ásia','Oriente Médio','África','Oceania'];
var TRACKS={mente:'Mente & Hábitos',decisao:'Decisões & Pensamento',negocios:'Negócios & Estratégia',marketing:'Marketing & Vendas',dinheiro:'Dinheiro & Investimento',lideranca:'Liderança & Pessoas',sentido:'Sentido & Filosofia',carreira:'Carreira & Empreendedorismo BR',mundo:'Empresas do mundo',guerra:'Guerra & Estratégia',invencoes:'Invenções que duram'};
var TYPES={idea:'Ideia',story:'História',case:'Caso',fail:'Autópsia',dilemma:'Dilema'};
var TYPE_CHIPS=[['all','Tudo'],['idea','Ideias'],['story','Histórias'],['case','Casos'],['fail','Fracassos'],['dilemma','Dilemas']];
var AXES={risco:['Prudência','Ousadia'],tempo:['Agora','Futuro'],coletivo:['Eu','Nós'],regra:['Contexto','Princípio'],verdade:['Harmonia','Franqueza']};
var GOAL=5;
var PATTERN=['idea','story','idea','case','idea','fail','idea','dilemma','story','idea','fail','case'];
var INTERVALS=[1,3,7,16,35];
var ICONS={
check:'<polyline points="20 6 9 17 4 12"/>',
heart:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
share:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
flask:'<path d="M9 3h6"/><path d="M10 3v6L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9V3"/>',
x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
refresh:'<polyline points="23 4 23 10 17 10"/><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/>',
warn:'<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
undo:'<polyline points="1 4 1 10 7 10"/><path d="M3.5 15a9 9 0 1 0 2.1-9.4L1 10"/>',
volume:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',
play:'<polygon points="5 3 19 12 5 21 5 3"/>',
pause:'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
stop:'<rect x="5" y="5" width="14" height="14" rx="2"/>'
};
function ic(n){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[n]||'')+'</svg>';}

/* ================= utilidades ================= */
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function pad(n){return String(n).padStart(2,'0');}
function dkey(d){d=d||new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function addDays(n){var d=new Date();d.setDate(d.getDate()+n);return dkey(d);}
function norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function fmtDate(k){var p=k.split('-');return p[2]+'/'+p[1]+'/'+p[0];}

/* ================= estado ================= */
var KEY='antes-do-erro.v1';
var memStore=null;
function readStore(){try{var r=localStorage.getItem(KEY);if(r)return JSON.parse(r);}catch(e){}return memStore;}
function defaults(){return {xp:0,seen:{},likes:{},saves:{},ans:{},notes:{},review:{},days:{},axes:{},quiz:{ok:0,total:0},opened:{},lab:{premortem:[],decisions:[],inversions:[],wheel:[],risk:[]},goalDone:{},plans:{},lang:'pt',audio:{voice:'',vo:{pt:'',en:'',es:''},rate:0.95,suspense:'auto',mode:'resumo'}};}
var S=(function(){var d=defaults(),r=readStore();if(r){for(var k in r){d[k]=r[k];}}if(!d.lab)d.lab=defaults().lab;if(!d.audio)d.audio=defaults().audio;if(!d.audio.vo)d.audio.vo={pt:d.audio.voice||'',en:'',es:''};if(!d.plans)d.plans={};if(!d.lang)d.lang='pt';['premortem','decisions','inversions','wheel','risk'].forEach(function(k){if(!d.lab[k])d.lab[k]=[];});return d;})();
var saveT=null;
S.done=S.done||{};S.started=S.started||{};S.nudge=S.nudge||{};window.__S=S;window.__toast=function(m){toast(m);};window.__refreshMe=function(){try{viewMe();}catch(e){}};
function writeNow(){saveT=null;try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function persist(){memStore=JSON.parse(JSON.stringify(S));clearTimeout(saveT);saveT=setTimeout(writeNow,150);}
/* ao sair do app (iPhone suspende a página), grava na hora o que ainda estava esperando */
function flush(){if(saveT){clearTimeout(saveT);writeNow();}}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')flush();});
window.addEventListener('pagehide',flush);
function day(){var k=dkey();if(!S.days[k])S.days[k]={n:0,xp:0,ids:{}};return S.days[k];}

/* ================= conteúdo ================= */
var ITEMS=[],BY={};window.__ITEMS=ITEMS;
var LANG=window.LANG||S.lang||'pt';
function merge(a,b){for(var k in b){var v=b[k];if(v&&typeof v==='object'&&!Array.isArray(v)&&a[k]&&typeof a[k]==='object'&&!Array.isArray(a[k]))merge(a[k],v);else a[k]=v;}}
var LEG={'story:0':'AT','story:1':'UK','story:2':'US','story:3':'DE','story:4':'IT','story:5':'GR','story:6':'UK','story:7':'US','story:8':'IT','story:9':'UK','story:10':'BR','story:11':'BR','fail:2':'FI','fail:17':'BR','fail:20':'DE','fail:22':'BR','fail:23':'BR','case:4':'DK','case:11':'JP','case:19':'KR','case:22':'BR','case:23':'BR','case:24':'BR','case:25':'BR','case:26':'BR','case:27':'BR'};
var US_IDS={};['case:0','case:1','case:2','case:3','case:5','case:6','case:7','case:8','case:9','case:10','case:12','case:13','case:14','case:15','case:16','case:17','case:18','case:20','case:21'].forEach(function(x){US_IDS[x]=1;});
for(var fi=0;fi<24;fi++){var fk='fail:'+fi;if(!LEG[fk])LEG[fk]='US';}
for(var ck in US_IDS)LEG[ck]='US';
var AUTH={en:{'Marco Aurélio':'Marcus Aurelius','Sêneca':'Seneca','Aristóteles':'Aristotle','Epicteto':'Epictetus','Prática de carreira':'Career practice','Prática financeira':'Financial practice','Princípios de gestão':'Management principles','Princípio da startup enxuta':'Lean startup principle','Boas práticas societárias':'Corporate-governance best practice','Observação de mercado':'Market observation','Prática de negócios':'Business practice','Prática de empreendedorismo':'Entrepreneurship practice','Legislação brasileira (CLT; LC 123/2006)':'Brazilian legislation (CLT; LC 123/2006)','Lei Complementar 123/2006 e alterações':'Complementary Law 123/2006 and amendments','Lei Geral de Proteção de Dados (Lei 13.709/2018)':'General Data Protection Law (Law 13.709/2018)','Sebrae, BNDES, Finep (instituições brasileiras)':'Sebrae, BNDES, Finep (Brazilian institutions)','Origem japonesa; popularizações variadas':'Japanese origin; various popularizations','(Cartas a Lucílio)':'(Letters to Lucilius)','(relato de Mangel e Samaniego)':'(account by Mangel and Samaniego)'},
 es:{'Marco Aurélio':'Marco Aurelio','Sêneca':'Séneca','Aristóteles':'Aristóteles','Epicteto':'Epicteto','Prática de carreira':'Práctica de carrera','Prática financeira':'Práctica financiera','Princípios de gestão':'Principios de gestión','Princípio da startup enxuta':'Principio de la startup lean','Boas práticas societárias':'Buenas prácticas societarias','Observação de mercado':'Observación del mercado','Prática de negócios':'Práctica de negocios','Prática de empreendedorismo':'Práctica de emprendimiento','Legislação brasileira (CLT; LC 123/2006)':'Legislación brasileña (CLT; LC 123/2006)','Lei Complementar 123/2006 e alterações':'Ley Complementaria 123/2006 y modificaciones','Lei Geral de Proteção de Dados (Lei 13.709/2018)':'Ley General de Protección de Datos (Ley 13.709/2018)','Sebrae, BNDES, Finep (instituições brasileiras)':'Sebrae, BNDES, Finep (instituciones brasileñas)','Origem japonesa; popularizações variadas':'Origen japonés; popularizaciones variadas','(Cartas a Lucílio)':'(Cartas a Lucilio)','(relato de Mangel e Samaniego)':'(relato de Mangel y Samaniego)'}};
function trAuthor(a){var m=AUTH[LANG]||{};Object.keys(m).forEach(function(k){a=a.split(k).join(m[k]);});return a.replace(/ e /g,LANG==='es'?' y ':' & ');}
function reg(type,o,i){
  o.type=type;o.id=type+':'+i;o.lang='pt';
  if(o.book!==undefined)o.book0=o.book;
  if(!o.country)o.country=LEG[o.id]||(o.track==='carreira'?'BR':'');
  if(LANG!=='pt'){
    var ov=o.i18n&&o.i18n[LANG],ov2=(window.I18N&&window.I18N[LANG]||{})[o.id];
    if(ov){merge(o,ov);o.lang=LANG;}
    if(ov2){merge(o,ov2);o.lang=LANG;}
    if(o.author&&!(ov&&ov.author)&&!(ov2&&ov2.author))o.author=trAuthor(o.author);
  }
  ITEMS.push(o);BY[o.id]=o;
}
var COUNTRIES={BR:['Brasil','🇧🇷'],US:['Estados Unidos','🇺🇸'],UK:['Reino Unido','🇬🇧'],DE:['Alemanha','🇩🇪'],JP:['Japão','🇯🇵'],KR:['Coreia do Sul','🇰🇷'],FI:['Finlândia','🇫🇮'],DK:['Dinamarca','🇩🇰'],SE:['Suécia','🇸🇪'],ES:['Espanha','🇪🇸'],IT:['Itália','🇮🇹'],GR:['Grécia','🇬🇷'],AT:['Áustria','🇦🇹'],CH:['Suíça','🇨🇭'],IN:['Índia','🇮🇳'],CN:['China','🇨🇳'],PL:['Polônia','🇵🇱']};
DATA.ideas.forEach(function(r,i){reg('idea',{track:r[0],book:r[1],author:r[2],title:r[3],body:r[4],act:r[5],i18n:r[6]},i);});
DATA.stories.forEach(function(s,i){reg('story',s,i);});
DATA.cases.forEach(function(c,i){reg('case',c,i);});
DATA.fails.forEach(function(f,i){reg('fail',f,i);});
DATA.dilemmas.forEach(function(d,i){reg('dilemma',d,i);});
function titleOf(it){
  if(it.type==='idea'||it.type==='story')return it.title;
  if(it.type==='case')return it.company+' ('+it.year+')';
  if(it.type==='fail')return it.name+' ('+it.year+')';
  return it.q;
}
function subOf(it){
  var t=TYPES[it.type]+' · '+(TRACKS[it.track]||'');
  if(it.type==='idea')t+=' · '+it.book;
  return t;
}
function haystack(it){
  if(it._h)return it._h;
  var parts=[titleOf(it),it.track&&TRACKS[it.track],it.body,it.book,it.author,it.headline,it.pattern,it.hook,it.era,it.setup,it.title,it.company,it.name,it.result,it.lesson,it.act,(it.facts||[]).join(" ")];
  it._h=norm(parts.filter(Boolean).join(' '));return it._h;
}
function dailyDilemma(){
  var n=Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000);
  var ds=ITEMS.filter(function(x){return x.type==='dilemma';});
  return ds[n%ds.length];
}
function textOf(it){
  var T=window.T||function(x){return x;},t=titleOf(it),F='\n— '+({pt:'Lições de Vida',en:'Life Lessons',es:'Lecciones de Vida'}[LANG]);
  if(it.type==='idea')return t+'\n'+it.body+'\n'+T('Aplique hoje')+': '+it.act+'\n'+T('Fonte:')+' '+it.book+' ('+it.author+')'+F;
  if(it.type==='story')return t+' ('+it.era+')\n'+it.hook+'\n'+T('Lição')+': '+it.lesson+F;
  if(it.type==='case')return it.company+' ('+it.year+'): '+it.title+'\n'+({pt:'O que você faria?',en:'What would you do?',es:'¿Qué harías?'}[LANG])+'\n'+it.opts.map(function(o,i){return 'ABC'[i]+') '+o;}).join('\n')+F;
  if(it.type==='fail')return it.name+' ('+it.year+')\n'+it.headline+'\n'+T('Erro-padrão')+': '+it.pattern+F;
  return it.q+'\nA) '+it.a.t+'\nB) '+it.b.t+F;
}

/* ================= XP, streak, metas ================= */
function level(){return Math.floor(Math.sqrt(S.xp/40))+1;}
function levelFloor(l){return 40*(l-1)*(l-1);}
function streak(){
  var n=0,d=new Date();
  var t=S.days[dkey(d)];
  if(!(t&&t.n>=GOAL))d.setDate(d.getDate()-1);
  for(;;){var e=S.days[dkey(d)];if(e&&e.n>=GOAL){n++;d.setDate(d.getDate()-1);}else break;}
  return n;
}
function toast(msg){var t=$('#toast');t.textContent=window.T?window.T(msg):msg;t.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(function(){t.classList.remove('on');},2200);}
function addXP(n,why){
  var before=level();S.xp+=n;day().xp+=n;
  if(level()>before)toast('Subiu para o nível '+level()+'!');
  persist();hud();
}
function hud(){
  $('#h-streak').textContent=streak();
  var n=Math.min(day().n,GOAL);
  $('#h-goal').textContent=n+'/'+GOAL;
  $('#h-lvl').textContent='Nv '+level();
}
function markSeen(id){
  var d=day();
  if(!d.ids[id]){d.ids[id]=1;d.n++;if(d.n===GOAL&&!S.goalDone[dkey()]){S.goalDone[dkey()]=1;addXP(20);toast('Meta do dia concluída! +20 XP');}}
  if(!S.seen[id]){S.seen[id]=1;addXP(2);}else{persist();hud();}
}
function addReview(id,days){if(!S.review[id])S.review[id]={box:0,due:addDays(days||1)};}

/* ================= cartões ================= */
function metaHTML(it,daily){
  return '<div class="meta"><span class="dot"></span>'+(daily?'Dilema do dia':TYPES[it.type])+'<span class="tr">· '+esc(TRACKS[it.track]||'')+'</span>'+(LANG!=='pt'&&it.lang==='pt'?'<span class="ptflag" title="Conteúdo em português">PT</span>':'')+'</div>';
}
function railHTML(it){
  var id=it.id;
  function b(act,icon,label,on){return '<button data-act="'+act+'" data-id="'+id+'" class="'+(on?'on':'')+'" aria-label="'+label+'"><span class="ic">'+ic(icon)+'</span><span>'+label+'</span></button>';}
  return '<div class="rail">'+b('like','heart','Curtir',S.likes[id])+b('save','bookmark','Salvar',S.saves[id])+b('listen','volume','Ouvir',AU&&AU.active&&AU.id===id)+b('deep','layers','Aprofundar',false)+b('done','check',S.done[id]?'Concluída':'Concluir',S.done[id])+b('share','share','Copiar',false)+'</div>';
}
var HEART='<div class="heart" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></div>';

function ideaBody(it){
  return '<div class="body"><h2 class="title">'+esc(it.title)+'</h2><p class="text">'+esc(it.body)+'</p><div class="act"><small>Aplique hoje</small>'+esc(it.act)+'</div><p class="src">Fonte: <b>'+esc(it.book)+'</b> · '+esc(it.author)+'</p></div>';
}
function storySlides(it){
  var a=[{k:'title'}];
  it.slides.forEach(function(t){a.push({k:'text',t:t});});
  a.push({k:'quiz'});a.push({k:'lesson'});return a;
}
function storyHTML(it,i){
  var sl=storySlides(it);i=Math.max(0,Math.min(sl.length-1,i));var s=sl[i];
  var bars=sl.map(function(_,k){return '<i class="'+(k<=i?'d':'')+'"></i>';}).join('');
  var inner='',taps='',nav='';
  var ans=S.ans[it.id];
  if(s.k==='title'){
    inner='<div class="eyebrow">'+esc(it.era)+'</div><h2 class="title" style="margin-top:8px">'+esc(it.title)+'</h2><p class="hookline">'+esc(it.hook)+'</p><p class="hint">Toque à direita para avançar e à esquerda para voltar.</p>';
  }else if(s.k==='text'){
    inner='<div class="eyebrow">'+esc(it.era)+' · '+i+'/'+it.slides.length+'</div><p class="big">'+esc(s.t)+'</p>';
  }else if(s.k==='quiz'){
    var o=it.quiz.o.map(function(t,k){
      var cls='';if(ans!==undefined){if(k===it.quiz.a)cls='right';else if(k===ans)cls='wrong';}
      return '<button class="opt '+cls+'" data-act="quiz" data-id="'+it.id+'" data-k="'+k+'"'+(ans!==undefined?' disabled':'')+'><span class="l">'+'ABCD'[k]+'</span>'+esc(t)+'</button>';
    }).join('');
    inner='<div class="eyebrow">Teste rápido</div><p class="big">'+esc(it.quiz.q)+'</p><div class="opts">'+o+'</div>'+(ans!==undefined?'<div class="reveal"><h4>'+(ans===it.quiz.a?'Correto':'Não foi dessa vez')+'</h4><p>'+esc(it.quiz.why)+'</p></div>':'');
    if(ans!==undefined)nav='<div class="nav"><button class="btn pri full" data-act="snext">Ver a lição</button></div>';
  }else{
    inner='<div class="eyebrow">A lição para a vida</div><p class="big">'+esc(it.lesson)+'</p><p class="src">'+esc(it.src||'')+'</p><p class="hint">Toque em Aprofundar para rever a história inteira.</p>';
  }
  if(s.k!=='quiz')taps='<div class="taps"><button data-act="sprev" aria-label="Slide anterior"></button><button data-act="snext" aria-label="Próximo slide"></button></div>';
  return '<div class="bars">'+bars+'</div><div class="slidebox"><div class="slide">'+inner+'</div>'+taps+'</div>'+nav;
}
function caseBody(it){
  var a=S.ans[it.id];
  var o=it.opts.map(function(t,k){
    var cls='';if(a!==undefined){if(k===it.real)cls='real';else if(k===a)cls='picked';}
    return '<button class="opt '+cls+'" data-act="case" data-id="'+it.id+'" data-k="'+k+'"'+(a!==undefined?' disabled':'')+'><span class="l">'+'ABC'[k]+'</span>'+esc(t)+(a!==undefined&&k===it.real?'<span class="tagmini">decisão real</span>':'')+(a!==undefined&&k===a?'<span class="tagmini" style="background:var(--ac)">sua escolha</span>':'')+'</button>';
  }).join('');
  var rev='';
  if(a!==undefined){
    rev='<div class="reveal"><h4>'+(a===it.real?'Você escolheu o mesmo caminho da empresa':'A empresa escolheu outro caminho')+'</h4><p>'+esc(it.result)+'</p><h4>Análise</h4><p>'+esc(it.analysis)+'</p><h4>Lição</h4><p>'+esc(it.lesson)+'</p></div>';
  }
  return '<div class="body"><h2 class="title">'+esc(it.company)+', '+esc(it.year)+'</h2><p class="text" style="font-weight:600;color:var(--paper)">'+esc(it.title)+'</p><p class="text" style="margin-top:8px">'+esc(it.setup)+'</p><p class="text" style="margin-top:12px;color:var(--ac);font-weight:700">'+esc(it.q)+'</p><div class="opts">'+o+'</div>'+rev+'</div>';
}
function failBody(it,sheet){
  var h='<div class="body"><h2 class="title">'+esc(it.name)+' <span style="color:var(--mute);font-weight:600;font-size:.6em">'+esc(it.year)+'</span></h2><p class="text">'+esc(it.headline)+'</p>';
  var facts=sheet?it.facts:it.facts.slice(0,3);
  h+='<ul class="facts">'+facts.map(function(f){return '<li>'+esc(f)+'</li>';}).join('')+'</ul>';
  h+='<div><span class="pattern"><small>Erro-padrão</small>'+esc(it.pattern)+'</span></div>';
  if(sheet){
    h+='<div class="reveal"><h4>Por que aconteceu (análise)</h4><ul>'+it.causes.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul><h4>Como não repetir</h4><ul>'+it.avoid.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul><h4>Perguntas para você</h4><ul>'+it.ask.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul><h4>Nota de precisão</h4><p>'+esc(it.note)+'</p></div>';
  }else{
    h+='<p class="hint">Toque em Aprofundar para ver causas, como não repetir e perguntas para você.</p>';
  }
  return h+'</div>';
}
function dilemmaBody(it){
  var a=S.ans[it.id];
  function opt(key,o){
    var cls=a===key?'picked':'';
    return '<button class="opt '+cls+'" data-act="dil" data-id="'+it.id+'" data-k="'+key+'"'+(a?' disabled':'')+'><span class="l">'+key.toUpperCase()+'</span>'+esc(o.t)+'</button>';
  }
  var rev='';
  if(a){
    var chosen=it[a],ax=chosen.ax,lab=AXES[ax[0]][ax[1]>0?1:0];
    rev='<div class="reveal"><h4>O que sua escolha indica</h4><p>Tendência a <b>'+esc(lab.toLowerCase())+'</b> neste dilema. Não existe resposta certa: o que importa é o motivo.</p><h4>Para pensar</h4><p>'+esc(it.reflect)+'</p><p class="hint">Este app não mostra estatísticas de outras pessoas: ele não tem esses dados.</p></div>';
  }
  return '<div class="body"><h2 class="title" style="font-size:clamp(24px,6.4vw,32px)">'+esc(it.q)+'</h2><div class="opts">'+opt('a',it.a)+opt('b',it.b)+'</div>'+rev+'</div>';
}
function cardInner(it,sheet,st){
  var core;
  if(it.type==='idea')core=ideaBody(it);
  else if(it.type==='story')core='<div class="story" data-id="'+it.id+'" data-i="'+((st&&st.i)||0)+'">'+storyHTML(it,(st&&st.i)||0)+'</div>';
  else if(it.type==='case')core=caseBody(it);
  else if(it.type==='fail')core=failBody(it,sheet);
  else core=dilemmaBody(it);
  return metaHTML(it,it._daily)+core+railHTML(it)+HEART;
}
function cardHTML(it,sheet){
  return '<article class="card t-'+it.type+(sheet?' inline sheetcard':'')+'" data-card="'+it.id+'" data-id="'+it.id+'" data-type="'+it.type+'">'+cardInner(it,sheet,{i:0})+'</article>';
}
function rerender(id){
  var it=BY[id];
  $$('[data-card="'+id+'"]').forEach(function(el){
    var old=el.querySelector('.story');var i=old?+old.dataset.i:0;
    el.innerHTML=cardInner(it,el.classList.contains('sheetcard'),{i:i});
  });
}
function syncRail(id){
  $$('[data-card="'+id+'"]').forEach(function(el){
    var l=el.querySelector('[data-act=like]'),s=el.querySelector('[data-act=save]');
    if(l)l.classList.toggle('on',!!S.likes[id]);
    if(s)s.classList.toggle('on',!!S.saves[id]);
  });
}

/* ================= feed ================= */
var feedEl=$('#feed');
var F={type:'all',track:'all',count:0,queues:{},started:false};
function refill(type){
  var a=ITEMS.filter(function(x){return x.type===type&&(F.track==='all'||x.track===F.track);});
  var pend=a.filter(function(x){return !S.done[x.id];});if(pend.length)a=pend;
  var un=a.filter(function(x){return !S.seen[x.id];}),sn=a.filter(function(x){return S.seen[x.id];});
  F.queues[type]=shuffle(un).concat(shuffle(sn));
}
function nextItem(){
  var types=F.type==='all'?PATTERN:[F.type];
  for(var t=0;t<types.length;t++){
    var type=types[(F.count+t)%types.length];
    if(!F.queues[type]||!F.queues[type].length)refill(type);
    var q=F.queues[type];
    if(q.length){F.count+=t+1;return q.shift();}
  }
  return null;
}
var io=new IntersectionObserver(function(es){
  es.forEach(function(e){
    var el=e.target;
    if(e.isIntersecting&&e.intersectionRatio>=0.65){clearTimeout(el._t);el._t=setTimeout(function(){markSeen(el.dataset.id);},1300);}
    else clearTimeout(el._t);
  });
},{root:feedEl,threshold:[0,0.65]});
function appendBatch(n,first){
  var html='',used={};
  if(first&&F.type==='all'&&F.track==='all'){
    var d=dailyDilemma();
    if(S.ans[d.id]===undefined&&!S.done[d.id]){d._daily=true;html+=cardHTML(d,false);used[d.id]=1;
      if(F.queues.dilemma)F.queues.dilemma=F.queues.dilemma.filter(function(x){return x.id!==d.id;});}
  }
  for(var i=0;i<n;i++){
    var it=nextItem();if(!it)break;
    if(used[it.id])continue;used[it.id]=1;
    html+=cardHTML(it,false);
  }
  if(!html&&first)html='<div class="card"><div class="body"><h2 class="title">Nada por aqui ainda</h2><p class="text">Esta combinação de filtro e trilha não tem conteúdo. Toque em “Tudo” ou remova a trilha.</p></div></div>';
  var before=feedEl.children.length;
  feedEl.insertAdjacentHTML('beforeend',html);
  for(var k=before;k<feedEl.children.length;k++){if(feedEl.children[k].dataset.id)io.observe(feedEl.children[k]);}
}
function restartFeed(){
  $$('.card',feedEl).forEach(function(c){io.unobserve(c);});
  feedEl.innerHTML='';F.count=0;F.queues={};
  appendBatch(8,true);feedEl.scrollTop=0;chips();
}
var ticking=false;
feedEl.addEventListener('scroll',function(){
  if(ticking)return;ticking=true;
  requestAnimationFrame(function(){ticking=false;
    if(feedEl.scrollTop+feedEl.clientHeight*3>feedEl.scrollHeight)appendBatch(6,false);
  });
},{passive:true});
function chips(){
  var h=TYPE_CHIPS.map(function(c){return '<button class="chip '+(F.type===c[0]?'on':'')+'" data-act="ftype" data-k="'+c[0]+'">'+c[1]+'</button>';}).join('');
  if(F.track!=='all')h='<button class="chip track" data-act="cleartrack">'+esc(TRACKS[F.track])+' ✕</button>'+h;
  $('#chips').innerHTML=h;
}

/* ================= sheet ================= */
function openSheet(title,html,itemId){
  $('#sheet-title').textContent=title;
  $('#sheetbody').innerHTML=html;$('#sheetbody').scrollTop=0;
  $('#sheet-actions').innerHTML=(itemId?'<button class="x" data-act="save" data-id="'+itemId+'" aria-label="Salvar">'+ic('bookmark')+'</button>':'')+'<button class="x" data-act="close" aria-label="Fechar">'+ic('x')+'</button>';
  $('#scrim').classList.add('on');$('#sheet').classList.add('on');
  if(itemId)syncSaveBtn(itemId);
}
function syncSaveBtn(id){var b=$('#sheet-actions [data-act=save]');if(b){b.style.background=S.saves[id]?'var(--idea)':'';b.style.color=S.saves[id]?'var(--ink)':'';}}
function closeSheet(){$('#scrim').classList.remove('on');$('#sheet').classList.remove('on');}
function openItemLegacy(id,title){
  var it=BY[id];if(!it)return;
  S.opened[id]=1;persist();
  var extra='';
  if(it.type==='idea'){
    var rel=ITEMS.filter(function(x){return x.type==='idea'&&x.id!==it.id&&(x.book===it.book||x.track===it.track);}).sort(function(a,b){return (b.book===it.book)-(a.book===it.book);}).slice(0,4);
    extra='<div class="sec"><h3>Ideias relacionadas</h3><div class="list">'+rel.map(rowHTML).join('')+'</div></div>';
  }
  if(it.type==='story'){
    extra='<div class="sec"><h3>Texto completo</h3><div class="reveal">'+it.slides.map(function(t){return '<p style="margin:0 0 10px">'+esc(t)+'</p>';}).join('')+'<h4>Lição</h4><p>'+esc(it.lesson)+'</p><p class="small">'+esc(it.src||'')+'</p></div></div>';
  }
  if(it.type==='fail'){
    var rel2=ITEMS.filter(function(x){return x.type==='fail'&&x.id!==it.id&&x.track===it.track;}).slice(0,3);
    if(rel2.length)extra='<div class="sec"><h3>Autópsias parecidas</h3><div class="list">'+rel2.map(rowHTML).join('')+'</div></div>';
  }
  openSheet(title||TYPES[it.type],cardHTML(it,true)+extra,id);
}

/* ================= linhas de lista ================= */
function rowHTML(it){
  return '<button class="row t-'+it.type+(S.done[it.id]?' isdone':'')+'" data-act="open" data-id="'+it.id+'"><span class="sw"></span><span class="tx"><b>'+esc(titleOf(it))+'</b><span>'+esc(subOf(it))+'</span></span>'+(S.done[it.id]?'<span class="ck">✓</span>':(S.started[it.id]?'<span class="ck on">…</span>':''))+'</button>';
}

/* ================= telas ================= */
function countSeen(type){return ITEMS.filter(function(x){return x.type===type&&S.seen[x.id];}).length;}
function viewExplore(){
  var tr=Object.keys(TRACKS).map(function(k){
    var all=ITEMS.filter(function(x){return x.track===k;}),seen=all.filter(function(x){return S.seen[x.id];}).length;
    return '<button class="tile" data-act="track" data-k="'+k+'"><b>'+esc(TRACKS[k])+'</b><span>'+all.length+' conteúdos · '+seen+' vistos</span><div class="prog"><i style="width:'+Math.round(100*seen/Math.max(1,all.length))+'%"></i></div></button>';
  }).join('');
  var books={};
  ITEMS.forEach(function(x){if(x.type==='idea'){(books[x.book]=books[x.book]||{a:x.author,n:0}).n++;}});
  var bl=Object.keys(books).sort(function(a,b){return books[b].n-books[a].n||a.localeCompare(b);});
  var shelf=bl.map(function(b){return '<button class="row" data-act="book" data-k="'+esc(b)+'"><span class="sw"></span><span class="tx"><b>'+esc(b)+'</b><span>'+esc(books[b].a)+' · '+books[b].n+' ideia'+(books[b].n>1?'s':'')+'</span></span></button>';}).join('');
  var cc={};ITEMS.forEach(function(x){if(x.country)(cc[x.country]=cc[x.country]||[]).push(x);});
  function ctile(k){var all=cc[k],dn=all.filter(function(x){return S.done[x.id];}).length;return '<button class="tile" data-act="country" data-k="'+k+'"><span class="fl">'+COUNTRIES[k][1]+'</span><b>'+COUNTRIES[k][0]+'</b><span>'+all.length+' conteúdos · '+dn+' concluídos</span><div class="prog"><i style="width:'+Math.round(100*dn/Math.max(1,all.length))+'%"></i></div></button>';}
  var byReg={};Object.keys(cc).forEach(function(k){(byReg[REGION[k]||'Europa']=byReg[REGION[k]||'Europa']||[]).push(k);});
  var ctiles=REGION_ORDER.filter(function(r){return byReg[r];}).map(function(r){return '<h4 class="reg">'+r+'</h4><div class="grid2">'+byReg[r].sort(function(a,b){return cc[b].length-cc[a].length;}).map(ctile).join('')+'</div>';}).join('');
  var pd=pending(),prog=pd.length?'<div class="sec"><h3>Em andamento</h3><div class="list">'+pd.slice(0,6).map(function(i){return rowHTML(BY[i]);}).join('')+'</div></div>':'';
  var up=(window.UPDATES||[])[0],news='';
  if(up){news='<div class="sec"><h3>Novidades</h3><p class="small">'+esc(up.date)+' · '+esc((up.title&&(up.title[LANG]||up.title.pt))||'')+'</p><div class="list">'+up.ids.filter(function(i){return BY[i];}).map(function(i){return rowHTML(BY[i]);}).join('')+'</div></div>';}
  var fails=ITEMS.filter(function(x){return x.type==='fail';}).map(rowHTML).join('');
  var stories=ITEMS.filter(function(x){return x.type==='story';}).map(rowHTML).join('');
  var cases=ITEMS.filter(function(x){return x.type==='case';}).map(rowHTML).join('');
  $('#p-explore').innerHTML='<h2>Explorar</h2><p class="sub">'+ITEMS.length+' conteúdos: ideias de livros, histórias, casos, fracassos e dilemas.</p>'+
   '<label class="search">'+ic('search')+'<input id="q" type="search" placeholder="Buscar: Kodak, hábito, negociação…" autocomplete="off"></label><div id="qres"></div>'+
   prog+news+'<div class="sec"><h3>Países e povos</h3>'+ctiles+'</div>'+
   '<div class="sec"><h3>Trilhas</h3><div class="grid2">'+tr+'</div></div>'+
   '<div class="sec"><h3>Arquivo de fracassos</h3><div class="list">'+fails+'</div></div>'+
   '<div class="sec"><h3>Histórias</h3><div class="list">'+stories+'</div></div>'+
   '<div class="sec"><h3>Casos para simular</h3><div class="list">'+cases+'</div></div>'+
   '<div class="sec"><h3>Estante ('+bl.length+' fontes)</h3><div class="list">'+shelf+'</div></div>';
}
function doSearch(q){
  var out=$('#qres');q=norm(q).trim();
  if(!q){out.innerHTML='';return;}
  var toks=q.split(/\s+/);
  var res=ITEMS.filter(function(it){var h=haystack(it);return toks.every(function(t){return h.indexOf(t)>=0;});}).slice(0,30);
  out.innerHTML='<div class="sec"><h3>'+res.length+' resultado'+(res.length===1?'':'s')+'</h3><div class="list">'+(res.map(rowHTML).join('')||'<div class="empty">Nada encontrado. Tente outra palavra.</div>')+'</div></div>';
}
function viewSaved(){
  var keys=Object.keys(S.saves).filter(function(k){return BY[k];});
  var h='<h2>Salvos</h2><p class="sub">Suas ideias guardadas, com anotações. Ideias salvas entram na revisão espaçada.</p>';
  if(!keys.length){h+='<div class="empty" style="margin-top:18px">Nada salvo ainda. No feed, toque no marcador à direita do cartão.</div>';}
  else{
    h+='<div class="list" style="margin-top:16px">'+keys.reverse().map(function(k){
      var it=BY[k];
      return '<div>'+rowHTML(it)+'<textarea class="note" data-note="'+k+'" placeholder="Sua anotação…" aria-label="Anotação">'+esc(S.notes[k]||'')+'</textarea></div>';
    }).join('')+'</div>';
  }
  $('#p-saved').innerHTML=h;
}
var BADGES=[
 ['Primeiro passo','Veja 1 cartão',function(){return Object.keys(S.seen).length>=1;}],
 ['Constância','3 dias de meta',function(){return streak()>=3;}],
 ['Leitor','20 ideias vistas',function(){return countSeen('idea')>=20;}],
 ['Historiador','3 histórias respondidas',function(){return cntAns('story')>=3;}],
 ['Estrategista','5 casos simulados',function(){return cntAns('case')>=5;}],
 ['Legista','6 autópsias vistas',function(){return countSeen('fail')>=6;}],
 ['Filósofo','8 dilemas',function(){return cntAns('dilemma')>=8;}],
 ['Colecionador','10 salvos',function(){return Object.keys(S.saves).length>=10;}],
 ['Cientista','3 registros no Laboratório',function(){return labCount()>=3;}]
];
function cntAns(type){return Object.keys(S.ans).filter(function(k){return k.indexOf(type+':')===0;}).length;}
function labCount(){var l=S.lab;return l.premortem.length+l.decisions.length+l.inversions.length+l.wheel.length+l.risk.length;}
function dnaHTML(){
  var any=false;
  var h=Object.keys(AXES).map(function(k){
    var v=S.axes[k]||{p:0,n:0},t=v.p+v.n;if(t)any=true;
    var pct=t?Math.round(100*v.p/t):50;
    return '<div class="barrow"><span>'+AXES[k][0]+'</span><div class="tr"><i style="width:'+pct+'%"></i></div><span>'+AXES[k][1]+'</span></div>'+(t?'':'<div class="small" style="margin:-6px 0 6px">sem respostas ainda</div>');
  }).join('');
  return any?h:'<div class="empty">Responda a alguns dilemas no feed para revelar seu padrão de decisão.</div>'+h;
}
function viewMe(){
  var l=level(),a=levelFloor(l),b=levelFloor(l+1),pct=Math.round(100*(S.xp-a)/(b-a));
  var d=day();var acc=S.quiz.total?Math.round(100*S.quiz.ok/S.quiz.total)+'%':'—';
  var bd=BADGES.map(function(x){var got=x[2]();return '<div class="badge '+(got?'got':'')+'"><b>'+x[0]+'</b>'+x[1]+'</div>';}).join('');
  $('#p-me').innerHTML='<h2>Perfil</h2>'+(window.__profileHTML?window.__profileHTML():'')+
   '<div class="lvl" style="margin-top:16px"><div class="n">Nv '+l+'</div><div style="flex:1"><div class="small">'+S.xp+' XP · próximo nível com '+b+'</div><div class="prog" style="height:8px;margin-top:8px"><i style="width:'+pct+'%"></i></div></div></div>'+
   '<div class="sec"><h3>Hoje</h3><div class="stat"><div><b>'+Math.min(d.n,GOAL)+'/'+GOAL+'</b><span>meta do dia</span></div><div><b>'+streak()+'</b><span>dias seguidos</span></div><div><b>'+d.xp+'</b><span>XP hoje</span></div></div></div>'+
   '<div class="sec"><h3>Lições</h3><div class="stat"><div><b>'+Object.keys(S.done).filter(function(i){return BY[i];}).length+'/'+ITEMS.length+'</b><span>concluídas</span></div><div><b>'+pending().length+'</b><span>em andamento</span></div></div></div>'+
   '<div class="sec"><h3>Seu progresso</h3><div class="stat"><div><b>'+Object.keys(S.seen).length+'</b><span>cartões vistos</span></div><div><b>'+Object.keys(S.saves).length+'</b><span>salvos</span></div><div><b>'+acc+'</b><span>acerto nos quizzes</span></div></div></div>'+
   '<div class="sec"><h3>Seu DNA de decisão</h3>'+dnaHTML()+'<p class="small">Baseado só nas suas respostas aos dilemas, neste aparelho. É uma reflexão, não um teste psicológico.</p></div>'+
   '<div class="sec"><h3>Conquistas</h3><div class="badges">'+bd+'</div></div>'+
   '<div class="sec"><h3>Idioma</h3><div class="langsw">'+[['pt','Português'],['en','English'],['es','Español']].map(function(l){return '<button class="chip '+(LANG===l[0]?'on':'')+'" data-act="lang" data-k="'+l[0]+'">'+l[1]+'</button>';}).join('')+'</div><p class="small">Português é o idioma principal. Conteúdos ainda sem tradução continuam em português e aparecem com a marca PT. Versão '+esc(window.APP_VERSION||'')+'.</p></div>'+
   '<div class="sec"><h3>Sobre</h3><div class="list"><button class="row" data-act="about"><span class="sw"></span><span class="tx"><b>Pesquisa de mercado e limites do app</b><span>O que os apps de referência fazem, o que dizem as avaliações e o que este app faz diferente</span></span></button><button class="row" data-act="reset"><span class="sw" style="background:var(--fail)"></span><span class="tx"><b>Apagar meus dados</b><span>Remove progresso, salvos e registros deste aparelho</span></span></button></div></div>';
}
function dueReviews(){var t=dkey();return Object.keys(S.review).filter(function(k){return BY[k]&&S.review[k].due<=t;});}
function viewLab(){
  var due=dueReviews().length;
  function card(tool,icon,color,title,desc){return '<button class="lab-card" data-act="tool" data-k="'+tool+'" style="--ac:'+color+'"><span class="ic">'+ic(icon)+'</span><span><b>'+title+'</b><span>'+desc+'</span></span></button>';}
  $('#p-lab').innerHTML='<h2>Laboratório</h2><p class="sub">Ferramentas para praticar o que você aprende. Tudo fica salvo neste aparelho.</p><div class="list" style="margin-top:16px">'+
   card('review','refresh','var(--story)','Revisão espaçada',due?due+' item'+(due>1?'s':'')+' para rever hoje':'Nada para rever hoje. Salve ideias e erre quizzes para alimentar a revisão.')+
   card('premortem','warn','var(--fail)','Pré-mortem','Imagine que o projeto fracassou e descubra por quê, antes de começar.')+
   card('decisions','pen','var(--case)','Diário de decisões','Registre decisões com sua confiança e confira depois se você calibra bem.')+
   card('invert','undo','var(--idea)','Inversão','Liste como garantir o fracasso e transforme a lista em ações.')+
   card('risk','target','var(--dilemma)','Scanner de risco','12 perguntas sobre uma decisão, ligadas às autópsias de fracassos.')+
   card('wheel','compass','var(--story)','Roda da vida','Avalie 8 áreas da vida, veja onde está o desequilíbrio e escolha um passo.')+
   '</div>';
}

/* ================= ferramentas do laboratório ================= */
function field(id,label,type,extra){
  if(type==='textarea')return '<div class="field"><label for="'+id+'">'+label+'</label><textarea id="'+id+'" '+(extra||'')+'></textarea></div>';
  return '<div class="field"><label for="'+id+'">'+label+'</label><input id="'+id+'" type="'+type+'" '+(extra||'')+'></div>';
}
function val(id){var e=document.getElementById(id);return e?e.value.trim():'';}

var PM_P=[['Pessoas e comunicação','Quem não estava alinhado? Que conversa foi evitada?'],['Cliente e mercado','O que o cliente realmente não quis?'],['Dinheiro e prazo','Onde o custo ou o prazo explodiu?'],['Execução','Que etapa crítica falhou?'],['Fatores externos','O que mudou fora do seu controle?']];
function toolPremortem(){
  var h='<p class="small">Técnica de Gary Klein: imagine que, daqui a um ano, o projeto fracassou. Escreva as razões como se já tivessem acontecido.</p>'+field('pm-proj','Projeto ou decisão','text','placeholder="Ex.: lançar meu curso online"');
  PM_P.forEach(function(p,i){h+=field('pm-'+i,p[0],'textarea','placeholder="'+esc(p[1])+'"');});
  h+=field('pm-warn','Sinais de alerta que eu devo monitorar','textarea')+field('pm-act','Primeira ação preventiva','text')+'<button class="btn ac full" style="margin-top:16px" data-act="pm-save">Salvar pré-mortem</button>';
  var list=S.lab.premortem;
  if(list.length)h+='<div class="sec"><h3>Anteriores</h3>'+list.map(function(e){return '<div class="reveal"><h4>'+fmtDate(e.d)+' · '+esc(e.project)+'</h4>'+e.items.map(function(t,i){return t?'<p><b>'+esc(PM_P[i][0])+':</b> '+esc(t)+'</p>':'';}).join('')+(e.warn?'<p><b>Sinais:</b> '+esc(e.warn)+'</p>':'')+(e.act?'<p><b>Ação:</b> '+esc(e.act)+'</p>':'')+'</div>';}).join('')+'</div>';
  return h;
}
function toolDecisions(){
  var h='<p class="small">Registre a decisão e a sua confiança agora. Na data de revisão, marque o que aconteceu. Assim você descobre se 80% de confiança realmente significa 80%.</p>'+
  field('dd-dec','Decisão','text','placeholder="O que você decidiu?"')+field('dd-opts','Alternativas consideradas','textarea')+field('dd-why','Por que esta? O que você espera que aconteça?','textarea')+
  '<div class="field"><label for="dd-conf">Confiança de que dará certo: <b id="dd-confv">70</b>%</label><input id="dd-conf" type="range" min="50" max="99" value="70"></div>'+
  field('dd-rev','Data de revisão','date','value="'+addDays(30)+'"')+'<button class="btn ac full" style="margin-top:16px" data-act="dd-save">Registrar decisão</button>';
  var list=S.lab.decisions,t=dkey();
  if(list.length){
    h+='<div class="sec"><h3>Registros</h3>'+list.map(function(e,i){
      var st;
      if(e.res)st='<p><b>Resultado:</b> '+(e.res==='ok'?'deu certo':'não deu certo')+(e.lesson?'. '+esc(e.lesson):'')+'</p>';
      else if(e.rev<=t)st='<div class="field"><label for="dd-l-'+i+'">O que aconteceu? Lição:</label><input id="dd-l-'+i+'" type="text"></div><div style="display:flex;gap:8px;margin-top:8px"><button class="btn pri" style="flex:1" data-act="dd-res" data-i="'+i+'" data-k="ok">Deu certo</button><button class="btn" style="flex:1" data-act="dd-res" data-i="'+i+'" data-k="no">Não deu</button></div>';
      else st='<p class="small">Revisar em '+fmtDate(e.rev)+'</p>';
      return '<div class="reveal"><h4>'+fmtDate(e.d)+' · confiança '+e.conf+'%</h4><p><b>'+esc(e.dec)+'</b></p>'+(e.why?'<p class="small">'+esc(e.why)+'</p>':'')+st+'</div>';
    }).join('')+'</div>';
    var done=list.filter(function(e){return e.res;});
    if(done.length){
      var b=[[50,69],[70,89],[90,99]];
      h+='<div class="sec"><h3>Calibragem</h3>'+b.map(function(r){
        var s=done.filter(function(e){return e.conf>=r[0]&&e.conf<=r[1];});
        if(!s.length)return '<div class="barrow"><span>'+r[0]+'–'+r[1]+'%</span><div class="tr"></div><span>sem dados</span></div>';
        var ok=s.filter(function(e){return e.res==='ok';}).length,p=Math.round(100*ok/s.length);
        return '<div class="barrow"><span>'+r[0]+'–'+r[1]+'%</span><div class="tr"><i style="width:'+p+'%"></i></div><span>'+p+'% ('+s.length+')</span></div>';
      }).join('')+'<p class="small">Com poucos registros, a leitura é frágil. Compare a faixa de confiança com a taxa real de acerto.</p></div>';
    }
  }
  return h;
}
function toolInvert(){
  var h='<p class="small">Inversão (Munger, citando Jacobi): em vez de “como ter sucesso?”, pergunte “como eu garantiria o fracasso?”. Depois vire cada item do avesso.</p>'+
   field('inv-goal','Objetivo','text','placeholder="Ex.: emagrecer 8 kg até junho"')+field('inv-bad','Como garantir o fracasso? (uma ideia por linha)','textarea','style="min-height:130px" placeholder="Dormir tarde&#10;Comer fora todo dia&#10;Não medir o progresso"')+
   '<button class="btn pri full" style="margin-top:14px" data-act="inv-go">Inverter</button><div id="inv-out"></div>';
  var list=S.lab.inversions;
  if(list.length)h+='<div class="sec"><h3>Anteriores</h3>'+list.map(function(e){return '<div class="reveal"><h4>'+fmtDate(e.d)+' · '+esc(e.goal)+'</h4><ul>'+e.pairs.map(function(p){return '<li><s>'+esc(p[0])+'</s><br><b>'+esc(p[1]||'—')+'</b></li>';}).join('')+'</ul></div>';}).join('')+'</div>';
  return h;
}
var RISKQ=[
 ['Se der errado, dá para desfazer em semanas sem grande custo?',false,'Decisão de mão única: dê mais tempo e cuidado.',['challenger','lehman']],
 ['Você depende de dinheiro emprestado que não conseguiria pagar no pior cenário?',true,'Alavancagem transforma perda moderada em ruína.',['lehman','ltcm','toysrus']],
 ['Alguém ganha mais se você disser sim, independentemente do resultado para você?',true,'Incentivos desalinhados distorcem conselhos.',['enron','wework']],
 ['Você procurou ativamente quem discorda e entendeu o melhor argumento deles?',false,'Sem contra-argumentos, a confiança é só impressão.',['yahoo','nokia']],
 ['Você testou com pessoas reais antes de investir tudo?',false,'Teste barato antes de escalar.',['quibi','juicero','dotcom']],
 ['Seu plano depende de uma única fonte, pessoa ou cenário?',true,'Ponto único de falha.',['theranos','enron']],
 ['Existem sinais de alerta que você está minimizando (“desta vez é diferente”)?',true,'Normalização do desvio.',['challenger','lehman']],
 ['Existe checklist ou processo para a parte mais crítica da execução?',false,'Processos frágeis falham em silêncio.',['knight']],
 ['Você defende o plano atual principalmente porque deu certo no passado?',true,'Apego ao que funcionou.',['kodak','blockbuster','nokia','borders']],
 ['As pessoas ao seu redor conseguem discordar de você sem medo?',false,'Sem segurança psicológica, más notícias não chegam.',['challenger','nokia','wework']],
 ['Você domina de verdade o assunto (círculo de competência)?',false,'Decidir fora da competência sem saber.',['juicero','newcoke']],
 ['Você mede o que importa (lucro por unidade, retenção, saúde) e não só crescimento ou vaidade?',false,'Crescer sem provar a economia.',['wework','dotcom']]
];
var RISK={};
function toolRisk(){
  RISK={};
  var h='<p class="small">Pense em uma decisão real. Responda sim ou não. É uma heurística educativa, não uma previsão: ela aponta pontos de atenção.</p>'+field('rk-dec','Decisão que você está avaliando','text');
  h+=RISKQ.map(function(q,i){return '<div class="reveal" style="margin-top:10px"><p style="margin:0 0 8px">'+(i+1)+'. '+esc(q[0])+'</p><div style="display:flex;gap:8px"><button class="btn" style="flex:1;text-align:center" data-act="rq" data-q="'+i+'" data-v="1">Sim</button><button class="btn" style="flex:1;text-align:center" data-act="rq" data-q="'+i+'" data-v="0">Não</button></div></div>';}).join('');
  h+='<button class="btn ac full" style="margin-top:16px" data-act="risk-calc">Ver resultado</button><div id="risk-out"></div>';
  return h;
}
var WHEEL=[['Saúde','Marque 3 treinos ou caminhadas na agenda e um horário fixo de sono.'],['Finanças','Calcule seus gastos fixos e defina um valor automático para guardar.'],['Carreira','Escolha uma habilidade e dedique 30 minutos por dia durante 2 semanas.'],['Relações','Ligue para alguém importante e marque um encontro.'],['Família','Agende um momento sem celular com sua família esta semana.'],['Aprendizado','Escolha um livro e leia 10 páginas por dia.'],['Propósito','Escreva em 5 linhas o que você quer que seja verdade sobre sua vida em 5 anos.'],['Lazer','Reserve 2 horas semanais para algo que você faz só por prazer.']];
function radarSVG(cur,prev){
  var cx=150,cy=150,R=110,n=WHEEL.length;
  function pt(i,v){var a=-Math.PI/2+i*2*Math.PI/n;return [cx+R*(v/10)*Math.cos(a),cy+R*(v/10)*Math.sin(a)];}
  var g='';
  [2,4,6,8,10].forEach(function(r){g+='<polygon points="'+WHEEL.map(function(_,i){return pt(i,r).join(',');}).join(' ')+'" fill="none" stroke="rgba(255,255,255,.14)"/>';});
  WHEEL.forEach(function(w,i){var p=pt(i,10),l=pt(i,11.9);g+='<line x1="'+cx+'" y1="'+cy+'" x2="'+p[0]+'" y2="'+p[1]+'" stroke="rgba(255,255,255,.14)"/><text x="'+l[0]+'" y="'+l[1]+'" fill="#9b9ca7" font-size="11" text-anchor="middle" dominant-baseline="middle">'+w[0]+'</text>';});
  if(prev)g+='<polygon points="'+prev.map(function(v,i){return pt(i,v).join(',');}).join(' ')+'" fill="none" stroke="#9b9ca7" stroke-dasharray="4 3"/>';
  g+='<polygon points="'+cur.map(function(v,i){return pt(i,v).join(',');}).join(' ')+'" fill="rgba(108,155,255,.28)" stroke="#6c9bff" stroke-width="2"/>';
  return '<svg viewBox="0 0 300 300" style="width:100%;max-width:360px;display:block;margin:10px auto" role="img" aria-label="Roda da vida">'+g+'</svg>';
}
function wheelScores(){return WHEEL.map(function(_,i){var e=document.getElementById('w-'+i);return e?+e.value:5;});}
function wheelTip(sc){var m=0;sc.forEach(function(v,i){if(v<sc[m])m=i;});return '<div class="reveal"><h4>Área com menor nota: '+WHEEL[m][0]+' ('+sc[m]+')</h4><p>'+esc(WHEEL[m][1])+'</p></div>';}
function toolWheel(){
  var list=S.lab.wheel,last=list.length?list[0].s:null;
  var cur=last||WHEEL.map(function(){return 5;});
  var h='<p class="small">Dê uma nota de 0 a 10 para cada área, pensando em como está hoje. A linha tracejada mostra o seu último registro.</p><div id="w-svg">'+radarSVG(cur,last)+'</div>';
  h+=WHEEL.map(function(w,i){return '<div class="field"><label for="w-'+i+'">'+w[0]+': <b id="w-v'+i+'">'+cur[i]+'</b></label><input id="w-'+i+'" type="range" min="0" max="10" value="'+cur[i]+'"></div>';}).join('');
  h+='<div id="w-tip" style="margin-top:14px">'+wheelTip(cur)+'</div><button class="btn ac full" style="margin-top:14px" data-act="w-save">Salvar este registro</button>';
  if(list.length>1)h+='<div class="sec"><h3>Histórico</h3><div class="list">'+list.map(function(e){return '<div class="row"><span class="tx"><b>'+fmtDate(e.d)+'</b><span>média '+(e.s.reduce(function(a,b){return a+b;},0)/e.s.length).toFixed(1)+'</span></span></div>';}).join('')+'</div></div>';
  return h;
}
var REV={q:[],i:0,shown:false};
function toolReview(){
  REV.q=dueReviews();REV.i=0;REV.shown=false;return reviewHTML();
}
function reviewHTML(){
  if(!REV.q.length||REV.i>=REV.q.length){
    return '<div class="empty">'+(REV.q.length?'Revisão concluída. Volte amanhã.':'Nada para rever hoje.')+'</div><p class="small" style="margin-top:12px">A revisão espaçada traz de volta, em intervalos crescentes (1, 3, 7, 16 e 35 dias), as ideias que você salvou e as perguntas de quiz que errou.</p>';
  }
  var it=BY[REV.q[REV.i]],front,back;
  if(it.type==='idea'){front='<p class="big" style="font-family:var(--font-display);font-size:24px;font-weight:700;margin:0">'+esc(it.title)+'</p><p class="small" style="margin-top:8px">Tente lembrar a ideia e como aplicar, antes de revelar.</p>';back='<div class="reveal"><p>'+esc(it.body)+'</p><h4>Aplique hoje</h4><p>'+esc(it.act)+'</p><p class="small">'+esc(it.book)+' · '+esc(it.author)+'</p></div>';}
  else{front='<p class="small">'+esc(it.title)+'</p><p class="big" style="font-family:var(--font-display);font-size:24px;font-weight:700;margin:8px 0 0">'+esc(it.quiz.q)+'</p>';back='<div class="reveal"><h4>Resposta</h4><p><b>'+esc(it.quiz.o[it.quiz.a])+'</b></p><p>'+esc(it.quiz.why)+'</p></div>';}
  return '<p class="small">Item '+(REV.i+1)+' de '+REV.q.length+'</p><div class="reveal" style="margin-top:8px">'+front+'</div>'+(REV.shown?back+'<div style="display:flex;gap:8px;margin-top:14px"><button class="btn" style="flex:1;text-align:center" data-act="rev-no">Esqueci</button><button class="btn ac" style="flex:1" data-act="rev-ok">Lembrei</button></div>':'<button class="btn pri full" style="margin-top:14px" data-act="rev-show">Mostrar resposta</button>');
}
var TOOLS={review:['Revisão espaçada',toolReview],premortem:['Pré-mortem',toolPremortem],decisions:['Diário de decisões',toolDecisions],invert:['Inversão',toolInvert],risk:['Scanner de risco',toolRisk],wheel:['Roda da vida',toolWheel]};
function openTool(k){var t=TOOLS[k];openSheet(t[0],'<div id="toolbody" data-tool="'+k+'">'+t[1]()+'</div>');}
function refreshTool(){var b=$('#toolbody');if(b){var k=b.dataset.tool;var sb=$('#sheetbody'),y=sb.scrollTop;b.innerHTML=(k==='review'?reviewHTML():TOOLS[k][1]());sb.scrollTop=y;}}

/* ================= sobre ================= */
function aboutHTML(){
  return '<p class="small">Pesquisa feita em dezembro de 2026 com buscas públicas. Não tive acesso ao interior dos apps pagos nem a dados de uso. O que está abaixo vem das páginas das lojas de aplicativos e de avaliações públicas, e muitas das fontes comparativas são de apps concorrentes.</p>'+
  '<div class="sec"><h3>O que cada app de referência faz</h3>'+
  '<div class="reveal"><h4>Deepstash</h4><p>Feed de ideias curtas extraídas de livros, artigos e vídeos, que você salva em coleções (“stashes”). Reviews: bom para inspiração e leitura casual, menos para reter e aplicar. Reclamações públicas sobre cobrança após o período de teste.</p></div>'+
  '<div class="reveal" style="margin-top:10px"><h4>Paladin</h4><p>História em formato de narrativa curta com quizzes, em estilo gamificado e só em iOS. Reviews: quem gosta diz que as histórias ficam na memória; críticos dizem que há muita interrupção por quizzes e relatam problemas com cobrança e reembolso (nota 2,5 de 5 no Trustpilot na época da pesquisa).</p></div>'+
  '<div class="reveal" style="margin-top:10px"><h4>Empirio</h4><p>Você assume o lugar de líderes em decisões reais de negócios (de Coca-Cola a Netflix e ao Império Espanhol), organizadas por temas como investimentos, estratégia e marketing. Não encontrei avaliações independentes: o app parece recente.</p></div>'+
  '<div class="reveal" style="margin-top:10px"><h4>Dilemmo</h4><p>Dilemas sem resposta fácil que ajudam a entender seus valores. Na App Store, nota média 4,0 em 53 avaliações na época da pesquisa. Reclamações: perguntas pouco relacionáveis e assinatura apenas anual.</p></div></div>'+
  '<div class="sec"><h3>A oferta da imagem</h3><p>Não consegui verificar que os quatro apps pertencem à mesma empresa nem a oferta de US$ 19,99 por mês pelo pacote. Trate a imagem como não confirmada e leia as condições de cobrança e cancelamento antes de assinar qualquer coisa.</p></div>'+
  '<div class="sec"><h3>O que este app faz de diferente</h3><ul class="facts" style="--ac:var(--idea)"><li>Os cinco formatos no mesmo feed: ideia, história, caso, autópsia de fracasso e dilema.</li><li>Cada cartão tem duas camadas: a rápida no feed e o aprofundamento.</li><li>Laboratório para praticar: pré-mortem, diário de decisões, inversão, scanner de risco, roda da vida e revisão espaçada.</li><li>Sem conta, sem assinatura, sem anúncios. Seus dados ficam neste aparelho.</li></ul></div>'+
  '<div class="sec"><h3>Limites</h3><ul class="facts" style="--ac:var(--fail)"><li>Não existe app “completo” sobre a vida: este tem '+ITEMS.length+' conteúdos escritos como resumos próprios, não os livros inteiros.</li><li>Os textos são sínteses; consulte as fontes antes de tomar decisões importantes.</li><li>Nada aqui é aconselhamento financeiro, médico, jurídico ou psicológico.</li><li>Casos recentes (como o da Americanas) podem ter novos desdobramentos.</li></ul></div>'+
  '<div class="sec"><h3>Links das fontes</h3><div class="list">'+
  '<a class="row" href="https://apps.apple.com/us/app/deepstash-motivation-notes/id1445023295"><span class="tx"><b>Deepstash na App Store</b></span></a>'+
  '<a class="row" href="https://apps.apple.com/us/app/paladin-learn-history/id6511242367"><span class="tx"><b>Paladin na App Store</b></span></a>'+
  '<a class="row" href="https://apps.apple.com/us/app/-/id6759285666"><span class="tx"><b>Empirio na App Store</b></span></a>'+
  '<a class="row" href="https://apps.apple.com/app/id6758148536"><span class="tx"><b>Dilemmo na App Store</b></span></a>'+
  '<a class="row" href="https://www.trustpilot.com/review/learnpaladin.com"><span class="tx"><b>Paladin no Trustpilot</b></span></a>'+
  '<a class="row" href="https://uk.trustpilot.com/review/dilemmo.app"><span class="tx"><b>Dilemmo no Trustpilot</b></span></a>'+
  '<a class="row" href="https://ie.trustpilot.com/review/deepstash.com"><span class="tx"><b>Deepstash no Trustpilot</b></span></a></div></div>';
}

/* ================= navegação ================= */
var TABS=[['feed','Feed','home'],['explore','Explorar','compass'],['lab','Lab','flask'],['saved','Salvos','bookmark'],['me','Perfil','user']];
var cur='feed';
function buildTabs(){$('#tabs').innerHTML=TABS.map(function(t){return '<button data-act="tab" data-k="'+t[0]+'" class="'+(cur===t[0]?'on':'')+'">'+ic(t[2])+t[1]+'</button>';}).join('');}
function show(v){
  cur=v;
  $$('.view').forEach(function(e){e.classList.toggle('on',e.id==='v-'+v);});
  buildTabs();closeSheet();
  if(v==='explore')viewExplore();if(v==='lab')viewLab();if(v==='saved')viewSaved();if(v==='me')viewMe();
}


/* ================= lições: concluir e retomar ================= */
var LS={pt:{ok:'Lição concluída ✓ Ela não volta mais ao feed.',undo:'Lição reaberta.',bar:'Concluí esta lição ✓',hint:'Ao concluir, ela deixa de aparecer no feed.',donetxt:'✓ Lição concluída',reopen:'Reabrir',cont:'Continuar:',more:'em andamento',later:'Depois',ok:'OK ✓',dn:'Concluída',dt:'Concluir'},
en:{ok:'Lesson done ✓ It will not come back to the feed.',undo:'Lesson reopened.',bar:'I finished this lesson ✓',hint:'Once done, it stops appearing in your feed.',donetxt:'✓ Lesson completed',reopen:'Reopen',cont:'Continue:',more:'in progress',later:'Later',ok:'OK ✓',dn:'Done',dt:'Done?'},
es:{ok:'Lección terminada ✓ Ya no volverá al feed.',undo:'Lección reabierta.',bar:'Terminé esta lección ✓',hint:'Al terminarla, deja de aparecer en el feed.',donetxt:'✓ Lección completada',reopen:'Reabrir',cont:'Continuar:',more:'en curso',later:'Luego',ok:'OK ✓',dn:'Hecha',dt:'¿Hecha?'}};
function lt(){return LS[LANG]||LS.pt;}
function touch(id){if(!BY[id]||S.done[id]||S.started[id])return;S.started[id]=Date.now();persist();}
function pending(){return Object.keys(S.started).filter(function(id){return BY[id]&&!S.done[id];}).sort(function(a,b){return S.started[b]-S.started[a];});}
function doneBarHTML(id){var t=lt();return S.done[id]?'<div class="donerow on"><b>'+t.donetxt+'</b><button class="btn" data-act="done" data-id="'+id+'">'+t.reopen+'</button></div>':'<button class="btn ac full" data-act="done" data-id="'+id+'">'+t.bar+'</button><p class="small" style="text-align:center;margin-top:6px">'+t.hint+'</p>';}
function setDone(id,v,inFeed){
  var t=lt();
  if(v){S.done[id]=dkey();delete S.started[id];addXP(10);toast(t.ok);for(var k in F.queues)F.queues[k]=F.queues[k].filter(function(x){return x.id!==id;});}
  else{delete S.done[id];toast(t.undo);}
  persist();hud();
  $$('[data-card="'+id+'"] [data-act=done]').forEach(function(b){b.classList.toggle('on',!!v);var sp=b.querySelector('span:last-child');if(sp)sp.textContent=v?t.dn:t.dt;});
  var bar=$('#donebar');if(bar&&DT.id===id)bar.innerHTML=doneBarHTML(id);
  if(v&&inFeed)setTimeout(function(){goCard(1);},650);
  if(cur==='explore')viewExplore();if(cur==='me')viewMe();
}
var nudgeShown=false;
function hideNudge(){var n=$('#resume');if(n&&n.parentNode)n.parentNode.removeChild(n);}
function maybeNudge(){
  if(nudgeShown)return;var p=pending();if(!p.length)return;
  if(S.nudge.until&&Date.now()<S.nudge.until)return;
  if($('#welcome'))return setTimeout(maybeNudge,4000);
  nudgeShown=true;var id=p[0],it=BY[id],t=lt();
  var n=document.createElement('div');n.id='resume';
  n.innerHTML='<button class="rs-main" data-act="nudgego" data-id="'+id+'"><span class="rs-k">↻ <span>'+t.cont+'</span></span> <b>'+esc(titleOf(it))+'</b>'+(p.length>1?'<small> +'+(p.length-1)+' '+t.more+'</small>':'')+'</button><button class="rs-ok" data-act="nudgeok" data-id="'+id+'" aria-label="OK">'+t.ok+'</button><button class="rs-x" data-act="nudgex" data-id="'+id+'" aria-label="'+t.later+'">✕</button>';
  document.body.appendChild(n);setTimeout(function(){if(n.parentNode)n.classList.add('out');setTimeout(function(){if(n.parentNode)n.parentNode.removeChild(n);},500);},11000);
}
setTimeout(maybeNudge,5000);


function countryGroup(x){if(x.track==='guerra')return 'Guerra e estratégia';if(x.track==='invencoes')return 'Invenções que duram';if(x.type==='story')return 'Histórias';if(x.type==='case')return 'Casos de empresas';if(x.type==='fail')return 'Autópsias de fracassos';if(x.type==='dilemma')return 'Dilemas';return 'Ideias';}
var CG_ORDER=['Histórias','Guerra e estratégia','Invenções que duram','Casos de empresas','Autópsias de fracassos','Ideias','Dilemas'];
function openCountry(k){
  var cl=ITEMS.filter(function(x){return x.country===k;}),dn=cl.filter(function(x){return S.done[x.id];}).length;
  var next=cl.filter(function(x){return S.started[x.id]&&!S.done[x.id];})[0]||cl.filter(function(x){return !S.done[x.id];})[0];
  var g={};cl.forEach(function(x){(g[countryGroup(x)]=g[countryGroup(x)]||[]).push(x);});
  var nm=(window.T?window.T(COUNTRIES[k][0]):COUNTRIES[k][0]);
  var t={pt:['Continuar','Começar','Tudo concluído por aqui ✓'],en:['Continue','Start','All done here ✓'],es:['Continuar','Empezar','Todo completado aquí ✓']}[LANG]||['Continuar','Começar','Tudo concluído por aqui ✓'];
  var head='<div class="cty-h"><span class="fl">'+COUNTRIES[k][1]+'</span><div style="flex:1"><b>'+cl.length+' conteúdos</b><div class="small">'+dn+' concluídos</div><div class="prog" style="height:8px;margin-top:8px"><i style="width:'+Math.round(100*dn/Math.max(1,cl.length))+'%"></i></div></div></div>'+
    (next?'<button class="btn ac full" style="margin:12px 0 4px" data-act="open" data-id="'+next.id+'">'+(S.started[next.id]?t[0]:t[1])+': '+esc(titleOf(next))+'</button>':'<p class="empty">'+t[2]+'</p>');
  var body=CG_ORDER.filter(function(n){return g[n];}).map(function(n){return '<div class="sec"><h3>'+n+' <small>('+g[n].length+')</small></h3><div class="list">'+g[n].map(rowHTML).join('')+'</div></div>';}).join('');
  openSheet(COUNTRIES[k][1]+' '+nm,head+body);
}

function openItem(id){openDeep(id);}
/* ================= aprofundar ================= */
var DEEP=window.DEEP||{books:{},stories:[],cases:[],track:{},axisViews:{},axisVideos:{}};
(function(){var DL=window.DEEP_L&&window.DEEP_L[LANG];if(LANG==='pt'||!DL)return;
  Object.keys(DL.books||{}).forEach(function(k){DEEP.books[k]=DL.books[k];});
  (DL.stories||[]).forEach(function(v,i){if(v)DEEP.stories[i]=v;});
  (DL.cases||[]).forEach(function(v,i){if(v)DEEP.cases[i]=v;});
  Object.keys(DL.track||{}).forEach(function(k){DEEP.track[k]=DL.track[k];});
  Object.keys(DL.axisViews||{}).forEach(function(k){DEEP.axisViews[k]=DL.axisViews[k];});
})();
var DT={id:null,tab:'mergulho',reveal:false};
var DTABS=[['mergulho','Mergulho'],['aplicar','Aplicar'],['videos','Vídeos'],['audio','Áudio']];
function bookInfo(it){var ks=Object.keys(DEEP.books).filter(function(x){return String(it.book0||it.book||'').indexOf(x)>=0;});return ks.length?DEEP.books[ks[0]]:null;}
function cleanName(s){return String(s||'').replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();}
function idxOf(it){return +it.id.split(':')[1];}
function sectionsFor(it){
  var out=[],tp=DEEP.track[it.track]||DEEP.track.decisao,i=idxOf(it);
  if(it.type==='idea'){
    var bi=bookInfo(it);
    out.push({h:'O que a ideia diz',ps:[it.body]});
    out.push({h:'De onde vem',ps:[bi?bi.about:(it.lang==='pt'?'Fonte: '+it.book+', de '+it.author+'. Procure resenhas confiáveis e, se possível, leia o trecho original antes de aplicar em decisões importantes.':({en:'Source: ',es:'Fuente: '}[it.lang])+it.book+' — '+it.author+'.')]});
    out.push({h:'Como aplicar, passo a passo',list:['Escreva a ideia com suas palavras, em uma frase.'].concat(tp.how,[it.act,'Daqui a sete dias, revise: o que mudou?'])});
    out.push({h:'Armadilhas comuns',list:tp.pit});
    out.push({h:'Limites e críticas',ps:[bi?bi.crit:tp.lim]});
    out.push({h:'Perguntas para refletir',list:tp.q.concat(['Como “'+it.title+'” se aplica a uma decisão que está aberta na sua vida agora?'])});
  }else if(it.type==='story'){
    var sd=DEEP.stories[i]||{};
    if(sd.ctx)out.push({h:'Contexto',ps:[sd.ctx]});
    out.push({h:'A história em ordem',list:it.slides});
    if(sd.nuance)out.push({h:'O que se debate',ps:[sd.nuance]});
    if(sd.modern)out.push({h:'Por que importa hoje',ps:[sd.modern]});
    out.push({h:'A lição',ps:[it.lesson]});
    out.push({h:'Fonte e precisão',ps:[it.src||'Resumo editorial; confirme datas e detalhes em fontes históricas.']});
  }else if(it.type==='case'){
    var cd=DEEP.cases[i]||{think:[],risk:''},shown=S.ans[it.id]!==undefined||DT.reveal;
    out.push({h:'A situação',ps:[it.setup]});
    if(cd.think.length)out.push({h:'Para debater antes de ver o resultado',list:cd.think});
    if(shown){
      out.push({h:'O que a empresa fez',ps:[it.result]});
      out.push({h:'Por que funcionou, ou não',ps:[it.analysis]});
      if(cd.risk)out.push({h:'E se tivesse dado errado?',ps:[cd.risk]});
      out.push({h:'A lição',ps:[it.lesson]});
    }else out.push({btn:'Ver o que a empresa fez',act:'creveal'});
  }else if(it.type==='fail'){
    out.push({h:'O que aconteceu',list:it.facts});
    out.push({h:'Por que aconteceu (análise)',list:it.causes});
    out.push({h:'Erro-padrão',ps:[it.pattern]});
    out.push({h:'Como não repetir',list:it.avoid});
    out.push({h:'Perguntas para você',list:it.ask});
    out.push({h:'Nota de precisão',ps:[it.note]});
  }else{
    var ax={};[it.a.ax[0],it.b.ax[0]].forEach(function(k){(DEEP.axisViews[k]||[]).forEach(function(v){ax[v]=1;});});
    out.push({h:'O dilema',ps:[it.q,'A) '+it.a.t,'B) '+it.b.t]});
    if(Object.keys(ax).length)out.push({h:'Como diferentes visões pensariam',list:Object.keys(ax)});
    out.push({h:'Para refletir',ps:[it.reflect]});
    out.push({h:'Na vida real',list:it.lang==='pt'?['Em que situação da sua semana esse dilema aparece?','O que você faria se a escolha fosse irreversível?','Que fato novo mudaria a sua escolha?']:{en:['Where does this dilemma appear in your week?','What would you do if the choice were irreversible?','What new fact would change your choice?'],es:['¿Dónde aparece este dilema en tu semana?','¿Qué harías si la elección fuera irreversible?','¿Qué hecho nuevo cambiaría tu elección?']}[it.lang]});
  }
  return out;
}
function sectionsHTML(secs){
  return secs.map(function(s){
    if(s.btn)return '<button class="btn pri full" style="margin-top:16px" data-act="'+s.act+'">'+esc(s.btn)+'</button>';
    return '<div class="dsec"><h3>'+esc(s.h)+'</h3>'+(s.ps||[]).map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+(s.list?'<ul>'+s.list.map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul>':'')+'</div>';
  }).join('');
}
var PLN={en:{idea:['Day 1: write the idea in your own words.','Day 2: notice where it shows up in your life or work.','Day 3: ','Day 4: define a concrete sign that it worked.','Day 5: adjust what did not work.','Day 6: explain the idea to someone.','Day 7: review: what changed and what do you keep?'],other:['Sum up the lesson in one sentence of your own.','Point out where this shows up in your life or work today.','Choose one small action for this week.','Tell the story to someone and see if the lesson holds up.']},
 es:{idea:['Día 1: escribe la idea con tus palabras.','Día 2: observa dónde aparece en tu vida o trabajo.','Día 3: ','Día 4: define una señal concreta de que funcionó.','Día 5: ajusta lo que no funcionó.','Día 6: explica la idea a alguien.','Día 7: revisa: ¿qué cambió y qué conservas?'],other:['Resume la lección en una frase tuya.','Señala dónde aparece esto hoy en tu vida o trabajo.','Elige una acción pequeña para esta semana.','Cuenta la historia a alguien y mira si la lección se sostiene.']}};
function planItems(it){
  if(it.lang!=='pt'&&PLN[it.lang]){var pl=PLN[it.lang];if(it.type==='idea'){var c=pl.idea.slice();c[2]=c[2]+it.act;return c;}if(it.type==='fail')return it.avoid.concat(it.ask);return pl.other;}
  if(it.type==='idea')return ['Dia 1: escreva a ideia com suas palavras.','Dia 2: observe onde ela aparece na sua vida ou no seu trabalho.','Dia 3: '+it.act,'Dia 4: defina um sinal concreto para saber se funcionou.','Dia 5: ajuste o que não funcionou.','Dia 6: explique a ideia a alguém.','Dia 7: revise: o que mudou e o que você mantém?'];
  if(it.type==='fail')return it.avoid.concat(it.ask.map(function(q){return 'Responda por escrito: '+q;}));
  if(it.type==='story')return ['Resuma a lição em uma frase sua.','Aponte onde isso aparece hoje na sua vida ou no seu trabalho.','Escolha uma ação pequena para esta semana.','Conte a história a alguém e veja se a lição se sustenta.'];
  if(it.type==='case')return ['Escreva a decisão equivalente no seu contexto.','Liste duas alternativas que a empresa talvez não tenha considerado.','Defina como testaria a decisão em pequena escala.','Defina um sinal de que está errando e quando reverteria.'];
  return ['Escreva em duas frases por que escolheu essa opção.','Imagine o melhor argumento a favor da outra opção.','Defina quais fatos mudariam a sua escolha.','Observe uma situação real, esta semana, em que isso aparece.'];
}
function aplicarHTML(it){
  var items=planItems(it),arr=S.plans[it.id]||[],dn=0;items.forEach(function(_,k){if(arr[k])dn++;});
  return '<div class="dsec"><h3>'+(it.type==='idea'?'Plano de 7 dias':it.type==='fail'?'Checklist de prevenção':'Passos práticos')+'</h3><p class="small" id="plan-prog">'+dn+' de '+items.length+' concluídos</p>'+
   items.map(function(t,k){return '<label class="chk"><input type="checkbox" data-act="chk" data-id="'+it.id+'" data-i="'+k+'"'+(arr[k]?' checked':'')+'><span>'+esc(t)+'</span></label>';}).join('')+'</div>'+
   '<div class="dsec"><h3>Minha anotação</h3><textarea class="note" data-note="'+it.id+'" placeholder="O que você percebeu, decidiu ou quer lembrar…" aria-label="Anotação">'+esc(S.notes[it.id]||'')+'</textarea><p class="small">A anotação também aparece na aba Salvos, se você salvar este conteúdo.</p></div>';
}
function ytURL(q){return 'https://www.youtube.com/results?search_query='+encodeURIComponent(q);}
var QW={pt:{sum:'resumo',doc:'documentário',hist:'história',case_:'estudo de caso',wrong:'o que deu errado',talk:'palestra entrevista',more:'lições'},en:{sum:'summary',doc:'documentary',hist:'history explained',case_:'case study',wrong:'what went wrong',talk:'talk interview',more:'lessons'},es:{sum:'resumen',doc:'documental',hist:'historia explicada',case_:'caso de estudio',wrong:'qué salió mal',talk:'charla entrevista',more:'lecciones'}};
var VL={pt:{t:'Buscar no YouTube',s:'Vídeos selecionados',sel:'Escolhidos por busca no YouTube pelo título; eu não assisti aos vídeos. Podem mudar ou sair do ar, e a qualidade varia: confira o canal e a data.',none:'Ainda não selecionei vídeos específicos para este conteúdo. Os botões abaixo abrem buscas prontas.',srch:'Estes botões abrem buscas no YouTube já montadas para este conteúdo.',q:'Buscar'},
 en:{t:'Search on YouTube',s:'Selected videos',sel:'Picked by searching YouTube by title; I have not watched them. They may change or disappear, and quality varies: check the channel and date. Many of these videos are in Portuguese; the search buttons below find videos in English.',none:'No specific videos selected for this content yet. The buttons below open ready-made searches.',srch:'These buttons open YouTube searches prepared for this content.',q:'Search'},
 es:{t:'Buscar en YouTube',s:'Vídeos seleccionados',sel:'Elegidos buscando en YouTube por título; no los he visto. Pueden cambiar o desaparecer y la calidad varía: revisa el canal y la fecha. Muchos de estos videos están en portugués; los botones de búsqueda de abajo encuentran videos en español.',none:'Aún no seleccioné vídeos específicos para este contenido. Los botones de abajo abren búsquedas ya preparadas.',srch:'Estos botones abren búsquedas en YouTube ya preparadas para este contenido.',q:'Buscar'}};
function videoLinks(it){
  var L=[],w=QW[LANG]||QW.pt,b=cleanName(LANG==='pt'?(it.book0||it.book):it.book),a=cleanName(it.author);
  if(it.type==='idea')L=[[b+' '+a+' '+w.sum],[a+' '+w.talk]];
  else if(it.type==='story')L=[[it.title+' '+w.hist],[it.title+' '+w.doc]];
  else if(it.type==='case')L=[[it.company+' '+it.year+' '+w.case_],[it.company+' '+w.doc]];
  else if(it.type==='fail')L=[[it.name+' '+w.wrong],[it.name+' '+w.doc]];
  else{var AV=({en:{risco:'how to decide under risk and uncertainty',tempo:'delayed gratification and present bias',coletivo:'Michael Sandel Justice ethical dilemma',regra:'Kant categorical imperative explained',verdade:'radical candor honest feedback leadership',d:'ethical dilemmas explained',s:'Michael Sandel Justice Harvard lecture'},es:{risco:'cómo decidir bajo riesgo e incertidumbre',tempo:'gratificación diferida y sesgo del presente',coletivo:'Michael Sandel Justicia dilema ético',regra:'Kant imperativo categórico explicado',verdade:'franqueza radical feedback honesto liderazgo',d:'dilemas éticos explicados',s:'Michael Sandel Justicia Harvard clase'}})[LANG];L=AV?[[AV[it.a.ax[0]]||AV.d],[AV.s]]:[[DEEP.axisVideos[it.a.ax[0]]||'dilemas éticos explicados'],['Michael Sandel Justiça Harvard aula']];}
  return L;
}
function videosHTML(it){
  var P=VL[LANG]||VL.pt,cur=(window.VIDEOS||{})[it.id]||[],h='';
  cur=cur.slice().sort(function(x,y){return (y[2]===LANG)-(x[2]===LANG);});
  if(cur.length){
    h+='<div class="dsec"><h3>'+P.s+'</h3><p class="small">'+P.sel+'</p></div><div class="list" style="margin-top:10px">'+cur.map(function(v){return '<a class="row vlink" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v='+v[0]+'"><span class="sw" style="background:var(--fail)"></span><span class="tx"><b>'+esc(v[1])+'</b><span>YouTube · '+v[2].toUpperCase()+'</span></span>'+ic('play')+'</a>';}).join('')+'</div>';
  }
  h+='<div class="dsec"><h3>'+P.t+'</h3><p class="small">'+(cur.length?P.srch:P.none)+'</p></div><div class="list" style="margin-top:10px">'+
   videoLinks(it).map(function(v){return '<a class="row vlink" target="_blank" rel="noopener noreferrer" href="'+ytURL(v[0])+'"><span class="sw" style="background:var(--idea)"></span><span class="tx"><b>'+P.q+': '+esc(v[0])+'</b></span>'+ic('play')+'</a>';}).join('')+'</div>';
  return h;
}
function deepTab(it,tab){
  if(tab==='aplicar')return aplicarHTML(it);
  if(tab==='videos')return videosHTML(it);
  if(tab==='audio')return audioTabHTML(it);
  var h='';
  if(LANG!=='pt'&&it.lang==='pt')h+='<div class="empty" style="margin-bottom:12px">'+({en:'This content is still in Portuguese. Translations arrive with the weekly updates.',es:'Este contenido aún está en portugués. Las traducciones llegan con las actualizaciones semanales.'}[LANG])+'</div>';
  if(it.type==='story'||it.type==='case'||it.type==='dilemma')h+=cardHTML(it,true);
  else h+=metaHTML(it,false)+'<h2 class="title" style="font-size:27px;margin-top:10px">'+esc(titleOf(it))+'</h2>';
  var secs=sectionsFor(it);
  if(it.type==='story')secs=secs.filter(function(s){return s.h!=='A história em ordem'&&s.h!=='A lição';});
  if(it.type==='dilemma')secs=secs.filter(function(s){return s.h!=='O dilema';});
  h+=sectionsHTML(secs);
  if(it.type==='idea'){
    var rel=ITEMS.filter(function(x){return x.id!==it.id&&(x.type==='idea'&&(x.book===it.book||x.track===it.track))||(x.id!==it.id&&x.type!=='idea'&&x.track===it.track&&x.type!=='dilemma');}).sort(function(a,b){return (b.book===it.book)-(a.book===it.book);}).slice(0,5);
    h+='<div class="dsec"><h3>Conexões</h3><div class="list">'+rel.map(rowHTML).join('')+'</div></div>';
  }
  return h;
}
function openDeep(id,tab){
  var it=BY[id];if(!it)return;
  S.opened[id]=1;touch(id);persist();DT.id=id;DT.tab=tab||'mergulho';DT.reveal=false;
  openSheet(TYPES[it.type]+': aprofundar','<div class="dtabs">'+DTABS.map(function(t){return '<button data-act="dtab" data-k="'+t[0]+'" class="'+(DT.tab===t[0]?'on':'')+'">'+t[1]+'</button>';}).join('')+'</div><div id="deepbody" class="t-'+it.type+'">'+deepTab(it,DT.tab)+'</div><div id="donebar" class="donebar">'+doneBarHTML(id)+'</div>',id);
}
function rerenderDeep(){var b=$('#deepbody');if(b&&DT.id)b.innerHTML=deepTab(BY[DT.id],DT.tab);}

/* ================= áudio (voz do aparelho) ================= */
var AU={segs:[],i:0,tok:0,active:false,paused:false,id:null,title:'',timer:null,voices:[]};
function hasTTS(){return ('speechSynthesis' in window)&&typeof SpeechSynthesisUtterance!=='undefined';}
var VLANG={pt:'pt-BR',en:'en-US',es:'es-ES'};
function vscore(v){var n=(v.name||'').toLowerCase(),s=0;if(/pt[-_]br|en[-_]us|es[-_](es|mx|us)/i.test(v.lang))s+=5;if(/natural|neural|premium|enhanced|aprimorad|mejorad|online/.test(n))s+=10;if(/google/.test(n))s+=4;if(/luciana|francisca|felipe|antonio|thalita|fernanda|vit[oó]ria|brenda|leila|samantha|ava|zoe|jenny|aria|guy|paulina|monica|elvira|alvaro|dalia|jorge/.test(n))s+=3;if(v.localService===false)s+=1;return s;}
function loadVoices(lang){if(!hasTTS())return;lang=lang||AU.lang||LANG;AU.lang=lang;var all=[];try{all=speechSynthesis.getVoices()||[];}catch(e){}AU.voices=all.filter(function(v){return new RegExp('^'+lang,'i').test(v.lang);}).sort(function(a,b){return vscore(b)-vscore(a);});}
function pickVoice(){var want=(S.audio.vo||{})[AU.lang]||(AU.lang==='pt'?S.audio.voice:'');var v=AU.voices.filter(function(x){return x.name===want;})[0];return v||AU.voices[0]||null;}
function isOld(it){
  if(it.type==='story'){var era=it.era||'';if(/a\.C\.|Mito|\bBC\b|Myth|mito antiguo|a\. C\./i.test(era))return true;var ys=(era.match(/\d{4}/g)||[]).map(Number);return ys.length>0&&Math.min.apply(null,ys)<=1930;}
  if(it.type==='idea'&&/Sêneca|Epicteto|Marco Aurélio|Aristóteles|Homero/.test((it.author||'')+' '+(it.book||'')))return true;
  return false;
}
function useSusp(it){var a=S.audio.suspense;return a==='on'?true:a==='off'?false:isOld(it);}
function prep(t){return String(t||'').replace(/a\.C\./g,'antes de Cristo').replace(/d\.C\./g,'depois de Cristo').replace(/\bc\.\s*(\d)/g,'por volta de $1').replace(/\bséc\./g,'século').replace(/\s+[—–]\s+/g,', ').replace(/[“”]/g,'"').replace(/\s+/g,' ').trim();}
function sentences(text){
  text=String(text||'').trim();if(!text)return[];
  var m=text.match(/[^.!?…]+(?:[.!?…]+|$)/g)||[text],out=[];
  m.forEach(function(s){s=s.trim();if(!s)return;while(s.length>300){var cut=s.lastIndexOf(',',280);if(cut<80)cut=s.lastIndexOf(' ',280);if(cut<1)cut=280;out.push(s.slice(0,cut+1).trim());s=s.slice(cut+1).trim();}if(s)out.push(s);});
  return out;
}
var NORMAL={pitch:1,r:1,sp:260,gap:800},SUSP={pitch:0.8,r:0.82,sp:750,gap:1500};
function Narr(st){this.segs=[];this.st=st;}
Narr.prototype.say=function(t,o){o=o||{};var st=o.st||this.st,self=this,ss=sentences(prep(t));
  ss.forEach(function(s,k){var q=/\?$/.test(s);self.segs.push({t:s,pitch:st.pitch+(Math.random()-0.5)*0.03+(q?0.04:0),r:st.r*(o.r||1),p:(k===ss.length-1)?(o.end!=null?o.end:st.sp):Math.round(st.sp*0.45)});});return this;};
Narr.prototype.gap=function(ms){this.segs.push({t:'',p:ms});return this;};
function secNarr(n,secs,st,tl){tl=tl||function(x){return x;};secs.forEach(function(sc){if(sc.btn)return;if(sc.h)n.say(tl(sc.h)+'.',{st:st,end:450});(sc.ps||[]).forEach(function(p){n.say(tl(p),{st:st});});(sc.list||[]).forEach(function(l){n.say(tl(l),{st:st});});n.gap(Math.round(st.gap*0.6));});}
var NP={pt:{sil:'Silêncio.',back:'Vamos voltar no tempo.',old:'Vamos ouvir uma voz do mundo antigo.',lesson:'A lição.',apply:'Aplique hoje. ',src:'Fonte: ',by:', de ',opt:'Opção ',think:'Pense por alguns segundos antes de ouvir o que aconteceu.',did:'O que a empresa fez.',anal:'Análise.',les2:'Lição.',deb:'Para debater.',wrong:'E se tivesse dado errado?',pat:'O erro-padrão: ',pick:'Escolha a sua resposta no cartão. Depois, abra o aprofundamento para ouvir o que aconteceu.',think2:'Pense por alguns segundos.',refl:'Para refletir.'},
 en:{sil:'Silence.',back:'Let us go back in time.',old:'Let us listen to a voice from the ancient world.',lesson:'The lesson.',apply:'Apply it today. ',src:'Source: ',by:', by ',opt:'Option ',think:'Think for a few seconds before hearing what happened.',did:'What the company did.',anal:'Analysis.',les2:'Lesson.',deb:'To discuss.',wrong:'What if it had gone wrong?',pat:'The error pattern: ',pick:'Choose your answer on the card. Then open the deep dive to hear what happened.',think2:'Think for a few seconds.',refl:'To reflect on.'},
 es:{sil:'Silencio.',back:'Volvamos atrás en el tiempo.',old:'Escuchemos una voz del mundo antiguo.',lesson:'La lección.',apply:'Aplícalo hoy. ',src:'Fuente: ',by:', de ',opt:'Opción ',think:'Piensa unos segundos antes de oír lo que pasó.',did:'Lo que hizo la empresa.',anal:'Análisis.',les2:'Lección.',deb:'Para debatir.',wrong:'¿Y si hubiera salido mal?',pat:'El error típico: ',pick:'Elige tu respuesta en la tarjeta. Luego abre la profundización para oír lo que pasó.',think2:'Piensa unos segundos.',refl:'Para reflexionar.'}};
function buildNarration(it,mode){
  var full=mode==='completo',susp=useSusp(it),n=new Narr(NORMAL),st=susp?SUSP:NORMAL,P=NP[it.lang||'pt']||NP.pt,tl=function(x){return it.lang&&it.lang!=='pt'?window.T(x):x;};
  if(it.type==='idea'){
    if(susp){n.say(P.sil,{st:SUSP,end:1000}).say(P.old,{st:SUSP,end:1200});}
    n.say(it.title+'.',{st:st,end:700}).say(it.body,{st:st}).gap(NORMAL.gap).say(P.apply+it.act,{st:NORMAL}).gap(500).say(P.src+it.book+P.by+it.author+'.',{st:NORMAL});
    if(full){n.gap(1000);secNarr(n,sectionsFor(it).slice(1),NORMAL,tl);}
  }else if(it.type==='story'){
    if(susp){n.say(P.sil,{st:SUSP,end:1100}).say(P.back,{st:SUSP,end:1000});}
    n.say(it.era+'.',{st:st,end:1000}).say(it.title+'.',{st:st,end:800}).say(it.hook,{st:st,end:st.gap});
    it.slides.forEach(function(s,k){if(susp&&k===it.slides.length-1)n.gap(900);n.say(s,{st:st,end:st.gap});});
    n.gap(700).say(P.lesson,{st:NORMAL,end:500}).say(it.lesson,{st:NORMAL});
    if(full){n.gap(1200);secNarr(n,sectionsFor(it).filter(function(s){return s.h!=='A história em ordem'&&s.h!=='A lição';}),NORMAL,tl);}
  }else if(it.type==='case'){
    n.say(it.company+', '+it.year+'.',{end:500}).say(it.title+'.',{end:600}).say(it.setup).gap(500).say(it.q,{end:500});
    it.opts.forEach(function(o,k){n.say(P.opt+'ABC'[k]+'. '+o,{end:500});});
    var cd=DEEP.cases[idxOf(it)];
    if(full||S.ans[it.id]!==undefined){
      n.say(P.think,{end:300}).gap(5000);
      n.say(P.did,{end:400}).say(it.result).gap(600).say(P.anal,{end:300}).say(it.analysis).gap(600).say(P.les2,{end:300}).say(it.lesson);
      if(full&&cd&&cd.think){n.gap(900).say(P.deb,{end:300});cd.think.forEach(function(q){n.say(q);});n.gap(500).say(P.wrong,{end:300}).say(cd.risk);}
    }else n.gap(500).say(P.pick);
  }else if(it.type==='fail'){
    n.say(it.name+', '+it.year+'.',{end:500}).say(it.headline,{end:600});
    (full?it.facts:it.facts.slice(0,3)).forEach(function(f){n.say(f);});
    n.gap(500).say(P.pat+it.pattern+'.');
    if(full)secNarr(n,sectionsFor(it).filter(function(s){return s.h!=='O que aconteceu'&&s.h!=='Erro-padrão';}),NORMAL,tl);
  }else{
    n.say(it.q,{end:600}).say(P.opt+'A. '+it.a.t,{end:500}).say(P.opt+'B. '+it.b.t,{end:600});
    if(full)n.say(P.think2,{end:300}).gap(4500).say(P.refl,{end:300}).say(it.reflect);
  }
  return {title:titleOf(it),segs:n.segs,lang:it.lang||'pt'};
}
function audioStop(){AU.tok++;clearTimeout(AU.timer);try{if(hasTTS())speechSynthesis.cancel();}catch(e){}AU.active=false;AU.paused=false;AU.segs=[];AU.i=0;AU.id=null;updateAudioUI();}
function audioStart(it,mode,custom){
  if(!hasTTS()){toast('Este navegador não oferece narração por voz.');return;}
  audioStop();
  var n=custom||buildNarration(it,mode);loadVoices(n.lang||LANG);
  AU.segs=n.segs;AU.i=0;AU.active=true;AU.paused=false;AU.id=it?it.id:null;AU.title=n.title;
  updateAudioUI();runNext();
}
function runNext(){
  var my=AU.tok;
  if(!AU.active||AU.paused)return;
  if(AU.i>=AU.segs.length){audioStop();return;}
  var sg=AU.segs[AU.i];
  function next(){if(my!==AU.tok||AU.paused)return;AU.timer=setTimeout(function(){if(my!==AU.tok||AU.paused)return;AU.i++;runNext();},sg.p||0);}
  if(!sg.t){next();return;}
  var u=new SpeechSynthesisUtterance(sg.t);
  u.lang=VLANG[AU.lang]||'pt-BR';var v=pickVoice();if(v){u.voice=v;u.lang=v.lang;}
  u.rate=Math.max(0.5,Math.min(1.6,sg.r*S.audio.rate));u.pitch=Math.max(0.5,Math.min(1.6,sg.pitch));
  u.onend=next;
  u.onerror=function(e){if(e&&(e.error==='interrupted'||e.error==='canceled'))return;next();};
  try{speechSynthesis.speak(u);}catch(e){audioStop();}
}
function audioPause(){if(!AU.active||AU.paused)return;AU.paused=true;AU.tok++;clearTimeout(AU.timer);try{speechSynthesis.cancel();}catch(e){}updateAudioUI();}
function audioResume(){if(!AU.active||!AU.paused)return;AU.paused=false;updateAudioUI();runNext();}
var TESTS={pt:['Olá! Esta é a voz que vai narrar as suas lições de vida. Se ela soar natural para você, é só escolher o que ouvir.','Silêncio.','Há muito tempo, em um lugar esquecido, algo estranho aconteceu.','E ninguém percebeu a tempo.'],en:['Hello! This is the voice that will narrate your life lessons. If it sounds natural to you, just pick what to listen to.','Silence.','A long time ago, in a forgotten place, something strange happened.','And nobody noticed in time.'],es:['¡Hola! Esta es la voz que narrará tus lecciones de vida. Si te suena natural, solo elige qué escuchar.','Silencio.','Hace mucho tiempo, en un lugar olvidado, ocurrió algo extraño.','Y nadie lo notó a tiempo.']};
function audioTest(kind,lang){
  lang=lang||LANG;var T=TESTS[lang]||TESTS.pt,n=new Narr(kind==='susp'?SUSP:NORMAL);
  if(kind==='susp')n.say(T[1],{end:1000}).say(T[2],{end:1200}).say(T[3]);else n.say(T[0]);
  audioStart(null,null,{title:({pt:'Teste de voz',en:'Voice test',es:'Prueba de voz'})[lang],segs:n.segs,lang:lang});
}
function nowHTML(){
  if(!AU.active)return '<p class="small">Nada tocando agora.</p>';
  return '<div class="reveal"><h4>'+(AU.paused?'Em pausa':'Narrando')+'</h4><p>'+esc(AU.title)+'</p><div style="display:flex;gap:8px;margin-top:10px"><button class="btn pri" style="flex:1;text-align:center" data-act="'+(AU.paused?'aresume':'apause')+'">'+(AU.paused?'Continuar':'Pausar')+'</button><button class="btn" style="flex:1;text-align:center" data-act="astop">Parar</button></div></div>';
}
function audioTabHTML(it){
  var tts=hasTTS();
  if(!tts)return '<div class="empty">Este navegador não oferece narração por voz. Tente o Safari no iPhone ou o Chrome/Edge no computador.</div>';
  loadVoices(it.lang||'pt');
  var curv=(S.audio.vo||{})[it.lang||'pt']||'';
  var vo='<option value="">Voz padrão do aparelho</option>'+AU.voices.map(function(v){return '<option value="'+esc(v.name)+'"'+(curv===v.name?' selected':'')+'>'+(vscore(v)>=10?'★ ':'')+esc(v.name)+' ('+esc(v.lang)+')</option>';}).join('');
  var susp=useSusp(it);
  return '<div class="dsec"><h3>Ouvir este conteúdo</h3><p>'+(susp?'Este tema é antigo: a narração usa voz mais grave, devagar e com pausas de suspense.':'A narração usa um ritmo natural, com pausas entre as ideias.')+'</p></div>'+
   '<div style="display:flex;gap:8px;margin-top:10px"><button class="btn ac" style="flex:1" data-act="aplay" data-mode="resumo">Ouvir resumo</button><button class="btn pri" style="flex:1" data-act="aplay" data-mode="completo">Ouvir completo</button></div>'+
   '<div id="au-now" style="margin-top:12px">'+nowHTML()+'</div>'+
   '<div class="dsec"><h3>Ajustes</h3></div>'+
   '<div class="field"><label for="au-voice">Voz</label><select id="au-voice" data-lang="'+(it.lang||'pt')+'">'+vo+'</select></div>'+
   '<div class="field"><label for="au-rate">Velocidade: <b id="au-ratev">'+S.audio.rate.toFixed(2)+'</b>x</label><input id="au-rate" type="range" min="0.7" max="1.3" step="0.05" value="'+S.audio.rate+'"></div>'+
   '<div class="field"><label for="au-sus">Suspense</label><select id="au-sus"><option value="auto"'+(S.audio.suspense==='auto'?' selected':'')+'>Automático (temas antigos)</option><option value="on"'+(S.audio.suspense==='on'?' selected':'')+'>Sempre</option><option value="off"'+(S.audio.suspense==='off'?' selected':'')+'>Nunca</option></select></div>'+
   '<div class="field"><label for="au-mode">O botão Ouvir do feed toca</label><select id="au-mode"><option value="resumo"'+(S.audio.mode==='resumo'?' selected':'')+'>Resumo do cartão</option><option value="completo"'+(S.audio.mode==='completo'?' selected':'')+'>Aprofundamento completo</option></select></div>'+
   '<div style="display:flex;gap:8px;margin-top:12px"><button class="btn" style="flex:1;text-align:center" data-act="atest" data-k="normal" data-lang="'+(it.lang||'pt')+'">Testar voz</button><button class="btn" style="flex:1;text-align:center" data-act="atest" data-k="susp" data-lang="'+(it.lang||'pt')+'">Testar suspense</button></div>'+
   '<p class="small" style="margin-top:14px">'+(AU.voices.length?AU.voices.length+' voz(es) em português encontradas. As marcadas com ★ costumam ser as mais naturais.':'Nenhuma voz em português foi encontrada neste aparelho; vou usar a voz padrão.')+' A qualidade depende das vozes instaladas no seu aparelho. No iPhone: Ajustes, Acessibilidade, Conteúdo Falado, Vozes, Português, e baixe uma voz “Aprimorada” ou “Premium”. No computador, o Edge costuma ter vozes “Natural”.</p>';
}
function updateAudioUI(){
  var m=$('#mini');
  if(m){
    if(AU.active){m.classList.add('on');m.innerHTML='<div class="mt"><b>'+esc(AU.title)+'</b><span>'+(AU.paused?'Em pausa':'Narrando…')+'</span></div><button data-act="'+(AU.paused?'aresume':'apause')+'" aria-label="'+(AU.paused?'Continuar':'Pausar')+'">'+ic(AU.paused?'play':'pause')+'</button><button data-act="astop" aria-label="Parar">'+ic('stop')+'</button>';}
    else{m.classList.remove('on');m.innerHTML='';}
  }
  $$('[data-act=listen]').forEach(function(b){b.classList.toggle('on',AU.active&&AU.id===b.dataset.id);});
  var np=$('#au-now');if(np)np.innerHTML=nowHTML();
}

/* ================= ações ================= */
function like(id,force){
  var on=force?true:!S.likes[id];
  if(on)S.likes[id]=1;else delete S.likes[id];
  if(on&&!force){}
  persist();syncRail(id);
  if(on)addXP(1);
}
function heartAnim(card){var h=card.querySelector('.heart');if(!h)return;h.classList.remove('go');void h.offsetWidth;h.classList.add('go');}
function toggleSave(id){
  if(S.saves[id]){delete S.saves[id];toast('Removido dos salvos');}
  else{S.saves[id]=Date.now();var it=BY[id];if(it.type==='idea')addReview(id,1);toast('Salvo em Salvos');addXP(1);}
  persist();syncRail(id);syncSaveBtn(id);if(cur==='saved')viewSaved();
}
function copyText(t){
  try{navigator.clipboard.writeText(t).then(function(){toast('Copiado');},function(){toast('Não consegui copiar neste aparelho');});}
  catch(e){toast('Não consegui copiar neste aparelho');}
}
function pickQuiz(id,k){
  var it=BY[id];if(S.ans[id]!==undefined)return;
  touch(id);S.ans[id]=k;S.quiz.total++;
  if(k===it.quiz.a){S.quiz.ok++;addXP(10);}else{addReview(id,1);addXP(3);}
  persist();rerender(id);
}
function pickCase(id,k){if(S.ans[id]!==undefined)return;touch(id);S.ans[id]=k;addXP(8);persist();rerender(id);}
function pickDil(id,k){
  var it=BY[id];if(S.ans[id])return;
  touch(id);S.ans[id]=k;var ax=it[k].ax;var a=S.axes[ax[0]]||(S.axes[ax[0]]={p:0,n:0});
  if(ax[1]>0)a.p++;else a.n++;
  addXP(6);persist();rerender(id);
}
function slide(el,d){
  var card=el.closest('.story');if(!card)return;
  var it=BY[card.dataset.id],i=+card.dataset.i+d,n=storySlides(it).length;
  if(i<0)i=0;
  if(i>=n){openItem(it.id);return;}
  card.dataset.i=i;card.innerHTML=storyHTML(it,i);
}

document.addEventListener('click',function(e){
  var t=e.target.closest('[data-act]');
  if(!t){
    var card=e.target.closest('.card[data-card]');
    if(card&&card.dataset.type!=='story'&&!e.target.closest('button,a,input,textarea,select,.reveal,.opt')){
      var now=Date.now();
      if(now-(card._tap||0)<320){var id=card.dataset.id;if(!S.likes[id])like(id,true);heartAnim(card);}
      card._tap=now;
    }
    return;
  }
  var a=t.dataset.act,id=t.dataset.id,k=t.dataset.k;
  switch(a){
    case 'like':like(id);if(S.likes[id])heartAnim(t.closest('.card'));break;
    case 'save':toggleSave(id);break;
    case 'share':copyText(textOf(BY[id]));break;
    case 'deep':openItem(id);break;
    case 'open':openItem(id);break;
    case 'close':closeSheet();break;
    case 'country':openCountry(k);break;
    case 'lang':{var nl=k==='next'?{pt:'en',en:'es',es:'pt'}[LANG]:k;S.lang=nl;try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}memStore=JSON.parse(JSON.stringify(S));location.reload();break;}
    case 'listen':{if(AU.active&&AU.id===id)audioStop();else{touch(id);audioStart(BY[id],S.audio.mode);}break;}
    case 'done':setDone(id,!S.done[id],!!t.closest('.card'));break;
    case 'nudgeok':setDone(id,true,false);hideNudge();break;
    case 'nudgego':hideNudge();openItem(id);break;
    case 'nudgex':S.nudge.until=Date.now()+864e5;persist();hideNudge();break;
    case 'dtab':{DT.tab=k;rerenderDeep();$$('.dtabs button').forEach(function(b){b.classList.toggle('on',b.dataset.k===k);});break;}
    case 'creveal':DT.reveal=true;rerenderDeep();break;
    case 'chk':{touch(id);var arr=S.plans[id]||(S.plans[id]=[]);arr[+t.dataset.i]=!!t.checked;var tot=planItems(BY[id]).length,dn=0;for(var q=0;q<tot;q++)if(arr[q])dn++;var pr=$('#plan-prog');if(pr)pr.textContent=dn+' de '+tot+' concluídos';if(dn===tot&&!S.plans[id+'!']){S.plans[id+'!']=1;addXP(10);toast('Plano concluído! +10 XP');}persist();break;}
    case 'aplay':audioStart(BY[DT.id],t.dataset.mode);break;
    case 'apause':audioPause();break;
    case 'aresume':audioResume();break;
    case 'astop':audioStop();break;
    case 'atest':audioTest(k,t.dataset.lang);break;
    case 'snext':slide(t,1);break;
    case 'sprev':slide(t,-1);break;
    case 'quiz':pickQuiz(id,+k);break;
    case 'case':pickCase(id,+k);break;
    case 'dil':pickDil(id,k);break;
    case 'ftype':F.type=k;restartFeed();break;
    case 'cleartrack':F.track='all';restartFeed();break;
    case 'tab':show(k);break;
    case 'track':F.track=k;F.type='all';show('feed');restartFeed();break;
    case 'book':{
      var ideas=ITEMS.filter(function(x){return x.type==='idea'&&x.book===k;});
      openSheet(k,'<p class="small">'+esc(ideas[0].author)+'</p>'+ideas.map(function(x){return '<div class="sec">'+cardHTML(x,true)+'</div>';}).join(''));
      break;}
    case 'tool':openTool(k);break;
    case 'about':openSheet('Pesquisa e limites',aboutHTML());break;
    case 'reset':openSheet('Apagar dados','<p>Isso remove progresso, salvos, anotações e registros do Laboratório deste aparelho. Não dá para desfazer.</p><button class="btn full" style="margin-top:14px;background:var(--fail);color:var(--ink);text-align:center;font-weight:700" data-act="reset-do">Apagar tudo</button><button class="btn full" style="margin-top:10px;text-align:center" data-act="close">Cancelar</button>');break;
    case 'reset-do':
      S=defaults();window.__S=S;clearTimeout(saveT);saveT=null;memStore=null;try{localStorage.removeItem(KEY);}catch(x){}
      closeSheet();hud();restartFeed();show('me');toast('Dados apagados');break;
    case 'pm-save':{
      var items=PM_P.map(function(_,i){return val('pm-'+i);});
      if(!val('pm-proj')||!items.some(Boolean)){toast('Preencha o projeto e ao menos um motivo');break;}
      S.lab.premortem.unshift({d:dkey(),project:val('pm-proj'),items:items,warn:val('pm-warn'),act:val('pm-act')});
      addXP(10);persist();toast('Pré-mortem salvo (+10 XP)');refreshTool();break;}
    case 'dd-save':{
      if(!val('dd-dec')){toast('Escreva a decisão');break;}
      S.lab.decisions.unshift({d:dkey(),dec:val('dd-dec'),opts:val('dd-opts'),why:val('dd-why'),conf:+val('dd-conf'),rev:val('dd-rev')||addDays(30)});
      addXP(10);persist();toast('Decisão registrada (+10 XP)');refreshTool();break;}
    case 'dd-res':{
      var en=S.lab.decisions[+t.dataset.i];if(!en)break;
      en.res=k;en.lesson=val('dd-l-'+t.dataset.i);addXP(10);persist();refreshTool();break;}
    case 'inv-go':{
      var lines=val('inv-bad').split('\n').map(function(s){return s.trim();}).filter(Boolean);
      if(!lines.length){toast('Escreva ao menos uma forma de fracassar');break;}
      $('#inv-out').innerHTML='<div class="sec"><h3>Agora vire cada item do avesso</h3>'+lines.map(function(l,i){return '<div class="reveal"><p style="margin:0"><s>'+esc(l)+'</s></p><div class="field" style="margin-top:6px"><label for="inv-i-'+i+'">Então eu vou…</label><input id="inv-i-'+i+'" type="text" data-bad="'+esc(l)+'"></div></div>';}).join('')+'<button class="btn ac full" style="margin-top:14px" data-act="inv-save">Salvar plano</button></div>';
      break;}
    case 'inv-save':{
      var pairs=$$('#inv-out input[data-bad]').map(function(i){return [i.dataset.bad,i.value.trim()];});
      S.lab.inversions.unshift({d:dkey(),goal:val('inv-goal')||'(sem título)',pairs:pairs});
      addXP(10);persist();toast('Plano salvo (+10 XP)');refreshTool();break;}
    case 'rq':{
      RISK[t.dataset.q]=+t.dataset.v;
      $$('[data-act=rq][data-q="'+t.dataset.q+'"]').forEach(function(b){var on=b===t;b.classList.toggle('pri',on);});
      break;}
    case 'risk-calc':{
      var miss=RISKQ.length-Object.keys(RISK).length;
      if(miss){toast('Faltam '+miss+' pergunta'+(miss>1?'s':''));break;}
      var flags=[];RISKQ.forEach(function(q,i){if((RISK[i]===1)===q[1])flags.push(i);});
      var lvl=flags.length>=6?['Alto','var(--fail)']:flags.length>=3?['Médio','var(--idea)']:['Baixo','var(--case)'];
      var rel={};flags.forEach(function(i){RISKQ[i][3].forEach(function(key){rel[key]=1;});});
      var fl=ITEMS.filter(function(x){return x.type==='fail'&&rel[x.key];});
      S.lab.risk.unshift({d:dkey(),dec:val('rk-dec'),n:flags.length});addXP(10);persist();
      $('#risk-out').innerHTML='<div class="reveal" style="margin-top:16px;border-color:'+lvl[1]+'"><h4 style="color:'+lvl[1]+'">Atenção '+lvl[0]+': '+flags.length+' de '+RISKQ.length+' pontos</h4>'+(flags.length?'<ul>'+flags.map(function(i){return '<li><b>'+esc(RISKQ[i][0])+'</b><br>'+esc(RISKQ[i][2])+'</li>';}).join('')+'</ul>':'<p>Nenhum ponto de atenção nas respostas. Isso não garante resultado.</p>')+'</div>'+(fl.length?'<div class="sec"><h3>Autópsias relacionadas</h3><div class="list">'+fl.map(rowHTML).join('')+'</div></div>':'');
      break;}
    case 'w-save':{
      var sc=wheelScores();S.lab.wheel.unshift({d:dkey(),s:sc});addXP(10);persist();toast('Roda salva (+10 XP)');refreshTool();break;}
    case 'rev-show':REV.shown=true;refreshTool();break;
    case 'rev-ok':case 'rev-no':{
      var rid=REV.q[REV.i],r=S.review[rid];
      if(r){if(a==='rev-ok'){r.box=Math.min(r.box+1,INTERVALS.length-1);addXP(3);}else r.box=0;r.due=addDays(INTERVALS[r.box]);}
      REV.i++;REV.shown=false;persist();refreshTool();break;}
  }
});
document.addEventListener('change',function(e){
  var el=e.target;
  if(el.id==='au-voice'){S.audio.vo[el.dataset.lang||'pt']=el.value;if((el.dataset.lang||'pt')==='pt')S.audio.voice=el.value;persist();}
  if(el.id==='au-sus'){S.audio.suspense=el.value;persist();}
  if(el.id==='au-mode'){S.audio.mode=el.value;persist();}
});
document.addEventListener('input',function(e){
  var el=e.target;
  if(el.id==='au-rate'){S.audio.rate=+el.value;var rv=$('#au-ratev');if(rv)rv.textContent=(+el.value).toFixed(2);persist();}
  if(el.id==='q')doSearch(el.value);
  if(el.dataset&&el.dataset.note){S.notes[el.dataset.note]=el.value;persist();}
  if(el.id==='dd-conf'){var v=$('#dd-confv');if(v)v.textContent=el.value;}
  if(/^w-\d+$/.test(el.id)){
    var i=el.id.slice(2),vv=$('#w-v'+i);if(vv)vv.textContent=el.value;
    var sc=wheelScores(),last=S.lab.wheel.length?S.lab.wheel[0].s:null;
    $('#w-svg').innerHTML=radarSVG(sc,last);$('#w-tip').innerHTML=wheelTip(sc);
  }
});

/* ================= início ================= */
/* ===== navegação por teclado e botões (desktop) ===== */
function goCard(d){
  if(cur!=='feed'||$('#sheet').classList.contains('on'))return;
  var h=feedEl.clientHeight,i=Math.round(feedEl.scrollTop/h)+d;
  if(i<0)i=0;
  feedEl.scrollTo({top:i*h,behavior:'smooth'});
}
document.addEventListener('keydown',function(e){
  var tg=e.target&&e.target.tagName;
  if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
  if(e.key==='Escape'){closeSheet();return;}
  if(e.key==='ArrowDown'||e.key==='PageDown'||e.key==='j'||(e.key===' '&&tg!=='BUTTON')){e.preventDefault();goCard(1);}
  else if(e.key==='ArrowUp'||e.key==='PageUp'||e.key==='k'){e.preventDefault();goCard(-1);}
  else if(e.key==='ArrowRight'&&cur==='feed'){var st=$('#feed .story');if(st&&!$('#sheet').classList.contains('on')){}}
});
var nb=document.createElement('div');nb.id='navbtns';nb.className='on';
nb.innerHTML='<button data-act="cardup" aria-label="Cartão anterior">'+'<svg class="i" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg></button><button data-act="carddown" aria-label="Próximo cartão"><svg class="i" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></button>';
document.body.appendChild(nb);
document.addEventListener('click',function(e){var b=e.target.closest('#navbtns [data-act]');if(!b)return;goCard(b.dataset.act==='carddown'?1:-1);});
var hl=$('#h-lang');if(hl)hl.textContent=LANG.toUpperCase();
var mini=document.createElement('div');mini.id='mini';document.body.appendChild(mini);
if(hasTTS()){loadVoices();try{speechSynthesis.onvoiceschanged=function(){loadVoices();if($('#au-voice'))rerenderDeep();};}catch(e){}}
buildTabs();hud();chips();appendBatch(8,true);
if(window.__profileInit)window.__profileInit();
})();

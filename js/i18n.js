/* Idioma: português é o principal. Dicionário de interface + traduções de conteúdo (window.I18N).
   Conteúdo sem tradução continua em português e é marcado com “PT”. As traduções crescem a cada atualização semanal. */
(function(){
var UI={
/* navegação e cabeçalho */
'Feed':{en:'Feed',es:'Feed'},'Explorar':{en:'Explore',es:'Explorar'},'Lab':{en:'Lab',es:'Lab'},'Salvos':{en:'Saved',es:'Guardados'},'Perfil':{en:'Profile',es:'Perfil'},
'Tudo':{en:'All',es:'Todo'},'Ideias':{en:'Ideas',es:'Ideas'},'Histórias':{en:'Stories',es:'Historias'},'Casos':{en:'Cases',es:'Casos'},'Fracassos':{en:'Failures',es:'Fracasos'},'Dilemas':{en:'Dilemmas',es:'Dilemas'},
'Ideia':{en:'Idea',es:'Idea'},'História':{en:'Story',es:'Historia'},'Caso':{en:'Case',es:'Caso'},'Autópsia':{en:'Autopsy',es:'Autopsia'},'Dilema':{en:'Dilemma',es:'Dilema'},'Dilema do dia':{en:'Dilemma of the day',es:'Dilema del día'},
'Dias seguidos':{en:'Day streak',es:'Días seguidos'},'Meta do dia':{en:'Daily goal',es:'Meta del día'},'Nível':{en:'Level',es:'Nivel'},
'Curtir':{en:'Like',es:'Me gusta'},'Salvar':{en:'Save',es:'Guardar'},'Ouvir':{en:'Listen',es:'Escuchar'},'Aprofundar':{en:'Go deeper',es:'Profundizar'},'Copiar':{en:'Copy',es:'Copiar'},'Compartilhar':{en:'Share',es:'Compartir'},'Fechar':{en:'Close',es:'Cerrar'},
/* trilhas */
'Mente & Hábitos':{en:'Mind & Habits',es:'Mente y hábitos'},'Decisões & Pensamento':{en:'Decisions & Thinking',es:'Decisiones y pensamiento'},'Negócios & Estratégia':{en:'Business & Strategy',es:'Negocios y estrategia'},'Marketing & Vendas':{en:'Marketing & Sales',es:'Marketing y ventas'},'Dinheiro & Investimento':{en:'Money & Investing',es:'Dinero e inversión'},'Liderança & Pessoas':{en:'Leadership & People',es:'Liderazgo y personas'},'Sentido & Filosofia':{en:'Meaning & Philosophy',es:'Sentido y filosofía'},'Carreira & Empreendedorismo BR':{en:'Career & Entrepreneurship (Brazil)',es:'Carrera y emprendimiento (Brasil)'},
'Guerra & Estratégia':{en:'War & Strategy',es:'Guerra y estrategia'},'Invenções que duram':{en:'Inventions that last',es:'Inventos que perduran'},'Empresas do mundo':{en:'Companies of the world',es:'Empresas del mundo'},
/* explorar */
'Trilhas':{en:'Tracks',es:'Rutas'},'Arquivo de fracassos':{en:'Failure archive',es:'Archivo de fracasos'},'Casos para simular':{en:'Cases to simulate',es:'Casos para simular'},'Países e povos':{en:'Countries',es:'Países'},'Novidades':{en:'What\u2019s new',es:'Novedades'},
'Buscar: Kodak, hábito, negociação…':{en:'Search: Kodak, habit, negotiation…',es:'Buscar: Kodak, hábito, negociación…'},
'Brasil':{en:'Brazil',es:'Brasil'},'Estados Unidos':{en:'United States',es:'Estados Unidos'},'Reino Unido':{en:'United Kingdom',es:'Reino Unido'},'Alemanha':{en:'Germany',es:'Alemania'},'Japão':{en:'Japan',es:'Japón'},'Coreia do Sul':{en:'South Korea',es:'Corea del Sur'},'Finlândia':{en:'Finland',es:'Finlandia'},'Dinamarca':{en:'Denmark',es:'Dinamarca'},'Suécia':{en:'Sweden',es:'Suecia'},'Espanha':{en:'Spain',es:'España'},'Itália':{en:'Italy',es:'Italia'},'Grécia':{en:'Greece',es:'Grecia'},'Áustria':{en:'Austria',es:'Austria'},'Suíça':{en:'Switzerland',es:'Suiza'},'Índia':{en:'India',es:'India'},'Antártida':{en:'Antarctica',es:'Antártida'},
/* aprofundar */
'Mergulho':{en:'Deep dive',es:'Inmersión'},'Aplicar':{en:'Apply',es:'Aplicar'},'Vídeos':{en:'Videos',es:'Vídeos'},'Áudio':{en:'Audio',es:'Audio'},
'Ideia: aprofundar':{en:'Idea: go deeper',es:'Idea: profundizar'},'História: aprofundar':{en:'Story: go deeper',es:'Historia: profundizar'},'Caso: aprofundar':{en:'Case: go deeper',es:'Caso: profundizar'},'Autópsia: aprofundar':{en:'Autopsy: go deeper',es:'Autopsia: profundizar'},'Dilema: aprofundar':{en:'Dilemma: go deeper',es:'Dilema: profundizar'},
'O que a ideia diz':{en:'What the idea says',es:'Qué dice la idea'},'De onde vem':{en:'Where it comes from',es:'De dónde viene'},'Como aplicar, passo a passo':{en:'How to apply it, step by step',es:'Cómo aplicarla, paso a paso'},'Armadilhas comuns':{en:'Common traps',es:'Trampas comunes'},'Limites e críticas':{en:'Limits and criticism',es:'Límites y críticas'},'Perguntas para refletir':{en:'Questions to reflect on',es:'Preguntas para reflexionar'},'Conexões':{en:'Connections',es:'Conexiones'},
'Contexto':{en:'Context',es:'Contexto'},'O que se debate':{en:'What is debated',es:'Qué se debate'},'Por que importa hoje':{en:'Why it matters today',es:'Por qué importa hoy'},'A lição':{en:'The lesson',es:'La lección'},'Fonte e precisão':{en:'Source and accuracy',es:'Fuente y precisión'},
'A situação':{en:'The situation',es:'La situación'},'Para debater antes de ver o resultado':{en:'To debate before seeing the result',es:'Para debatir antes de ver el resultado'},'O que a empresa fez':{en:'What the company did',es:'Qué hizo la empresa'},'Por que funcionou, ou não':{en:'Why it worked, or not',es:'Por qué funcionó, o no'},'E se tivesse dado errado?':{en:'What if it had gone wrong?',es:'¿Y si hubiera salido mal?'},'Ver o que a empresa fez':{en:'See what the company did',es:'Ver qué hizo la empresa'},
'O que aconteceu':{en:'What happened',es:'Qué pasó'},'Por que aconteceu (análise)':{en:'Why it happened (analysis)',es:'Por qué pasó (análisis)'},'Erro-padrão':{en:'Error pattern',es:'Error típico'},'Como não repetir':{en:'How not to repeat it',es:'Cómo no repetirlo'},'Perguntas para você':{en:'Questions for you',es:'Preguntas para ti'},'Nota de precisão':{en:'Accuracy note',es:'Nota de precisión'},
'O dilema':{en:'The dilemma',es:'El dilema'},'Como diferentes visões pensariam':{en:'How different views would think',es:'Cómo pensarían distintas visiones'},'Para refletir':{en:'To reflect on',es:'Para reflexionar'},'Na vida real':{en:'In real life',es:'En la vida real'},
'Plano de 7 dias':{en:'7-day plan',es:'Plan de 7 días'},'Checklist de prevenção':{en:'Prevention checklist',es:'Lista de prevención'},'Passos práticos':{en:'Practical steps',es:'Pasos prácticos'},'Minha anotação':{en:'My note',es:'Mi nota'},
'O que você percebeu, decidiu ou quer lembrar…':{en:'What you noticed, decided or want to remember…',es:'Lo que notaste, decidiste o quieres recordar…'},
'A anotação também aparece na aba Salvos, se você salvar este conteúdo.':{en:'The note also appears in the Saved tab if you save this content.',es:'La nota también aparece en la pestaña Guardados si guardas este contenido.'},
/* vídeos */
'Vídeos no YouTube':{en:'YouTube videos',es:'Vídeos en YouTube'},'Vídeos selecionados':{en:'Selected videos',es:'Vídeos seleccionados'},'Buscar no YouTube':{en:'Search on YouTube',es:'Buscar en YouTube'},
/* áudio */
'Ouvir este conteúdo':{en:'Listen to this content',es:'Escuchar este contenido'},'Ouvir resumo':{en:'Listen: summary',es:'Escuchar resumen'},'Ouvir completo':{en:'Listen: full',es:'Escuchar completo'},'Nada tocando agora.':{en:'Nothing playing now.',es:'Nada reproduciéndose ahora.'},'Ajustes':{en:'Settings',es:'Ajustes'},'Voz':{en:'Voice',es:'Voz'},'Suspense':{en:'Suspense',es:'Suspenso'},'Automático (temas antigos)':{en:'Automatic (old themes)',es:'Automático (temas antiguos)'},'Sempre':{en:'Always',es:'Siempre'},'Nunca':{en:'Never',es:'Nunca'},
'Voz padrão do aparelho':{en:'Device default voice',es:'Voz predeterminada del dispositivo'},'Testar voz':{en:'Test voice',es:'Probar voz'},'Testar suspense':{en:'Test suspense',es:'Probar suspenso'},'Pausar':{en:'Pause',es:'Pausar'},'Continuar':{en:'Resume',es:'Continuar'},'Parar':{en:'Stop',es:'Detener'},'Narrando':{en:'Narrating',es:'Narrando'},'Em pausa':{en:'Paused',es:'En pausa'},'Narrando…':{en:'Narrating…',es:'Narrando…'},
'Resumo do cartão':{en:'Card summary',es:'Resumen de la tarjeta'},'Aprofundamento completo':{en:'Full deep dive',es:'Profundización completa'},'O botão Ouvir do feed toca':{en:'The Listen button in the feed plays',es:'El botón Escuchar del feed reproduce'},
/* perfil / idioma */
'Idioma':{en:'Language',es:'Idioma'},'Português':{en:'Portuguese',es:'Portugués'},'English':{en:'English',es:'English'},'Español':{en:'Spanish',es:'Español'},
'Conteúdo em português':{en:'Content in Portuguese',es:'Contenido en portugués'},
'Em atualização':{en:'Being updated',es:'En actualización'},
'Pesquisa e limites':{en:'Research and limits',es:'Investigación y límites'}
};

var X={
'Meta do dia concluída! +20 XP':['Daily goal done! +20 XP','¡Meta del día cumplida! +20 XP'],'Removido dos salvos':['Removed from saved','Quitado de guardados'],'Salvo em Salvos':['Saved to Saved','Guardado en Guardados'],'Copiado':['Copied','Copiado'],'Não consegui copiar neste aparelho':['Could not copy on this device','No pude copiar en este dispositivo'],'Este navegador não oferece narração por voz.':['This browser does not offer voice narration.','Este navegador no ofrece narración por voz.'],'Plano concluído! +10 XP':['Plan complete! +10 XP','¡Plan completado! +10 XP'],'A empresa escolheu outro caminho':['The company chose another path','La empresa eligió otro camino'],
'Aplique hoje':['Apply today','Aplica hoy'],'Fonte:':['Source:','Fuente:'],'Toque à direita para avançar e à esquerda para voltar.':['Tap right to go forward and left to go back.','Toca a la derecha para avanzar y a la izquierda para volver.'],
'Toque em Aprofundar para ver causas, como não repetir e perguntas para você.':['Tap Go deeper to see causes, how not to repeat it and questions for you.','Toca Profundizar para ver causas, cómo no repetirlo y preguntas para ti.'],
'decisão real':['real decision','decisión real'],'sua escolha':['your choice','tu elección'],'Você escolheu o mesmo caminho da empresa':['You chose the same path as the company','Elegiste el mismo camino que la empresa'],'Você escolheu um caminho diferente do da empresa':['You chose a different path from the company','Elegiste un camino distinto al de la empresa'],'Análise':['Analysis','Análisis'],'Lição':['Lesson','Lección'],'Resposta':['Answer','Respuesta'],
'Subiu para o nível 2!':['Level 2 reached!','¡Subiste al nivel 2!'],'Copiado!':['Copied!','¡Copiado!'],'Salvo':['Saved','Guardado'],
'Laboratório':['Laboratory','Laboratorio'],'Ferramentas para praticar o que você aprende. Tudo fica salvo neste aparelho.':['Tools to practice what you learn. Everything is saved on this device.','Herramientas para practicar lo que aprendes. Todo se guarda en este dispositivo.'],
'Revisão espaçada':['Spaced review','Repaso espaciado'],'Nada para rever hoje. Salve ideias e erre quizzes para alimentar a revisão.':['Nothing to review today. Save ideas and miss quizzes to feed the review.','Nada que repasar hoy. Guarda ideas y falla quizzes para alimentar el repaso.'],
'Pré-mortem':['Pre-mortem','Pre-mortem'],'Imagine que o projeto fracassou e descubra por quê, antes de começar.':['Imagine the project failed and find out why, before you start.','Imagina que el proyecto fracasó y descubre por qué, antes de empezar.'],
'Diário de decisões':['Decision journal','Diario de decisiones'],'Registre decisões com sua confiança e confira depois se você calibra bem.':['Log decisions with your confidence and later check how well calibrated you are.','Registra decisiones con tu confianza y comprueba después si calibras bien.'],
'Inversão':['Inversion','Inversión'],'Liste como garantir o fracasso e transforme a lista em ações.':['List how to guarantee failure and turn the list into actions.','Enumera cómo garantizar el fracaso y convierte la lista en acciones.'],
'Scanner de risco':['Risk scanner','Escáner de riesgo'],'12 perguntas sobre uma decisão, ligadas às autópsias de fracassos.':['12 questions about a decision, linked to the failure autopsies.','12 preguntas sobre una decisión, vinculadas a las autopsias de fracasos.'],
'Roda da vida':['Wheel of life','Rueda de la vida'],'Avalie 8 áreas da vida, veja onde está o desequilíbrio e escolha um passo.':['Rate 8 areas of life, see where the imbalance is and choose a step.','Evalúa 8 áreas de la vida, mira dónde está el desequilibrio y elige un paso.'],
'Suas ideias guardadas, com anotações. Ideias salvas entram na revisão espaçada.':['Your saved ideas, with notes. Saved ideas enter spaced review.','Tus ideas guardadas, con notas. Las ideas guardadas entran en el repaso espaciado.'],
'Nada salvo ainda. No feed, toque no marcador à direita do cartão.':['Nothing saved yet. In the feed, tap the bookmark on the right of the card.','Nada guardado aún. En el feed, toca el marcador a la derecha de la tarjeta.'],
'meta do dia':['daily goal','meta del día'],'dias seguidos':['day streak','días seguidos'],'cartões vistos':['cards seen','tarjetas vistas'],'salvos':['saved','guardados'],'Seu progresso':['Your progress','Tu progreso'],'Hoje':['Today','Hoy'],'Seu DNA de decisão':['Your decision DNA','Tu ADN de decisión'],'Conquistas':['Achievements','Logros'],'Sobre':['About','Acerca de'],
'Responda a alguns dilemas no feed para revelar seu padrão de decisão.':['Answer a few dilemmas in the feed to reveal your decision pattern.','Responde algunos dilemas en el feed para revelar tu patrón de decisión.'],
'Baseado só nas suas respostas aos dilemas, neste aparelho. É uma reflexão, não um teste psicológico.':['Based only on your answers to the dilemmas, on this device. It is a reflection, not a psychological test.','Basado solo en tus respuestas a los dilemas, en este dispositivo. Es una reflexión, no una prueba psicológica.'],
'Prudência':['Prudence','Prudencia'],'Ousadia':['Boldness','Audacia'],'Agora':['Now','Ahora'],'Futuro':['Future','Futuro'],'Eu':['Me','Yo'],'Nós':['Us','Nosotros'],'Contexto':['Context','Contexto'],'Princípio':['Principle','Principio'],'Harmonia':['Harmony','Armonía'],'Franqueza':['Candor','Franqueza'],
'Primeiro passo':['First step','Primer paso'],'Veja 1 cartão':['See 1 card','Mira 1 tarjeta'],'Constância':['Consistency','Constancia'],'3 dias de meta':['3 days of goal','3 días de meta'],'Leitor':['Reader','Lector'],'20 ideias vistas':['20 ideas seen','20 ideas vistas'],'Historiador':['Historian','Historiador'],'3 histórias respondidas':['3 stories answered','3 historias respondidas'],'Estrategista':['Strategist','Estratega'],'5 casos simulados':['5 cases simulated','5 casos simulados'],'Legista':['Coroner','Forense'],'6 autópsias vistas':['6 autopsies seen','6 autopsias vistas'],'Filósofo':['Philosopher','Filósofo'],'8 dilemas':['8 dilemmas','8 dilemas'],'Colecionador':['Collector','Coleccionista'],'10 salvos':['10 saved','10 guardados'],'Cientista':['Scientist','Científico'],'3 registros no Laboratório':['3 lab entries','3 registros en el laboratorio'],
'Pesquisa de mercado e limites do app':['Market research and app limits','Investigación de mercado y límites de la app'],'O que os apps de referência fazem, o que dizem as avaliações e o que este app faz diferente':['What the reference apps do, what reviews say and what this app does differently','Qué hacen las apps de referencia, qué dicen las reseñas y qué hace diferente esta app'],
'Salvos':['Saved','Guardados'],'Perfil':['Profile','Perfil'],'Explorar':['Explore','Explorar'],'Laboratório ':['Laboratory','Laboratorio'],'Nada por aqui ainda':['Nothing here yet','Nada por aquí todavía'],
'Português é o idioma principal. Conteúdos ainda sem tradução continuam em português e aparecem com a marca PT.':['Portuguese is the main language. Content without a translation stays in Portuguese and carries a PT tag.','El portugués es el idioma principal. El contenido sin traducción sigue en portugués y lleva la marca PT.']
};
for(var k in X){if(!UI[k])UI[k]={en:X[k][0],es:X[k][1]};}
var PAT=[
[/^Subiu para o nível (\d+)!$/,function(m,L){return {en:'Level '+m[1]+' reached!',es:'¡Subiste al nivel '+m[1]+'!'}[L];}],
[/^(\d+) XP · próximo nível com (\d+)$/,function(m,L){return {en:m[1]+' XP · next level at '+m[2],es:m[1]+' XP · próximo nivel con '+m[2]}[L];}],
[/^Português é o idioma principal\. .* Versão (.+)\.$/,function(m,L){return {en:'Portuguese is the main language. Content without a translation stays in Portuguese and carries a PT tag. Version '+m[1]+'.',es:'El portugués es el idioma principal. El contenido sin traducción sigue en portugués y lleva la marca PT. Versión '+m[1]+'.'}[L];}],
[/^(\d+) conteúdos$/,function(m,L){return {en:m[1]+' items',es:m[1]+' contenidos'}[L];}],
[/^(\d+) conteúdos · (\d+) vistos$/,function(m,L){return {en:m[1]+' items · '+m[2]+' seen',es:m[1]+' contenidos · '+m[2]+' vistos'}[L];}],
[/^(\d+) de (\d+) concluídos$/,function(m,L){return {en:m[1]+' of '+m[2]+' done',es:m[1]+' de '+m[2]+' completados'}[L];}],
[/^(\d+) conteúdos: ideias de livros, histórias, casos, fracassos e dilemas\.$/,function(m,L){return {en:m[1]+' items: book ideas, stories, cases, failures and dilemmas.',es:m[1]+' contenidos: ideas de libros, historias, casos, fracasos y dilemas.'}[L];}],
[/^Estante \((\d+) fontes\)$/,function(m,L){return {en:'Shelf ('+m[1]+' sources)',es:'Estante ('+m[1]+' fuentes)'}[L];}],
[/^Velocidade: ([\d.]+)x$/,function(m,L){return {en:'Speed: '+m[1]+'x',es:'Velocidad: '+m[1]+'x'}[L];}],
[/^(\d+) ideias?$/,function(m,L){return m[1]+(L==='en'?(m[1]==='1'?' idea':' ideas'):(m[1]==='1'?' idea':' ideas'));}]
];
function pickLang(){var l='pt';try{var r=localStorage.getItem('antes-do-erro.v1');if(r){var s=JSON.parse(r);if(s&&s.lang)l=s.lang;}}catch(e){}return /^(pt|en|es)$/.test(l)?l:'pt';}
var LANG=pickLang();
window.LANG=LANG;
window.I18N=window.I18N||{en:{},es:{}};
function tr(s){
  if(LANG==='pt')return s;
  var t=s.trim();if(!t)return s;
  var pre=s.match(/^\s*/)[0],post=s.match(/\s*$/)[0];
  if(UI[t]&&UI[t][LANG])return pre+UI[t][LANG]+post;
  var m=t.match(/^([·•]\s*)(.+)$/);
  if(m&&UI[m[2]]&&UI[m[2]][LANG])return pre+m[1]+UI[m[2]][LANG]+post;
  var m2=t.match(/^(.+?)( ✕)$/);
  if(m2&&UI[m2[1]]&&UI[m2[1]][LANG])return pre+UI[m2[1]][LANG]+m2[2]+post;
  if(t.indexOf(' · ')>0){var parts=t.split(' · '),ch=false;parts=parts.map(function(x){var y=tr(x);if(y!==x)ch=true;return y;});if(ch)return pre+parts.join(' · ')+post;}
  for(var i=0;i<PAT.length;i++){var mm=t.match(PAT[i][0]);if(mm){var o=PAT[i][1](mm,LANG);if(o)return pre+o+post;}}
  return s;
}
function brand(){var b=document.querySelector('.brand');if(!b||LANG==='pt')return;b.innerHTML={en:'life <b>lessons</b>',es:'lecciones de <b>vida</b>'}[LANG];}
function walk(root){
  if(LANG==='pt'||!root)return;
  if(root.nodeType===3){var v=tr(root.nodeValue);if(v!==root.nodeValue)root.nodeValue=v;return;}
  if(root.nodeType!==1)return;
  if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(root.tagName)){}
  else{var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];while((n=w.nextNode()))list.push(n);list.forEach(function(x){var v=tr(x.nodeValue);if(v!==x.nodeValue)x.nodeValue=v;});}
  var attrs=[root].concat([].slice.call(root.querySelectorAll('[placeholder],[aria-label],[title]')));
  attrs.forEach(function(e){['placeholder','aria-label','title'].forEach(function(a){if(e.hasAttribute&&e.hasAttribute(a)){var v=e.getAttribute(a),t=tr(v);if(t!==v)e.setAttribute(a,t);}});});
}
function start(){
  document.documentElement.lang={pt:'pt-BR',en:'en',es:'es'}[LANG];
  if(LANG==='pt')return;
  brand();walk(document.body);
  new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')walk(m.target);m.addedNodes.forEach(walk);});}).observe(document.body,{childList:true,subtree:true,characterData:true});
}
window.T=function(s){return tr(s);};
window.I18N_ADD=function(o,pats){for(var k in o){if(!UI[k])UI[k]={en:o[k][0],es:o[k][1]};}(pats||[]).forEach(function(x){PAT.push(x);});};
window.I18N_UI=UI;
window.addEventListener('DOMContentLoaded',function(){setTimeout(start,0);});
})();

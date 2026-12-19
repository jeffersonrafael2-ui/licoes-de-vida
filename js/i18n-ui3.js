/* Interface (parte 3): concluir, retomar, países. [en, es] */
window.I18N_ADD({
'Concluir':['Done?','¿Hecha?'],'Concluída':['Done','Hecha'],'Em andamento':['In progress','En curso'],'Lições':['Lessons','Lecciones'],'concluídas':['completed','completadas'],'em andamento':['in progress','en curso'],
'conteúdos':['items','contenidos'],'concluídos':['completed','completados'],
'Brasil':['Brazil','Brasil'],'Américas':['Americas','Américas'],'Europa':['Europe','Europa'],'Ásia':['Asia','Asia'],'Oriente Médio':['Middle East','Oriente Medio'],'África':['Africa','África'],'Oceania':['Oceania','Oceanía'],
'Guerra e estratégia':['War and strategy','Guerra y estrategia'],'Invenções que duram':['Inventions that last','Inventos que perduran'],'Casos de empresas':['Company cases','Casos de empresas'],'Autópsias de fracassos':['Failure autopsies','Autopsias de fracasos'],'Histórias':['Stories','Historias'],'Ideias':['Ideas','Ideas'],'Dilemas':['Dilemmas','Dilemas'],
'China':['China','China'],'França':['France','Francia'],'Polônia':['Poland','Polonia'],'Índia':['India','India'],'Estados Unidos':['United States','Estados Unidos']
},[
[/^(\d+) conteúdos · (\d+) concluídos$/,function(m,L){return {en:m[1]+' items · '+m[2]+' completed',es:m[1]+' contenidos · '+m[2]+' completados'}[L];}],
[/^(\d+) conteúdos$/,function(m,L){return {en:m[1]+' items',es:m[1]+' contenidos'}[L];}],
[/^(\d+) concluídos$/,function(m,L){return {en:m[1]+' completed',es:m[1]+' completados'}[L];}],
[/^Continuar: (.+)$/,function(m,L){return {en:'Continue: '+m[1],es:'Continuar: '+m[1]}[L];}],
[/^Começar: (.+)$/,function(m,L){return {en:'Start: '+m[1],es:'Empezar: '+m[1]}[L];}]
]);

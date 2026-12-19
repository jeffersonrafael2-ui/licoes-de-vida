# Atualização semanal do "Lições de vida"

Objetivo: a cada semana, acrescentar conteúdo novo (recente no mercado e também clássico), traduzir parte do acervo
para inglês e espanhol, escolher vídeos específicos, republicar e avisar o dono do app com o link.

## Regras que não mudam
- Nunca invente fatos, datas, números, citações ou links. Se não conseguir confirmar em fontes, escreva a incerteza
  ("segundo a imprensa", "versão mais citada") ou deixe o item de fora.
- Notícias e tendências recentes: confirme em ao menos duas fontes diferentes (WebSearch) e registre a data. Escreva como
  lição atemporal, sem opinião sobre pessoas vivas e sem recomendação de investimento.
- IDs são somente de acréscimo: novos itens vão ao FIM de cada lista (`D.ideas`, `D.stories`, `D.cases`, `D.fails`, `D.dilemmas`).
  Nunca reordene nem apague itens.
- Português é o idioma principal; todo item novo traz `i18n.en` e `i18n.es` (veja `js/data-mundo.js` como modelo).
- Não coloque dados pessoais de ninguém em pesquisas externas.

## Passo a passo
1. Ler este arquivo e `js/data-updates.js` (versão atual e histórico).
2. Pesquisar (WebSearch): 4 a 8 temas novos da semana (negócios, estratégia, carreira, tecnologia, geopolítica econômica,
   fracassos e acertos recentes) e 2 a 4 temas clássicos que ainda faltam (livros, guerras, invenções, empresas de outros países).
   Evite repetir o que já existe: procure o título no acervo antes.
3. Escrever os itens em `js/data-weekly.js` (acrescentando blocos `D.x.push(...)`). Campo `country` com código já existente
   em `COUNTRIES` (`js/app.js`); se o país for novo, acrescente-o ali e em `js/i18n.js` (nome traduzido).
4. Traduzir 5 a 10 itens antigos (ainda só em português) para EN e ES em `js/i18n-en.js` e `js/i18n-es.js`
   (`'idea:12':{title,body,act}`, `'story:3':{title,hook,slides,quiz,lesson,src,era}`, etc.).
5. Vídeos: para cada item novo, WebSearch com `allowed_domains:["youtube.com"]`; registre em `js/data-videos.js`
   `[idDoVídeo (11 caracteres), título como aparece, idioma]`. Só use vídeos cujo título corresponda claramente ao assunto.
   A interface diz que os vídeos não foram assistidos.
6. Acrescentar entrada NO INÍCIO de `window.UPDATES` em `js/data-updates.js` (data, título em pt/en/es, ids novos) e atualizar
   `window.APP_VERSION`. Trocar o nome do cache em `sw.js` (ex.: `licoes-de-vida-v<AAAAMMDD>`).
7. Validar: `node --check js/*.js`; `python3 build.py` (gera `licoes-de-vida.html`); abrir com Playwright, passar pelos três idiomas,
   abrir Aprofundar dos itens novos (4 abas) e conferir que não há erro de console nem texto "undefined".
8. Publicar (hospedagem do app e artefato do Claude) e informar o dono: o que entrou, o que foi traduzido, o que ficou incerto.

## Limites conhecidos
- Textos escritos de memória/pesquisa: o dono deve conferir antes de citar publicamente.
- Vídeos: título conferido, conteúdo não assistido. Links podem sair do ar.
- O conteúdo antigo ainda é majoritariamente só português; as traduções crescem semana a semana.

## Link único e atualização semanal (v2026.12.19c)
- Hospedado em HTTPS (ex.: GitHub Pages), o link é sempre o mesmo. Ao publicar a atualização semanal, o service worker (rede primeiro) baixa a versão nova e o app mostra o aviso "Nova versão disponível".
- Antes de publicar: suba a versão do cache em `sw.js` (`licoes-de-vida-vN`), atualize `APP_VERSION` e adicione a entrada em `UPDATES`.
- Perfil (nome e telefone) fica só no aparelho de cada pessoa (localStorage); não há servidor nem login. O backup é um arquivo que a pessoa baixa/restaura no Perfil.

## Regras permanentes (v2026.12.20)

1. **A base nunca sai.** Todo conteúdo existente permanece. Só ACRESCENTE itens ao FIM das listas (data-weekly.js). Nunca renumere nem apague ids: o progresso dos usuários (`done`, `started`, salvos) usa esses ids.
2. **Sempre traga novidades com lastro.** Use WebSearch, no mínimo 2 fontes por fato; cite-as no campo `src`. Marque números divergentes como aproximados. Não invente nada; se não confirmar, não inclua.
3. **Prioridade: países e povos.** Cada semana acrescente itens de países novos ou já existentes (história, guerra e estratégia, invenções, empresas, fracassos). Registre novos países em `COUNTRIES` (app.js), `REGION` (já cobre vários códigos) e no dicionário de js/i18n-ui3.js.
4. Cada item em PT + i18n.en + i18n.es. Traduza também itens antigos pendentes.
5. Adicione uma entrada no INÍCIO de `UPDATES` (data-updates.js), aumente `APP_VERSION`, aumente o nome do cache em sw.js, valide com `node --check` e Playwright, rode `python3 build.py`, faça commit e push na main.
6. Relate no formato: Resposta objetiva / Raciocínio resumido / Grau de confiança / Possíveis incertezas.

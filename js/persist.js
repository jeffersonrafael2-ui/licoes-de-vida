/* Guarda o progresso em dois lugares (localStorage + IndexedDB) e pede ao navegador para não apagá-lo.
   Se o localStorage vier vazio ao abrir (iPhone limpou, navegador embutido), restaura da cópia e recarrega uma vez. */
(function(){
var KEY='antes-do-erro.v1',DBN='licoes-de-vida',ST='kv',FLAG='licoes-restore-tried';
function lsGet(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
function openDB(cb){try{var r=indexedDB.open(DBN,1);r.onupgradeneeded=function(){r.result.createObjectStore(ST);};r.onsuccess=function(){cb(r.result);};r.onerror=r.onblocked=function(){cb(null);};}catch(e){cb(null);}}
function put(v){openDB(function(db){if(!db)return;try{var tx=db.transaction(ST,'readwrite');tx.objectStore(ST).put(v,KEY);tx.oncomplete=tx.onerror=tx.onabort=function(){db.close();};}catch(e){try{db.close();}catch(x){}}});}
function del(){openDB(function(db){if(!db)return;try{var tx=db.transaction(ST,'readwrite');tx.objectStore(ST).delete(KEY);tx.oncomplete=tx.onerror=tx.onabort=function(){db.close();};}catch(e){try{db.close();}catch(x){}}});}
function get(cb){openDB(function(db){if(!db)return cb(null);try{var q=db.transaction(ST,'readonly').objectStore(ST).get(KEY);q.onsuccess=function(){db.close();cb(q.result||null);};q.onerror=function(){db.close();cb(null);};}catch(e){try{db.close();}catch(x){}cb(null);}});}

/* toda gravação ou remoção do progresso também vai para a cópia */
try{
  var P=Storage.prototype,sI=P.setItem,rI=P.removeItem;
  P.setItem=function(k,v){sI.apply(this,arguments);try{if(k===KEY&&this===window.localStorage)put(String(v));}catch(e){}};
  P.removeItem=function(k){rI.apply(this,arguments);try{if(k===KEY&&this===window.localStorage)del();}catch(e){}};
}catch(e){}

/* pede ao navegador para não apagar os dados do app */
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}

var cur=lsGet();
if(cur){if(window.indexedDB)put(cur);return;}
if(!window.indexedDB)return;
var tried=false;try{tried=sessionStorage.getItem(FLAG)==='1';}catch(e){}
if(tried)return;
/* localStorage vazio: esconde a página por um instante, procura a cópia e recarrega se achar */
var de=document.documentElement,fin=false;
de.style.visibility='hidden';
function reveal(){de.style.visibility='';}
var tm=setTimeout(function(){if(!fin){fin=true;reveal();}},1200);
get(function(v){
  if(fin)return;fin=true;clearTimeout(tm);
  if(v){try{localStorage.setItem(KEY,v);try{sessionStorage.setItem(FLAG,'1');}catch(e){}location.reload();return;}catch(e){}}
  reveal();
});
})();

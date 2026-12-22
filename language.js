let locale='es';
try{if(localStorage.getItem('santaTeresa.lang')==='en')locale='en'}catch{}
let t=translations[locale];
const bindings=[];
function bindString(value,set){
 if(!value.includes('{{'))return;
 bindings.push(()=>set(value.replace(/\{\{([\w.]+)\}\}/g,(_,key)=>key.split('.').reduce((v,k)=>v[k],t))));
}
const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){
 const node=walker.currentNode;
 if(!['SCRIPT','STYLE'].includes(node.parentNode.tagName))bindString(node.data,v=>node.data=v);
}
for(const el of document.querySelectorAll('[alt],[aria-label],[title],meta[content]')){
 for(const attr of el.attributes)if(['alt','aria-label','title','content'].includes(attr.name))bindString(attr.value,v=>el.setAttribute(attr.name,v));
}
function translate(){
 document.documentElement.lang=locale;
 bindings.forEach(run=>run());
 for(const b of document.querySelectorAll('#languages button'))b.setAttribute('aria-pressed',b.lang===locale);
}
translate();
const compactCTA=document.querySelector('header>.pill').cloneNode(true);
document.querySelector('nav').append(compactCTA);
bindings.push(()=>compactCTA.textContent=t.plan);

const emergencyDirectory=[
 {key:'health',tel:'+51914912345',label:'+51 914 912 345',url:'https://www.gob.pe/institucion/munisantateresa/contacto-y-numeros-de-emergencias'},
 {key:'police',tel:'+51966822670',label:'+51 966 822 670',url:'https://www.gob.pe/institucion/munisantateresa/contacto-y-numeros-de-emergencias'},
 {key:'pnp',tel:'105',label:'105',url:'https://www.gob.pe/institucion/sutran/contacto-y-numeros-de-emergencias'},
 {key:'fire',tel:'116',label:'116',url:'https://www.gob.pe/institucion/sutran/contacto-y-numeros-de-emergencias'},
 {key:'samu',tel:'+51987099106',label:'+51 987 099 106',url:'https://www.gob.pe/institucion/regioncusco-geresa/contacto-y-numeros-de-emergencias'},
 {key:'machuSecurity',tel:'+5184211267',label:'+51 84 211 267',url:'https://www.gob.pe/institucion/munimachupicchu/contacto-y-numeros-de-emergencias'}
];
let routeSelected=5, visited=[];
try{const v=JSON.parse(localStorage.getItem('santaTeresa.visited')||'[]');if(Array.isArray(v))visited=v.filter(x=>Number.isInteger(x)&&x>=0&&x<9)}catch{}
function renderRoute(){
 const stops=$('routeStops');stops.replaceChildren();
 for(let i=0;i<t.routeSteps.length;i++){
  let [name,kind]=t.routeSteps[i];const b=document.createElement('button');
  b.type='button';b.setAttribute('aria-pressed',i===routeSelected);b.classList.toggle('visited',visited.includes(i));if(i===5)b.dataset.stopover='';
  const transport=i===0?'':i===7?t.walkTrain:i===8?t.bus:t.road;
  b.innerHTML='<span>'+name+(transport?'<small>'+transport+'</small>':'')+'</span>';
  b.onclick=()=>{routeSelected=i;renderRoute();stops.children[i].focus({preventScroll:true})};stops.append(b);
 }
 const [name,kind,description]=t.routeSteps[routeSelected];
 $('routeInfo').innerHTML=(routeSelected===5?'<img src="51.webp" alt="'+t.squareAlt+'">':'')+'<span class="location-label">'+kind+'</span><h3>'+name+'</h3><p>'+description+'</p><button id="visitToggle" aria-pressed="'+visited.includes(routeSelected)+'">'+(visited.includes(routeSelected)?'✓ '+t.unmarkVisited:t.markVisited)+'</button>';
 $('visitToggle').onclick=()=>{visited=visited.includes(routeSelected)?visited.filter(i=>i!==routeSelected):[...visited,routeSelected];try{localStorage.setItem('santaTeresa.visited',JSON.stringify(visited))}catch{}renderRoute();$('visitToggle').focus({preventScroll:true})};
}
function renderContacts(){
 $('emergencyCards').innerHTML=emergencyDirectory.map(c=>'<div class="contact-card"><strong>'+t[c.key]+'</strong><a href="tel:'+c.tel+'" aria-label="'+t.call+' '+t[c.key]+' '+c.label+'">'+c.label+'</a><a href="'+c.url+'">'+t.official+'</a></div>').join('');
}
function saveTravelGuide(){
 const body=[t.guideData,t.routeTitle,t.routeIntro,t.schematic,...t.routeSteps.map((s,i)=>[i+1+'. '+s[0],s[1],s[2]].join('\n')),t.routeCaution,t.emergencyTitle,t.verified+' · 21/12/2026',t.callNote,...emergencyDirectory.map(c=>t[c.key]+': '+c.label+'\n'+c.url),'https://target2.promperu.gob.pe//experiencias/aventura/zipline-o-canopy-en-la-convencion'].join('\n\n');
 const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=t.downloadName;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('saveGuide').onclick=saveTravelGuide;
$('resetRoute').onclick=()=>{routeSelected=5;renderRoute()};
renderRoute();renderContacts();
bindings.push(()=>{renderRoute();renderContacts()});

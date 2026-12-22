gsap.registerPlugin(ScrollTrigger);
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
const mm=gsap.matchMedia(), hero=$('stage');
let swap;
function change(delta){
 slide=(slide+delta+4)%4;
 const old=hero.lastElementChild,im=new Image();
 swap?.progress(1);
 im.src=ids[slide]+'.webp';im.alt=$('label').textContent=data[slide][0];
 hero.append(im);old.removeAttribute('id');im.id='cover';
 [...$('reel').children].forEach((b,i)=>b.setAttribute('aria-pressed',slide===i));
 if(!motion()){old.remove();return}
 swap=gsap.timeline({defaults:{ease:'power2.out'},onComplete:()=>old.remove()})
 .fromTo(im,{opacity:0,scale:1.09,xPercent:delta>0?3:-3},{opacity:1,xPercent:0,scale:1,duration:1.15})
 .from($('label'),{y:9,opacity:0,duration:.45},.1);
}
data.slice(0,4).forEach(([name],i)=>{
 const b=document.createElement('button');b.setAttribute('aria-label',t.show+' '+name);b.setAttribute('aria-pressed',!i);b.innerHTML='<img src="'+ids[i]+'.webp" alt="">';b.onclick=()=>{if(i!==slide)change(i-slide)};$('reel').append(b);
});
let start;const mast=document.querySelector('.hero');
mast.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
mast.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],x=start.clientX-t.clientX;if(Math.abs(x)>60&&Math.abs(x)>Math.abs(start.clientY-t.clientY)*2)change(Math.sign(x));start=null},{passive:true});
const map=L.map('map',{scrollWheelZoom:false,zoomSnap:.1,minZoom:9,maxZoom:14,zoomControl:false,attributionControl:false});
const bounds=L.latLngBounds(map.unproject([303*256,548*256],10),map.unproject([308*256,552*256],10));
L.imageOverlay('atlas.webp',bounds).addTo(map);
L.control.attribution({prefix:false}).addTo(map).addAttribution(t.attribution);
map.setMaxBounds(bounds);
const points=[[1,-13.1095,-72.60075,t.spots[0]],[5,-13.1322,-72.5906,t.spots[1]],[2,-13.3336,-72.5444,t.spots[2]],[0,-13.393,-72.865,t.spots[3]]];
function overview(){map.fitBounds(points.map(p=>p.slice(1,3)),{padding:[42,54],animate:false});for(const b of $('spots').children)b.setAttribute('aria-pressed','false')}
overview();$('resetMap').onclick=overview;
const markers=[];points.forEach(([i,lat,lon,name],n)=>{
 const marker=L.marker([lat,lon],{title:name,alt:name,icon:L.divIcon({className:'pin',iconSize:[16,16]})}).addTo(map);
 markers.push(marker);marker.bindTooltip(name,{direction:n===0?'top':n===1?'bottom':n===2?'left':'right',permanent:true,offset:[0,n===0?-8:n===1?8:0]});
 const b=document.createElement('button');b.innerHTML='<img src="'+ids[i]+'.webp" alt=""><span><b>'+name+'</b><small>'+data[i][2]+'</small></span>';
 b.onclick=()=>{for(const el of $('spots').children)el.setAttribute('aria-pressed',el===b);map.stop();if(motion())map.flyTo([lat,lon],11.8,{duration:1.15});else map.setView([lat,lon],11.8,{animate:false})};
 marker.on('click',()=>detail(i));$('spots').append(b);
});
document.querySelectorAll('[data-film]').forEach(b=>b.onclick=()=>{
 const id=['1KrvTccCYI8','2Erm-o5KZCE'][b.dataset.film],url='https://www.youtube.com/watch?v='+id;
 if(!navigator.onLine){show('<article><p>'+t.videoOffline+'</p></article>');return} if(location.protocol==='file:'){window.open(url,'_blank','noopener');return}
 show('<iframe title="'+b.querySelector('b').textContent+'" src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe><a target="_blank" rel="noopener" href="'+url+'">' + t.youtube + '</a>');
});
$('modal').addEventListener('close',()=>$('body').replaceChildren());
$('modal').addEventListener('click',e=>{if(e.target===$('modal'))$('modal').close()});
new MutationObserver(()=>{if($('modal').open&&motion())gsap.fromTo($('modal'),{opacity:0,y:20,scale:.97},{opacity:1,y:0,scale:1,duration:.34,overwrite:true})}).observe($('modal'),{attributes:true,attributeFilter:['open']});
mm.add({active:'(prefers-reduced-motion:no-preference)',wide:'(min-width:900px)'},ctx=>{
 if(!ctx.conditions.active)return;
 const wide=ctx.conditions.wide;
 if(scrollY<50)gsap.timeline({defaults:{ease:'power3.out',duration:.85}})
 .from('#cover',{scale:1.13,duration:2.1,ease:'power2.out'})
 .addLabel('welcome',.08).from('header,.center .kicker',{opacity:0,y:-14,stagger:.12},'welcome')
 .from('h1 span',{opacity:0,y:wide?55:25,stagger:.12,duration:1.1},'welcome+=.1')
 .from('.center p,.solid,.base',{opacity:0,y:16,stagger:.12},'welcome+=.46');
 gsap.to('#readbar',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});
 gsap.to(hero,{yPercent:wide?20:8,ease:'none',scrollTrigger:{trigger:mast,start:'top top',end:'bottom top',scrub:.5}});
 gsap.to('.center',{opacity:0,y:-55,scrollTrigger:{trigger:mast,start:'15% top',end:'73% top',scrub:true}});
 for(const el of document.querySelectorAll('.section h2,.feature article,.films button,.atlas,.feature>img')){
 gsap.from(el,{opacity:0,y:wide?35:18,duration:.85,ease:'power3.out',clearProps:'opacity,transform',scrollTrigger:{trigger:el,start:'top 96%',once:true}})}
 const reveal=()=>gsap.from('.tile',{opacity:0,y:26,duration:.55,stagger:.07,ease:'power2.out',clearProps:'opacity,transform'});
 const first=ScrollTrigger.create({trigger:'#tiles',start:'top 95%',once:true,onEnter:reveal});
 const filter=()=>{first.kill();reveal();ScrollTrigger.refresh()};
 const days=()=>{gsap.from('#itinerary>*',{opacity:0,y:12,duration:.4,stagger:.045});ScrollTrigger.refresh()};
 $('filter').addEventListener('click',filter);$('days').addEventListener('click',days);
 return ()=>{$('filter').removeEventListener('click',filter);$('days').removeEventListener('click',days)}
});
mm.add('(hover:hover) and (prefers-reduced-motion:no-preference)',()=>{
 const hover=e=>{const t=e.target.closest('.tile,.films button');if(!t||t.contains(e.relatedTarget))return;const enter=e.type==='mouseover';gsap.to(t.querySelector('img'),{scale:enter?1.075:1,duration:.8,ease:'power3.out',overwrite:true})};
 document.addEventListener('mouseover',hover);document.addEventListener('mouseout',hover);
 return ()=>{document.removeEventListener('mouseover',hover);document.removeEventListener('mouseout',hover)}
});
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>ScrollTrigger.refresh()));
window.addEventListener('resize',()=>{map.invalidateSize();overview()});

let zoom;
function updateMapText(){
 if(zoom)zoom.remove();
 zoom=L.control.zoom({zoomInTitle:t.zoomIn,zoomOutTitle:t.zoomOut}).addTo(map);
 markers.forEach((marker,n)=>marker.getElement().setAttribute('aria-label',t.marker+' '+t.spots[n]));
}
updateMapText();
for(const button of $('languages').children)button.onclick=()=>{
 if(locale===button.lang)return;
 locale=button.lang;
 try{localStorage.setItem('santaTeresa.lang',locale)}catch{}
 t=translations[locale];data=t.destinations;
 translate();renderChoices();
 $('label').textContent=$('cover').alt=data[slide][0];
 [...$('reel').children].forEach((b,i)=>b.setAttribute('aria-label',t.show+' '+data[i][0]));
 points.forEach(([i],n)=>$('spots').children[n].querySelector('small').textContent=data[i][2]);
 updateMapText();map.invalidateSize();ScrollTrigger.refresh();
};

let installEvent=null,offlineReady=false;
function updatePWA(){
 $('networkStatus').textContent=navigator.onLine?t.online:t.offline;
 const standalone=matchMedia('(display-mode: standalone)').matches || navigator.standalone===true;
 $('cacheStatus').textContent=location.protocol==='file:'?t.fileHelp:offlineReady?t.readyOffline:t.noCache;
 $('installApp').textContent=standalone?t.installed:installEvent?t.installable:t.install;
 $('installApp').disabled=standalone;
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;updatePWA()});
window.addEventListener('appinstalled',()=>{installEvent=null;updatePWA()});
window.addEventListener('online',updatePWA);window.addEventListener('offline',updatePWA);
$('installApp').onclick=async()=>{if(installEvent){const prompt=installEvent;installEvent=null;try{await prompt.prompt();await prompt.userChoice}catch{}updatePWA()}else alert(location.protocol==='file:'?t.fileHelp:t.installHelp)};
bindings.push(updatePWA);updatePWA();
if('serviceWorker' in navigator && location.protocol!=='file:'){
 navigator.serviceWorker.register('./sw.js').then(async()=>{await navigator.serviceWorker.ready;const confirm=async()=>{try{const keys=await caches.keys();const cacheName=keys.find(x=>x==='santa-teresa-v3:'+new URL('./',location.href).pathname);offlineReady=!!cacheName && !!(await (await caches.open(cacheName)).match(new URL('index.html',location.href).href));updatePWA()}catch{offlineReady=false;updatePWA()}};await confirm();navigator.serviceWorker.addEventListener('controllerchange',confirm)}).catch(()=>{offlineReady=false;updatePWA()});
}

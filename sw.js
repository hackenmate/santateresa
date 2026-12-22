const scope=new URL(self.registration.scope), prefix='santa-teresa-', version=prefix+'v3:'+scope.pathname;
const assets=['index.html','manifest.webmanifest','travel.css','motion.css','leaflet.css','gsap.js','ScrollTrigger.js','leaflet.js','language.js','app.js','motion.js','travel.js','pwa.js','locales/es.js','locales/en.js','00.webp','11.webp','20.webp','31.webp','51.webp','63.webp','atlas.webp','icons/icon-192.png','icons/icon-512.png'].map(p=>new URL(p,scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(version);await cache.addAll(assets);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k.endsWith(':'+scope.pathname)&&k!==version).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 if(r.mode==='navigate'){event.respondWith((async()=>{try{const response=await fetch(r);if(response.ok)return response}catch{}return (await caches.open(version)).match(new URL('index.html',scope).href)})());return}
 if(assets.includes(u.href))event.respondWith((async()=>{const cache=await caches.open(version);return await cache.match(r)||await fetch(r)})());
});

const CACHE='blouncer-forge-ke4-productivity-v1';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg','./app-icon.svg','./productivity.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.mode==='navigate'){
  e.respondWith((async()=>{const cached=await caches.match('./index.html');let res=cached||await fetch(req);if(!res.ok)return res;const html=await res.text();const injected=html.includes('productivity.js')?html:html.replace('</body>','<script src="./productivity.js?v=1"><\/script></body>');return new Response(injected,{status:res.status,statusText:res.statusText,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'}})})());
 }else if(new URL(req.url).pathname.endsWith('/productivity.js')){
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req)));
 }else e.respondWith(caches.match(req).then(hit=>hit||fetch(req)));
});
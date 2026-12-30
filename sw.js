const CACHE='voltaai-shell-v15';
const FILES=['./','./index.html','./styles.css?v=6','./manifest.webmanifest','./cliente.webmanifest','./assets/voltaai-mark.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.hostname.includes('supabase.co'))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&u.origin===location.origin)caches.open(CACHE).then(c=>c.put(e.request,r.clone()));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('push',e=>{let p={title:'Volta Aí',body:'Está na hora de voltar!',url:'./'};try{p={...p,...e.data.json()}}catch(_){}e.waitUntil(self.registration.showNotification(p.title,{body:p.body,icon:'./assets/voltaai-mark.svg',badge:'./assets/voltaai-mark.svg',data:{url:p.url}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow(e.notification.data?.url||'./'))});
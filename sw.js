const nameCache='moncf-2030-2-'+self.registration.scope;
const iconFiles=["./apple-touch-icon.png","./icon-192.png","./icon-512.png","./favicon.png","./manifest.webmanifest"];
self.oninstall=e=>e.waitUntil((async()=>{const c=await caches.open(nameCache);await c.add(new Request('./index.html',{cache:'reload'}));await Promise.allSettled(iconFiles.map(file=>c.add(file)));await self.skipWaiting()})());
self.onactivate=e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('moncf-2030-1-'+self.registration.scope)]));
self.onfetch=e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(iconFiles.some(f=>new URL(f,self.registration.scope).href===r.url)){e.respondWith((async()=>{const c=await caches.open(nameCache);return (await c.match(r))||fetch(r)})());return}
 if(r.mode==='navigate'&&[self.registration.scope,self.registration.scope+'index.html'].includes(u.origin+u.pathname)){
 e.respondWith((async()=>{const c=await caches.open(nameCache);try{let res=await fetch(r,{signal:AbortSignal.timeout(3500)});if(res.ok){await c.put('./index.html',res.clone());return res}}catch{}return (await c.match('./index.html'))||Response.error()})())
 }
}

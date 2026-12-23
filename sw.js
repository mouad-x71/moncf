const nameCache='moncf-2030-1-'+self.registration.scope;
self.oninstall=e=>e.waitUntil((async()=>{const c=await caches.open(nameCache);await c.add(new Request('./index.html',{cache:'reload'}));await self.skipWaiting()})());
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'&&[self.registration.scope,self.registration.scope+'index.html'].includes(u.origin+u.pathname)){
 e.respondWith((async()=>{const c=await caches.open(nameCache);try{let res=await fetch(r,{signal:AbortSignal.timeout(3500)});if(res.ok){await c.put('./index.html',res.clone());return res}}catch{}return (await c.match('./index.html'))||Response.error()})())
 }
}

self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.mode!=='navigate'||new URL(r.url).origin!==self.location.origin)return
 event.respondWith(fetch(r).catch(()=>new Response('<meta name="viewport" content="width=device-width,initial-scale=1"><title>PeoplePro</title><body style="font:17px system-ui;color:#102e42;margin:12%"><h1>PeoplePro</h1><p>You are offline. Connect to the internet to access your workspace.</p><a href="/">Try again</a>',{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})))
})

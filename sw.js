// Minimaler Service Worker: macht die App installierbar und liefert die Startseite offline.
// Daten (Supabase) werden nie zwischengespeichert.
const V="hl-v6",SHELL=["./","icon-192.png","icon-512.png","icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{if(res.ok&&(r.mode==="navigate"||/\.(png|webmanifest)$/.test(u.pathname))){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match("./"))))});

// Push-Nachrichten (Web Push)
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){d={title:"Hättä Lilla Villingen",body:e.data?e.data.text():""}}
  e.waitUntil(self.registration.showNotification(d.title||"Hättä Lilla Villingen",{body:d.body||"",icon:"icon-192.png",tag:d.tag||undefined,renotify:!!d.tag,data:{url:d.url||"./"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||"./";
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const c of l){if("focus" in c)return c.focus()}return self.clients.openWindow(u)}))});

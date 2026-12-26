const C="ali-v1",F="https://www.gstatic.com/firebasejs/10.12.2/firebase-";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./",F+"app.js",F+"auth.js",F+"firestore.js"])))});
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!=="GET"||![location.hostname,"www.gstatic.com","cdnjs.cloudflare.com"].includes(u.hostname)||u.pathname.startsWith("/__"))return;
e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r}).catch(()=>caches.match(q,{ignoreSearch:q.mode==="navigate"})))});

// Primero la red, para tener siempre la última versión; sin conexión, la copia guardada.
const C='enhebra-106c83c1ab', A=["./", "web.js", "posturas.js", "figura.js", "biblioteca.js", "textos.js", "emociones.js", "yin.js", "arquetipos.js", "hatha.js", "mas.js", "apoyos.js", "flujos2.js", "nidra2.js", "koshas.js", "meditaciones.js", "app.js", "app.css", "comunidad.json", "manifest.webmanifest", "icon-192.png", "fonts/fonts.css", "fonts/marcellus.woff2", "fonts/nunito-sans.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('enhebra-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||(e.request.mode==='navigate'?caches.open(C).then(c=>c.match('./')):Response.error())))) });

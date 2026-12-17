/* Qazaq Tili Lab: сайт интернетсіз де ашылуы үшін файлдарды сақтап қояды */
const C='qtl-v6',F=['./','index.html','data.js','logo.jpg','manifest.webmanifest','kb.js','books.js','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 /* PDF.js, epub.js оқу құралдарын сақтаймыз: сақталған кітаптар интернетсіз де ашылсын */
 if(u.host==='cdnjs.cloudflare.com'||u.host==='cdn.jsdelivr.net'){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})));return}
 if(u.origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();if(r.ok&&new URL(e.request.url).origin===location.origin)caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))))});

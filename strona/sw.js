// Service worker planera. Wartosc V wpisuje live.cjs (skrot zawartosci plikow), nie edytuj jej recznie.
const V='ed92c9893b';
const CACHE='planer-'+V;
// "/" to strona planera: na hostingu /index.html nie istnieje (rewrite z "/")
const STATIC=['/miejscowosci.js','/logo-biale.png','/logo-bk.svg','/logo-kfc.svg','/logo-mcd.svg','/b35-baner.png','/planer-ikona.png','/planer-ikona-192.png','/planer-ikona-512.png','/planer-ikona-maskable-512.png','/planer-ikona-apple-180.png','/manifest.webmanifest'];

self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE)
 .then(c=>c.addAll(['/',...STATIC].map(u=>new Request(u,{cache:'reload'}))))
 .then(()=>self.skipWaiting())));

self.addEventListener('activate',e=>e.waitUntil(caches.keys()
 .then(k=>Promise.all(k.filter(n=>n.startsWith('planer-')&&n!==CACHE).map(n=>caches.delete(n))))
 .then(()=>self.clients.claim())));

self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 // obce serwery (trasy, adresy, czcionki), /_vercel/ i wszystko spoza listy: zwykla siec, bez SW
 if(r.method!=='GET'||u.origin!==location.origin)return;
 if(r.mode==='navigate'){
  if(u.pathname!=='/'&&u.pathname!=='/index.html')return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put('/',copy)))}return res})
   .catch(()=>caches.match('/',{cacheName:CACHE}).then(m=>m||Response.error())));
  return}
 if(STATIC.includes(u.pathname))e.respondWith(caches.match(u.pathname,{cacheName:CACHE}).then(m=>m||fetch(r)));
});

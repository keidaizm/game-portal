const CACHE='gh-portal-v7';
const FILES=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-512-maskable.png", "icons/apple-touch-icon.png", "games/pipe.html", "games/beyblade.html", "games/asteroid.html", "games/connect4.html", "games/bingo.html", "games/blokus.html", "games/bowling.html", "games/craft.html", "games/crepe.html", "games/obby.html", "games/pinball.html", "games/pool.html", "games/runner.html", "games/squishy.html", "games/suika.html", "games/tetris.html"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gh-portal')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll().then(cs=>cs.forEach(c=>c.postMessage('cached')))));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>{
    const net=fetch(e.request).then(res=>{if(res&&res.ok)c.put(e.request,res.clone());return res;}).catch(()=>r||c.match('index.html'));
    return r||net;
  })));
});

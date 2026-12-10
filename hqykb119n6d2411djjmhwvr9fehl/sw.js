const C='hm-v4-4370277d';const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','data.enc','households.enc'];
const ARC=new URL('2026/',self.registration.scope).pathname;   // 지난 회계연도 보관본: 서비스 워커가 손대지 않음 (그냥 인터넷에서)
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim();});
// 화면(HTML)은 인터넷이 되면 새 버전, 안 되면 저장본 · 나머지는 저장본 먼저
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return; if(new URL(e.request.url).pathname.startsWith(ARC))return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put('./',cp));return r;}).catch(()=>caches.match('./')));return;}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});

// Mở app từ bộ nhớ máy (chạy được khi mất mạng). Bản mới chỉ vào khi bấm nút Cập nhật.
self.addEventListener('install',e=>e.waitUntil(caches.open('vimauban').then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(e.request.method!=='GET'||u.search&&!font||!font&&u.origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open('vimauban').then(async c=>await c.match(key)||fetch(e.request).then(r=>{if(r.ok||font)c.put(key,r.clone());return r})));
});

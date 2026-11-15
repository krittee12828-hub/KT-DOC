/* Service worker แบบง่าย: ขอจากเครือข่ายก่อน ถ้าออฟไลน์ค่อยใช้ฉบับที่เก็บไว้ (ทำให้เปิดใช้งานได้แม้ไม่มีอินเทอร์เน็ต)
   ข้อมูลของผู้ใช้เก็บใน IndexedDB ของเบราว์เซอร์ ไม่ผ่านไฟล์นี้ */
const CACHE = 'docsys-admin-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './index.html'])).catch(() => { })); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { }); return res; })
    .catch(() => caches.match(req).then(m => m || caches.match('./index.html'))));
});

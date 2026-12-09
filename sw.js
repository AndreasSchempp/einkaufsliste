// Hält die App ohne Empfang startfähig. Bei jeder neuen Version die Nummer erhöhen.
const CACHE = 'einkaufsliste-v23';
const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
const LOCAL = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png'];
const REMOTE = [SDK + 'firebase-app-compat.js', SDK + 'firebase-firestore-compat.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c =>
  c.addAll(LOCAL).then(() => Promise.all(REMOTE.map(u => c.add(u).catch(() => {}))))
).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = e.request.url;
  if (e.request.method !== 'GET' || !(url.startsWith(self.registration.scope) || url.startsWith(SDK))) return;
  // Erst Netz (damit Updates ankommen), nach 3 Sekunden ohne Antwort der gespeicherte Stand
  const fresh = e.request.mode === 'navigate' || /index\.html|\/$/.test(new URL(url).pathname);
  const net = fetch(e.request, fresh ? { cache: 'no-cache' } : undefined).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  });
  const cached = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(new Promise(resolve => {
    let done = false;
    const finish = r => { if (!done && r) { done = true; resolve(r); } };
    const t = setTimeout(() => cached().then(finish), 3000);
    net.then(r => { clearTimeout(t); finish(r); })
       .catch(() => { clearTimeout(t); cached().then(r => r ? finish(r) : net.then(finish, () => finish(Response.error()))); });
    // Kein Cache-Treffer nach Timeout: auf das Netz weiter warten
    net.then(finish, () => {});
  }));
});

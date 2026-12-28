// OCR Skener - rad bez interneta: posle prve posete sve je u kešu na računaru
const KES = 'ocr-skener-1.3.0-49dde2fe11';
const FAJLOVI = ["./", "app.js", "ikone/ikona192.png", "ikone/ikona512.png", "ikone/ikona512m.png", "index.html", "manifest.webmanifest", "pdf.worker.min.js", "podaci/eng.traineddata.gz", "podaci/font-b.ttf", "podaci/font.ttf", "podaci/serif-b.ttf", "podaci/serif.ttf", "podaci/srp.traineddata.gz", "podaci/srp_latn.traineddata.gz", "podaci/tesseract-core.wasm", "tesseract-worker.js"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(KES).then((c) => c.addAll(FAJLOVI)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== KES).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});

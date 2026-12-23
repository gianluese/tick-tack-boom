// Offline-Speicher: Nach dem ersten Öffnen läuft das Spiel auch ohne Internet.
// Bei einer neuen Spiel-Version die Zahl hinter "v" erhöhen.
const CACHE = 'tick-tack-boom-v3';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'Experten-Buch.pdf',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png',
  'theme.css', 'fonts/orbitron-latin-700-normal.woff2', 'fonts/orbitron-latin-900-normal.woff2',
  'fonts/chakra-petch-latin-500-normal.woff2', 'fonts/chakra-petch-latin-700-normal.woff2',
  'fonts/baloo-2-latin-500-normal.woff2', 'fonts/baloo-2-latin-700-normal.woff2',
  'fonts/baloo-2-latin-800-normal.woff2', 'fonts/share-tech-mono-latin-400-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});

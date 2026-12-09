// Making Tomorrow · service worker
// Per pubblicare una nuova versione del catalogo basta sostituire index.html:
// con la rete disponibile l'app scarica sempre la pagina aggiornata,
// senza rete usa l'ultima copia salvata sul telefono.
// Se cambi le icone o il manifest, aumenta il numero di VERSION.
const VERSION = 'mt-v10';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './favicon-32.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Pagina: prima la rete (così arrivano gli aggiornamenti), poi la copia salvata.
  const path = new URL(req.url).pathname;
  // Solo la pagina del catalogo: le altre pagine (per esempio i quiz nei materiali) non devono sovrascriverla.
  const scopePath = new URL(self.registration.scope).pathname;
  const isPage = req.mode === 'navigate' && (path === scopePath || path === scopePath + 'index.html');
  if (isPage) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(res => {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Dispense e materiali: prima la rete (versione aggiornata), poi la copia salvata.
  if (path.includes('/materiali/')) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Icone e manifest: prima la copia salvata, poi la rete.
  event.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(req, copy));
      return res;
    }))
  );
});

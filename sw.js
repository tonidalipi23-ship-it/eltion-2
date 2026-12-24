/* Service worker d'Eltion 2. Généré à la compilation : ne pas modifier dist/sw.js. */
const V = 'eltion2-8e3f9892f6f6', FILES = ["assets/index-C4NVBcv3.js","assets/agenda-iBBcd3NN.js","assets/capture-CqibTnH4.js","assets/control-B9EUPfM-.js","assets/editor-BvnlnDlT.js","assets/explore-CM30pPWr.js","assets/library-BMmwq6ZN.js","assets/life-BeP1gR2U.js","assets/pdf-rO2GdHpu.js","assets/pdf.worker.min-DBTF_3BA.js","assets/plan-CnMuwOkD.js","assets/scene-VYpm57PT.js","assets/system-D8_HU5bd.js","assets/index-BhKoxL9M.css","assets/mini-_6WuRcYF.webp","assets/mona-sans-latin-ext-wdth-normal-CQ1tG6In.woff2","assets/mona-sans-latin-wdth-normal-BMVx8nn_.woff2","assets/mona-sans-vietnamese-wdth-normal-Rd0aZl9c.woff2","assets/pdf.worker.min-yatZIOMy.js","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request('./' + f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('eltion2-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'activer') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Pages : version en cache, toujours cohérente avec ses scripts. Les mises à jour passent par l'installation d'une nouvelle version.
  e.respondWith(caches.open(V).then(async c => (e.request.mode === 'navigate' ? await c.match('./index.html') : await c.match(e.request, { ignoreSearch: true })) || fetch(e.request)));
});
self.addEventListener('push', e => { let d = {}; try { d = e.data.json(); } catch {} e.waitUntil(self.registration.showNotification(d.title || 'Eltion 2', { body: d.body || '', tag: d.tag, icon: './icon-192.png', data: { route: d.route || '' } })); });
self.addEventListener('notificationclick', e => { e.notification.close(); const r = e.notification.data?.route || ''; e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { const c = cs[0]; if (c) { c.postMessage({ route: r }); return c.focus(); } return self.clients.openWindow('./#' + r.replace(':', '-')); })); });

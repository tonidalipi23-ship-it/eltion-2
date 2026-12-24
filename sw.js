/* Service worker d'Eltion 2. Généré à la compilation : ne pas modifier dist/sw.js. */
const V = 'eltion2-d8a995ec8632', FILES = ["assets/index-Cj8j5d6N.js","assets/agenda-DgSG7lJO.js","assets/capture-yf9j53ea.js","assets/control-BZ3U5V7l.js","assets/editor-CdxzSkAc.js","assets/explore-4i36zbjc.js","assets/library-B5iLv7Mf.js","assets/life-Bk_Gcr-5.js","assets/pdf-rO2GdHpu.js","assets/pdf.worker.min-DBTF_3BA.js","assets/plan-DFvlUnKY.js","assets/scene-DbrRq-Is.js","assets/system-Cn4z2I0C.js","assets/index-Bi2OU5Tt.css","assets/mona-sans-latin-ext-wdth-normal-CQ1tG6In.woff2","assets/mona-sans-latin-wdth-normal-BMVx8nn_.woff2","assets/mona-sans-vietnamese-wdth-normal-Rd0aZl9c.woff2","assets/pdf.worker.min-yatZIOMy.js","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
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

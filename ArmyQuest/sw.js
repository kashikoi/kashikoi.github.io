// Army Quest moved to Wafflecade. Browsers that installed the old offline copy fetch this file on their next
// update check; it deletes Army Quest's caches (only those — the origin's caches are shared with other apps),
// unregisters itself and reloads open tabs, which then land on ArmyQuest/index.html and redirect.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('armyquest-')).map((k) => caches.delete(k)));
    await self.clients.claim();
    const clients = await self.clients.matchAll({ type: 'window' });
    await self.registration.unregister();
    clients.forEach((c) => c.navigate(c.url));
  })());
});

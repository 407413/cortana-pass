/* Cortana Pass — service worker : rend l'appli disponible hors ligne.
 * - Ne met en cache que les fichiers statiques de CE dossier (jamais de données du coffre :
 *   le coffre est dans IndexedDB, pas ici).
 * - Aucun appel hors de l'origine : toute requête d'une autre origine est ignorée (non interceptée).
 * - Stratégie : cache d'abord, rafraîchi en arrière-plan (stale-while-revalidate).
 * - Pour forcer une mise à jour de tous les fichiers : changer CACHE ci-dessous. */
'use strict';
const CACHE = 'cortana-pass-v3';
const ASSETS = ['./', './cortana-pass.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('cortana-pass-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    const refresh = fetch(req).then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    if (hit) { event.waitUntil(refresh); return hit; }
    const res = await refresh;
    if (res) return res;
    if (req.mode === 'navigate') { const page = await cache.match('./cortana-pass.html'); if (page) return page; }
    return new Response('Hors ligne', { status: 503, statusText: 'Hors ligne' });
  })());
});

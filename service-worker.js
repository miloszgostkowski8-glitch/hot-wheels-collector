
const CACHE_NAME = "hw-collector-v2";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",

  "./data/models.json",
  "./data/collections.json",
  "./data/releases.json",
  "./data/sources.json",

  "./js/app.js",
  "./js/storage.js",
  "./js/library.js",
  "./js/favorites.js",
  "./js/wishlist.js",
  "./js/collections.js",
  "./js/garage.js",
  "./js/duplicates.js",
  "./js/statistics.js",
  "./js/filters.js",
  "./js/search.js",
  "./js/api.js",
  "./js/valuation.js",
  "./js/releases.js",
  "./js/comparison.js",
  "./js/achievements.js",
  "./js/auth.js",
  "./js/barcode.js",
  "./js/export.js",
  "./js/images.js",
  "./js/notifications.js",
  "./js/profile.js",
  "./js/scanner.js",
  "./js/settings.js",
  "./js/sync.js",
  "./js/navigation.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(FILES_TO_CACHE)
    )
  );

  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok && new URL(event.request.url).origin === self.location.origin) {
          const copy = response.clone();

          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, copy);
          });
        }

        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
        

/* Service worker for 魔女の薬草工房 (PWA export, cache v7).
   Scope is relative ("."), so it works under a GitHub Pages project
   URL like https://<user>.github.io/<repo>/ as well as at a domain root.
   Google Fonts is deliberately NOT cached: first load needs network,
   offline it falls back to the system font stack already in index.html. */
var CACHE = "witch-atelier-pwa-v7";
var ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512-maskable.png",
  "./bg_wood.webp",
  "./bg_top.webp",
  "./corner_ivy_vine.png",
  "./mascot_cat.png",
  "./merge.mp3",
  "./harvest.mp3",
  "./bgm.mp3",
  "./stage01.png",
  "./stage02.png",
  "./stage03.png",
  "./stage04.png",
  "./stage05.png",
  "./stage06.png",
  "./stage07.png",
  "./stage08.png",
  "./stage09.png",
  "./stage10.png",
  "./mush01.png",
  "./mush02.png",
  "./mush03.png",
  "./mush04.png",
  "./mush05.png",
  "./nmush01.png",
  "./nmush02.png",
  "./nmush03.png",
  "./nmush04.png",
  "./nmush05.png",
  "./gpot01.png",
  "./gpot02.png",
  "./gpot03.png",
  "./gpot04.png",
  "./seed_black.png",
  "./flask_green.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(ASSETS); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (hit) {
      return hit || fetch(event.request);
    })
  );
});

const cacheName = "bam-cho-vui-install1";
const assets = [
  "./", "./index.html", "./style.css?v=install1", "./app.js?v=install1", "./scenes.js?v=100tap4", "./export.js?v=100tap4",
  "./season.js?v=100tap4", "./season-art.js?v=100tap4", "./release.js?v=100tap4",
  "./season-two.js?v=100tap4",
  "./english.js?v=100tap4", "./locale.js?v=install1", "./locale.js?v=100tap6", "./install-reader.js?v=install1",
  "./web-account.js?v=accounts3", "./firebase-config.js?v=accounts2", "./reader-retention.js?v=retention1",
  "./app.webmanifest", "./assets/icon.svg", "./assets/icon-192.png", "./assets/icon-512.png",
  "./assets/actor-1.png", "./assets/actor-2.png",
  ...Array.from({ length: 7 }, (_, index) => "./assets/scene-" + (index + 1) + ".jpg")
];

self.addEventListener("install", (event) => {
  const requests = assets.map((path) => new Request(path, { cache: "reload" }));
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(requests)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((names) => Promise.all(names.filter((name) => name.startsWith("bam-cho-vui-") && name !== cacheName).map((name) => caches.delete(name))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(cacheName).then(async (cache) => {
    if (event.request.mode === "navigate") {
      try { return await fetch(event.request); }
      catch { return cache.match("./index.html"); }
    }
    return (await cache.match(event.request)) ?? fetch(event.request);
  }));
});

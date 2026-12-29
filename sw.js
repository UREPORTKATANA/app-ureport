const CACHE = "ureport-v1";
const FICHIERS = ["./", "index.html", "manifest.json", "icon.svg"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FICHIERS);
  }));
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (reponse) {
      if (reponse.ok) {
        const copie = reponse.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copie); });
      }
      return reponse;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true });
    })
  );
});

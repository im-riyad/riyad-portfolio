
const CACHE_NAME = "riyad-portfolio-v3";

const APP_SCOPE = self.registration.scope;

const HOME_URL = new URL("./", APP_SCOPE).href;
const OFFLINE_URL = new URL("offline.html", APP_SCOPE).href;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      await Promise.allSettled([
        cache.add(HOME_URL),
        cache.add(OFFLINE_URL),
      ]);

      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(
            (key) =>
              key.startsWith("riyad-portfolio-") &&
              key !== CACHE_NAME
          )
          .map((key) => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(APP_SCOPE)) return;

  const isHashedAsset = url.pathname.includes("/_next/static/");

  if (isHashedAsset) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(request);

        if (cached) return cached;

        try {
          const response = await fetch(request);

          if (response.ok) {
            await cache.put(request, response.clone());
          }

          return response;
        } catch {
          return Response.error();
        }
      })()
    );

    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      try {
        const response = await fetch(request);

        if (response.ok) {
          await cache.put(request, response.clone());
        }

        return response;
      } catch {
        const cached = await cache.match(request);

        if (cached) return cached;

        if (request.mode === "navigate") {
          return (
            (await cache.match(HOME_URL)) ||
            (await cache.match(OFFLINE_URL))
          );
        }

        return Response.error();
      }
    })()
  );
});

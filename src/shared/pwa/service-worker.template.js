const PRECACHE_URLS = __PRECACHE_MANIFEST__;
const CACHE_VERSION = "__CACHE_VERSION__";
const CACHE_PREFIX = "teratur-pwa";
const CORE_CACHE = `${CACHE_PREFIX}-core-${CACHE_VERSION}`;
const RUNTIME_CACHE = `${CACHE_PREFIX}-runtime-${CACHE_VERSION}`;
const INDEX_URL = "/index.html";
const OFFLINE_URL = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then((cache) =>
      cache.addAll(
        PRECACHE_URLS.map(
          (url) => new Request(url, { cache: "reload" }),
        ),
      ),
    ),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith(CACHE_PREFIX) &&
                key !== CORE_CACHE &&
                key !== RUNTIME_CACHE,
            )
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

const isCacheable = (response) =>
  Boolean(
    response &&
      response.ok &&
      response.status === 200 &&
      response.type === "basic",
  );

async function cacheFirst(request, event) {
  const cached = await caches.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (isCacheable(response)) {
    const copy = response.clone();
    event.waitUntil(
      caches
        .open(RUNTIME_CACHE)
        .then((cache) => cache.put(request, copy)),
    );
  }
  return response;
}

async function navigationHandler(request) {
  try {
    const response = await fetch(request);
    if (response && (response.ok || response.status < 500)) {
      return response;
    }
  } catch {
    // Fall through to the offline app shell.
  }

  const cachedIndex = await caches.match(INDEX_URL);
  if (cachedIndex) return cachedIndex;

  const offline = await caches.match(OFFLINE_URL);
  if (offline) return offline;

  return new Response("Offline", {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;
  if (request.headers.has("range")) return;
  if (/\.(mp4|webm|ogg|mp3|wav)$/i.test(url.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith(navigationHandler(request));
    return;
  }

  if (
    url.pathname.startsWith("/assets/") ||
    url.pathname.startsWith("/fonts/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/manifest.webmanifest"
  ) {
    event.respondWith(cacheFirst(request, event));
  }
});

/* This worker caches only the app shell. The Shop tab validates and saves its own last good data. */
const scope = self.registration.scope
const prefix = `kitchen-for-two-shell:${scope}:`
const cacheName = `${prefix}1d5e44907f50`
const shell = new Set(["index.html", "assets/index-BEnasyFn.css", "assets/index-el3iY2oa.js", "assets/montserrat-latin-wght-normal-l_AIctKy.woff2"].map(path => new URL(path, scope).href))
const index = new URL("index.html", scope).href

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    await cache.addAll([...shell].map(url => new Request(url, { cache: "reload" })))
    await self.skipWaiting()
  })())
})

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    await self.clients.claim()
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name)
    }
  })())
})

self.addEventListener("fetch", event => {
  const { request } = event
  if (request.method !== "GET") return
  const url = new URL(request.url)
  url.hash = ""
  const navigation = request.mode === "navigate" && (url.href === scope || url.href === index)
  if (!navigation && !shell.has(url.href)) return
  event.respondWith((async () => {
    try {
      const cache = await caches.open(cacheName)
      const response = await cache.match(navigation ? index : url.href)
      if (response) return response
    } catch {
      // The normal server response works when Cache Storage is blocked.
    }
    return fetch(request)
  })())
})

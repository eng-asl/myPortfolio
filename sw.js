// Keeps the tools working with no internet. It only looks after pages under /tools/ (see ui/ToolOffline.tsx).
// Pages: the newest from the network, or the kept copy when there is none. Files with a fixed name: the kept copy first.
const PAGES = "asl-tools-pages-1", FILES = "asl-tools-files-1", MAX = 400;
const FIXED = /^\/_next\/static\//, KEEP = /^\/(_next\/static|media\/(scenes|logos|tools|portfolio\/tools)|tool-apps|models|vendor|brand|icon\.svg)/, NOT = /\.(mp4|webm|txt)$/;
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("asl-tools-") && k !== PAGES && k !== FILES).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
const keep = async (name, req, res) => {
  if (!res.ok || res.status !== 200 || res.type !== "basic") return res;
  const c = await caches.open(name); await c.put(req, res.clone());
  const ks = await c.keys(); if (ks.length > MAX) await Promise.all(ks.slice(0, ks.length - MAX).map((k) => c.delete(k)));
  return res;
};
const mine = (u) => u.origin === self.location.origin && KEEP.test(u.pathname) && !NOT.test(u.pathname);
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin || e.request.headers.has("range")) return;
  if (e.request.mode === "navigate") {
    const key = u.origin + u.pathname;
    e.respondWith(fetch(e.request).then((r) => { e.waitUntil(keep(PAGES, key, r.clone())); return r; }).catch(async () => (await caches.match(key)) ?? new Response("<!doctype html><meta name=viewport content='width=device-width'><body style='font:18px system-ui;padding:32px'><h1 style='font-size:24px'>No internet</h1><p>Open this tool once while you are online. After that it works here too.</p>", { status: 503, headers: { "content-type": "text/html; charset=utf-8" } })));
    return;
  }
  if (!mine(u)) return;
  e.respondWith(caches.match(e.request).then((hit) => {
    if (hit && FIXED.test(u.pathname)) return hit;
    const net = fetch(e.request).then((r) => { e.waitUntil(keep(FILES, e.request, r.clone())); return r; });
    if (!hit) return net; e.waitUntil(net.catch(() => {})); return hit;
  }));
});
// The first visit loads before this file starts, so the page sends the list of what it used
self.addEventListener("message", (e) => {
  const d = e.data; if (!d || d.type !== "keep") return;
  e.waitUntil(Promise.all([caches.open(PAGES).then(async (c) => { if (d.fresh || !(await c.match(d.page))) await fetch(d.page).then((r) => keep(PAGES, d.page, r)).catch(() => {}); }),
    ...d.files.filter((f) => mine(new URL(f))).map(async (f) => { if (!(await caches.match(f))) await fetch(f).then((r) => keep(FILES, f, r)).catch(() => {}); })]));
});

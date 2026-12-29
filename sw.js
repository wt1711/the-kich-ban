/* Service worker: mở được khi mất mạng.
   - Trang, manifest, dữ liệu (Sheet và CSV dự phòng): lấy mạng trước, mất mạng thì dùng bản đã lưu.
   - Ảnh, icon, font: dùng bản đã lưu trước (ít đổi).
   Đổi V khi muốn xoá sạch bản lưu cũ. */
const V = "kb-v10";
const SHELL = ["./", "index.html", "manifest.webmanifest", "data/kich-ban.csv", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  const stable = /\/(img|icons|splash)\//.test(u.pathname) || /(fonts\.(googleapis|gstatic)\.com|shopee\.vn|susercontent\.com)$/.test(u.hostname);
  e.respondWith(stable ? cacheFirst(r) : networkFirst(r));
});
const keyOf = r => (r.mode === "navigate" ? new URL("index.html", self.registration.scope).href : r.url);
async function networkFirst(r) {
  const c = await caches.open(V);
  try {
    // no-cache: luôn hỏi lại máy chủ (GitHub Pages cho giữ bản cũ 10 phút)
    const fresh = r.mode === "navigate" ? new Request(r.url, { cache: "no-cache", credentials: "same-origin" }) : new Request(r, { cache: "no-cache" });
    const res = await fetch(fresh);
    if (res.ok) c.put(keyOf(r), res.clone());
    return res;
  } catch {
    return (await c.match(keyOf(r))) || Response.error();
  }
}
async function cacheFirst(r) {
  const c = await caches.open(V);
  const hit = await c.match(r.url);
  if (hit) return hit;
  const res = await fetch(r);
  if (res.ok || res.type === "opaque") c.put(r.url, res.clone());
  return res;
}

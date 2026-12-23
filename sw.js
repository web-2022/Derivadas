/* Modo sin conexión. Los archivos de la app se piden primero a la red (así llegan
   las mejoras) y, si no hay, salen de la copia guardada. Si cambias algo en
   vendor/ o icons/, sube el número de VERSION. */
const PREFIJO = 'tangente-derivadas-', VERSION = PREFIJO + '13';
const APP = ['./', 'index.html', 'app.js', 'contenido.js', 'lecciones.js', 'ejemplos.js', 'pistas.js', 'figuras.js', 'formulas.js', 'graficos.js', 'practica1.js', 'repaso.js', 'clase.js', 'lecturas.js', 'voz.js', 'pwa.js', 'manifest.webmanifest'];
const FIJOS = [
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/apple-180.png",
  "vendor/katex.min.css",
  "vendor/katex.min.js",
  "vendor/fonts/KaTeX_AMS-Regular.woff2",
  "vendor/fonts/KaTeX_Caligraphic-Bold.woff2",
  "vendor/fonts/KaTeX_Caligraphic-Regular.woff2",
  "vendor/fonts/KaTeX_Fraktur-Bold.woff2",
  "vendor/fonts/KaTeX_Fraktur-Regular.woff2",
  "vendor/fonts/KaTeX_Main-Bold.woff2",
  "vendor/fonts/KaTeX_Main-BoldItalic.woff2",
  "vendor/fonts/KaTeX_Main-Italic.woff2",
  "vendor/fonts/KaTeX_Main-Regular.woff2",
  "vendor/fonts/KaTeX_Math-BoldItalic.woff2",
  "vendor/fonts/KaTeX_Math-Italic.woff2",
  "vendor/fonts/KaTeX_SansSerif-Bold.woff2",
  "vendor/fonts/KaTeX_SansSerif-Italic.woff2",
  "vendor/fonts/KaTeX_SansSerif-Regular.woff2",
  "vendor/fonts/KaTeX_Script-Regular.woff2",
  "vendor/fonts/KaTeX_Size1-Regular.woff2",
  "vendor/fonts/KaTeX_Size2-Regular.woff2",
  "vendor/fonts/KaTeX_Size3-Regular.woff2",
  "vendor/fonts/KaTeX_Size4-Regular.woff2",
  "vendor/fonts/KaTeX_Typewriter-Regular.woff2",
  "vendor/fonts/figtree-latin-wght-normal.woff2"
];

self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll([...APP, ...FIJOS].map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())
));

/* Borra solo copias viejas de esta app: otras apps comparten el mismo dominio. */
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(l => Promise.all(l.filter(k => k.startsWith(PREFIJO) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION), copia = await c.match(r, { ignoreSearch: true });
    if (copia && /\/(vendor|icons)\//.test(u.pathname)) return copia;
    const red = fetch(r.url, { cache: 'no-cache' }).then(async x => {
      if (x.ok) { await c.put(u.origin + u.pathname, x.clone()); return x; }
      return copia || x;
    });
    if (!copia) return red.catch(async () => (r.mode === 'navigate' && await c.match('./')) || Response.error());
    red.catch(() => {});
    return Promise.race([red.catch(() => copia), new Promise(ok => setTimeout(ok, 3000, copia))]);
  })());
});

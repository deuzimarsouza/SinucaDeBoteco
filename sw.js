/* Service worker do Sinuca 3D: permite instalar e jogar sem internet. */
const CACHE = 'sinuca3d-v4'; // troque o número se quiser descartar tudo que foi guardado
const MUSICAS = 'sinuca3d-musicas'; // as músicas ficam à parte: são maiores e só entram quando tocam pela primeira vez
const LOCAIS = ['./', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png', 'icone-maskable-512.png', 'apple-touch-icon.png'];
const LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
];
const FONTE = 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@500&family=Hanken+Grotesk:wght@500;600;700&family=Shrikhand&display=swap';

const guarda = async (c, url, op) => {
  const r = await fetch(url, op);
  if (r.ok) await c.put(url, r.clone());
  return r;
};
async function guardaFontes(c) {
  const css = await (await guarda(c, FONTE)).text();
  const urls = [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(m => m[1]);
  await Promise.allSettled(urls.map(u => guarda(c, u)));
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(LOCAIS.map(u => new Request(u, { cache: 'reload' })));
    await Promise.allSettled([...LIBS.map(u => guarda(c, u)), guardaFontes(c)]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('sinuca3d-') && k !== CACHE && k !== MUSICAS) await caches.delete(k);
    await self.clients.claim();
  })());
});

// A página vem da internet quando dá, para pegar atualizações; sem internet, vem do aparelho.
async function pagina(req) {
  const c = await caches.open(CACHE), salva = await c.match('./');
  const rede = fetch(req).then(r => { if (r.ok) c.put('./', r.clone()); return r; });
  if (!salva) return rede;
  const limite = new Promise(r => setTimeout(() => r(salva), 4000));
  return Promise.race([rede.catch(() => salva), limite]);
}
async function primeiroGuardado(req) {
  const c = await caches.open(CACHE), r = await c.match(req.url);
  return r || guarda(c, req.url).catch(() => fetch(req));
}
async function guardadoERenova(req, e) {
  const c = await caches.open(CACHE), r = await c.match(req), nova = guarda(c, req.url);
  if (r) { e.waitUntil(nova.catch(() => {})); return r; }
  return nova;
}

// Música: na primeira vez vem da internet e fica no aparelho. O número depois do "?" muda quando a música muda, e a antiga sai.
async function musica(req, e) {
  const c = await caches.open(MUSICAS), r = await c.match(req.url);
  if (r) return r;
  const n = await fetch(req);
  if (n.status === 200) {
    const copia = n.clone(), nome = new URL(req.url).pathname;
    e.waitUntil((async () => {
      for (const k of await c.keys()) if (new URL(k.url).pathname === nome) await c.delete(k);
      await c.put(req.url, copia);
    })().catch(() => {}));
  }
  return n;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url), base = new URL('./', self.location);
  if (u.origin === base.origin && u.pathname.startsWith(base.pathname)) {
    e.respondWith(req.mode === 'navigate' ? pagina(req) : u.pathname.endsWith('.mp3') ? musica(req, e) : guardadoERenova(req, e));
  } else if (LIBS.includes(req.url) || req.url === FONTE || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(primeiroGuardado(req));
  }
});

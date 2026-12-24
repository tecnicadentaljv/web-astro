import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read = (path) => readFileSync('dist/' + path, 'utf8');
const origin = 'https://www.tecnicadentaljv.com';
const routes = [
  '/',
  '/que-hacemos',
  '/quienes-somos',
  '/como-enviar-un-caso',
  '/tecnologia',
  '/contacto',
  '/privacidad',
  '/aviso-legal',
  '/cookies',
];
const sitemap = Array.from(read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1]);
assert.deepEqual(sitemap.sort(), routes.map((r) => origin + r).sort());
assert.ok(read('robots.txt').includes(origin + '/sitemap.xml'));
const pages = new Map(
  [...routes, '/blog'].map((r) => [r, read(r === '/' ? 'index.html' : r.slice(1) + '/index.html')]),
);
const titles = new Set();
for (const [r, html] of pages) {
  assert.ok(!html.includes('src="https://www.google.com/maps'), 'Mapa sin consentimiento en ' + r);
  assert.ok(!html.includes('/_vercel/insights/'), 'Analítica en ' + r);
  assert.equal(html.match(/<h1\b/g)?.length, 1, r);
  assert.ok(html.includes('rel="canonical" href="' + origin + r + '"'), r);
  assert.ok(html.includes('property="og:url" content="' + origin + r + '"'), r);
  assert.ok(html.includes('name="description" content="'), r);
  assert.equal(html.includes('noindex'), r === '/blog');
  assert.doesNotMatch(html, /(?<!%)\b(?:20|30)\s*%|#be441a|#e8834f/i);
  const title = html.match(/<title>(.+?)<\/title>/)[1];
  assert.ok(!titles.has(title), r);
  titles.add(title);
  const graph = JSON.parse(
    html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1],
  )['@graph'];
  assert.equal(
    graph.some((n) => n['@type'] === 'FAQPage'),
    r === '/',
  );
  assert.equal(
    graph.some((n) => n['@type'] === 'BreadcrumbList'),
    r !== '/',
  );
  assert.ok(
    html.includes('href="tel:+34963845522"') &&
      html.includes('href="https://wa.me/34699979387?text='),
    r,
  );
  for (const [, href] of html.matchAll(/<a\b[^>]*href="([/#][^"]*)"/g)) {
    const { pathname, hash } = new URL(href, origin + r);
    assert.ok(pages.has(pathname), r + ' → ' + href);
    if (hash) assert.ok(pages.get(pathname).includes('id="' + hash.slice(1) + '"'), href);
  }
  for (const [, src] of html.matchAll(/<img\b[^>]*src="([^"]+)"/g))
    assert.ok(existsSync('dist' + src), src);
}
const guia = pages.get('/como-enviar-un-caso');
for (const [id, palabra] of [
  ['digital', 'escaneado'],
  ['fisico', 'modelo físico'],
]) {
  const seccion = guia.split('id="' + id + '"')[1].split('</section>')[0];
  const url = new URL(seccion.match(/href="(https:\/\/wa.me\/[^"]+)"/)[1]);
  assert.equal(url.pathname, '/34699979387');
  const mensaje = url.searchParams.get('text');
  for (const dato of [palabra, 'presupuesto', 'plazo']) assert.ok(mensaje.includes(dato), dato);
}
assert.match(read('404.html'), /noindex/);
assert.doesNotMatch(read('404.html'), /rel="canonical"/);
console.log(
  'HTML, enlaces, contactos, imágenes, SEO y sitemap correctos en ' + pages.size + ' rutas y 404.',
);

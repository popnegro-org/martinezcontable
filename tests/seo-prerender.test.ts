import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { generateRouteHtml, renderRouteHtml, routeMetadata } from '../scripts/generate-route-html.mjs';

const template = `<!doctype html><html lang="es-AR"><head>
<title>Home | Martínez Contable</title>
<meta name="description" content="Home description" />
<link rel="canonical" href="https://placeholder.test/" />
<meta property="og:url" content="https://placeholder.test/" />
<meta property="og:title" content="Home" />
<meta property="og:description" content="Home description" />
<meta name="twitter:title" content="Home" />
<meta name="twitter:description" content="Home description" />
<script id="site-structured-data" type="application/ld+json">{}</script>
</head><body><div id="root"></div></body></html>`;

test('genera metadata, canonical y JSON-LD únicos para cada ruta pública', () => {
  assert.equal(routeMetadata.length, 6);
  for (const metadata of routeMetadata) {
    const html = renderRouteHtml(template, metadata);
    const expectedUrl = metadata.route
      ? 'https://www.martinezcontable.com.ar/' + metadata.route
      : 'https://www.martinezcontable.com.ar/';
    assert.ok(html.includes('<title>' + metadata.title + '</title>'));
    assert.ok(html.includes('name="description" content="' + metadata.description + '"'));
    assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
    assert.ok(html.includes('rel="canonical" href="' + expectedUrl + '"'));
    assert.ok(html.includes('property="og:url" content="' + expectedUrl + '"'));
    assert.ok(html.includes('property="og:title" content="' + metadata.title + '"'));
    assert.ok(html.includes('name="twitter:title" content="' + metadata.title + '"'));
    const jsonLd = html.match(/<script id="site-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(jsonLd);
    const graph: { '@context': string; '@graph': Array<{ '@type'?: string; url?: string; name?: string }> } = JSON.parse(jsonLd[1]);
    assert.equal(graph['@context'], 'https://schema.org');
    assert.ok(graph['@graph'].some((item) => item['@type'] === 'AccountingService'));
    const page = graph['@graph'].find((item) => item['@type'] === 'WebPage');
    assert.ok(page, 'Debe existir un WebPage específico para cada ruta');
    assert.equal(page.url, expectedUrl);
    assert.equal(page.name, metadata.title);
  }
});

test('prerenderiza Home y las cinco rutas internas en HTML estático', async () => {
  const distDir = await mkdtemp(join(tmpdir(), 'martinez-seo-'));
  try {
    await writeFile(join(distDir, 'index.html'), template);
    const outputs = await generateRouteHtml(distDir);
    assert.equal(outputs.length, 6);
    const home = await readFile(join(distDir, 'index.html'), 'utf8');
    assert.ok(home.includes('<title>' + routeMetadata[0].title + '</title>'));
    for (const metadata of routeMetadata.filter(({ route }) => route)) {
      const html = await readFile(join(distDir, metadata.route, 'index.html'), 'utf8');
      assert.ok(html.includes('<title>' + metadata.title + '</title>'));
      assert.ok(html.includes('name="description" content="' + metadata.description + '"'));
    }
  } finally {
    await rm(distDir, { recursive: true, force: true });
  }
});

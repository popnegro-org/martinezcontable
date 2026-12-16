import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { generateRouteHtml, renderRouteHtml, routeMetadata } from '../scripts/generate-route-html.mjs';

const template = `<!doctype html><html lang="es-AR"><head>
<title>Home | Martínez Contable</title>
<meta name="description" content="Home description" />
<link rel="canonical" href="https://martinezcontable.vercel.app/" />
<meta property="og:url" content="https://martinezcontable.vercel.app/" />
<meta property="og:title" content="Home" />
<meta property="og:description" content="Home description" />
<meta name="twitter:title" content="Home" />
<meta name="twitter:description" content="Home description" />
</head><body><div id="root"></div></body></html>`;

test('genera metadata única y canonical absoluto para cada ruta', () => {
  for (const metadata of routeMetadata) {
    const html = renderRouteHtml(template, metadata);
    assert.ok(html.includes('<title>' + metadata.title + '</title>'));
    assert.ok(html.includes(`content="${metadata.description}"`));
    assert.ok(html.includes(`href="https://martinezcontable.vercel.app/${metadata.route}"`));
    assert.ok(html.includes(`content="https://martinezcontable.vercel.app/${metadata.route}"`));
    assert.ok(!html.includes('Home description'));
  }
});

test('escribe HTML estático independiente para cada ruta de Vercel', async () => {
  const distDir = await mkdtemp(join(tmpdir(), 'martinez-seo-'));
  try {
    await writeFile(join(distDir, 'index.html'), template);
    const outputs = await generateRouteHtml(distDir);
    assert.equal(outputs.length, 5);
    assert.ok(routeMetadata.some((metadata) => metadata.route === 'contacto'));
    for (const metadata of routeMetadata) {
      const html = await readFile(join(distDir, metadata.route, 'index.html'), 'utf8');
      assert.ok(html.includes(`<title>${metadata.title}</title>`));
    }
  } finally {
    await rm(distDir, { recursive: true, force: true });
  }
});

import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SITE_URL = 'https://martinezcontable.vercel.app';

export const routeMetadata = [
  {
    route: 'novedades-contables',
    title: 'Novedades contables | Estudio Martínez Contable',
    description: 'Publicaciones y novedades impositivas, contables y previsionales del Estudio Martínez Contable en Mendoza.',
  },
  {
    route: 'contadores-lujan',
    title: 'Contadores en Luján de Cuyo | Martínez Contable',
    description: 'Asesoramiento contable, impositivo y previsional para personas y empresas de Luján de Cuyo. Contactá al Estudio Martínez Contable.',
  },
  {
    route: 'estudio-contable-mendoza',
    title: 'Estudio Contable en Mendoza | Martínez Contable',
    description: 'Estudio contable en Mendoza para empresas, responsables inscriptos y monotributistas. Servicios tributarios, contables y laborales.',
  },
  {
    route: 'servicios-contables-lasheras',
    title: 'Servicios Contables en Las Heras | Martínez Contable',
    description: 'Servicios contables e impositivos en Las Heras, Mendoza. Asesoramiento tributario, balances y liquidación de sueldos.',
  },
];

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

function replaceMeta(html, attribute, key, content) {
  const escaped = escapeHtml(content);
  const pattern = new RegExp(`<meta\\s+[^>]*${attribute}=["']${key}["'][^>]*>`, 'i');
  const replacement = `<meta ${attribute}="${key}" content="${escaped}" />`;
  return pattern.test(html) ? html.replace(pattern, replacement) : html.replace('</head>', `  ${replacement}\\n  </head>`);
}

export function renderRouteHtml(template, metadata) {
  const canonical = `${SITE_URL}/${metadata.route}`;
  const title = escapeHtml(metadata.title);
  let html = template.replace(/<title>[^<]*<\\/title>/i, `<title>${title}</title>`);
  html = replaceMeta(html, 'name', 'description', metadata.description);
  html = replaceMeta(html, 'property', 'og:title', metadata.title);
  html = replaceMeta(html, 'property', 'og:description', metadata.description);
  html = replaceMeta(html, 'property', 'og:url', canonical);
  html = replaceMeta(html, 'name', 'twitter:title', metadata.title);
  html = replaceMeta(html, 'name', 'twitter:description', metadata.description);
  const canonicalPattern = /<link\\s+[^>]*rel=["']canonical["'][^>]*>/i;
  const canonicalTag = `<link rel="canonical" href="${canonical}" />`;
  html = canonicalPattern.test(html)
    ? html.replace(canonicalPattern, canonicalTag)
    : html.replace('</head>', `  ${canonicalTag}\\n  </head>`);
  return html;
}

export async function generateRouteHtml(distDir = resolve('dist')) {
  const template = await readFile(join(distDir, 'index.html'), 'utf8');
  for (const metadata of routeMetadata) {
    const outputPath = join(distDir, metadata.route, 'index.html');
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, renderRouteHtml(template, metadata));
  }
  return routeMetadata.map(({ route }) => join(distDir, route, 'index.html'));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const outputs = await generateRouteHtml();
  console.log(`Generated route-specific HTML for ${outputs.length} routes.`);
}

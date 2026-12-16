import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE_URL = 'https://martinezcontable.vercel.app';

export const routeMetadata = [
  { route: 'contacto', title: 'Contacto | Estudio Martínez Contable en Mendoza', description: 'Contactá al Estudio Martínez Contable. Elegí una oficina en Mendoza, Luján de Cuyo o Las Heras y enviá tu consulta por WhatsApp.' },
  { route: 'novedades-contables', title: 'Novedades contables | Estudio Martínez Contable', description: 'Publicaciones y novedades impositivas, contables y previsionales del Estudio Martínez Contable en Mendoza.' },
  { route: 'contadores-lujan', title: 'Contadores en Luján de Cuyo | Martínez Contable', description: 'Asesoramiento contable, impositivo y previsional para personas y empresas de Luján de Cuyo. Contactá al Estudio Martínez Contable.' },
  { route: 'estudio-contable-mendoza', title: 'Estudio Contable en Mendoza | Martínez Contable', description: 'Estudio contable en Mendoza para empresas, responsables inscriptos y monotributistas. Servicios tributarios, contables y laborales.' },
  { route: 'servicios-contables-lasheras', title: 'Servicios Contables en Las Heras | Martínez Contable', description: 'Servicios contables e impositivos en Las Heras, Mendoza. Asesoramiento tributario, balances y liquidación de sueldos.' },
];

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

function replaceTag(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html.replace('</head>', '  ' + replacement + '\n  </head>');
}

export function renderRouteHtml(template, metadata) {
  const canonical = SITE_URL + '/' + metadata.route;
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  let html = template.replace(new RegExp('<title>[^<]*</title>', 'i'), '<title>' + title + '</title>');
  html = replaceTag(html, /<meta name="description"[^>]*>/i, '<meta name="description" content="' + description + '" />');
  html = replaceTag(html, /<meta property="og:title"[^>]*>/i, '<meta property="og:title" content="' + title + '" />');
  html = replaceTag(html, /<meta property="og:description"[^>]*>/i, '<meta property="og:description" content="' + description + '" />');
  html = replaceTag(html, /<meta property="og:url"[^>]*>/i, '<meta property="og:url" content="' + canonical + '" />');
  html = replaceTag(html, /<meta name="twitter:title"[^>]*>/i, '<meta name="twitter:title" content="' + title + '" />');
  html = replaceTag(html, /<meta name="twitter:description"[^>]*>/i, '<meta name="twitter:description" content="' + description + '" />');
  html = replaceTag(html, /<link rel="canonical"[^>]*>/i, '<link rel="canonical" href="' + canonical + '" />');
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
  console.log('Generated route-specific HTML for ' + outputs.length + ' routes.');
}

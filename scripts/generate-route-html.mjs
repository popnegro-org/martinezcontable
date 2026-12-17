import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const SITE_URL = 'https://www.martinezcontable.com.ar';

export const routeMetadata = [
  { route: '', title: 'Estudio Martínez Contable | Servicios contables en Mendoza', description: 'Asesoramiento contable, impositivo y laboral para empresas y contribuyentes en Mendoza. Atención en Centro, Luján de Cuyo y Las Heras.' },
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

export function canonicalUrl(route = '') {
  return route ? SITE_URL + '/' + route : SITE_URL + '/';
}

export function structuredData(metadata) {
  const url = canonicalUrl(metadata.route);
  const organizationId = SITE_URL + '/#accounting-service';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AccountingService',
        '@id': organizationId,
        name: 'Estudio Martínez Contable',
        url: SITE_URL + '/',
        description: 'Asesoramiento integral para empresas en materia impositiva, laboral y contable.',
        telephone: '+54 9 261 4714 689',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Paso de los Andes 1450',
          postalCode: 'M5500',
          addressLocality: 'Mendoza',
          addressRegion: 'Mendoza',
          addressCountry: 'AR'
        },
        openingHours: 'Mo-Fr 08:30-17:00',
        areaServed: { '@type': 'AdministrativeArea', name: 'Mendoza, Argentina' },
        sameAs: [
          'https://x.com/martcontable',
          'https://www.linkedin.com/in/marcelo-alejandro-martinez-cruz/'
        ]
      },
      {
        '@type': 'WebSite',
        '@id': SITE_URL + '/#website',
        url: SITE_URL + '/',
        name: 'Estudio Martínez Contable',
        inLanguage: 'es-AR',
        publisher: { '@id': organizationId }
      },
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name: metadata.title,
        description: metadata.description,
        inLanguage: 'es-AR',
        isPartOf: { '@id': SITE_URL + '/#website' },
        about: { '@id': organizationId }
      }
    ]
  };
}

function replaceTag(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html.replace('</head>', '  ' + replacement + '\n  </head>');
}

export function renderRouteHtml(template, metadata) {
  const canonical = canonicalUrl(metadata.route);
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  let html = template.replace(/<title>[^<]*<\/title>/i, '<title>' + title + '</title>');
  html = replaceTag(html, /<meta name="description"[^>]*>/i, '<meta name="description" content="' + description + '" />');
  html = replaceTag(html, /<meta property="og:title"[^>]*>/i, '<meta property="og:title" content="' + title + '" />');
  html = replaceTag(html, /<meta property="og:description"[^>]*>/i, '<meta property="og:description" content="' + description + '" />');
  html = replaceTag(html, /<meta property="og:url"[^>]*>/i, '<meta property="og:url" content="' + canonical + '" />');
  html = replaceTag(html, /<meta name="twitter:title"[^>]*>/i, '<meta name="twitter:title" content="' + title + '" />');
  html = replaceTag(html, /<meta name="twitter:description"[^>]*>/i, '<meta name="twitter:description" content="' + description + '" />');
  html = replaceTag(html, /<link rel="canonical"[^>]*>/i, '<link rel="canonical" href="' + canonical + '" />');
  html = replaceTag(html, /<script id="site-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/i,
    '<script id="site-structured-data" type="application/ld+json">' + JSON.stringify(structuredData(metadata)).replaceAll('<', '\\u003c') + '</script>');
  return html;
}

export async function generateRouteHtml(distDir = resolve('dist')) {
  const template = await readFile(join(distDir, 'index.html'), 'utf8');
  const outputs = [];
  for (const metadata of routeMetadata) {
    const outputPath = metadata.route
      ? join(distDir, metadata.route, 'index.html')
      : join(distDir, 'index.html');
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, renderRouteHtml(template, metadata));
    outputs.push(outputPath);
  }
  return outputs;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const outputs = await generateRouteHtml();
  console.log('Generated route-specific HTML for ' + outputs.length + ' routes.');
}

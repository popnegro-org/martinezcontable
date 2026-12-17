import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path: string) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('todas las páginas públicas reutilizan navegación y pie compartidos', () => {
  const entry = read('src/main.tsx');
  for (const route of ["pathname === '/contacto'", "pathname === '/novedades-contables'", 'localPages[pathname]', '<App />']) {
    assert.ok(entry.includes(route), 'Falta el montaje de la ruta ' + route);
  }
  for (const page of ['src/App.tsx', 'src/Contacto.tsx', 'src/LocalSeoPage.tsx', 'src/NovedadesContables.tsx']) {
    const source = read(page);
    assert.ok(source.includes('<SiteHeader />'), page + ' no usa SiteHeader');
    assert.ok(source.includes('<SiteFooter />'), page + ' no usa SiteFooter');
    assert.ok(source.includes('<PublicHero'), page + ' no usa PublicHero');
  }
});

test('el lenguaje visual usa un hero institucional y botones primarios compartidos', () => {
  const hero = read('src/components/PublicHero.tsx');
  const css = read('src/index.css');
  assert.equal(hero.split('bg-[#082b50]').length - 1, 2, 'Las variantes de hero deben compartir azul institucional');
  assert.ok(hero.includes('btn-primary'), 'El hero debe usar el botón primario común');
  assert.ok(css.includes('.btn-primary {') && css.includes('.btn-secondary {'), 'Deben existir estilos compartidos de botones');
  assert.ok(css.includes('--brand-navy: #082b50') && css.includes('--brand-green: #00ad78'), 'Deben mantenerse los tokens institucionales');
});

test('los CTA de las páginas locales conducen al formulario dedicado', () => {
  const local = read('src/LocalSeoPage.tsx');
  assert.ok(local.includes('actionHref="/contacto"'));
  assert.ok(!local.includes('actionHref="/#contacto"'));
});

test('WhatsApp usa un único widget global, diferido al primer scroll y excluido de Contacto', () => {
  const entry = read('src/main.tsx');
  const widget = read('src/components/WhatsAppWidget.tsx');
  const home = read('src/App.tsx');
  assert.ok(entry.includes('<WhatsAppWidget />'), 'El widget debe montarse desde el punto de entrada');
  assert.ok(entry.includes("pathname === '/contacto'"), 'Contacto debe conservar su render exclusivo');
  assert.ok(widget.includes("addEventListener('scroll'"), 'El widget debe esperar al primer scroll');
  assert.ok(widget.includes('{ once: true, passive: true }'), 'La activación debe ocurrir una sola vez y sin bloquear scroll');
  assert.ok(!home.includes('FLOATING WHATSAPP BUTTON'), 'Home no debe renderizar un segundo botón flotante');
  assert.ok(!home.includes('wa.link/y585i5'), 'Home no debe conservar el enlace WhatsApp legado');
});

test('el footer muestra redes sociales oficiales y crédito SmartWeb', () => {
  const footer = read('src/components/SiteFooter.tsx');
  assert.ok(footer.includes('https://x.com/martcontable'), 'Falta el perfil oficial de X');
  assert.ok(footer.includes('https://www.linkedin.com/in/marcelo-alejandro-martinez-cruz/'), 'Falta el perfil de LinkedIn proporcionado');
  assert.ok(footer.includes('aria-label="Martínez Contable en X"'));
  assert.ok(footer.includes('aria-label="Martínez Contable en LinkedIn"'));
  assert.ok(footer.includes('© 2026 Estudio Martínez Contable. Todos los derechos reservados.'));
  assert.ok(footer.includes('https://wa.me/5492616706710'));
  assert.ok(footer.includes('Powered by SmartWeb'));
  assert.ok(footer.includes('rel="noopener noreferrer"'));
});

test('el sistema visual comparte tokens, alturas de hero y marca en el footer', () => {
  const hero = read('src/components/PublicHero.tsx');
  const footer = read('src/components/SiteFooter.tsx');
  const header = read('src/components/SiteHeader.tsx');
  const css = read('src/index.css');
  assert.ok(hero.includes('min-h-[500px]') && hero.includes('lg:min-h-[540px]'), 'Las variantes del hero deben compartir una altura base');
  assert.ok(hero.includes('bg-[var(--brand-green)]'), 'El acento del hero debe usar el token verde');
  assert.ok(footer.includes('src="/assets/images/cpce.webp"'), 'El footer debe mostrar el sello CPCE solicitado');
  assert.ok(footer.includes('alt="Consejo Profesional de Ciencias Económicas de Mendoza"'), 'El sello debe tener texto alternativo descriptivo');
  assert.ok(footer.includes('Estudio Martínez Contable Mendoza'), 'El footer debe conservar la denominación institucional solicitada');
  assert.ok(css.includes('--radius-card: 1rem') && css.includes('--shadow-card:'), 'Deben existir tokens compartidos de superficies');
  assert.ok(css.includes('.surface-card {') && css.includes('.section-eyebrow {'), 'Deben existir primitivas visuales compartidas');
  assert.ok(header.includes('focus-visible:ring-[color:var(--brand-blue)]'), 'La navegación debe usar el token de foco');
});

test('los botones de los heroes interiores comparten el radio del sistema visual', () => {
  const hero = read('src/components/PublicHero.tsx');
  const css = read('src/index.css');
  assert.ok(!hero.includes('btn-primary min-h-14 rounded-full'), 'El CTA principal no debe forzar forma ovalada');
  assert.ok(!hero.includes('btn-secondary min-h-14 rounded-full'), 'El CTA secundario no debe forzar forma ovalada');
  assert.ok(css.includes('border-radius: var(--radius-control)'), 'Los botones deben heredar el radio de control compartido');
});

test('el diseño responsive evita desbordes en el drawer y los datos de oficinas', () => {
  const app = read('src/App.tsx');
  assert.ok(app.includes('w-[calc(100vw-2.5rem)]'), 'El drawer debe reservar el espacio del backdrop en móviles estrechos');
  assert.ok(app.includes('flex min-w-0 flex-wrap gap-x-3 gap-y-1'), 'Los datos de oficinas deben poder envolver sin desbordar');
  assert.ok(app.includes('[overflow-wrap:anywhere]'), 'Las direcciones largas deben poder partirse en pantallas angostas');
});

test('los componentes públicos usan layouts fluidos en móvil y columnas progresivas', () => {
  const contact = read('src/Contacto.tsx');
  const news = read('src/NovedadesContables.tsx');
  const local = read('src/LocalSeoPage.tsx');
  assert.ok(contact.includes('grid max-w-7xl gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-'), 'Contacto debe pasar de una columna a dos en escritorio');
  assert.ok(news.includes('min-w-0') && news.includes('lg:grid-cols-'), 'Novedades debe permitir que el contenido se contraiga antes de dos columnas');
  assert.ok(local.includes('md:grid-cols-'), 'Las páginas locales deben apilar contenido antes del breakpoint md');
});

test('el navbar presenta los seis enlaces solicitados y destaca Contacto', () => {
  const header = read('src/components/SiteHeader.tsx');
  const labels = ['Inicio', 'Servicios', 'Estudio', 'Oficinas', 'FAQs', 'Contacto'];
  let previousIndex = -1;
  for (const label of labels) {
    const index = header.indexOf(`['${label}'`);
    assert.ok(index > previousIndex, `El enlace ${label} falta o está fuera de orden`);
    previousIndex = index;
  }
  assert.ok(!header.includes("['Novedades'"), 'Novedades no debe figurar en el navbar');
  assert.ok(header.includes("label === 'Contacto' ? 'whitespace-nowrap rounded-lg bg-[#00ad78]"), 'Contacto debe destacarse en escritorio');
  assert.ok(header.includes("label === 'Contacto' ? 'block rounded-lg bg-[#00ad78]"), 'Contacto debe destacarse en móvil');
  assert.ok(header.includes('bg-white shadow-sm'), 'El header debe usar fondo blanco sólido');
  assert.ok(!header.includes('bg-white/95'), 'El header no debe usar transparencia');
  assert.ok(header.includes('h-10 w-auto max-w-[160px] object-contain'), 'El logo debe conservar proporción y limitar su tamaño');
});

test('los enlaces ancla del navbar y footer apuntan a secciones existentes en Home', () => {
  const app = read('src/App.tsx');
  const header = read('src/components/SiteHeader.tsx');
  const footer = read('src/components/SiteFooter.tsx');
  for (const id of ['inicio', 'servicios', 'estudio', 'sucursales', 'preguntas-frecuentes']) {
    assert.ok(app.includes(`id=\"${id}\"`), `No existe la sección #${id} en Home`);
    assert.ok(header.includes(`/#${id}`), `El navbar no enlaza a #${id}`);
    if (id !== 'inicio') assert.ok(footer.includes(`/#${id}`), `El footer no enlaza a #${id}`);
  }
});

test('el footer organiza navegación y atención por zona con destinos definidos', () => {
  const footer = read('src/components/SiteFooter.tsx');
  for (const href of ['/#servicios', '/#estudio', '/#sucursales', '/#preguntas-frecuentes', '/novedades-contables', 'https://martinezcontable-igicebiu2-popnegros-projects.vercel.app/estudio-contable-mendoza', 'https://martinezcontable-igicebiu2-popnegros-projects.vercel.app/contadores-lujan', 'https://martinezcontable-igicebiu2-popnegros-projects.vercel.app/servicios-contables-lasheras', 'https://martinezcontable-igicebiu2-popnegros-projects.vercel.app/contacto']) {
    assert.ok(footer.includes(`href=\"${href}\"`), `Falta el destino ${href}`);
  }
  assert.ok(footer.includes('Novedades contables'));
  assert.ok(footer.includes('¿Necesitas un contador?'));
});

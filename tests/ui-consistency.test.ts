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
  assert.equal((hero.match(/bg-\\[#082b50\\]/g) || []).length, 2, 'Las variantes de hero deben compartir azul institucional');
  assert.ok(hero.includes('btn-primary'), 'El hero debe usar el botón primario común');
  assert.ok(css.includes('.btn-primary {') && css.includes('.btn-secondary {'), 'Deben existir estilos compartidos de botones');
  assert.ok(css.includes('--brand-navy: #082b50') && css.includes('--brand-green: #00ad78'), 'Deben mantenerse los tokens institucionales');
});

test('los CTA de las páginas locales conducen al formulario dedicado', () => {
  const local = read('src/LocalSeoPage.tsx');
  assert.ok(local.includes('actionHref="/contacto"'));
  assert.ok(!local.includes('actionHref="/#contacto"'));
});

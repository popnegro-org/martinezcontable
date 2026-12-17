import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  ['Inicio', '/#inicio'],
  ['Servicios', '/#servicios'],
  ['Estudio', '/#estudio'],
  ['Oficinas', '/#sucursales'],
  ['FAQs', '/#preguntas-frecuentes'],
  ['Contacto', '/contacto'],
] as const;

export default function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/#inicio" aria-label="Martínez Contable, inicio" className="flex shrink-0 items-center">
          <img src="/assets/images/brand.webp" alt="Martínez Contable" className="h-11 w-auto max-w-[176px] object-contain sm:h-12 sm:max-w-[192px]" />
        </a>
        <nav aria-label="Navegación principal" className="hidden items-center gap-5 xl:flex">
          {links.map(([label, href]) => <a key={label} href={href} className={label === 'Contacto' ? 'whitespace-nowrap rounded-lg bg-[#00ad78] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#008f63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand-blue)] focus-visible:ring-offset-4' : 'whitespace-nowrap text-sm font-semibold text-slate-700 transition-colors hover:text-[#07709b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand-blue)] focus-visible:ring-offset-4'}>{label}</a>)}
        </nav>
        <button type="button" onClick={() => setMobileMenuOpen((open) => !open)} className="rounded-lg p-2 text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand-blue)] xl:hidden" aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileMenuOpen} aria-controls="mobile-primary-navigation">
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {mobileMenuOpen && <nav id="mobile-primary-navigation" aria-label="Navegación móvil" className="space-y-1 border-t border-slate-100 bg-white px-5 py-4 shadow-lg xl:hidden">
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setMobileMenuOpen(false)} className={label === 'Contacto' ? 'block rounded-lg bg-[#00ad78] px-3 py-3 text-sm font-bold text-white hover:bg-[#008f63]' : 'block rounded-md px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#07709b]'}>{label}</a>)}
      </nav>}
    </header>
  );
}

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  ['Servicios', '/#servicios'],
  ['Estudio', '/#estudio'],
  ['Oficinas', '/#sucursales'],
  ['FAQs', '/#preguntas-frecuentes'],
] as const;

export default function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/#inicio" aria-label="Martínez Contable, inicio" className="flex shrink-0 items-center">
          <img src="/assets/images/brand.webp" alt="Martínez Contable" className="h-12 w-auto max-w-[190px] object-contain" />
        </a>
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => <a key={label} href={href} className="text-sm font-semibold text-slate-700 transition-colors hover:text-[#07709b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand-blue)] focus-visible:ring-offset-4">{label}</a>)}
          <a href="/contacto" className="btn-primary min-h-11 rounded-lg px-5 py-2.5">Consultar Ahora</a>
        </nav>
        <button type="button" onClick={() => setMobileMenuOpen((open) => !open)} className="rounded-lg p-2 text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand-blue)] lg:hidden" aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileMenuOpen} aria-controls="mobile-primary-navigation">
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {mobileMenuOpen && <nav id="mobile-primary-navigation" aria-label="Navegación móvil" className="space-y-1 border-t border-slate-100 bg-white px-5 py-4 shadow-lg lg:hidden">
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setMobileMenuOpen(false)} className="block rounded-md px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#07709b]">{label}</a>)}
        <a href="/contacto" onClick={() => setMobileMenuOpen(false)} className="btn-primary mt-2 w-full rounded-lg px-4 py-3">Consultar Ahora</a>
      </nav>}
    </header>
  );
}

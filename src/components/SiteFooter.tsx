export default function SiteFooter() {
  return (
    <footer id="fh5co-footer" className="bg-slate-950 py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-3">
          <div className="space-y-4">
            <a href="/#inicio" className="inline-flex p-3" aria-label="Martínez Contable, inicio">
              <img src="https://www.martinezcontable.com.ar/images/consejo-profesional-ciencias-economicas.webp" alt="Consejo Profesional de Ciencias Económicas" loading="lazy" className="h-14 w-auto max-w-[210px] object-contain" />
            </a>
            <p className="max-w-xs text-sm leading-6 text-slate-300">Estudio Martínez Contable. Asesoramiento contable, tributario y previsional en Mendoza.</p>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Navegación</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><a href="/#servicios" className="hover:text-white">Servicios</a></li>
              <li><a href="/#estudio" className="hover:text-white">Estudio</a></li>
              <li><a href="/#sucursales" className="hover:text-white">Oficinas</a></li>
              <li><a href="/#preguntas-frecuentes" className="hover:text-white">Preguntas frecuentes</a></li>
              <li><a href="/novedades-contables" className="hover:text-white">Novedades contables</a></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Atención por zona</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><a href="/estudio-contable-mendoza" className="hover:text-white">Estudio contable en Mendoza</a></li>
              <li><a href="/contadores-lujan" className="hover:text-white">Contadores en Luján de Cuyo</a></li>
              <li><a href="/servicios-contables-lasheras" className="hover:text-white">Servicios contables en Las Heras</a></li>
              <li><a href="/#contacto" className="font-semibold text-white hover:text-sky-300">Contacto</a></li>
            </ul>
          </div>
        </div>
        <p className="pt-7 text-center text-xs text-slate-400">© {new Date().getFullYear()} Estudio Martínez Contable. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

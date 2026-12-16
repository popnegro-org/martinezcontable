export default function SiteFooter() {
  return (
    <footer id="fh5co-footer" className="bg-slate-950 py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 xl:grid-cols-4">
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
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Opiniones en Google</h2>
            <a
              href="https://www.google.com/maps/place/Estudio+Contable+Mart%C3%ADnez/@-32.8830232,-68.8588361,17z/data=!3m1!4b1!4m6!3m5!1s0x967e09c8b312e64f:0x88a063a60ef6a053!8m2!3d-32.8830232!4d-68.8588361!16s%2Fg%2F11l2p4kksq?hl=es-419"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-col items-start rounded-xl border border-white/15 bg-white/5 px-5 py-4 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Ver calificación 5,0 estrellas y 5 reseñas en Google"
            >
              <span className="text-2xl font-bold text-white">5,0 <span className="text-amber-300" aria-label="5 estrellas">★★★★★</span></span>
              <span className="mt-1 text-xs text-slate-300">Calificación publicada · 5 reseñas</span>
              <span className="mt-4 text-sm font-semibold text-white underline underline-offset-4">Ver reseñas en Google</span>
            </a>
          </div>
        </div>
        <p className="pt-7 text-center text-xs text-slate-400">© {new Date().getFullYear()} Estudio Martínez Contable. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

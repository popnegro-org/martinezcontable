import { Linkedin } from 'lucide-react';

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-8.1L4.95 22H1.82l7.25-8.29L1.2 2h6.4l4.43 7.38L18.9 2Zm-1.1 18h1.73L6.68 3.89H4.82L17.8 20Z" />
    </svg>
  );
}

export default function SiteFooter() {
  return (
    <footer id="fh5co-footer" className="bg-[#082b50] py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-4">
            <a href="/#inicio" className="inline-flex p-3" aria-label="Martínez Contable, inicio">
              <img src="https://www.martinezcontable.com.ar/images/consejo-profesional-ciencias-economicas.webp" alt="Consejo Profesional de Ciencias Económicas" loading="lazy" className="h-14 w-auto max-w-[210px] object-contain" />
            </a>
            <p className="max-w-xs text-sm leading-6 text-slate-300">Estudio Martínez Contable. Asesoramiento contable, tributario y previsional en Mendoza.</p>
            <div className="flex items-center gap-2" aria-label="Redes sociales">
              <a
                href="https://x.com/martcontable"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Martínez Contable en X"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ad78] focus-visible:ring-offset-2 focus-visible:ring-offset-[#082b50]"
              >
                <XIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/marcelo-alejandro-martinez-cruz/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Martínez Contable en LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ad78] focus-visible:ring-offset-2 focus-visible:ring-offset-[#082b50]"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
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
              <li><a href="/contacto" className="font-semibold text-white hover:text-sky-300">Contacto</a></li>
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
        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 Estudio Martínez Contable. Todos los derechos reservados.</p>
          <span>
            <a
              href="https://wa.me/5492616706710"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ad78] focus-visible:ring-offset-2 focus-visible:ring-offset-[#082b50]"
            >
              Powered by SmartWeb
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

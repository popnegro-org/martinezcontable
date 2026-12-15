import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight, CalendarDays, FileText } from 'lucide-react';

export default function NovedadesContables() {
  const vencimientosRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = vencimientosRef.current;
    if (!container) return;

    container.replaceChildren();
    const script = document.createElement('script');
    script.src = 'https://contadoresargentinos.com.ar/embed.js';
    script.async = true;
    container.appendChild(script);

    return () => {
      script.remove();
      container.replaceChildren();
    };
  }, []);

  useEffect(() => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-x-widgets]');
    if (existing) {
      // Re-process embeds when navigating to this route after the home page.
      window.twttr?.widgets?.load?.();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://platform.x.com/widgets.js';
    script.async = true;
    script.charset = 'utf-8';
    script.dataset.xWidgets = 'true';
    document.body.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased">
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex flex-col" aria-label="Martínez Contable, inicio">
            <span className="text-lg font-bold uppercase leading-none tracking-tight text-black">Martínez</span>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.25em] text-[#07709b]">Contable <em className="font-normal text-gray-500">Mendoza</em></span>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            <a href="/" className="text-xs font-semibold uppercase tracking-wider text-gray-700 transition-colors hover:text-[#07709b]">Inicio</a>
            <a href="/#servicios" className="text-xs font-semibold uppercase tracking-wider text-gray-700 transition-colors hover:text-[#07709b]">Servicios</a>
            <a href="/#estudio" className="text-xs font-semibold uppercase tracking-wider text-gray-700 transition-colors hover:text-[#07709b]">El estudio</a>
            <a href="/#sucursales" className="text-xs font-semibold uppercase tracking-wider text-gray-700 transition-colors hover:text-[#07709b]">Oficinas</a>
            <a href="/#contacto" className="rounded-full bg-[#eb212e] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow transition-colors hover:bg-red-700">Consultar ahora</a>
          </nav>
          <a href="/" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#07709b] hover:text-[#05587c]">
            <ArrowLeft className="h-4 w-4" /> Volver al inicio
          </a>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <span className="inline-flex rounded-md border border-[#07709b]/40 bg-white/95 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#07709b]">Actualidad del estudio</span>
              <h1 className="text-3xl font-bold uppercase leading-tight tracking-tight sm:text-5xl">Novedades contables</h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">Información y publicaciones de interés impositivo, contable y previsional. Un espacio para seguir la actualidad y consultar fechas clave.</p>
              <a href="#publicaciones" className="inline-flex items-center gap-2 border-b border-white/50 pb-1 text-xs font-bold uppercase tracking-widest text-white hover:border-white">Ver publicaciones <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-[minmax(0,1fr)_340px]">
            <article id="publicaciones" className="min-w-0">
              <header className="mb-8 border-b border-slate-200 pb-5">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#07709b]">Publicaciones</p>
                <h2 className="text-2xl font-normal tracking-tight text-slate-900 sm:text-3xl">Actualidad impositiva y contable</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">Las publicaciones de la cuenta oficial de Martínez Contable en X, reunidas en este espacio.</p>
              </header>
              <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
                <a className="twitter-timeline" data-height="900" data-theme="light" data-dnt="true" data-chrome="noheader nofooter" href="https://twitter.com/martcontable?ref_src=twsrc%5Etfw">Publicaciones de @martcontable</a>
                <p className="px-3 pb-3 text-center text-xs text-slate-500">Si las publicaciones no se muestran, podés consultar directamente el perfil en <a className="font-semibold text-[#07709b] underline" href="https://x.com/martcontable" target="_blank" rel="noopener noreferrer">@martcontable en X</a>.</p>
              </div>
            </article>

            <aside className="space-y-6">
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#07709b]"><CalendarDays className="h-5 w-5" /></span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#07709b]">Herramienta de consulta</p>
                    <h2 className="text-lg font-semibold tracking-tight text-slate-900">Vencimientos</h2>
                  </div>
                </div>
                <p className="mb-5 text-sm leading-relaxed text-slate-600">Consultá el calendario impositivo y previsional desde el siguiente módulo.</p>
                <div className="min-h-40 w-full" ref={vencimientosRef}>
                  <div className="ca-embed min-h-40 w-full" data-widget="vencimientos" />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-500">Las fechas pueden variar según obligación, período y terminación de CUIT. Verificá siempre la información aplicable a tu situación.</p>
              </section>

              <section className="rounded-2xl bg-slate-900 p-5 text-white shadow-sm sm:p-6">
                <FileText className="mb-4 h-5 w-5 text-sky-300" />
                <h2 className="text-lg font-semibold">¿Necesitás asesoramiento?</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">El equipo de Martínez Contable puede ayudarte con tus consultas impositivas, contables y previsionales.</p>
                <a href="/#contacto" className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-[#eb212e] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-red-700">Contactar al estudio</a>
              </section>
            </aside>
          </div>
        </section>
      </main>

      <footer className="bg-[#26272c] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 text-center sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">
          <div>
            <p className="text-sm font-bold">Estudio Martínez Contable</p>
            <p className="mt-1 text-xs text-gray-400">Servicios impositivos, contables y laborales en Mendoza.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-5 text-xs text-gray-300 md:justify-end">
            <a href="/" className="hover:text-white">Inicio</a>
            <a href="/#servicios" className="hover:text-white">Servicios</a>
            <a href="/#contacto" className="hover:text-white">Contacto</a>
            <a href="https://x.com/martcontable" target="_blank" rel="noopener noreferrer" className="hover:text-white">X / @martcontable</a>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-7xl border-t border-gray-700 px-4 pt-5 text-center text-xs text-gray-500 sm:px-6 lg:px-8">© {new Date().getFullYear()} Estudio Martínez Contable. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { ArrowUpRight, CalendarDays, FileText } from 'lucide-react';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import PublicHero from './components/PublicHero';

export default function NovedadesContables() {
  useEffect(() => {
    const title = 'Novedades contables | Estudio Martínez Contable';
    const description = 'Publicaciones y novedades impositivas, contables y previsionales del Estudio Martínez Contable en Mendoza.';
    document.title = title;
    const setMeta = (selector: string, value: string) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      if (element) element.content = value;
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', 'https://martinezcontable.vercel.app/novedades-contables');
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = 'https://martinezcontable.vercel.app/novedades-contables';
  }, []);

  const vencimientosRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = vencimientosRef.current;
    if (!container) return;

    const script = document.createElement('script');
    script.src = 'https://contadoresargentinos.com.ar/embed.js';
    script.async = true;
    container.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  useEffect(() => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-x-widgets]');
    if (existing) return;
    const script = document.createElement('script');
    script.src = 'https://platform.x.com/widgets.js';
    script.async = true;
    script.charset = 'utf-8';
    script.dataset.xWidgets = 'true';
    document.body.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased">
      <SiteHeader />

      <main>
        <PublicHero
          eyebrow="Actualidad del estudio"
          title="Novedades contables"
          description="Información y publicaciones de interés impositivo, contable y previsional. Un espacio para seguir la actualidad y consultar fechas clave."
          actionLabel="Ver publicaciones"
          actionHref="#publicaciones"
        />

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
                <div className="ca-embed min-h-40 w-full" data-widget="vencimientos" ref={vencimientosRef} />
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

      <SiteFooter />
    </div>
  );
}

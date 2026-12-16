import { useEffect, useRef } from 'react';
import { ArrowUpRight, CalendarDays, FileText } from 'lucide-react';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';

let xWidgetsLoader: Promise<void> | null = null;

declare global {
  interface Window {
    twttr?: {
      widgets?: {
        load: (element?: HTMLElement) => Promise<unknown> | void;
      };
    };
  }
}

function loadXWidgets(): Promise<void> {
  if (window.twttr?.widgets) return Promise.resolve();
  if (xWidgetsLoader) return xWidgetsLoader;

  const loader = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-x-widgets]');
    const script = existing ?? document.createElement('script');
    const timeout = window.setTimeout(() => reject(new Error('X widgets load timeout')), 10000);

    const finish = () => {
      window.clearTimeout(timeout);
      if (window.twttr?.widgets) resolve();
      else reject(new Error('X widgets API unavailable'));
    };

    script.addEventListener('load', finish, { once: true });
    script.addEventListener('error', () => {
      window.clearTimeout(timeout);
      reject(new Error('X widgets failed to load'));
    }, { once: true });

    if (!existing) {
      script.src = 'https://platform.x.com/widgets.js';
      script.async = true;
      script.charset = 'utf-8';
      script.dataset.xWidgets = 'true';
      document.body.appendChild(script);
    } else if (window.twttr?.widgets) {
      finish();
    }
  }).catch((error: unknown) => {
    xWidgetsLoader = null;
    throw error;
  });
  xWidgetsLoader = loader;
  return loader;
}

export default function NovedadesContables() {
  const publicacionesRef = useRef<HTMLElement>(null);
  const vencimientosRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const container = publicacionesRef.current;
    if (!container) return;

    let disposed = false;
    let requested = false;
    const load = async () => {
      if (requested) return;
      requested = true;
      try {
        await loadXWidgets();
        if (!disposed && container.isConnected) await window.twttr?.widgets?.load(container);
      } catch {
        // El enlace directo permanece disponible cuando X limita o bloquea el embed.
      }
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void load();
        }
      }, { rootMargin: '240px 0px' });
      observer.observe(container);
      return () => {
        disposed = true;
        observer.disconnect();
      };
    }

    void load();
    return () => { disposed = true; };
  }, []);

  useEffect(() => {
    const container = vencimientosRef.current;
    if (!container) return;

    const script = document.createElement('script');
    script.src = 'https://contadoresargentinos.com.ar/embed.js';
    script.async = true;
    container.appendChild(script);

    return () => { script.remove(); };
  }, []);

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased">
      <SiteHeader />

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
            <article id="publicaciones" ref={publicacionesRef} className="min-w-0">
              <header className="mb-8 border-b border-slate-200 pb-5">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#07709b]">Publicaciones</p>
                <h2 className="text-2xl font-normal tracking-tight text-slate-900 sm:text-3xl">Actualidad impositiva y contable</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">Publicaciones de la cuenta oficial de Martínez Contable en X.</p>
              </header>
              <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
                <blockquote className="twitter-timeline" data-height="620" data-theme="light" data-dnt="true" data-chrome="noheader nofooter noborders" aria-label="Publicaciones de Martínez Contable en X">
                  <a href="https://twitter.com/martcontable?ref_src=twsrc%5Etfw">Publicaciones de @martcontable</a>
                </blockquote>
                <div className="mt-5 flex flex-col items-start gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm leading-relaxed text-slate-600">Si las publicaciones no se muestran, podés consultarlas directamente en el perfil oficial.</p>
                  <a className="inline-flex w-full shrink-0 items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 sm:w-auto" href="https://x.com/martcontable" target="_blank" rel="noopener noreferrer">Ver en X <ArrowUpRight className="ml-2 h-4 w-4" /></a>
                </div>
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

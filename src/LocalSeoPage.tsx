import { useEffect } from 'react';

type PageKey = 'lujan' | 'mendoza' | 'las-heras';
const pageContent: Record<PageKey, {title:string; description:string; eyebrow:string; intro:string; area:string; details:string[]; location:string}> = {
  lujan: {
    title: 'Contadores en Luján de Cuyo',
    description: 'Asesoramiento contable, impositivo y previsional para personas y empresas de Luján de Cuyo. Contactá al Estudio Martínez Contable.',
    eyebrow: 'Atención contable en Luján de Cuyo',
    intro: 'Acompañamiento contable e impositivo para contribuyentes, profesionales y empresas de Luján de Cuyo.',
    area: 'Luján de Cuyo',
    details: ['Asesoramiento y planificación tributaria nacional y provincial.', 'Liquidación de impuestos y preparación de declaraciones juradas.', 'Servicios contables, balances e informes de gestión.', 'Liquidación de sueldos y cargas sociales.'],
    location: 'Ruta Panamericana y calle La Cuesta, Caracoles de Chacras, Luján de Cuyo, Mendoza.'
  },
  mendoza: {
    title: 'Estudio Contable en Mendoza',
    description: 'Estudio contable en Mendoza para empresas, responsables inscriptos y monotributistas. Servicios tributarios, contables y laborales.',
    eyebrow: 'Estudio Martínez Contable',
    intro: 'Servicios profesionales para la gestión contable, tributaria y laboral de empresas, comercios, profesionales y contribuyentes de Mendoza.',
    area: 'Mendoza',
    details: ['Gestión tributaria nacional y provincial.', 'Contabilidad, balances y auditorías.', 'Liquidación de sueldos y cargas sociales.', 'Outsourcing impositivo y previsional.'],
    location: 'Paso de los Andes 1450, Ciudad de Mendoza.'
  },
  'las-heras': {
    title: 'Servicios Contables en Las Heras',
    description: 'Servicios contables e impositivos en Las Heras, Mendoza. Asesoramiento tributario, balances y liquidación de sueldos.',
    eyebrow: 'Atención contable en Las Heras',
    intro: 'Asistencia profesional para ordenar obligaciones contables, impositivas y laborales de personas y organizaciones de Las Heras.',
    area: 'Las Heras',
    details: ['Asesoramiento impositivo y cumplimiento tributario.', 'Servicios contables y preparación de balances.', 'Liquidación de sueldos y cargas sociales.', 'Consultoría y tercerización de procesos contables.'],
    location: 'Av. San Martín 2350, Las Heras, Mendoza.'
  }
};

function SiteHeader() {
  return <header className="border-b border-slate-200 bg-white">
    <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
      <a href="/" aria-label="Martínez Contable, inicio"><img src="/assets/images/brand.webp" alt="Martínez Contable" className="h-12 w-auto max-w-[190px] object-contain" /></a>
      <nav aria-label="Navegación principal" className="flex flex-wrap items-center justify-end gap-x-3 gap-y-2 text-[11px] font-semibold text-slate-700 sm:gap-x-5 sm:text-sm">
        <a href="/#servicios">Servicios</a><a href="/#estudio">Estudio</a><a href="/#sucursales">Oficinas</a><a href="/#preguntas-frecuentes">FAQs</a>
        <a href="/#contacto" className="rounded-lg bg-[#07709b] px-4 py-3 text-white">Consultar Ahora</a>
      </nav>
    </div>
  </header>;
}
function SiteFooter() {
  return <footer className="bg-slate-950 py-12 text-white"><div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3">
    <div><img src="https://www.martinezcontable.com.ar/images/consejo-profesional-ciencias-economicas.webp" alt="Consejo Profesional de Ciencias Económicas" className="mb-4 h-14 w-auto max-w-[210px] rounded bg-white p-2 object-contain" /><p className="max-w-xs text-sm leading-6 text-slate-300">Estudio Martínez Contable · Mendoza.</p></div>
    <div><h2 className="mb-3 text-sm font-bold uppercase">Navegación</h2><ul className="space-y-2 text-sm text-slate-300"><li><a href="/#servicios">Servicios</a></li><li><a href="/#estudio">Estudio</a></li><li><a href="/#sucursales">Oficinas</a></li><li><a href="/#preguntas-frecuentes">FAQs</a></li></ul></div>
    <div><h2 className="mb-3 text-sm font-bold uppercase">Atención por zona</h2><ul className="space-y-2 text-sm text-slate-300"><li><a href="/estudio-contable-mendoza">Estudio contable en Mendoza</a></li><li><a href="/contadores-lujan">Contadores en Luján</a></li><li><a href="/servicios-contables-lasheras">Servicios contables en Las Heras</a></li><li><a href="/#contacto" className="font-bold text-white">Consultar Ahora</a></li></ul></div>
    <p className="border-t border-white/10 pt-5 text-center text-xs text-slate-400 md:col-span-3">© {new Date().getFullYear()} Estudio Martínez Contable. Todos los derechos reservados.</p>
  </div></footer>;
}
export default function LocalSeoPage({page}: {page: PageKey}) {
  const data = pageContent[page];
  useEffect(() => {
    document.title = data.title + ' | Martínez Contable';
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = data.description;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = 'https://martinezcontable.vercel.app' + window.location.pathname;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = data.title + ' | Martínez Contable';
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = data.description;
    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.content = data.title + ' | Martínez Contable';
    const twitterDescription = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.content = data.description;
  }, [data]);
  return <div className="min-h-screen bg-white font-sans text-slate-900">
    <SiteHeader />
    <main>
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6"><p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-sky-300">{data.eyebrow}</p><h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">{data.title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">{data.intro}</p><a href="/#contacto" className="mt-8 inline-flex rounded-lg bg-[#07709b] px-6 py-4 text-sm font-bold text-white hover:bg-[#055d80]">Consultar Ahora</a></div>
      </section>
      <section className="py-16 sm:py-20"><div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 md:grid-cols-[1.2fr_.8fr]">
        <div><h2 className="text-2xl font-bold tracking-tight">Servicios contables para {data.area}</h2><p className="mt-4 max-w-2xl leading-7 text-slate-600">El estudio brinda orientación para el cumplimiento de obligaciones y la administración contable de cada actividad. El alcance del servicio se define según la situación y las necesidades de cada cliente.</p><ul className="mt-8 space-y-4">{data.details.map(item=><li key={item} className="flex gap-3 text-slate-700"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#07709b]"/><span>{item}</span></li>)}</ul></div>
        <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-7"><h2 className="text-lg font-bold">Oficina de referencia</h2><p className="mt-3 text-sm leading-6 text-slate-600">{data.location}</p><a href="/#sucursales" className="mt-5 inline-block text-sm font-semibold text-[#07709b] underline">Ver todas las oficinas</a><a href="/#contacto" className="mt-6 block rounded-lg bg-[#07709b] px-5 py-3 text-center text-sm font-bold text-white">Contactar al estudio</a></aside>
      </div></section>
      <section className="border-t border-slate-100 bg-slate-50 py-12"><div className="mx-auto max-w-7xl px-4 text-center sm:px-6"><h2 className="text-2xl font-bold">Hablemos sobre tu consulta</h2><p className="mt-3 text-slate-600">Contactá al Estudio Martínez Contable para evaluar tu necesidad.</p><a href="/#contacto" className="mt-6 inline-flex rounded-lg bg-[#07709b] px-6 py-3 font-bold text-white">Consultar Ahora</a></div></section>
    </main>
    <SiteFooter />
  </div>;
}

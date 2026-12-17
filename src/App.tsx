import { useEffect, useRef, useState } from 'react';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import PublicHero from './components/PublicHero';
import {
  Scale,
  Calculator,
  Users,
  CheckCircle2,
  Globe,
  MessageSquare,
  X,
  FileText,
  Calendar,
} from 'lucide-react';

export default function App() {
  const [activeServiceTab, setActiveServiceTab] = useState<'tributary' | 'accounting' | 'previsional' | 'legal'>('tributary');
  const [vencimientosDrawerOpen, setVencimientosDrawerOpen] = useState(false);
  const vencimientosWidgetRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    if (!vencimientosDrawerOpen || !vencimientosWidgetRef.current) return;

    const container = vencimientosWidgetRef.current;
    const script = document.createElement('script');
    script.src = 'https://contadoresargentinos.com.ar/embed.js';
    script.async = true;
    container.appendChild(script);

    return () => {
      script.remove();
      container.replaceChildren();
    };
  }, [vencimientosDrawerOpen]);



  const [activeOfficeTab, setActiveOfficeTab] = useState<'centro' | 'lujan' | 'las-heras'>('centro');
  const [openFaq, setOpenFaq] = useState<number | null>(0);




  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-[#07709b] selection:text-white">
      
      <SiteHeader />

      <PublicHero
        id="inicio"
        eyebrow="Oficinas en Mendoza"
        title="Estudio Contable Mendoza"
        description="Servicios impositivos, contables y laborales para personas, profesionales y empresas."
        actionLabel="Consultar Ahora"
        actionHref="/contacto"
        secondaryActionLabel="Conocé nuestros servicios"
        secondaryActionHref="#servicios"
        imageSrc="/assets/images/estudio-martinez-centro.webp"
        imageAlt="Sala de reuniones del estudio Martínez Contable"
      />

      {/* SERVICES SECTION */}
      <section id="servicios" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#07709b] bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 inline-block">
              Departamentos Especializados
            </span>
            <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-slate-900 relative pb-6 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-[2px] after:bg-[#07709b]">
              Contabilidad para empresas, responsables inscriptos y monotributistas
            </h3>
          </div>

          {/* Department Tab Switcher */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            <button
              onClick={() => setActiveServiceTab('tributary')}
              className={`px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] rounded-xl transition-all ${activeServiceTab === 'tributary' ? 'bg-[#07709b] text-white shadow-md' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
            >
              Depto. Tributario
            </button>
            <button
              onClick={() => setActiveServiceTab('accounting')}
              className={`px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] rounded-xl transition-all ${activeServiceTab === 'accounting' ? 'bg-[#07709b] text-white shadow-md' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
            >
              Depto. Contable & Exterior
            </button>
            <button
              onClick={() => setActiveServiceTab('previsional')}
              className={`px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] rounded-xl transition-all ${activeServiceTab === 'previsional' ? 'bg-[#07709b] text-white shadow-md' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
            >
              Depto. Previsional
            </button>
            <button
              onClick={() => setActiveServiceTab('legal')}
              className={`px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] rounded-xl transition-all ${activeServiceTab === 'legal' ? 'bg-[#07709b] text-white shadow-md' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
            >
              Depto. Jurídico / Outsourcing
            </button>
          </div>

          {/* Service Details Grid */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 md:p-12 shadow-sm">
            
            {activeServiceTab === 'tributary' && (
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="space-y-4">
                  <h4 className="text-xl font-bold tracking-tight text-[#07709b] flex items-center gap-2.5">
                    <FileText className="w-5 h-5" /> Departamento Tributario
                  </h4>
                  <p className="text-sm font-semibold tracking-wide text-slate-800">Soluciones a problemas contables</p>
                  <ul className="space-y-3 text-sm text-slate-700 leading-relaxed list-disc list-inside">
                    <li>Liquidación de impuestos nacionales según los sistemas y formularios vigentes de ARCA</li>
                    <li>Asesoramiento en materia de regímenes de retención</li>
                    <li>Cálculo de anticipos y planificación tributaria</li>
                    <li>Liquidación de impuestos provinciales ATM <strong>(Formulario 5111)</strong></li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
                  <div>
                    <h5 className="font-bold text-slate-900 text-base mb-2 tracking-tight">Asesoramiento tributario</h5>
                    <p className="text-sm text-slate-600 leading-relaxed">Asesoramiento en materia impositiva nacional y provincial.</p>
                  </div>
                  <a href="/contacto" className="btn-primary w-full rounded-xl px-6 py-3.5 text-xs uppercase tracking-[0.1em]">
                    Consultar por Depto. Tributario
                  </a>
                </div>
              </div>
            )}

            {activeServiceTab === 'accounting' && (
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="space-y-4">
                  <h4 className="text-xl font-bold tracking-tight text-[#07709b] flex items-center gap-2.5">
                    <Calculator className="w-5 h-5" /> Departamento Contable
                  </h4>
                  <p className="text-sm font-semibold tracking-wide text-slate-800">Servicios contables y comerciales</p>
                  <ul className="space-y-3 text-sm text-slate-700 leading-relaxed list-disc list-inside">
                    <li>Teneduría de libros contables</li>
                    <li>Preparación de balance anual de presentación</li>
                    <li>Revisiones de contabilidades</li>
                    <li>Preparación de informes de gestión contables</li>
                    <li>Auditorías contables e impositivas integrales o parciales</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="text-xl font-bold tracking-tight text-[#07709b] flex items-center gap-2.5">
                    <Globe className="w-5 h-5" /> Servicios para el Exterior
                  </h4>
                  <ul className="space-y-3 text-sm text-slate-700 leading-relaxed list-disc list-inside">
                    <li>Asistencia en la apertura y mantenimiento de cuentas bancarias para establecimientos del exterior</li>
                    <li>Servicio de oficinas virtuales para establecimientos del exterior</li>
                    <li>Domiciliación</li>
                  </ul>
                </div>
              </div>
            )}

            {activeServiceTab === 'previsional' && (
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="space-y-4">
                  <h4 className="text-xl font-bold tracking-tight text-[#07709b] flex items-center gap-2.5">
                    <Users className="w-5 h-5" /> Departamento Previsional
                  </h4>
                  <ul className="space-y-3 text-sm text-slate-700 leading-relaxed list-disc list-inside">
                    <li>Liquidación de sueldos y jornales</li>
                    <li>Teneduría de libros</li>
                    <li>Inscripciones en registros previsionales</li>
                    <li>Liquidación de sueldos y cargas sociales <strong>(Formulario F931 AFIP DGI)</strong></li>
                    <li>Autónomos, directores y socios gerentes</li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
                  <div>
                    <h5 className="font-bold text-slate-900 text-base mb-2 tracking-tight">Servicios previsionales</h5>
                    <p className="text-sm text-slate-600 leading-relaxed">Liquidación de sueldos, cargas sociales y confección de recibos.</p>
                  </div>
                  <a href="/contacto" className="btn-primary w-full rounded-xl px-6 py-3.5 text-xs uppercase tracking-[0.1em]">
                    Consultar por Depto. Previsional
                  </a>
                </div>
              </div>
            )}

            {activeServiceTab === 'legal' && (
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="space-y-4">
                  <h4 className="text-xl font-bold tracking-tight text-[#07709b] flex items-center gap-2.5">
                    <Scale className="w-5 h-5" /> Departamento Jurídico / Outsourcing
                  </h4>
                  <p className="text-sm font-semibold tracking-wide text-slate-800">Tercerización de liquidaciones impositivas y previsionales</p>
                  <ul className="space-y-3 text-sm text-slate-700 leading-relaxed list-disc list-inside">
                    <li>Calendario impositivo y previsional</li>
                    <li>Liquidación de impuestos nacionales, provinciales y municipales</li>
                    <li>Confección de DDJJ de regímenes de retención y percepción nacionales y provinciales: SICORE y aplicativos de las distintas provincias</li>
                    <li>Confección de DDJJ informativas AFIP DGI</li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
                  <div>
                    <h5 className="font-bold text-slate-900 text-base mb-2 tracking-tight">Outsourcing impositivo y previsional</h5>
                    <p className="text-sm text-slate-600 leading-relaxed">Servicio de tercerización de liquidaciones impositivas y previsionales.</p>
                  </div>
                  <a href="/contacto" className="btn-primary w-full rounded-xl px-6 py-3.5 text-xs uppercase tracking-[0.1em]">
                    Consultar por Outsourcing
                  </a>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* FAQ */}
      <section id="preguntas-frecuentes" className="py-20 bg-slate-50 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#07709b] bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 inline-block">Preguntas frecuentes</span>
            <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-slate-900">Dudas sobre ARCA, ATM y servicios contables</h2>
            <p className="text-sm text-slate-600">Información general para orientar tu consulta. Cada situación requiere revisar el régimen y el período correspondiente.</p>
          </div>
          <div className="space-y-3">
            {[
              { q: '¿Cuándo se realizan las recategorizaciones del Monotributo ante ARCA?', a: 'La recategorización se realiza en los períodos habilitados por ARCA, según los parámetros y la actividad de los últimos meses. Consultá el calendario y los valores vigentes antes de realizar el trámite.' },
              { q: '¿Qué impuestos provinciales administra ATM Mendoza?', a: 'Entre las obligaciones provinciales se encuentra el Impuesto sobre los Ingresos Brutos. El régimen aplicable y las declaraciones dependen de la actividad y la situación fiscal de cada contribuyente.' },
              { q: '¿Qué necesito para dar de alta el Monotributo?', a: 'En general, se requiere CUIT, clave fiscal, datos de actividad y domicilio fiscal, además de la información necesaria para encuadrar correctamente la categoría. El estudio puede revisar tu situación antes del alta.' },
              { q: '¿Cómo se gestionan los sueldos y las cargas sociales?', a: 'El servicio previsional contempla la liquidación de sueldos y jornales, cargas sociales y las presentaciones correspondientes, de acuerdo con la información laboral y las obligaciones de cada empleador.' },
              { q: '¿La atención es presencial y también online?', a: 'El estudio cuenta con oficinas en Centro de Mendoza, Las Heras y Luján de Cuyo. Para coordinar una atención presencial o consultar por atención a distancia, comunicate con el equipo.' },
            ].map((item, index) => (
              <div key={item.q} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index} className="w-full flex items-center justify-between gap-4 p-5 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50">
                  <span>{item.q}</span><span className="text-[#07709b] text-xl leading-none">{openFaq === index ? '−' : '+'}</span>
                </button>
                {openFaq === index && <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{item.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOREIGN COMPANIES HIGHLIGHT SECTION */}
      <section id="extranjeros" className="py-24 bg-[#082b50] text-white relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-emerald-400 bg-emerald-950/80 px-3.5 py-1.5 rounded-md border border-emerald-800 inline-block">
                Área Internacional
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Compañías del Exterior Operando en Argentina</h2>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                Brindamos asistencia en la apertura y mantenimiento de cuentas bancarias, oficinas virtuales y domiciliación para establecimientos del exterior.
              </p>
              <div className="pt-2">
                <a 
                  href="/contacto"
                  className="btn-primary rounded-xl px-8 py-4 text-xs uppercase tracking-[0.12em]"
                >
                  <MessageSquare className="w-4 h-4 fill-current" /> Consultar por Servicios Internacionales
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 bg-slate-800/90 p-8 md:p-10 rounded-2xl border border-slate-700/80 shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-white tracking-tight">Servicios para establecimientos del exterior</h3>
              <ul className="space-y-3.5 text-sm text-slate-300 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <span>Servicio de oficinas virtuales y domiciliación.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <span>Asistencia en apertura y mantenimiento de cuentas bancarias.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <span>Asistencia para establecimientos del exterior.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PROFESSIONALS */}
      <section id="estudio" className="scroll-mt-20 bg-slate-100 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
            <span className="section-eyebrow">El estudio</span>
            <h3 className="mt-5 text-3xl font-semibold tracking-tight text-[var(--brand-navy)] sm:text-4xl">
              Profesionales que acompañan el crecimiento de tu empresa
            </h3>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
              Un equipo con mirada estratégica y compromiso profesional para brindar asesoramiento contable, impositivo y laboral.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
              <div className="grid sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <div className="aspect-[4/5] overflow-hidden bg-slate-200 sm:aspect-auto md:aspect-[4/3] lg:aspect-[4/5]">
                  <img src="/assets/images/marcelo-martinez.webp" alt="Marcelo Martínez, profesional del Estudio Martínez Contable" loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]" />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-7 lg:p-8">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-green)]">Estudio Martínez Contable</span>
                  <h4 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--brand-navy)]">Marcelo Martínez</h4>
                  <p className="mt-4 text-sm leading-7 text-slate-600">Asesoramiento profesional y acompañamiento a empresas en materia contable, impositiva y laboral.</p>
                </div>
              </div>
            </article>
            <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
              <div className="grid sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <div className="aspect-[4/5] overflow-hidden bg-slate-200 sm:aspect-auto md:aspect-[4/3] lg:aspect-[4/5]">
                  <img src="/assets/images/martin-martinez.webp" alt="Martín Martínez, profesional del Estudio Martínez Contable" loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]" />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-7 lg:p-8">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-green)]">Estudio Martínez Contable</span>
                  <h4 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--brand-navy)]">Martín Martínez</h4>
                  <p className="mt-4 text-sm leading-7 text-slate-600">Trabajo cercano y orientación profesional para acompañar las necesidades de cada organización.</p>
                </div>
              </div>
            </article>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h4 className="text-xl font-semibold tracking-tight text-[var(--brand-navy)]">Nuestro objetivo</h4>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Hace ya algunos años que la normativa tributaria argentina es por demás compleja y está sujeta a continuos cambios, por ello cada vez adquiere mayor relevancia su cabal conocimiento y aplicación al incidir la carga fiscal directamente en el resultado de los negocios.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h4 className="text-xl font-semibold tracking-tight text-[var(--brand-navy)]">Nuestro propósito</h4>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                El propósito del estudio es brindar a las empresas un asesoramiento integral en materia impositiva, laboral y contable, a través de un equipo multidisciplinario de profesionales.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h4 className="text-xl font-semibold tracking-tight text-[var(--brand-navy)]">Nuestro enfoque</h4>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Entendemos que cada empresa tiene una problemática y un modelo de negocios que requiere un paquete de servicios a la medida de sus necesidades.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* OFFICES */}
      <section id="sucursales" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#07709b] bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 inline-block">Presencia en Mendoza</span>
            <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-slate-900">Nuestras oficinas</h3>
            <p className="text-sm text-slate-600 max-w-2xl mx-auto">Elegí una oficina para consultar sus datos de contacto y ubicación.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Oficinas">
            {[
              { id: 'centro', label: 'Centro' },
              { id: 'lujan', label: 'Luján de Cuyo' },
              { id: 'las-heras', label: 'Las Heras' },
            ].map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={activeOfficeTab === item.id} onClick={() => setActiveOfficeTab(item.id as typeof activeOfficeTab)} className={`rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${activeOfficeTab === item.id ? 'bg-[#07709b] text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                {item.label}
              </button>
            ))}
          </div>
          {[
            { id: 'centro', name: 'Oficina Centro', address: 'Paso de los Andes 1450, M5500 Mendoza', phone: '+54 9 261 4714 689', tel: '+5492614714689', hours: 'Lun a Vie: 8:30 - 17:00 hs.', query: 'Paso de los Andes 1450, M5500 Mendoza, Argentina' },
            { id: 'lujan', name: 'Oficina Luján de Cuyo', address: 'Ruta Panamericana y calle La Cuesta, Caracoles de Chacras', phone: '+54 9 261 6908 813', tel: '+5492616908813', hours: 'Lun a Vie: 9:00 - 18:00 hs.', query: 'Ruta Panamericana y calle La Cuesta, Caracoles de Chacras, Luján de Cuyo, Mendoza, Argentina' },
            { id: 'las-heras', name: 'Oficina Las Heras', address: 'Av. San Martín 2350, Las Heras, Mendoza', phone: '+54 9 261 4716 160', tel: '+5492614716160', hours: 'Lun a Vie: 8:30 - 16:30 hs.', query: 'Av. San Martín 2350, Las Heras, Mendoza, Argentina' },
          ].filter((item) => item.id === activeOfficeTab).map((item) => (
            <div key={item.id} role="tabpanel" className="grid md:grid-cols-2 gap-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="p-6 md:p-8 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#07709b]">{item.id === 'centro' ? 'Oficina principal' : 'Oficina'}</p>
                  <h4 className="mt-2 text-xl font-bold text-slate-900">{item.name}</h4>
                </div>
                <div className="space-y-4 text-sm text-slate-700">
                  <p className="flex min-w-0 flex-wrap gap-x-3 gap-y-1"><span className="shrink-0 font-semibold text-[#07709b]">Dirección</span><span className="min-w-0 [overflow-wrap:anywhere]">{item.address}</span></p>
                  <p className="flex min-w-0 flex-wrap gap-x-3 gap-y-1"><span className="shrink-0 font-semibold text-[#07709b]">Teléfono</span><a className="min-w-0 [overflow-wrap:anywhere] hover:underline" href={`tel:${item.tel}`}>{item.phone}</a></p>
                  <p className="flex min-w-0 flex-wrap gap-x-3 gap-y-1"><span className="shrink-0 font-semibold text-[#07709b]">Horario</span><span className="min-w-0">{item.hours}</span></p>
                </div>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.query)}`} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg bg-[#07709b] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#05587c]">Cómo llegar</a>
              </div>
              <iframe title={`Mapa de ${item.name}`} src={`https://www.google.com/maps?q=${encodeURIComponent(item.query)}&output=embed`} className="h-72 md:h-full min-h-72 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />

      {/* VENCIMIENTOS ASIDE DRAWER OVERLAY */}
      {vencimientosDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Cerrar panel de vencimientos"
            onClick={() => setVencimientosDrawerOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          />

          {/* Aside Panel */}
          <aside className="absolute inset-y-0 right-0 flex max-w-full pl-10">
            <div className="flex w-[calc(100vw-2.5rem)] max-w-md flex-col bg-white shadow-2xl">
              
              {/* Drawer Header */}
              <div className="bg-[#26272c] text-white p-6 flex items-center justify-between border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#07709b] text-white font-bold rounded flex items-center justify-center">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base tracking-tight">Calendario impositivo y previsional</h3>
                    <p className="text-xs text-slate-400">Consulta de vencimientos aplicables</p>
                  </div>
                </div>
                <button 
                  onClick={() => setVencimientosDrawerOpen(false)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                  aria-label="Cerrar panel"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl text-xs text-blue-900 leading-relaxed">
                  <strong>Información importante:</strong> Las fechas de vencimiento cambian según obligación, período y terminación de CUIT. Consultá los calendarios oficiales de ARCA y ATM Mendoza o contactá al estudio.
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                  <div
                    ref={vencimientosWidgetRef}
                    className="ca-embed min-h-40 w-full"
                    data-widget="vencimientos"
                    aria-label="Calendario de vencimientos impositivos y previsionales"
                  />
                </div>
                
              </div>

              {/* Drawer Footer */}
              <div className="p-6 bg-white border-t border-slate-200 space-y-3">
                <a 
                  href="/contacto"
                  onClick={() => setVencimientosDrawerOpen(false)}
                  className="btn-primary w-full rounded-xl py-3.5 text-xs uppercase tracking-wider"
                >                  Consultar con un Contador
                </a>
              </div>

            </div>
          </aside>
        </div>
      )}



    </div>
  );
}
import React, { useEffect, useRef, useState } from 'react';
import { buildWhatsAppMessage, CONTACT_PHONE_PATTERN, getOfficeWhatsAppNumber } from './lib/contact';
import {
  Scale,
  Calculator,
  Users,
  CheckCircle2,
  MessageSquare,
  Globe,
  Menu,
  X,
  FileText,
  Send,
  Calendar,
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeServiceTab, setActiveServiceTab] = useState<'tributary' | 'accounting' | 'previsional' | 'legal'>('tributary');
  const [vencimientosDrawerOpen, setVencimientosDrawerOpen] = useState(false);
  const vencimientosWidgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-x-widgets]');
    if (existing) return;
    const script = document.createElement('script');
    script.src = 'https://platform.x.com/widgets.js';
    script.async = true;
    script.charset = 'utf-8';
    script.dataset.xWidgets = 'true';
    document.body.appendChild(script);
    return () => {
      // Keep the shared X widget loader available for client-side navigation.
    };
  }, []);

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



  // Form state
  const [clientType, setClientType] = useState('Monotributista');
  const [serviceNeeded, setServiceNeeded] = useState('Impuestos y asesoramiento tributario');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientMessage, setClientMessage] = useState('');
  const [office, setOffice] = useState('Oficina Centro');
  const [activeOfficeTab, setActiveOfficeTab] = useState<'centro' | 'lujan' | 'las-heras'>('centro');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNum = getOfficeWhatsAppNumber(office);
    const text = buildWhatsAppMessage({ name: clientName, phone: clientPhone, clientType, service: serviceNeeded, message: clientMessage, office });
    const url = `https://wa.me/${phoneNum}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };



  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased selection:bg-[#07709b] selection:text-white">
      
      {/* HEADER / NAVIGATION */}
      <header id="fh5co-header" className="fixed top-0 z-50 w-full bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          <a href="#inicio" className="flex items-center gap-2 group">
            <div className="flex flex-col">
              <span className="font-bold text-lg text-black tracking-tight leading-none uppercase">Martínez</span>
              <span className="text-[10px] text-[#07709b] font-bold uppercase tracking-[0.25em] mt-0.5">Contable <em className="text-gray-500 font-normal">Mendoza</em></span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            <a href="#inicio" className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">Inicio</a>
            <a href="#servicios" className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">Servicios</a>
            <a href="#estudio" className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">El Estudio</a>
            <a href="#sucursales" className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">Ubicación</a>
            <a href="/novedades-contables" className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">Novedades</a>
            <a href="#preguntas-frecuentes" className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">FAQ</a>
            <a href="#contacto" className="bg-[#eb212e] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-red-700 transition-all shadow">
              Consultar Ahora
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-black bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              aria-label="Abrir menú de navegación"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-6 py-6 space-y-4 shadow-xl">
            <a href="#inicio" onClick={() => setMobileMenuOpen(false)} className="block text-black font-semibold text-sm uppercase tracking-wider py-1 border-b border-gray-100 pb-2">Inicio</a>
            <a href="#servicios" onClick={() => setMobileMenuOpen(false)} className="block text-black font-semibold text-sm uppercase tracking-wider py-1 border-b border-gray-100 pb-2">Servicios Contables</a>
                        <a href="#estudio" onClick={() => setMobileMenuOpen(false)} className="block text-black font-semibold text-sm uppercase tracking-wider py-1 border-b border-gray-100 pb-2">El Estudio</a>
            <a href="#sucursales" onClick={() => setMobileMenuOpen(false)} className="block text-black font-semibold text-sm uppercase tracking-wider py-1 border-b border-gray-100 pb-2">Oficinas en Mendoza</a>
            <a href="/novedades-contables" onClick={() => setMobileMenuOpen(false)} className="block text-black font-semibold text-sm uppercase tracking-wider py-1 border-b border-gray-100 pb-2">Novedades</a>
            <a href="#preguntas-frecuentes" onClick={() => setMobileMenuOpen(false)} className="block text-black font-semibold text-sm uppercase tracking-wider py-1 border-b border-gray-100 pb-2">Preguntas frecuentes</a>
            <div className="pt-2">
              <a href="#contacto" onClick={() => setMobileMenuOpen(false)} className="block bg-[#eb212e] text-white text-center py-3 rounded-xl font-bold uppercase text-xs tracking-widest shadow">Consultar Ahora</a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="inicio" className="relative text-white pt-32 pb-32 md:py-52 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-5">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#07709b] bg-white/95 px-3.5 py-1.5 rounded-md border border-[#07709b]/40 inline-block shadow">
              Oficinas en Mendoza
            </span>
            
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-white leading-[1.15] drop-shadow-md">
              Estudio Contable Mendoza
            </h1>
            
            <h2 className="text-base sm:text-lg md:text-xl font-medium tracking-wide uppercase text-gray-200 leading-relaxed drop-shadow">
              Servicios impositivos, contables y laborales
            </h2>

            <div className="pt-6 flex flex-col sm:flex-row gap-4">
              <a 
                href="#contacto" 
                className="bg-[#eb212e] hover:bg-red-700 text-white font-bold text-xs tracking-[0.12em] uppercase px-8 py-4 rounded-xl shadow-xl text-center transition-all inline-flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 fill-current" /> Consultar con un Contador
              </a>
              <a href="#servicios" className="border-2 border-white/90 hover:bg-white/20 text-white font-bold text-xs tracking-[0.12em] uppercase px-8 py-4 rounded-xl text-center transition-all inline-flex items-center justify-center gap-2 shadow-lg backdrop-blur-sm">
                <Calendar className="w-4 h-4" /> Ver servicios
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="servicios" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#07709b] bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 inline-block">
              Departamentos Especializados
            </span>
            <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-black relative pb-6 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-[2px] after:bg-[#07709b]">
              Contabilidad para empresas, responsables inscriptos y monotributistas
            </h3>
          </div>

          {/* Department Tab Switcher */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            <button
              onClick={() => setActiveServiceTab('tributary')}
              className={`px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] rounded-xl transition-all ${activeServiceTab === 'tributary' ? 'bg-[#07709b] text-white shadow-md' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
            >
              Depto. Tributario
            </button>
            <button
              onClick={() => setActiveServiceTab('accounting')}
              className={`px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] rounded-xl transition-all ${activeServiceTab === 'accounting' ? 'bg-[#07709b] text-white shadow-md' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
            >
              Depto. Contable & Exterior
            </button>
            <button
              onClick={() => setActiveServiceTab('previsional')}
              className={`px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] rounded-xl transition-all ${activeServiceTab === 'previsional' ? 'bg-[#07709b] text-white shadow-md' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
            >
              Depto. Previsional
            </button>
            <button
              onClick={() => setActiveServiceTab('legal')}
              className={`px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] rounded-xl transition-all ${activeServiceTab === 'legal' ? 'bg-[#07709b] text-white shadow-md' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
            >
              Depto. Jurídico / Outsourcing
            </button>
          </div>

          {/* Service Details Grid */}
          <div className="bg-gray-50/80 border border-gray-200/90 rounded-2xl p-8 md:p-12 shadow-sm">
            
            {activeServiceTab === 'tributary' && (
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="space-y-4">
                  <h4 className="text-xl font-bold tracking-tight text-[#07709b] flex items-center gap-2.5">
                    <FileText className="w-5 h-5" /> Departamento Tributario
                  </h4>
                  <p className="text-sm font-semibold tracking-wide text-gray-800">Soluciones a problemas contables</p>
                  <ul className="space-y-3 text-sm text-gray-700 leading-relaxed list-disc list-inside">
                    <li>Liquidación de impuestos nacionales según los sistemas y formularios vigentes de ARCA</li>
                    <li>Asesoramiento en materia de regímenes de retención</li>
                    <li>Cálculo de anticipos y planificación tributaria</li>
                    <li>Liquidación de impuestos provinciales ATM <strong>(Formulario 5111)</strong></li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-6">
                  <div>
                    <h5 className="font-bold text-black text-base mb-2 tracking-tight">Asesoramiento tributario</h5>
                    <p className="text-sm text-gray-600 leading-relaxed">Asesoramiento en materia impositiva nacional y provincial.</p>
                  </div>
                  <a href="#contacto" className="bg-[#eb212e] text-white font-bold text-xs tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl text-center shadow hover:bg-red-700 transition-all">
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
                  <p className="text-sm font-semibold tracking-wide text-gray-800">Servicios contables y comerciales</p>
                  <ul className="space-y-3 text-sm text-gray-700 leading-relaxed list-disc list-inside">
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
                  <ul className="space-y-3 text-sm text-gray-700 leading-relaxed list-disc list-inside">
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
                  <ul className="space-y-3 text-sm text-gray-700 leading-relaxed list-disc list-inside">
                    <li>Liquidación de sueldos y jornales</li>
                    <li>Teneduría de libros</li>
                    <li>Inscripciones en registros previsionales</li>
                    <li>Liquidación de sueldos y cargas sociales <strong>(Formulario F931 AFIP DGI)</strong></li>
                    <li>Autónomos, directores y socios gerentes</li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-6">
                  <div>
                    <h5 className="font-bold text-black text-base mb-2 tracking-tight">Servicios previsionales</h5>
                    <p className="text-sm text-gray-600 leading-relaxed">Liquidación de sueldos, cargas sociales y confección de recibos.</p>
                  </div>
                  <a href="#contacto" className="bg-[#eb212e] text-white font-bold text-xs tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl text-center shadow hover:bg-red-700 transition-all">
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
                  <p className="text-sm font-semibold tracking-wide text-gray-800">Tercerización de liquidaciones impositivas y previsionales</p>
                  <ul className="space-y-3 text-sm text-gray-700 leading-relaxed list-disc list-inside">
                    <li>Calendario impositivo y previsional</li>
                    <li>Liquidación de impuestos nacionales, provinciales y municipales</li>
                    <li>Confección de DDJJ de regímenes de retención y percepción nacionales y provinciales: SICORE y aplicativos de las distintas provincias</li>
                    <li>Confección de DDJJ informativas AFIP DGI</li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-6">
                  <div>
                    <h5 className="font-bold text-black text-base mb-2 tracking-tight">Outsourcing impositivo y previsional</h5>
                    <p className="text-sm text-gray-600 leading-relaxed">Servicio de tercerización de liquidaciones impositivas y previsionales.</p>
                  </div>
                  <a href="#contacto" className="bg-[#eb212e] text-white font-bold text-xs tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl text-center shadow hover:bg-red-700 transition-all">
                    Consultar por Outsourcing
                  </a>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* X TIMELINE */}
      <section id="novedades" className="py-20 bg-slate-50 scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#07709b] bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 inline-block">Actualidad del estudio</span>
            <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-slate-900">Novedades impositivas y contables</h2>
            <p className="text-sm text-slate-600 max-w-2xl mx-auto">Publicaciones recientes de Martínez Contable en X.</p>
          </div>
          <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-3 sm:p-5 shadow-sm">
            <a
              className="twitter-timeline"
              data-height="560"
              data-theme="light"
              data-dnt="true"
              href="https://x.com/martcontable"
            >
              Publicaciones de @martcontable
            </a>
            <p className="mt-3 text-center text-xs text-slate-500">
              <a href="https://x.com/martcontable" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#07709b] hover:underline">Seguir a @martcontable en X</a>
            </p>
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

      {/* GOOGLE REVIEWS */}
      <section id="resenas" className="py-16 bg-[#07709b] text-white scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-white/80">Opiniones en Google</span>
          <h2 className="text-2xl sm:text-3xl font-semibold">Reseñas de clientes</h2>
          <div className="inline-flex flex-col items-center rounded-2xl bg-slate-900/20 border border-white/15 px-10 py-7">
            <div className="text-3xl font-bold">5,0 <span className="text-amber-300 text-2xl">★★★★★</span></div>
            <p className="mt-1 text-sm text-white/85">Calificación publicada · 5 reseñas</p>
            <a href="https://www.google.com/maps/place/Estudio+Contable+Mart%C3%ADnez/@-32.8830232,-68.8588361,17z/data=!3m1!4b1!4m6!3m5!1s0x967e09c8b312e64f:0x88a063a60ef6a053!8m2!3d-32.8830232!4d-68.8588361!16s%2Fg%2F11l2p4kksq?hl=es-419" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#07709b] hover:bg-slate-100">Ver reseñas en Google</a>
          </div>
          <p className="text-xs text-white/75">La puntuación y la cantidad de opiniones pueden cambiar. Consultá Google para ver las reseñas originales y su actualización.</p>
        </div>
      </section>


      <section className="py-16 bg-[#07709b] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-white/80">Testimonio</span>
          <h2 className="text-2xl font-semibold">La experiencia de nuestros clientes</h2>
          <blockquote className="rounded-2xl bg-slate-900/20 border border-white/15 p-8 shadow-sm">
            <p className="text-base leading-relaxed">“Muy profesionales, atentos y siempre actualizados con las normativas de AFIP y ATM. Brindan una tranquilidad enorme a las empresas.”</p>
            <footer className="mt-5 text-sm font-semibold">Alejandro Martínez</footer>
            <p className="mt-1 text-xs text-white/75">Cliente del estudio</p>
          </blockquote>
        </div>
      </section>

      {/* FOREIGN COMPANIES HIGHLIGHT SECTION */}
      <section id="extranjeros" className="py-24 bg-slate-900 text-white relative scroll-mt-20">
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
                  href="#contacto"
                  className="bg-[#eb212e] text-white font-bold text-xs tracking-[0.12em] uppercase px-8 py-4 rounded-xl inline-flex items-center gap-2 hover:bg-red-700 transition-all shadow-lg"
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

      {/* ABOUT US SECTION WITH TEAM PHOTO */}
      <section id="estudio" className="py-24 bg-[#ebecf0] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#07709b] bg-blue-100/60 px-3.5 py-1.5 rounded-full border border-blue-200 inline-block">
              Institucional
            </span>
            <h3 className="text-2xl md:text-3xl font-normal tracking-tight text-black relative pb-6 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-[2px] after:bg-[#07709b]">
              Estudio Martínez Contable
            </h3>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-8 text-gray-800">
              <div className="bg-white/90 p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <h4 className="font-bold text-[#07709b] uppercase text-xs tracking-[0.15em]">Nuestro objetivo</h4>
                <p className="text-sm leading-relaxed text-gray-700">Hace ya algunos años que la normativa tributaria argentina es por demás compleja y está sujeta a continuos cambios, por ello cada vez adquiere mayor relevancia su cabal conocimiento y aplicación al incidir la carga fiscal directamente en el resultado de los negocios.</p>
              </div>

              <div className="bg-white/90 p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <h4 className="font-bold text-[#07709b] uppercase text-xs tracking-[0.15em]">Nuestro propósito</h4>
                <p className="text-sm leading-relaxed text-gray-700">El propósito del estudio es brindar a las empresas un asesoramiento integral en materia impositiva, laboral y contable, a través de un equipo multidisciplinario de profesionales.</p>
              </div>

              <div className="bg-white/90 p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <h4 className="font-bold text-[#07709b] uppercase text-xs tracking-[0.15em]">Nuestro enfoque</h4>
                <p className="text-sm leading-relaxed text-gray-700">Entendemos que cada empresa tiene una problemática y un modelo de negocios que requiere un paquete de servicios a la medida de sus necesidades.</p>
              </div>
            </div>

            {/* Right Column: Professional Team Photo */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
                  alt="Imagen ilustrativa de un entorno de trabajo profesional" 
                  className="w-full h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-blue-400 mb-1">Enfoque multidisciplinario</span>
                  <h4 className="text-xl font-bold tracking-tight mb-2">Asesoramiento integral</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">Asesoramiento en materia impositiva, laboral y contable.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* OFFICES */}
      <section id="sucursales" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#07709b] bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 inline-block">Presencia en Mendoza</span>
            <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-black">Nuestras oficinas</h3>
            <p className="text-sm text-gray-600 max-w-2xl mx-auto">Elegí una oficina para consultar sus datos de contacto y ubicación.</p>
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
                  <p className="flex gap-3"><span className="font-semibold text-[#07709b]">Dirección</span><span>{item.address}</span></p>
                  <p className="flex gap-3"><span className="font-semibold text-[#07709b]">Teléfono</span><a className="hover:underline" href={`tel:${item.tel}`}>{item.phone}</a></p>
                  <p className="flex gap-3"><span className="font-semibold text-[#07709b]">Horario</span><span>{item.hours}</span></p>
                </div>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.query)}`} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg bg-[#07709b] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#05587c]">Cómo llegar</a>
              </div>
              <iframe title={`Mapa de ${item.name}`} src={`https://www.google.com/maps?q=${encodeURIComponent(item.query)}&output=embed`} className="h-72 md:h-full min-h-72 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section id="contacto" className="py-24 bg-slate-900 text-white scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-800/95 border border-slate-700 p-8 md:p-12 rounded-2xl shadow-2xl space-y-6">
            <div className="text-center space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-emerald-400 bg-emerald-950/80 px-3.5 py-1.5 rounded-md border border-emerald-800 inline-block">Atención Directa</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Formulario de Contacto y Consulta</h3>
              <p className="text-slate-300 text-sm max-w-lg mx-auto leading-relaxed">Completá tus datos para enviar una consulta al Estudio Martínez Contable.</p>
            </div>

            <form onSubmit={handleWhatsAppSubmit} className="space-y-5 pt-2">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Nombre / Empresa</label>
                  <input 
                    id="contact-name"
                    type="text" 
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Ej. Juan Pérez"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-white text-sm focus:outline-none focus:border-blue-500 placeholder:text-slate-600"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Teléfono / WhatsApp</label>
                  <input 
                    id="contact-phone"
                    type="tel" 
                    required
                    minLength={8}
                    maxLength={20}
                    pattern={CONTACT_PHONE_PATTERN}
                    autoComplete="tel"
                    placeholder="261..."
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-white text-sm focus:outline-none focus:border-blue-500 placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-client-type" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Perfil Fiscal</label>
                  <select
                    id="contact-client-type"
                    value={clientType} 
                    onChange={(e) => setClientType(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-white text-sm focus:outline-none focus:border-blue-500"
                  >
                    <option value="Monotributista">Monotributista</option>
                    <option value="Responsable Inscripto">Responsable Inscripto</option>
                    <option value="PyME / Sociedad">PyME / Sociedad</option>
                    <option value="Empresa del Exterior">Empresa del Exterior</option>
                  </select>
                </div>
                <div className="flex flex-col justify-end">
                  <label htmlFor="contact-office" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Oficina de referencia</label>
                  <select id="contact-office" value={office} onChange={(e) => setOffice(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-white text-sm focus:outline-none focus:border-blue-500">
                    <option value="Oficina Centro">Oficina Centro</option>
                    <option value="Oficina Las Heras">Oficina Las Heras</option>
                    <option value="Oficina Luján de Cuyo">Oficina Luján de Cuyo</option>
                  </select>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Servicio que necesitás</label>
                  <select id="contact-service" value={serviceNeeded} onChange={(e) => setServiceNeeded(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-white text-sm focus:outline-none focus:border-blue-500">
                    <option value="Impuestos y asesoramiento tributario">Impuestos y asesoramiento tributario</option>
                    <option value="Contabilidad, balances y auditorías">Contabilidad, balances y auditorías</option>
                    <option value="Sueldos y cargas sociales">Sueldos y cargas sociales</option>
                    <option value="Outsourcing impositivo y previsional">Outsourcing impositivo y previsional</option>
                    <option value="Otro servicio">Otro servicio</option>
                  </select>
                </div>
                <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Detalle de tu Consulta</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  maxLength={1000}
                  placeholder="¿Cómo podemos ayudarte con tu contabilidad o impuestos?"
                  value={clientMessage}
                  onChange={(e) => setClientMessage(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-white text-sm focus:outline-none focus:border-blue-500 resize-none placeholder:text-slate-600"
                ></textarea>
                <p className="text-xs text-slate-400 text-right">{clientMessage.length}/1000 caracteres</p>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#eb212e] hover:bg-red-700 text-white font-bold py-4 rounded-xl text-xs tracking-[0.12em] uppercase transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="w-4 h-4" /> Enviar Consulta Directa por WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="fh5co-footer" className="bg-[#26272c] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="font-bold text-white tracking-tight">Estudio Martínez Contable</span>
            </div>
            
            {/* Footer links: Expanded Sitemap Pages + Vencimientos */}
            <div className="text-center text-sm text-gray-400 space-y-1">
              <p className="flex flex-wrap justify-center gap-2 items-center">
<a href="#estudio" className="text-gray-300 hover:text-white transition-colors">Estudio Martínez Contable</a>
              </p>
              <p className="pt-1">
                <button 
                  onClick={() => setVencimientosDrawerOpen(true)} 
                  className="text-blue-400 hover:text-blue-300 underline font-semibold text-xs tracking-wide bg-transparent border-none cursor-pointer p-0 inline-flex items-center gap-1"
                >
                  Consultar calendario impositivo y previsional
                </button>
              </p>
            </div>

          </div>

          <div className="copy-right text-xs text-gray-500 text-center pt-6 border-t border-gray-900">
            <p>© {new Date().getFullYear()} Estudio Martínez Contable. Todos los derechos reservados.</p>
          </div>

        </div>
      </footer>

      {/* VENCIMIENTOS ASIDE DRAWER OVERLAY */}
      {vencimientosDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div 
            onClick={() => setVencimientosDrawerOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          ></div>

          {/* Aside Panel */}
          <aside className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
              
              {/* Drawer Header */}
              <div className="bg-[#26272c] text-white p-6 flex items-center justify-between border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#07709b] text-white font-bold rounded flex items-center justify-center">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base tracking-tight">Calendario impositivo y previsional</h3>
                    <p className="text-xs text-gray-400">Consulta de vencimientos aplicables</p>
                  </div>
                </div>
                <button 
                  onClick={() => setVencimientosDrawerOpen(false)}
                  className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
                  aria-label="Cerrar panel"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl text-xs text-blue-900 leading-relaxed">
                  <strong>Información importante:</strong> Las fechas de vencimiento cambian según obligación, período y terminación de CUIT. Consultá los calendarios oficiales de ARCA y ATM Mendoza o contactá al estudio.
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-3 sm:p-4">
                  <div
                    ref={vencimientosWidgetRef}
                    className="ca-embed min-h-40 w-full"
                    data-widget="vencimientos"
                    aria-label="Calendario de vencimientos impositivos y previsionales"
                  />
                </div>
                
              </div>

              {/* Drawer Footer */}
              <div className="p-6 bg-white border-t border-gray-200 space-y-3">
                <a 
                  href="#contacto"
                  onClick={() => setVencimientosDrawerOpen(false)}
                  className="w-full bg-[#eb212e] hover:bg-red-700 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider text-center block shadow transition-all"
                >                  Consultar con un Contador
                </a>
              </div>

            </div>
          </aside>
        </div>
      )}

      {/* FLOATING WHATSAPP BUTTON */}
      <div className="fixed bottom-6 right-6 z-40">
        <a 
          href="https://wa.link/y585i5"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600 hover:bg-emerald-500 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 group relative"
          aria-label="Chatear por WhatsApp"
        >
          <MessageSquare className="w-7 h-7 fill-current" />
          <span className="absolute right-full mr-3 bg-black text-white text-xs font-medium px-3 py-1.5 rounded shadow whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            ¡Chateá con un contador!
          </span>
        </a>
      </div>

    </div>
  );
}
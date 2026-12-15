import React, { useState, useEffect } from 'react';
import { buildWhatsAppMessage } from './lib/contact';
import { 
  Building2, 
  Phone, 
  MapPin, 
  Mail, 
  Scale, 
  Calculator, 
  Users, 
  CheckCircle2, 
  MessageSquare, 
  Clock, 
  ShieldCheck, 
  Globe, 
  ChevronRight, 
  Menu, 
  X, 
  ExternalLink, 
  FileText, 
  Briefcase, 
  ArrowRight, 
  Star, 
  Award, 
  HelpCircle,
  Send,
  Quote,
  ChevronDown,
  Calendar,
  AlertCircle
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedOffice, setSelectedOffice] = useState<'centro' | 'lujan' | 'lasheras'>('lujan');
  const [activeServiceTab, setActiveServiceTab] = useState<'tributary' | 'accounting' | 'previsional' | 'legal'>('tributary');
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [vencimientosDrawerOpen, setVencimientosDrawerOpen] = useState(false);
  const [currentRoute, setCurrentRoute] = useState<'home' | 'lujan' | 'lasheras' | 'mendoza'>('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#servicios-contables-lujan') {
        setCurrentRoute('lujan');
        setSelectedOffice('lujan');
      } else if (hash === '#servicios-contables-lasheras') {
        setCurrentRoute('lasheras');
        setSelectedOffice('lasheras');
      } else if (hash === '#estudio-contable-mendoza') {
        setCurrentRoute('mendoza');
        setSelectedOffice('centro');
      } else {
        setCurrentRoute('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (vencimientosDrawerOpen) {
      if (!document.getElementById('ca-embed-script')) {
        const script = document.createElement('script');
        script.id = 'ca-embed-script';
        script.src = 'https://contadoresargentinos.com.ar/embed.js';
        script.async = true;
        document.body.appendChild(script);
      }
    }
  }, [vencimientosDrawerOpen]);

  // Testimonial slider state
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "Excelente estudio contable en Mendoza. Muy profesionales, atentos y siempre actualizados con todas las normativas de AFIP y ATM. Brindan una tranquilidad enorme a las empresas.",
      author: "Alejandro Martínez",
      role: "Cliente Verificado en Google Maps",
      location: "Ciudad de Mendoza"
    },
    {
      quote: "Impecable la atención y el asesoramiento impositivo. Resolvieron todas nuestras dudas sobre recategorizaciones y monotributo con una rapidez y claridad destacables.",
      author: "María Eugenia Silva",
      role: "Cliente Verificado en Google Maps",
      location: "Luján de Cuyo, Mendoza"
    },
    {
      quote: "Un equipo de contadores sumamente confiable y responsable. Destaco su predisposición y la calidez humana en cada consulta presencial y online.",
      author: "Federico Rossi",
      role: "Cliente Verificado en Google Maps",
      location: "Las Heras, Mendoza"
    }
  ];

  const deadlines = [
    {
      organism: "ARCA (Ex AFIP)",
      tax: "Monotributo - Cuota Mensual",
      dueDate: "Vencimiento según terminación de CUIT (Días 20 al 22)",
      badge: "Nacional"
    },
    {
      organism: "ATM Mendoza",
      tax: "Ingresos Brutos - Régimen General / Directo",
      dueDate: "Del 12 al 18 del corriente mes según dígito verificador",
      badge: "Provincial"
    },
    {
      organism: "ARCA",
      tax: "Declaración Jurada IVA (F.2002)",
      dueDate: "Del 18 al 22 según terminación de CUIT",
      badge: "Nacional"
    },
    {
      organism: "ARCA",
      tax: "Cargas Sociales y F.931 (LSD)",
      dueDate: "Vencimiento habitual hasta el día 12 del mes posterior",
      badge: "Previsional"
    }
  ];

  const faqs = [
    {
      q: "¿Cuándo se realizan las recategorizaciones de Monotributo ante ARCA (ex AFIP)?",
      a: "Las recategorizaciones del Monotributo son semestrales y obligatorias. Se deben realizar en los meses de enero y julio de cada año, evaluando los ingresos brutos, alquileres devengados y consumo de energía eléctrica de los últimos 12 meses."
    },
    {
      q: "¿Cómo inciden los impuestos provinciales de ATM en Mendoza para comercios y empresas?",
      a: "La Administración Tributaria Mendoza (ATM) grava los ingresos brutos obtenidos en la provincia. Dependiendo de la actividad, se tributa por régimen general, directo o Convenio Multilateral, requiriendo declaraciones juradas mensuales (Formulario 5111)."
    },
    {
      q: "¿Qué documentación y requisitos exige ARCA para dar de alta el Monotributo?",
      a: "Se requiere DNI actualizado, Clave Fiscal nivel 3 (obtenida con aplicación Mi AFIP o presencial en dependencia), constituir Domicilio Fiscal Electrónico y declarar la actividad económica y punto de venta para factura electrónica."
    },
    {
      q: "¿Cómo se gestiona la liquidación de sueldos y cargas sociales (Formulario F931)?",
      a: "Se realiza a través del Libro de Sueldos Digital de ARCA, cruzando los recibos de haberes del personal con las retenciones y aportes previsionales correspondientes según los convenios colectivos aplicables en la provincia."
    },
    {
      q: "¿Atienden de forma presencial en Mendoza y de manera online?",
      a: "Sí, atendemos en nuestras 3 oficinas físicas (Ciudad Centro, Luján de Cuyo y Las Heras) con turnos presenciales y también brindamos asesoramiento 100% digital para clientes de toda la provincia y empresas extranjeras."
    }
  ];

  // Form state
  const [clientType, setClientType] = useState('Monotributista');
  const [serviceNeeded, setServiceNeeded] = useState('Impuestos y asesoramiento tributario');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientMessage, setClientMessage] = useState('');

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNum = selectedOffice === 'centro' ? '5492614714689' : selectedOffice === 'lujan' ? '5492616908813' : '5492614716160';
    const text = buildWhatsAppMessage({ name: clientName, phone: clientPhone, clientType, service: serviceNeeded, message: clientMessage, office: offices[selectedOffice].name });
    const url = `https://wa.me/${phoneNum}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const offices = {
    centro: {
      name: "Oficina Centro",
      address: "Belgrano 320, 1º Piso, Ciudad, Mendoza",
      phone: "+54 9 261 4714 689",
      telLink: "tel:2614714689",
      waLink: "https://wa.me/5492614714689?text=Hola,%20me%20contacto%20desde%20la%20web%20para%20la%20Oficina%20Centro.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3350.043799893868!2d-68.85163779999999!3d-32.8970102!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e09c8b312e64f%3A0x88a063a60ef6a053!2sMart%C3%ADnez%20Contable%20Centro!5e0!3m2!1ses!2sar!4v1699321295611!5m2!1ses!2sar",
      hours: "Lun a Vie: 8:30 - 17:00 hs"
    },
    lujan: {
      name: "Oficina Luján de Cuyo",
      address: "Ruta Panamericana y calle La Cuesta, Caracoles de Chacras",
      phone: "+54 9 261 6908 813",
      telLink: "tel:2616908813",
      waLink: "https://wa.me/5492616908813?text=Hola,%20me%20contacto%20desde%20la%20web%20para%20la%20Oficina%20Luján.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3347.3216369363054!2d-68.8779425969773!3d-32.96891507866051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0!2s0x0!2zMzLCsDU4JzA4LjIiUyA2OMKwNTInMzUuMSJX!5e0!3m2!1ses!2sar!4v1631988768867!5m2!1ses!2sar",
      hours: "Lun a Vie: 9:00 - 18:00 hs"
    },
    lasheras: {
      name: "Oficina Las Heras",
      address: "Av. San Martín 2350, Las Heras, Mendoza",
      phone: "+54 9 261 4716 160",
      telLink: "tel:2614716160",
      waLink: "https://wa.me/5492614716160?text=Hola,%20me%20contacto%20desde%20la%20web%20para%20la%20Oficina%20Las%20Heras.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3352.102559860992!2d-68.83658432323547!3d-32.842536073636396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e08a1f8079dc9%3A0x14325c418699a744!2sAv.%20San%20Mart%C3%ADn%202350%2C%20M5539%20Las%20Heras%2C%20Mendoza!5e0!3m2!1ses-419!2sar!4v1699321121958!5m2!1ses-419!2sar",
      hours: "Lun a Vie: 8:30 - 16:30 hs"
    }
  };

  if (currentRoute === 'mendoza') {
    return (
      <div className="min-h-screen bg-white text-black font-sans antialiased selection:bg-[#07709b] selection:text-white">
        <header className="fixed top-0 z-50 w-full bg-white shadow-sm border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <a href="#" onClick={(e) => { e.preventDefault(); window.location.hash = ''; setCurrentRoute('home'); }} className="flex items-center gap-2">
              <span className="font-bold text-lg text-black uppercase tracking-tight">Estudio Martínez <span className="text-[#07709b]">Contable Mendoza</span></span>
            </a>
            <nav className="hidden lg:flex items-center gap-7">
              <a href="#" onClick={(e) => { e.preventDefault(); window.location.hash = ''; setCurrentRoute('home'); }} className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">Volver al Inicio</a>
              <a href="#contacto-oficina" className="bg-[#eb212e] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-red-700 transition-all shadow">Contacto Casa Matriz</a>
            </nav>
          </div>
        </header>

        <section className="pt-32 pb-20 bg-gradient-to-b from-slate-900 to-[#07709b] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20 text-xs font-semibold uppercase tracking-wider">
              <Building2 className="w-4 h-4 text-emerald-400" /> Casa Matriz • Ciudad de Mendoza
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Estudio Contable en Mendoza Capital
            </h1>
            <p className="text-blue-100 text-lg max-w-3xl leading-relaxed">
              Asesoramiento fiscal estratégico, contabilidad corporativa y auditorías integrales para PyMEs, sociedades y profesionales en el centro de Mendoza. Respaldo profesional CPCE.
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-[#07709b] rounded-xl flex items-center justify-center font-bold text-xl">01</div>
                <h3 className="text-lg font-bold text-black tracking-tight">Impuestos Nacionales y Provinciales</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Liquidación integral de IVA, Ganancias, Bienes Personales ante ARCA y regímenes de ATM Mendoza (Ingresos Brutos y Convenio Multilateral).</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-[#07709b] rounded-xl flex items-center justify-center font-bold text-xl">02</div>
                <h3 className="text-lg font-bold text-black tracking-tight">Auditoría y Balances</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Confección de estados contables, certificaciones de ingresos y auditorías financieras firmadas por profesionales matriculados.</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-[#07709b] rounded-xl flex items-center justify-center font-bold text-xl">03</div>
                <h3 className="text-lg font-bold text-black tracking-tight">Outsourcing & Sueldos</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Tercerización de liquidación de haberes (Libro de Sueldos Digital ARCA) y cargas sociales para empresas de cualquier dimensión.</p>
              </div>
            </div>

            <div id="contacto-oficina" className="bg-slate-900 text-white p-8 md:p-12 rounded-3xl grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#07709b] bg-blue-950 px-3 py-1 rounded">Oficina Casa Matriz</span>
                <h2 className="text-3xl font-bold tracking-tight">Atención Presencial en Ciudad</h2>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Visítanos en nuestra sede central o agendar una consulta directa con nuestros contadores especializados.
                </p>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center gap-3"><MapPin className="w-5 h-5 text-[#07709b]" /> {offices.centro.address}</li>
                  <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-[#07709b]" /> {offices.centro.phone}</li>
                  <li className="flex items-center gap-3"><Clock className="w-5 h-5 text-[#07709b]" /> {offices.centro.hours}</li>
                </ul>
                <div className="pt-2">
                  <a href={offices.centro.waLink} target="_blank" rel="noopener noreferrer" className="bg-[#eb212e] hover:bg-red-700 text-white font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow transition-all">
                    <MessageSquare className="w-4 h-4" /> Consultar por WhatsApp (Centro)
                  </a>
                </div>
              </div>
              <div className="h-72 rounded-2xl overflow-hidden border border-slate-700">
                <iframe src={offices.centro.mapEmbed} className="w-full h-full border-0" title="Mapa Oficina Centro" loading="lazy"></iframe>
              </div>
            </div>
          </div>
        </section>

        <footer id="fh5co-footer" className="bg-[#26272c] text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div>
                <a href="https://cpcemza.org.ar/" target="_blank" rel="noopener noreferrer" className="inline-block hover:opacity-85 transition-opacity">
                  <img src="https://www.martinezcontable.com.ar/images/consejo-profesional-ciencias-economicas.webp" alt="CPCE Mendoza" className="h-10 w-auto object-contain filter brightness-0 invert" />
                </a>
              </div>
              <div className="text-center text-sm text-gray-400 space-y-1">
                <p className="flex flex-wrap justify-center gap-2 items-center">
                  <a href="#estudio-contable-mendoza" onClick={() => setCurrentRoute('mendoza')} className="text-gray-300 hover:text-white transition-colors">Estudio Contable Mendoza</a> • 
                  <a href="#servicios-contables-lujan" onClick={() => setCurrentRoute('lujan')} className="text-gray-300 hover:text-white transition-colors">Servicios Luján</a> • 
                  <a href="#servicios-contables-lasheras" onClick={() => setCurrentRoute('lasheras')} className="text-gray-300 hover:text-white transition-colors">Servicios Las Heras</a>
                </p>
                <p className="pt-1">
                  <button onClick={() => setVencimientosDrawerOpen(true)} className="text-blue-400 hover:text-blue-300 underline font-semibold text-xs tracking-wide bg-transparent border-none cursor-pointer p-0 inline-flex items-center gap-1">
                    📅 Ver Vencimientos del Mes (ARCA / ATM)
                  </button>
                </p>
              </div>
              <div className="text-right flex justify-end gap-3">
                <a href="https://twitter.com/@martcontable" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-[#07709b] rounded flex items-center justify-center text-white transition-colors"><span className="font-bold text-sm">X</span></a>
                <a href="https://ar.linkedin.com/in/marcelo-martinez-99051040" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-[#07709b] rounded flex items-center justify-center text-white transition-colors"><span className="font-bold text-sm">in</span></a>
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
            <div 
              onClick={() => setVencimientosDrawerOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            ></div>
            <aside className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
                <div className="bg-[#26272c] text-white p-6 flex items-center justify-between border-b border-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#07709b] text-white font-bold rounded flex items-center justify-center">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base tracking-tight">Calendario Fiscal ARCA / ATM</h3>
                      <p className="text-xs text-gray-400">Vencimientos del Mes en Curso</p>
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

                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl text-xs text-blue-900 leading-relaxed">
                    💡 <strong>Nota importante:</strong> Los vencimientos detallados a continuación corresponden al cronograma general de ARCA y ATM Mendoza según terminación de CUIT.
                  </div>

                  <div className="ca-embed" data-widget="vencimientos"></div>

                  {deadlines.map((item, idx) => (
                    <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#07709b] bg-blue-50 px-2.5 py-1 rounded">
                          {item.organism}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          {item.badge}
                        </span>
                      </div>
                      <h4 className="font-bold text-black text-sm tracking-tight">{item.tax}</h4>
                      <div className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                        <Calendar className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item.dueDate}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-white border-t border-gray-200 space-y-3">
                  <a 
                    href="#contacto-oficina"
                    onClick={() => setVencimientosDrawerOpen(false)}
                    className="w-full bg-[#eb212e] hover:bg-red-700 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider text-center block shadow transition-all"
                  >
                    Consultar con un Contador
                  </a>
                </div>
              </div>
            </aside>
          </div>
        )}

        <div className="fixed bottom-6 right-6 z-40">
          <a 
            href="https://wa.me/5492616908813?text=Hola,%20me%20contacto%20desde%20la%20web%20oficial."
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

  if (currentRoute === 'lujan') {
    return (
      <div className="min-h-screen bg-white text-black font-sans antialiased selection:bg-[#07709b] selection:text-white">
        <header className="fixed top-0 z-50 w-full bg-white shadow-sm border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <a href="#" onClick={(e) => { e.preventDefault(); window.location.hash = ''; setCurrentRoute('home'); }} className="flex items-center gap-2">
              <span className="font-bold text-lg text-black uppercase tracking-tight">Estudio Martínez <span className="text-[#07709b]">Contable Luján</span></span>
            </a>
            <nav className="hidden lg:flex items-center gap-7">
              <a href="#" onClick={(e) => { e.preventDefault(); window.location.hash = ''; setCurrentRoute('home'); }} className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">Volver al Inicio</a>
              <a href="#contacto-oficina" className="bg-[#eb212e] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-red-700 transition-all shadow">Contacto Luján</a>
            </nav>
          </div>
        </header>

        <section className="pt-32 pb-20 bg-gradient-to-b from-slate-900 to-[#07709b] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20 text-xs font-semibold uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-emerald-400" /> Luján de Cuyo • Chacras de Coria
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Servicios Contables en Luján de Cuyo
            </h1>
            <p className="text-blue-100 text-lg max-w-3xl leading-relaxed">
              Asesoramiento impositivo y contable especializado para bodegas, proyectos vitivinícolas, desarrollos inmobiliarios, turismo y PyMEs en Luján y Chacras de Coria.
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-[#07709b] rounded-xl flex items-center justify-center font-bold text-xl">01</div>
                <h3 className="text-lg font-bold text-black tracking-tight">Sector Vitivinícola y Bodegas</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Control de trazabilidad fiscal, impuestos internos, regímenes vitivinícolas y costos de producción para bodegas de Cuyo.</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-[#07709b] rounded-xl flex items-center justify-center font-bold text-xl">02</div>
                <h3 className="text-lg font-bold text-black tracking-tight">Turismo y Hotelería</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Gestión contable y liquidación impositiva para posadas, viñedos turísticos, gastronómicos y alojamientos en Luján.</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-[#07709b] rounded-xl flex items-center justify-center font-bold text-xl">03</div>
                <h3 className="text-lg font-bold text-black tracking-tight">Monotributo y PyMEs</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Recategorizaciones semestrales ARCA, inscripción en ATM Mendoza y planificación tributaria para profesionales y comercios locales.</p>
              </div>
            </div>

            <div id="contacto-oficina" className="bg-slate-900 text-white p-8 md:p-12 rounded-3xl grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#07709b] bg-blue-950 px-3 py-1 rounded">Oficina Luján de Cuyo</span>
                <h2 className="text-3xl font-bold tracking-tight">Atención en Chacras de Coria</h2>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Visítanos en nuestra sucursal de Ruta Panamericana o contáctanos por WhatsApp para una rápida atención.
                </p>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center gap-3"><MapPin className="w-5 h-5 text-[#07709b]" /> {offices.lujan.address}</li>
                  <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-[#07709b]" /> {offices.lujan.phone}</li>
                  <li className="flex items-center gap-3"><Clock className="w-5 h-5 text-[#07709b]" /> {offices.lujan.hours}</li>
                </ul>
                <div className="pt-2">
                  <a href={offices.lujan.waLink} target="_blank" rel="noopener noreferrer" className="bg-[#eb212e] hover:bg-red-700 text-white font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow transition-all">
                    <MessageSquare className="w-4 h-4" /> Consultar por WhatsApp (Luján)
                  </a>
                </div>
              </div>
              <div className="h-72 rounded-2xl overflow-hidden border border-slate-700">
                <iframe src={offices.lujan.mapEmbed} className="w-full h-full border-0" title="Mapa Oficina Luján" loading="lazy"></iframe>
              </div>
            </div>
          </div>
        </section>

        <footer id="fh5co-footer" className="bg-[#26272c] text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div>
                <a href="https://cpcemza.org.ar/" target="_blank" rel="noopener noreferrer" className="inline-block hover:opacity-85 transition-opacity">
                  <img src="https://www.martinezcontable.com.ar/images/consejo-profesional-ciencias-economicas.webp" alt="CPCE Mendoza" className="h-10 w-auto object-contain filter brightness-0 invert" />
                </a>
              </div>
              <div className="text-center text-sm text-gray-400 space-y-1">
                <p className="flex flex-wrap justify-center gap-2 items-center">
                  <a href="#estudio-contable-mendoza" onClick={() => setCurrentRoute('mendoza')} className="text-gray-300 hover:text-white transition-colors">Estudio Contable Mendoza</a> • 
                  <a href="#servicios-contables-lujan" onClick={() => setCurrentRoute('lujan')} className="text-gray-300 hover:text-white transition-colors">Servicios Luján</a> • 
                  <a href="#servicios-contables-lasheras" onClick={() => setCurrentRoute('lasheras')} className="text-gray-300 hover:text-white transition-colors">Servicios Las Heras</a>
                </p>
                <p className="pt-1">
                  <button onClick={() => setVencimientosDrawerOpen(true)} className="text-blue-400 hover:text-blue-300 underline font-semibold text-xs tracking-wide bg-transparent border-none cursor-pointer p-0 inline-flex items-center gap-1">
                    📅 Ver Vencimientos del Mes (ARCA / ATM)
                  </button>
                </p>
              </div>
              <div className="text-right flex justify-end gap-3">
                <a href="https://twitter.com/@martcontable" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-[#07709b] rounded flex items-center justify-center text-white transition-colors"><span className="font-bold text-sm">X</span></a>
                <a href="https://ar.linkedin.com/in/marcelo-martinez-99051040" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-[#07709b] rounded flex items-center justify-center text-white transition-colors"><span className="font-bold text-sm">in</span></a>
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
            <div 
              onClick={() => setVencimientosDrawerOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            ></div>
            <aside className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
                <div className="bg-[#26272c] text-white p-6 flex items-center justify-between border-b border-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#07709b] text-white font-bold rounded flex items-center justify-center">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base tracking-tight">Calendario Fiscal ARCA / ATM</h3>
                      <p className="text-xs text-gray-400">Vencimientos del Mes en Curso</p>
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

                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl text-xs text-blue-900 leading-relaxed">
                    💡 <strong>Nota importante:</strong> Los vencimientos detallados a continuación corresponden al cronograma general de ARCA y ATM Mendoza según terminación de CUIT.
                  </div>

                  <div className="ca-embed" data-widget="vencimientos"></div>

                  {deadlines.map((item, idx) => (
                    <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#07709b] bg-blue-50 px-2.5 py-1 rounded">
                          {item.organism}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          {item.badge}
                        </span>
                      </div>
                      <h4 className="font-bold text-black text-sm tracking-tight">{item.tax}</h4>
                      <div className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                        <Calendar className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item.dueDate}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-white border-t border-gray-200 space-y-3">
                  <a 
                    href="#contacto-oficina"
                    onClick={() => setVencimientosDrawerOpen(false)}
                    className="w-full bg-[#eb212e] hover:bg-red-700 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider text-center block shadow transition-all"
                  >
                    Consultar con un Contador
                  </a>
                </div>
              </div>
            </aside>
          </div>
        )}

        <div className="fixed bottom-6 right-6 z-40">
          <a 
            href="https://wa.me/5492616908813?text=Hola,%20me%20contacto%20desde%20la%20web%20oficial."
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

  if (currentRoute === 'lasheras') {
    return (
      <div className="min-h-screen bg-white text-black font-sans antialiased selection:bg-[#07709b] selection:text-white">
        <header className="fixed top-0 z-50 w-full bg-white shadow-sm border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <a href="#" onClick={(e) => { e.preventDefault(); window.location.hash = ''; setCurrentRoute('home'); }} className="flex items-center gap-2">
              <span className="font-bold text-lg text-black uppercase tracking-tight">Estudio Martínez <span className="text-[#07709b]">Contable Las Heras</span></span>
            </a>
            <nav className="hidden lg:flex items-center gap-7">
              <a href="#" onClick={(e) => { e.preventDefault(); window.location.hash = ''; setCurrentRoute('home'); }} className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">Volver al Inicio</a>
              <a href="#contacto-oficina" className="bg-[#eb212e] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-red-700 transition-all shadow">Contacto Las Heras</a>
            </nav>
          </div>
        </header>

        <section className="pt-32 pb-20 bg-gradient-to-b from-slate-900 to-[#07709b] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20 text-xs font-semibold uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-emerald-400" /> Las Heras, Mendoza
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Servicios Contables en Las Heras
            </h1>
            <p className="text-blue-100 text-lg max-w-3xl leading-relaxed">
              Soluciones contables, impositivas y laborales para comercios, industrias, PyMEs y autónomos sobre Av. San Martín y zonas comerciales de Las Heras.
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-[#07709b] rounded-xl flex items-center justify-center font-bold text-xl">01</div>
                <h3 className="text-lg font-bold text-black tracking-tight">Comercios y Autónomos</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Asesoramiento integral para locales comerciales sobre Av. San Martín, habilitaciones municipales y liquidación de impuestos provinciales ATM.</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-[#07709b] rounded-xl flex items-center justify-center font-bold text-xl">02</div>
                <h3 className="text-lg font-bold text-black tracking-tight">Gestión Laboral y Sueldos</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Liquidación de haberes, cargas sociales (Formulario F.931), altas tempranas y asesoramiento en legislación laboral vigente.</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-[#07709b] rounded-xl flex items-center justify-center font-bold text-xl">03</div>
                <h3 className="text-lg font-bold text-black tracking-tight">Defensa Fiscal y ARCA</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Atención de inspecciones, contestación de requerimientos y moratorias impositivas ante ARCA y ATM.</p>
              </div>
            </div>

            <div id="contacto-oficina" className="bg-slate-900 text-white p-8 md:p-12 rounded-3xl grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#07709b] bg-blue-950 px-3 py-1 rounded">Oficina Las Heras</span>
                <h2 className="text-3xl font-bold tracking-tight">Atención sobre Av. San Martín</h2>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Visítanos en nuestra sucursal de Las Heras para recibir asesoramiento contable personalizado.
                </p>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center gap-3"><MapPin className="w-5 h-5 text-[#07709b]" /> {offices.lasheras.address}</li>
                  <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-[#07709b]" /> {offices.lasheras.phone}</li>
                  <li className="flex items-center gap-3"><Clock className="w-5 h-5 text-[#07709b]" /> {offices.lasheras.hours}</li>
                </ul>
                <div className="pt-2">
                  <a href={offices.lasheras.waLink} target="_blank" rel="noopener noreferrer" className="bg-[#eb212e] hover:bg-red-700 text-white font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow transition-all">
                    <MessageSquare className="w-4 h-4" /> Consultar por WhatsApp (Las Heras)
                  </a>
                </div>
              </div>
              <div className="h-72 rounded-2xl overflow-hidden border border-slate-700">
                <iframe src={offices.lasheras.mapEmbed} className="w-full h-full border-0" title="Mapa Oficina Las Heras" loading="lazy"></iframe>
              </div>
            </div>
          </div>
        </section>

        <footer id="fh5co-footer" className="bg-[#26272c] text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div>
                <a href="https://cpcemza.org.ar/" target="_blank" rel="noopener noreferrer" className="inline-block hover:opacity-85 transition-opacity">
                  <img src="https://www.martinezcontable.com.ar/images/consejo-profesional-ciencias-economicas.webp" alt="CPCE Mendoza" className="h-10 w-auto object-contain filter brightness-0 invert" />
                </a>
              </div>
              <div className="text-center text-sm text-gray-400 space-y-1">
                <p className="flex flex-wrap justify-center gap-2 items-center">
                  <a href="#estudio-contable-mendoza" onClick={() => setCurrentRoute('mendoza')} className="text-gray-300 hover:text-white transition-colors">Estudio Contable Mendoza</a> • 
                  <a href="#servicios-contables-lujan" onClick={() => setCurrentRoute('lujan')} className="text-gray-300 hover:text-white transition-colors">Servicios Luján</a> • 
                  <a href="#servicios-contables-lasheras" onClick={() => setCurrentRoute('lasheras')} className="text-gray-300 hover:text-white transition-colors">Servicios Las Heras</a>
                </p>
                <p className="pt-1">
                  <button onClick={() => setVencimientosDrawerOpen(true)} className="text-blue-400 hover:text-blue-300 underline font-semibold text-xs tracking-wide bg-transparent border-none cursor-pointer p-0 inline-flex items-center gap-1">
                    📅 Ver Vencimientos del Mes (ARCA / ATM)
                  </button>
                </p>
              </div>
              <div className="text-right flex justify-end gap-3">
                <a href="https://twitter.com/@martcontable" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-[#07709b] rounded flex items-center justify-center text-white transition-colors"><span className="font-bold text-sm">X</span></a>
                <a href="https://ar.linkedin.com/in/marcelo-martinez-99051040" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-[#07709b] rounded flex items-center justify-center text-white transition-colors"><span className="font-bold text-sm">in</span></a>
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
            <div 
              onClick={() => setVencimientosDrawerOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            ></div>
            <aside className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
                <div className="bg-[#26272c] text-white p-6 flex items-center justify-between border-b border-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#07709b] text-white font-bold rounded flex items-center justify-center">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base tracking-tight">Calendario Fiscal ARCA / ATM</h3>
                      <p className="text-xs text-gray-400">Vencimientos del Mes en Curso</p>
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

                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl text-xs text-blue-900 leading-relaxed">
                    💡 <strong>Nota importante:</strong> Los vencimientos detallados a continuación corresponden al cronograma general de ARCA y ATM Mendoza según terminación de CUIT.
                  </div>

                  <div className="ca-embed" data-widget="vencimientos"></div>

                  {deadlines.map((item, idx) => (
                    <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#07709b] bg-blue-50 px-2.5 py-1 rounded">
                          {item.organism}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          {item.badge}
                        </span>
                      </div>
                      <h4 className="font-bold text-black text-sm tracking-tight">{item.tax}</h4>
                      <div className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                        <Calendar className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item.dueDate}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-white border-t border-gray-200 space-y-3">
                  <a 
                    href="#contacto-oficina"
                    onClick={() => setVencimientosDrawerOpen(false)}
                    className="w-full bg-[#eb212e] hover:bg-red-700 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider text-center block shadow transition-all"
                  >
                    Consultar con un Contador
                  </a>
                </div>
              </div>
            </aside>
          </div>
        )}

        <div className="fixed bottom-6 right-6 z-40">
          <a 
            href="https://wa.me/5492616908813?text=Hola,%20me%20contacto%20desde%20la%20web%20oficial."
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
            <a href="#faq" className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">FAQ</a>
            <a href="#testimonios" className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">Reseñas</a>
            <a href="#estudio" className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">El Estudio</a>
            <a href="#sucursales" className="text-gray-800 hover:text-[#07709b] font-semibold text-xs uppercase tracking-wider transition-colors">Oficinas</a>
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
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block text-black font-semibold text-sm uppercase tracking-wider py-1 border-b border-gray-100 pb-2">Preguntas Frecuentes</a>
            <a href="#testimonios" onClick={() => setMobileMenuOpen(false)} className="block text-black font-semibold text-sm uppercase tracking-wider py-1 border-b border-gray-100 pb-2">Reseñas y Testimonios</a>
            <a href="#estudio" onClick={() => setMobileMenuOpen(false)} className="block text-black font-semibold text-sm uppercase tracking-wider py-1 border-b border-gray-100 pb-2">El Estudio</a>
            <a href="#sucursales" onClick={() => setMobileMenuOpen(false)} className="block text-black font-semibold text-sm uppercase tracking-wider py-1 border-b border-gray-100 pb-2">Oficinas (3)</a>
            <div className="pt-2">
              <a href="#contacto" onClick={() => setMobileMenuOpen(false)} className="block bg-[#eb212e] text-white text-center py-3 rounded-xl font-bold uppercase text-xs tracking-widest shadow">Consultar Ahora</a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION WITH ATTACHED BACKGROUND IMAGE */}
      <section id="inicio" className="relative text-white pt-45 pb-32 md:py-52 overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.82), rgba(15, 23, 42, 0.82)), url(/assets/aistudio/Gemini_Generated_Image_6hl33i6hl33i6hl3_c3848a17.jpeg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-5">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#07709b] bg-white/95 px-3.5 py-1.5 rounded-md border border-[#07709b]/40 inline-block shadow">
              Oficina Luján de Cuyo • Centro • Las Heras
            </span>
            
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-white leading-[1.15] drop-shadow-md">
              Estudio Contable Mendoza
            </h1>
            
            <h2 className="text-base sm:text-lg md:text-xl font-medium tracking-wide uppercase text-gray-200 leading-relaxed drop-shadow">
              Servicios impositivos, contables y laborales para PyMEs, responsables inscriptos y profesionales
            </h2>

            <div className="pt-6 flex flex-col sm:flex-row gap-4">
              <a 
                href="#contacto" 
                className="bg-[#eb212e] hover:bg-red-700 text-white font-bold text-xs tracking-[0.12em] uppercase px-8 py-4 rounded-xl shadow-xl text-center transition-all inline-flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 fill-current" /> Consultar con un Contador
              </a>
              <button 
                onClick={() => setVencimientosDrawerOpen(true)}
                className="border-2 border-white/90 hover:bg-white/20 text-white font-bold text-xs tracking-[0.12em] uppercase px-8 py-4 rounded-xl text-center transition-all inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg backdrop-blur-sm"
              >
                <Calendar className="w-4 h-4" /> Ver Vencimientos ARCA / ATM
              </button>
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
                  <p className="text-sm font-semibold tracking-wide text-gray-800">Soluciones integrales a problemas contables e impositivos</p>
                  <ul className="space-y-3 text-sm text-gray-700 leading-relaxed list-disc list-inside">
                    <li>Liquidación de impuestos nacionales <strong>(Formulario 2002 ARCA/AFIP)</strong></li>
                    <li>Asesoramiento especializado en regímenes de retención y percepción</li>
                    <li>Cálculo preciso de anticipos y planificación tributaria anual</li>
                    <li>Liquidación de impuestos provinciales ATM <strong>(Formulario 5111)</strong></li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-6">
                  <div>
                    <h5 className="font-bold text-black text-base mb-2 tracking-tight">Tranquilidad Fiscal Garantizada</h5>
                    <p className="text-sm text-gray-600 leading-relaxed">Evitá contingencias, multas y fiscalizaciones sorpresivas ante AFIP/ARCA y ATM con el respaldo permanente de profesionales matriculados.</p>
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
                  <p className="text-sm font-semibold tracking-wide text-gray-800">Servicios contables y comerciales para PyMEs</p>
                  <ul className="space-y-3 text-sm text-gray-700 leading-relaxed list-disc list-inside">
                    <li>Teneduría de libros contables digitales y obligatorios</li>
                    <li>Preparación de balance anual de presentación y estados contables</li>
                    <li>Elaboración de informes de gestión contable para toma de decisiones</li>
                    <li>Auditorías contables e impositivas integrales o parciales</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="text-xl font-bold tracking-tight text-[#07709b] flex items-center gap-2.5">
                    <Globe className="w-5 h-5" /> Servicios para el Exterior
                  </h4>
                  <ul className="space-y-3 text-sm text-gray-700 leading-relaxed list-disc list-inside">
                    <li>Asistencia integral en apertura y mantenimiento de cuentas bancarias corporativas</li>
                    <li>Servicio de oficinas virtuales para establecimientos extranjeros</li>
                    <li>Domiciliación comercial y legal en Mendoza</li>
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
                    <li>Liquidación de sueldos y jornales bajo convenio colectivo</li>
                    <li>Teneduría de libros laborales y confección de recibos de sueldo</li>
                    <li>Inscripciones en registros previsionales</li>
                    <li>Liquidación de cargas sociales y Libro de Sueldos Digital <strong>(Formulario F931 ARCA / AFIP)</strong></li>
                    <li>Asesoramiento integral a autónomos, directores y socios gerentes</li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-6">
                  <div>
                    <h5 className="font-bold text-black text-base mb-2 tracking-tight">Seguridad Laboral y Previsional</h5>
                    <p className="text-sm text-gray-600 leading-relaxed">Gestión rigurosa de haberes, aportes y contribuciones para garantizar el cumplimiento normativo sin riesgos laborales.</p>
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
                    <li>Calendario impositivo y previsional personalizado por empresa</li>
                    <li>Liquidación de impuestos nacionales, provinciales y municipales</li>
                    <li>Confección de DDJJ de regímenes de retención y percepción (SICORE, Rentas)</li>
                    <li>Confección de DDJJ informativas ante organismos de control</li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-6">
                  <div>
                    <h5 className="font-bold text-black text-base mb-2 tracking-tight">Outsourcing de Excelencia</h5>
                    <p className="text-sm text-gray-600 leading-relaxed">Delegá la carga administrativa y fiscal en un equipo multidisciplinario para potenciar el núcleo de tu negocio.</p>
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

      {/* FAQ SECTION (DESPLEGABLE / ACCORDION) */}
      <section id="faq" className="py-24 bg-slate-50 border-t border-b border-gray-200 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#07709b] bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200 inline-block">
              Preguntas Frecuentes
            </span>
            <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-black relative pb-6 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-[2px] after:bg-[#07709b]">
              Dudas sobre AFIP, ARCA y Recategorizaciones en Mendoza
            </h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden transition-all">
                <button
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  className="w-full p-6 text-left font-bold text-black flex justify-between items-center gap-4 hover:bg-gray-50/80 transition-colors"
                >
                  <span className="flex items-center gap-3.5 text-base tracking-tight">
                    <HelpCircle className="w-5 h-5 text-[#07709b] shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${faqOpen === idx ? 'rotate-180 text-[#07709b]' : ''}`} />
                </button>
                {faqOpen === idx && (
                  <div className="px-6 pb-6 pt-2 text-sm text-gray-700 leading-relaxed border-t border-gray-100 bg-gray-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonios" className="bg-[#07709b] text-white py-24 relative overflow-hidden scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          <div className="mb-14 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-blue-200 bg-blue-900/40 px-3.5 py-1.5 rounded-full border border-blue-400/30 inline-block">
              Testimonios & Reseñas
            </span>
            <h3 className="text-2xl md:text-3xl font-normal tracking-tight text-white">
              Lo que dicen las empresas y clientes locales
            </h3>
          </div>

          <div className="bg-[#05587c]/60 border border-blue-300/30 p-8 md:p-14 rounded-2xl shadow-xl backdrop-blur-sm max-w-3xl mx-auto relative">
            <Quote className="w-12 h-12 text-blue-200 mx-auto mb-6 opacity-60" />
            
            <p className="text-lg md:text-xl font-light italic leading-relaxed text-white mb-8 tracking-wide">
              "{testimonials[currentTestimonial].quote}"
            </p>

            <div className="space-y-1.5">
              <h4 className="font-bold text-lg text-white tracking-tight">{testimonials[currentTestimonial].author}</h4>
              <p className="text-xs font-semibold text-blue-200 uppercase tracking-widest">{testimonials[currentTestimonial].role}</p>
              <p className="text-xs text-blue-300 tracking-wide">{testimonials[currentTestimonial].location}</p>
            </div>

            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${currentTestimonial === idx ? 'bg-white w-6' : 'bg-blue-300/60 hover:bg-white/80'}`}
                  aria-label={`Ver testimonio ${idx + 1}`}
                ></button>
              ))}
            </div>
          </div>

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
                Mendoza es un polo estratégico de inversión. Brindamos soporte integral para empresas extranjeras en radicación de filiales, cuentas bancarias corporativas y oficinas virtuales.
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
              <h3 className="text-lg font-bold text-white tracking-tight">Servicios Destacados para Inversores</h3>
              <ul className="space-y-3.5 text-sm text-slate-300 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <span>Domiciliación comercial y oficinas virtuales en Mendoza.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <span>Asistencia en apertura y mantenimiento de cuentas bancarias.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <span>Constitución de Sociedades (S.A. / S.R.L.) con capital extranjero.</span>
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
                  alt="Equipo profesional de Estudio Martínez Contable en Mendoza" 
                  className="w-full h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-blue-400 mb-1">Equipo Multidisciplinario</span>
                  <h4 className="text-xl font-bold tracking-tight mb-2">Contadores Matriculados CPCE Mendoza</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">Comprometidos con la excelencia profesional, la transparencia y el éxito financiero de cada cliente.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* BRANCH SELECTOR SECTION */}
      <section id="sucursales" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#07709b] bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 inline-block">
              Presencia Zonal
            </span>
            <h3 className="text-2xl md:text-3xl font-normal tracking-tight text-black relative pb-6 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-[2px] after:bg-[#07709b]">
              Sucursales en Mendoza
            </h3>
          </div>

          <div className="flex justify-center gap-3 mb-12">
            <button
              onClick={() => setSelectedOffice('centro')}
              className={`px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] rounded-xl transition-all ${selectedOffice === 'centro' ? 'bg-[#07709b] text-white shadow-md' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
            >
              Oficina Centro
            </button>
            <button
              onClick={() => setSelectedOffice('lujan')}
              className={`px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] rounded-xl transition-all ${selectedOffice === 'lujan' ? 'bg-[#07709b] text-white shadow-md' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
            >
              Oficina Luján de Cuyo
            </button>
            <button
              onClick={() => setSelectedOffice('lasheras')}
              className={`px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] rounded-xl transition-all ${selectedOffice === 'lasheras' ? 'bg-[#07709b] text-white shadow-md' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
            >
              Oficina Las Heras
            </button>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden shadow-lg grid lg:grid-cols-12 gap-0">
            <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#07709b]">Sucursal Seleccionada</span>
                <h4 className="text-2xl font-bold tracking-tight text-black">{offices[selectedOffice].name}</h4>
                <ul className="space-y-4 text-sm text-gray-800 pt-2">
                  <li className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#07709b] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{offices[selectedOffice].address}</span>
                  </li>
                  <li className="flex items-center gap-3.5">
                    <Phone className="w-5 h-5 text-[#07709b] shrink-0" />
                    <a href={offices[selectedOffice].telLink} className="font-bold text-black hover:text-[#07709b] tracking-wide">
                      {offices[selectedOffice].phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-3.5">
                    <Clock className="w-5 h-5 text-[#07709b] shrink-0" />
                    <span className="text-gray-600">{offices[selectedOffice].hours}</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3 pt-6 border-t border-gray-200">
                <a 
                  href={offices[selectedOffice].waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#eb212e] text-white font-bold py-3.5 px-6 rounded-xl text-xs tracking-[0.1em] uppercase text-center block shadow hover:bg-red-700 transition-all"
                >
                  💬 Chatear por WhatsApp ({offices[selectedOffice].name})
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[380px] bg-gray-200">
              <iframe
                src={offices[selectedOffice].mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '380px' }}
                allowFullScreen={false}
                loading="lazy"
                title={`Mapa de ${offices[selectedOffice].name}`}
                className="w-full h-full"
              ></iframe>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section id="contacto" className="py-24 bg-slate-900 text-white scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-800/95 border border-slate-700 p-8 md:p-12 rounded-2xl shadow-2xl space-y-6">
            <div className="text-center space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-emerald-400 bg-emerald-950/80 px-3.5 py-1.5 rounded-md border border-emerald-800 inline-block">Atención Directa</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Formulario de Contacto y Consulta</h3>
              <p className="text-slate-300 text-sm max-w-lg mx-auto leading-relaxed">Completá tus datos para derivar tu caso al contador asignado en la sucursal de preferencia.</p>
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
                    pattern="[0-9+()\\s-]{8,20}"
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
                <div>
                  <label htmlFor="contact-office" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Oficina de Preferencia</label>
                  <select
                    id="contact-office"
                    value={selectedOffice} 
                    onChange={(e) => setSelectedOffice(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-white text-sm focus:outline-none focus:border-blue-500"
                  >
                    <option value="centro">Oficina Centro</option>
                    <option value="lujan">Oficina Luján de Cuyo</option>
                    <option value="lasheras">Oficina Las Heras</option>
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
                    <option value="Servicios jurídicos">Servicios jurídicos</option>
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
          
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <a href="https://cpcemza.org.ar/" target="_blank" rel="noopener noreferrer" className="inline-block hover:opacity-85 transition-opacity">
                <img 
                  src="https://www.martinezcontable.com.ar/images/consejo-profesional-ciencias-economicas.webp" 
                  alt="Consejo Profesional de Ciencias Económicas Mendoza" 
                  className="h-10 w-auto object-contain filter brightness-0 invert"
                />
              </a>
            </div>
            
            {/* Footer links: Expanded Sitemap Pages + Vencimientos */}
            <div className="text-center text-sm text-gray-400 space-y-1">
              <p className="flex flex-wrap justify-center gap-2 items-center">
                <a href="#estudio-contable-mendoza" onClick={() => setCurrentRoute('mendoza')} className="text-gray-300 hover:text-white transition-colors">Estudio Contable Mendoza</a> • 
                <a href="#servicios-contables-lujan" onClick={() => setCurrentRoute('lujan')} className="text-gray-300 hover:text-white transition-colors">Servicios Luján</a> • 
                <a href="#servicios-contables-lasheras" onClick={() => setCurrentRoute('lasheras')} className="text-gray-300 hover:text-white transition-colors">Servicios Las Heras</a>
              </p>
              <p className="pt-1">
                <button 
                  onClick={() => setVencimientosDrawerOpen(true)} 
                  className="text-blue-400 hover:text-blue-300 underline font-semibold text-xs tracking-wide bg-transparent border-none cursor-pointer p-0 inline-flex items-center gap-1"
                >
                  📅 Ver Vencimientos del Mes (ARCA / ATM)
                </button>
              </p>
            </div>

            <div className="text-right flex justify-end gap-3">
              <a href="https://twitter.com/@martcontable" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-[#07709b] rounded flex items-center justify-center text-white transition-colors">
                <span className="font-bold text-sm">X</span>
              </a>
              <a href="https://ar.linkedin.com/in/marcelo-martinez-99051040" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-[#07709b] rounded flex items-center justify-center text-white transition-colors">
                <span className="font-bold text-sm">in</span>
              </a>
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
                    <h3 className="font-bold text-base tracking-tight">Calendario Fiscal ARCA / ATM</h3>
                    <p className="text-xs text-gray-400">Vencimientos del Mes en Curso</p>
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
                  💡 <strong>Nota importante:</strong> Los vencimientos detallados a continuación corresponden al cronograma general de ARCA y ATM Mendoza según terminación de CUIT.
                </div>

                {/* Contadores Argentinos Widget Embed */}
                <div className="ca-embed" data-widget="vencimientos"></div>

                {deadlines.map((item, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#07709b] bg-blue-50 px-2.5 py-1 rounded">
                        {item.organism}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {item.badge}
                      </span>
                    </div>
                    <h4 className="font-bold text-black text-sm tracking-tight">{item.tax}</h4>
                    <div className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                      <Calendar className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item.dueDate}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Drawer Footer */}
              <div className="p-6 bg-white border-t border-gray-200 space-y-3">
                <a 
                  href="#contacto"
                  onClick={() => setVencimientosDrawerOpen(false)}
                  className="w-full bg-[#eb212e] hover:bg-red-700 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider text-center block shadow transition-all"
                >
                  Consultar con un Contador
                </a>
              </div>

            </div>
          </aside>
        </div>
      )}

      {/* FLOATING WHATSAPP BUTTON */}
      <div className="fixed bottom-6 right-6 z-40">
        <a 
          href="https://wa.me/5492616908813?text=Hola,%20me%20contacto%20desde%20la%20web%20oficial."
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

import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Clock3, MapPin, MessageSquare, Send } from 'lucide-react';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import PublicHero from './components/PublicHero';
import { buildWhatsAppMessage, CONTACT_PHONE_PATTERN, getOfficeWhatsAppNumber } from './lib/contact';

const offices = [
  { value: 'Oficina Centro', name: 'Centro · Mendoza', address: 'Paso de los Andes 1450, M5500 Mendoza', phone: '+54 9 261 4714 689', hours: 'Lunes a viernes · 8:30 a 17:00' },
  { value: 'Oficina Luján de Cuyo', name: 'Luján de Cuyo', address: 'Ruta Panamericana y calle La Cuesta, Caracoles de Chacras', phone: '+54 9 261 6908 813', hours: 'Lunes a viernes · 9:00 a 18:00' },
  { value: 'Oficina Las Heras', name: 'Las Heras', address: 'Av. San Martín 2350, Las Heras, Mendoza', phone: '+54 9 261 4716 160', hours: 'Lunes a viernes · 8:30 a 16:30' },
];

export default function Contacto() {
  const [clientType, setClientType] = useState('Monotributista');
  const [serviceNeeded, setServiceNeeded] = useState('Impuestos y asesoramiento tributario');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientMessage, setClientMessage] = useState('');
  const [office, setOffice] = useState('Oficina Centro');

  useEffect(() => {
    const title = 'Contacto | Estudio Martínez Contable en Mendoza';
    const description = 'Contactá al Estudio Martínez Contable. Elegí una oficina en Mendoza, Luján de Cuyo o Las Heras y enviá tu consulta por WhatsApp.';
    document.title = title;
    const setMeta = (selector: string, value: string) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      if (element) element.content = value;
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', 'https://martinezcontable.vercel.app/contacto');
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = 'https://martinezcontable.vercel.app/contacto';
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const phoneNum = getOfficeWhatsAppNumber(office);
    const message = buildWhatsAppMessage({ name: clientName, phone: clientPhone, clientType, service: serviceNeeded, message: clientMessage, office });
    window.open(`https://wa.me/${phoneNum}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <SiteHeader />
      <main>
        <PublicHero
          eyebrow="Estamos para ayudarte"
          title="Contactá al Estudio Martínez Contable"
          description="Contanos qué necesitás. Nuestro equipo puede orientarte en materia impositiva, contable, laboral y previsional."
          actionLabel="Completar consulta"
          actionHref="#formulario-contacto"
        />

        <section className="bg-slate-50 py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div id="formulario-contacto" className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#07709b]">Consulta directa</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">¿En qué podemos ayudarte?</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">Completá tus datos y continuá la conversación por WhatsApp con la oficina seleccionada.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600">Nombre / Empresa</label>
                    <input id="contact-name" type="text" required minLength={2} maxLength={100} autoComplete="name" placeholder="Ej. Juan Pérez" value={clientName} onChange={(event) => setClientName(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 outline-none transition focus:border-[#07709b] focus:ring-2 focus:ring-[#07709b]/15" />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600">Teléfono / WhatsApp</label>
                    <input id="contact-phone" type="tel" required minLength={8} maxLength={20} pattern={CONTACT_PHONE_PATTERN} autoComplete="tel" placeholder="261..." value={clientPhone} onChange={(event) => setClientPhone(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 outline-none transition focus:border-[#07709b] focus:ring-2 focus:ring-[#07709b]/15" />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-client-type" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600">Perfil fiscal</label>
                    <select id="contact-client-type" value={clientType} onChange={(event) => setClientType(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 outline-none focus:border-[#07709b]">
                      <option value="Monotributista">Monotributista</option>
                      <option value="Responsable Inscripto">Responsable Inscripto</option>
                      <option value="PyME / Sociedad">PyME / Sociedad</option>
                      <option value="Empresa del Exterior">Empresa del Exterior</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-office" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600">Oficina de referencia</label>
                    <select id="contact-office" value={office} onChange={(event) => setOffice(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 outline-none focus:border-[#07709b]">
                      {offices.map((item) => <option key={item.value} value={item.value}>{item.name}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600">Servicio que necesitás</label>
                  <select id="contact-service" value={serviceNeeded} onChange={(event) => setServiceNeeded(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 outline-none focus:border-[#07709b]">
                    <option value="Impuestos y asesoramiento tributario">Impuestos y asesoramiento tributario</option>
                    <option value="Contabilidad, balances y auditorías">Contabilidad, balances y auditorías</option>
                    <option value="Sueldos y cargas sociales">Sueldos y cargas sociales</option>
                    <option value="Outsourcing impositivo y previsional">Outsourcing impositivo y previsional</option>
                    <option value="Otro servicio">Otro servicio</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600">Detalle de tu consulta</label>
                  <textarea id="contact-message" rows={5} maxLength={1000} placeholder="¿Cómo podemos ayudarte con tu contabilidad o impuestos?" value={clientMessage} onChange={(event) => setClientMessage(event.target.value)} className="w-full resize-y rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 outline-none transition focus:border-[#07709b] focus:ring-2 focus:ring-[#07709b]/15" />
                  <p className="mt-1 text-right text-xs text-slate-500">{clientMessage.length}/1000 caracteres</p>
                </div>

                <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#07709b] px-6 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#055d80] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07709b]">
                  <Send className="h-4 w-4" /> Enviar consulta por WhatsApp
                </button>
                <p className="text-xs leading-5 text-slate-500">Al continuar, se abrirá WhatsApp con el mensaje preparado para la oficina elegida. No se envía información hasta que confirmes el envío en WhatsApp.</p>
              </form>
            </div>

            <aside className="space-y-4">
              <div className="rounded-2xl bg-slate-900 p-6 text-white">
                <MessageSquare className="mb-4 h-5 w-5 text-sky-300" />
                <h2 className="text-lg font-semibold">Atención en Mendoza</h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">Tres oficinas para acompañar a personas, profesionales y empresas.</p>
              </div>
              {offices.map((item) => (
                <article key={item.value} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900">{item.name}</h3>
                  <p className="mt-3 flex gap-2 text-sm leading-6 text-slate-600"><MapPin className="mt-1 h-4 w-4 shrink-0 text-[#07709b]" />{item.address}</p>
                  <p className="mt-2 flex gap-2 text-sm text-slate-600"><Clock3 className="h-4 w-4 shrink-0 text-[#07709b]" />{item.hours}</p>
                  <a href={`tel:${item.phone.replaceAll(' ', '')}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#07709b] hover:underline">{item.phone} <ArrowUpRight className="h-3.5 w-3.5" /></a>
                </article>
              ))}
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

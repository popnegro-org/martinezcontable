import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '5492614714689';
const DEFAULT_MESSAGE = 'Hola, quiero realizar una consulta desde la web de Estudio Martínez Contable.';

export default function WhatsAppWidget() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showAfterFirstScroll = () => setVisible(true);
    window.addEventListener('scroll', showAfterFirstScroll, { once: true, passive: true });
    return () => window.removeEventListener('scroll', showAfterFirstScroll);
  }, []);

  if (!visible) return null;

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      title="Consultar por WhatsApp"
      className="fixed bottom-5 right-5 z-[60] inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 hover:bg-[#1fbd5b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E] sm:bottom-6 sm:right-6"
    >
      <MessageCircle aria-hidden="true" className="h-7 w-7" strokeWidth={2.2} />
    </a>
  );
}

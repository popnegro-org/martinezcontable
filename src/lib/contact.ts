export const CONTACT_PHONE_PATTERN = String.raw`[0-9+()\s-]{8,20}`;

export interface WhatsAppMessageInput {
  name: string;
  phone: string;
  clientType: string;
  service: string;
  message: string;
  office: string;
}

export function buildWhatsAppMessage(input: WhatsAppMessageInput): string {
  const name = input.name.trim();
  const phone = input.phone.trim();
  const message = input.message.trim();

  return [
    "Hola, quiero realizar una consulta desde la web de Estudio Martínez Contable.",
    `Nombre / Empresa: *${name}*`,
    `Teléfono / WhatsApp: *${phone}*`,
    `Perfil fiscal: *${input.clientType}*`,
    `Servicio: *${input.service}*`,
    `Oficina de preferencia: *${input.office}*`,
    `Consulta: ${message || "Sin detalle adicional."}`,
  ].join("\n");
}


export function getOfficeWhatsAppNumber(office: string): string {
  const officeNumbers: Record<string, string> = {
    "Oficina Centro": "5492614714689",
    "Oficina Las Heras": "5492614716160",
    "Oficina Luján de Cuyo": "5492616908813",
  };

  return officeNumbers[office] ?? officeNumbers["Oficina Centro"];
}

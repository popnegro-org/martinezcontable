import test from "node:test";
import assert from "node:assert/strict";
import { buildWhatsAppMessage } from "../src/lib/contact";

test("incluye los datos necesarios para devolver el contacto", () => {
  const result = buildWhatsAppMessage({ name: "  Ana Pérez  ", phone: " 261 555 0101 ", clientType: "Monotributista", service: "Impuestos", message: "Necesito asesoramiento.", office: "Oficina Centro" });
  assert.match(result, /Nombre \/ Empresa: \*Ana Pérez\*/);
  assert.match(result, /Teléfono \/ WhatsApp: \*261 555 0101\*/);
  assert.match(result, /Perfil fiscal: \*Monotributista\*/);
  assert.match(result, /Servicio: \*Impuestos\*/);
  assert.match(result, /Oficina de preferencia: \*Oficina Centro\*/);
  assert.match(result, /Consulta: Necesito asesoramiento\./);
});

test("normaliza espacios y contempla una consulta sin detalle", () => {
  const result = buildWhatsAppMessage({ name: "  Luis  ", phone: " 2611234567 ", clientType: "PyME / Sociedad", service: "Contabilidad", message: "   ", office: "Oficina Luján" });
  assert.match(result, /Nombre \/ Empresa: \*Luis\*/);
  assert.match(result, /Consulta: Sin detalle adicional\./);
});

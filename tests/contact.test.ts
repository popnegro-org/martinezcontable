import test from "node:test";
import assert from "node:assert/strict";
import { buildWhatsAppMessage, CONTACT_PHONE_PATTERN, getOfficeWhatsAppNumber } from "../src/lib/contact";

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

test("acepta teléfonos con espacios, prefijo y separadores habituales", () => {
  const phonePattern = new RegExp(`^${CONTACT_PHONE_PATTERN}$`);
  assert.equal(phonePattern.test("261 555 0101"), true);
  assert.equal(phonePattern.test("+54 (261) 555-0101"), true);
  assert.equal(phonePattern.test("2615550101"), true);
  assert.equal(phonePattern.test("teléfono inválido"), false);
});


test("enruta cada oficina al WhatsApp confirmado", () => {
  assert.equal(getOfficeWhatsAppNumber("Oficina Centro"), "5492614714689");
  assert.equal(getOfficeWhatsAppNumber("Oficina Las Heras"), "5492614716160");
  assert.equal(getOfficeWhatsAppNumber("Oficina Luján de Cuyo"), "5492616908813");
  assert.equal(getOfficeWhatsAppNumber("Oficina desconocida"), "5492614714689");
});

test("el timeline oficial de X se carga de forma diferida y conserva un fallback", async () => {
  const { readFile } = await import("node:fs/promises");
  const { fileURLToPath } = await import("node:url");
  const { dirname, resolve } = await import("node:path");
  const source = await readFile(resolve(dirname(fileURLToPath(import.meta.url)), "../src/NovedadesContables.tsx"), "utf8");
  const home = await readFile(resolve(dirname(fileURLToPath(import.meta.url)), "../src/App.tsx"), "utf8");
  assert.doesNotMatch(home, /platform\.x\.com\/widgets\.js/);
  assert.match(source, /IntersectionObserver/);
  assert.match(source, /rootMargin: '240px 0px'/);
  assert.match(source, /script\.dataset\.xWidgets = 'true'/);
  assert.match(source, /xWidgetsLoader/);
  assert.match(source, /className="twitter-timeline"/);
  assert.match(source, /data-dnt="true"/);
  assert.match(source, /href="https:\/\/x\.com\/martcontable"/);
  assert.match(source, /Si las publicaciones no se muestran/);
  assert.doesNotMatch(source, /setInterval/);
});

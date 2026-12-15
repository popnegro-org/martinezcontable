# Pendientes de validación editorial y operativa

La web institucional https://www.martinezcontable.com.ar/ es la fuente primaria de contenido corporativo utilizada para esta rama. El detalle de correspondencias está documentado en docs/FUENTE-INSTITUCIONAL.md.

## Antes de publicar

- [x] Limitar la presentación institucional a Oficina Luján de Cuyo; se retiraron de la navegación las sedes no respaldadas por la fuente primaria.
- [ ] Confirmar dirección, horarios y números telefónicos de cada oficina antes de mostrarlos como datos oficiales.
- [ ] Confirmar el número de WhatsApp que usa el formulario. El botón institucional directo utiliza el enlace corto publicado en la web: https://wa.link/y585i5.
- [ ] Confirmar que el perfil de X pertenece al estudio y validar su URL canónica. El enlace X no se muestra hasta esa confirmación.
- [ ] Confirmar con el estudio el alcance de los servicios fiscales publicados. ARCA indica que el F.2002 solo se utiliza para períodos fiscales hasta mayo de 2025; para períodos posteriores corresponde el esquema IVA Simple / Portal IVA. F.5111 sigue documentado por ATM Mendoza para Ingresos Brutos y F.931 continúa como DDJJ de Seguridad Social.
- [ ] Validar matrícula, credenciales y cualquier afirmación de respaldo profesional antes de publicarlas.
- [ ] Sustituir la imagen ilustrativa por una fotografía autorizada si el cliente desea mostrar al equipo real.
- [ ] Revisar el marcado estructurado si el cliente facilita dirección, teléfono y horarios oficiales.

## Verificación documental de referencias fiscales (15/12/2026)

- **F.2002 IVA Web:** no debe presentarse como formulario vigente para períodos actuales. ARCA informa que desde períodos posteriores a mayo de 2025 corresponde IVA Simple; F.2002 queda habilitado únicamente para períodos mayo de 2025 y anteriores. Fuente: https://www.arca.gob.ar/iva/formularios/
- **F.5111 DIU Mendoza:** ATM Mendoza continúa identificándolo como formulario para la DDJJ mensual de Ingresos Brutos en su guía de preguntas frecuentes. Su aplicación depende del régimen y la situación tributaria del contribuyente. Fuente: https://atm.mendoza.gov.ar/preguntas-frecuentes/impuesto-sobre-los-ingresos-brutos-2/
- **F.931:** ARCA mantiene documentación operativa para generar la DDJJ de Seguridad Social F.931 y el calendario oficial de vencimientos de diciembre de 2026 incluye F.921/F.931 según corresponda. Fuente: https://www.arca.gob.ar/LibrodeSueldosDigital/documentos/Generacion_F931_es_una_relacion_laboral_activa.pdf y https://seti.afip.gob.ar/av/viewVencimientosSintetica.do
- **Criterio aplicado:** se retiró la mención visible a F.2002 como formulario actual. La descripción del servicio ahora remite a los sistemas y formularios vigentes de ARCA. Las menciones F.5111 y F.931 se mantienen, sujetas a confirmación del estudio sobre el alcance de sus servicios.

## Contenido que ya se alineó

- Departamentos Tributario, Contable, Previsional y Jurídico / Outsourcing.
- Servicios descritos en la página institucional.
- Objetivo, propósito y enfoque del estudio.
- Se retiraron testimonios no publicados en la fuente institucional.
- Se eliminaron del SEO datos de dirección, teléfono, horarios, coordenadas, tres sucursales y credenciales que no estaban respaldados por la fuente institucional consultada.

## Criterio de aceptación

No se consideran verificados los datos institucionales por el solo hecho de estar presentes en el repositorio. La publicación requiere confirmación del cliente para datos de contacto, sedes, credenciales y contenidos fiscales dinámicos.

## Estado técnico de la rama candidata

- [x] `package-lock.json` incorporado (lockfile v3).
- [x] CI utiliza `npm ci` y ejecuta typecheck, tests unitarios y build.
- [x] Validación local reproducible con `npm ci`, `npm run typecheck`, `npm test` (3/3) y `npm run build`.
- [x] Configuración Vite actualizada a `import.meta.dirname`.
- [x] Dos observaciones de revisión automatizada (validación telefónica y lockfile) corregidas y resueltas.
- [x] Preview Vercel generado para el HEAD actual; estado READY.
- [x] CI remoto del HEAD `ae9886fa`: jobs de push y pull request aprobados (instalación, typecheck, tests y build).
- [ ] QA visual y funcional del Preview remoto: deployment READY, pero protegido por Vercel SSO; pendiente de acceso autenticado.
- [ ] Validar responsive/mobile y envío del formulario en el Preview autenticado.
- [x] QA responsive preliminar de código: corregido `pt-45` no incluido en la escala Tailwind por `pt-32`; QA en Preview autenticado sigue pendiente.
- [x] Retirada la referencia al Formulario 2002 como formulario actual.
- [x] Retirado el enlace X no confirmado hasta verificar titularidad y URL.
- [x] Retirar del hero la imagen generada que podía interpretarse como fotografía de la oficina; se reemplazó por fondo CSS neutro.

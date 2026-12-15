# Pendientes de validación editorial y operativa

La web institucional https://www.martinezcontable.com.ar/ es la fuente primaria de contenido corporativo utilizada para esta rama. El detalle de correspondencias está documentado en docs/FUENTE-INSTITUCIONAL.md.

## Antes de publicar

- [x] Limitar la presentación institucional a Oficina Luján de Cuyo; se retiraron de la navegación las sedes no respaldadas por la fuente primaria.
- [ ] Confirmar dirección, horarios y números telefónicos de cada oficina antes de mostrarlos como datos oficiales.
- [ ] Confirmar el número de WhatsApp que usa el formulario. El botón institucional directo utiliza el enlace corto publicado en la web: https://wa.link/y585i5.
- [ ] Confirmar que el perfil de X pertenece al estudio y validar su URL canónica antes de embeber publicaciones.
- [ ] Confirmar que las referencias a Formularios 2002, 5111 y F931 continúan vigentes para los servicios publicados. No se muestra un calendario mensual de vencimientos.
- [ ] Validar matrícula, credenciales y cualquier afirmación de respaldo profesional antes de publicarlas.
- [ ] Sustituir la imagen ilustrativa por una fotografía autorizada si el cliente desea mostrar al equipo real.
- [ ] Revisar el marcado estructurado si el cliente facilita dirección, teléfono y horarios oficiales.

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
- [x] Retirar del hero la imagen generada que podía interpretarse como fotografía de la oficina; se reemplazó por fondo CSS neutro.

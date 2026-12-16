# Pendientes de validación editorial y operativa

La web institucional https://www.martinezcontable.com.ar/ es la fuente primaria de contenido corporativo utilizada para esta rama. El detalle de correspondencias está documentado en docs/FUENTE-INSTITUCIONAL.md.

## Antes de publicar

- [x] Incorporar la oficina principal Centro y las oficinas de Las Heras y Luján de Cuyo, según confirmación expresa del cliente.
- [x] Direcciones, teléfonos y horarios de las tres oficinas incorporados según datos expresamente proporcionados por el cliente.
- [x] El formulario dirige la consulta al WhatsApp de la oficina seleccionada (Centro, Las Heras o Luján de Cuyo). El botón flotante conserva el enlace institucional https://wa.link/y585i5.
- [x] Confirmación del cliente de que @martcontable en X es la cuenta oficial (16/12/2026).
- [x] El estudio confirmó el alcance de los servicios fiscales publicados (16/12/2026). ARCA indica que el F.2002 solo se utiliza para períodos fiscales hasta mayo de 2025; para períodos posteriores corresponde el esquema IVA Simple / Portal IVA. F.5111 sigue documentado por ATM Mendoza para Ingresos Brutos y F.931 continúa como DDJJ de Seguridad Social.
- [x] El estudio confirmó la información institucional, matrículas y credenciales actualmente publicadas (16/12/2026); no agregar credenciales nuevas sin documentación.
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
- Se incorporó un testimonio de AI Studio con autorización expresa del cliente.
- Se incorporan las direcciones, teléfonos y horarios proporcionados por el cliente. Los mapas permiten abrir indicaciones para cada dirección.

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
- [ ] QA visual y funcional del Preview remoto: verificar tabs, mapas embebidos, reseñas y FAQ en viewport móvil y desktop.
- [ ] Validar responsive/mobile y envío del formulario en el Preview autenticado.
- [x] QA responsive preliminar de código: corregido `pt-45` no incluido en la escala Tailwind por `pt-32`; QA en Preview autenticado sigue pendiente.
- [x] Retirada la referencia al Formulario 2002 como formulario actual.
- [x] Retirado el enlace X no confirmado hasta verificar titularidad y URL.
- [x] Retirar del hero la imagen generada que podía interpretarse como fotografía de la oficina; se reemplazó por fondo CSS neutro.


## Cambios solicitados: oficinas, reseñas y FAQ

- [x] Tres tabs de ubicación: Centro, Luján de Cuyo y Las Heras, con dirección, teléfono, horario y mapa.
- [x] Enlaces telefónicos y CTA de cómo llegar por oficina.
- [x] El formulario de contacto enruta el WhatsApp a la oficina elegida.
- [x] FAQ con cinco preguntas frecuentes y respuestas generales, sin fechas fiscales ni importes que puedan quedar desactualizados.
- [x] Sección de reseñas enlazada a la ficha de Google Maps indicada por el cliente. La puntuación de referencia (5,0/5; 5 reseñas) se contrastó con fichas de directorios que atribuyen esos datos a Google; confirmar en la ficha oficial al momento de QA porque el acceso automatizado directo a Maps no fue posible.
- [x] El cliente confirmó la referencia publicada de Google: 5,0 estrellas y 5 reseñas (16/12/2026); se registra como confirmación del cliente, no como verificación independiente.


## Widget de calendario de vencimientos

- [x] Se reemplazó el texto estático del aside por el contenedor `ca-embed` con `data-widget="vencimientos"`.
- [x] Se carga de forma asíncrona `https://contadoresargentinos.com.ar/embed.js` al abrir el panel y se limpia al cerrarlo.
- [ ] Verificar en Preview que el proveedor carga correctamente el widget, su contenido y su comportamiento responsive. El script externo no fue accesible desde la herramienta de inspección.


## Timeline oficial de X

- [x] Se conserva la sección institucional "Novedades impositivas y contables" y el acceso directo al perfil oficial `https://x.com/martcontable`.
- [x] El timeline oficial se reincorpora con carga diferida mediante `IntersectionObserver` (margen de anticipación de 240 px).
- [x] El cargador de `platform.x.com/widgets.js` es singleton, se ejecuta una sola vez y no se inicia desde Home.
- [x] No hay reintentos automáticos ante timeout/error; se conserva un enlace visible al perfil oficial como fallback permanente.
- [ ] Validar visualmente en Preview autenticado que X renderiza el timeline. Las respuestas HTTP 429 observadas anteriormente son límites externos y pueden persistir; no se garantiza la disponibilidad del embed.


## Auditoría de consistencia global y rutas (16/12/2026)

- [x] Auditoría de producción: el home y /novedades-contables cargaban, pero las tres landings locales devolvían 404 en solicitudes directas.
- [x] Identificado que vercel.json solo reescribía /novedades-contables; se agregan rewrites para las tres páginas locales y variantes con slash final.
- [x] Identificados tres sistemas distintos de navbar/footer entre Home, Novedades y landings locales. Se centralizan en src/components/SiteHeader.tsx y src/components/SiteFooter.tsx.
- [x] Se unifica el navbar responsive con el logo institucional, los cuatro enlaces y CTA Consultar Ahora.
- [x] Se unifica el footer institucional de tres columnas en todas las páginas.
- [x] Se corrige canonical/og:url de la portada y se agrega metadata específica para Novedades.
- [x] Se actualizan robots.txt y sitemap.xml para el dominio Vercel y las cinco rutas existentes.
- [ ] QA post-deploy de las cinco rutas, viewport móvil y escritorio.
- [ ] Validación visual autenticada de widgets externos de X y vencimientos.
- [ ] Confirmación directa de Google Reviews (rating y cantidad).
- [ ] Confirmación institucional pendiente de servicios fiscales y credenciales.

### Evidencia de QA local de la candidata

- [x] Clon limpio desde GitHub en commit dcd0d3c0b73f9d59b7086835d9e04d5bced77896; working tree inicial limpio.
- [x] npm ci --no-audit --no-fund.
- [x] npm run lint (alias de typecheck).
- [x] npm run typecheck.
- [x] npm test: 4/4 tests aprobados.
- [x] npm run build: Vite completó sin errores.
- [x] Playwright en preview local: las cinco rutas responden HTTP 200 y renderizan su H1.
- [x] Playwright: navbar con logo compartido y footer global presentes en todas las rutas.
- [x] Playwright: canonical correcto por ruta; sin errores JavaScript de página.
- [x] Responsive probado a 320, 375, 768, 1024 y 1440 px en landing local; sin overflow horizontal.
- [x] Menú móvil abre correctamente a 375 px.
- [ ] Confirmar en Preview de Vercel que los rewrites funcionan en solicitudes directas (Vite preview no ejecuta la configuración de Vercel).
- [ ] QA visual en deployment de Vercel y validación de los embeds externos.


## Confirmaciones del estudio (16/12/2026)

- [x] WhatsApp informado y confirmado: +54 9 261 690-8813 (5492616908813). Coincide con el número ya configurado para Oficina Luján de Cuyo; se conserva el enrutamiento diferenciado de las tres oficinas.
- [x] Cuenta oficial de X: @martcontable.
- [x] Confirmación institucional del contenido de servicios, matrículas y credenciales actualmente publicado.
- [x] Confirmación del cliente de la referencia de Google (5,0 estrellas; 5 reseñas). No se afirma una comprobación independiente en la ficha de Google.


### Iteración X — carga diferida en candidata PR #7

- [x] Se reincorpora el widget oficial en `/novedades-contables`, sin modificar `main` ni producción.
- [x] Se evita la carga global desde Home; el script sólo se solicita cuando la sección de publicaciones se aproxima al viewport.
- [x] Fallback visible al perfil `https://x.com/martcontable` incluso si el proveedor bloquea el timeline.
- [x] Typecheck, suite de tests y build ejecutados localmente: 7/7 tests PASS.
- [ ] QA visual de timeline y calendario externo en navegador/Preview autenticado.

# KHALUC Estudio Digital

Sitio web comercial responsive para un estudio digital orientado a pequeñas y medianas empresas de Chile. Proyecto personal de portafolio de **Paulina Escudero**, desarrollado con asistencia de IA como apoyo al diseño y la implementación.

![KHALUC Estudio Digital](hero-960.webp)

## Objetivo

Presentar servicios de desarrollo web y digitalización, mostrar ejemplos de proyectos y recibir solicitudes de cotización directamente en el correo comercial.

## Funcionalidades

- Landing page con navegación por secciones y menú móvil.
- Catálogo de servicios y planes con precios regulares y precios de lanzamiento comparables.
- Campaña de lanzamiento: 10% de descuento para los primeros tres clientes que confirmen la contratación y el anticipo. La disponibilidad se confirma manualmente al cotizar; el envío del formulario no reserva un cupo.
- Portafolio con PetHub (proyecto académico de frontend) y conceptos demostrativos.
- Selección de plan que completa automáticamente el formulario.
- Validación de campos obligatorios con mensajes accesibles, mínimos de contenido y detección de errores de escritura comunes en correos.
- Comprobación de registros de correo (MX) en Google Public DNS; solo se consulta el dominio, no la dirección completa. No comprueba que exista el buzón ni que el usuario sea su propietario.
- Envío asíncrono de solicitudes mediante Formspree, con validaciones tanto en el navegador como en el servicio, confirmación visible y opciones para copiar y descargar después del envío.
- Identidad visual propia: lavanda pastel, crema, oliva y ciruela.

## Tecnologías

HTML5 semántico, CSS3 (Grid, Flexbox, variables CSS y media queries) y JavaScript ES6+. No requiere frameworks, dependencias ni servidor de aplicación propio. Integra Google Public DNS y Formspree mediante HTTPS.

## Ejecutar localmente

Clona el repositorio y abre `index.html` en el navegador. Para probar la función de copiar al portapapeles, se recomienda un servidor local:

```bash
python3 -m http.server 8000
```

Abre http://localhost:8000.

## Estructura

```text
index.html         # Estructura y contenido
style.css          # Identidad visual y diseño adaptable
script.js          # Navegación, selección de planes y cotizaciones
hero.png           # Original para compatibilidad y vistas sociales
hero-*.webp        # Portada responsive (640, 960 y 1448 píxeles)
khaluc-logo.png    # Logotipo aprobado
khaluc-symbol.png  # Símbolo original y favicon
khaluc-wordmark.webp, khaluc-symbol.webp  # Marca optimizada para la página
```

## Alcance actual y mejoras futuras

El sitio estático utiliza Formspree como backend administrado. El formulario transmite los datos de contacto y proyecto al servicio, que los valida, almacena las solicitudes y envía notificaciones al correo comercial. El identificador del formulario no es una credencial secreta. El plan gratuito tiene límites de envíos; el visitante ve confirmación en la web, no recibe una respuesta automática por correo. La consulta MX comprueba el dominio, no la existencia o propiedad individual de una cuenta; esa verificación queda como mejora futura. Los ejemplos del portafolio son demostraciones, no trabajos entregados a clientes. PetHub es un proyecto académico en equipo, presentado mediante un recorrido ilustrativo. La implementación futura puede incorporar verificación de propiedad del correo, pruebas automatizadas adicionales y monitorización continua.

## Autora

Paulina Escudero — Desarrollo frontend y soluciones digitales.

[GitHub](https://github.com/Paulinaescuderodiaz)



## Administración de la promoción

La campaña se muestra en HTML/CSS. No se utiliza un contador de cupos ficticio ni automático; el estudio controla las tres contrataciones confirmadas. Al agotarse, retirar la sección `#lanzamiento`, los precios de lanzamiento y las referencias a la promoción del formulario, restablecer los precios regulares y publicar los cambios. Los importes promocionales equivalen al 90% de los precios regulares, en CLP.


## SEO técnico y accesibilidad

- URL canónica: https://paulinaescuderodiaz.github.io/khaluc-estudio-digital/
- Título y descripción orientados a las búsquedas de diseño web para pymes en Chile; etiquetas Open Graph y Twitter para compartir enlaces.
- Datos estructurados JSON-LD de la organización, sitio y página, sin reseñas ni puntuaciones inventadas.
- Sitemap XML con la URL canónica: https://paulinaescuderodiaz.github.io/khaluc-estudio-digital/sitemap.xml
- Enlace para saltar al contenido, foco visible, cierre del menú móvil con Escape y respeto a la preferencia de movimiento reducido.
- Google Search Console: verificar la propiedad de prefijo de URL antes de enviar el sitemap y solicitar indexación. No se afirma que Google ya haya indexado el sitio.
- El robots.txt válido corresponde a la raíz del dominio de GitHub Pages, no a esta carpeta; no se cambia la configuración de otros proyectos.

## Fase 3 — Rendimiento (28 de diciembre de 2026)

- Portada responsive WebP de 640, 960 y 1448 px con fallback PNG, prioridad alta y dimensiones reservadas. Las versiones WebP ocupan 22.414, 38.818 y 68.006 bytes, frente a 1.782.785 bytes del original.
- Marca optimizada para la página: wordmark de 7.744 bytes y símbolo de 9.656 bytes, frente a 335.479 y 33.545 bytes de sus originales. Se preservan los PNG para redes sociales, datos estructurados y favicon.
- Se eliminó la precarga redundante del PNG y el mockup HTML oculto de la portada. Se mantiene el recorte visual mediante object-fit: cover.
- Se mejoró el contraste del título de la tarjeta conceptual de PetHub. No se cambian precios, identidad visual general, script de cotizaciones ni configuración de Formspree.

### Auditoría de laboratorio

Comparación controlada con Lighthouse 12.8.2 y Chromium 158, en un servidor HTTP local, con los perfiles predeterminados de móvil y escritorio. La versión inicial corresponde al código publicado comprobado antes del cambio (commit a04b9ae). Una ejecución por perfil y versión; valores aproximados redondeados.

| Métrica | Móvil antes | Móvil después | Escritorio antes | Escritorio después |
|---|---:|---:|---:|---:|
| Rendimiento | 88 | 100 | 100 | 100 |
| Accesibilidad | 97 | 100 | 97 | 100 |
| Buenas prácticas | 100 | 100 | 100 | 100 |
| SEO técnico Lighthouse | 100 | 100 | 100 | 100 |
| LCP (s) | 3,98 | 1,58 | 0,74 | 0,36 |
| CLS | 0 | 0 | 0 | 0 |
| TBT (ms) | 0 | 0 | 0 | 0 |
| Peso de recursos (bytes) | 2.211.499 | 99.289 | 2.211.499 | 99.289 |

La reducción medida del peso en el perfil de prueba fue del 95,5%. No representa una garantía de velocidad para todos los visitantes. INP no se midió con usuarios reales; TBT es una métrica distinta. No se atribuyen a estos resultados cambios de posicionamiento, indexación ni ventas. La consulta a la API de PageSpeed Insights devolvió 429 (cuota agotada); queda pendiente confirmar las puntuaciones del sitio publicado con PageSpeed Insights y datos de campo cuando estén disponibles.

### Pruebas funcionales

- Chromium: 390 × 844 (DPR 2) y 1440 × 900 (DPR 1), sin desbordamiento horizontal ni errores JavaScript.
- Verificación visual antes/después, menú móvil y cierre con Escape, las tres opciones de plan, precios promocionales, validación de campos y confirmación/descarga de cotización mediante respuestas DNS y Formspree simuladas (sin enviar datos ni consumir cuota).
- Se conservó script.js sin cambios.

## Fase 4 — Portafolio interactivo (28 de diciembre de 2026)

La sección principal ofrece seis proyectos filtrables: cuatro demostraciones funcionales, el caso académico PetHub y el concepto original de serigrafía. Se conservaron la identidad de KHALUC, la promoción, la cotización y la configuración de Formspree.

| Página | Funciones demostrativas |
|---|---|
| `demo-restaurante.html` — Casa Bruma | Carta por categorías y reserva de mesa simulada. |
| `demo-estetica.html` — Estudio Luma | Selección de servicios y agenda simulada. |
| `demo-profesional.html` — Línea Sur | Servicios y resumen de solicitud de proyecto. |
| `demo-tienda.html` — KHALUC Candle Co. | Categorías, carrito, cantidades, subtotal y pedido simulado. |
| `pethub.html` — PetHub | Caso de estudio, aporte frontend, tecnologías, arquitectura y recorrido conceptual de cuatro módulos. |

- Las cuatro demostraciones contienen negocios ficticios o colecciones conceptuales; no transmiten datos, no reservan horas, no realizan pedidos ni cobran dinero. No se incorpora backend ni servicio de pago nuevo.
- PetHub describe el proyecto académico y distingue el aporte frontend de Paulina del backend realizado por su compañera. El recorrido se reconstruyó como ilustración interactiva con datos de ejemplo: no es una captura ni una instancia operativa de la aplicación.
- `demo.css` y `demo.js` ofrecen componentes visuales, filtros y simulaciones compartidas, sin paquetes externos. `portfolio-photo.webp` agrupa cuatro imágenes conceptuales generadas para las demos (186.234 bytes); la portada principal mantiene sus imágenes optimizadas anteriores.
- Los sitios ficticios usan `noindex` para evitar confusión con negocios reales. PetHub tiene una URL canónica incluida en `sitemap.xml`; ello no acredita indexación efectiva.
- Pruebas funcionales locales en Chromium con pantallas de 390 × 844 y 1440 × 900: navegación, filtros, reservas, agenda, resumen de proyecto, carrito y simulación de pedido, paneles de PetHub, selección de plan y endpoint del formulario existente. Las seis páginas se comprobaron sin desbordamiento horizontal, errores JavaScript ni recursos fallidos. No se enviaron cotizaciones, reservas o pedidos reales.

### Comprobación de rendimiento de laboratorio
Lighthouse 12.8.2 y Chromium 158; una ejecución por página y perfil en servidor HTTP local, con configuración equivalente a la fase 3.

| Página / perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO técnico | LCP |
|---|---:|---:|---:|---:|---:|
| Inicio móvil | 100 | 100 | 100 | 100 | 1,58 s |
| Inicio escritorio | 100 | 100 | 100 | 100 | 0,36 s |
| Casa Bruma móvil | 99 | 100 | 100 | 63* | 1,95 s |
| PetHub móvil | 100 | 100 | 100 | 100 | 0,90 s |

*La puntuación SEO de Casa Bruma refleja la decisión intencional de no indexar las demos ficticias. CLS de 0 en las cuatro mediciones. El peso de recursos observado para el inicio fue 103.876 bytes en móvil y 290.301 en escritorio (la imagen diferida del portafolio llegó a cargarse en este perfil). No son datos de usuarios reales, ni acreditan posicionamiento o resultados comerciales.

## Fase 5 — Captación de clientes (29 de diciembre de 2026)

### Diagnóstico digital gratuito

- `diagnostico.html` incorpora una autoevaluación de seis preguntas (objetivo y cinco dimensiones: presencia web, experiencia móvil, visibilidad, contacto y organización).
- El resultado orientativo de 0 a 100 se calcula solo con las respuestas; no verifica el posicionamiento, el rendimiento ni la situación técnica real del negocio. Presenta tres recomendaciones prioritarias y una solución a evaluar.
- No pide registro ni datos personales para entregar el resultado. El visitante puede copiar su resumen, repetir la evaluación o, voluntariamente, preparar una cotización en el formulario existente. Únicamente al solicitar una propuesta se guarda el resumen temporalmente en sessionStorage; no se envían datos hasta la confirmación del formulario.
- Se añadió una sección y enlaces desde el inicio, navegación y pie de página; se conserva la configuración de Formspree, precios y promociones anteriores.

### Medición y privacidad

El 29 de diciembre de 2026 se creó la propiedad gratuita **KHALUC Estudio Digital – Web** (ID de propiedad 571919088), con el flujo KHALUC · Web y el identificador público de medición `G-Q13EZ5QTN3`. `analytics.js` conecta la etiqueta solo en el sitio publicado y después de una aceptación explícita del visitante. Si rechaza o no responde, no se solicita el script de Google. Puede revisar o modificar su elección desde el pie de página. La medición mejorada del flujo y las opciones de intercambio de datos adicionales de la cuenta están desactivadas. No se habilita personalización publicitaria ni se envían nombres, correos, mensajes o respuestas al diagnóstico. Los parámetros de campaña se limitan a etiquetas simples; la preferencia se guarda en el navegador. `privacidad.html` describe el uso de Google Analytics, cookies, formulario, diagnóstico y los servicios que intervienen.

| Evento | Significado |
|---|---|
| `page_view` | Visita a una página del sitio |
| `diagnostic_open`, `diagnostic_start`, `diagnostic_complete` | Apertura, inicio y finalización del diagnóstico |
| `diagnostic_quote`, `quote_cta`, `quote_start` | Interés en una propuesta o inicio de solicitud |
| `select_plan`, `view_portfolio_item`, `contact_email` | Selección de servicio, visita a un proyecto, clic de contacto |
| `generate_lead` | Cotización confirmada por Formspree (respuesta exitosa; no clic ni intento de envío) |

Se marcó `generate_lead` como evento clave creado desde código, una vez por evento y sin valor monetario predeterminado. No se contabilizan clics ni intentos fallidos como cotizaciones. No se introducen nuevas suscripciones de pago. El volumen de tráfico y las conversiones comerciales deberán verificarse con datos reales, separando las pruebas técnicas.

### Pruebas funcionales

Chromium 138, 390 × 844 y 1440 × 900: navegación, cálculo de resultados, reinicio, traspaso del resumen y plan al formulario, aceptación/rechazo/revocación de medición, conservación de preferencias entre páginas, comprobación de parámetros no personales, flujo de error y éxito de cotización, verificación de recursos y desbordamientos en todas las páginas. Ambas ejecuciones pasaron sin errores de JavaScript ni recursos fallidos. Se usó un ID ficticio y se interceptaron las peticiones a Google, Formspree y DNS exclusivamente en una copia de prueba. No se enviaron cotizaciones reales ni se registraron visitas reales. Las pruebas aisladas usan un identificador ficticio; la publicación contiene el identificador real.

### Verificación en producción

Se confirmó la recepción de eventos en Tiempo real de GA4 con una visita técnica identificada mediante UTM (no equivale a tráfico comercial). La sesión inicial mostró dos vistas; se simplificó la implementación para usar solo la vista automática de la etiqueta, manteniendo parámetros de página saneados y sin enviar un segundo evento manual. Se crearon las dimensiones de evento `service_plan` (Servicio seleccionado), `lead_source` (Origen de la cotización) y `portfolio_item` (Proyecto del portafolio).

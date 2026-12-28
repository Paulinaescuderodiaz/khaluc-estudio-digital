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

El sitio estático utiliza Formspree como backend administrado. El formulario transmite los datos de contacto y proyecto al servicio, que los valida, almacena las solicitudes y envía notificaciones al correo comercial. El identificador del formulario no es una credencial secreta. El plan gratuito tiene límites de envíos; el visitante ve confirmación en la web, no recibe una respuesta automática por correo. La consulta MX comprueba el dominio, no la existencia o propiedad individual de una cuenta; esa verificación queda como mejora futura. Los ejemplos de velas y serigrafía son conceptos demostrativos, no trabajos entregados a clientes. La implementación futura puede incorporar verificación de propiedad del correo, pruebas automatizadas adicionales y monitorización continua.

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

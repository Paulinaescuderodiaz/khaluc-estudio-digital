# KHALUC Estudio Digital

Sitio web comercial responsive para un estudio digital orientado a pequeñas y medianas empresas de Chile. Proyecto personal de portafolio de **Paulina Escudero**, desarrollado con asistencia de IA como apoyo al diseño y la implementación.

![KHALUC Estudio Digital](hero.png)

## Objetivo

Presentar servicios de desarrollo web y digitalización, mostrar ejemplos de proyectos y facilitar la preparación de una solicitud de cotización.

## Funcionalidades

- Landing page con navegación por secciones y menú móvil.
- Catálogo de servicios y planes con precios de referencia.
- Portafolio con PetHub (proyecto académico de frontend) y conceptos demostrativos.
- Selección de plan que completa automáticamente el formulario.
- Validación de campos obligatorios con mensajes accesibles, mínimos de contenido y detección de errores de escritura comunes en correos.
- Comprobación de registros de correo (MX) en Google Public DNS; solo se consulta el dominio, no la dirección completa. No comprueba que exista el buzón ni que el usuario sea su propietario.
- Generación local de una solicitud de cotización, con opciones para copiar y descargar.
- Identidad visual propia: lavanda pastel, crema, oliva y ciruela.

## Tecnologías

HTML5 semántico, CSS3 (Grid, Flexbox, variables CSS y media queries) y JavaScript ES6+. No requiere frameworks, dependencias ni servidor de aplicación.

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
hero.png           # Imagen conceptual de portada
khaluc-logo.png    # Logotipo aprobado
khaluc-symbol.png  # Símbolo de marca
```

## Alcance actual y mejoras futuras

Esta versión es un sitio estático. El formulario prepara solicitudes en el navegador: no envía correos, no almacena datos ni integra un backend. Para verificar la propiedad de una cuenta y recibir solicitudes reales hará falta un servicio de verificación por enlace o código. Los ejemplos de velas y serigrafía son conceptos demostrativos, no trabajos entregados a clientes. La implementación futura puede incorporar contacto comercial, pruebas automatizadas y optimización de imágenes.

## Autora

Paulina Escudero — Desarrollo frontend y soluciones digitales.

[GitHub](https://github.com/Paulinaescuderodiaz)


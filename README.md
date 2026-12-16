# Web Oficial — ProfePerdIA (`@profeperdIA`)

Web interactiva (SPA) moderna, cálida y responsiva con **emblema/logo 3D extruido en Three.js** y **menú desplegable superior derecho con secciones y acceso directo por cursos**, diseñada fielmente a partir de la identidad visual oficial de **La Profe PerdIA (`@profeperdIA`)**.

## Estructura de carpetas

```text
profeperdia/
├── index.html                  # SPA semántica HTML5, SEO, menú desplegable derecho e Import Map
├── README.md                   # Esta guía
├── assets/
│   └── images/
│       ├── logo.png            # Logo oficial cargado automáticamente por el motor 3D
│       ├── logo-original.jpg   # Respaldo del archivo original subido
│       ├── favicon.png         # Favicon circular
│       └── profe-foto.jpg      # (Opcional) Coloca aquí tu foto personal para "Sobre mí"
├── css/
│   └── styles.css              # Paleta extraída del logo, glassmorphism, desplegable, tilt 3D y fallback
└── js/
    ├── main.js                 # Inicialización general y animaciones GSAP ScrollTrigger
    ├── data.js                 # Contenidos editables (cursos, servicios, recursos, testimonios, contacto)
    ├── scene3d.js              # Motor 3D interactivo en Three.js (extrusión, partículas, giroscopio)
    └── ui.js                   # Menú desplegable por cursos, filtros, carrusel y formulario
```

## Cómo ejecutarlo en local

Al usar módulos ES6 (`<script type="module">`), abre la web mediante un servidor local sencillo:

```bash
# Opción 1: Ruby (incluido en macOS)
ruby -run -e httpd . -p 8080

# Opción 2: Python 3
python3 -m http.server 8080

# Opción 3: VS Code -> extensión "Live Server" -> clic derecho en index.html -> Open with Live Server
```

Después abre `http://localhost:8080` en tu navegador.

## Cómo sustituir el logo o cambiar a SVG

El motor 3D lee la ruta definida en `js/data.js`:

```js
logoPath: './assets/images/logo.png',
```

- Para actualizar el logo manteniendo el nombre, reemplaza `assets/images/logo.png`.
- Si prefieres usar un archivo vectorial, coloca `assets/images/logo.svg` y actualiza `logoPath: './assets/images/logo.svg'` en `js/data.js`.
- El motor 3D recorta automáticamente el emblema de forma circular, genera su relieve sutil (*bump map*), aplica acabado acrílico satinado y renderiza una cara trasera bicolor (**La Profe PerdIA** + **EDUCAR • INSPIRAR • EQUILIBRAR**) al girarlo 360°.

## Cómo editar cursos, servicios o recursos gratuitos

Todo el contenido está centralizado en `js/data.js`:
- **`COURSES_MENU`**: controla los cursos del menú desplegable de la derecha y los botones de filtro rápido.
- **`SERVICES`**: clases, talleres y formaciones (cada uno incluye `courses: [...]` para filtrarse automáticamente al elegir un curso).
- **`RESOURCES`**: galería filtrable de guías PDF, vídeos, dinámicas de gamificación e IA.
- **`SITE_CONFIG.formIntegration.formspreeEndpoint`**: pega aquí tu URL de [Formspree](https://formspree.io/) para recibir los mensajes del formulario en tu correo.

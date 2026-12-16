# Web Oficial — ProfePerdIA (by Cris Méndez)

Web interactiva (SPA) de **ProfePerdIA (by Cris Méndez)** enfocada exclusivamente en **Educación Infantil (5 años) hasta 6.º de Primaria**, con emblema 3D interactivo en Three.js, galería protagonista de juegos y recursos IA, sección destacada del **Proyecto Tardígrados y Ciencia en Familia** y contacto directo.

🌐 **Web publicada:** https://cmrteacher.github.io/profeperdia/

## Estructura de carpetas

```text
profeperdia/
├── index.html                  # SPA semántica HTML5, SEO, menú desplegable derecho e Import Map
├── README.md                   # Esta guía
├── assets/
│   └── images/
│       ├── logo.png            # Logo oficial cargado automáticamente por el motor 3D
│       ├── favicon.png         # Favicon circular
│       └── profe-foto.jpg      # (Opcional) Coloca aquí tu foto personal para "Sobre mí"
├── videos/
│   └── README.md               # Carpeta lista para añadir vídeos .mp4 del Proyecto Tardígrados
├── css/
│   └── styles.css              # Paleta extraída del logo, glassmorphism, desplegable y tilt 3D
└── js/
    ├── main.js                 # Inicialización general y animaciones GSAP ScrollTrigger
    ├── data.js                 # Contenidos editables (juegos, recursos IA, Tardígrados, biografía)
    ├── scene3d.js              # Motor 3D interactivo en Three.js (extrusión, partículas, giroscopio)
    └── ui.js                   # Menú desplegable, 6 filtros, galería de vídeos y botón copiar correo
```

## Cómo actualizar contenidos fácilmente (`js/data.js`)

- **Enlace de Instagram:** edita `SITE_CONFIG.instagramUrl` (actualmente `https://instagram.com/profeperdia`).
- **Juegos y Recursos IA:** añade elementos en `GAMES_AND_RESOURCES` usando las etiquetas de etapa: `'infantil'`, `'primaria-1-2'`, `'primaria-3-4'`, `'primaria-5-6'`, `'recursos-ia'`.
- **Vídeos del Proyecto Tardígrados:** edita `TARDIGRADOS_VIDEOS` con archivos locales `./videos/tu-video.mp4` o enlaces embed de YouTube / Google Drive.

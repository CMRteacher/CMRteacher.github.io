/**
 * ============================================================================
 * DATA.JS — Centro de contenidos editable de ProfePerdIA (by Cris Méndez)
 * ============================================================================
 * Etapas: Educación Infantil (5 años) hasta 6.º de Primaria + Recursos IA
 * Proyecto educativo abierto para alumnado, familias y docentes.
 *
 * Para añadir nuevos juegos, recursos o vídeos del Proyecto Tardígrados,
 * solo tienes que añadir un nuevo bloque en el array correspondiente y guardar.
 */

export const SITE_CONFIG = {
  brandName: 'ProfePerdIA',
  fullTitle: 'La Profe PerdIA',
  authorName: 'Cris Méndez',
  handle: '@profeperdia',
  motto: 'EDUCAR • INSPIRAR • EQUILIBRAR',
  tagline: 'Intentando aprender de lo que me rodea... y no perderme en el intento :)',

  /**
   * Enlace principal de Instagram (al hacer clic en "ProfePerdIA" o en el botón destacado).
   * Cambia aquí el usuario exacto si lo necesitas en el futuro.
   */
  instagramUrl: 'https://instagram.com/profeperdia',

  /**
   * Ruta del logo oficial que carga el motor 3D de Three.js automáticamente.
   */
  logoPath: './assets/images/logo.png',

  /**
   * Foto personal opcional para la sección "Sobre mí" (Cris Méndez).
   * Coloca tu foto real como "assets/images/profe-foto.jpg" y se mostrará automáticamente.
   */
  portraitPath: './assets/images/profe-foto.jpg',

  /**
   * Contacto directo oficial (sin formularios complejos ni venta de clases)
   */
  contact: {
    email: 'cmenrod573@g.educaand.es',
    school: 'C.E.I.P. Muelle del Tinto · Educación Infantil y Primaria',
  },

  socials: [
    {
      name: 'Instagram',
      handle: '@profeperdia',
      url: 'https://instagram.com/profeperdia',
      color: 'hover:text-pink-600 hover:border-pink-300',
    },
    {
      name: 'C.E.I.P. Muelle del Tinto',
      handle: '@ceipmuelledeltinto',
      url: 'https://www.instagram.com/ceipmuelledeltinto/',
      color: 'hover:text-emerald-600 hover:border-emerald-300',
    },
    {
      name: 'GitHub',
      handle: 'CMRteacher',
      url: 'https://github.com/CMRteacher',
      color: 'hover:text-slate-900 hover:border-slate-400',
    },
  ],
};

/**
 * Filtros oficiales de Juegos y Recursos (sincronizados con el menú desplegable derecho)
 * Exclusivamente de Educación Infantil (5 años) a 6.º de Primaria + Recursos IA
 */
export const STAGE_FILTERS = [
  {
    id: 'todos',
    label: 'Todos',
    description: 'Ver todos los juegos interactivos y recursos de Infantil y Primaria',
    accent: 'cyan',
  },
  {
    id: 'infantil',
    label: 'Infantil (5 años)',
    description: 'Exploradores del Cielo: 12 juegos de aves, lectoescritura y mates iniciales',
    accent: 'gold',
  },
  {
    id: 'primaria-1-2',
    label: '1.º - 2.º Primaria',
    description: 'Cálculo mental, iniciación al ajedrez y ciencia manipulativa',
    accent: 'mint',
  },
  {
    id: 'primaria-3-4',
    label: '3.º - 4.º Primaria',
    description: 'Sogatira Matemática Doñana, Ajedrez 3D y laboratorio escolar',
    accent: 'cyan',
  },
  {
    id: 'primaria-5-6',
    label: '5.º - 6.º Primaria',
    description: 'Club de Ajedrez 3D, retos científicos, Tardígrados y pensamiento crítico',
    accent: 'magenta',
  },
  {
    id: 'recursos-ia',
    label: 'Recursos IA',
    description: 'Guías prácticas, prompts creativos y gamificación con IA para docentes y familias',
    accent: 'magenta',
  },
];

/**
 * Galería principal: Juegos Interactivos (ya publicados) + Recursos de Aula e IA
 * Todos filtrables con las 6 pestañas oficiales.
 */
export const GAMES_AND_RESOURCES = [
  // ---- JUEGOS INTERACTIVOS YA PUBLICADOS EN GITHUB PAGES ----
  {
    id: 'infantil-5-anos',
    kind: 'juego',
    title: 'Infantil 5 Años — Exploradores del Cielo (12 Juegos)',
    badge: '🎮 Juego PWA · 12 Minijuegos',
    emoji: '🦅',
    accent: 'gold',
    stages: ['infantil'],
    stageLabel: 'Infantil (5 años) · PDI, Tablet y Familias',
    description:
      'Suite educativa interactiva con 12 juegos sobre aves voladoras, música orquestal y cantos reales: Super Aventura del Tucán y el Colibrí, Comecocos de laberinto, Sumas y Restas en el Cielo, Memoria Real 3D y ruleta con voz.',
    highlights: [
      '12 minijuegos de ciencia, sílabas, lectura y cálculo visual',
      '37 aves reales con fotografías y cantos auténticos',
      'Listo para Pizarra Digital Interactiva (PDI) y casa',
    ],
    playUrl: 'https://cmrteacher.github.io/juego-infantil-5-anos/',
    repoUrl: 'https://github.com/CMRteacher/juego-infantil-5-anos',
    tags: ['Infantil 5 años', 'Aves', 'PDI'],
  },
  {
    id: 'ajedrez-3d',
    kind: 'juego',
    title: 'Club de Ajedrez 3D — C.E.I.P. Muelle del Tinto',
    badge: '🎮 Juego 3D · Multijugador',
    emoji: '♟️',
    accent: 'cyan',
    stages: ['primaria-3-4', 'primaria-5-6'],
    stageLabel: '3.º - 4.º y 5.º - 6.º Primaria · Club Escolar',
    description:
      'Arena interactiva de Ajedrez en 3D y 2D creada con Three.js y Firebase: juega contra la máquina, reta a un compañero en duelo 2 jugadores, entra en la Academia ProfePerdIA y sube al Salón de la Fama.',
    highlights: [
      'Tablero 3D personalizable y vista 2D clara',
      'Online desde casa, Duelo 2P y reto «Ponme a Prueba»',
      'Perfil escolar con PIN y Salón de la Fama del cole',
    ],
    playUrl: 'https://cmrteacher.github.io/ajedrez-3d-muelledeltinto/',
    repoUrl: 'https://github.com/CMRteacher/ajedrez-3d-muelledeltinto',
    tags: ['Ajedrez 3D', 'Lógica', 'Primaria'],
  },
  {
    id: 'sogatira-donana',
    kind: 'juego',
    title: 'Sogatira Matemática 3D — Expedición Doñana',
    badge: '🎮 Matemáticas 3D · Huelva',
    emoji: '🪢',
    accent: 'mint',
    stages: ['primaria-1-2', 'primaria-3-4', 'primaria-5-6'],
    stageLabel: '1.º a 6.º Primaria · Pizarra Digital',
    description:
      'Duelo de cálculo mental y agilidad matemática en 3D ambientado en la Expedición Doñana para el C.E.I.P. Muelle del Tinto. Perfecto para jugar por equipos en el aula y disfrutar las mates en grupo.',
    highlights: [
      'Competición cooperativa por equipos en tiempo real',
      'Ambientación natural inspirada en Doñana (Huelva)',
      'Gamificación real del cálculo mental en Primaria',
    ],
    playUrl: 'https://cmrteacher.github.io/sogatiramatematicaHuelva/',
    repoUrl: 'https://github.com/CMRteacher/sogatiramatematicaHuelva',
    tags: ['Matemáticas', 'Doñana', 'Equipos'],
  },
  {
    id: 'ajedrez-clasico',
    kind: 'juego',
    title: 'Ajedrez C.E.I.P. Muelle del Tinto (Edición Clásica)',
    badge: '🎮 Ajedrez Escolar',
    emoji: '👑',
    accent: 'magenta',
    stages: ['primaria-1-2', 'primaria-3-4'],
    stageLabel: '1.º - 2.º y 3.º - 4.º Primaria',
    description:
      'Versión ágil y directa del ajedrez escolar para iniciarse en el movimiento de piezas, táctica básica y partidas rápidas desde cualquier ordenador o tablet.',
    highlights: [
      'Carga instantánea y controles muy intuitivos',
      'Ideal para iniciación al ajedrez en primer y segundo ciclo',
      'Creado para el alumnado del C.E.I.P. Muelle del Tinto',
    ],
    playUrl: 'https://cmrteacher.github.io/ajedrezCeipMuelleDelTinto/',
    repoUrl: 'https://github.com/CMRteacher/ajedrezCeipMuelleDelTinto',
    tags: ['Ajedrez', 'Iniciación', 'Primaria'],
  },
  {
    id: 'aves-voladoras-especial',
    kind: 'juego',
    title: '12 Juegos Aves Voladoras — Edición Especial Infantil',
    badge: '🎮 Infantil 5 Años',
    emoji: '🦜',
    accent: 'cyan',
    stages: ['infantil'],
    stageLabel: 'Infantil (5 años)',
    description:
      'Edición especial interactiva de los 12 juegos de aves voladoras para Educación Infantil 5 años: sílabas, series, intrusos, memoria y curiosidad natural jugando sin descargas.',
    highlights: [
      '12 retos interactivos adaptados a 5 años',
      'Diseño luminoso, cercano y accesible en tablet o PDI',
      'Ideal para disfrutar también en familia desde casa',
    ],
    playUrl: 'https://cmrteacher.github.io/Juegos-Aves-Voladoras-Iv-n/',
    repoUrl: 'https://github.com/CMRteacher/Juegos-Aves-Voladoras-Iv-n',
    tags: ['Infantil 5 años', 'Aves', 'Familias'],
  },

  // ---- RECURSOS IA Y MATERIALES ABIERTOS DE AULA ----
  {
    id: 'res-ia-docentes',
    kind: 'recurso',
    title: 'Guía Práctica de IA para Maestros y Familias Curiosas',
    badge: '🤖 Recurso IA · Prompts',
    emoji: '✨',
    accent: 'magenta',
    stages: ['recursos-ia', 'infantil', 'primaria-1-2', 'primaria-3-4', 'primaria-5-6'],
    stageLabel: 'Recursos IA · Infantil y Primaria',
    description:
      'Cómo utilizar la Inteligencia Artificial de forma ética, creativa y cercana para diseñar cuentos personalizados, juegos interactivos, experimentos y adaptaciones multinivel.',
    highlights: [
      '15 prompts probados en aulas reales de Infantil y Primaria',
      'Ideas para crear juegos web interactivos sin saber programar',
      'Criterios de cuidado, privacidad y mirada pedagógica',
    ],
    previewNote:
      'Recurso abierto pensado para compartir entre docentes y familias. Escribe a cmenrod573@g.educaand.es o por Instagram si quieres recibir la versión completa en PDF o colaborar.',
    tags: ['IA Educativa', 'Prompts', 'Docentes'],
  },
  {
    id: 'res-ia-cuentos',
    kind: 'recurso',
    title: 'Laboratorio de Cuentos, Canciones y Retos con IA',
    badge: '🤖 Recurso IA · Creatividad',
    emoji: '🎨',
    accent: 'cyan',
    stages: ['recursos-ia', 'infantil', 'primaria-1-2'],
    stageLabel: 'Recursos IA · Infantil y 1.º - 2.º Primaria',
    description:
      'Flujo paso a paso para convertir las preguntas infinitas del alumnado en historias ilustradas, canciones didácticas y fichas visuales inclusivas apoyadas en IA.',
    highlights: [
      'Plantillas de prompts para proyectos de aula (aves, animales, espacio)',
      'Adaptación de textos a lectura fácil y apoyo visual',
      'Actividades para implicar a las familias desde casa',
    ],
    previewNote:
      'Incluye ejemplos reales utilizados en aula de Infantil 5 años y primer ciclo de Primaria.',
    tags: ['Cuentos', 'Inclusión', 'Recursos IA'],
  },
  {
    id: 'res-ciencia-experimentos',
    kind: 'recurso',
    title: 'Cuaderno de Pequeños Científicos: Experimentos y Lupa',
    badge: '🔬 Ciencia en el Aula',
    emoji: '🧪',
    accent: 'mint',
    stages: ['primaria-1-2', 'primaria-3-4', 'primaria-5-6'],
    stageLabel: '1.º a 6.º Primaria · Ciencia en Familia',
    description:
      'Fichas de observación científica, cuaderno de hipótesis y experimentos sencillos con materiales cotidianos para llevar el método científico al aula y a la mesa de casa.',
    highlights: [
      'Plantilla imprimible de «Diario de Observación Científica»',
      'Retos de ciencia cotidiana para hacer con familias en clase',
      'Enfoque manipulativo: observar, preguntar y comprobar',
    ],
    previewNote:
      'Basado en nuestras sesiones de ciencia participativa y observación con lupa y microscopio.',
    tags: ['Ciencia', 'Microscopio', 'Familias'],
  },
  {
    id: 'res-ia-gamificacion',
    kind: 'recurso',
    title: 'Kit de Gamificación y Escape Rooms Escolares con IA',
    badge: '🤖 Recurso IA · Gamificación',
    emoji: '🧩',
    accent: 'gold',
    stages: ['recursos-ia', 'primaria-3-4', 'primaria-5-6'],
    stageLabel: 'Recursos IA · 3.º a 6.º Primaria',
    description:
      'Cómo diseñar misiones cooperativas, tableros de retos y pequeños escape rooms curriculares combinando narrativa, juego de mesa y herramientas de Inteligencia Artificial.',
    highlights: [
      'Estructura lista para crear una misión en 20 minutos',
      'Cartas de «Pregunta Infinita» y retos cooperativos',
      'Evaluación divertida y aprendizaje que realmente se queda',
    ],
    previewNote:
      'Material abierto para maestras, maestros y equipos docentes que quieran experimentar en el aula.',
    tags: ['Gamificación', 'Escape Room', 'Recursos IA'],
  },
];

/**
 * Proyecto Tardígrados y Ciencia en Familia — Pilares + Galería de Vídeos y Evidencias
 */
export const TARDIGRADOS_PILLARS = [
  {
    icon: 'microscope',
    accent: 'mint',
    eyebrow: 'Fase 1 · Investigación en el colegio',
    title: 'La búsqueda y observación científica',
    description:
      'Salimos a explorar el entorno del colegio en busca de musgo y líquenes húmedos, preparamos nuestras propias muestras y miramos a través del microscopio con ojos de auténticos científicos hasta descubrir a los fascinantes «osos de agua».',
    bullets: [
      'Recogida respetuosa de muestras naturales y cuaderno de campo',
      'Uso real de lupas binoculares y microscopios escolares',
      'Formulación de hipótesis, dibujos de observación y preguntas infinitas',
    ],
  },
  {
    icon: 'users',
    accent: 'magenta',
    eyebrow: 'Fase 2 · Puertas abiertas',
    title: 'Familias en el aula como uno más',
    description:
      'Madres y padres entran en clase sin ser meros espectadores: se sientan en las mesas de laboratorio, comparten microscopio, investigan junto a los equipos y disfrutan el asombro de aprender codo con codo con sus hijos e hijas.',
    bullets: [
      'Aprendizaje compartido entre alumnado, familias y maestra',
      'Talleres cooperativos por estaciones científicas',
      'Vínculo real entre el colegio, el cuidado y la curiosidad en casa',
    ],
  },
];

/**
 * Galería de Vídeos y Evidencias del Proyecto Tardígrados
 * ----------------------------------------------------------------------------
 * Cómo incrustar tus vídeos reales:
 * - Opción A (Local .mp4): guarda tu archivo en /videos/mi-video.mp4 y pon:
 *     type: 'mp4', src: './videos/mi-video.mp4'
 * - Opción B (YouTube): pon:
 *     type: 'youtube', src: 'https://www.youtube.com/embed/ID_DEL_VIDEO'
 * - Opción C (Google Drive): pon:
 *     type: 'drive', src: 'https://drive.google.com/file/d/ID_DEL_ARCHIVO/preview'
 * Mientras `src` esté vacío (''), se muestra una tarjeta visual limpia lista para enlazar.
 */
export const TARDIGRADOS_VIDEOS = [
  {
    id: 'vid-01',
    step: 'Actividad 01 · Trabajo de campo',
    title: 'A la caza del musgo: preparando nuestras muestras',
    description:
      'El alumnado recoge pequeños fragmentos de musgo, aprende a hidratarlos en placas de Petri y prepara el laboratorio para iniciar la búsqueda microscópica.',
    type: 'mp4', // 'mp4' | 'youtube' | 'drive'
    src: '', // Ej: './videos/busqueda-musgo.mp4' o URL embed de YouTube/Drive
    placeholderHint: './videos/busqueda-musgo.mp4',
    accent: 'mint',
  },
  {
    id: 'vid-02',
    step: 'Actividad 02 · Microscopio en vivo',
    title: '¡Encontramos un tardígrado! Observación al microscopio',
    description:
      'El momento mágico de la sorpresa: enfocando las muestras y observando en pantalla cómo se mueven los pequeños osos de agua mientras anotamos todo lo que vemos.',
    type: 'mp4',
    src: '', // Ej: './videos/observacion-tardigrado.mp4'
    placeholderHint: './videos/observacion-tardigrado.mp4',
    accent: 'cyan',
  },
  {
    id: 'vid-03',
    step: 'Actividad 03 · Ciencia en familia',
    title: 'Familias investigadoras en el aula',
    description:
      'Madres, padres y alumnado compartiendo estaciones científicas, microscopios y sonrisas: cuando las familias entran al aula como uno más, el aprendizaje se multiplica.',
    type: 'mp4',
    src: '', // Ej: './videos/familias-en-el-aula.mp4'
    placeholderHint: './videos/familias-en-el-aula.mp4',
    accent: 'magenta',
  },
];

/**
 * Trayectoria y pilares de Cris Méndez (Sección "Sobre mí")
 */
export const CREDENTIALS = [
  {
    icon: 'map',
    accent: 'cyan',
    title: 'Trayectoria en 3 Comunidades',
    subtitle: 'Madrid · Aragón · Andalucía',
    description:
      'Maestra de Educación Infantil y Primaria con experiencia en aulas diversas de la Comunidad de Madrid, Aragón y Andalucía, sumando miradas y aprendizajes en cada centro.',
  },
  {
    icon: 'globe',
    accent: 'gold',
    title: 'Experiencia Internacional Erasmus',
    subtitle: 'Estancia en el extranjero',
    description:
      'Estancia formativa en el extranjero dentro de un proyecto Erasmus, trayendo nuevas metodologías activas, inspiración europea y apertura cultural al día a día del aula.',
  },
  {
    icon: 'flask',
    accent: 'mint',
    title: 'Ciencia y Familias en el Aula',
    subtitle: 'Observar y compartir',
    description:
      'Apasionada de la ciencia manipulativa, los proyectos vivos como el de los Tardígrados y la participación real de las familias como parte activa del aprendizaje.',
  },
  {
    icon: 'sparkles',
    accent: 'magenta',
    title: 'Gamificación e IA Creativa',
    subtitle: 'Tecnología con cuidado',
    description:
      'Creación de juegos interactivos propios y uso creativo, humano y responsable de la Inteligencia Artificial para motivar, incluir y despertar preguntas infinitas.',
  },
];

/**
 * Voces de la comunidad educativa (Infantil, Primaria, familias y docentes)
 */
export const TESTIMONIOS = [
  {
    id: 't1',
    author: 'Elena Rodríguez',
    initials: 'ER',
    role: 'Maestra de Educación Infantil',
    course: 'Infantil (5 años) · Exploradores del Cielo',
    rating: 5,
    quote:
      'Los 12 juegos de aves en la Pizarra Digital tienen a toda la clase fascinada. Escuchar los cantos reales y jugar a las sílabas y sumas en el cielo hace que aprendan sin darse ni cuenta.',
    accent: 'gold',
  },
  {
    id: 't2',
    author: 'Carlos y Ana G.',
    initials: 'CA',
    role: 'Familia de Primaria',
    course: 'Proyecto Tardígrados y Ciencia en Familia',
    rating: 5,
    quote:
      'Entrar al aula a buscar tardígrados con el microscopio junto a nuestros hijos fue inolvidable. Cris consigue que el colegio sea un lugar lleno de cuidado, ilusión y ciencia de verdad.',
    accent: 'mint',
  },
  {
    id: 't3',
    author: 'Laura Morales',
    initials: 'LM',
    role: 'Madre de alumno de 5.º de Primaria',
    course: 'Club de Ajedrez 3D y Sogatira Matemática',
    rating: 5,
    quote:
      'En casa no para de retarnos al Ajedrez 3D y a la Sogatira Matemática de Doñana. Es increíble ver cómo la gamificación bien pensada despierta tantas ganas de pensar y compartir.',
    accent: 'cyan',
  },
  {
    id: 't4',
    author: 'Javier Ruiz',
    initials: 'JR',
    role: 'Maestro de Educación Primaria',
    course: 'Recursos IA y Gamificación en el Aula',
    rating: 5,
    quote:
      'El enfoque de ProfePerdIA con la Inteligencia Artificial es justo lo que hacía falta en los colegios: práctico, creativo y siempre poniendo en el centro el cuidado y a las personas.',
    accent: 'magenta',
  },
];

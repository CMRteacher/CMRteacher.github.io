/**
 * ============================================================================
 * DATA.JS — Centro de contenidos editable de ProfePerdIA (@profeperdIA)
 * ============================================================================
 * Para añadir nuevos juegos, recursos gratuitos, servicios, cursos o testimonios
 * en el futuro, solo tienes que añadir un nuevo bloque en el array correspondiente
 * y guardar. La web se actualizará automáticamente.
 */

export const SITE_CONFIG = {
  brandName: 'ProfePerdIA',
  fullTitle: 'La Profe PerdIA',
  handle: '@profeperdIA',
  motto: 'EDUCAR • INSPIRAR • EQUILIBRAR',
  tagline: 'Intentando aprender de lo que me rodea... y no perderme en el intento :)',

  /**
   * Ruta del logo oficial que carga el motor 3D de Three.js automáticamente.
   * Acepta PNG, SVG, JPG o WebP (se recorta y bisela de forma circular en 3D).
   */
  logoPath: './assets/images/logo.png',

  /**
   * Foto personal opcional para la sección "Sobre mí".
   * Coloca tu foto real como "assets/images/profe-foto.jpg" y se mostrará automáticamente.
   * Si el archivo aún no existe, se mostrará una tarjeta ilustrada elegante con el logo.
   */
  portraitPath: './assets/images/profe-foto.jpg',

  /**
   * Contacto y redes sociales
   */
  contact: {
    email: 'hola@profeperdia.com',
    whatsappNumber: '34600000000', // Formato internacional sin '+' ni espacios
    whatsappDefaultMessage:
      '¡Hola ProfePerdIA! He visto tu web y tus juegos interactivos y me gustaría recibir información.',
    location: 'C.E.I.P. Muelle del Tinto · Clases online y talleres',
    schedule: 'Lunes a Viernes · 10:00 – 20:00 (CET)',
  },

  /**
   * Integración de Formulario (Formspree o EmailJS)
   */
  formIntegration: {
    formspreeEndpoint: '', // Ej: 'https://formspree.io/f/xxxxxxxx'
  },

  socials: [
    {
      name: 'Instagram',
      handle: '@laprofeperdia',
      url: 'https://www.instagram.com/laprofeperdia/',
      color: 'hover:text-pink-600 hover:border-pink-300',
    },
    {
      name: 'CEIP Muelle del Tinto',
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
 * Cursos y niveles educativos (alimenta el menú desplegable de la derecha y los filtros)
 */
export const COURSES_MENU = [
  {
    id: 'todos',
    label: 'Todos los cursos',
    shortLabel: 'Todos',
    description: 'Ver todos los juegos, clases, talleres y formaciones',
    accent: 'cyan',
  },
  {
    id: 'infantil',
    label: 'Infantil (5 años)',
    shortLabel: 'Infantil 5 años',
    description: 'Exploradores del Cielo: 12 juegos interactivos de aves y PDI',
    accent: 'gold',
  },
  {
    id: 'primaria',
    label: 'Educación Primaria',
    shortLabel: 'Primaria',
    description: 'Ajedrez 3D, Sogatira Matemática Doñana, ciencia y refuerzo',
    accent: 'mint',
  },
  {
    id: 'eso',
    label: 'ESO (1.º a 4.º)',
    shortLabel: 'ESO',
    description: 'Ciencias, Física y Química, ajedrez y técnicas de estudio',
    accent: 'cyan',
  },
  {
    id: 'bachillerato',
    label: 'Bachillerato y Acceso',
    shortLabel: 'Bachillerato',
    description: 'Preparación de exámenes, mapas visuales e IA con criterio',
    accent: 'gold',
  },
  {
    id: 'docentes',
    label: 'Docentes y Centros',
    shortLabel: 'Docentes',
    description: 'Gamificación, recursos digitales e IA aplicada al aula',
    accent: 'magenta',
  },
  {
    id: 'familias',
    label: 'Familias y Orientación',
    shortLabel: 'Familias',
    description: 'Juegos en casa, asesorías educativas y ciencia en familia',
    accent: 'mint',
  },
];

/**
 * Juegos Interactivos ya creados por ProfePerdIA (publicados en GitHub Pages)
 */
export const GAMES = [
  {
    id: 'ajedrez-3d',
    title: 'Club de Ajedrez 3D — C.E.I.P. Muelle del Tinto',
    badge: 'Juego 3D · Multijugador',
    emoji: '♟️',
    accent: 'cyan',
    courses: ['primaria', 'eso', 'docentes', 'familias'],
    courseLabel: 'Primaria · ESO · Club Escolar',
    description:
      'Arena interactiva de Ajedrez en 3D y 2D con Three.js y Firebase: juega contra la máquina, reta a un compañero en duelo 2 jugadores, entra en la Academia ProfePerdIA y sube al Salón de la Fama.',
    highlights: [
      'Tablero 3D personalizable y modo 2D',
      'Online desde casa, Duelo 2P y «Ponme a Prueba»',
      'Perfil escolar con PIN y Salón de la Fama',
    ],
    playUrl: 'https://cmrteacher.github.io/ajedrez-3d-muelledeltinto/',
    repoUrl: 'https://github.com/CMRteacher/ajedrez-3d-muelledeltinto',
    featured: true,
  },
  {
    id: 'sogatira-donana',
    title: 'Sogatira Matemática 3D — Expedición Doñana',
    badge: 'Matemáticas 3D · Huelva',
    emoji: '🪢',
    accent: 'mint',
    courses: ['primaria', 'eso', 'docentes'],
    courseLabel: 'Primaria · ESO · Pizarra Digital',
    description:
      'Duelo de cálculo mental y agilidad matemática en 3D ambientado en la Expedición Doñana para el C.E.I.P. Muelle del Tinto. Ideal para equipos en Pizarra Digital Interactiva (PDI) y aula activa.',
    highlights: [
      'Competición por equipos en tiempo real',
      'Ambientación natural de Doñana (Huelva)',
      'Aprendizaje gamificado del cálculo mental',
    ],
    playUrl: 'https://cmrteacher.github.io/sogatiramatematicaHuelva/',
    repoUrl: 'https://github.com/CMRteacher/sogatiramatematicaHuelva',
    featured: true,
  },
  {
    id: 'infantil-5-anos',
    title: 'Infantil 5 Años — Exploradores del Cielo (12 Juegos)',
    badge: 'Suite PWA · 12 Juegos',
    emoji: '🦅',
    accent: 'gold',
    courses: ['infantil', 'familias', 'docentes'],
    courseLabel: 'Educación Infantil (5 años) · PDI y Tablet',
    description:
      'Suite educativa interactiva con 12 juegos de aves voladoras, música orquestal y cantos reales: Super Aventura del Tucán y el Colibrí, Comecocos de laberinto, Sumas y Restas en el Cielo, Memoria Real 3D y ruleta con voz.',
    highlights: [
      '12 minijuegos de ciencia, lectoescritura y mates',
      'Fotografías y cantos reales de 37 aves',
      'Optimizado para Pizarra Digital, tablet y familias',
    ],
    playUrl: 'https://cmrteacher.github.io/juego-infantil-5-anos/',
    repoUrl: 'https://github.com/CMRteacher/juego-infantil-5-anos',
    featured: true,
  },
  {
    id: 'ajedrez-clasico',
    title: 'Ajedrez C.E.I.P. Muelle del Tinto (Edición Clásica)',
    badge: 'Ajedrez Escolar',
    emoji: '👑',
    accent: 'magenta',
    courses: ['primaria', 'eso', 'familias'],
    courseLabel: 'Primaria · ESO',
    description:
      'Versión ágil y directa del juego de ajedrez del cole para practicar aperturas, táctica básica y partidas rápidas desde cualquier dispositivo o tablet.',
    highlights: [
      'Carga instantánea en cualquier navegador',
      'Ideal para iniciación y práctica diaria',
      'Diseñado para alumnado del C.E.I.P. Muelle del Tinto',
    ],
    playUrl: 'https://cmrteacher.github.io/ajedrezCeipMuelleDelTinto/',
    repoUrl: 'https://github.com/CMRteacher/ajedrezCeipMuelleDelTinto',
    featured: false,
  },
  {
    id: 'aves-voladoras-especial',
    title: '12 Juegos Aves Voladoras — Edición Especial Infantil',
    badge: 'Infantil 5 Años',
    emoji: '🦜',
    accent: 'cyan',
    courses: ['infantil', 'familias'],
    courseLabel: 'Educación Infantil (5 años)',
    description:
      'Edición especial interactiva de los 12 juegos de aves voladoras para Educación Infantil 5 años, perfecta para repasar sílabas, series, memoria y curiosidad natural jugando.',
    highlights: [
      '12 retos interactivos adaptados a 5 años',
      'Diseño colorido, cercano y muy intuitivo',
      'Listo para jugar online sin descargas',
    ],
    playUrl: 'https://cmrteacher.github.io/Juegos-Aves-Voladoras-Iv-n/',
    repoUrl: 'https://github.com/CMRteacher/Juegos-Aves-Voladoras-Iv-n',
    featured: false,
  },
];

/**
 * Credenciales y pilares de la sección "Sobre Mí"
 */
export const CREDENTIALS = [
  {
    icon: 'flask',
    accent: 'cyan',
    title: 'Ciencia y Curiosidad',
    subtitle: 'Aprender haciendo',
    description:
      'Transformamos conceptos complejos en experimentos cotidianos, preguntas infinitas y comprensiones que realmente se quedan.',
  },
  {
    icon: 'gamepad',
    accent: 'magenta',
    title: 'Gamificación Real',
    subtitle: 'Juegos que enseñan',
    description:
      'Dinámicas lúdicas, juegos 3D propios y narrativa para despertar la motivación intrínseca sin perder el rigor académico.',
  },
  {
    icon: 'sparkles',
    accent: 'mint',
    title: 'IA y Tecnología con Sentido',
    subtitle: 'Herramientas actuales',
    description:
      'Integración ética, creativa y accesible de la inteligencia artificial y recursos digitales al servicio de las personas.',
  },
  {
    icon: 'heart',
    accent: 'gold',
    title: 'Acompañamiento Cercano',
    subtitle: 'A tu ritmo',
    description:
      'Café, paciencia y algún plan improvisado: cada alumno tiene su forma de aprender y un espacio seguro para equivocarse y crecer.',
  },
];

/**
 * Servicios, Clases y Cursos (etiquetados por curso/nivel para filtrado instantáneo)
 */
export const SERVICES = [
  {
    id: 'clases-particulares',
    icon: 'book',
    accent: 'cyan',
    tag: '1 a 1 · Online / Presencial',
    courses: ['infantil', 'primaria', 'eso', 'bachillerato'],
    title: 'Clases Particulares Personalizadas',
    audience: 'Infantil, Primaria, ESO y Bachillerato',
    description:
      'Sesiones individuales adaptadas al ritmo, estilo de aprendizaje y objetivos de cada estudiante. Refuerzo en ciencias, matemáticas y hábitos de estudio.',
    highlights: [
      'Plan personalizado desde el día 1',
      'Seguimiento cercano con la familia',
      'Materiales visuales y juegos propios',
    ],
  },
  {
    id: 'talleres-ciencia',
    icon: 'flask',
    accent: 'mint',
    tag: 'Grupos reducidos',
    courses: ['infantil', 'primaria', 'eso', 'familias'],
    title: 'Talleres de Ciencia y Experimentos',
    audience: 'Infantil, Primaria, ESO y familias curiosas',
    description:
      'Laboratorios creativos donde la curiosidad manda: experimentación práctica, pensamiento científico y retos en equipo que despiertan vocaciones.',
    highlights: [
      'Experimentos seguros y sorprendentes',
      'Preguntas abiertas y método científico',
      'Guía descargable tras cada sesión',
    ],
  },
  {
    id: 'preparacion-examenes',
    icon: 'target',
    accent: 'gold',
    tag: 'Enfoque práctico',
    courses: ['eso', 'bachillerato'],
    title: 'Preparación de Exámenes y Técnicas de Estudio',
    audience: 'Estudiantes de ESO, Bachillerato y pruebas de acceso',
    description:
      'Aprende a estudiar sin memorizar a ciegas: organización semanal, mapas mentales, gestión de los nervios y simulacros comentados paso a paso.',
    highlights: [
      'Calendario realista sin agobios',
      'Estrategias de memoria activa',
      'Resolución guiada de exámenes reales',
    ],
  },
  {
    id: 'gamificacion-aula',
    icon: 'gamepad',
    accent: 'magenta',
    tag: 'Curso / Mentoría',
    courses: ['docentes', 'infantil', 'primaria', 'eso'],
    title: 'Gamificación y Juegos que Enseñan',
    audience: 'Docentes, centros educativos y etapas de Infantil a ESO',
    description:
      'Diseña clases inolvidables combinando narrativa, retos interactivos, aplicaciones web educativas y mecánicas de juego aplicables desde el primer lunes.',
    highlights: [
      'Plantillas y juegos interactivos reales',
      'Dinámicas con y sin pantallas',
      'Evaluación divertida y transparente',
    ],
  },
  {
    id: 'ia-educativa',
    icon: 'cpu',
    accent: 'cyan',
    tag: 'Innovación educativa',
    courses: ['docentes', 'bachillerato'],
    title: 'IA y Tecnología Aplicada al Aprendizaje',
    audience: 'Docentes y estudiantes de Bachillerato',
    description:
      'Descubre cómo usar la Inteligencia Artificial como aliada para crear recursos, personalizar explicaciones y construir tus propios juegos educativos con criterio ético.',
    highlights: [
      'Prompts educativos paso a paso',
      'Creación de materiales interactivos',
      'Pensamiento crítico y uso responsable',
    ],
  },
  {
    id: 'asesoria-familias',
    icon: 'compass',
    accent: 'mint',
    tag: 'Sesión diagnóstica',
    courses: ['familias', 'infantil', 'docentes'],
    title: 'Asesorías Educativas y Orientación',
    audience: 'Familias y docentes',
    description:
      'Un espacio cálido para resolver bloqueos académicos, reenfocar rutinas en casa o diseñar un plan de acompañamiento educativo equilibrado.',
    highlights: [
      'Diagnóstico claro en 60 minutos',
      'Hoja de ruta práctica por escrito',
      'Acompañamiento empático y realista',
    ],
  },
];

/**
 * Categorías de filtro para la galería de Recursos Gratuitos
 */
export const RESOURCE_CATEGORIES = [
  { id: 'todos', label: 'Todos los recursos' },
  { id: 'guia', label: 'Guías PDF' },
  { id: 'video', label: 'Vídeos' },
  { id: 'gamificacion', label: 'Gamificación' },
  { id: 'ia', label: 'IA Educativa' },
];

/**
 * Recursos Gratuitos / Materiales
 */
export const RESOURCES = [
  {
    id: 'res-01',
    category: 'guia',
    typeLabel: 'Guía PDF',
    level: 'Familias · Primaria y ESO',
    duration: '12 páginas · Descarga gratis',
    title: 'Kit de Supervivencia para Estudiar sin Agobios',
    description:
      'Plantillas imprimibles de organización semanal, técnica Pomodoro adaptada y trucos visuales para repasar antes de un examen.',
    tags: ['Técnicas de estudio', 'Organización', 'PDF'],
    accent: 'cyan',
    actionLabel: 'Descargar guía PDF',
    url: '#contacto',
    previewNote:
      'Incluye planificador imprimible A4, checklist de repaso activo y guía de descansos conscientes.',
  },
  {
    id: 'res-02',
    category: 'gamificacion',
    typeLabel: 'Juego / Plantilla',
    level: 'Docentes · Infantil, Primaria y ESO',
    duration: 'Listo para el aula',
    title: '5 Dinámicas Express para Activar la Curiosidad en Clase',
    description:
      'Mini-juegos de 10 minutos sin preparación compleja para romper el hielo, repasar ciencias y fomentar preguntas brillantes.',
    tags: ['Gamificación', 'Dinámicas', 'Aula activa'],
    accent: 'magenta',
    actionLabel: 'Ver dinámica',
    url: '#contacto',
    previewNote:
      'Cada dinámica incluye objetivos, tiempo estimado, variantes sin pantallas y consejos de adaptación.',
  },
  {
    id: 'res-03',
    category: 'ia',
    typeLabel: 'Artículo + Prompts',
    level: 'Docentes y Bachillerato',
    duration: '8 min de lectura',
    title: 'Guía Práctica de IA para Docentes Curiosos (sin perderse en el intento)',
    description:
      'Cómo crear ejemplos cotidianos, rúbricas claras y actividades multinivel usando IA de forma ética, humana y creativa.',
    tags: ['IA Educativa', 'Prompts', 'Productividad'],
    accent: 'mint',
    actionLabel: 'Explorar guía IA',
    url: '#contacto',
    previewNote:
      '15 prompts probados en aula real, criterios de privacidad y checklist para fomentar el pensamiento crítico.',
  },
  {
    id: 'res-04',
    category: 'video',
    typeLabel: 'Vídeo Taller',
    level: 'Ciencias · Todos los niveles',
    duration: '14 min · Vídeo explicativo',
    title: 'Experimentos con Materiales de Casa que Explican Grandes Leyes',
    description:
      'Tres experimentos visuales muy sencillos (densidad, presión y reacciones ácido-base) explicados paso a paso con humor y rigor.',
    tags: ['Ciencia', 'Experimentos', 'Vídeo'],
    accent: 'gold',
    actionLabel: 'Ver vídeo resumen',
    url: '#contacto',
    previewNote:
      'Con lista de materiales cotidianos, explicación científica clara y preguntas reto para hacer en familia.',
  },
  {
    id: 'res-05',
    category: 'guia',
    typeLabel: 'Cuaderno PDF',
    level: 'ESO y Bachillerato',
    duration: '18 páginas · Gratis',
    title: 'Cuaderno de Mapas Visuales para Entender Física y Química',
    description:
      'Esquemas claros con códigos de color, analogías memorables y ejercicios resueltos para perderle el miedo a las fórmulas.',
    tags: ['Física y Química', 'Visual Thinking', 'PDF'],
    accent: 'cyan',
    actionLabel: 'Descargar cuaderno',
    url: '#contacto',
    previewNote:
      'Ideal para imprimir o usar en tablet. Cubre formulación básica, magnitudes, fuerzas y energía.',
  },
  {
    id: 'res-06',
    category: 'gamificacion',
    typeLabel: 'Plantilla editable',
    level: 'Docentes innovadores',
    duration: 'Plantilla interactiva',
    title: 'Tablero de Misiones Científicas: Aprender Jugando',
    description:
      'Sistema de insignias, retos cooperativos y cartas de sorpresa para convertir cualquier unidad didáctica en una aventura.',
    tags: ['Misiones', 'Aprendizaje real', 'Plantilla'],
    accent: 'magenta',
    actionLabel: 'Solicitar plantilla',
    url: '#contacto',
    previewNote:
      'Compatible con aula presencial y digital. Incluye cartas de "Pregunta Infinita" y "Plan Improvisado".',
  },
];

/**
 * Testimonios de Alumnos, Familias y Docentes
 */
export const TESTIMONIOS = [
  {
    id: 't1',
    author: 'Laura Morales',
    initials: 'LM',
    role: 'Madre de alumno de 3.º ESO',
    course: 'Clases Particulares de Ciencias',
    rating: 5,
    quote:
      'Mi hijo pasó de odiar Física y Química a explicarnos los experimentos en la cena. ProfePerdIA tiene una paciencia infinita y una manera muy cercana de hacer fácil lo que parecía imposible.',
    accent: 'cyan',
  },
  {
    id: 't2',
    author: 'Mateo Sánchez',
    initials: 'MS',
    role: 'Estudiante de 1.º Bachillerato',
    course: 'Preparación de Exámenes y Técnicas de Estudio',
    rating: 5,
    quote:
      'Antes estudiaba horas sin enterarme de nada. Con sus esquemas visuales y sus retos de repaso subí tres puntos en un trimestre y, sobre todo, dejé de ponerme nervioso en los exámenes.',
    accent: 'magenta',
  },
  {
    id: 't3',
    author: 'Elena Rodríguez',
    initials: 'ER',
    role: 'Maestra de Educación Infantil',
    course: 'Suite de Juegos Infantil 5 Años y Gamificación',
    rating: 5,
    quote:
      'Los juegos de aves en la Pizarra Digital y las formaciones de La Profe PerdIA son un soplo de aire fresco. Nada de teoría aburrida: sales con ideas brillantes y juegos listos para el lunes.',
    accent: 'mint',
  },
  {
    id: 't4',
    author: 'Carlos y Ana G.',
    initials: 'CA',
    role: 'Familia de alumna de 6.º Primaria',
    course: 'Club de Ajedrez 3D y Taller de Ciencia',
    rating: 5,
    quote:
      'Sofía cuenta los días para jugar al Ajedrez 3D y participar en los talleres. Verla preguntar, probar, equivocarse sin miedo y sonreír mientras aprende no tiene precio.',
    accent: 'gold',
  },
  {
    id: 't5',
    author: 'Javier Ruiz',
    initials: 'JR',
    role: 'Profesor de Secundaria',
    course: 'Asesoría de Recursos Interactivos e IA',
    rating: 5,
    quote:
      'Tenía miedo de que la IA complicara mis clases y ProfePerdIA me enseñó a usarla con equilibrio y creatividad. Ahorro tiempo preparando materiales y mis alumnos participan el doble.',
    accent: 'cyan',
  },
];

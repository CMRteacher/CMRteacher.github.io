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
  tiktokUrl: 'https://www.tiktok.com/@profeperdIA',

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
      name: 'TikTok',
      handle: '@profeperdIA',
      url: 'https://www.tiktok.com/@profeperdIA',
      color: 'hover:text-slate-900 hover:border-cyan-400',
    },
    {
      name: 'C.E.I.P. Muelle del Tinto',
      handle: '@ceipmuelledeltinto',
      url: 'https://www.instagram.com/ceipmuelledeltinto/',
      color: 'hover:text-emerald-600 hover:border-emerald-300',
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
  // ---- JUEGOS INTERACTIVOS YA PUBLICADOS ----
  {
    id: 'al-andalus-bubble',
    kind: 'juego',
    title: 'Al-Ándalus Bubble',
    badge: '✨ Nuevo · Arcade 90s',
    emoji: '🫧',
    accent: 'mint',
    stages: ['primaria-1-2', 'primaria-3-4', 'primaria-5-6'],
    stageLabel: '1.º a 6.º de Primaria',
    description:
      'Bubble Shooter educativo con estética de máquina arcade de los años 90 ambientado en Andalucía. Más de 330 preguntas curadas sin repeticiones (Lengua, Conocimiento del Medio e Inglés), cálculo procedural filtrable, Pasaporte Andaluz de las 8 provincias, Ruleta 3D de clase e informe LOMLOE.',
    highlights: [
      'Individual, Dúo PDI multi-touch y Online Reto con tiempo (1, 2, 3 min o ilimitado)',
      'La Profe PerdIA animada en 5D con dictado por voz, curiosidades y bombas de ayuda',
      'Gestor de clase, Ruleta 3D, diploma en PDF y exportación LOMLOE (PDF, CSV y email)',
    ],
    playUrl: 'https://profeperdia.es/al-andalus-bubble/',
    tags: ['Arcade 90s', 'Andalucía', 'Mates', 'LOMLOE'],
  },
  {
    id: 'oficios-del-sur',
    kind: 'juego',
    title: 'Oficios del Sur: Aventura Retro',
    badge: '✨ Nuevo · Profesiones y 3D',
    emoji: '🎒',
    accent: 'gold',
    stages: ['infantil', 'primaria-1-2', 'primaria-3-4', 'primaria-5-6'],
    stageLabel: 'Infantil (3-5 años) y 1.º a 6.º Primaria',
    description:
      'Videojuego retro de profesiones en igualdad por Huelva, Andalucía y España. Adaptado curso a curso con retos de papel y lápiz, gestor de clase (todos en orden o aleatorio), modo duelo PDI, sala online y minijuego 3D por Doñana y el Muelle.',
    highlights: [
      '9 cursos individuales (3-5 años y 1.º-6.º) con retos de matemáticas por nivel',
      'Gestor de clase con turnos en orden o aleatorios sin repetir y panel LOMLOE',
      'Álbum de cromos, música retro 16-bit y carrera Bonus 3D estilo Crash',
    ],
    playUrl: 'https://profeperdia.es/oficios-del-sur/',
    tags: ['Profesiones', 'Huelva', 'Igualdad', '3D'],
  },
  {
    id: 'donanadoku-sudokus',
    kind: 'juego',
    title: 'DoñanaDoku y Sudokus',
    badge: '✨ Nuevo · Lógica y Doñana',
    emoji: '🧩',
    accent: 'mint',
    stages: ['infantil', 'primaria-1-2', 'primaria-3-4', 'primaria-5-6'],
    stageLabel: 'Infantil y Primaria · Lógica Matemática',
    description:
      'Aplicación educativa interactiva de lógica matemática e identidad de Huelva y Doñana con dos modos (LinceDoku y Sudoku Clásico), 500 retos por curso desde Infantil hasta sexto de Primaria y duelos locales u online.',
    highlights: [
      'LinceDoku y Sudoku Clásico con 500 retos adaptados por curso',
      'Reto Diario, Duelo Local y Reto Online en Aula Virtual',
      'Mascotas Lince Doñana y ProfePerdIA para pizarra digital y tablet',
    ],
    playUrl: 'https://profeperdia.es/donanadoku-sudokus/',
    tags: ['Sudoku', 'Lógica', 'Doñana'],
  },
  {
    id: 'starlight-kart-dx',
    kind: 'juego',
    title: 'Starlight Kart: Profesiones y Universo',
    badge: '✨ Nuevo · Carreras Interactivas',
    emoji: '🏎️',
    accent: 'cyan',
    stages: ['infantil', 'primaria-1-2', 'primaria-3-4', 'primaria-5-6'],
    stageLabel: 'Infantil y Primaria · Profesiones y El Universo',
    description:
      'Juego educativo de carreras con realidad aumentada, cinco circuitos temáticos (Ciudad de las Profesiones y Galaxia del Universo), diez pilotos incluida ProfePerdIA y modo uno o dos jugadores en pantalla dividida.',
    highlights: [
      'Modos temáticos de Profesiones, El Universo y recorrido mixto',
      'Uno o dos jugadores en pantalla dividida con teclado o mando',
      'Realidad aumentada, diez pilotos y panel para docentes',
    ],
    playUrl: 'https://profeperdia.es/starlight-kart-dx/',
    tags: ['Carreras', 'Profesiones', 'Universo'],
  },
  {
    id: 'starlight-kart-arcade',
    kind: 'juego',
    title: 'Starlight Kart Arcade',
    badge: '🕹️ Nuevo · Arcade 90s · Modo Duelo PDI',
    emoji: '🏁',
    accent: 'gold',
    stages: ['infantil', 'primaria-1-2', 'primaria-3-4', 'primaria-5-6'],
    stageLabel: 'Infantil (3-5 años) y Primaria · Todas las Materias y SdA',
    description:
      'Juego de carreras estilo arcade de los 90 con modo Duelo PDI para dos equipos, ronda clasificatoria de preguntas por nivel (Mates, Lengua, Ciencias, Inglés y SdA), música sinfónica de aventuras, objetos explosivos y exportación de criterios LOMLOE.',
    highlights: [
      'Niveles desde Infantil (imágenes + palabra y voz) hasta 6º de Primaria',
      'Modo Duelo PDI con 4 flechas táctiles, teclado o mando y app instalable',
      'Panel Profe con +250 preguntas sin repetir y exportación de criterios LOMLOE',
    ],
    playUrl: 'https://profeperdia.es/starlight-kart-arcade/',
    tags: ['Arcade 90s', 'Duelo PDI', 'LOMLOE'],
  },
  {
    id: 'tinto-letras-primaria',
    kind: 'juego',
    title: 'Tinto Letras: Misión Primaria',
    badge: '✨ Nuevo · Lengua Castellana',
    emoji: '🔤',
    accent: 'magenta',
    stages: ['primaria-1-2', 'primaria-3-4', 'primaria-5-6'],
    stageLabel: 'Primaria · Lengua Castellana e Inclusión',
    description:
      'Juego educativo inclusivo de Lengua Castellana con 1.662 retos únicos, cuatro escenarios de Huelva, tres modos (Travesía Solitaria, Soga de las Letras en pizarra digital y Sala Online) y modo de inclusión adaptado.',
    highlights: [
      '1.662 retos de Gramática, Ortografía, Vocabulario y Lectura',
      'Avatares interactivos, Soga de las Letras, Sala Online y PerdIA-Bot',
      'Cinco perfiles de inclusión y cuaderno de seguimiento para clase',
    ],
    playUrl: 'https://cmrteacher.github.io/tinto-letras-primaria/',
    tags: ['Lengua', 'Inclusión', 'Primaria'],
  },
  {
    id: 'infantil-5-anos',
    kind: 'juego',
    title: 'Exploradores del Cielo',
    badge: '🎮 Doce Minijuegos de Aves',
    emoji: '🦅',
    accent: 'gold',
    stages: ['infantil'],
    stageLabel: 'Infantil cinco años · Pizarra Digital y Familias',
    description:
      'Colección educativa interactiva con doce juegos sobre aves voladoras, música orquestal y cantos reales: Super Aventura del Tucán y el Colibrí, Comecocos de laberinto, Sumas y Restas en el Cielo, Memoria Real y ruleta con voz.',
    highlights: [
      'Doce minijuegos de ciencia, sílabas, lectura y cálculo visual',
      'Treinta y siete aves reales con fotografías y cantos auténticos',
      'Listo para pizarra digital interactiva, tablet y casa',
    ],
    playUrl: 'https://cmrteacher.github.io/juego-infantil-5-anos/',
    tags: ['Infantil', 'Aves', 'Música'],
  },
  {
    id: 'ajedrez-3d',
    kind: 'juego',
    title: 'Club de Ajedrez',
    badge: '🎮 Ajedrez Interactivo · Multijugador',
    emoji: '♟️',
    accent: 'cyan',
    stages: ['primaria-1-2', 'primaria-3-4', 'primaria-5-6'],
    stageLabel: 'Primaria · Club Escolar de Ajedrez',
    description:
      'Arena interactiva de ajedrez para jugar contra la máquina, retar a un compañero en duelo de dos jugadores, entrar en la Academia ProfePerdIA y subir al Salón de la Fama escolar.',
    highlights: [
      'Tablero interactivo personalizable y vista clásica clara',
      'Partidas online desde casa, duelo para dos y reto «Ponme a Prueba»',
      'Perfil escolar con código personal y Salón de la Fama del colegio',
    ],
    playUrl: 'https://cmrteacher.github.io/ajedrez-3d-muelledeltinto/',
    tags: ['Ajedrez', 'Lógica', 'Primaria'],
  },
  {
    id: 'sogatira-donana',
    kind: 'juego',
    title: 'Sogatira Matemática: Expedición Doñana',
    badge: '🎮 Cálculo Mental · Huelva',
    emoji: '🪢',
    accent: 'mint',
    stages: ['primaria-1-2', 'primaria-3-4', 'primaria-5-6'],
    stageLabel: 'Primaria · Cálculo Mental en Equipo',
    description:
      'Duelo de cálculo mental y agilidad matemática ambientado en la Expedición Doñana. Perfecto para jugar por equipos en la pizarra digital del aula y disfrutar las matemáticas en grupo.',
    highlights: [
      'Competición cooperativa por equipos en tiempo real',
      'Ambientación natural inspirada en Doñana y Huelva',
      'Gamificación real del cálculo mental en Primaria',
    ],
    playUrl: 'https://cmrteacher.github.io/sogatiramatematicaHuelva/',
    tags: ['Matemáticas', 'Doñana', 'Equipos'],
  },
  {
    id: 'aves-voladoras-especial',
    kind: 'juego',
    title: 'Aves Voladoras: Edición Especial',
    badge: '🎮 Infantil Cinco Años',
    emoji: '🦜',
    accent: 'cyan',
    stages: ['infantil'],
    stageLabel: 'Infantil cinco años · Juegos de Naturaleza',
    description:
      'Edición especial interactiva de los doce juegos de aves voladoras para Educación Infantil: sílabas, series, intrusos, memoria y curiosidad natural jugando sin descargas.',
    highlights: [
      'Doce retos interactivos adaptados a cinco años',
      'Diseño luminoso, cercano y muy intuitivo en tablet o pizarra',
      'Ideal para disfrutar también en familia desde casa',
    ],
    playUrl: 'https://cmrteacher.github.io/Juegos-Aves-Voladoras-Iv-n/',
    tags: ['Infantil', 'Aves', 'Familias'],
  },

  // ---- RECURSOS IA Y MATERIALES ABIERTOS DE AULA ----
  {
    id: 'res-ia-docentes',
    kind: 'recurso',
    coverImage: './assets/images/recurso-ia-docentes.jpg',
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
    coverImage: './assets/images/recurso-laboratorio-cuentos.jpg',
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
    coverImage: './assets/images/recurso-pequenos-cientificos.jpg',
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
    coverImage: './assets/images/recurso-gamificacion-escape.jpg',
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
 * Galería Fotográfica Real del Proyecto Tardígrados (100 % sin caras — privacidad cuidada)
 */
export const TARDIGRADOS_PHOTOS = [
  {
    id: 'photo-01',
    src: './assets/images/tardigrados/tardigrados-01-microscopio-tablet.jpg',
    tag: 'Microscopio + Tablet',
    title: 'Enfocando la muestra de musgo en directo',
    caption: 'Ajustando el microscopio Optika junto a la pantalla para localizar microorganismos y tardígrados.',
  },
  {
    id: 'photo-02',
    src: './assets/images/tardigrados/tardigrados-02-pantalla-muestra.jpg',
    tag: 'Observación digital',
    title: 'Explorando la gota de agua en pantalla grande',
    caption: 'Observación ampliada en tiempo real con el software del microscopio digital en el aula.',
  },
  {
    id: 'photo-03',
    src: './assets/images/tardigrados/tardigrados-03-analisis-equipo.jpg',
    tag: 'Trabajo en equipo',
    title: 'Señalando cada hallazgo en la muestra',
    caption: 'Analizando juntos restos de musgo, algas y pequeños organismos microscópicos.',
  },
  {
    id: 'photo-04',
    src: './assets/images/tardigrados/tardigrados-04-primer-plano.jpg',
    tag: 'Primer plano',
    title: '¡Un mundo invisible ante nuestros ojos!',
    caption: 'Detalle cercano de la proyección del microscopio digital durante la sesión de laboratorio.',
  },
  {
    id: 'photo-05',
    src: './assets/images/tardigrados/tardigrados-05-mesa-musgo.jpg',
    tag: 'Estación de laboratorio',
    title: 'Musgo, pipetas y microscopio portátil LCD',
    caption: 'Preparación manipulativa de muestras con cuentagotas, portaobjetos y musgo hidratado.',
  },
  {
    id: 'photo-06',
    src: './assets/images/tardigrados/tardigrados-06-laboratorio-cole.jpg',
    tag: 'Ciencia en el cole',
    title: 'El aula convertida en laboratorio científico',
    caption: 'Mesas preparadas con microscopios y material real para investigar en familia y en equipo.',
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
    illustration: './assets/images/tardigrados/tardigrados-dibujo-01-musgo.jpg',
    accent: 'mint',
  },
  {
    id: 'vid-02',
    step: 'Actividad 02 · Microscopio en vivo',
    title: '¡Encontramos un tardígrado! Observación al microscopio',
    description:
      'El momento mágico de la sorpresa: enfocando las muestras y observando en pantalla cómo se mueven los pequeños osos de agua mientras anotamos todo lo que vemos.',
    type: 'mp4',
    src: '',
    illustration: './assets/images/tardigrados/tardigrados-dibujo-02-microscopio.jpg',
    accent: 'cyan',
  },
  {
    id: 'vid-03',
    step: 'Actividad 03 · Ciencia en familia',
    title: 'Familias investigadoras en el aula',
    description:
      'Madres, padres y alumnado compartiendo estaciones científicas, microscopios y sonrisas: cuando las familias entran al aula como uno más, el aprendizaje se multiplica.',
    type: 'mp4',
    src: '',
    illustration: './assets/images/tardigrados/tardigrados-dibujo-03-familias.jpg',
    accent: 'magenta',
  },
];

/**
 * Materiales PDF reales usados en los talleres de laboratorio del Proyecto Tardígrados
 */
export const TARDIGRADOS_PDFS = [
  {
    id: 'pdf-01',
    badge: '📓 Cuaderno de Campo · 4.º Primaria',
    title: 'Cuaderno de Caza Microscópica: Tardígrados y Protozoos',
    description:
      'Cuaderno práctico de laboratorio para registrar muestras, dibujos al microscopio y hallazgos de tardígrados y protozoos en clase.',
    file: './assets/docs/Cuaderno_de_Caza_Microscopica_Tardigrados_y_Protozoos_-_4_Primaria.pdf',
    accent: 'mint',
  },
  {
    id: 'pdf-02',
    badge: '📓 Cuaderno + Clasificación · 4.º Primaria',
    title: 'Cuaderno de Caza Microscópica y Clasificación',
    description:
      'Guía de observación y clasificación científica para identificar microorganismos acuáticos encontrados en el musgo hidratado.',
    file: './assets/docs/Cuaderno_de_Caza_Microscopica_y_Clasificacion_-_4_Primaria.pdf',
    accent: 'cyan',
  },
  {
    id: 'pdf-03',
    badge: '🎞️ Presentación Visual · 4.º Primaria',
    title: 'Presentación Visual: Plancton, Protozoos y Tardígrados',
    description:
      'Presentación de apoyo para la Pizarra Digital (PDI) antes de iniciar la observación con lupas y microscopios en el taller.',
    file: './assets/docs/Presentacion_Visual_Plancton_Protozoos_y_Tardigrados_-_4_Primaria.pdf',
    accent: 'magenta',
  },
  {
    id: 'pdf-04',
    badge: '🎞️ Presentación Visual · 4.º Primaria',
    title: 'Presentación Visual: Tardígrados y Protozoos',
    description:
      'Material visual explicativo sobre las características, curiosidades y resistencia extrema de los osos de agua y protozoos.',
    file: './assets/docs/Presentacion_Visual_Tardigrados_y_Protozoos_-_4_Primaria.pdf',
    accent: 'gold',
  },
];

/**
 * Trayectoria y pilares de Cris Méndez (Sección "Sobre mí")
 */
export const CREDENTIALS = [
  {
    icon: 'globe',
    accent: 'cyan',
    title: 'Inglés, Primaria y Ed. Intercultural',
    subtitle: 'Formación · UHU',
    description:
      'Maestra de Lengua Extranjera (Inglés), con Grado en Educación Primaria y Máster en Educación Intercultural por la Universidad de Huelva (UHU).',
  },
  {
    icon: 'map',
    accent: 'gold',
    title: 'Madrid · Zaragoza · Huelva + Reino Unido y EE. UU.',
    subtitle: 'Trayectoria e Inmersiones',
    description:
      'Plaza por Lengua Extranjera en Madrid, experiencia en Zaragoza y regreso a Huelva, junto a inmersiones en Reino Unido y EE. UU. y coordinaciones Erasmus.',
  },
  {
    icon: 'sparkles',
    accent: 'magenta',
    title: 'Robótica, Innovación e IA Creativa',
    subtitle: 'Junta de Andalucía',
    description:
      'Coordinación de proyectos de innovación sobre robótica en la Junta de Andalucía, gamificación y uso creativo de la Inteligencia Artificial en el aula.',
  },
  {
    icon: 'flask',
    accent: 'mint',
    title: 'Ciencia, Familias y Ganas de Seguir Creciendo',
    subtitle: 'Aprender, innovar y viajar',
    description:
      'Proyectos vivos como Tardígrados con familias en clase y la ilusión intacta por seguir aprendiendo, innovando, viajando y compartiendo educación.',
  },
];

/**
 * Curiosidades interactivas de la figura 3D ProfePerdIA (100% enfocadas en Primaria)
 * Temáticas: Tardígrados, Rotíferos, Talleres, Comunidad de Aprendizaje, Ciencias y Matemáticas.
 */
export const CURIOSITY_CATEGORIES = [
  { id: 'todas', label: 'Todas ✨' },
  { id: 'tardigrados', label: 'Tardígrados 🔬' },
  { id: 'rotiferos', label: 'Rotíferos 🦠' },
  { id: 'talleres', label: 'Talleres 🧪' },
  { id: 'comunidad', label: 'Comunidad 🤝' },
  { id: 'ciencias', label: 'Ciencias 🌿' },
  { id: 'matematicas', label: 'Mates 📐' },
];

export const CURIOSIDADES_PRIMARIA = [
  // ---- TARDÍGRADOS ----
  {
    category: 'tardigrados',
    badge: '🔬 Tardígrados',
    title: 'Los «osos de agua» viven en el musgo del cole',
    text: '¿Sabías que los tardígrados tienen 8 patitas con diminutas garras y caminan despacito como mini osos? Viven en una simple gota de agua dentro del musgo húmedo, ¡muy cerca de nuestro patio!',
    accent: 'mint',
  },
  {
    category: 'tardigrados',
    badge: '🔬 Tardígrados',
    title: '¡Tienen botón de pausa como un videojuego!',
    text: 'Cuando el musgo se seca, los tardígrados se encogen formando una bolita llamada «tún» y ponen su vida en pausa (criptobiosis). Pueden esperar años y despertar felices en cuanto vuelve a caer una gota de agua.',
    accent: 'mint',
  },
  {
    category: 'tardigrados',
    badge: '🔬 Tardígrados',
    title: '¡Pequeños astronautas espaciales!',
    text: 'Los tardígrados son tan resistentes que fueron enviados al espacio exterior y sobrevivieron al frío extremo y al vacío. ¡Y eso que miden menos de un milímetro, como el puntito de la letra «i»!',
    accent: 'cyan',
  },
  {
    category: 'tardigrados',
    badge: '🔬 Tardígrados',
    title: 'Microscopio + paciencia = ¡sorpresa!',
    text: 'Aunque no podamos ver un tardígrado a simple vista, basta con hidratar un trocito de musgo y mirar con calma por el microscopio en clase para descubrir todo un mundo secreto lleno de vida.',
    accent: 'mint',
  },

  // ---- ROTÍFEROS ----
  {
    category: 'rotiferos',
    badge: '🦠 Rotíferos',
    title: 'Animales con «ruedas» giratorias en la cabeza',
    text: 'El nombre «rotífero» significa «portador de ruedas». Tienen una coronita de pelos microscópicos llamados cilios que se mueven a toda velocidad como dos hélices para nadar y atraer su comida.',
    accent: 'cyan',
  },
  {
    category: 'rotiferos',
    badge: '🦠 Rotíferos',
    title: 'Vecinos invisibles de los tardígrados',
    text: 'Cuando buscamos tardígrados en el musgo del laboratorio escolar, casi siempre nos saludan antes los rotíferos: ¡son los vecinos más movidos y rápidos de la gota de agua!',
    accent: 'cyan',
  },
  {
    category: 'rotiferos',
    badge: '🦠 Rotíferos',
    title: '¡Tan transparentes que se ve cómo mastican!',
    text: 'Los rotíferos tienen el cuerpo casi transparente. Si miras atento por el microscopio, puedes ver moverse su «mástax», una especie de molinillo diminuto con el que trituran algas microscópicas.',
    accent: 'magenta',
  },
  {
    category: 'rotiferos',
    badge: '🦠 Rotíferos',
    title: 'Maestros del reciclaje en la naturaleza',
    text: 'Aunque sean diminutos, los rotíferos cumplen una misión gigante en Primaria y en la naturaleza: limpian el agua comiendo restos microscópicos y sirven de alimento a otros animalitos acuáticos.',
    accent: 'mint',
  },

  // ---- TALLERES ----
  {
    category: 'talleres',
    badge: '🧪 Talleres en Primaria',
    title: 'Equivocarse en un taller es una pista valiosa',
    text: 'En un taller científico de Primaria, cuando un experimento no sale a la primera no pasa nada: ¡acabamos de descubrir una pista nueva para cambiar una variable y volver a probar!',
    accent: 'magenta',
  },
  {
    category: 'talleres',
    badge: '🧪 Talleres en Primaria',
    title: 'Aprender con las manos deja huella',
    text: 'Cuando medimos, tocamos, construimos y probamos con nuestras propias manos en los talleres, el cerebro conecta muchos más sentidos y los aprendizajes se quedan para siempre.',
    accent: 'gold',
  },
  {
    category: 'talleres',
    badge: '🧪 Talleres en Primaria',
    title: 'Cada mesa es un equipo de investigación',
    text: 'En los talleres de Primaria mezclamos ciencia, retos visuales, gamificación y creatividad: repartir papeles en el equipo hace que todas las ideas cuenten por igual.',
    accent: 'cyan',
  },

  // ---- COMUNIDAD DE APRENDIZAJE ----
  {
    category: 'comunidad',
    badge: '🤝 Comunidad de Aprendizaje',
    title: 'Familias en el aula como uno más',
    text: 'En una Comunidad de Aprendizaje, madres, padres y familiares entran a clase para investigar y aprender junto al alumnado. ¡Cuando el cole abre sus puertas, la ilusión se multiplica!',
    accent: 'magenta',
  },
  {
    category: 'comunidad',
    badge: '🤝 Comunidad de Aprendizaje',
    title: 'Grupos Interactivos: aprender ayudándonos',
    text: 'En los Grupos Interactivos de Primaria resolvemos retos cortitos en equipos pequeños acompañados por personas adultas voluntarias. Nadie se queda atrás porque el éxito es de todo el grupo.',
    accent: 'gold',
  },
  {
    category: 'comunidad',
    badge: '🤝 Comunidad de Aprendizaje',
    title: 'Escuchar distintas ideas nos hace más sabios',
    text: 'En las tertulias y diálogos igualitarios del aula todas las voces importan por la fuerza de sus argumentos. Escuchar con respeto nos ayuda a ver soluciones que solos no habríamos imaginado.',
    accent: 'mint',
  },

  // ---- CIENCIAS EN PRIMARIA ----
  {
    category: 'ciencias',
    badge: '🌿 Ciencias en Primaria',
    title: 'Las plantas son chefs de luz solar',
    text: 'Gracias a la fotosíntesis, las plantas fabrican su propio alimento usando agua, aire y luz del sol... ¡y de regalo liberan el oxígeno que respiramos cada día!',
    accent: 'mint',
  },
  {
    category: 'ciencias',
    badge: '🌿 Ciencias en Primaria',
    title: 'El agua, campeona de los tres estados',
    text: 'El agua es una súper estrella de las ciencias en Primaria: es la única sustancia cotidiana que podemos observar fácilmente en estado sólido (hielo), líquido y gaseoso (vapor).',
    accent: 'cyan',
  },
  {
    category: 'ciencias',
    badge: '🌿 Ciencias en Primaria',
    title: 'El colibrí: el helicóptero de la naturaleza',
    text: 'Un colibrí puede batir sus alas hasta 80 veces en un solo segundo y es la única ave capaz de volar hacia atrás y quedarse quieta en el aire como un pequeño dron natural.',
    accent: 'gold',
  },

  // ---- MATEMÁTICAS EN PRIMARIA ----
  {
    category: 'matematicas',
    badge: '📐 Matemáticas en Primaria',
    title: '¡Las abejas son genios de la geometría!',
    text: 'Las abejas construyen sus panales usando hexágonos porque es la figura que aprovecha mejor el espacio sin dejar huecos y gastando la menor cantidad de cera posible.',
    accent: 'gold',
  },
  {
    category: 'matematicas',
    badge: '📐 Matemáticas en Primaria',
    title: 'El increíble superpoder del número cero',
    text: 'El número 0 parece «nada», pero sin él no podríamos distinguir un 5 de un 50 ni de un 500. ¡Inventar el cero cambió la historia de las matemáticas para siempre!',
    accent: 'cyan',
  },
  {
    category: 'matematicas',
    badge: '📐 Matemáticas en Primaria',
    title: 'Las matemáticas también crecen en el bosque',
    text: 'Si cuentas las espirales de una piña o de un girasol, casi siempre aparecen números mágicos de la sucesión de Fibonacci (1, 1, 2, 3, 5, 8, 13...). ¡La naturaleza usa patrones matemáticos!',
    accent: 'mint',
  },
  {
    category: 'matematicas',
    badge: '📐 Matemáticas en Primaria',
    title: 'Ajedrez y cálculo mental: gimnasio para la mente',
    text: 'Jugar al ajedrez 3D o a la Sogatira Matemática en equipo entrena la concentración, la lógica y el cálculo mental igual que correr entrena nuestras piernas. ¡Pensar jugando es súper divertido!',
    accent: 'magenta',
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

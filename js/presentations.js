/**
 * ============================================================================
 * PRESENTATIONS.JS — Visor Interactivo tipo Canva + NotebookLM de ProfePerdIA
 * ============================================================================
 * Cada uno de los 4 recursos abiertos dispone de una presentación visual guiada
 * de 6 diapositivas con:
 *  - Ilustración editorial propia en portada
 *  - Índice lateral estilo NotebookLM para saltar a cualquier diapositiva
 *  - Prompts reales copiables en un clic
 *  - Ejemplos prácticos de aula de Infantil y Primaria
 *  - Narración en voz alta (Web Speech API es-ES)
 *  - Modo Pantalla Completa (ideal para Pizarra Digital Interactiva)
 *  - Botón «Imprimir / Guardar PDF» limpio con las 6 diapositivas formateadas
 */

import { SITE_CONFIG } from './data.js';

export const RESOURCE_PRESENTATIONS = {
  // =========================================================================
  // 1. GUÍA PRÁCTICA DE IA PARA MAESTROS Y FAMILIAS CURIOSAS
  // =========================================================================
  'res-ia-docentes': {
    id: 'res-ia-docentes',
    title: 'Guía Práctica de IA para Maestros y Familias Curiosas',
    subtitle: 'Infantil y Primaria · 15 prompts reales, juegos sin programar y decálogo ético',
    badge: '🤖 Presentación Interactiva · Guía IA',
    accent: 'magenta',
    coverImage: './assets/images/recurso-ia-docentes.jpg',
    slides: [
      {
        navTitle: 'Portada y resumen',
        type: 'cover',
        eyebrow: 'Guía Visual · ProfePerdIA (by Cris Méndez)',
        title: 'IA con cuidado, creatividad y sentido pedagógico',
        lead: 'Cómo convertir la Inteligencia Artificial en un copiloto cercano para diseñar cuentos, experimentos, adaptaciones multinivel y juegos interactivos en Infantil y Primaria.',
        notebookSummary: [
          { label: 'Etapas', value: 'Infantil (5 años) a 6.º Primaria' },
          { label: 'Qué incluye', value: 'Fórmula C.R.E.A., prompts copiables y guía ética' },
          { label: 'Enfoque', value: 'Cuidado, privacidad y aprendizaje real' },
        ],
        narration:
          'Bienvenidos a la Guía Práctica de Inteligencia Artificial para Maestros y Familias Curiosas. En seis diapositivas veremos la fórmula CREA para pedir buenos materiales, prompts probados en aulas reales de Infantil y Primaria, cómo crear juegos web sin programar y nuestro decálogo de cuidado y privacidad.',
      },
      {
        navTitle: 'Fórmula C.R.E.A.',
        type: 'steps-compare',
        eyebrow: 'Diapositiva 2 · Cómo pedir buenos materiales',
        title: 'La fórmula C.R.E.A. para prompts que funcionan en el aula',
        lead: 'Cuanto más claro sea el contexto de tu clase o de tu hijo/a, más útil y cercana será la propuesta.',
        steps: [
          { letter: 'C', title: 'Contexto real', text: 'Indica edad exacta, curso (ej. 5 años o 4.º Primaria) y tiempo disponible.' },
          { letter: 'R', title: 'Rol pedagógico', text: 'Pide mirada de maestra de Primaria, tono cercano, lúdico y sin tecnicismos.' },
          { letter: 'E', title: 'Ejemplo concreto', text: 'Especifica formato: tabla imprimible, 3 retos cortos, cuento dialogado o ficha.' },
          { letter: 'A', title: 'Adaptación DUA', text: 'Solicita versión en lectura fácil, apoyo visual o reto extra para ampliar.' },
        ],
        before: '«Hazme actividades de animales para Primaria.»',
        after: '«Actúa como maestra de 2.º de Primaria. Crea 3 retos cortos y manipulativos sobre aves de Doñana para hacer en 15 minutos en equipos de 4, con lenguaje cercano y una versión de lectura fácil.»',
        narration:
          'Para lograr resultados útiles en Primaria usamos la fórmula CREA: Contexto real con la edad y el tiempo, Rol pedagógico cercano, Ejemplo concreto del formato que quieres y Adaptación inclusiva para todos los ritmos.',
      },
      {
        navTitle: 'Prompts Infantil y 1.º-2.º',
        type: 'prompts',
        eyebrow: 'Diapositiva 3 · Probados en aulas reales',
        title: 'Prompts listos para copiar: Infantil (5 años) y 1.º - 2.º Primaria',
        lead: 'Pulsa en «Copiar prompt» y sustituye solo lo que aparece entre corchetes.',
        prompts: [
          {
            tag: 'Infantil 5 años · Lectoescritura',
            title: 'Adivinanzas sonoras y sílabas',
            code: 'Actúa como maestra de Educación Infantil (5 años). Crea 8 adivinanzas cortas y rimadas sobre [aves voladoras / animales del bosque] donde la solución sea una palabra de 2 o 3 sílabas fáciles de dar palmadas. Incluye una pista visual para cada una.',
          },
          {
            tag: '1.º - 2.º Primaria · Cálculo manipulativo',
            title: 'Problemas cotidianos con historia',
            code: 'Diseña 5 problemas de sumas y restas hasta el 50 para 1.º de Primaria ambientados en [una excursión al Parque de Doñana]. Usa frases cortas, números amables y sugiere un material manipulativo sencillo (tapones, palillos o regletas) para resolver cada uno.',
          },
          {
            tag: 'Familias · Curiosidad en casa',
            title: 'Explicar un «por qué» difícil',
            code: 'Mi hijo/a tiene [6 años] y me ha preguntado «[¿por qué flotan las nubes?]». Explícamelo en 4 frases sencillas con una comparación cotidiana que podamos comprobar hoy en la cocina sin materiales raros.',
          },
        ],
        narration:
          'Aquí tienes tres prompts probados en Infantil cinco años y primer ciclo de Primaria: adivinanzas sonoras para trabajar sílabas, problemas de cálculo manipulativo con historias cercanas y respuestas claras para las preguntas infinitas en casa.',
      },
      {
        navTitle: 'Prompts 3.º-6.º y Familias',
        type: 'prompts',
        eyebrow: 'Diapositiva 4 · Segundo y tercer ciclo',
        title: 'Prompts listos para copiar: 3.º a 6.º de Primaria y estudio sin agobios',
        lead: 'Pensados para despertar pensamiento crítico, ciencia activa y autonomía en casa.',
        prompts: [
          {
            tag: '3.º - 4.º Primaria · Ciencias',
            title: 'Guion de experimento con hipótesis',
            code: 'Prepara una sesión de 30 minutos de ciencias para 4.º de Primaria sobre [los tardígrados y el musgo / los estados del agua]. Incluye: 1 pregunta inicial sorprendente, tabla de hipótesis, materiales de casa y 3 preguntas de reflexión final.',
          },
          {
            tag: '5.º - 6.º Primaria · Matemáticas',
            title: 'Retos multinivel en 3 estrellas',
            code: 'Crea un reto de [fracciones equivalentes / áreas] para 5.º de Primaria con 3 niveles de dificultad (⭐ inicio guiado, ⭐⭐ reto de clase, ⭐⭐⭐ desafío curioso) usando una situación real de huerto escolar o cocina.',
          },
          {
            tag: 'Familias · Apoyo en casa',
            title: 'Repasar jugando en 10 minutos',
            code: 'Ayúdame a repasar [los ecosistemas] con mi hija de 5.º de Primaria sin memorizar de corrido. Crea un juego oral de 8 preguntas tipo «verdadero o falso curioso» para hacer durante la merienda, explicando brevemente cada respuesta.',
          },
        ],
        narration:
          'Para tercero a sexto de Primaria puedes copiar estos prompts: guiones de experimentos con hipótesis, retos matemáticos multinivel de tres estrellas y juegos orales de diez minutos para repasar en familia sin agobios.',
      },
      {
        navTitle: 'Juegos web sin programar',
        type: 'cards-grid',
        eyebrow: 'Diapositiva 5 · Método ProfePerdIA',
        title: 'Cómo crear tus propios juegos web interactivos sin saber programar',
        lead: 'Así nacieron «Exploradores del Cielo», «Sogatira Matemática Doñana» y «Club de Ajedrez 3D».',
        cards: [
          {
            emoji: '💡',
            title: '1. Define una mecánica simple',
            text: 'Elige un juego conocido (memoria, laberinto, sogatira, ruleta o preguntas) y un único objetivo curricular claro de tu aula.',
          },
          {
            emoji: '📝',
            title: '2. Pide un archivo HTML único',
            text: 'Solicita a la IA: «Crea un juego educativo en un solo archivo index.html, botones grandes para Pizarra Digital y sonido alegre».',
          },
          {
            emoji: '🧪',
            title: '3. Pruébalo y afina en 2 rondas',
            text: 'Ábrelo en tu navegador, detecta si el texto es pequeño o demasiado rápido y pídele mejoras concretas («haz las cartas más grandes»).',
          },
          {
            emoji: '🚀',
            title: '4. Compártelo gratis en GitHub Pages',
            text: 'Sube el archivo a un repositorio público de GitHub y activa GitHub Pages: tendrás un enlace directo para la PDI y las familias.',
          },
        ],
        narration:
          'No hace falta saber programar para crear juegos web para tu clase: define una mecánica simple, pide un archivo HTML con botones grandes para la pizarra digital, pruébalo en dos rondas de mejora y publícalo gratis en GitHub Pages.',
      },
      {
        navTitle: 'Cuidado y privacidad',
        type: 'checklist',
        eyebrow: 'Diapositiva 6 · Brújula ética en el cole',
        title: 'Criterios de cuidado, privacidad y mirada pedagógica',
        lead: 'La tecnología suma solo cuando protege a la infancia y fortalece el vínculo humano.',
        columns: [
          {
            tone: 'mint',
            heading: '✅ Lo que SIEMPRE hacemos',
            items: [
              'Revisar y adaptar cada actividad con criterio docente antes de llevarla al aula.',
              'Usar la IA para ganar tiempo creativo y atender mejor la diversidad.',
              'Enseñar al alumnado a comprobar datos y hacer preguntas críticas.',
              'Compartir los recursos abiertos con familias y compañeras/os.',
            ],
          },
          {
            tone: 'magenta',
            heading: '🛑 Lo que NUNCA introducimos',
            items: [
              'Nombres completos, apellidos, teléfonos ni datos personales de menores.',
              'Fotografías identificables de alumnado en plataformas abiertas de IA.',
              'Informes médicos, evaluaciones psicopedagógicas o datos sensibles.',
              'Textos generados sin leer ni contrastar científicamente.',
            ],
          },
        ],
        tip: 'Recuerda: la IA propone borradores brillantes, pero la mirada, el abrazo y la chispa del aula son 100 % humanos.',
        narration:
          'Cerramos con nuestra brújula ética: revisamos siempre cada propuesta con criterio docente, nunca subimos nombres ni fotos de menores ni datos sensibles, y recordamos que el cuidado y el vínculo en el aula son siempre humanos.',
      },
    ],
  },

  // =========================================================================
  // 2. LABORATORIO DE CUENTOS, CANCIONES Y RETOS CON IA
  // =========================================================================
  'res-ia-cuentos': {
    id: 'res-ia-cuentos',
    title: 'Laboratorio de Cuentos, Canciones y Retos con IA',
    subtitle: 'Infantil (5 años) y 1.º - 2.º Primaria · Historias, música, lectura fácil y familias',
    badge: '🎨 Presentación Interactiva · Creatividad',
    accent: 'cyan',
    coverImage: './assets/images/recurso-laboratorio-cuentos.jpg',
    slides: [
      {
        navTitle: 'Portada y resumen',
        type: 'cover',
        eyebrow: 'Laboratorio Creativo · Infantil y Primer Ciclo',
        title: 'De una pregunta infinita del corro a un cuento inolvidable',
        lead: 'Flujo práctico paso a paso para convertir la curiosidad diaria del alumnado en historias ilustradas, canciones pegadizas y materiales visuales inclusivos.',
        notebookSummary: [
          { label: 'Etapas', value: 'Infantil (5 años) y 1.º - 2.º Primaria' },
          { label: 'Proyectos', value: 'Aves, animales, espacio y ciencia cercana' },
          { label: 'Claves', value: 'Lectura fácil, pictogramas y familias' },
        ],
        narration:
          'Bienvenidos al Laboratorio de Cuentos, Canciones y Retos con Inteligencia Artificial, diseñado para Educación Infantil cinco años y primero y segundo de Primaria.',
      },
      {
        navTitle: 'Flujo en 4 pasos',
        type: 'cards-grid',
        eyebrow: 'Diapositiva 2 · Ruta paso a paso',
        title: 'Nuestro flujo en 4 pasos en el aula',
        lead: 'En menos de 15 minutos convertimos una curiosidad espontánea en una experiencia completa.',
        cards: [
          {
            emoji: '🙋',
            title: 'Paso 1 · Atrapar la pregunta',
            text: 'En la asamblea anotamos una pregunta real: «¿Dónde duermen los colibríes?» o «¿Los planetas tienen nombre de amigos?».',
          },
          {
            emoji: '📖',
            title: 'Paso 2 · Co-crear el cuento',
            text: 'El alumnado elige protagonista, lugar y emoción; usamos una plantilla de prompt para generar un cuento corto en 5 escenas.',
          },
          {
            emoji: '🧩',
            title: 'Paso 3 · Adaptar a lectura fácil',
            text: 'Simplificamos frases, añadimos palabras clave en mayúscula/color y acompañamos cada escena con un icono o dibujo claro.',
          },
          {
            emoji: '🏡',
            title: 'Paso 4 · Reto para casa',
            text: 'Enviamos una pregunta divertida o final abierto para que cada familia invente su propia continuación.',
          },
        ],
        narration:
          'El flujo tiene cuatro pasos: atrapar una pregunta real en la asamblea, cocrear el cuento o canción con el alumnado, adaptarlo a lectura fácil con apoyos visuales y lanzar un pequeño reto creativo a las familias.',
      },
      {
        navTitle: 'Ejemplo: Cuento de Aves',
        type: 'prompts',
        eyebrow: 'Diapositiva 3 · Ejemplo práctico de proyecto',
        title: 'Plantillas de prompts para proyectos (aves, animales y espacio)',
        lead: 'Listas para adaptar al proyecto trimestral que estés viviendo en clase.',
        prompts: [
          {
            tag: 'Proyecto Aves · Infantil 5 años',
            title: 'Cuento en 5 escenas participativas',
            code: 'Escribe un cuento de 5 párrafos muy cortos para Infantil (5 años) sobre un [abejaruco curioso de Huelva] que aprende por qué sus plumas tienen tantos colores. En cada párrafo incluye un sonido o gesto que toda la clase pueda imitar junta (aletear, silbar suave, mirar con prismáticos).',
          },
          {
            tag: 'Proyecto Espacio · 1.º Primaria',
            title: 'Mini historia con palabras clave destacadas',
            code: 'Crea un cuento de aventura para 1.º de Primaria donde una niña astronauta visita [Marte y Saturno]. Usa frases de máximo 10 palabras, vocabulario claro y destaca 6 palabras clave científicas para trabajar en la pizarra.',
          },
        ],
        narration:
          'En esta diapositiva puedes copiar plantillas probadas para proyectos de aves, animales o el espacio, pensadas con gestos participativos para el corro y frases breves para primeros lectores.',
      },
      {
        navTitle: 'Ejemplo: Canción de Aula',
        type: 'example-showcase',
        eyebrow: 'Diapositiva 4 · Ritmo y memoria alegre',
        title: 'Ejemplo real: Canciones didácticas para recordar jugando',
        lead: 'Las rimas cortas con palmas fijan vocabulario científico sin ningún esfuerzo memorístico.',
        highlightTitle: '🎵 Ejemplo: «El baile del tardígrado y la lupa» (ritmo de palmas)',
        highlightLines: [
          'En una gotita del musgo del patio, (👏 👏)',
          'vive un osito que anda despacio.',
          'Ocho patitas, lupa en la mano, (🔍)',
          'si se seca el agua... ¡se duerme un verano!',
          'Cae una gota, despierta al momento, (💧)',
          '¡qué maravilla nuestro experimento!',
        ],
        promptTitle: 'Prompt para crear tu propia canción de proyecto:',
        promptCode: 'Crea una canción infantil de 2 estrofas y un estribillo pegadizo para [5 años / 1.º Primaria] sobre [el ciclo del agua / las partes de la planta]. Añade indicaciones entre paréntesis de cuándo dar palmas o hacer gestos en la asamblea.',
        narration:
          'Aquí tienes un ejemplo real de canción con palmas sobre el tardígrado y el musgo, junto al prompt listo para copiar y crear tus propias canciones sobre el ciclo del agua o cualquier tema de clase.',
      },
      {
        navTitle: 'Lectura fácil e inclusión',
        type: 'steps-compare',
        eyebrow: 'Diapositiva 5 · Diseño Universal para el Aprendizaje (DUA)',
        title: 'Adaptar textos a lectura fácil y apoyo visual en segundos',
        lead: 'Un mismo proyecto de aula puede ser accesible para toda la clase sin bajar la riqueza científica.',
        steps: [
          { letter: '1', title: 'Una idea por frase', text: 'Evitamos subordinadas largas y usamos verbos claros en presente.' },
          { letter: '2', title: 'Icono guía', text: 'Cada frase clave lleva un emoji o pictograma que anticipa el significado.' },
          { letter: '3', title: 'Palabras puente', text: 'Si aparece una palabra nueva (ej. néctar), la explicamos justo al lado.' },
          { letter: '4', title: 'Tipografía amable', text: 'Interlineado amplio, alineación a la izquierda y mucho aire blanco.' },
        ],
        before: '«El colibrí es un ave diminuta cuyo metabolismo acelerado le exige libar continuamente el néctar de las flores mientras permanece suspendido en el aire.»',
        after: '🐦 El colibrí es un pájaro muy pequeño. 🌺 Bebe néctar (el jugo dulce de las flores). 💨 Mueve sus alas tan rápido que puede quedarse quieto en el aire.',
        narration:
          'Para hacer cualquier texto inclusivo aplicamos cuatro reglas de lectura fácil: una sola idea por frase, un icono visual de apoyo, explicación inmediata de palabras nuevas y diseño limpio con aire.',
      },
      {
        navTitle: 'Puente con las familias',
        type: 'checklist',
        eyebrow: 'Diapositiva 6 · Implicar a casa sin pantallas de más',
        title: 'Actividades creativas para compartir con las familias',
        lead: 'El verdadero superpoder de la IA educativa es apagar la pantalla después y conversar juntos.',
        columns: [
          {
            tone: 'cyan',
            heading: '🎒 Mini-retos para llevar en la mochila',
            items: [
              '«El final perdido»: llevan el cuento sin último párrafo y lo dibujan en familia.',
              '«Cazadores de rimas»: inventan una estrofa más para nuestra canción del cole.',
              '«Audio-cuento familiar»: graban 30 segundos leyendo una escena con voces divertidas.',
            ],
          },
          {
            tone: 'gold',
            heading: '💛 Consejos de equilibrio digital',
            items: [
              'La IA se usa como taller previo de la maestra o en familia acompañados.',
              'El producto final siempre cobra vida en papel, voz, dibujo o juego real.',
              'Celebramos cada versión única en el rincón de exposiciones del aula.',
            ],
          },
        ],
        tip: 'Consejo ProfePerdIA: cuando las familias ven el cuento que nació de una pregunta de su hijo o hija, la motivación en casa se dispara.',
        narration:
          'Para implicar a las familias proponemos mini retos que salen de la pantalla hacia el papel y la voz, como inventar el final perdido del cuento o grabar una escena juntos en familia.',
      },
    ],
  },

  // =========================================================================
  // 3. CUADERNO DE PEQUEÑOS CIENTÍFICOS: EXPERIMENTOS Y LUPA
  // =========================================================================
  'res-ciencia-experimentos': {
    id: 'res-ciencia-experimentos',
    title: 'Cuaderno de Pequeños Científicos: Experimentos y Lupa',
    subtitle: '1.º a 6.º Primaria · Método científico, Diario de Observación y Ciencia en Familia',
    badge: '🔬 Presentación Interactiva · Ciencia',
    accent: 'mint',
    coverImage: './assets/images/recurso-pequenos-cientificos.jpg',
    slides: [
      {
        navTitle: 'Portada y resumen',
        type: 'cover',
        eyebrow: 'Ciencia Manipulativa · 1.º a 6.º de Primaria',
        title: 'Observar, preguntar, comprobar... ¡y sorprenderse!',
        lead: 'Guía visual con fichas de observación científica, protocolo de búsqueda con lupa y microscopio, experimentos cotidianos y claves para abrir el aula a las familias.',
        notebookSummary: [
          { label: 'Etapas', value: '1.º a 6.º de Primaria + Familias' },
          { label: 'Incluye', value: 'Diario imprimible + 4 prácticas guiadas' },
          { label: 'Enfoque', value: 'Método científico manipulativo y cuidado' },
        ],
        narration:
          'Bienvenidos al Cuaderno de Pequeños Científicos: Experimentos y Lupa. Un recurso práctico para llevar el método científico manipulativo al aula de Primaria y a la mesa de casa.',
      },
      {
        navTitle: 'Método científico (5 pasos)',
        type: 'cards-grid',
        eyebrow: 'Diapositiva 2 · Pensar como científicos en Primaria',
        title: 'El método científico adaptado en 5 pasos claros',
        lead: 'Cualquier niño o niña de Primaria puede investigar de verdad siguiendo esta brújula.',
        cards: [
          {
            emoji: '👀',
            title: '1. Observo con calma',
            text: 'Miramos con ojos curiosos, lupa o microscopio y describimos colores, formas y movimientos sin prisas.',
          },
          {
            emoji: '❓',
            title: '2. Lanzo mi pregunta',
            text: '¿Qué pasaría si...? ¿Por qué flota esto? ¿Qué vive dentro de este musgo húmedo?',
          },
          {
            emoji: '💭',
            title: '3. Mi hipótesis',
            text: '«Yo creo que ocurrirá... porque...». ¡Acertar no es obligatorio; atreverse a pensar sí!',
          },
          {
            emoji: '🧪',
            title: '4 y 5. Experimento y concluyo',
            text: 'Probamos, medimos o dibujamos lo observado y comparamos: ¿coincidió con mi idea inicial? ¿Qué nueva pregunta surge?',
          },
        ],
        narration:
          'En Primaria resumimos el método científico en cinco pasos muy claros: observar con calma, lanzar una pregunta, proponer una hipótesis sin miedo a equivocarse, experimentar y compartir conclusiones.',
      },
      {
        navTitle: 'Plantilla: Diario Científico',
        type: 'worksheet',
        eyebrow: 'Diapositiva 3 · Ficha lista para imprimir (botón Imprimir / PDF)',
        title: 'Plantilla: «Diario de Observación Científica»',
        lead: 'Puedes imprimir esta guía o copiar esta estructura en el cuaderno de clase.',
        fields: [
          { label: '📅 Fecha y lugar de recogida', placeholder: 'Ej. Patio del cole · Zona sombría tras la lluvia' },
          { label: '🔍 Muestra o experimento', placeholder: 'Ej. Musgo húmedo observado con lupa / microscopio 40x' },
          { label: '💭 Mi hipótesis (Lo que creo que pasará)', placeholder: 'Creo que encontraremos seres muy pequeños moviéndose en el agua...' },
          { label: '✏️ Zona de dibujo científico (con etiquetas)', placeholder: 'Dibuja lo que ves dentro del círculo de la lupa indicando tamaño, color y partes.' },
          { label: '✨ Lo que descubrí hoy + nueva pregunta', placeholder: 'Descubrí un rotífero girando sus cilios. Ahora me pregunto cómo sobreviven en verano...' },
        ],
        narration:
          'Esta diapositiva contiene nuestra plantilla imprimible del Diario de Observación Científica, con espacio para fecha, muestra, hipótesis, dibujo a lupa con etiquetas y reflexión final.',
      },
      {
        navTitle: 'Práctica: Musgo y Lupa',
        type: 'checklist',
        eyebrow: 'Diapositiva 4 · Ejemplo práctico estrella (Proyecto Tardígrados)',
        title: 'Expedición Musgo: observando tardígrados y rotíferos',
        lead: 'Protocolo sencillo, respetuoso con la naturaleza y emocionante para toda la clase.',
        columns: [
          {
            tone: 'mint',
            heading: '🧫 Materiales y preparación',
            items: [
              'Un pellizco muy pequeño de musgo o liquen (cuidando el entorno).',
              'Placa de Petri o tapón limpio con agua embotellada o de lluvia.',
              'Hidratar el musgo entre 12 y 24 horas antes de la sesión.',
              'Cuentagotas, portaobjetos y lupa binocular o microscopio.',
            ],
          },
          {
            tone: 'cyan',
            heading: '🔎 Qué observar en clase',
            items: [
              'Exprimir suavemente unas gotas del musgo sobre el portaobjetos.',
              'Empezar siempre por el menor aumento para rastrear toda la gota.',
              'Buscar movimientos suaves: primero suelen aparecer rotíferos y luego tardígrados.',
              'Al terminar, devolver el agua y el musgo a la sombra del patio.',
            ],
          },
        ],
        tip: 'Tip de aula: conectar una cámara al microscopio y proyectarlo en la Pizarra Digital hace que toda la clase celebre cada hallazgo a la vez.',
        narration:
          'En la Expedición Musgo hidratamos una pizca de musgo con agua sin cloro durante un día, observamos unas gotas al menor aumento para localizar rotíferos y tardígrados, y al acabar devolvemos el musgo con cuidado al patio.',
      },
      {
        navTitle: '3 Experimentos en 15 min',
        type: 'cards-grid',
        eyebrow: 'Diapositiva 5 · Ciencia cotidiana en clase o casa',
        title: '3 experimentos rápidos con materiales cotidianos',
        lead: 'Seguros, visuales y con explicación científica adaptada a Educación Primaria.',
        cards: [
          {
            emoji: '🌈',
            title: '1. Torre de densidades',
            text: 'Vierte despacio miel, agua con colorante y aceite en un vaso alto. Comprobamos por qué no se mezclan y qué objetos flotan en cada capa.',
          },
          {
            emoji: '🎈',
            title: '2. Globo inflado con ciencia',
            text: 'Vinagre en una botella y bicarbonato dentro de un globo: al volcarlo se libera gas CO₂ que infla el globo sin soplar. ¡Reacción química visible!',
          },
          {
            emoji: '💧',
            title: '3. El vaso boca abajo que no se derrama',
            text: 'Llena un vaso de agua, tapa con cartulina fina y dale la vuelta sobre una bandeja: la presión del aire exterior sostiene la cartulina.',
          },
          {
            emoji: '🌿',
            title: 'Reto extra · Capilaridad',
            text: 'Coloca una hoja de apio o flor blanca en agua teñida: en unas horas verás subir el color por los «tubitos» internos de la planta.',
          },
        ],
        narration:
          'Aquí tienes cuatro experimentos rápidos con materiales de casa: la torre de densidades, el globo inflado con dióxido de carbono, la presión atmosférica con un vaso y cartulina, y la capilaridad en plantas.',
      },
      {
        navTitle: 'Ciencia en Familia',
        type: 'checklist',
        eyebrow: 'Diapositiva 6 · Puertas abiertas al laboratorio',
        title: 'Cómo organizar una sesión de Ciencia en Familia en el aula',
        lead: 'Cuando padres y madres investigan como uno más, el aprendizaje traspasa las paredes del cole.',
        columns: [
          {
            tone: 'magenta',
            heading: '⏱️ Estructura en 4 estaciones (50 min)',
            items: [
              'Estación 1 (12 min): Microscopio y búsqueda en gota de musgo.',
              'Estación 2 (12 min): Lupa de mano y dibujo en el Diario Científico.',
              'Estación 3 (12 min): Reto de densidades o presión atmosférica.',
              'Estación 4 (12 min): Tarjetas de preguntas curiosas y conclusión final.',
            ],
          },
          {
            tone: 'gold',
            heading: '🤝 Papel de las familias invitadas',
            items: [
              'No necesitan saber la respuesta: modelan la curiosidad preguntando juntos.',
              'Acompañan un pequeño grupo rotativo para que todos toquen y prueben.',
              'Cerramos con un círculo de 5 minutos: «¿Qué me sorprendió hoy?».',
            ],
          },
        ],
        tip: 'Idea bonita: entrega una insignia de «Familia Científica del Cole» al terminar la sesión.',
        narration:
          'Para organizar una sesión de Ciencia en Familia montamos cuatro estaciones rotativas de doce minutos donde madres y padres acompañan los equipos modelando la curiosidad y cerramos compartiendo qué nos sorprendió.',
      },
    ],
  },

  // =========================================================================
  // 4. KIT DE GAMIFICACIÓN Y ESCAPE ROOMS ESCOLARES CON IA
  // =========================================================================
  'res-ia-gamificacion': {
    id: 'res-ia-gamificacion',
    title: 'Kit de Gamificación y Escape Rooms Escolares con IA',
    subtitle: '3.º a 6.º Primaria · Misiones en 20 min, Escape Room completo y Cartas ProfePerdIA',
    badge: '🧩 Presentación Interactiva · Gamificación',
    accent: 'gold',
    coverImage: './assets/images/recurso-gamificacion-escape.jpg',
    slides: [
      {
        navTitle: 'Portada y resumen',
        type: 'cover',
        eyebrow: 'Kit Práctico · 3.º a 6.º de Primaria',
        title: 'Convierte cualquier unidad didáctica en una aventura cooperativa',
        lead: 'Estructura lista para diseñar misiones en 20 minutos, un Escape Room completo sobre Doñana, baraja de cartas especiales y prompts de IA para pistas multinivel.',
        notebookSummary: [
          { label: 'Etapas', value: '3.º a 6.º de Primaria' },
          { label: 'Incluye', value: 'Escape Room completo + Baraja de Cartas + Prompts' },
          { label: 'Tiempo prep.', value: 'Diseña una misión en 20 minutos' },
        ],
        narration:
          'Bienvenidos al Kit de Gamificación y Escape Rooms Escolares con Inteligencia Artificial para tercero a sexto de Primaria. Incluye un escape room listo para el lunes, baraja de cartas especiales y prompts de pistas.',
      },
      {
        navTitle: 'Misión en 20 minutos',
        type: 'cards-grid',
        eyebrow: 'Diapositiva 2 · Lienzo rápido de diseño',
        title: 'Estructura lista para crear una misión en 20 minutos',
        lead: 'No necesitas decorados complejos: solo una buena historia y 4 retos bien hilados.',
        cards: [
          {
            emoji: '✉️',
            title: '1. Carta gancho (3 min)',
            text: 'Un mensaje misterioso de un explorador, científica o personaje del tema pidiendo ayuda urgente a la clase.',
          },
          {
            emoji: '🔐',
            title: '2. Cuatro retos / candados (10 min)',
            text: 'Cada prueba repasa un contenido clave (cálculo, lectura, ciencia o lógica) y entrega 1 dígito o palabra clave.',
          },
          {
            emoji: '🤝',
            title: '3. Roles cooperativos (3 min)',
            text: 'Portavoz, Guardián del tiempo, Detective de pistas y Escriba: todos son imprescindibles para abrir el cofre.',
          },
          {
            emoji: '🏆',
            title: '4. Cierre con sentido (4 min)',
            text: 'La recompensa final es un privilegio bonito (elegir música, diploma científico o desbloquear un minijuego en la PDI).',
          },
        ],
        narration:
          'Para diseñar una misión en veinte minutos combina cuatro piezas: una carta gancho que despierte la emoción, cuatro retos curriculares que den un código, roles cooperativos para que todos participen y una recompensa significativa.',
      },
      {
        navTitle: 'Ejemplo: Escape Doñana',
        type: 'cards-grid',
        eyebrow: 'Diapositiva 3 · Ejemplo práctico listo para el lunes',
        title: 'Escape Room: «Misión Rescate en Doñana» (4 candados)',
        lead: 'Historia: «El cuaderno de campo de las marismas se ha cerrado con un código de 4 cifras. ¡Solo trabajando en equipo podremos abrirlo!»',
        cards: [
          {
            emoji: '1️⃣',
            title: 'Candado 1 · Cálculo mental',
            text: 'Resuelven 3 operaciones encadenadas sobre pasos de una bandada de flamencos. La cifra de las decenas del resultado da el 1.er número.',
          },
          {
            emoji: '2️⃣',
            title: 'Candado 2 · Fauna y hábitat',
            text: 'Relacionan 4 animales de Doñana (lince, águila imperial, flamenco, camaleón) con su hábitat. El número de aves en la lista da la 2.ª cifra.',
          },
          {
            emoji: '3️⃣',
            title: 'Candado 3 · Comprensión lectora',
            text: 'Un breve diario de 6 líneas esconde una pista subrayada: cuentan cuántas palabras esdrújulas aparecen para obtener la 3.ª cifra.',
          },
          {
            emoji: '4️⃣',
            title: 'Candado 4 · Reto lógico / Ajedrez',
            text: 'Un pequeño tablero de 4×4 donde un caballo debe saltar a una casilla segura en un número exacto de movimientos → ¡4.ª cifra!',
          },
        ],
        narration:
          'Aquí tienes un ejemplo completo listo para jugar el lunes: Misión Rescate en Doñana, con cuatro candados que integran cálculo mental, fauna de Doñana, comprensión lectora y lógica espacial.',
      },
      {
        navTitle: 'Cartas ProfePerdIA',
        type: 'cards-grid',
        eyebrow: 'Diapositiva 4 · Mecánica viva de aula',
        title: 'Baraja de Cartas Especiales ProfePerdIA',
        lead: 'Entrega 2 cartas por equipo al empezar cada misión para fomentar estrategia y humor.',
        cards: [
          {
            emoji: '❓',
            title: 'Carta «Pregunta Infinita»',
            text: 'El equipo puede hacer una pregunta inteligente de sí o no a la maestra sobre el reto actual sin perder puntos.',
          },
          {
            emoji: '☕',
            title: 'Carta «Plan Improvisado»',
            text: '¿Atascados? Permite intercambiar durante 2 minutos a un «embajador» con otro equipo para compartir estrategias.',
          },
          {
            emoji: '🔍',
            title: 'Carta «Lupa de Equipo»',
            text: 'Desbloquea una pista visual o un ejemplo guiado para comprobar si van por buen camino antes de probar el código.',
          },
          {
            emoji: '🌟',
            title: 'Carta «Chispa Cooperativa»',
            text: 'Se activa cuando todos los miembros del equipo han explicado en voz alta cómo resolvieron su parte del reto.',
          },
        ],
        narration:
          'La baraja de cartas especiales añade estrategia y cooperación: Pregunta Infinita, Plan Improvisado para intercambiar embajadores entre equipos, Lupa de Equipo para pedir una pista visual y Chispa Cooperativa.',
      },
      {
        navTitle: 'Prompts de Escape Room',
        type: 'prompts',
        eyebrow: 'Diapositiva 5 · Crea tu propia aventura en minutos',
        title: 'Prompts de IA para generar narrativa y pistas escalonadas',
        lead: 'Copia, cambia el tema curricular y adapta al nivel de tu grupo.',
        prompts: [
          {
            tag: 'Narrativa + 4 Retos',
            title: 'Generador de Escape Room curricular',
            code: 'Actúa como maestra especialista en gamificación de [5.º de Primaria]. Diseña un mini Escape Room de 40 minutos para repasar [las fracciones y el relieve de España] sin pantallas. Incluye: 1 carta introductoria emocionante, 4 retos cooperativos que den un código final de 4 cifras y la hoja de soluciones para la maestra.',
          },
          {
            tag: 'Atención a la diversidad',
            title: 'Pistas en 3 niveles (suave, media y visual)',
            code: 'Para este reto matemático: «[pega aquí tu reto]», crea 3 tarjetas de pista progresivas para alumnado de Primaria: Pista 1 (empujón sutil), Pista 2 (paso inicial resuelto) y Pista 3 (esquema visual paso a paso) sin dar directamente la respuesta final.',
          },
        ],
        narration:
          'Con estos dos prompts copiables puedes generar en pocos minutos un escape room curricular completo para cualquier curso de Primaria y tres niveles de pistas progresivas para que ningún equipo se bloquee.',
      },
      {
        navTitle: 'Evaluación divertida',
        type: 'checklist',
        eyebrow: 'Diapositiva 6 · Jugar y aprender de verdad',
        title: 'Evaluación transparente: que el aprendizaje se quede',
        lead: 'Después de abrir el cofre, dedicamos 5 minutos de oro a hacer visible lo aprendido.',
        columns: [
          {
            tone: 'cyan',
            heading: '🎯 Diana rápida de equipo (1 a 4)',
            items: [
              'Escuchamos las ideas de todos los compañeros y compañeras.',
              'Comprobamos nuestras operaciones y respuestas con calma.',
              'Supimos pedir ayuda o usar las pistas sin rendirnos.',
              'Somos capaces de explicar cómo resolvimos cada candado.',
            ],
          },
          {
            tone: 'mint',
            heading: '🏅 Insignias que valoran el proceso',
            items: [
              'Insignia «Mente Curiosa»: por plantear una gran pregunta.',
              'Insignia «Puente de Equipo»: por ayudar a un compañero a entenderlo.',
              'Insignia «Perseverancia Científica»: por mejorar tras un primer error.',
            ],
          },
        ],
        tip: 'Clave ProfePerdIA: evaluamos el proceso y la colaboración, no solo quién termina primero.',
        narration:
          'Cerramos cada misión con cinco minutos de evaluación transparente mediante una diana de equipo e insignias que premian la curiosidad, la ayuda mutua y la perseverancia tras un error.',
      },
    ],
  },
};

const ACCENT_THEME = {
  cyan: {
    pill: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    bar: 'from-cyan-500 to-sky-500',
    ring: 'ring-cyan-200',
    stepBg: 'from-cyan-500 to-sky-600',
  },
  magenta: {
    pill: 'bg-pink-50 text-pink-800 border-pink-200',
    bar: 'from-pink-500 to-fuchsia-500',
    ring: 'ring-pink-200',
    stepBg: 'from-pink-500 to-fuchsia-600',
  },
  mint: {
    pill: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    bar: 'from-emerald-500 to-teal-500',
    ring: 'ring-emerald-200',
    stepBg: 'from-emerald-500 to-teal-600',
  },
  gold: {
    pill: 'bg-amber-50 text-amber-800 border-amber-200',
    bar: 'from-amber-400 to-orange-500',
    ring: 'ring-amber-200',
    stepBg: 'from-amber-400 to-orange-500',
  },
};

function escapeHTML(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Renderiza el cuerpo visual de cada tipo de diapositiva estilo Canva + NotebookLM
 */
function renderSlideBody(deck, slide) {
  const theme = ACCENT_THEME[deck.accent] || ACCENT_THEME.cyan;

  if (slide.type === 'cover') {
    return `
      <div class="grid lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-6 order-2 lg:order-1">
          <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold border ${theme.pill} mb-3">
            ${escapeHTML(slide.eyebrow)}
          </span>
          <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-3">
            ${escapeHTML(slide.title)}
          </h3>
          <p class="font-body text-base text-slate-600 leading-relaxed mb-5">
            ${escapeHTML(slide.lead)}
          </p>
          <div class="grid sm:grid-cols-3 gap-2.5">
            ${slide.notebookSummary
              .map(
                (item) => `
              <div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-3">
                <p class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">${escapeHTML(item.label)}</p>
                <p class="text-xs font-bold text-slate-800 mt-0.5 leading-snug">${escapeHTML(item.value)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>
        <div class="lg:col-span-6 order-1 lg:order-2">
          <div class="rounded-3xl overflow-hidden shadow-xl ring-1 ${theme.ring} bg-slate-100 aspect-video relative">
            <img
              src="${deck.coverImage}"
              alt="${escapeHTML(deck.title)}"
              class="w-full h-full object-cover"
            />
            <div class="absolute bottom-3 right-3 flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-white/95 backdrop-blur-md shadow-lg border border-white/80">
              <div class="w-8 h-8 rounded-full p-0.5 bg-gradient-to-tr from-cyan-400 via-slate-900 to-pink-500 shrink-0">
                <div class="w-full h-full logo-clean-crop">
                  <img src="${SITE_CONFIG.logoPath}" alt="Logo ProfePerdIA" class="w-full h-full object-cover" />
                </div>
              </div>
              <span class="text-xs font-extrabold text-slate-900">ProfePerd<span class="text-pink-600">IA</span></span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (slide.type === 'steps-compare') {
    return `
      <div>
        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold border ${theme.pill} mb-2.5">
          ${escapeHTML(slide.eyebrow)}
        </span>
        <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-2">
          ${escapeHTML(slide.title)}
        </h3>
        <p class="font-body text-sm sm:text-base text-slate-600 mb-5">${escapeHTML(slide.lead)}</p>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          ${slide.steps
            .map(
              (st) => `
            <div class="rounded-2xl bg-white border border-slate-200/90 p-4 shadow-xs">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-br ${theme.stepBg} text-white font-extrabold text-sm flex items-center justify-center mb-2.5 shadow-sm">
                ${escapeHTML(st.letter)}
              </div>
              <h4 class="text-sm font-extrabold text-slate-900 mb-1">${escapeHTML(st.title)}</h4>
              <p class="font-body text-xs text-slate-600 leading-relaxed">${escapeHTML(st.text)}</p>
            </div>`
            )
            .join('')}
        </div>

        <div class="grid md:grid-cols-2 gap-3.5">
          <div class="rounded-2xl bg-rose-50/80 border border-rose-200/80 p-4">
            <p class="text-xs font-extrabold uppercase tracking-wider text-rose-700 mb-1">❌ Ejemplo mejorable</p>
            <p class="font-body text-sm text-slate-700">${escapeHTML(slide.before)}</p>
          </div>
          <div class="rounded-2xl bg-emerald-50/85 border border-emerald-200/90 p-4">
            <p class="text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-1">✅ Versión ProfePerdIA</p>
            <p class="font-body text-sm text-slate-800 font-semibold">${escapeHTML(slide.after)}</p>
          </div>
        </div>
      </div>
    `;
  }

  if (slide.type === 'prompts') {
    return `
      <div>
        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold border ${theme.pill} mb-2.5">
          ${escapeHTML(slide.eyebrow)}
        </span>
        <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-2">
          ${escapeHTML(slide.title)}
        </h3>
        <p class="font-body text-sm sm:text-base text-slate-600 mb-5">${escapeHTML(slide.lead)}</p>

        <div class="space-y-3.5">
          ${slide.prompts
            .map(
              (pr, idx) => `
            <div class="rounded-2xl bg-slate-50 border border-slate-200/90 p-4">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <span class="text-[11px] font-extrabold uppercase tracking-wider text-cyan-700">${escapeHTML(pr.tag)}</span>
                  <h4 class="text-sm font-extrabold text-slate-900">${escapeHTML(pr.title)}</h4>
                </div>
                <button
                  type="button"
                  data-copy-prompt="${idx}"
                  class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-cyan-700 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  📋 Copiar prompt
                </button>
              </div>
              <p class="font-body text-sm text-slate-700 bg-white rounded-xl p-3 border border-slate-200/70 leading-relaxed" data-prompt-text="${idx}">${escapeHTML(pr.code)}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  if (slide.type === 'example-showcase') {
    return `
      <div>
        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold border ${theme.pill} mb-2.5">
          ${escapeHTML(slide.eyebrow)}
        </span>
        <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-2">
          ${escapeHTML(slide.title)}
        </h3>
        <p class="font-body text-sm sm:text-base text-slate-600 mb-5">${escapeHTML(slide.lead)}</p>

        <div class="grid lg:grid-cols-12 gap-4 items-stretch">
          <div class="lg:col-span-6 rounded-2xl bg-gradient-to-br from-cyan-50 via-white to-pink-50 border border-cyan-200/80 p-5">
            <h4 class="text-sm font-extrabold text-slate-900 mb-3">${escapeHTML(slide.highlightTitle)}</h4>
            <div class="space-y-1.5 font-body text-sm text-slate-800 font-semibold leading-relaxed">
              ${slide.highlightLines.map((line) => `<p>${escapeHTML(line)}</p>`).join('')}
            </div>
          </div>

          <div class="lg:col-span-6 rounded-2xl bg-slate-50 border border-slate-200/90 p-5 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <h4 class="text-sm font-extrabold text-slate-900">${escapeHTML(slide.promptTitle)}</h4>
                <button
                  type="button"
                  data-copy-prompt="0"
                  class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-cyan-700 text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
                >
                  📋 Copiar
                </button>
              </div>
              <p class="font-body text-sm text-slate-700 bg-white rounded-xl p-3.5 border border-slate-200/80 leading-relaxed" data-prompt-text="0">${escapeHTML(slide.promptCode)}</p>
            </div>
            <p class="text-xs text-slate-500 mt-3 font-body">💡 Tip: proyecta la letra en la Pizarra Digital y dejad que el alumnado invente los gestos.</p>
          </div>
        </div>
      </div>
    `;
  }

  if (slide.type === 'worksheet') {
    return `
      <div>
        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold border ${theme.pill} mb-2.5">
          ${escapeHTML(slide.eyebrow)}
        </span>
        <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-2">
          ${escapeHTML(slide.title)}
        </h3>
        <p class="font-body text-sm sm:text-base text-slate-600 mb-4">${escapeHTML(slide.lead)}</p>

        <div class="rounded-3xl bg-white border-2 border-dashed border-emerald-300 p-5 space-y-3">
          <div class="flex items-center justify-between border-b border-slate-200 pb-2">
            <span class="font-handwritten text-2xl font-bold text-emerald-700">🔬 Diario de Observación Científica · ProfePerdIA</span>
            <span class="text-xs font-bold text-slate-400">Nombre: ___________________</span>
          </div>
          <div class="grid sm:grid-cols-2 gap-3">
            ${slide.fields
              .map(
                (f, i) => `
              <div class="rounded-2xl bg-slate-50/90 border border-slate-200/80 p-3.5 ${i === 3 ? 'sm:col-span-2 bg-emerald-50/40' : ''}">
                <p class="text-xs font-extrabold text-slate-800 mb-1">${escapeHTML(f.label)}</p>
                <p class="font-body text-xs text-slate-500 italic">${escapeHTML(f.placeholder)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (slide.type === 'checklist') {
    const toneStyles = {
      mint: 'bg-emerald-50/80 border-emerald-200 text-emerald-900',
      magenta: 'bg-pink-50/80 border-pink-200 text-pink-900',
      cyan: 'bg-cyan-50/80 border-cyan-200 text-cyan-900',
      gold: 'bg-amber-50/80 border-amber-200 text-amber-900',
    };
    return `
      <div>
        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold border ${theme.pill} mb-2.5">
          ${escapeHTML(slide.eyebrow)}
        </span>
        <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-2">
          ${escapeHTML(slide.title)}
        </h3>
        <p class="font-body text-sm sm:text-base text-slate-600 mb-5">${escapeHTML(slide.lead)}</p>

        <div class="grid md:grid-cols-2 gap-4 mb-4">
          ${slide.columns
            .map(
              (col) => `
            <div class="rounded-2xl border p-5 ${toneStyles[col.tone] || toneStyles.cyan}">
              <h4 class="text-base font-extrabold mb-3">${escapeHTML(col.heading)}</h4>
              <ul class="space-y-2 font-body text-sm text-slate-700">
                ${col.items
                  .map(
                    (it) => `
                  <li class="flex items-start gap-2">
                    <span class="font-bold mt-0.5">•</span>
                    <span>${escapeHTML(it)}</span>
                  </li>`
                  )
                  .join('')}
              </ul>
            </div>`
            )
            .join('')}
        </div>

        ${
          slide.tip
            ? `<div class="rounded-2xl bg-slate-900 text-white p-4 text-sm font-body flex items-center gap-3">
                 <span class="text-lg shrink-0">💡</span>
                 <span>${escapeHTML(slide.tip)}</span>
               </div>`
            : ''
        }
      </div>
    `;
  }

  // Default: cards-grid
  return `
    <div>
      <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold border ${theme.pill} mb-2.5">
        ${escapeHTML(slide.eyebrow)}
      </span>
      <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-2">
        ${escapeHTML(slide.title)}
      </h3>
      <p class="font-body text-sm sm:text-base text-slate-600 mb-5">${escapeHTML(slide.lead)}</p>

      <div class="grid sm:grid-cols-2 gap-4">
        ${slide.cards
          .map(
            (card) => `
          <div class="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs hover:border-cyan-300 transition-colors">
            <div class="flex items-start gap-3">
              <span class="text-2xl shrink-0" aria-hidden="true">${card.emoji}</span>
              <div>
                <h4 class="text-base font-extrabold text-slate-900 mb-1">${escapeHTML(card.title)}</h4>
                <p class="font-body text-sm text-slate-600 leading-relaxed">${escapeHTML(card.text)}</p>
              </div>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

/**
 * Abre una ventana de impresión limpia con las 6 diapositivas formateadas como cuaderno PDF
 */
function printPresentationGuide(deck) {
  const win = window.open('', '_blank', 'width=980,height=760');
  if (!win) {
    window.print();
    return;
  }

  const slidesHTML = deck.slides
    .map(
      (slide, i) => `
      <section class="slide-sheet">
        <div class="slide-meta">Diapositiva ${i + 1} de ${deck.slides.length} · ${escapeHTML(deck.title)}</div>
        ${renderSlideBody(deck, slide)}
      </section>
    `
    )
    .join('');

  const absoluteLogoUrl = new URL(SITE_CONFIG.logoPath, window.location.href).href;

  win.document.write(`<!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>${escapeHTML(deck.title)} — ProfePerdIA</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <style>
        body { font-family: system-ui, -apple-system, sans-serif; color: #0f1733; background: #fff; padding: 24px; }
        .slide-sheet { border: 1px solid #e2e8f0; border-radius: 20px; padding: 24px; margin-bottom: 22px; page-break-inside: avoid; }
        .slide-meta { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #0891b2; margin-bottom: 12px; }
        .logo-clean-crop { overflow: hidden; border-radius: 9999px; }
        .logo-clean-crop > img { transform: scale(1.04); }
        button { display: none !important; }
      </style>
    </head>
    <body>
      <header style="margin-bottom:20px; border-bottom:2px solid #0f1733; padding-bottom:14px; display:flex; align-items:center; gap:14px;">
        <div style="width:56px; height:56px; border-radius:9999px; overflow:hidden; flex-shrink:0; border:2px solid #06b6d4;">
          <img src="${absoluteLogoUrl}" alt="Logo ProfePerdIA" style="width:100%; height:100%; object-fit:cover; transform:scale(1.04);" />
        </div>
        <div>
          <h1 style="font-size:22px; font-weight:800; margin:0;">${escapeHTML(deck.title)}</h1>
          <p style="font-size:13px; color:#475569; margin:4px 0 0;">ProfePerdIA (by Cris Méndez) · profeperdia.es · ${SITE_CONFIG.contact.email} · @profeperdia</p>
        </div>
      </header>
      ${slidesHTML}
      <script>setTimeout(() => window.print(), 650);</script>
    </body>
    </html>`);
  win.document.close();
}

/**
 * Inicializa el Estudio de Presentaciones Interactivas (Canva + NotebookLM)
 */
export function initPresentationStudio() {
  const modal = document.getElementById('presentation-modal');
  const shell = document.getElementById('presentation-shell');
  const titleEl = document.getElementById('pres-title');
  const badgeEl = document.getElementById('pres-badge');
  const counterEl = document.getElementById('pres-counter');
  const progressBar = document.getElementById('pres-progress-bar');
  const outlineList = document.getElementById('pres-outline');
  const slideStage = document.getElementById('pres-slide-stage');
  const prevBtn = document.getElementById('pres-prev-btn');
  const nextBtn = document.getElementById('pres-next-btn');
  const dotsWrap = document.getElementById('pres-dots');
  const narrateBtn = document.getElementById('pres-narrate-btn');
  const printBtn = document.getElementById('pres-print-btn');
  const fullscreenBtn = document.getElementById('pres-fullscreen-btn');
  const closeBtn = document.getElementById('pres-close-btn');

  if (!modal || !slideStage) return { openPresentation: () => {} };

  let currentDeck = null;
  let currentIndex = 0;
  let isNarrating = false;

  function stopNarration() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    isNarrating = false;
    if (narrateBtn) narrateBtn.innerHTML = '<span>🔊 Narrar guía</span>';
  }

  function renderCurrentSlide() {
    if (!currentDeck) return;
    stopNarration();

    const slides = currentDeck.slides;
    const slide = slides[currentIndex];
    const theme = ACCENT_THEME[currentDeck.accent] || ACCENT_THEME.cyan;

    if (titleEl) titleEl.textContent = currentDeck.title;
    if (badgeEl) {
      badgeEl.className = `inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${theme.pill}`;
      badgeEl.textContent = currentDeck.badge;
    }
    if (counterEl) counterEl.textContent = `Diapositiva ${currentIndex + 1} / ${slides.length}`;
    if (progressBar) {
      progressBar.className = `h-full bg-gradient-to-r ${theme.bar} transition-all duration-300`;
      progressBar.style.width = `${((currentIndex + 1) / slides.length) * 100}%`;
    }

    // Índice lateral estilo NotebookLM
    if (outlineList) {
      outlineList.innerHTML = slides
        .map(
          (s, i) => `
        <button
          type="button"
          data-jump-slide="${i}"
          class="w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
            i === currentIndex
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }"
        >
          <span class="w-5 h-5 rounded-md flex items-center justify-center text-[11px] shrink-0 ${
            i === currentIndex ? 'bg-cyan-400 text-slate-950' : 'bg-slate-200/80 text-slate-600'
          }">${i + 1}</span>
          <span class="truncate">${escapeHTML(s.navTitle)}</span>
        </button>
      `
        )
        .join('');

      outlineList.querySelectorAll('[data-jump-slide]').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentIndex = Number(btn.getAttribute('data-jump-slide'));
          renderCurrentSlide();
        });
      });
    }

    // Lienzo de diapositiva estilo Canva + sello discreto del logo ProfePerdIA al pie
    slideStage.innerHTML = `
      <div class="pres-slide-enter">
        ${renderSlideBody(currentDeck, slide)}
        <div class="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <div class="w-7 h-7 rounded-full p-0.5 bg-gradient-to-tr from-cyan-400 via-slate-900 to-pink-500 shrink-0">
              <div class="w-full h-full logo-clean-crop">
                <img src="${SITE_CONFIG.logoPath}" alt="Logo ProfePerdIA" class="w-full h-full object-cover" />
              </div>
            </div>
            <span class="text-xs font-extrabold text-slate-700">
              ProfePerd<span class="text-pink-600">IA</span>
              <span class="font-semibold text-slate-400">· by Cris Méndez</span>
            </span>
          </div>
          <span class="text-[11px] font-bold text-cyan-700">profeperdia.es · @profeperdia</span>
        </div>
      </div>
    `;
    slideStage.scrollTop = 0;

    // Botones "Copiar prompt" dentro de la diapositiva
    slideStage.querySelectorAll('[data-copy-prompt]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const idx = btn.getAttribute('data-copy-prompt');
        const textEl = slideStage.querySelector(`[data-prompt-text="${idx}"]`);
        const promptText = textEl?.textContent?.trim() || '';
        if (!promptText) return;
        const orig = btn.innerHTML;
        try {
          await navigator.clipboard.writeText(promptText);
          btn.innerHTML = '¡Copiado! ✓';
          setTimeout(() => {
            btn.innerHTML = orig;
          }, 1800);
        } catch {
          btn.innerHTML = 'Selecciona y copia';
        }
      });
    });

    // Dots inferiores y estado de botones Anterior/Siguiente
    if (dotsWrap) {
      dotsWrap.innerHTML = slides
        .map(
          (_, i) => `
        <button
          type="button"
          data-dot-slide="${i}"
          aria-label="Ir a diapositiva ${i + 1}"
          class="carousel-dot cursor-pointer ${i === currentIndex ? 'active' : ''}"
        ></button>`
        )
        .join('');
      dotsWrap.querySelectorAll('[data-dot-slide]').forEach((dot) => {
        dot.addEventListener('click', () => {
          currentIndex = Number(dot.getAttribute('data-dot-slide'));
          renderCurrentSlide();
        });
      });
    }

    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) {
      nextBtn.innerHTML =
        currentIndex === slides.length - 1
          ? '<span>Volver al inicio ↺</span>'
          : '<span>Siguiente →</span>';
    }
  }

  function openPresentation(resourceId) {
    const deck = RESOURCE_PRESENTATIONS[resourceId];
    if (!deck) return false;
    currentDeck = deck;
    currentIndex = 0;
    renderCurrentSlide();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    return true;
  }

  function closePresentation() {
    stopNarration();
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  prevBtn?.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderCurrentSlide();
    }
  });

  nextBtn?.addEventListener('click', () => {
    if (!currentDeck) return;
    currentIndex = (currentIndex + 1) % currentDeck.slides.length;
    renderCurrentSlide();
  });

  // Narración NotebookLM en español
  if (narrateBtn) {
    if (!('speechSynthesis' in window)) {
      narrateBtn.classList.add('hidden');
    } else {
      narrateBtn.addEventListener('click', () => {
        if (isNarrating) {
          stopNarration();
          return;
        }
        const slide = currentDeck?.slides[currentIndex];
        if (!slide?.narration) return;
        const utter = new SpeechSynthesisUtterance(slide.narration);
        utter.lang = 'es-ES';
        utter.rate = 0.98;
        utter.onend = () => stopNarration();
        utter.onerror = () => stopNarration();
        isNarrating = true;
        narrateBtn.innerHTML = '<span>⏹ Parar narración</span>';
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
      });
    }
  }

  printBtn?.addEventListener('click', () => {
    if (currentDeck) printPresentationGuide(currentDeck);
  });

  fullscreenBtn?.addEventListener('click', () => {
    if (!shell) return;
    if (!document.fullscreenElement) {
      shell.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  closeBtn?.addEventListener('click', closePresentation);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closePresentation();
  });

  // Navegación por teclado (←, →, Esc)
  window.addEventListener('keydown', (e) => {
    if (modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closePresentation();
    if (e.key === 'ArrowRight' && currentDeck) {
      currentIndex = (currentIndex + 1) % currentDeck.slides.length;
      renderCurrentSlide();
    }
    if (e.key === 'ArrowLeft' && currentIndex > 0) {
      currentIndex -= 1;
      renderCurrentSlide();
    }
  });

  // Swipe táctil para tablets y móviles
  let startX = 0;
  slideStage.addEventListener(
    'touchstart',
    (e) => {
      startX = e.touches[0].clientX;
    },
    { passive: true }
  );
  slideStage.addEventListener(
    'touchend',
    (e) => {
      if (!currentDeck) return;
      const diff = startX - e.changedTouches[0].clientX;
      if (diff > 55 && currentIndex < currentDeck.slides.length - 1) {
        currentIndex += 1;
        renderCurrentSlide();
      } else if (diff < -55 && currentIndex > 0) {
        currentIndex -= 1;
        renderCurrentSlide();
      }
    },
    { passive: true }
  );

  return { openPresentation };
}

/**
 * ============================================================================
 * GAMELOGOS3D.JS — Medallones 3D giratorios personalizados para cada juego
 *                  Ilustraciones 3D vectoriales con relieve metálico y giro 360°
 *                  (sin emoticonos, interactivos al pasar el ratón o pulsar)
 * ============================================================================
 */

const GAME_ARTWORKS = {
  'al-andalus-bubble': {
    rimA: '#f59e0b',
    rimB: '#0f766e',
    bgA: '#fef3c7',
    bgB: '#0d9488',
    svg: `
      <svg viewBox="0 0 120 120" class="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="g-andalus-bg" cx="35%" cy="24%" r="76%">
            <stop offset="0%" stop-color="#fef3c7"/>
            <stop offset="48%" stop-color="#14b8a6"/>
            <stop offset="100%" stop-color="#115e59"/>
          </radialGradient>
          <radialGradient id="g-bub-gold" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stop-color="#fef9c3"/>
            <stop offset="55%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#b45309"/>
          </radialGradient>
          <radialGradient id="g-bub-ruby" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stop-color="#fecdd3"/>
            <stop offset="55%" stop-color="#e11d48"/>
            <stop offset="100%" stop-color="#881337"/>
          </radialGradient>
          <radialGradient id="g-bub-cyan" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stop-color="#cffafe"/>
            <stop offset="55%" stop-color="#06b6d4"/>
            <stop offset="100%" stop-color="#155e75"/>
          </radialGradient>
          <radialGradient id="g-bub-mint" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stop-color="#d1fae5"/>
            <stop offset="55%" stop-color="#10b981"/>
            <stop offset="100%" stop-color="#065f46"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#g-andalus-bg)"/>
        <!-- Arco de herradura andalusí estilizado en el fondo -->
        <path d="M24 96 L24 58 A36 36 0 1 1 96 58 L96 96 L82 96 L82 62 A22 22 0 1 0 38 62 L38 96 Z" fill="#fef3c7" opacity="0.28"/>
        <!-- Racimo de burbujas 3D brillantes -->
        <circle cx="40" cy="40" r="12" fill="url(#g-bub-ruby)" stroke="#fff1f2" stroke-width="1.2"/>
        <circle cx="60" cy="36" r="13" fill="url(#g-bub-gold)" stroke="#fef9c3" stroke-width="1.2"/>
        <circle cx="80" cy="40" r="12" fill="url(#g-bub-cyan)" stroke="#ecfeff" stroke-width="1.2"/>
        <circle cx="50" cy="56" r="12" fill="url(#g-bub-mint)" stroke="#ecfdf5" stroke-width="1.2"/>
        <circle cx="71" cy="56" r="12" fill="url(#g-bub-ruby)" stroke="#fff1f2" stroke-width="1.2"/>
        <!-- Brillos especulares de burbuja -->
        <ellipse cx="36" cy="35" rx="3.5" ry="2" fill="#ffffff" opacity="0.75" transform="rotate(-30 36 35)"/>
        <ellipse cx="56" cy="31" rx="4" ry="2.2" fill="#ffffff" opacity="0.8" transform="rotate(-30 56 31)"/>
        <ellipse cx="76" cy="35" rx="3.5" ry="2" fill="#ffffff" opacity="0.75" transform="rotate(-30 76 35)"/>
        <ellipse cx="46" cy="51" rx="3.5" ry="2" fill="#ffffff" opacity="0.75" transform="rotate(-30 46 51)"/>
        <ellipse cx="67" cy="51" rx="3.5" ry="2" fill="#ffffff" opacity="0.75" transform="rotate(-30 67 51)"/>
        <!-- Lanzador arcade dorado inferior -->
        <path d="M51 96 L60 72 L69 96 Z" fill="#fbbf24" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="60" cy="92" r="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <ellipse cx="42" cy="24" rx="22" ry="9" fill="#ffffff" opacity="0.26" transform="rotate(-24 42 24)"/>
      </svg>
    `,
  },

  'donanadoku-sudokus': {
    rimA: '#10b981',
    rimB: '#047857',
    bgA: '#ecfdf5',
    bgB: '#a7f3d0',
    svg: `
      <svg viewBox="0 0 120 120" class="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="g-dona-bg" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#f0fdf4"/>
            <stop offset="55%" stop-color="#6ee7b7"/>
            <stop offset="100%" stop-color="#047857"/>
          </radialGradient>
          <linearGradient id="g-dona-cube" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#d1fae5"/>
          </linearGradient>
          <linearGradient id="g-lynx" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fbbf24"/>
            <stop offset="60%" stop-color="#d97706"/>
            <stop offset="100%" stop-color="#92400e"/>
          </linearGradient>
          <filter id="g-shadow-1" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#064e3b" flood-opacity="0.35"/>
          </filter>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#g-dona-bg)"/>
        <!-- Rejilla Sudoku 3D en perspectiva -->
        <g filter="url(#g-shadow-1)" transform="translate(22 50)">
          <rect x="0" y="0" width="76" height="44" rx="10" fill="url(#g-dona-cube)" stroke="#059669" stroke-width="2.5"/>
          <line x1="25.3" y1="2" x2="25.3" y2="42" stroke="#10b981" stroke-width="2"/>
          <line x1="50.6" y1="2" x2="50.6" y2="42" stroke="#10b981" stroke-width="2"/>
          <line x1="2" y1="22" x2="74" y2="22" stroke="#10b981" stroke-width="2"/>
          <text x="12.5" y="16" text-anchor="middle" font-size="13" font-weight="900" fill="#065f46" font-family="system-ui,sans-serif">3</text>
          <text x="38" y="16" text-anchor="middle" font-size="13" font-weight="900" fill="#d97706" font-family="system-ui,sans-serif">9</text>
          <text x="63" y="16" text-anchor="middle" font-size="13" font-weight="900" fill="#065f46" font-family="system-ui,sans-serif">1</text>
          <text x="12.5" y="37" text-anchor="middle" font-size="13" font-weight="900" fill="#059669" font-family="system-ui,sans-serif">7</text>
          <text x="38" y="37" text-anchor="middle" font-size="13" font-weight="900" fill="#065f46" font-family="system-ui,sans-serif">4</text>
          <text x="63" y="37" text-anchor="middle" font-size="13" font-weight="900" fill="#d97706" font-family="system-ui,sans-serif">8</text>
        </g>
        <!-- Silueta esculpida de Lince Ibérico -->
        <g filter="url(#g-shadow-1)">
          <path d="M40 44 L36 22 L49 32 Q60 27 71 32 L84 22 L80 44 Q84 54 75 58 Q60 63 45 58 Q36 54 40 44 Z" fill="url(#g-lynx)" stroke="#78350f" stroke-width="1.5"/>
          <polygon points="36,22 33,15 41,21" fill="#1e293b"/>
          <polygon points="84,22 87,15 79,21" fill="#1e293b"/>
          <ellipse cx="51" cy="44" rx="3.5" ry="4" fill="#0f172a"/>
          <ellipse cx="69" cy="44" rx="3.5" ry="4" fill="#0f172a"/>
          <circle cx="52" cy="42.5" r="1.2" fill="#ffffff"/>
          <circle cx="70" cy="42.5" r="1.2" fill="#ffffff"/>
          <polygon points="60,48 56,52 64,52" fill="#451a03"/>
        </g>
        <ellipse cx="42" cy="24" rx="22" ry="9" fill="#ffffff" opacity="0.28" transform="rotate(-24 42 24)"/>
      </svg>
    `,
  },

  'starlight-kart-dx': {
    rimA: '#06b6d4',
    rimB: '#3730a3',
    bgA: '#0f172a',
    bgB: '#1d4ed8',
    svg: `
      <svg viewBox="0 0 120 120" class="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="g-kart-bg" cx="32%" cy="25%" r="75%">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="45%" stop-color="#1e3a8a"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </radialGradient>
          <linearGradient id="g-kart-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f43f5e"/>
            <stop offset="60%" stop-color="#e11d48"/>
            <stop offset="100%" stop-color="#881337"/>
          </linearGradient>
          <linearGradient id="g-planet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fde047"/>
            <stop offset="100%" stop-color="#f97316"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#g-kart-bg)"/>
        <!-- Estrellas y planeta con anillo -->
        <circle cx="28" cy="34" r="2" fill="#fef08a"/>
        <circle cx="94" cy="38" r="2.2" fill="#bae6fd"/>
        <circle cx="36" cy="22" r="1.4" fill="#ffffff"/>
        <g transform="translate(78 32)">
          <circle cx="0" cy="0" r="12" fill="url(#g-planet)"/>
          <ellipse cx="0" cy="1" rx="20" ry="5" fill="none" stroke="#67e8f9" stroke-width="2.6" transform="rotate(-18)"/>
        </g>
        <!-- Pista curva brillante -->
        <path d="M12 86 Q60 68 108 82" fill="none" stroke="#22d3ee" stroke-width="6" stroke-linecap="round" opacity="0.45"/>
        <path d="M12 86 Q60 68 108 82" fill="none" stroke="#e0f2fe" stroke-width="2" stroke-dasharray="6 6"/>
        <!-- Kart 3D estilizado -->
        <g transform="translate(22 50)">
          <path d="M12 24 L26 12 L58 14 L72 24 L68 32 L10 32 Z" fill="url(#g-kart-body)" stroke="#fda4af" stroke-width="1.5"/>
          <path d="M32 14 L46 6 L56 14 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.2"/>
          <circle cx="42" cy="12" r="6" fill="#f8fafc" stroke="#0284c7" stroke-width="1.5"/>
          <rect x="40" y="9.5" width="7" height="3.5" rx="1.5" fill="#0f172a"/>
          <!-- Ruedas 3D -->
          <circle cx="22" cy="32" r="9" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/>
          <circle cx="22" cy="32" r="3.5" fill="#38bdf8"/>
          <circle cx="60" cy="32" r="9" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/>
          <circle cx="60" cy="32" r="3.5" fill="#38bdf8"/>
        </g>
        <ellipse cx="42" cy="24" rx="22" ry="9" fill="#ffffff" opacity="0.22" transform="rotate(-24 42 24)"/>
      </svg>
    `,
  },

  'tinto-letras-primaria': {
    rimA: '#ec4899',
    rimB: '#7e22ce',
    bgA: '#fdf2f8',
    bgB: '#a855f7',
    svg: `
      <svg viewBox="0 0 120 120" class="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="g-tinto-bg" cx="30%" cy="25%" r="75%">
            <stop offset="0%" stop-color="#fdf4ff"/>
            <stop offset="52%" stop-color="#f472b6"/>
            <stop offset="100%" stop-color="#7e22ce"/>
          </radialGradient>
          <linearGradient id="g-book" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#fce7f3"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#g-tinto-bg)"/>
        <!-- Libro abierto 3D -->
        <path d="M18 76 Q40 66 60 76 Q80 66 102 76 L96 94 Q78 86 60 94 Q42 86 24 94 Z" fill="url(#g-book)" stroke="#9d174d" stroke-width="2"/>
        <line x1="60" y1="76" x2="60" y2="94" stroke="#db2777" stroke-width="2"/>
        <!-- Cubos de letras 3D flotantes -->
        <g transform="translate(24 34) rotate(-8)">
          <rect x="0" y="0" width="24" height="24" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
          <text x="12" y="17.5" text-anchor="middle" font-size="15" font-weight="900" fill="#854d0e" font-family="system-ui,sans-serif">A</text>
        </g>
        <g transform="translate(49 22) rotate(4)">
          <rect x="0" y="0" width="26" height="26" rx="6" fill="#ffffff" stroke="#db2777" stroke-width="2"/>
          <text x="13" y="19" text-anchor="middle" font-size="16" font-weight="900" fill="#be185d" font-family="system-ui,sans-serif">B</text>
        </g>
        <g transform="translate(74 37) rotate(10)">
          <rect x="0" y="0" width="24" height="24" rx="6" fill="#a5f3fc" stroke="#0284c7" stroke-width="2"/>
          <text x="12" y="17.5" text-anchor="middle" font-size="15" font-weight="900" fill="#0369a1" font-family="system-ui,sans-serif">C</text>
        </g>
        <ellipse cx="42" cy="24" rx="22" ry="9" fill="#ffffff" opacity="0.28" transform="rotate(-24 42 24)"/>
      </svg>
    `,
  },

  'infantil-5-anos': {
    rimA: '#f59e0b',
    rimB: '#0284c7',
    bgA: '#e0f2fe',
    bgB: '#38bdf8',
    svg: `
      <svg viewBox="0 0 120 120" class="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="g-sky-bg" cx="35%" cy="25%" r="75%">
            <stop offset="0%" stop-color="#fef9c3"/>
            <stop offset="48%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#0369a1"/>
          </radialGradient>
          <linearGradient id="g-beak" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#fde047"/>
            <stop offset="65%" stop-color="#f97316"/>
            <stop offset="100%" stop-color="#dc2626"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#g-sky-bg)"/>
        <!-- Nubes 3D -->
        <g fill="#ffffff" opacity="0.92">
          <circle cx="30" cy="84" r="11"/><circle cx="44" cy="82" r="13"/><circle cx="58" cy="85" r="10"/>
          <circle cx="84" cy="78" r="10"/><circle cx="95" cy="81" r="8"/>
        </g>
        <!-- Tucán 3D esculpido -->
        <g transform="translate(22 24)">
          <ellipse cx="34" cy="40" rx="18" ry="22" fill="#0f172a"/>
          <path d="M25 28 Q35 22 44 30 Q43 44 31 44 Z" fill="#fef08a"/>
          <path d="M44 25 Q68 24 76 36 Q62 42 44 37 Z" fill="url(#g-beak)" stroke="#9a3412" stroke-width="1.2"/>
          <circle cx="37" cy="30" r="4" fill="#38bdf8"/>
          <circle cx="37.5" cy="30" r="2" fill="#0f172a"/>
          <circle cx="38.2" cy="29.2" r="0.8" fill="#ffffff"/>
          <path d="M18 42 Q8 48 16 58 Q26 54 28 46 Z" fill="#1e293b"/>
        </g>
        <ellipse cx="42" cy="24" rx="22" ry="9" fill="#ffffff" opacity="0.28" transform="rotate(-24 42 24)"/>
      </svg>
    `,
  },

  'ajedrez-3d': {
    rimA: '#38bdf8',
    rimB: '#1e293b',
    bgA: '#f8fafc',
    bgB: '#334155',
    svg: `
      <svg viewBox="0 0 120 120" class="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="g-chess-bg" cx="32%" cy="25%" r="75%">
            <stop offset="0%" stop-color="#e0f2fe"/>
            <stop offset="52%" stop-color="#475569"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </radialGradient>
          <linearGradient id="g-knight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef3c7"/>
            <stop offset="55%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#92400e"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#g-chess-bg)"/>
        <!-- Tablero 3D en perspectiva -->
        <g transform="translate(22 76)">
          <polygon points="10,0 66,0 76,18 0,18" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
          <polygon points="10,0 28,0 24,9 5,9" fill="#1e293b"/>
          <polygon points="47,0 66,0 71,9 51,9" fill="#1e293b"/>
          <polygon points="24,9 48,9 51,18 22,18" fill="#1e293b"/>
        </g>
        <!-- Caballo de Ajedrez 3D dorado -->
        <path d="M44 76 L76 76 L72 68 Q68 56 72 44 Q74 30 60 22 L54 16 L51 24 Q38 28 34 40 Q33 46 40 47 L49 44 Q46 56 44 68 Z" fill="url(#g-knight)" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="48" cy="33" r="2.2" fill="#0f172a"/>
        <ellipse cx="42" cy="24" rx="22" ry="9" fill="#ffffff" opacity="0.26" transform="rotate(-24 42 24)"/>
      </svg>
    `,
  },

  'sogatira-profesiones': {
    rimA: '#0ea5e9',
    rimB: '#f59e0b',
    bgA: '#e0f2fe',
    bgB: '#0d3b66',
    svg: `
      <svg viewBox="0 0 120 120" class="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="g-sogaprof-bg" cx="35%" cy="22%" r="75%">
            <stop offset="0%" stop-color="#bae6fd"/>
            <stop offset="52%" stop-color="#0284c7"/>
            <stop offset="100%" stop-color="#082f49"/>
          </radialGradient>
          <linearGradient id="g-harbor" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#0369a1"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#g-sogaprof-bg)"/>
        <!-- Ría de Huelva y muelle -->
        <path d="M8 82 Q36 72 60 80 Q86 88 112 76 L112 116 L8 116 Z" fill="url(#g-harbor)"/>
        <path d="M16 90 Q42 84 68 90 Q90 95 106 88" fill="none" stroke="#e0f2fe" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
        <!-- Cuerda trenzada 3D con banderín central -->
        <path d="M14 58 Q60 66 106 58" fill="none" stroke="#92400e" stroke-width="9" stroke-linecap="round"/>
        <path d="M14 58 Q60 66 106 58" fill="none" stroke="#fbbf24" stroke-width="5" stroke-dasharray="7 5" stroke-linecap="round"/>
        <polygon points="60,60 53,78 67,78" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>
        <!-- Símbolos matemáticos 3D -->
        <text x="32" y="44" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff" stroke="#0c4a6e" stroke-width="1.5" font-family="system-ui,sans-serif">+</text>
        <text x="60" y="39" text-anchor="middle" font-size="23" font-weight="900" fill="#fef08a" stroke="#92400e" stroke-width="1.5" font-family="system-ui,sans-serif">×</text>
        <text x="88" y="45" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff" stroke="#0c4a6e" stroke-width="1.5" font-family="system-ui,sans-serif">=</text>
        <ellipse cx="42" cy="24" rx="22" ry="9" fill="#ffffff" opacity="0.28" transform="rotate(-24 42 24)"/>
      </svg>
    `,
  },

  'sogatira-donana': {
    rimA: '#10b981',
    rimB: '#b45309',
    bgA: '#fef3c7',
    bgB: '#059669',
    svg: `
      <svg viewBox="0 0 120 120" class="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="g-soga-bg" cx="35%" cy="22%" r="75%">
            <stop offset="0%" stop-color="#fef9c3"/>
            <stop offset="52%" stop-color="#34d399"/>
            <stop offset="100%" stop-color="#065f46"/>
          </radialGradient>
          <linearGradient id="g-dune" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fde68a"/>
            <stop offset="100%" stop-color="#d97706"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#g-soga-bg)"/>
        <!-- Dunas de Doñana -->
        <path d="M8 82 Q36 66 64 78 Q90 88 112 74 L112 116 L8 116 Z" fill="url(#g-dune)"/>
        <!-- Cuerda trenzada 3D con pañuelo central -->
        <path d="M14 58 Q60 66 106 58" fill="none" stroke="#92400e" stroke-width="9" stroke-linecap="round"/>
        <path d="M14 58 Q60 66 106 58" fill="none" stroke="#fbbf24" stroke-width="5" stroke-dasharray="7 5" stroke-linecap="round"/>
        <polygon points="60,60 53,78 67,78" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>
        <!-- Símbolos matemáticos 3D -->
        <text x="32" y="44" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff" stroke="#065f46" stroke-width="1.5" font-family="system-ui,sans-serif">+</text>
        <text x="60" y="39" text-anchor="middle" font-size="23" font-weight="900" fill="#fef08a" stroke="#92400e" stroke-width="1.5" font-family="system-ui,sans-serif">×</text>
        <text x="88" y="45" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff" stroke="#065f46" stroke-width="1.5" font-family="system-ui,sans-serif">=</text>
        <ellipse cx="42" cy="24" rx="22" ry="9" fill="#ffffff" opacity="0.28" transform="rotate(-24 42 24)"/>
      </svg>
    `,
  },

  'aves-voladoras-especial': {
    rimA: '#06b6d4',
    rimB: '#ea580c',
    bgA: '#cffafe',
    bgB: '#0284c7',
    svg: `
      <svg viewBox="0 0 120 120" class="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="g-aves-bg" cx="32%" cy="24%" r="75%">
            <stop offset="0%" stop-color="#ecfeff"/>
            <stop offset="50%" stop-color="#22d3ee"/>
            <stop offset="100%" stop-color="#0369a1"/>
          </radialGradient>
          <linearGradient id="g-wing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ef4444"/>
            <stop offset="55%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#2563eb"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#g-aves-bg)"/>
        <!-- Brújula dorada 3D inferior -->
        <circle cx="60" cy="82" r="18" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>
        <polygon points="60,68 64,82 60,96 56,82" fill="#dc2626"/>
        <circle cx="60" cy="82" r="3" fill="#0f172a"/>
        <!-- Guacamayo 3D planeando -->
        <path d="M18 46 Q42 22 60 40 Q78 22 102 46 Q80 50 60 56 Q40 50 18 46 Z" fill="url(#g-wing)" stroke="#7c2d12" stroke-width="1.5"/>
        <circle cx="60" cy="41" r="9" fill="#dc2626"/>
        <polygon points="60,46 56,52 64,52" fill="#fde047"/>
        <circle cx="57" cy="39.5" r="1.7" fill="#ffffff"/>
        <circle cx="63" cy="39.5" r="1.7" fill="#ffffff"/>
        <ellipse cx="42" cy="24" rx="22" ry="9" fill="#ffffff" opacity="0.28" transform="rotate(-24 42 24)"/>
      </svg>
    `,
  },
};

/**
 * Devuelve el HTML de un medallón 3D giratorio (anverso temático + canto 3D + reverso ProfePerdIA)
 */
export function renderGameLogo3D(gameId, title) {
  const art = GAME_ARTWORKS[gameId] || {
    rimA: '#06b6d4',
    rimB: '#7c3aed',
    svg: `
      <svg viewBox="0 0 120 120" class="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="g-def-bg" cx="35%" cy="25%" r="75%">
            <stop offset="0%" stop-color="#e0f2fe"/>
            <stop offset="52%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#4f46e5"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#g-def-bg)"/>
        <polygon points="60,22 70,46 96,48 76,65 82,91 60,77 38,91 44,65 24,48 50,46" fill="#fef08a" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="42" cy="24" rx="22" ry="9" fill="#ffffff" opacity="0.28" transform="rotate(-24 42 24)"/>
      </svg>
    `,
  };

  return `
    <button
      type="button"
      data-game-coin="${gameId}"
      class="game-coin-3d-scene"
      title="Pulsa para girar el emblema 3D de ${title}"
      aria-label="Girar emblema 3D de ${title}"
      style="--coin-rim-a: ${art.rimA}; --coin-rim-b: ${art.rimB};"
    >
      <span class="game-coin-3d-rotor">
        <span class="game-coin-3d-face game-coin-3d-front">
          ${art.svg}
        </span>
        <span class="game-coin-3d-face game-coin-3d-back">
          <img
            src="./assets/images/logo.png"
            alt="ProfePerdIA"
            loading="lazy"
            class="w-full h-full object-cover rounded-full scale-105"
          />
        </span>
      </span>
    </button>
  `;
}

/**
 * Activa el giro 360° interactivo al pulsar o tocar cada medallón 3D
 */
export function initGameLogos3D(rootEl) {
  if (!rootEl) return;
  rootEl.querySelectorAll('[data-game-coin]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const rotor = btn.querySelector('.game-coin-3d-rotor');
      if (!rotor) return;
      const currentTurns = Number(rotor.dataset.turns || '0') + 1;
      rotor.dataset.turns = String(currentTurns);
      rotor.style.transform = `rotateY(${currentTurns * 360}deg)`;
    });
  });
}

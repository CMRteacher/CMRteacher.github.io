/**
 * ============================================================================
 * UI.JS — Renderizado modular, menú desplegable por cursos, filtros, Tilt 3D,
 *         carrusel de testimonios y formulario de ProfePerdIA
 * ============================================================================
 */

import {
  SITE_CONFIG,
  COURSES_MENU,
  GAMES,
  CREDENTIALS,
  SERVICES,
  RESOURCE_CATEGORIES,
  RESOURCES,
  TESTIMONIOS,
} from './data.js';

/**
 * Iconos SVG nítidos y ligeros (sin dependencias externas)
 */
const ICONS = {
  flask: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3v5.25L4.8 16.95A2.25 2.25 0 0 0 6.75 20.25h10.5a2.25 2.25 0 0 0 1.95-3.3L14.25 8.25V3m-5.5 0h6.5M8 14.25h8"/></svg>`,
  gamepad: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><path stroke-linecap="round" stroke-linejoin="round" d="M6.5 9.5h11a4 4 0 0 1 3.9 4.9l-.7 2.8a2.5 2.5 0 0 1-4.3 1.05l-1.65-1.75h-5.5L7.6 18.25a2.5 2.5 0 0 1-4.3-1.05l-.7-2.8a4 4 0 0 1 3.9-4.9ZM8 12.5v3m-1.5-1.5h3m6.25-.75h.01m1.99 1.5h.01"/></svg>`,
  sparkles: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"/></svg>`,
  heart: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/></svg>`,
  book: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>`,
  target: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
  cpu: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><rect x="7" y="7" width="10" height="10" rx="2"/><path stroke-linecap="round" d="M9 3v4m6-4v4M9 17v4m6-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4"/></svg>`,
  compass: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" stroke-linejoin="round"/></svg>`,
  arrowRight: `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/></svg>`,
  check: `<svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>`,
  star: `<svg class="w-4 h-4 fill-amber-400 text-amber-400" viewBox="0 0 24 24"><path d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"/></svg>`,
};

const ACCENT_MAP = {
  cyan: {
    iconBg: 'bg-cyan-50 text-cyan-600 ring-1 ring-cyan-200/80',
    badge: 'bg-cyan-50 text-cyan-700 border-cyan-200/80',
    dot: 'bg-cyan-500',
    check: 'text-cyan-600',
    avatar: 'from-cyan-500 to-sky-600',
  },
  magenta: {
    iconBg: 'bg-pink-50 text-pink-600 ring-1 ring-pink-200/80',
    badge: 'bg-pink-50 text-pink-700 border-pink-200/80',
    dot: 'bg-pink-500',
    check: 'text-pink-600',
    avatar: 'from-pink-500 to-fuchsia-600',
  },
  mint: {
    iconBg: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/80',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    dot: 'bg-emerald-500',
    check: 'text-emerald-600',
    avatar: 'from-emerald-500 to-teal-600',
  },
  gold: {
    iconBg: 'bg-amber-50 text-amber-600 ring-1 ring-amber-200/80',
    badge: 'bg-amber-50 text-amber-700 border-amber-200/80',
    dot: 'bg-amber-500',
    check: 'text-amber-600',
    avatar: 'from-amber-400 to-orange-500',
  },
};

// Callbacks compartidos para que el menú desplegable de la derecha filtre cursos y juegos
let applyCourseFilterHandler = null;
let applyGameCourseFilterHandler = null;

/**
 * 1. Navegación fija (sticky) + Menú desplegable de Opciones y Por Cursos a la derecha
 */
export function initNavigation() {
  const header = document.getElementById('site-header');
  const wrapper = document.getElementById('right-dropdown-wrapper');
  const toggleBtn = document.getElementById('right-dropdown-btn');
  const panel = document.getElementById('right-dropdown-panel');
  const coursesList = document.getElementById('dropdown-courses-list');

  const onScroll = () => {
    header?.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!wrapper || !toggleBtn || !panel) return;

  const setOpen = (open) => {
    panel.classList.toggle('is-open', open);
    panel.classList.toggle('is-closed', !open);
    toggleBtn.setAttribute('aria-expanded', String(open));
  };

  // Renderiza la columna "Explorar por cursos" del desplegable derecho
  if (coursesList) {
    coursesList.innerHTML = COURSES_MENU.map((course) => {
      const colors = ACCENT_MAP[course.accent] || ACCENT_MAP.cyan;
      return `
        <button
          type="button"
          data-dropdown-course="${course.id}"
          class="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/80 transition-all flex items-start gap-3 group cursor-pointer"
        >
          <span class="w-2.5 h-2.5 rounded-full ${colors.dot} mt-1.5 shrink-0"></span>
          <span class="min-w-0">
            <span class="block text-sm font-bold text-slate-800 group-hover:text-cyan-700 transition-colors">
              ${course.label}
            </span>
            <span class="block text-xs text-slate-500 font-body leading-snug">
              ${course.description}
            </span>
          </span>
        </button>
      `;
    }).join('');

    coursesList.querySelectorAll('[data-dropdown-course]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const courseId = btn.getAttribute('data-dropdown-course') || 'todos';
        setOpen(false);

        if (applyCourseFilterHandler) {
          applyCourseFilterHandler(courseId);
        }
        if (applyGameCourseFilterHandler) {
          applyGameCourseFilterHandler(courseId);
        }

        // Pre-rellena el campo Curso/Perfil del formulario si se eligió un curso concreto
        const levelInput = document.getElementById('contact-level');
        const selectedCourse = COURSES_MENU.find((c) => c.id === courseId);
        if (levelInput && selectedCourse && courseId !== 'todos') {
          levelInput.value = selectedCourse.label;
        }

        const targetSection =
          courseId === 'infantil'
            ? document.getElementById('juegos')
            : document.getElementById('juegos') || document.getElementById('servicios');
        targetSection?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isCurrentlyOpen = panel.classList.contains('is-open');
    setOpen(!isCurrentlyOpen);
  });

  panel.querySelectorAll('[data-close-dropdown]').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  // Cerrar al hacer clic fuera o pulsar Escape
  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target)) {
      setOpen(false);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
    }
  });
}

/**
 * 2. Sección Sobre Mí: Tarjetas de credenciales + carga inteligente de foto
 */
export function renderAboutSection() {
  const grid = document.getElementById('credentials-grid');
  if (grid) {
    grid.innerHTML = CREDENTIALS.map((item) => {
      const colors = ACCENT_MAP[item.accent] || ACCENT_MAP.cyan;
      return `
        <article class="glass-card p-5 hover:-translate-y-1">
          <div class="flex items-start gap-3.5">
            <div class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${colors.iconBg}">
              ${ICONS[item.icon] || ICONS.sparkles}
            </div>
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">${item.subtitle}</span>
              <h3 class="text-base font-bold text-slate-900 mt-0.5">${item.title}</h3>
              <p class="font-body text-sm text-slate-600 mt-1.5 leading-relaxed">${item.description}</p>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Comprueba si se ha añadido assets/images/profe-foto.jpg; si no, mantiene la tarjeta ilustrada
  const portraitImg = document.getElementById('profe-portrait-img');
  const portraitPlaceholder = document.getElementById('profe-portrait-fallback');
  if (portraitImg && portraitPlaceholder) {
    const probe = new Image();
    probe.onload = () => {
      portraitImg.src = SITE_CONFIG.portraitPath;
      portraitImg.classList.remove('hidden');
      portraitPlaceholder.classList.add('hidden');
    };
    probe.src = SITE_CONFIG.portraitPath;
  }
}

/**
 * 2B. Sección Juegos Interactivos ya creados (con filtro por curso y acceso directo)
 */
export function initGamesSection() {
  const grid = document.getElementById('games-grid');
  const filtersContainer = document.getElementById('games-course-filters');
  const emptyState = document.getElementById('games-empty');
  if (!grid) return;

  let activeCourse = 'todos';

  const gameCourseOptions = COURSES_MENU.filter((c) =>
    ['todos', 'infantil', 'primaria', 'eso', 'docentes', 'familias'].includes(c.id)
  );

  function renderFilterPills() {
    if (!filtersContainer) return;
    filtersContainer.innerHTML = gameCourseOptions
      .map(
        (course) => `
        <button
          type="button"
          data-game-course="${course.id}"
          class="filter-pill px-4 py-2 rounded-full text-sm font-semibold border border-slate-200/90 bg-white/85 text-slate-700 hover:border-cyan-400 cursor-pointer ${
            course.id === activeCourse ? 'active' : ''
          }"
        >
          ${course.shortLabel}
        </button>
      `
      )
      .join('');

    filtersContainer.querySelectorAll('[data-game-course]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCourse = btn.getAttribute('data-game-course') || 'todos';
        renderFilterPills();
        renderCards();
      });
    });
  }

  function renderCards() {
    const filtered =
      activeCourse === 'todos'
        ? GAMES
        : GAMES.filter((game) => game.courses.includes(activeCourse));

    if (emptyState) {
      emptyState.classList.toggle('hidden', filtered.length > 0);
    }

    grid.innerHTML = filtered
      .map((game, idx) => {
        const colors = ACCENT_MAP[game.accent] || ACCENT_MAP.cyan;
        return `
          <article
            class="glass-card-strong tilt-card resource-card p-6 sm:p-7 flex flex-col justify-between group"
            style="animation-delay: ${idx * 50}ms"
            data-tilt-card
          >
            <div>
              <div class="flex items-center justify-between gap-3 mb-4">
                <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ${colors.iconBg} transition-transform duration-300 group-hover:scale-110">
                  <span aria-hidden="true">${game.emoji}</span>
                </div>
                <span class="text-xs font-bold px-3 py-1 rounded-full border ${colors.badge}">
                  ${game.badge}
                </span>
              </div>

              <h3 class="text-xl font-extrabold text-slate-900 tracking-tight leading-snug mb-2">
                ${game.title}
              </h3>

              <p class="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full ${colors.dot} inline-block"></span>
                ${game.courseLabel}
              </p>

              <p class="font-body text-sm text-slate-600 leading-relaxed mb-5">
                ${game.description}
              </p>

              <ul class="space-y-2 mb-6">
                ${game.highlights
                  .map(
                    (hl) => `
                  <li class="flex items-center gap-2 text-sm text-slate-700 font-body">
                    <span class="${colors.check}">${ICONS.check}</span>
                    <span>${hl}</span>
                  </li>`
                  )
                  .join('')}
              </ul>
            </div>

            <div class="flex items-center gap-2.5 pt-4 border-t border-slate-200/70">
              <a
                href="${game.playUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-primary flex-1 py-3 px-4 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2"
              >
                <span>🎮 Jugar ahora</span>
                ${ICONS.arrowRight}
              </a>
              <a
                href="${game.repoUrl}"
                target="_blank"
                rel="noopener noreferrer"
                title="Ver código en GitHub"
                aria-label="Ver repositorio en GitHub de ${game.title}"
                class="btn-secondary py-3 px-3.5 rounded-xl font-semibold text-xs inline-flex items-center justify-center"
              >
                GitHub
              </a>
            </div>
          </article>
        `;
      })
      .join('');

    // Tilt 3D suave en tarjetas de juegos
    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (supportsHover && !reducedMotion) {
      grid.querySelectorAll('[data-tilt-card]').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const rx = ((y / rect.height) - 0.5) * -8;
          const ry = ((x / rect.width) - 0.5) * 8;
          card.style.setProperty('--mouse-x', `${x}px`);
          card.style.setProperty('--mouse-y', `${y}px`);
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        });
        card.addEventListener('pointerleave', () => {
          card.style.transform = '';
        });
      });
    }
  }

  applyGameCourseFilterHandler = (courseId) => {
    activeCourse = gameCourseOptions.some((c) => c.id === courseId) ? courseId : 'todos';
    renderFilterPills();
    renderCards();
  };

  renderFilterPills();
  renderCards();
}

/**
 * 3. Grid de Servicios / Cursos con filtro por etapa y efecto hover 3D suave
 */
export function renderServicesSection() {
  const grid = document.getElementById('services-grid');
  const filtersContainer = document.getElementById('course-filters');
  const serviceSelect = document.getElementById('contact-service');
  if (!grid) return;

  let activeCourse = 'todos';

  // Rellena las opciones del selector del formulario
  if (serviceSelect) {
    serviceSelect.innerHTML = `
      <option value="">Selecciona una modalidad o consulta...</option>
      ${SERVICES.map((s) => `<option value="${s.title}">${s.title}</option>`).join('')}
      <option value="Solicitud de recurso gratuito">Solicitud de recurso gratuito</option>
      <option value="Otra consulta educativa">Otra consulta educativa</option>
    `;
  }

  function renderCoursePills() {
    if (!filtersContainer) return;
    filtersContainer.innerHTML = COURSES_MENU.map(
      (course) => `
      <button
        type="button"
        data-course-pill="${course.id}"
        class="filter-pill px-4 py-2 rounded-full text-sm font-semibold border border-slate-200/90 bg-white/85 text-slate-700 hover:border-cyan-400 cursor-pointer ${
          course.id === activeCourse ? 'active' : ''
        }"
      >
        ${course.shortLabel}
      </button>
    `
    ).join('');

    filtersContainer.querySelectorAll('[data-course-pill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCourse = btn.getAttribute('data-course-pill') || 'todos';
        renderCoursePills();
        renderCards();
      });
    });
  }

  function attachTiltAndActions() {
    // Conecta los botones "Solicitar información" con el formulario de contacto
    grid.querySelectorAll('[data-select-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-select-service');
        if (serviceSelect && selected) {
          serviceSelect.value = selected;
        }
        const contactEl = document.getElementById('contacto');
        contactEl?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          document.getElementById('contact-name')?.focus();
        }, 650);
      });
    });

    // Efecto 3D Tilt suave en cada tarjeta (solo punteros finos / desktop)
    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (supportsHover && !reducedMotion) {
      grid.querySelectorAll('[data-tilt-card]').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const rx = ((y / rect.height) - 0.5) * -9;
          const ry = ((x / rect.width) - 0.5) * 9;
          card.style.setProperty('--mouse-x', `${x}px`);
          card.style.setProperty('--mouse-y', `${y}px`);
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        });

        card.addEventListener('pointerleave', () => {
          card.style.transform = '';
        });
      });
    }
  }

  function renderCards() {
    const filtered =
      activeCourse === 'todos'
        ? SERVICES
        : SERVICES.filter((srv) => srv.courses.includes(activeCourse));

    grid.innerHTML = filtered
      .map((srv, idx) => {
        const colors = ACCENT_MAP[srv.accent] || ACCENT_MAP.cyan;
        return `
          <article
            class="glass-card tilt-card resource-card p-6 sm:p-7 flex flex-col justify-between group"
            style="animation-delay: ${idx * 45}ms"
            data-tilt-card
          >
            <div>
              <div class="flex items-center justify-between gap-3 mb-5">
                <div class="w-12 h-12 rounded-2xl flex items-center justify-center ${colors.iconBg} transition-transform duration-300 group-hover:scale-110">
                  ${ICONS[srv.icon] || ICONS.book}
                </div>
                <span class="text-xs font-semibold px-3 py-1 rounded-full border ${colors.badge}">
                  ${srv.tag}
                </span>
              </div>

              <h3 class="text-xl font-extrabold text-slate-900 tracking-tight mb-2">
                ${srv.title}
              </h3>

              <p class="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full bg-cyan-500 inline-block"></span>
                Para: ${srv.audience}
              </p>

              <p class="font-body text-sm text-slate-600 leading-relaxed mb-5">
                ${srv.description}
              </p>

              <ul class="space-y-2 mb-6">
                ${srv.highlights
                  .map(
                    (hl) => `
                  <li class="flex items-center gap-2 text-sm text-slate-700 font-body">
                    <span class="${colors.check}">${ICONS.check}</span>
                    <span>${hl}</span>
                  </li>`
                  )
                  .join('')}
              </ul>
            </div>

            <button
              type="button"
              data-select-service="${srv.title}"
              class="w-full py-3 px-4 rounded-xl bg-slate-900/5 hover:bg-slate-900 hover:text-white text-slate-800 font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-250 cursor-pointer"
            >
              <span>Solicitar información</span>
              ${ICONS.arrowRight}
            </button>
          </article>
        `;
      })
      .join('');

    attachTiltAndActions();
  }

  // Exponemos el filtro para que el menú desplegable de la derecha pueda activarlo
  applyCourseFilterHandler = (courseId) => {
    activeCourse = courseId;
    renderCoursePills();
    renderCards();
  };

  renderCoursePills();
  renderCards();
}

/**
 * 4. Galería filtrable de Recursos Gratuitos (alimentada desde js/data.js)
 */
export function initResourcesSection() {
  const filtersContainer = document.getElementById('resource-filters');
  const grid = document.getElementById('resources-grid');
  const searchInput = document.getElementById('resource-search');
  const emptyState = document.getElementById('resources-empty');
  const modal = document.getElementById('resource-modal');
  const modalBody = document.getElementById('resource-modal-body');
  const modalClose = document.getElementById('resource-modal-close');

  if (!filtersContainer || !grid) return;

  let activeCategory = 'todos';
  let searchQuery = '';

  function renderFilters() {
    filtersContainer.innerHTML = RESOURCE_CATEGORIES.map(
      (cat) => `
      <button
        type="button"
        data-category="${cat.id}"
        class="filter-pill px-4 py-2 rounded-full text-sm font-semibold border border-slate-200/90 bg-white/80 text-slate-700 hover:border-cyan-400 cursor-pointer ${
          cat.id === activeCategory ? 'active' : ''
        }"
      >
        ${cat.label}
      </button>
    `
    ).join('');

    filtersContainer.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-category') || 'todos';
        renderFilters();
        renderCards();
      });
    });
  }

  function openResourceModal(resource) {
    if (!modal || !modalBody) return;
    const colors = ACCENT_MAP[resource.accent] || ACCENT_MAP.cyan;

    modalBody.innerHTML = `
      <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${colors.badge} mb-3">
        ${resource.typeLabel} · ${resource.duration}
      </span>
      <h3 class="text-2xl font-extrabold text-slate-900 mb-2">${resource.title}</h3>
      <p class="text-sm font-semibold text-slate-500 mb-4">Ideal para: ${resource.level}</p>
      <p class="font-body text-slate-700 leading-relaxed mb-4">${resource.description}</p>
      <div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 mb-6">
        <p class="text-xs font-bold uppercase tracking-wider text-cyan-700 mb-1">Qué encontrarás dentro</p>
        <p class="font-body text-sm text-slate-600">${resource.previewNote}</p>
      </div>
      <div class="flex flex-wrap gap-2 mb-6">
        ${resource.tags
          .map((t) => `<span class="text-xs px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-semibold">#${t}</span>`)
          .join('')}
      </div>
      <div class="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          id="modal-request-resource"
          class="btn-primary flex-1 py-3 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Recibir este recurso gratis</span>
          ${ICONS.arrowRight}
        </button>
        <button
          type="button"
          id="modal-cancel-btn"
          class="btn-secondary py-3 px-5 rounded-xl font-semibold text-sm cursor-pointer"
        >
          Seguir explorando
        </button>
      </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    const closeModal = () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    };

    document.getElementById('modal-cancel-btn')?.addEventListener('click', closeModal);
    document.getElementById('modal-request-resource')?.addEventListener('click', () => {
      closeModal();
      if (resource.url && !resource.url.startsWith('#')) {
        window.open(resource.url, '_blank', 'noopener,noreferrer');
        return;
      }
      const serviceSelect = document.getElementById('contact-service');
      const messageField = document.getElementById('contact-message');
      if (serviceSelect) serviceSelect.value = 'Solicitud de recurso gratuito';
      if (messageField) {
        messageField.value = `¡Hola ProfePerdIA! Me encantaría recibir el recurso gratuito: "${resource.title}".`;
      }
      document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function renderCards() {
    const normalized = searchQuery.trim().toLowerCase();
    const filtered = RESOURCES.filter((item) => {
      const matchesCat = activeCategory === 'todos' || item.category === activeCategory;
      const matchesQuery =
        !normalized ||
        item.title.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized) ||
        item.tags.some((t) => t.toLowerCase().includes(normalized));
      return matchesCat && matchesQuery;
    });

    if (emptyState) {
      emptyState.classList.toggle('hidden', filtered.length > 0);
    }

    grid.innerHTML = filtered
      .map((res, idx) => {
        const colors = ACCENT_MAP[res.accent] || ACCENT_MAP.cyan;
        return `
          <article
            class="glass-card resource-card p-6 flex flex-col justify-between hover:-translate-y-1.5"
            style="animation-delay: ${idx * 45}ms"
          >
            <div>
              <div class="flex items-center justify-between gap-2 mb-4">
                <span class="text-xs font-bold px-3 py-1 rounded-full border ${colors.badge}">
                  ${res.typeLabel}
                </span>
                <span class="text-xs font-medium text-slate-400">${res.duration}</span>
              </div>

              <h3 class="text-lg font-extrabold text-slate-900 leading-snug mb-2">
                ${res.title}
              </h3>

              <p class="text-xs font-semibold text-slate-500 mb-3">${res.level}</p>

              <p class="font-body text-sm text-slate-600 leading-relaxed mb-4">
                ${res.description}
              </p>

              <div class="flex flex-wrap gap-1.5 mb-5">
                ${res.tags
                  .map(
                    (tag) =>
                      `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-100/90 text-slate-600">#${tag}</span>`
                  )
                  .join('')}
              </div>
            </div>

            <button
              type="button"
              data-open-resource="${res.id}"
              class="inline-flex items-center justify-between w-full pt-4 border-t border-slate-200/70 text-sm font-bold text-slate-800 hover:text-cyan-700 transition-colors cursor-pointer"
            >
              <span>${res.actionLabel}</span>
              <span class="w-8 h-8 rounded-full bg-cyan-50 text-cyan-700 flex items-center justify-center">
                ${ICONS.arrowRight}
              </span>
            </button>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-open-resource]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const resId = btn.getAttribute('data-open-resource');
        const found = RESOURCES.find((r) => r.id === resId);
        if (found) openResourceModal(found);
      });
    });
  }

  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCards();
  });

  // Cerrar modal con botón, fondo o tecla Escape
  const closeModal = () => {
    modal?.classList.add('hidden');
    modal?.classList.remove('flex');
    document.body.style.overflow = '';
  };
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  renderFilters();
  renderCards();
}

/**
 * 5. Carrusel interactivo de Testimonios (táctil, teclado, autoplay con pausa al hover)
 */
export function initTestimonialsCarousel() {
  const track = document.getElementById('testimonials-track');
  const dotsWrap = document.getElementById('testimonials-dots');
  const prevBtn = document.getElementById('testimonials-prev');
  const nextBtn = document.getElementById('testimonials-next');
  const container = document.getElementById('testimonials-carousel');

  if (!track || !dotsWrap) return;

  let currentIndex = 0;
  let autoplayTimer = null;

  track.innerHTML = TESTIMONIOS.map((item) => {
    const colors = ACCENT_MAP[item.accent] || ACCENT_MAP.cyan;
    const stars = Array.from({ length: item.rating }, () => ICONS.star).join('');
    return `
      <div class="w-full shrink-0 px-2 sm:px-4">
        <article class="glass-card-strong p-7 sm:p-10 max-w-3xl mx-auto">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div class="flex items-center gap-1" aria-label="Valoración ${item.rating} de 5 estrellas">
              ${stars}
            </div>
            <span class="text-xs font-bold px-3 py-1 rounded-full border ${colors.badge}">
              ${item.course}
            </span>
          </div>

          <blockquote class="font-body text-lg sm:text-xl text-slate-800 leading-relaxed mb-7">
            “${item.quote}”
          </blockquote>

          <div class="flex items-center gap-3.5">
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-br ${colors.avatar} text-white font-extrabold flex items-center justify-center shadow-md">
              ${item.initials}
            </div>
            <div>
              <p class="font-extrabold text-slate-900">${item.author}</p>
              <p class="text-sm text-slate-500">${item.role}</p>
            </div>
          </div>
        </article>
      </div>
    `;
  }).join('');

  dotsWrap.innerHTML = TESTIMONIOS.map(
    (_, i) => `
    <button
      type="button"
      class="carousel-dot cursor-pointer ${i === 0 ? 'active' : ''}"
      aria-label="Ver testimonio ${i + 1}"
      data-slide-to="${i}"
    ></button>
  `
  ).join('');

  function goTo(index) {
    currentIndex = (index + TESTIMONIOS.length) % TESTIMONIOS.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dotsWrap.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  prevBtn?.addEventListener('click', () => goTo(currentIndex - 1));
  nextBtn?.addEventListener('click', () => goTo(currentIndex + 1));
  dotsWrap.querySelectorAll('[data-slide-to]').forEach((dot) => {
    dot.addEventListener('click', () => goTo(Number(dot.getAttribute('data-slide-to'))));
  });

  // Swipe táctil en móvil
  let touchStartX = 0;
  track.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.touches[0].clientX;
    },
    { passive: true }
  );
  track.addEventListener(
    'touchend',
    (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 45) {
        goTo(diff > 0 ? currentIndex + 1 : currentIndex - 1);
      }
    },
    { passive: true }
  );

  // Autoplay pausado al pasar el ratón
  const startAutoplay = () => {
    stopAutoplay();
    autoplayTimer = window.setInterval(() => goTo(currentIndex + 1), 6500);
  };
  const stopAutoplay = () => {
    if (autoplayTimer) window.clearInterval(autoplayTimer);
  };

  container?.addEventListener('mouseenter', stopAutoplay);
  container?.addEventListener('mouseleave', startAutoplay);
  startAutoplay();
}

/**
 * 6. Contacto, enlace WhatsApp, redes sociales y formulario preparado para Formspree/EmailJS
 */
export function initContactSection() {
  const whatsappBtn = document.getElementById('whatsapp-cta');
  const emailLink = document.getElementById('contact-email-link');
  const socialsContainer = document.getElementById('social-links');
  const form = document.getElementById('contact-form');
  const statusBox = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');

  // WhatsApp directo con mensaje pre-rellenado
  if (whatsappBtn) {
    const msg = encodeURIComponent(SITE_CONFIG.contact.whatsappDefaultMessage);
    whatsappBtn.href = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${msg}`;
  }

  if (emailLink) {
    emailLink.href = `mailto:${SITE_CONFIG.contact.email}`;
    emailLink.textContent = SITE_CONFIG.contact.email;
  }

  if (socialsContainer) {
    socialsContainer.innerHTML = SITE_CONFIG.socials
      .map(
        (soc) => `
      <a
        href="${soc.url}"
        target="_blank"
        rel="noopener noreferrer"
        class="px-4 py-2.5 rounded-xl bg-white/85 border border-slate-200/90 text-sm font-semibold text-slate-700 transition-all ${soc.color} hover:-translate-y-0.5 hover:shadow-sm"
      >
        ${soc.name} <span class="text-xs opacity-70 ml-1">${soc.handle}</span>
      </a>
    `
      )
      .join('');
  }

  if (!form || !statusBox || !submitBtn) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get('nombre') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('mensaje') || '').trim();

    if (!name || !email || !message) {
      statusBox.className =
        'mt-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium';
      statusBox.textContent = 'Por favor, completa tu nombre, correo electrónico y mensaje.';
      return;
    }

    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Enviando mensaje...</span>';

    const endpoint = SITE_CONFIG.formIntegration.formspreeEndpoint;

    try {
      if (endpoint) {
        // Envío real vía Formspree
        const response = await fetch(endpoint, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error('Error al enviar');
      } else {
        // Simulación elegante mientras no se configura el endpoint real
        await new Promise((r) => setTimeout(r, 650));
      }

      statusBox.className =
        'mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium';
      statusBox.innerHTML = endpoint
        ? `¡Gracias, <strong>${name}</strong>! Tu mensaje ha llegado correctamente. ProfePerdIA te responderá muy pronto.`
        : `¡Mensaje preparado, <strong>${name}</strong>! <em>(Modo demostración: añade tu URL de Formspree o EmailJS en <code>js/data.js</code> para recibir envíos en tu correo.)</em>`;
      form.reset();
    } catch {
      statusBox.className =
        'mt-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium';
      statusBox.textContent =
        'No se pudo enviar en este momento. Puedes escribir directamente por WhatsApp o correo.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
}

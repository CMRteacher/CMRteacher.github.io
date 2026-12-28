/**
 * ============================================================================
 * UI.JS — Renderizado modular de ProfePerdIA (by Cris Méndez)
 *         Menú desplegable derecho, galería de Juegos y Recursos (6 filtros),
 *         Proyecto Tardígrados + Vídeos, Sobre Cris Méndez, Testimonios y Contacto
 * ============================================================================
 */

import {
  SITE_CONFIG,
  STAGE_FILTERS,
  GAMES_AND_RESOURCES,
  TARDIGRADOS_PILLARS,
  TARDIGRADOS_PHOTOS,
  TARDIGRADOS_VIDEOS,
  TARDIGRADOS_PDFS,
  CREDENTIALS,
  TESTIMONIOS,
} from './data.js';
import { initPresentationStudio } from './presentations.js';
import { renderGameLogo3D, initGameLogos3D } from './gameLogos3d.js';

/**
 * Iconos SVG nítidos y ligeros
 */
const ICONS = {
  flask: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3v5.25L4.8 16.95A2.25 2.25 0 0 0 6.75 20.25h10.5a2.25 2.25 0 0 0 1.95-3.3L14.25 8.25V3m-5.5 0h6.5M8 14.25h8"/></svg>`,
  microscope: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18h12M9 18v-2a3 3 0 0 1 3-3h1m-1-8 2 2-5 5-2-2 5-5Zm2 2 1.5-1.5a1.5 1.5 0 0 1 2.12 2.12L15 10m-2 3a5 5 0 0 1 5 5"/></svg>`,
  users: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"/></svg>`,
  map: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/></svg>`,
  globe: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"/></svg>`,
  sparkles: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"/></svg>`,
  play: `<svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5.14v14l11-7-11-7Z"/></svg>`,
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
    videoGrad: 'from-cyan-900 via-slate-900 to-sky-900',
  },
  magenta: {
    iconBg: 'bg-pink-50 text-pink-600 ring-1 ring-pink-200/80',
    badge: 'bg-pink-50 text-pink-700 border-pink-200/80',
    dot: 'bg-pink-500',
    check: 'text-pink-600',
    avatar: 'from-pink-500 to-fuchsia-600',
    videoGrad: 'from-fuchsia-950 via-slate-900 to-pink-900',
  },
  mint: {
    iconBg: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/80',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    dot: 'bg-emerald-500',
    check: 'text-emerald-600',
    avatar: 'from-emerald-500 to-teal-600',
    videoGrad: 'from-emerald-950 via-slate-900 to-teal-900',
  },
  gold: {
    iconBg: 'bg-amber-50 text-amber-600 ring-1 ring-amber-200/80',
    badge: 'bg-amber-50 text-amber-700 border-amber-200/80',
    dot: 'bg-amber-500',
    check: 'text-amber-600',
    avatar: 'from-amber-400 to-orange-500',
    videoGrad: 'from-amber-900 via-slate-900 to-orange-950',
  },
};

// Callback compartido para sincronizar el desplegable derecho con los filtros de Juegos y Recursos
let applyStageFilterHandler = null;

/**
 * Sincroniza enlaces de Instagram desde SITE_CONFIG.instagramUrl
 */
function syncInstagramLinks() {
  document.querySelectorAll('[data-instagram-link]').forEach((el) => {
    el.setAttribute('href', SITE_CONFIG.instagramUrl);
  });
}

/**
 * 1. Navegación fija (sticky) + Router de vistas por menú + Menú desplegable derecho
 */
export function initNavigation() {
  syncInstagramLinks();

  const header = document.getElementById('site-header');
  const wrapper = document.getElementById('right-dropdown-wrapper');
  const toggleBtn = document.getElementById('right-dropdown-btn');
  const panel = document.getElementById('right-dropdown-panel');
  const coursesList = document.getElementById('dropdown-courses-list');
  const views = Array.from(document.querySelectorAll('[data-spa-view]'));

  const validViewIds = new Set(views.map((v) => v.id));

  const showView = (targetId, updateHash = true) => {
    const id = validViewIds.has(targetId) ? targetId : 'inicio';
    views.forEach((sec) => {
      sec.classList.toggle('hidden', sec.id !== id);
    });

    // Destacar enlace activo en la barra superior
    header?.querySelectorAll('nav a[href^="#"]').forEach((link) => {
      const isActive = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('text-cyan-700', isActive);
      link.classList.toggle('underline', isActive);
      link.classList.toggle('underline-offset-8', isActive);
      link.classList.toggle('decoration-2', isActive);
    });

    if (updateHash && window.location.hash !== `#${id}`) {
      history.pushState(null, '', `#${id}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Intercepta todos los enlaces internos (#inicio, #juegos-recursos, etc.)
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const rawHash = anchor.getAttribute('href') || '';
    const targetId = rawHash.replace(/^#/, '');
    if (validViewIds.has(targetId)) {
      e.preventDefault();
      showView(targetId, true);
    }
  });

  // Soporta botones Atrás/Adelante del navegador y enlaces directos con #hash
  window.addEventListener('hashchange', () => {
    const hashId = window.location.hash.replace(/^#/, '');
    showView(hashId || 'inicio', false);
  });

  // Vista inicial según el #hash de la URL (por defecto #inicio)
  const initialHash = window.location.hash.replace(/^#/, '');
  showView(initialHash || 'inicio', false);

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

  if (coursesList) {
    coursesList.innerHTML = STAGE_FILTERS.map((stage) => {
      const colors = ACCENT_MAP[stage.accent] || ACCENT_MAP.cyan;
      return `
        <button
          type="button"
          data-dropdown-stage="${stage.id}"
          class="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/80 transition-all flex items-start gap-3 group cursor-pointer"
        >
          <span class="w-2.5 h-2.5 rounded-full ${colors.dot} mt-1.5 shrink-0"></span>
          <span class="min-w-0">
            <span class="block text-sm font-bold text-slate-800 group-hover:text-cyan-700 transition-colors">
              ${stage.label}
            </span>
            <span class="block text-xs text-slate-500 font-body leading-snug">
              ${stage.description}
            </span>
          </span>
        </button>
      `;
    }).join('');

    coursesList.querySelectorAll('[data-dropdown-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const stageId = btn.getAttribute('data-dropdown-stage') || 'todos';
        setOpen(false);
        if (applyStageFilterHandler) {
          applyStageFilterHandler(stageId);
        }
        showView('juegos-recursos', true);
      });
    });
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!panel.classList.contains('is-open'));
  });

  panel.querySelectorAll('[data-close-dropdown]').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target)) {
      setOpen(false);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

/**
 * 2. Galería Protagonista de Juegos y Recursos (6 pestañas oficiales + buscador + modal)
 */
export function initGamesAndResourcesSection() {
  const filtersContainer = document.getElementById('stage-filters');
  const grid = document.getElementById('games-resources-grid');
  const searchInput = document.getElementById('catalog-search');
  const emptyState = document.getElementById('catalog-empty');
  const countBadge = document.getElementById('catalog-count');
  const modal = document.getElementById('resource-modal');
  const modalBody = document.getElementById('resource-modal-body');
  const modalClose = document.getElementById('resource-modal-close');

  if (!filtersContainer || !grid) return;

  const { openPresentation } = initPresentationStudio();
  let activeStage = 'todos';
  let searchQuery = '';

  function renderFilterTabs() {
    filtersContainer.innerHTML = STAGE_FILTERS.map(
      (stage) => `
      <button
        type="button"
        role="tab"
        aria-selected="${stage.id === activeStage}"
        data-stage-tab="${stage.id}"
        class="filter-pill px-4 py-2.5 rounded-full text-sm font-bold border border-slate-200/90 bg-white/90 text-slate-700 hover:border-cyan-400 cursor-pointer ${
          stage.id === activeStage ? 'active' : ''
        }"
      >
        ${stage.label}
      </button>
    `
    ).join('');

    filtersContainer.querySelectorAll('[data-stage-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeStage = btn.getAttribute('data-stage-tab') || 'todos';
        renderFilterTabs();
        renderCards();
      });
    });
  }

  function openResourceModal(item) {
    if (!modal || !modalBody) return;
    const colors = ACCENT_MAP[item.accent] || ACCENT_MAP.cyan;

    modalBody.innerHTML = `
      <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${colors.badge} mb-3">
        ${item.badge}
      </span>
      <h3 class="text-2xl font-extrabold text-slate-900 mb-2">${item.title}</h3>
      <p class="text-sm font-semibold text-slate-500 mb-4">${item.stageLabel}</p>
      <p class="font-body text-slate-700 leading-relaxed mb-4">${item.description}</p>
      <ul class="space-y-2 mb-5">
        ${item.highlights
          .map(
            (hl) => `
          <li class="flex items-center gap-2 text-sm text-slate-700 font-body">
            <span class="${colors.check}">${ICONS.check}</span>
            <span>${hl}</span>
          </li>`
          )
          .join('')}
      </ul>
      ${
        item.previewNote
          ? `<div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 mb-6">
               <p class="text-xs font-bold uppercase tracking-wider text-cyan-700 mb-1">Cómo compartirlo o usarlo</p>
               <p class="font-body text-sm text-slate-600">${item.previewNote}</p>
             </div>`
          : ''
      }
      <div class="flex flex-col sm:flex-row gap-3">
        <a
          href="mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent('Consulta sobre recurso: ' + item.title)}"
          class="btn-primary flex-1 py-3 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
        >
          <span>Escribir a Cris Méndez</span>
          ${ICONS.arrowRight}
        </a>
        <a
          href="${SITE_CONFIG.instagramUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-secondary py-3 px-5 rounded-xl font-semibold text-sm flex items-center justify-center"
        >
          Ver en Instagram
        </a>
      </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function attachTiltEffect() {
    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!supportsHover || reducedMotion) return;

    grid.querySelectorAll('[data-tilt-card]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -7;
        const ry = ((x / rect.width) - 0.5) * 7;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  function renderCards() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = GAMES_AND_RESOURCES.filter((item) => {
      const matchesStage = activeStage === 'todos' || item.stages.includes(activeStage);
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.stageLabel.toLowerCase().includes(query) ||
        item.tags.some((t) => t.toLowerCase().includes(query));
      return matchesStage && matchesQuery;
    });

    if (countBadge) {
      countBadge.textContent = `${filtered.length} ${filtered.length === 1 ? 'propuesta' : 'propuestas'}`;
    }

    if (emptyState) {
      emptyState.classList.toggle('hidden', filtered.length > 0);
    }

    grid.innerHTML = filtered
      .map((item, idx) => {
        const colors = ACCENT_MAP[item.accent] || ACCENT_MAP.cyan;
        const isGame = item.kind === 'juego';

        const footerActions = isGame
          ? `
            <div class="pt-4 border-t border-slate-200/70">
              <a
                href="${item.playUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-play-game w-full py-3.5 px-5 rounded-2xl font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2.5"
              >
                <span class="play-icon-spin text-lg leading-none" aria-hidden="true">🎮</span>
                <span>Jugar ahora</span>
                <span class="play-arrow-nudge inline-flex">${ICONS.arrowRight}</span>
              </a>
            </div>
          `
          : `
            <div class="pt-4 border-t border-slate-200/70">
              <button
                type="button"
                data-open-resource="${item.id}"
                class="btn-primary w-full py-3 px-4 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>✨ Abrir presentación guiada (6 diapos)</span>
                ${ICONS.arrowRight}
              </button>
            </div>
          `;

        const coverBanner = item.coverImage
          ? `
            <button
              type="button"
              data-open-resource="${item.id}"
              class="block w-full aspect-[16/9] rounded-2xl overflow-hidden mb-4 border border-slate-200/70 group/img relative cursor-pointer text-left"
              aria-label="Abrir presentación visual de ${item.title}"
            >
              <img
                src="${item.coverImage}"
                alt="${item.title}"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
              />
              <span class="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold">
                6 diapositivas · Tipo Canva ✨
              </span>
            </button>
          `
          : '';

        return `
          <article
            class="glass-card-strong tilt-card resource-card p-6 sm:p-7 flex flex-col justify-between group ${
              isGame ? 'ring-1 ring-cyan-200/60' : ''
            }"
            style="animation-delay: ${idx * 45}ms"
            data-tilt-card
          >
            <div>
              ${coverBanner}
              <div class="flex items-center justify-between gap-3 mb-4">
                ${
                  isGame
                    ? renderGameLogo3D(item.id, item.title)
                    : `<div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ${colors.iconBg} transition-transform duration-300 group-hover:scale-110">
                        <span aria-hidden="true">${item.emoji}</span>
                      </div>`
                }
                <span class="text-xs font-bold px-3 py-1 rounded-full border ${colors.badge}">
                  ${item.badge}
                </span>
              </div>

              <h3 class="text-xl sm:text-[1.35rem] font-extrabold tracking-tight leading-snug mb-2 ${
                isGame ? 'game-title-holo' : 'text-slate-900'
              }">
                ${item.title}
              </h3>

              <p class="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full ${colors.dot} inline-block"></span>
                ${item.stageLabel}
              </p>

              <p class="font-body text-sm text-slate-600 leading-relaxed mb-5">
                ${item.description}
              </p>

              <ul class="space-y-2 mb-5">
                ${item.highlights
                  .map(
                    (hl) => `
                  <li class="flex items-center gap-2 text-sm text-slate-700 font-body">
                    <span class="${colors.check}">${ICONS.check}</span>
                    <span>${hl}</span>
                  </li>`
                  )
                  .join('')}
              </ul>

              <div class="flex flex-wrap gap-1.5 mb-5">
                ${item.tags
                  .map(
                    (tag) =>
                      `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-100/90 text-slate-600">#${tag}</span>`
                  )
                  .join('')}
              </div>
            </div>

            ${footerActions}
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-open-resource]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-open-resource');
        if (openPresentation(id)) return;
        const found = GAMES_AND_RESOURCES.find((r) => r.id === id);
        if (found) openResourceModal(found);
      });
    });

    attachTiltEffect();
    initGameLogos3D(grid);
  }

  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCards();
  });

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

  applyStageFilterHandler = (stageId) => {
    activeStage = STAGE_FILTERS.some((s) => s.id === stageId) ? stageId : 'todos';
    renderFilterTabs();
    renderCards();
  };

  renderFilterTabs();
  renderCards();
}

/**
 * 3. Nueva Sección Destacada: Proyecto Tardígrados y Ciencia en Familia
 */
export function renderTardigradosSection() {
  const pillarsGrid = document.getElementById('tardigrados-pillars');
  const photosGrid = document.getElementById('tardigrados-photos');
  const videosGrid = document.getElementById('tardigrados-videos');
  const pdfsGrid = document.getElementById('tardigrados-pdfs');
  const photoModal = document.getElementById('resource-modal');
  const photoModalBody = document.getElementById('resource-modal-body');

  if (pillarsGrid) {
    pillarsGrid.innerHTML = TARDIGRADOS_PILLARS.map((pillar) => {
      const colors = ACCENT_MAP[pillar.accent] || ACCENT_MAP.mint;
      return `
        <article class="glass-card-strong p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3.5 mb-4">
              <div class="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${colors.iconBg}">
                ${ICONS[pillar.icon] || ICONS.flask}
              </div>
              <span class="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                ${pillar.eyebrow}
              </span>
            </div>

            <h3 class="text-2xl font-extrabold text-slate-900 tracking-tight mb-3">
              ${pillar.title}
            </h3>

            <p class="font-body text-base text-slate-600 leading-relaxed mb-5">
              ${pillar.description}
            </p>
          </div>

          <ul class="space-y-2.5 pt-4 border-t border-slate-200/70">
            ${pillar.bullets
              .map(
                (b) => `
              <li class="flex items-center gap-2.5 text-sm font-semibold text-slate-700 font-body">
                <span class="${colors.check}">${ICONS.check}</span>
                <span>${b}</span>
              </li>`
              )
              .join('')}
          </ul>
        </article>
      `;
    }).join('');
  }

  if (photosGrid) {
    photosGrid.innerHTML = TARDIGRADOS_PHOTOS.map(
      (ph) => `
      <figure class="glass-card overflow-hidden group flex flex-col justify-between hover:-translate-y-1">
        <button
          type="button"
          data-open-photo="${ph.id}"
          class="block w-full aspect-[4/3] overflow-hidden bg-slate-100 relative cursor-pointer text-left"
          aria-label="Ampliar foto: ${ph.title}"
        >
          <img
            src="${ph.src}"
            alt="${ph.title}"
            loading="lazy"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-slate-900/75 backdrop-blur-md text-white text-[11px] font-bold">
            ${ph.tag}
          </span>
        </button>
        <figcaption class="p-4">
          <h4 class="text-sm font-extrabold text-slate-900 leading-snug mb-1">${ph.title}</h4>
          <p class="font-body text-xs text-slate-600 leading-relaxed">${ph.caption}</p>
        </figcaption>
      </figure>
    `
    ).join('');

    photosGrid.querySelectorAll('[data-open-photo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-open-photo');
        const found = TARDIGRADOS_PHOTOS.find((p) => p.id === id);
        if (!found || !photoModal || !photoModalBody) return;
        photoModalBody.innerHTML = `
          <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-3">
            🔬 ${found.tag}
          </span>
          <div class="rounded-2xl overflow-hidden bg-slate-100 mb-4 border border-slate-200/80">
            <img src="${found.src}" alt="${found.title}" class="w-full max-h-[60vh] object-contain mx-auto" />
          </div>
          <h3 class="text-lg font-extrabold text-slate-900 mb-1">${found.title}</h3>
          <p class="font-body text-sm text-slate-600">${found.caption}</p>
        `;
        photoModal.classList.remove('hidden');
        photoModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
      });
    });
  }

  if (videosGrid) {
    videosGrid.innerHTML = TARDIGRADOS_VIDEOS.map((vid) => {
      const colors = ACCENT_MAP[vid.accent] || ACCENT_MAP.mint;
      let mediaMarkup = '';

      if (vid.src && vid.type === 'mp4') {
        mediaMarkup = `
          <video
            controls
            muted
            preload="metadata"
            playsinline
            onvolumechange="this.muted=true;this.volume=0;"
            class="w-full aspect-video rounded-2xl bg-slate-950 object-cover"
          >
            <source src="${vid.src}" type="video/mp4" />
            Tu navegador no admite la reproducción de vídeo HTML5.
          </video>
        `;
      } else if (vid.src && (vid.type === 'youtube' || vid.type === 'drive')) {
        mediaMarkup = `
          <iframe
            src="${vid.src}"
            title="${vid.title}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            class="w-full aspect-video rounded-2xl border-0 bg-slate-950"
          ></iframe>
        `;
      } else if (vid.illustration) {
        mediaMarkup = `
          <div class="w-full aspect-video rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70">
            <img
              src="${vid.illustration}"
              alt="${vid.title}"
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        `;
      } else {
        mediaMarkup = `
          <div class="w-full aspect-video rounded-2xl bg-gradient-to-br ${colors.videoGrad} p-5 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div class="relative z-10 w-14 h-14 rounded-full bg-white/15 border border-white/30 text-white flex items-center justify-center mb-3">
              ${ICONS.play}
            </div>
          </div>
        `;
      }

      return `
        <article class="glass-card p-5 flex flex-col justify-between hover:-translate-y-1">
          <div>
            <div class="mb-4">${mediaMarkup}</div>
            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${colors.badge} mb-2.5">
              ${vid.step}
            </span>
            <h4 class="text-lg font-extrabold text-slate-900 leading-snug mb-2">
              ${vid.title}
            </h4>
            <p class="font-body text-sm text-slate-600 leading-relaxed">
              ${vid.description}
            </p>
          </div>
        </article>
      `;
    }).join('');
  }

  if (pdfsGrid) {
    pdfsGrid.innerHTML = TARDIGRADOS_PDFS.map((pdf) => {
      const colors = ACCENT_MAP[pdf.accent] || ACCENT_MAP.mint;
      return `
        <article class="glass-card p-5 sm:p-6 flex flex-col justify-between hover:-translate-y-1">
          <div>
            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${colors.badge} mb-3">
              ${pdf.badge}
            </span>
            <h4 class="text-base sm:text-lg font-extrabold text-slate-900 leading-snug mb-2">
              ${pdf.title}
            </h4>
            <p class="font-body text-sm text-slate-600 leading-relaxed mb-5">
              ${pdf.description}
            </p>
          </div>
          <div class="flex items-center gap-2.5 pt-3.5 border-t border-slate-200/70">
            <a
              href="${pdf.file}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary flex-1 py-2.5 px-4 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5"
            >
              <span>👁️ Ver PDF</span>
            </a>
            <a
              href="${pdf.file}"
              download
              class="btn-secondary py-2.5 px-3.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1"
            >
              <span>⬇️ Descargar</span>
            </a>
          </div>
        </article>
      `;
    }).join('');
  }
}

/**
 * 4. Sección Sobre Mí (Cris Méndez): Tarjetas de trayectoria + carga inteligente de foto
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
 * 5. Carrusel interactivo de Experiencias / Testimonios (Infantil, Primaria, Familias, Docentes)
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
      aria-label="Ver experiencia ${i + 1}"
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

  // ---- Formulario de opiniones de familias con moderación previa obligatoria ----
  const toggleBtn = document.getElementById('toggle-opinion-form-btn');
  const form = document.getElementById('opinion-form-panel');
  const starsWrap = document.getElementById('opinion-stars');
  const ratingLabel = document.getElementById('opinion-rating-label');
  const textArea = document.getElementById('opinion-text');
  const charCount = document.getElementById('opinion-char-count');
  const submitBtn = document.getElementById('opinion-submit-btn');
  const statusBox = document.getElementById('opinion-status');

  if (!form || !toggleBtn) return;

  let selectedRating = 5;

  toggleBtn.addEventListener('click', () => {
    const willOpen = form.classList.contains('hidden');
    form.classList.toggle('hidden', !willOpen);
    toggleBtn.setAttribute('aria-expanded', String(willOpen));
    toggleBtn.textContent = willOpen ? 'Ocultar formulario' : '✍️ Escribir mi opinión';
    if (willOpen) {
      document.getElementById('opinion-author')?.focus();
    }
  });

  // Selector interactivo de estrellas (1 a 5)
  const paintStars = (val) => {
    selectedRating = val;
    starsWrap?.querySelectorAll('[data-star]').forEach((btn) => {
      const n = Number(btn.getAttribute('data-star'));
      btn.classList.toggle('text-amber-400', n <= val);
      btn.classList.toggle('text-slate-300', n > val);
    });
    if (ratingLabel) ratingLabel.textContent = `${val} / 5`;
  };

  starsWrap?.querySelectorAll('[data-star]').forEach((btn) => {
    btn.addEventListener('click', () => paintStars(Number(btn.getAttribute('data-star'))));
  });

  textArea?.addEventListener('input', () => {
    if (charCount) charCount.textContent = `${textArea.value.length} / 400`;
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!statusBox || !submitBtn) return;

    const fd = new FormData(form);
    // Honeypot anti-bots
    if (String(fd.get('_honey') || '').trim() !== '') return;

    const author = String(fd.get('nombre') || '').trim();
    const role = String(fd.get('perfil') || '').trim();
    const topic = String(fd.get('tema') || 'Experiencia con ProfePerdIA').trim();
    const opinion = String(fd.get('opinion') || '').trim();

    if (!author || opinion.length < 10) {
      statusBox.className = 'p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold';
      statusBox.textContent = 'Por favor, escribe tu nombre o familia y una opinión de al menos 10 caracteres.';
      return;
    }

    const initials = author
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');

    const snippetForDataJs = `{
  id: 't-${Date.now().toString().slice(-4)}',
  author: ${JSON.stringify(author)},
  initials: ${JSON.stringify(initials || 'FM')},
  role: ${JSON.stringify(role)},
  course: ${JSON.stringify(topic)},
  rating: ${selectedRating},
  quote: ${JSON.stringify(opinion)},
  accent: 'cyan',
},`;

    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando para revisión...';

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${SITE_CONFIG.contact.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `🛡️ Nueva opinión pendiente de validar — ${author} (${selectedRating}/5 ⭐)`,
          _captcha: 'false',
          Nombre_o_Familia: author,
          Perfil_Etapa: role,
          Tema: topic,
          Valoracion: `${selectedRating} de 5 estrellas`,
          Opinion: opinion,
          Si_la_apruebas_pega_esto_en_js_data_js: snippetForDataJs,
        }),
      });

      if (!response.ok) throw new Error('Error de red');

      statusBox.className = 'p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold';
      statusBox.innerHTML =
        '¡Muchas gracias! 💛 Tu opinión ha sido enviada a <strong>Cris Méndez</strong>. Una vez revisada y validada, aparecerá publicada en esta sección.';
      form.reset();
      paintStars(5);
      if (charCount) charCount.textContent = '0 / 400';
    } catch {
      const mailtoBody = encodeURIComponent(
        `Nueva opinión para validar en ProfePerdIA:\n\nNombre/Familia: ${author}\nPerfil: ${role}\nTema: ${topic}\nValoración: ${selectedRating}/5 estrellas\nOpinión:\n"${opinion}"`
      );
      statusBox.className = 'p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-sm font-medium';
      statusBox.innerHTML = `No se pudo enviar automáticamente desde esta red. <a href="mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
        'Opinión para validar — ProfePerdIA'
      )}&body=${mailtoBody}" class="underline font-bold text-cyan-800">Pulsa aquí para enviarla por correo directamente a Cris</a>.`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}

/**
 * 6. Contacto Directo + Botón "Copiar correo" en un clic (Contacto y Footer)
 */
export function initContactSection() {
  const socialsContainer = document.getElementById('social-links');

  if (socialsContainer) {
    socialsContainer.innerHTML = SITE_CONFIG.socials
      .map(
        (soc) => `
      <a
        href="${soc.url}"
        target="_blank"
        rel="noopener noreferrer"
        class="px-4 py-2.5 rounded-xl bg-white/90 border border-slate-200/90 text-sm font-semibold text-slate-700 transition-all ${soc.color} hover:-translate-y-0.5 hover:shadow-sm"
      >
        ${soc.name} <span class="text-xs opacity-75 ml-1">${soc.handle}</span>
      </a>
    `
      )
      .join('');
  }

  // Botones "Copiar correo" (tanto en la sección de Contacto como en el Footer)
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = SITE_CONFIG.contact.email;
      const originalHTML = btn.innerHTML;

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          temp.remove();
        }
        btn.innerHTML = '<span>¡Correo copiado! ✓</span>';
        setTimeout(() => {
          btn.innerHTML = originalHTML;
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

/**
 * 7. Contador GLOBAL real de visitas y partidas (Firebase Realtime Database)
 *    Cuenta visitas reales desde cualquier dispositivo del mundo (web + clics en juegos).
 */
export async function initVisitCounter() {
  const valueEl = document.getElementById('visit-counter-value');
  if (!valueEl) return;

  const FB_BASE = 'https://ajedrez-muelledeltinto-default-rtdb.europe-west1.firebasedatabase.app/profeperdia_stats';
  const totalUrl = `${FB_BASE}/total_visitas.json`;
  const sessionKey = 'profeperdia_global_counted_v2';
  const alreadyCounted = sessionStorage.getItem(sessionKey) === '1';

  async function incrementGlobal(delta = 1) {
    const res = await fetch(totalUrl, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ '.sv': { increment: delta } }),
    });
    if (!res.ok) throw new Error('Firebase PUT failed');
    const val = Number(await res.json());
    if (!Number.isFinite(val)) throw new Error('Invalid Firebase value');
    return val;
  }

  async function readGlobal() {
    const res = await fetch(totalUrl, { method: 'GET', cache: 'no-store' });
    if (!res.ok) throw new Error('Firebase GET failed');
    const val = Number(await res.json());
    return Number.isFinite(val) && val > 0 ? val : 0;
  }

  try {
    let count;
    if (!alreadyCounted) {
      count = await incrementGlobal(1);
      sessionStorage.setItem(sessionKey, '1');
    } else {
      count = await readGlobal();
      if (count === 0) count = await incrementGlobal(1);
    }
    valueEl.textContent = count.toLocaleString('es-ES');

    // También suma al contador global cada vez que alguien entra a jugar a cualquier juego
    document.addEventListener('click', (e) => {
      const playLink = e.target.closest('a.btn-play-game');
      if (!playLink) return;
      incrementGlobal(1)
        .then((updated) => {
          valueEl.textContent = updated.toLocaleString('es-ES');
        })
        .catch(() => {});
    });
  } catch {
    valueEl.textContent = '—';
  }
}

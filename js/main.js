/**
 * ============================================================================
 * MAIN.JS — Orquestador principal de la SPA de ProfePerdIA (by Cris Méndez)
 * ============================================================================
 */

import { SITE_CONFIG } from './data.js';
import { initLogo3DScene } from './scene3d.js';
import { initProfeMascot3D } from './mascot3d.js';
import { initResourceGenerator } from './generator.js';
import {
  initNavigation,
  initGamesAndResourcesSection,
  renderTardigradosSection,
  renderAboutSection,
  initTestimonialsCarousel,
  initContactSection,
  initVisitCounter,
} from './ui.js';

/**
 * Animaciones fluidas de entrada y scroll con GSAP + ScrollTrigger
 */
function initScrollAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (prefersReduced || !gsap) return;

  if (ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.from('[data-hero-animate]', {
    y: 26,
    opacity: 0,
    duration: 0.85,
    stagger: 0.1,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  });

  if (ScrollTrigger) {
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.72,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Inicializar secciones interactivas y UI
  initNavigation();
  initGamesAndResourcesSection();
  renderTardigradosSection();
  renderAboutSection();
  initTestimonialsCarousel();
  initContactSection();
  initVisitCounter();
  initResourceGenerator();

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 2. Animaciones GSAP
  initScrollAnimations();

  // 3. Montar el escenario 3D interactivo con el logo oficial de ProfePerdIA
  const stageContainer = document.getElementById('logo-3d-stage');
  const heroSection = document.getElementById('inicio');

  const controls3D = await initLogo3DScene({
    container: stageContainer,
    heroSection,
    logoUrl: SITE_CONFIG.logoPath,
  });

  const spinBtn = document.getElementById('logo-3d-spin-btn');
  const resetBtn = document.getElementById('logo-3d-reset-btn');

  spinBtn?.addEventListener('click', () => controls3D?.triggerSpin());
  resetBtn?.addEventListener('click', () => controls3D?.reset());

  // 4. Montar la figura 3D interactiva flotante de ProfePerdIA (Curiosidades de Primaria)
  initProfeMascot3D();
});

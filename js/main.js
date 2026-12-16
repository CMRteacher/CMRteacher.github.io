/**
 * ============================================================================
 * MAIN.JS — Orquestador principal de la SPA de ProfePerdIA (@profeperdIA)
 * ============================================================================
 */

import { SITE_CONFIG } from './data.js';
import { initLogo3DScene } from './scene3d.js';
import {
  initNavigation,
  renderAboutSection,
  initGamesSection,
  renderServicesSection,
  initResourcesSection,
  initTestimonialsCarousel,
  initContactSection,
} from './ui.js';

/**
 * Configura animaciones fluidas de entrada y scroll con GSAP + ScrollTrigger
 * (con degradación elegante si el usuario prefiere movimiento reducido)
 */
function initScrollAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (prefersReduced || !gsap) return;

  if (ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Entrada del Hero
  gsap.from('[data-hero-animate]', {
    y: 26,
    opacity: 0,
    duration: 0.85,
    stagger: 0.1,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  });

  // Revelado suave de secciones al hacer scroll
  if (ScrollTrigger) {
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.75,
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

/**
 * Arranque de la aplicación
 */
document.addEventListener('DOMContentLoaded', async () => {
  // 1. Inicializar secciones interactivas y UI
  initNavigation();
  renderAboutSection();
  initGamesSection();
  renderServicesSection();
  initResourcesSection();
  initTestimonialsCarousel();
  initContactSection();

  // Año actual en el footer
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 2. Inicializar animaciones GSAP
  initScrollAnimations();

  // 3. Montar el escenario 3D interactivo con el logo oficial de ProfePerdIA
  const stageContainer = document.getElementById('logo-3d-stage');
  const heroSection = document.getElementById('inicio');

  const controls3D = await initLogo3DScene({
    container: stageContainer,
    heroSection,
    logoUrl: SITE_CONFIG.logoPath,
  });

  // Conectar micro-controles accesibles del objeto 3D ("Girar 360°" y "Centrar")
  const spinBtn = document.getElementById('logo-3d-spin-btn');
  const resetBtn = document.getElementById('logo-3d-reset-btn');

  spinBtn?.addEventListener('click', () => controls3D?.triggerSpin());
  resetBtn?.addEventListener('click', () => controls3D?.reset());
});

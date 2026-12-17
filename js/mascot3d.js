/**
 * ============================================================================
 * MASCOT3D.JS — Figura 3D Interactiva de ProfePerdIA + Curiosidades de Primaria
 * ============================================================================
 * Construye una figurita 3D estilizada inspirada fielmente en el icono oficial
 * de ProfePerdIA (pelo castaño, auriculares luminosos cian/menta, chaqueta con
 * líneas circuito neón, tablet holográfica y mini-dron compañero), que flota
 * en la esquina inferior derecha.
 *
 * Al pinchar en la figura 3D:
 *  - Da un saltito elástico con destellos de estrellas 3D
 *  - Abre un bocadillo con curiosidades de Educación Primaria (Tardígrados,
 *    Rotíferos, Talleres, Comunidad de Aprendizaje, Ciencias y Matemáticas)
 *  - Permite filtrar por tema, pedir otra curiosidad y escucharla en voz alta
 *    en español (Web Speech API, ideal para Pizarra Digital Interactiva).
 */

import * as THREE from 'three';
import { CURIOSIDADES_PRIMARIA, CURIOSITY_CATEGORIES, SITE_CONFIG } from './data.js';

const ACCENT_STYLES = {
  cyan: 'bg-cyan-50 text-cyan-800 border-cyan-200',
  magenta: 'bg-pink-50 text-pink-800 border-pink-200',
  mint: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  gold: 'bg-amber-50 text-amber-800 border-amber-200',
};

function canUseWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

/**
 * Esculpe la figurita 3D de ProfePerdIA + su mini-dron compañero en Three.js
 */
function buildProfeMascotMesh() {
  const mascotRoot = new THREE.Group();

  // Materiales base (acabado mate/satinado cálido y luminoso)
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf7cbb0, roughness: 0.52, metalness: 0.02 });
  const blushMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.65, transparent: true, opacity: 0.48 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x4b2919, roughness: 0.45, metalness: 0.06 });
  const hairHighlightMat = new THREE.MeshStandardMaterial({ color: 0x673923, roughness: 0.42, metalness: 0.08 });
  const eyeMat = new THREE.MeshPhysicalMaterial({ color: 0x24120a, roughness: 0.12, clearcoat: 1.0 });
  const whiteGlossMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const jacketMat = new THREE.MeshPhysicalMaterial({
    color: 0x131d42,
    roughness: 0.36,
    metalness: 0.22,
    clearcoat: 0.45,
  });
  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x06b6d4,
    emissiveIntensity: 0.9,
    roughness: 0.2,
  });
  const mintGlowMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.85,
    roughness: 0.2,
  });
  const magentaGlowMat = new THREE.MeshStandardMaterial({
    color: 0xf472b6,
    emissive: 0xe11d8f,
    emissiveIntensity: 0.85,
    roughness: 0.2,
  });
  const goldGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.75,
    roughness: 0.2,
  });

  // =========================================================================
  // 1. CUERPO Y CHAQUETA CON CIRCUITOS NEÓN (inspirada en su logo)
  // =========================================================================
  const bodyGroup = new THREE.Group();
  mascotRoot.add(bodyGroup);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.44, 0.74, 28), jacketMat);
  torso.position.y = -0.56;
  bodyGroup.add(torso);

  // Cuello suave
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.22, 18), skinMat);
  neck.position.y = -0.15;
  bodyGroup.add(neck);

  // Aro neón cian del cuello de la chaqueta
  const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.024, 12, 32), cyanGlowMat);
  collarRing.rotation.x = Math.PI / 2;
  collarRing.position.y = -0.22;
  bodyGroup.add(collarRing);

  // Líneas de circuito neón verde/cian en los hombros
  [-1, 1].forEach((side) => {
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 18), jacketMat);
    shoulder.position.set(side * 0.34, -0.34, 0.02);
    bodyGroup.add(shoulder);

    const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.018, 10, 24), mintGlowMat);
    stripe.position.set(side * 0.38, -0.38, 0.06);
    stripe.rotation.y = side * 0.6;
    bodyGroup.add(stripe);

    // Brazo hacia delante sujetando la tablet holográfica
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.28, 8, 14), jacketMat);
    arm.position.set(side * 0.33, -0.5, 0.26);
    arm.rotation.set(1.15, 0, side * 0.25);
    bodyGroup.add(arm);

    // Mano cálida
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 16), skinMat);
    hand.position.set(side * 0.31, -0.55, 0.48);
    bodyGroup.add(hand);
  });

  // =========================================================================
  // 2. MINI TABLET HOLOGRÁFICA CIAN (juegos, ciencia, recursos, tecnología)
  // =========================================================================
  const tabletGroup = new THREE.Group();
  tabletGroup.position.set(0, -0.49, 0.58);
  tabletGroup.rotation.x = -0.28;
  bodyGroup.add(tabletGroup);

  const tabletScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.42, 0.032),
    new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.52,
      roughness: 0.12,
      metalness: 0.1,
      transparent: true,
      opacity: 0.84,
      clearcoat: 1.0,
    })
  );
  tabletGroup.add(tabletScreen);

  // Marco luminoso sutil + 4 mini iconos de colores del logo
  const iconMats = [cyanGlowMat, mintGlowMat, magentaGlowMat, goldGlowMat];
  iconMats.forEach((mat, i) => {
    const appDot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.02), mat);
    appDot.position.set(-0.21 + i * 0.14, 0.03, 0.02);
    tabletGroup.add(appDot);
  });

  // =========================================================================
  // 3. CABEZA EXPRESIVA + PELO CASTAÑO + AURICULARES LUMINOSOS
  // =========================================================================
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.36;
  mascotRoot.add(headGroup);

  // Rostro
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.56, 36, 36), skinMat);
  head.scale.set(1.02, 0.98, 0.96);
  headGroup.add(head);

  // Ojos grandes y expresivos (despejados y bien visibles tras las gafas)
  const eyesGroup = new THREE.Group();
  headGroup.add(eyesGroup);

  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.098, 20, 20), eyeMat);
    eye.position.set(side * 0.21, 0.03, 0.49);
    eye.scale.set(0.95, 1.1, 0.62);
    eyesGroup.add(eye);

    // Brillo principal del ojo
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.033, 12, 12), whiteGlossMat);
    glint.position.set(side * 0.21 + 0.03, 0.072, 0.548);
    eyesGroup.add(glint);

    // Segundo mini brillo
    const glint2 = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), whiteGlossMat);
    glint2.position.set(side * 0.21 - 0.028, -0.005, 0.545);
    eyesGroup.add(glint2);

    // Ceja simpática bien visible arriba de las gafas
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, 0.11, 6, 10), hairMat);
    brow.position.set(side * 0.21, 0.22, 0.475);
    brow.rotation.z = Math.PI / 2 - side * 0.14;
    headGroup.add(brow);

    // Colorete suave
    const blush = new THREE.Mesh(new THREE.SphereGeometry(0.074, 16, 16), blushMat);
    blush.position.set(side * 0.34, -0.1, 0.43);
    blush.scale.set(1.15, 0.62, 0.42);
    headGroup.add(blush);
  });

  // Gafas modernas redondeadas (montura fina oscura con cristal translúcido)
  const glassesGroup = new THREE.Group();
  headGroup.add(glassesGroup);

  const frameMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    roughness: 0.22,
    metalness: 0.45,
    clearcoat: 0.9,
  });
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f7ff,
    roughness: 0.05,
    metalness: 0.05,
    transparent: true,
    opacity: 0.22,
    clearcoat: 1.0,
  });

  [-1, 1].forEach((side) => {
    // Aro de cada lente (delante de los ojos y brillos)
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.02, 14, 36), frameMat);
    rim.position.set(side * 0.215, 0.035, 0.595);
    glassesGroup.add(rim);

    // Cristal sutil translúcido
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.136, 28), lensMat);
    lens.position.set(side * 0.215, 0.035, 0.593);
    glassesGroup.add(lens);

    // Patilla hacia la oreja
    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.024, 0.48), frameMat);
    temple.position.set(side * 0.375, 0.05, 0.365);
    temple.rotation.y = side * 0.14;
    glassesGroup.add(temple);
  });

  // Puente central de las gafas
  const bridge = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.017, 10, 20, Math.PI), frameMat);
  bridge.position.set(0, 0.045, 0.595);
  glassesGroup.add(bridge);

  // Sonrisa alegre
  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.115, 0.022, 12, 24, Math.PI * 0.82),
    new THREE.MeshStandardMaterial({ color: 0xb8405e, roughness: 0.4 })
  );
  smile.position.set(0, -0.14, 0.495);
  smile.rotation.z = Math.PI * 1.09;
  headGroup.add(smile);

  // Melena castaña esculpida en capas (desplazada hacia atrás para despejar frente y ojos)
  const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.57, 32, 32), hairMat);
  hairCrown.position.set(0, 0.13, -0.17);
  hairCrown.scale.set(1.06, 1.0, 0.96);
  headGroup.add(hairCrown);

  // Coronilla superior limpia (termina en y = +0.33, muy por encima de las cejas en +0.22)
  const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 24), hairMat);
  hairTop.position.set(0, 0.49, 0.05);
  hairTop.scale.set(1.32, 0.42, 0.88);
  headGroup.add(hairTop);

  // Flequillo lateral alto y abierto (sin tapar frente, cejas ni gafas)
  const bangLeft = new THREE.Mesh(new THREE.SphereGeometry(0.24, 22, 22), hairHighlightMat);
  bangLeft.position.set(-0.34, 0.43, 0.16);
  bangLeft.scale.set(1.1, 0.48, 0.65);
  bangLeft.rotation.z = 0.52;
  headGroup.add(bangLeft);

  const bangRight = new THREE.Mesh(new THREE.SphereGeometry(0.26, 22, 22), hairMat);
  bangRight.position.set(0.31, 0.44, 0.15);
  bangRight.scale.set(1.15, 0.48, 0.65);
  bangRight.rotation.z = -0.48;
  headGroup.add(bangRight);

  // Mechones largos laterales y traseros enmarcando el rostro por detrás
  const locks = [
    [-0.52, -0.16, -0.14, 0.17, 0.68, 0.14],
    [0.52, -0.16, -0.14, 0.17, 0.68, -0.14],
    [-0.42, -0.45, -0.28, 0.21, 0.72, 0.08],
    [0.42, -0.45, -0.28, 0.21, 0.72, -0.08],
    [0, -0.42, -0.46, 0.34, 0.68, 0],
  ];
  locks.forEach(([x, y, z, r, len, rz], i) => {
    const lock = new THREE.Mesh(
      new THREE.CapsuleGeometry(r, len, 10, 16),
      i % 2 === 0 ? hairMat : hairHighlightMat
    );
    lock.position.set(x, y, z);
    lock.rotation.z = rz;
    headGroup.add(lock);
  });

  // Auriculares tecnológicos cian/menta (seña de identidad del logo)
  const headband = new THREE.Mesh(
    new THREE.TorusGeometry(0.63, 0.052, 16, 40, Math.PI * 1.04),
    jacketMat
  );
  headband.position.set(0, 0.04, 0.02);
  headband.rotation.z = -0.06;
  headGroup.add(headband);

  [-1, 1].forEach((side) => {
    const earCup = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.11, 24), jacketMat);
    earCup.rotation.z = Math.PI / 2;
    earCup.position.set(side * 0.61, 0.02, 0.02);
    headGroup.add(earCup);

    const ledRing = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.022, 12, 28), side < 0 ? cyanGlowMat : mintGlowMat);
    ledRing.rotation.y = Math.PI / 2;
    ledRing.position.set(side * 0.67, 0.02, 0.02);
    headGroup.add(ledRing);
  });

  // =========================================================================
  // 4. MINI-DRON COMPAÑERO (arriba a la izquierda del icono original)
  // =========================================================================
  const droneGroup = new THREE.Group();
  droneGroup.position.set(-0.84, 0.88, 0.14);
  mascotRoot.add(droneGroup);

  const droneBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.21, 22, 22),
    new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.15, clearcoat: 0.7 })
  );
  droneBody.scale.set(1.18, 0.92, 0.95);
  droneGroup.add(droneBody);

  const droneVisor = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.13, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x0f1733, roughness: 0.18, metalness: 0.35 })
  );
  droneVisor.position.set(0, 0, 0.16);
  droneGroup.add(droneVisor);

  [-0.065, 0.065].forEach((ex) => {
    const dEye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 12), cyanGlowMat);
    dEye.position.set(ex, 0.005, 0.205);
    droneGroup.add(dEye);
  });

  [-0.28, 0.28].forEach((rx) => {
    const rotor = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.015, 8, 20), cyanGlowMat);
    rotor.rotation.x = Math.PI / 2;
    rotor.position.set(rx, 0.14, 0);
    droneGroup.add(rotor);
  });

  // =========================================================================
  // 5. ARO HOLOGRÁFICO FLOTANTE DE BASE
  // =========================================================================
  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.58, 0.022, 12, 48),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.55 })
  );
  haloRing.rotation.x = Math.PI / 2;
  haloRing.position.y = -1.04;
  mascotRoot.add(haloRing);

  return { mascotRoot, headGroup, eyesGroup, droneGroup, tabletGroup, haloRing };
}

/**
 * Inicializa la figura 3D flotante + el bocadillo de Curiosidades de Primaria
 */
export function initProfeMascot3D() {
  const widget = document.getElementById('profe-mascot-widget');
  const stage = document.getElementById('profe-mascot-stage');
  const bubble = document.getElementById('mascot-bubble');
  const promptChip = document.getElementById('mascot-prompt-chip');
  const closeBtn = document.getElementById('mascot-close-btn');
  const nextBtn = document.getElementById('mascot-next-btn');
  const speakBtn = document.getElementById('mascot-speak-btn');
  const categoriesWrap = document.getElementById('mascot-categories');
  const badgeEl = document.getElementById('mascot-badge');
  const titleEl = document.getElementById('mascot-title');
  const textEl = document.getElementById('mascot-text');
  const counterEl = document.getElementById('mascot-counter');

  if (!widget || !stage || !bubble) return;

  // =========================================================================
  // Lógica de Curiosidades (sin repeticiones + filtros + lectura en voz alta)
  // =========================================================================
  let activeCategory = 'todas';
  let currentItem = null;
  let seenIndices = new Set();
  let isOpen = false;
  let isSpeaking = false;

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
    if (speakBtn) {
      speakBtn.innerHTML = '<span>🔊 Escuchar</span>';
    }
  }

  function getFilteredList() {
    if (activeCategory === 'todas') return CURIOSIDADES_PRIMARIA;
    return CURIOSIDADES_PRIMARIA.filter((c) => c.category === activeCategory);
  }

  function pickNextCuriosity() {
    stopSpeech();
    const list = getFilteredList();
    if (!list.length) return;

    const unseen = list
      .map((item, idx) => ({ item, idx }))
      .filter(({ idx }) => !seenIndices.has(`${activeCategory}:${idx}`));

    const pool = unseen.length ? unseen : list.map((item, idx) => ({ item, idx }));
    if (!unseen.length) {
      // Reinicia el ciclo de esa categoría cuando ya se vieron todas
      list.forEach((_, idx) => seenIndices.delete(`${activeCategory}:${idx}`));
    }

    const chosen = pool[Math.floor(Math.random() * pool.length)];
    seenIndices.add(`${activeCategory}:${chosen.idx}`);
    currentItem = chosen.item;

    const accentClass = ACCENT_STYLES[currentItem.accent] || ACCENT_STYLES.cyan;
    if (badgeEl) {
      badgeEl.className = `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${accentClass}`;
      badgeEl.textContent = currentItem.badge;
    }
    if (titleEl) titleEl.textContent = currentItem.title;
    if (textEl) textEl.textContent = currentItem.text;
    if (counterEl) {
      const seenCount = list.filter((_, i) => seenIndices.has(`${activeCategory}:${i}`)).length;
      counterEl.textContent = `${seenCount}/${list.length}`;
    }
  }

  function renderCategoryChips() {
    if (!categoriesWrap) return;
    categoriesWrap.innerHTML = CURIOSITY_CATEGORIES.map(
      (cat) => `
      <button
        type="button"
        data-mascot-cat="${cat.id}"
        class="px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
          cat.id === activeCategory
            ? 'bg-slate-900 text-white border-slate-900'
            : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-cyan-400 hover:text-cyan-800'
        }"
      >
        ${cat.label}
      </button>
    `
    ).join('');

    categoriesWrap.querySelectorAll('[data-mascot-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-mascot-cat') || 'todas';
        renderCategoryChips();
        pickNextCuriosity();
      });
    });
  }

  function openBubble(cycleNext = true) {
    isOpen = true;
    bubble.classList.remove('is-closed');
    bubble.classList.add('is-open');
    promptChip?.classList.add('opacity-0', 'pointer-events-none');
    if (cycleNext || !currentItem) {
      pickNextCuriosity();
    }
  }

  function closeBubble() {
    isOpen = false;
    stopSpeech();
    bubble.classList.remove('is-open');
    bubble.classList.add('is-closed');
    promptChip?.classList.remove('opacity-0', 'pointer-events-none');
  }

  // Botón de lectura en voz alta en español (ideal para Primaria y Pizarra Digital)
  if (speakBtn) {
    if (!('speechSynthesis' in window)) {
      speakBtn.classList.add('hidden');
    } else {
      speakBtn.addEventListener('click', () => {
        if (isSpeaking) {
          stopSpeech();
          return;
        }
        if (!currentItem) return;
        const utterance = new SpeechSynthesisUtterance(`${currentItem.title}. ${currentItem.text}`);
        utterance.lang = 'es-ES';
        utterance.rate = 0.98;
        utterance.pitch = 1.06;
        utterance.onend = () => stopSpeech();
        utterance.onerror = () => stopSpeech();
        isSpeaking = true;
        speakBtn.innerHTML = '<span>⏹ Parar voz</span>';
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
      });
    }
  }

  closeBtn?.addEventListener('click', closeBubble);
  nextBtn?.addEventListener('click', () => {
    triggerMascotCelebration();
    pickNextCuriosity();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) closeBubble();
  });

  renderCategoryChips();

  // =========================================================================
  // Escena 3D de la Figura ProfePerdIA (con Fallback 2D si no hay WebGL)
  // =========================================================================
  let triggerMascotCelebration = () => {};

  if (!canUseWebGL()) {
    stage.innerHTML = `
      <div class="w-full h-full rounded-full p-1 bg-gradient-to-tr from-cyan-400 via-slate-900 to-pink-500 shadow-xl hover:scale-105 transition-transform">
        <div class="w-full h-full logo-clean-crop">
          <img src="${SITE_CONFIG.logoPath}" alt="Figura interactiva ProfePerdIA" class="w-full h-full object-cover" />
        </div>
      </div>
    `;
    stage.addEventListener('click', () => openBubble(true));
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.innerHTML = '';
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
  camera.position.set(0, 0.14, 4.95);

  // Iluminación cálida + acentos cian y magenta del logo
  scene.add(new THREE.HemisphereLight(0xffffff, 0xcffafe, 1.15));

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.5);
  keyLight.position.set(2.5, 3.8, 5.5);
  scene.add(keyLight);

  const faceFillLight = new THREE.DirectionalLight(0xfff5eb, 0.65);
  faceFillLight.position.set(0, 0.6, 5.0);
  scene.add(faceFillLight);

  const cyanLight = new THREE.PointLight(0x22d3ee, 1.8, 10);
  cyanLight.position.set(-2.6, 1.2, 2.5);
  scene.add(cyanLight);

  const pinkLight = new THREE.PointLight(0xf472b6, 1.5, 10);
  pinkLight.position.set(2.5, -0.5, 2.2);
  scene.add(pinkLight);

  const { mascotRoot, headGroup, eyesGroup, droneGroup, tabletGroup, haloRing } = buildProfeMascotMesh();
  scene.add(mascotRoot);

  // Destellos 3D al pinchar la figura
  const burstPalette = [0x22d3ee, 0xf472b6, 0x34d399, 0xfbbf24];
  const burstGeo = new THREE.OctahedronGeometry(0.075, 0);
  const sparks = [];

  function spawnMascotSparks() {
    for (let i = 0; i < 16; i++) {
      const color = burstPalette[i % burstPalette.length];
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1 });
      const mesh = new THREE.Mesh(burstGeo, mat);
      const angle = (i / 16) * Math.PI * 2;
      mesh.position.set(Math.cos(angle) * 0.35, 0.1, Math.sin(angle) * 0.25);
      scene.add(mesh);
      sparks.push({
        mesh,
        vx: Math.cos(angle) * (1.2 + Math.random() * 1.1),
        vy: 1.1 + Math.random() * 1.4,
        vz: (Math.random() - 0.5) * 1.2,
        life: 0,
        maxLife: 0.65 + Math.random() * 0.3,
      });
    }
  }

  const anim = {
    hopY: 0,
    hopVel: 0,
    wiggleAmp: 0,
    wigglePhase: 0,
    pointerX: 0,
    pointerY: 0,
    nextBlink: 2.8,
    blinkTimer: 0,
    isHovered: false,
  };

  triggerMascotCelebration = () => {
    anim.hopVel = 3.1;
    anim.wiggleAmp = 0.34;
    anim.wigglePhase = 0;
    spawnMascotSparks();
  };

  // Seguir suavemente la mirada al ratón
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      anim.pointerX = Math.max(-1, Math.min(1, (e.clientX - cx) / 340));
      anim.pointerY = Math.max(-1, Math.min(1, (e.clientY - cy) / 340));
    },
    { passive: true }
  );

  stage.addEventListener('pointerenter', () => {
    anim.isHovered = true;
  });
  stage.addEventListener('pointerleave', () => {
    anim.isHovered = false;
  });

  stage.addEventListener('click', () => {
    triggerMascotCelebration();
    openBubble(true);
  });

  promptChip?.addEventListener('click', () => {
    triggerMascotCelebration();
    openBubble(true);
  });

  // Tamaño adaptativo limpio
  const syncSize = () => {
    const w = stage.clientWidth || 124;
    const h = stage.clientHeight || 124;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  syncSize();
  new ResizeObserver(syncSize).observe(stage);

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock();

  function renderLoop() {
    requestAnimationFrame(renderLoop);
    if (document.hidden) {
      clock.getDelta();
      return;
    }

    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    // 1. Flotación + saltito de celebración
    if (anim.hopY > 0 || anim.hopVel !== 0) {
      anim.hopVel -= 14 * dt;
      anim.hopY += anim.hopVel * dt;
      if (anim.hopY <= 0) {
        anim.hopY = 0;
        anim.hopVel = 0;
      }
    }

    const floatY = prefersReduced ? 0 : Math.sin(t * 2.2) * 0.08;
    mascotRoot.position.y = floatY + anim.hopY;

    // 2. Siempre mirando al frente con saludo alegre al pinchar (sin dar la espalda)
    let wiggleRot = 0;
    if (anim.wiggleAmp > 0.005) {
      anim.wigglePhase += dt * 18;
      anim.wiggleAmp *= Math.exp(-4.2 * dt);
      wiggleRot = Math.sin(anim.wigglePhase) * anim.wiggleAmp;
    }

    const idleRotY = prefersReduced ? 0 : Math.sin(t * 1.1) * 0.08;
    const targetRotY = anim.pointerX * 0.34 + idleRotY + wiggleRot;
    mascotRoot.rotation.y += (targetRotY - mascotRoot.rotation.y) * 0.16;

    // Inclinación simpática de la cabeza hacia el cursor
    headGroup.rotation.x += (anim.pointerY * 0.18 - headGroup.rotation.x) * 0.12;
    headGroup.rotation.y += (anim.pointerX * 0.22 - headGroup.rotation.y) * 0.12;

    // Escala ligera al pasar el ratón
    const targetScale = anim.isHovered ? 1.07 : 1.0;
    mascotRoot.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.14);

    // 3. Parpadeo natural cada pocos segundos
    anim.blinkTimer += dt;
    if (anim.blinkTimer >= anim.nextBlink) {
      const phase = (anim.blinkTimer - anim.nextBlink) / 0.16;
      if (phase < 1) {
        eyesGroup.scale.y = Math.max(0.12, Math.abs(Math.cos(phase * Math.PI)));
      } else {
        eyesGroup.scale.y = 1;
        anim.blinkTimer = 0;
        anim.nextBlink = 3.0 + Math.random() * 2.6;
      }
    }

    // 4. Mini-dron y tablet vivos
    if (!prefersReduced) {
      droneGroup.position.y = 0.86 + Math.sin(t * 3.4) * 0.09;
      droneGroup.rotation.y = Math.sin(t * 1.8) * 0.35;
      tabletGroup.position.y = -0.49 + Math.cos(t * 2.5) * 0.025;
      haloRing.scale.setScalar(1 + Math.sin(t * 2.4) * 0.06);
    }

    // 5. Destellos de partículas
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life += dt;
      if (s.life >= s.maxLife) {
        scene.remove(s.mesh);
        s.mesh.material.dispose();
        sparks.splice(i, 1);
        continue;
      }
      s.vy -= 3.4 * dt;
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y += s.vy * dt;
      s.mesh.position.z += s.vz * dt;
      s.mesh.rotation.x += dt * 7;
      s.mesh.rotation.y += dt * 7;
      const p = s.life / s.maxLife;
      s.mesh.material.opacity = 1 - p;
      s.mesh.scale.setScalar(Math.max(0.01, 1 - p));
    }

    renderer.render(scene, camera);
  }

  renderLoop();
}

/**
 * ============================================================================
 * SCENE3D.JS — Motor 3D Interactivo del Logo de ProfePerdIA (@profeperdIA)
 * ============================================================================
 * Construye una medalla/emblema 3D extruido y biselado en acabado acrílico satinado
 * a partir del logo oficial (PNG o SVG), con:
 *  - Iluminación de estudio + entorno procedural (PMREM) sin archivos HDR externos
 *  - Relieve sutil (bump map generado dinámicamente desde la ilustración)
 *  - Cara trasera personalizada en 360° ("EDUCAR • INSPIRAR • EQUILIBRAR")
 *  - Flotación orgánica + sombra de contacto dinámica
 *  - Efecto tilt/parallax con ratón y giroscopio móvil
 *  - Rotación libre 360° con inercia al arrastrar
 *  - Rebote elástico + destello de partículas educativas al hacer clic
 *  - Protección de scroll táctil en móviles y pausa automática fuera de pantalla
 *  - Fallback elegante en 2D si el navegador no soporta WebGL
 */

import * as THREE from 'three';

/**
 * Verifica soporte real de WebGL antes de inicializar Three.js
 */
function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const ctx =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');
    return Boolean(window.WebGLRenderingContext && ctx);
  } catch {
    return false;
  }
}

/**
 * Genera un entorno de iluminación de estudio procedural (softboxes cálidos + cian + magenta)
 * para lograr reflejos acrílicos satinados realistas sin depender de archivos HDR externos.
 */
function createStudioEnvironment(renderer) {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xeef5fc);

  // Panel superior cálido (luz clave)
  const topLight = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
  );
  topLight.position.set(0, 7, 2);
  topLight.rotation.x = Math.PI / 2;
  envScene.add(topLight);

  // Softbox lateral izquierdo (cian luminoso del logo)
  const cyanPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.MeshBasicMaterial({ color: 0x67e8f9, side: THREE.DoubleSide })
  );
  cyanPanel.position.set(-8, 1, 4);
  cyanPanel.lookAt(0, 0, 0);
  envScene.add(cyanPanel);

  // Softbox lateral derecho (magenta suave del logo)
  const magentaPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.MeshBasicMaterial({ color: 0xf9a8d4, side: THREE.DoubleSide })
  );
  magentaPanel.position.set(8, 2, 3);
  magentaPanel.lookAt(0, 0, 0);
  envScene.add(magentaPanel);

  // Reflejo inferior menta cálido
  const bouncePanel = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 12),
    new THREE.MeshBasicMaterial({ color: 0xd1fae5, side: THREE.DoubleSide })
  );
  bouncePanel.position.set(0, -7, 1);
  bouncePanel.rotation.x = -Math.PI / 2;
  envScene.add(bouncePanel);

  const envRT = pmremGenerator.fromScene(envScene, 0.04);
  pmremGenerator.dispose();
  return envRT.texture;
}

/**
 * Carga el logo (PNG, SVG, JPG o WebP), recorta el círculo con precisión
 * (eliminando esquinas exteriores o iconos residuales) y genera textura color + bump map.
 */
function loadLogoTextures(logoUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      const size = 1024;

      // 1. Canvas de textura principal (albedo)
      const colorCanvas = document.createElement('canvas');
      colorCanvas.width = size;
      colorCanvas.height = size;
      const ctx = colorCanvas.getContext('2d');

      // Fondo azul marino profundo del emblema (por si el logo tiene transparencia)
      const bgGrad = ctx.createRadialGradient(
        size * 0.5,
        size * 0.45,
        size * 0.08,
        size * 0.5,
        size * 0.5,
        size * 0.52
      );
      bgGrad.addColorStop(0, '#18244d');
      bgGrad.addColorStop(1, '#0b1126');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, size, size);

      // Recorte circular limpio (zoom sutil 1.035x para cubrir de borde a borde el aro oscuro del logo)
      ctx.save();
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.clip();

      const minDim = Math.min(img.naturalWidth || size, img.naturalHeight || size);
      const cropScale = 0.965; // Mantiene todo el diseño circular intacto, fuera cualquier artefacto de esquina
      const srcSize = minDim * cropScale;
      const sx = ((img.naturalWidth || size) - srcSize) / 2;
      const sy = ((img.naturalHeight || size) - srcSize) / 2;

      ctx.drawImage(img, sx, sy, srcSize, srcSize, 0, 0, size, size);

      // Sutil viñeta interior acrílica para integrar con el bisel 3D
      const rimShade = ctx.createRadialGradient(
        size * 0.5,
        size * 0.5,
        size * 0.43,
        size * 0.5,
        size * 0.5,
        size * 0.5
      );
      rimShade.addColorStop(0, 'rgba(15, 23, 51, 0)');
      rimShade.addColorStop(1, 'rgba(10, 15, 36, 0.42)');
      ctx.fillStyle = rimShade;
      ctx.fillRect(0, 0, size, size);
      ctx.restore();

      // 2. Canvas de relieve sutil (Bump Map basado en luminancia de los elementos luminosos)
      const bumpCanvas = document.createElement('canvas');
      bumpCanvas.width = 512;
      bumpCanvas.height = 512;
      const bCtx = bumpCanvas.getContext('2d');
      bCtx.drawImage(colorCanvas, 0, 0, 512, 512);
      const imgData = bCtx.getImageData(0, 0, 512, 512);
      const data = imgData.data;
      for (let i = 0; i < data.length; i += 4) {
        const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        const boosted = Math.min(255, Math.max(0, (lum - 35) * 1.25));
        data[i] = boosted;
        data[i + 1] = boosted;
        data[i + 2] = boosted;
        data[i + 3] = 255;
      }
      bCtx.putImageData(imgData, 0, 0);

      const colorTexture = new THREE.CanvasTexture(colorCanvas);
      colorTexture.colorSpace = THREE.SRGBColorSpace;
      colorTexture.anisotropy = 8;

      const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
      bumpTexture.anisotropy = 4;

      resolve({ colorTexture, bumpTexture, loaded: true });
    };

    img.onerror = () => {
      // Si el archivo aún no estuviera disponible, generamos una cara elegante procedural
      const fallback = createBackplateTexture();
      resolve({ colorTexture: fallback, bumpTexture: null, loaded: false });
    };

    img.src = logoUrl;
  });
}

/**
 * Crea la textura de la cara trasera del emblema 3D para que al girar 360°
 * se descubra un reverso cuidado con la identidad de ProfePerdIA.
 */
function createBackplateTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Fondo radial azul noche cósmico
  const grad = ctx.createRadialGradient(512, 420, 60, 512, 512, 520);
  grad.addColorStop(0, '#1d2d5e');
  grad.addColorStop(0.65, '#111a3b');
  grad.addColorStop(1, '#090e24');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Anillos sutiles de circuito/átomo
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.14)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(512, 512, 430, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(244, 114, 182, 0.16)';
  ctx.setLineDash([12, 16]);
  ctx.beginPath();
  ctx.arc(512, 512, 392, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Pequeño átomo luminoso superior
  ctx.save();
  ctx.translate(512, 265);
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.72)';
  ctx.lineWidth = 4;
  for (let a = 0; a < 3; a++) {
    ctx.save();
    ctx.rotate((a * Math.PI) / 3);
    ctx.beginPath();
    ctx.ellipse(0, 0, 74, 26, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = '#f472b6';
  ctx.beginPath();
  ctx.arc(0, 0, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Título principal bicolor ("La Profe Perd" en azul hielo + "IA" en magenta neón)
  ctx.font = '800 68px "Plus Jakarta Sans", system-ui, sans-serif';
  const leftText = 'La Profe Perd';
  const rightText = 'IA';
  const leftW = ctx.measureText(leftText).width;
  const rightW = ctx.measureText(rightText).width;
  const startX = 512 - (leftW + rightW) / 2;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#e0f7ff';
  ctx.fillText(leftText, startX, 470);

  ctx.fillStyle = '#f472b6';
  ctx.fillText(rightText, startX + leftW, 470);
  ctx.textAlign = 'center';

  // Subtítulo con gradiente visual
  const textGrad = ctx.createLinearGradient(220, 0, 800, 0);
  textGrad.addColorStop(0, '#22d3ee');
  textGrad.addColorStop(0.5, '#34d399');
  textGrad.addColorStop(1, '#f472b6');
  ctx.fillStyle = textGrad;
  ctx.font = '700 34px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('EDUCAR  •  INSPIRAR  •  EQUILIBRAR', 512, 545);

  // Frase cálida del logo
  ctx.fillStyle = 'rgba(226, 232, 240, 0.82)';
  ctx.font = '500 30px "Nunito", system-ui, sans-serif';
  ctx.fillText('Ciencia · Curiosidad · Gamificación · IA', 512, 625);

  // Handle destacado en pastilla
  ctx.fillStyle = 'rgba(34, 211, 238, 0.14)';
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(332, 690, 360, 78, 39);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 40px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('@profeperdIA', 512, 743);

  // Estrellitas sutiles
  const stars = [
    [220, 310, '#22d3ee', 6],
    [790, 330, '#f472b6', 7],
    [260, 720, '#34d399', 5],
    [775, 690, '#fbbf24', 6],
    [320, 210, '#fbbf24', 4],
    [710, 220, '#22d3ee', 5],
  ];
  stars.forEach(([x, y, color, r]) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Crea una textura de sombra de contacto suave debajo del logo flotante
 */
function createContactShadowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
  grad.addColorStop(0, 'rgba(15, 23, 51, 0.24)');
  grad.addColorStop(0.5, 'rgba(6, 182, 212, 0.11)');
  grad.addColorStop(1, 'rgba(15, 23, 51, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  return new THREE.CanvasTexture(canvas);
}

/**
 * Renderiza el Fallback 2D interactivo elegante si WebGL no está disponible
 */
function mountFallback2D(container, logoUrl) {
  container.innerHTML = `
    <div class="logo-fallback-2d" role="img" aria-label="Emblema interactivo de ProfePerdIA (@profeperdIA)">
      <div class="w-full h-full logo-clean-crop">
        <img src="${logoUrl}" alt="Logo oficial de La Profe PerdIA (@profeperdIA)" loading="eager" />
      </div>
    </div>
  `;

  const card = container.querySelector('.logo-fallback-2d');
  if (!card) return { triggerSpin: () => {}, reset: () => {} };

  container.addEventListener('pointermove', (e) => {
    const rect = container.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 20}deg) rotateX(${-y * 20}deg) scale(1.03)`;
  });

  container.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });

  const triggerSpin = () => {
    card.animate(
      [
        { transform: 'scale(1) rotateY(0deg)' },
        { transform: 'scale(1.08) rotateY(180deg)' },
        { transform: 'scale(1) rotateY(360deg)' },
      ],
      { duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  };

  card.addEventListener('click', triggerSpin);

  return {
    triggerSpin,
    reset: () => {
      card.style.transform = '';
    },
  };
}

/**
 * Inicializa la escena 3D completa en el contenedor dado.
 * Devuelve controles públicos (`triggerSpin`, `reset`) para botones accesibles.
 */
export async function initLogo3DScene({ container, heroSection, logoUrl }) {
  if (!container) return null;

  // Fallback automático si el navegador no soporta WebGL
  if (!supportsWebGL()) {
    return mountFallback2D(container, logoUrl);
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return mountFallback2D(container, logoUrl);
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const envTexture = createStudioEnvironment(renderer);
  scene.environment = envTexture;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0.08, 6.9);

  // =========================================================================
  // Iluminación de estudio realista (cálida + reflejos cian y magenta sutiles)
  // =========================================================================
  const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0xdbeafe, 0.95);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.45);
  keyLight.position.set(4.5, 5.5, 6);
  scene.add(keyLight);

  const cyanFill = new THREE.PointLight(0x22d3ee, 2.2, 16);
  cyanFill.position.set(-4.2, 1.5, 3.5);
  scene.add(cyanFill);

  const magentaRim = new THREE.PointLight(0xf472b6, 1.9, 16);
  magentaRim.position.set(4.2, -1.8, -2.5);
  scene.add(magentaRim);

  // =========================================================================
  // Construcción de la Medalla 3D Extruida y Biselada del Logo
  // =========================================================================
  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  const medallionGroup = new THREE.Group();
  rootGroup.add(medallionGroup);

  const { colorTexture, bumpTexture } = await loadLogoTextures(logoUrl);
  const backTexture = createBackplateTexture();

  const radius = 1.62;
  const halfDepth = 0.175;

  // 1. Cuerpo biselado con LatheGeometry (perfil suave de acrílico/metal satinado)
  const bevelPoints = [
    new THREE.Vector2(1.48, -halfDepth),
    new THREE.Vector2(1.58, -halfDepth),
    new THREE.Vector2(radius, -halfDepth + 0.055),
    new THREE.Vector2(radius + 0.035, -halfDepth + 0.115),
    new THREE.Vector2(radius + 0.035, halfDepth - 0.115),
    new THREE.Vector2(radius, halfDepth - 0.055),
    new THREE.Vector2(1.58, halfDepth),
    new THREE.Vector2(1.48, halfDepth),
  ];

  const rimGeometry = new THREE.LatheGeometry(bevelPoints, 96);
  rimGeometry.rotateX(Math.PI / 2);

  const rimMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x131d42,
    metalness: 0.38,
    roughness: 0.24,
    clearcoat: 0.9,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.15,
  });

  const rimMesh = new THREE.Mesh(rimGeometry, rimMaterial);
  medallionGroup.add(rimMesh);

  // 2. Anillos luminosos de acento (Cian frontal + Magenta trasero) en el bisel
  const frontAccentRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius - 0.015, 0.026, 20, 96),
    new THREE.MeshPhysicalMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.45,
      metalness: 0.35,
      roughness: 0.2,
      clearcoat: 1.0,
    })
  );
  frontAccentRing.position.z = halfDepth - 0.02;
  medallionGroup.add(frontAccentRing);

  const backAccentRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius - 0.015, 0.026, 20, 96),
    new THREE.MeshPhysicalMaterial({
      color: 0xf472b6,
      emissive: 0xe11d8f,
      emissiveIntensity: 0.42,
      metalness: 0.35,
      roughness: 0.2,
      clearcoat: 1.0,
    })
  );
  backAccentRing.position.z = -(halfDepth - 0.02);
  medallionGroup.add(backAccentRing);

  // 3. Cara frontal fiel al logo con acabado acrílico satinado y sutil relieve
  const frontMaterial = new THREE.MeshPhysicalMaterial({
    map: colorTexture,
    bumpMap: bumpTexture,
    bumpScale: 0.024,
    roughness: 0.26,
    metalness: 0.04,
    clearcoat: 0.88,
    clearcoatRoughness: 0.15,
    envMapIntensity: 0.85,
  });

  const frontDisc = new THREE.Mesh(new THREE.CircleGeometry(1.57, 96), frontMaterial);
  frontDisc.position.z = halfDepth + 0.002;
  medallionGroup.add(frontDisc);

  // 4. Cara trasera personalizada (descubierta al girar 360°)
  const backMaterial = new THREE.MeshPhysicalMaterial({
    map: backTexture,
    roughness: 0.28,
    metalness: 0.12,
    clearcoat: 0.85,
    clearcoatRoughness: 0.18,
    envMapIntensity: 0.9,
  });

  const backDisc = new THREE.Mesh(new THREE.CircleGeometry(1.57, 96), backMaterial);
  backDisc.position.z = -(halfDepth + 0.002);
  backDisc.rotation.y = Math.PI;
  medallionGroup.add(backDisc);

  // =========================================================================
  // Órbitas atómicas educativas y partículas flotantes alrededor del logo
  // =========================================================================
  const orbitGroup = new THREE.Group();
  rootGroup.add(orbitGroup);

  const orbitConfigs = [
    { rx: 1.98, tube: 0.011, color: 0x22d3ee, tiltX: 1.18, tiltY: 0.32, speed: 0.45, electronColor: 0x06b6d4 },
    { rx: 2.12, tube: 0.01, color: 0xf472b6, tiltX: -1.12, tiltY: 0.48, speed: -0.36, electronColor: 0xe11d8f },
  ];

  const electrons = [];
  orbitConfigs.forEach((cfg, idx) => {
    const ringPivot = new THREE.Group();
    ringPivot.rotation.set(cfg.tiltX, cfg.tiltY, idx * 0.7);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(cfg.rx, cfg.tube, 12, 100),
      new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.32,
      })
    );
    ringPivot.add(ring);

    const electron = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 16, 16),
      new THREE.MeshStandardMaterial({
        color: cfg.electronColor,
        emissive: cfg.electronColor,
        emissiveIntensity: 0.75,
        roughness: 0.2,
      })
    );
    ringPivot.add(electron);
    orbitGroup.add(ringPivot);

    electrons.push({
      mesh: electron,
      radius: cfg.rx,
      speed: cfg.speed,
      phase: idx * 2.4,
    });
  });

  // Estrellitas ambientales flotando suavemente
  const ambientSparkles = [];
  const sparklePalette = [0x22d3ee, 0xf472b6, 0x34d399, 0xfbbf24];
  const ambientGeo = new THREE.OctahedronGeometry(0.048, 0);

  for (let i = 0; i < 18; i++) {
    const color = sparklePalette[i % sparklePalette.length];
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      transparent: true,
      opacity: 0.8,
    });
    const mesh = new THREE.Mesh(ambientGeo, mat);
    const angle = (i / 18) * Math.PI * 2;
    const dist = 1.95 + (i % 4) * 0.22;
    const yOff = (Math.random() - 0.5) * 2.5;
    mesh.position.set(Math.cos(angle) * dist, yOff, Math.sin(angle) * dist * 0.65);
    const baseScale = 0.6 + Math.random() * 0.85;
    mesh.scale.setScalar(baseScale);
    scene.add(mesh);

    ambientSparkles.push({
      mesh,
      baseY: yOff,
      angle,
      dist,
      speed: 0.14 + Math.random() * 0.18,
      bobOffset: Math.random() * Math.PI * 2,
      baseScale,
    });
  }

  // =========================================================================
  // Sistema de partículas explosivas (destellos al hacer clic)
  // =========================================================================
  const burstParticles = [];
  const burstGeo = new THREE.OctahedronGeometry(0.068, 0);

  function spawnSparkleBurst(count = 36) {
    for (let i = 0; i < count; i++) {
      const color = sparklePalette[i % sparklePalette.length];
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.9,
        roughness: 0.18,
        transparent: true,
        opacity: 1,
      });
      const mesh = new THREE.Mesh(burstGeo, mat);

      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.7;
      const startR = 0.95 + Math.random() * 0.55;
      mesh.position.set(
        Math.cos(theta) * Math.cos(phi) * startR,
        Math.sin(phi) * startR,
        Math.sin(theta) * Math.cos(phi) * 0.4 + 0.35
      );

      const speed = 1.8 + Math.random() * 2.6;
      const velocity = new THREE.Vector3(
        Math.cos(theta) * Math.cos(phi) * speed,
        Math.sin(phi) * speed + 0.65,
        (Math.random() - 0.3) * 2.0
      );

      scene.add(mesh);
      burstParticles.push({
        mesh,
        velocity,
        life: 0,
        maxLife: 0.85 + Math.random() * 0.55,
        rotSpeed: (Math.random() - 0.5) * 10,
      });
    }
  }

  // Sombra de contacto suave bajo la medalla
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.95),
    new THREE.MeshBasicMaterial({
      map: createContactShadowTexture(),
      transparent: true,
      depthWrite: false,
      opacity: 0.75,
    })
  );
  shadowPlane.position.set(0, -2.18, -0.2);
  scene.add(shadowPlane);

  // =========================================================================
  // Estado físico interactivo (Tilt + 360° Drag + Inercia + Rebote Elástico)
  // =========================================================================
  const state = {
    pointerTiltX: 0,
    pointerTiltY: 0,
    gyroTiltX: 0,
    gyroTiltY: 0,
    rotY: 0,
    rotX: 0,
    velY: 0,
    velX: 0,
    scale: 1,
    scaleVel: 0,
    isDragging: false,
    isTouchScrollLocked: false,
    pointerDownX: 0,
    pointerDownY: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    totalDragDist: 0,
    isVisible: true,
  };

  function triggerBounceAndSpin() {
    // Rebote elástico + giro completo fluido de celebración + lluvia de destellos
    state.scaleVel += 1.65;
    state.velY += 0.24;
    if (!prefersReducedMotion) {
      spawnSparkleBurst(38);
    }
  }

  function resetOrientation() {
    state.velX = 0;
    state.velY = 0;
    // Normaliza rotY al múltiplo más cercano de 2*PI para volver al frente sin dar vueltas bruscas
    const turns = Math.round(state.rotY / (Math.PI * 2));
    state.rotY = turns * Math.PI * 2;
    state.rotX = 0;
    state.scaleVel = 0.8;
  }

  // 1. Parallax / Tilt siguiendo el ratón por toda la sección Hero
  const parallaxHost = heroSection || window;
  const onHeroPointerMove = (e) => {
    if (state.isDragging || e.pointerType === 'touch') return;
    const rect = container.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)));
    const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)));
    state.pointerTiltY = nx * 0.32;
    state.pointerTiltX = ny * 0.24;
  };

  const onHeroPointerLeave = () => {
    state.pointerTiltX = 0;
    state.pointerTiltY = 0;
  };

  parallaxHost.addEventListener('pointermove', onHeroPointerMove, { passive: true });
  parallaxHost.addEventListener('pointerleave', onHeroPointerLeave, { passive: true });

  // 2. Giroscopio móvil suave (sin bloquear si el dispositivo no lo soporta)
  const onDeviceOrientation = (e) => {
    if (e.gamma == null || e.beta == null) return;
    state.gyroTiltY = Math.max(-0.35, Math.min(0.35, (e.gamma / 45) * 0.35));
    state.gyroTiltX = Math.max(-0.25, Math.min(0.25, ((e.beta - 45) / 45) * 0.25));
  };
  if (typeof window.DeviceOrientationEvent !== 'undefined') {
    window.addEventListener('deviceorientation', onDeviceOrientation, { passive: true });
  }

  // 3. Interacción directa en el canvas: Arrastrar 360° + Clic con destellos (scroll-safe)
  const domEl = renderer.domElement;

  const onPointerDown = (e) => {
    state.isDragging = true;
    state.isTouchScrollLocked = false;
    state.pointerDownX = e.clientX;
    state.pointerDownY = e.clientY;
    state.lastPointerX = e.clientX;
    state.lastPointerY = e.clientY;
    state.totalDragDist = 0;
    state.velX = 0;
    state.velY = 0;
    if (e.pointerType !== 'touch' && domEl.setPointerCapture) {
      try {
        domEl.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
  };

  const onPointerMove = (e) => {
    if (!state.isDragging) return;
    const dx = e.clientX - state.lastPointerX;
    const dy = e.clientY - state.lastPointerY;
    const totalDx = Math.abs(e.clientX - state.pointerDownX);
    const totalDy = Math.abs(e.clientY - state.pointerDownY);

    // En móvil: si el gesto inicial es claramente vertical, priorizamos el scroll nativo
    if (e.pointerType === 'touch' && !state.isTouchScrollLocked && totalDx + totalDy > 10) {
      if (totalDy > totalDx * 1.15) {
        state.isDragging = false;
        return;
      }
      state.isTouchScrollLocked = true;
    }

    state.totalDragDist += Math.hypot(dx, dy);
    state.rotY += dx * 0.0115;
    state.rotX = Math.max(-0.95, Math.min(0.95, state.rotX + dy * 0.0085));
    state.velY = dx * 0.0065;
    state.velX = dy * 0.0045;

    state.lastPointerX = e.clientX;
    state.lastPointerY = e.clientY;
  };

  const onPointerUp = (e) => {
    if (!state.isDragging) return;
    state.isDragging = false;

    if (e.pointerType !== 'touch' && domEl.releasePointerCapture) {
      try {
        domEl.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }

    // Si apenas hubo arrastre -> se interpreta como clic/tap interactivo
    if (state.totalDragDist < 8) {
      triggerBounceAndSpin();
    }
  };

  domEl.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('pointercancel', onPointerUp, { passive: true });

  // =========================================================================
  // Responsive ResizeObserver + Pausa fuera de viewport (60 FPS garantizados)
  // =========================================================================
  const updateSize = () => {
    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };

  updateSize();
  const resizeObserver = new ResizeObserver(updateSize);
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      state.isVisible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.05 }
  );
  intersectionObserver.observe(container);

  // =========================================================================
  // Bucle de Animación Principal
  // =========================================================================
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    if (!state.isVisible) {
      clock.getDelta(); // Evita saltos de delta al volver a la vista
      return;
    }

    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    // 1. Flotación orgánica sutil
    const floatY = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.45) * 0.14;
    const floatZ = prefersReducedMotion ? 0 : Math.cos(elapsed * 0.9) * 0.04;
    rootGroup.position.y = floatY;
    rootGroup.position.z = floatZ;

    // Sombra sincronizada con la altura de flotación
    const shadowScale = 1 - floatY * 0.25;
    shadowPlane.scale.set(shadowScale, shadowScale, 1);
    shadowPlane.material.opacity = 0.68 - floatY * 0.35;

    // 2. Física de rotación 360° + inercia + retorno suave en inclinación X
    if (!state.isDragging) {
      state.rotY += state.velY;
      state.rotX += state.velX;
      state.velY *= 0.94;
      state.velX *= 0.91;

      // Suave retorno de la inclinación vertical X hacia 0
      state.rotX += (0 - state.rotX) * 0.05;
    }

    const targetTiltX = state.pointerTiltX + state.gyroTiltX;
    const targetTiltY = state.pointerTiltY + state.gyroTiltY;
    const idleSwayY = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.75) * 0.07;

    medallionGroup.rotation.y += (state.rotY + targetTiltY + idleSwayY - medallionGroup.rotation.y) * 0.14;
    medallionGroup.rotation.x += (state.rotX + targetTiltX - medallionGroup.rotation.x) * 0.14;

    // 3. Muelle elástico de escala al hacer clic
    const springK = 140;
    const damping = 10.5;
    const springForce = (1 - state.scale) * springK;
    state.scaleVel += springForce * dt;
    state.scaleVel *= Math.exp(-damping * dt);
    state.scale += state.scaleVel * dt;
    medallionGroup.scale.setScalar(Math.max(0.84, Math.min(1.22, state.scale)));

    // 4. Órbitas y electrones educativos
    if (!prefersReducedMotion) {
      orbitGroup.rotation.y = elapsed * 0.12 + targetTiltY * 0.4;
      orbitGroup.rotation.x = targetTiltX * 0.35;

      electrons.forEach((e) => {
        const angle = elapsed * e.speed * 1.4 + e.phase;
        e.mesh.position.set(Math.cos(angle) * e.radius, Math.sin(angle) * e.radius, 0);
      });

      // Estrellitas ambientales
      ambientSparkles.forEach((s) => {
        const a = s.angle + elapsed * s.speed;
        s.mesh.position.x = Math.cos(a) * s.dist;
        s.mesh.position.z = Math.sin(a) * s.dist * 0.65;
        s.mesh.position.y = s.baseY + Math.sin(elapsed * 1.6 + s.bobOffset) * 0.14;
        s.mesh.rotation.y += dt * 1.4;
        s.mesh.rotation.x += dt * 0.9;
      });
    }

    // 5. Partículas de destello tras clic
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const p = burstParticles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        scene.remove(p.mesh);
        p.mesh.material.dispose();
        burstParticles.splice(i, 1);
        continue;
      }
      p.velocity.y -= 2.4 * dt; // Gravedad suave
      p.mesh.position.addScaledVector(p.velocity, dt);
      p.mesh.rotation.x += p.rotSpeed * dt;
      p.mesh.rotation.y += p.rotSpeed * dt;

      const progress = p.life / p.maxLife;
      const scale = Math.sin((1 - progress) * Math.PI * 0.5) * 1.15;
      p.mesh.scale.setScalar(Math.max(0.001, scale));
      p.mesh.material.opacity = 1 - progress * progress;
    }

    renderer.render(scene, camera);
  }

  animate();

  return {
    triggerSpin: triggerBounceAndSpin,
    reset: resetOrientation,
  };
}

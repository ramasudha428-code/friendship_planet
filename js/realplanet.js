// ============================================================
//   🪐 REAL 3D PLANET ENGINE — FRIENDSHIP PLANET
//   True 3D Interactive WebGL & Procedural Planetary Renderer
// ============================================================

(function () {
  'use strict';

  // ──────────────────────────────────────────
  // §1 PLANETARY CONFIGURATIONS
  // ──────────────────────────────────────────

  const PLANET_CONFIGS = {
    earth: {
      name: 'Earth',
      title: '🌍 Planet Earth (Home World)',
      desc: 'Sector 3-Sol • 1.0 AU',
      atmoColor: 'rgba(0, 247, 255, 0.35)',
      atmoGlow: '0 0 50px rgba(0, 247, 255, 0.45), 0 0 100px rgba(0, 140, 255, 0.2)',
      shockColor: '#00f7ff',
      cloudSpeed: 0.0006,
      rotSpeed: 0.0004,
      tilt: 0.41, // ~23.5 degrees
      hasRings: false,
      hasClouds: true
    },
    mars: {
      name: 'Mars',
      title: '🔴 Planet Mars (The Red Planet)',
      desc: 'Sector 4-Ares • 1.52 AU',
      atmoColor: 'rgba(255, 90, 30, 0.32)',
      atmoGlow: '0 0 50px rgba(255, 80, 20, 0.45), 0 0 90px rgba(180, 40, 10, 0.25)',
      shockColor: '#ff5522',
      cloudSpeed: 0,
      rotSpeed: 0.00038,
      tilt: 0.44, // ~25.2 degrees
      hasRings: false,
      hasClouds: false
    },
    saturn: {
      name: 'Saturn',
      title: '🪐 Planet Saturn (Ring Haven)',
      desc: 'Sector 6-Cronus • 9.58 AU',
      atmoColor: 'rgba(240, 200, 110, 0.3)',
      atmoGlow: '0 0 60px rgba(240, 200, 110, 0.4), 0 0 110px rgba(180, 130, 50, 0.2)',
      shockColor: '#ffd700',
      cloudSpeed: 0,
      rotSpeed: 0.0007,
      tilt: 0.47, // ~26.7 degrees
      hasRings: true,
      hasClouds: false
    },
    moon: {
      name: 'Moon',
      title: '🌕 The Moon (Lunar Tranquility)',
      desc: 'Sector 3-Luna • 384,400 km',
      atmoColor: 'rgba(255, 255, 255, 0.12)',
      atmoGlow: '0 0 35px rgba(255, 255, 255, 0.25)',
      shockColor: '#ffffff',
      cloudSpeed: 0,
      rotSpeed: 0.00015,
      tilt: 0.1,
      hasRings: false,
      hasClouds: false
    },
    cosmic: {
      name: 'Cosmic Core',
      title: '🌌 Friendship Core (Crystal World)',
      desc: 'Sector 7-BFF • Deep Heartspace',
      atmoColor: 'rgba(191, 0, 255, 0.35)',
      atmoGlow: '0 0 60px rgba(191, 0, 255, 0.5), 0 0 110px rgba(0, 247, 255, 0.3)',
      shockColor: '#bf00ff',
      cloudSpeed: 0.0008,
      rotSpeed: 0.0005,
      tilt: 0.3,
      hasRings: false,
      hasClouds: true
    }
  };

  let currentPlanetKey = 'earth';

  // ──────────────────────────────────────────
  // §2 STATE & INTERACTION VARIABLES
  // ──────────────────────────────────────────

  let canvas, ctx;
  let width = 360, height = 360;
  let radius = 135;
  let rotX = 0.2;
  let rotY = 0.0;
  let velX = 0;
  let velY = 0.003;
  let isDragging = false;
  let lastMouseX = 0, lastMouseY = 0;
  let cloudRotY = 0.0;
  let animId = null;

  // Pre-generate procedural terrain maps (equirectangular projection)
  const mapWidth = 512;
  const mapHeight = 256;
  const planetMaps = {};

  // ──────────────────────────────────────────
  // §3 PROCEDURAL TEXTURE GENERATION
  // ──────────────────────────────────────────

  // Simplex-style pseudo noise
  function pseudoNoise(x, y) {
    const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return s - Math.floor(s);
  }

  function smoothNoise(x, y) {
    const i = Math.floor(x);
    const j = Math.floor(y);
    const fx = x - i;
    const fy = y - j;

    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);

    const n00 = pseudoNoise(i, j);
    const n10 = pseudoNoise(i + 1, j);
    const n01 = pseudoNoise(i, j + 1);
    const n11 = pseudoNoise(i + 1, j + 1);

    const nx0 = n00 + sx * (n10 - n00);
    const nx1 = n01 + sx * (n11 - n01);

    return nx0 + sy * (nx1 - nx0);
  }

  function fbm(x, y, octaves = 5) {
    let val = 0;
    let amp = 0.5;
    let freq = 1;
    for (let o = 0; o < octaves; o++) {
      val += smoothNoise(x * freq, y * freq) * amp;
      amp *= 0.5;
      freq *= 2.0;
    }
    return val;
  }

  function generatePlanetTextures() {
    // 1. EARTH
    const earthCanvas = document.createElement('canvas');
    earthCanvas.width = mapWidth;
    earthCanvas.height = mapHeight;
    const eCtx = earthCanvas.getContext('2d');
    const eImg = eCtx.createImageData(mapWidth, mapHeight);

    for (let y = 0; y < mapHeight; y++) {
      const v = y / mapHeight;
      const lat = (v - 0.5) * Math.PI;
      const isPole = Math.abs(lat) > 1.25;

      for (let x = 0; x < mapWidth; x++) {
        const u = x / mapWidth;
        const idx = (y * mapWidth + x) * 4;

        const elevation = fbm(u * 5.0, v * 2.5, 6);
        const detail = fbm(u * 14.0, v * 7.0, 4);

        if (isPole || (Math.abs(lat) > 1.15 && elevation > 0.42)) {
          // Polar Ice Caps
          eImg.data[idx]     = 240 + Math.floor(detail * 15);
          eImg.data[idx + 1] = 245 + Math.floor(detail * 10);
          eImg.data[idx + 2] = 255;
        } else if (elevation > 0.48) {
          // Land / Continents
          if (elevation > 0.65) {
            // Mountain peaks
            eImg.data[idx]     = 180 + Math.floor(detail * 40);
            eImg.data[idx + 1] = 170 + Math.floor(detail * 35);
            eImg.data[idx + 2] = 160 + Math.floor(detail * 30);
          } else if (elevation > 0.55) {
            // Savannas / Plains
            eImg.data[idx]     = 100 + Math.floor(detail * 40);
            eImg.data[idx + 1] = 135 + Math.floor(detail * 30);
            eImg.data[idx + 2] = 50 + Math.floor(detail * 20);
          } else {
            // Lush Rainforests & Coasts
            eImg.data[idx]     = 30 + Math.floor(detail * 30);
            eImg.data[idx + 1] = 110 + Math.floor(detail * 40);
            eImg.data[idx + 2] = 45 + Math.floor(detail * 25);
          }
        } else {
          // Ocean
          const depth = elevation / 0.48;
          eImg.data[idx]     = Math.floor(10 + depth * 15);
          eImg.data[idx + 1] = Math.floor(40 + depth * 55);
          eImg.data[idx + 2] = Math.floor(110 + depth * 80);
        }
        eImg.data[idx + 3] = 255;
      }
    }
    eCtx.putImageData(eImg, 0, 0);
    planetMaps.earth = earthCanvas;

    // 2. CLOUDS (for Earth and Cosmic Core)
    const cloudCanvas = document.createElement('canvas');
    cloudCanvas.width = mapWidth;
    cloudCanvas.height = mapHeight;
    const cCtx = cloudCanvas.getContext('2d');
    const cImg = cCtx.createImageData(mapWidth, mapHeight);

    for (let y = 0; y < mapHeight; y++) {
      const v = y / mapHeight;
      for (let x = 0; x < mapWidth; x++) {
        const u = x / mapWidth;
        const idx = (y * mapWidth + x) * 4;

        // Swirling bands with noise
        const cloudVal = fbm(u * 6.0, v * 3.0, 5);
        const swirl = Math.sin(v * Math.PI * 4.0 + u * 2.0);
        const density = Math.max(0, (cloudVal * 0.7 + swirl * 0.15) - 0.44) * 3.0;
        const alpha = Math.min(240, Math.floor(density * 255));

        cImg.data[idx]     = 255;
        cImg.data[idx + 1] = 255;
        cImg.data[idx + 2] = 255;
        cImg.data[idx + 3] = alpha;
      }
    }
    cCtx.putImageData(cImg, 0, 0);
    planetMaps.clouds = cloudCanvas;

    // 3. MARS
    const marsCanvas = document.createElement('canvas');
    marsCanvas.width = mapWidth;
    marsCanvas.height = mapHeight;
    const mCtx = marsCanvas.getContext('2d');
    const mImg = mCtx.createImageData(mapWidth, mapHeight);

    for (let y = 0; y < mapHeight; y++) {
      const v = y / mapHeight;
      const lat = (v - 0.5) * Math.PI;

      for (let x = 0; x < mapWidth; x++) {
        const u = x / mapWidth;
        const idx = (y * mapWidth + x) * 4;

        const elev = fbm(u * 4.5, v * 2.5, 6);
        const crater = fbm(u * 16.0, v * 8.0, 3);

        if (Math.abs(lat) > 1.35) {
          // Carbon dioxide white polar ice caps
          mImg.data[idx]     = 240;
          mImg.data[idx + 1] = 230;
          mImg.data[idx + 2] = 235;
        } else {
          // Iron oxide dusty desert & canyon shades
          const shade = elev * 0.6 + crater * 0.4;
          mImg.data[idx]     = Math.floor(180 + shade * 65);
          mImg.data[idx + 1] = Math.floor(60 + shade * 50);
          mImg.data[idx + 2] = Math.floor(30 + shade * 30);
        }
        mImg.data[idx + 3] = 255;
      }
    }
    mCtx.putImageData(mImg, 0, 0);
    planetMaps.mars = marsCanvas;

    // 4. SATURN
    const satCanvas = document.createElement('canvas');
    satCanvas.width = mapWidth;
    satCanvas.height = mapHeight;
    const sCtx = satCanvas.getContext('2d');
    const sImg = sCtx.createImageData(mapWidth, mapHeight);

    for (let y = 0; y < mapHeight; y++) {
      const v = y / mapHeight;
      for (let x = 0; x < mapWidth; x++) {
        const u = x / mapWidth;
        const idx = (y * mapWidth + x) * 4;

        // Banded gas stripes with turbulence
        const wave = Math.sin(v * 35.0) * 0.15 + fbm(u * 3.0, v * 12.0, 3) * 0.15;
        const bandVal = (v + wave);

        const r = Math.floor(210 + Math.sin(bandVal * 18.0) * 30);
        const g = Math.floor(180 + Math.sin(bandVal * 18.0) * 25);
        const b = Math.floor(120 + Math.sin(bandVal * 18.0) * 20);

        sImg.data[idx]     = Math.min(255, Math.max(0, r));
        sImg.data[idx + 1] = Math.min(255, Math.max(0, g));
        sImg.data[idx + 2] = Math.min(255, Math.max(0, b));
        sImg.data[idx + 3] = 255;
      }
    }
    sCtx.putImageData(sImg, 0, 0);
    planetMaps.saturn = satCanvas;

    // 5. MOON
    const moonCanvas = document.createElement('canvas');
    moonCanvas.width = mapWidth;
    moonCanvas.height = mapHeight;
    const moCtx = moonCanvas.getContext('2d');
    const moImg = moCtx.createImageData(mapWidth, mapHeight);

    for (let y = 0; y < mapHeight; y++) {
      const v = y / mapHeight;
      for (let x = 0; x < mapWidth; x++) {
        const u = x / mapWidth;
        const idx = (y * mapWidth + x) * 4;

        const maria = fbm(u * 3.0, v * 1.5, 4);
        const craters = fbm(u * 14.0, v * 7.0, 5);

        let gray = 150 + craters * 70;
        if (maria < 0.45) {
          // Lunar Maria (dark plains)
          gray = 70 + craters * 35;
        }

        gray = Math.floor(Math.min(255, Math.max(0, gray)));
        moImg.data[idx]     = gray;
        moImg.data[idx + 1] = gray;
        moImg.data[idx + 2] = gray + 5; // very slight celestial tint
        moImg.data[idx + 3] = 255;
      }
    }
    moCtx.putImageData(moImg, 0, 0);
    planetMaps.moon = moonCanvas;

    // 6. COSMIC CORE
    const cosCanvas = document.createElement('canvas');
    cosCanvas.width = mapWidth;
    cosCanvas.height = mapHeight;
    const coCtx = cosCanvas.getContext('2d');
    const coImg = coCtx.createImageData(mapWidth, mapHeight);

    for (let y = 0; y < mapHeight; y++) {
      const v = y / mapHeight;
      for (let x = 0; x < mapWidth; x++) {
        const u = x / mapWidth;
        const idx = (y * mapWidth + x) * 4;

        const nebula = fbm(u * 4.0, v * 2.0, 5);
        const crystals = fbm(u * 12.0, v * 6.0, 4);

        const r = Math.floor(120 + nebula * 110 + crystals * 25);
        const g = Math.floor(20 + crystals * 60);
        const b = Math.floor(160 + nebula * 95);

        coImg.data[idx]     = Math.min(255, r);
        coImg.data[idx + 1] = Math.min(255, g);
        coImg.data[idx + 2] = Math.min(255, b);
        coImg.data[idx + 3] = 255;
      }
    }
    coCtx.putImageData(coImg, 0, 0);
    planetMaps.cosmic = cosCanvas;
  }

  // ──────────────────────────────────────────
  // §4 3D SPHERICAL RENDERER
  // ──────────────────────────────────────────

  function render3DPlanet() {
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;
    const planet = PLANET_CONFIGS[currentPlanetKey] || PLANET_CONFIGS.earth;
    const surfaceTexture = planetMaps[currentPlanetKey] || planetMaps.earth;
    const cloudTexture = planetMaps.clouds;

    // Sun direction vector (from top-left forward)
    const sunX = -0.6;
    const sunY = -0.5;
    const sunZ = 0.62;
    const sunLen = Math.sqrt(sunX * sunX + sunY * sunY + sunZ * sunZ);
    const lx = sunX / sunLen;
    const ly = sunY / sunLen;
    const lz = sunZ / sunLen;

    // ── DRAW BACK HALF OF SATURN'S RINGS (behind the planet) ──
    if (planet.hasRings) {
      drawSaturnRings(cx, cy, true);
    }

    // Prepare pixel buffer for 3D sphere ray-marching
    const imgData = ctx.createImageData(width, height);
    const data = imgData.data;

    // Grab texture pixels for fast sample lookup
    const sCtx = surfaceTexture.getContext('2d');
    const sPixels = sCtx.getImageData(0, 0, mapWidth, mapHeight).data;

    let cPixels = null;
    if (planet.hasClouds && cloudTexture) {
      cPixels = cloudTexture.getContext('2d').getImageData(0, 0, mapWidth, mapHeight).data;
    }

    const radSq = radius * radius;

    // Rotation matrices
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    // Cloud rotation
    const cosCY = Math.cos(cloudRotY);
    const sinCY = Math.sin(cloudRotY);

    for (let py = 0; py < height; py++) {
      const dy = py - cy;
      const dySq = dy * dy;

      for (let px = 0; px < width; px++) {
        const dx = px - cx;
        const dSq = dx * dx + dySq;

        if (dSq > radSq) continue;

        const dz = Math.sqrt(radSq - dSq);

        // Normalized sphere normal N
        const nx = dx / radius;
        const ny = dy / radius;
        const nz = dz / radius;

        // Apply 3D rotation to normal to get surface coordinates
        // 1. Tilt X
        const ty = ny * cosX - nz * sinX;
        const tz1 = ny * sinX + nz * cosX;
        // 2. Spin Y
        const tx = nx * cosY + tz1 * sinY;
        const tz = -nx * sinY + tz1 * cosY;

        // Spherical mapping (latitude & longitude)
        const lat = Math.asin(Math.max(-1, Math.min(1, ty))); // -PI/2 to PI/2
        const lon = Math.atan2(tx, tz); // -PI to PI

        // UV map coordinates
        const u = (lon / (Math.PI * 2) + 0.5) % 1.0;
        const v = 0.5 - lat / Math.PI;

        const mapX = Math.floor(Math.max(0, Math.min(1, u)) * (mapWidth - 1));
        const mapY = Math.floor(Math.max(0, Math.min(1, v)) * (mapHeight - 1));
        const sIdx = (mapY * mapWidth + mapX) * 4;

        let r = sPixels[sIdx];
        let g = sPixels[sIdx + 1];
        let b = sPixels[sIdx + 2];

        // Cloud blend
        if (cPixels) {
          // Cloud surface coordinates
          const ctx_c = nx * cosCY + tz1 * sinCY;
          const ctz_c = -nx * sinCY + tz1 * cosCY;
          const cLon = Math.atan2(ctx_c, ctz_c);
          const cu = (cLon / (Math.PI * 2) + 0.5) % 1.0;
          const cMapX = Math.floor(Math.max(0, Math.min(1, cu)) * (mapWidth - 1));
          const cIdx = (mapY * mapWidth + cMapX) * 4;
          const cloudAlpha = cPixels[cIdx + 3] / 255;

          if (cloudAlpha > 0) {
            r = r * (1 - cloudAlpha) + cPixels[cIdx] * cloudAlpha;
            g = g * (1 - cloudAlpha) + cPixels[cIdx + 1] * cloudAlpha;
            b = b * (1 - cloudAlpha) + cPixels[cIdx + 2] * cloudAlpha;
          }
        }

        // 3D Directional Lighting (Lambertian)
        const dot = nx * lx + ny * ly + nz * lz;
        const diffuse = Math.max(0.08, dot);

        // Blinn-Phong Specular (Oceans on Earth)
        let spec = 0;
        if (currentPlanetKey === 'earth' && b > g && g > r && dot > 0) {
          const hx = lx;
          const hy = ly;
          const hz = lz + 1.0;
          const hLen = Math.sqrt(hx * hx + hy * hy + hz * hz);
          const nDotH = Math.max(0, (nx * hx + ny * hy + nz * hz) / hLen);
          spec = Math.pow(nDotH, 24) * 0.45;
        }

        // Atmosphere Fresnel Rim
        const fresnel = Math.pow(1 - nz, 3.5);

        // Final illuminated pixel colors
        let finalR = r * diffuse + spec * 255;
        let finalG = g * diffuse + spec * 255;
        let finalB = b * diffuse + spec * 255;

        // 🌟 Twinkling Night City Lights on Earth & Custom worlds!
        if (dot < 0.12 && (currentPlanetKey === 'earth' || currentPlanetKey === 'custom')) {
          const nightFactor = Math.max(0, (0.12 - dot) / 0.6);
          if ((g > 70 || r > 50) && ((mapX * 37 + mapY * 19) % 29 < 4)) {
            finalR += 255 * nightFactor;
            finalG += 215 * nightFactor;
            finalB += 110 * nightFactor;
          }
        }

        // Atmospheric rim tint
        if (currentPlanetKey === 'earth') {
          finalR += fresnel * 0;
          finalG += fresnel * 180;
          finalB += fresnel * 255;
        } else if (currentPlanetKey === 'mars') {
          finalR += fresnel * 255;
          finalG += fresnel * 80;
          finalB += fresnel * 30;
        } else if (currentPlanetKey === 'saturn') {
          finalR += fresnel * 255;
          finalG += fresnel * 210;
          finalB += fresnel * 120;
        } else if (currentPlanetKey === 'cosmic') {
          finalR += fresnel * 220;
          finalG += fresnel * 50;
          finalB += fresnel * 255;
        }

        const outIdx = (py * width + px) * 4;
        data[outIdx]     = Math.min(255, finalR);
        data[outIdx + 1] = Math.min(255, finalG);
        data[outIdx + 2] = Math.min(255, finalB);
        data[outIdx + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);

    // ── DRAW FRONT HALF OF SATURN'S RINGS (in front of planet) ──
    if (planet.hasRings) {
      drawSaturnRings(cx, cy, false);
    }
  }

  // ──────────────────────────────────────────
  // §5 SATURN 3D PLANETARY RINGS
  // ──────────────────────────────────────────

  function drawSaturnRings(cx, cy, backHalfOnly) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(0.38); // Ring inclination angle

    const innerR = radius * 1.25;
    const outerR = radius * 1.70;
    const cassiniR = radius * 1.48;

    // Perspective flatten (rings are viewed at an angle)
    ctx.scale(1.0, 0.28);

    ctx.beginPath();
    if (backHalfOnly) {
      // Draw upper semicircle (behind sphere)
      ctx.arc(0, 0, outerR, Math.PI, 0, false);
      ctx.arc(0, 0, innerR, 0, Math.PI, true);
    } else {
      // Draw lower semicircle (in front of sphere)
      ctx.arc(0, 0, outerR, 0, Math.PI, false);
      ctx.arc(0, 0, innerR, Math.PI, 0, true);
    }
    ctx.closePath();

    // Concentric ring gradient
    const ringGrad = ctx.createRadialGradient(0, 0, innerR, 0, 0, outerR);
    ringGrad.addColorStop(0, 'rgba(180, 140, 80, 0.15)');
    ringGrad.addColorStop(0.2, 'rgba(230, 195, 120, 0.7)');
    ringGrad.addColorStop(0.5, 'rgba(210, 175, 100, 0.85)');
    ringGrad.addColorStop(0.55, 'rgba(10, 5, 20, 0.05)'); // Cassini Division gap!
    ringGrad.addColorStop(0.6, 'rgba(190, 155, 90, 0.65)');
    ringGrad.addColorStop(1, 'rgba(150, 115, 60, 0.0)');

    ctx.fillStyle = ringGrad;
    ctx.fill();
    ctx.restore();
  }

  // ──────────────────────────────────────────
  // §6 ANIMATION & PHYSICS LOOP
  // ──────────────────────────────────────────

  function animate() {
    const planet = PLANET_CONFIGS[currentPlanetKey] || PLANET_CONFIGS.earth;

    if (!isDragging) {
      // Damping on drag velocities
      rotY += velY;
      rotX += velX;
      velX *= 0.94;
      velY = velY * 0.94 + planet.rotSpeed * 0.06; // smoothly return to auto-spin
    }

    cloudRotY += planet.cloudSpeed;

    render3DPlanet();

    // 🛰️ Mini Orbiting Satellite / Moon
    const satAngle = (performance.now() * 0.001);
    const satDistX = radius * 1.35;
    const satDistY = radius * 0.42;
    const sx = (width / 2) + Math.cos(satAngle) * satDistX;
    const sy = (height / 2) + Math.sin(satAngle) * satDistY;

    // Only draw when on front side
    if (Math.sin(satAngle) > -0.2) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#00f7ff';
      ctx.shadowBlur = 10;
      ctx.fill();

      // Satellite antenna sparkle
      ctx.strokeStyle = 'rgba(0, 247, 255, 0.6)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(sx - 8, sy);
      ctx.lineTo(sx + 8, sy);
      ctx.stroke();
      ctx.restore();
    }

    animId = requestAnimationFrame(animate);
  }

  // ──────────────────────────────────────────
  // §7 DRAG & INTERACTION HANDLERS
  // ──────────────────────────────────────────

  function setupInteractions() {
    if (!canvas) return;

    // Mouse Controls
    canvas.addEventListener('mousedown', (e) => {
      isDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      velX = 0;
      velY = 0;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;

      rotY += dx * 0.012;
      rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.012));

      velY = dx * 0.008;
      velX = dy * 0.008;

      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Touch Controls (Mobile)
    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        lastMouseX = e.touches[0].clientX;
        lastMouseY = e.touches[0].clientY;
        velX = 0;
        velY = 0;
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - lastMouseX;
      const dy = e.touches[0].clientY - lastMouseY;

      rotY += dx * 0.014;
      rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.014));

      velY = dx * 0.009;
      velX = dy * 0.009;

      lastMouseX = e.touches[0].clientX;
      lastMouseY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });

    // Shockwave on Planet Click
    canvas.addEventListener('click', triggerPlanetShockwave);
  }

  function triggerPlanetShockwave() {
    const planet = PLANET_CONFIGS[currentPlanetKey] || PLANET_CONFIGS.earth;
    if (typeof playClickSfx === 'function') playClickSfx();

    const wrapper = document.querySelector('.planet-core-wrapper');
    if (!wrapper) return;

    const wave = document.createElement('div');
    wave.className = 'planet-shockwave';
    wave.style.setProperty('--shockwave-color', planet.shockColor);
    wrapper.appendChild(wave);

    if (typeof window.boostVibe === 'function') window.boostVibe(10);
    if (typeof showCustomAlert === 'function') {
      showCustomAlert(`${planet.name} pulses with celestial energy! ✨`, '🪐');
    }

    setTimeout(() => wave.remove(), 900);
  }

  // ──────────────────────────────────────────
  // §8 PLANET SWITCHER API
  // ──────────────────────────────────────────

  function switchRealPlanet(planetKey) {
    if (!PLANET_CONFIGS[planetKey]) return;
    if (typeof playClickSfx === 'function') playClickSfx();

    currentPlanetKey = planetKey;
    const cfg = PLANET_CONFIGS[planetKey];

    // Update Pills Active State
    document.querySelectorAll('.planet-pill').forEach(pill => {
      pill.classList.remove('active');
    });
    const activePill = document.getElementById('pill-' + planetKey);
    if (activePill) activePill.classList.add('active');

    // Update Title Bubble
    const titleBubble = document.getElementById('planetTitleBubble');
    if (titleBubble) {
      titleBubble.textContent = cfg.title;
    }

    // Update Title HUD
    const hudTitle = document.querySelector('.hud-title');
    if (hudTitle) {
      const h1 = hudTitle.querySelector('h1');
      const p = hudTitle.querySelector('p');
      if (h1) h1.textContent = cfg.name;
      if (p) p.textContent = cfg.desc;
    }

    // Update Atmospheric Glow
    const atmo = document.getElementById('planetAtmosphere');
    if (atmo) {
      atmo.style.background = `radial-gradient(circle, ${cfg.atmoColor} 30%, transparent 70%)`;
      atmo.style.boxShadow = cfg.atmoGlow;
    }

    // Trigger Warp Pulse
    triggerPlanetShockwave();

    if (typeof showCustomAlert === 'function') {
      showCustomAlert(`Warped orbit to ${cfg.title}! 🚀`, '🪐');
    }
  }

  // ──────────────────────────────────────────
  // §9 INITIALIZATION
  // ──────────────────────────────────────────

  function initRealPlanet() {
    canvas = document.getElementById('realPlanetCanvas');
    if (!canvas) return;

    ctx = canvas.getContext('2d');
    width = canvas.width || 360;
    height = canvas.height || 360;
    radius = 100;

    generatePlanetTextures();
    setupInteractions();
    switchRealPlanet('earth'); // Default to real Planet Earth

    if (animId) cancelAnimationFrame(animId);
    animate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRealPlanet);
  } else {
    initRealPlanet();
  }

  // Global Exports
  window.switchRealPlanet = switchRealPlanet;
  window.triggerPlanetGlow = triggerPlanetShockwave;
  window.PLANET_CONFIGS = PLANET_CONFIGS;
  window.planetMaps = planetMaps;
  window.fbm = fbm;
  window.registerCustomPlanet = function(key, cfg, mapCanvas) {
    PLANET_CONFIGS[key] = cfg;
    planetMaps[key] = mapCanvas;
  };

  // Restore saved custom planet if present
  try {
    const saved = localStorage.getItem('friendship_custom_planet');
    if (saved && window.generateCustomPlanetTexture) {
      const data = JSON.parse(saved);
      const texture = window.generateCustomPlanetTexture(data);
      window.registerCustomPlanet('custom', data.config, texture);
    }
  } catch(e) {}


})();

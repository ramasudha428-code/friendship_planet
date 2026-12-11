// ============================================================
//   🎆 GRAND SUPERNOVA CELEBRATION & FIREWORKS SPECTACULAR
//   Cinematic 45-Second Orchestrated Cosmic Fireworks Show
// ============================================================

(function () {
    'use strict';

    let canvas, ctx;
    let isShowRunning = false;
    let animId = null;
    let startTime = 0;
    let rockets = [];
    let sparks = [];
    let textParticles = [];
    let letterboxTop, letterboxBottom, bannerEl;

    const SHOW_DURATION = 42000; // 42 seconds of pure grand spectacle

    const FIREWORK_COLORS = [
        '#00f7ff', '#ff007b', '#ffe600', '#00ff9d', '#bf00ff',
        '#ffffff', '#ff6b00', '#ff1493', '#00e5ff', '#ffd700'
    ];

    function initCanvas() {
        if (canvas) return;
        canvas = document.createElement('canvas');
        canvas.id = 'supernovaCanvas';
        canvas.style.cssText = `
            position: fixed;
            top: 0; left: 0;
            width: 100%; height: 100%;
            z-index: 99995;
            pointer-events: none;
            display: none;
        `;
        document.body.appendChild(canvas);
        ctx = canvas.getContext('2d');

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        // Letterbox bars
        letterboxTop = document.createElement('div');
        letterboxTop.className = 'supernova-letterbox';
        letterboxTop.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 0;
            background: #000000; z-index: 99996; pointer-events: none;
            transition: height 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
        `;
        document.body.appendChild(letterboxTop);

        letterboxBottom = document.createElement('div');
        letterboxBottom.className = 'supernova-letterbox';
        letterboxBottom.style.cssText = `
            position: fixed; bottom: 0; left: 0; width: 100%; height: 0;
            background: #000000; z-index: 99996; pointer-events: none;
            transition: height 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
        `;
        document.body.appendChild(letterboxBottom);

        // Banner text overlay
        bannerEl = document.createElement('div');
        bannerEl.id = 'supernovaBanner';
        bannerEl.style.cssText = `
            position: fixed; top: 80px; left: 50%;
            transform: translateX(-50%) scale(0.7);
            color: #ffffff; z-index: 99997; pointer-events: none;
            text-align: center; font-family: 'Outfit', sans-serif;
            opacity: 0; transition: all 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            text-shadow: 0 0 30px #ffe600, 0 0 60px #ff007b;
        `;
        bannerEl.innerHTML = `
            <div style="font-size: 14px; letter-spacing: 5px; text-transform: uppercase; color: #00f7ff; font-weight: 700; margin-bottom: 6px;">CELESTIAL SUPERNOVA SPECTACULAR</div>
            <div style="font-size: 38px; font-weight: 900; background: linear-gradient(45deg, #ffe600, #ff007b, #00f7ff); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">FRIENDS ACROSS THE STARS</div>
        `;
        document.body.appendChild(bannerEl);
    }

    // Audio SFX Synthesis
    function playRocketWhistle() {
        if (!window.AudioContext && !window.webkitAudioContext) return;
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            const actx = new AudioCtx();
            const osc = actx.createOscillator();
            const gain = actx.createGain();

            osc.type = 'sine';
            const now = actx.currentTime;
            osc.frequency.setValueAtTime(350, now);
            osc.frequency.exponentialRampToValueAtTime(1400, now + 1.2);

            gain.gain.setValueAtTime(0.01, now);
            gain.gain.linearRampToValueAtTime(0.15, now + 0.3);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

            osc.connect(gain);
            gain.connect(actx.destination);
            osc.start(now);
            osc.stop(now + 1.2);
        } catch(e) {}
    }

    function playFireworkBoom(isGrand = false) {
        if (!window.AudioContext && !window.webkitAudioContext) return;
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            const actx = new AudioCtx();
            const now = actx.currentTime;

            // Sub-bass thud
            const osc = actx.createOscillator();
            const gain = actx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(isGrand ? 160 : 120, now);
            osc.frequency.exponentialRampToValueAtTime(30, now + (isGrand ? 1.6 : 1.0));

            gain.gain.setValueAtTime(isGrand ? 0.45 : 0.28, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + (isGrand ? 1.6 : 1.0));

            osc.connect(gain);
            gain.connect(actx.destination);
            osc.start(now);
            osc.stop(now + (isGrand ? 1.6 : 1.0));

            // Sizzle noise
            const bufSize = actx.sampleRate * 0.8;
            const buf = actx.createBuffer(1, bufSize, actx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

            const noise = actx.createBufferSource();
            noise.buffer = buf;
            const filter = actx.createBiquadFilter();
            filter.type = 'highpass';
            filter.frequency.value = 1800;

            const nGain = actx.createGain();
            nGain.gain.setValueAtTime(0.12, now);
            nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

            noise.connect(filter);
            filter.connect(nGain);
            nGain.connect(actx.destination);
            noise.start(now + 0.05);
        } catch(e) {}
    }

    // Launch Rocket
    function launchRocket(targetX, targetY, type = 'normal', color = null) {
        const startX = targetX + (Math.random() * 120 - 60);
        const startY = canvas.height + 20;
        const clr = color || FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];

        rockets.push({
            x: startX,
            y: startY,
            targetX,
            targetY,
            color: clr,
            type,
            progress: 0,
            speed: 0.022 + Math.random() * 0.008,
            trail: []
        });

        playRocketWhistle();
    }

    // Explode Rocket into Sparks
    function explode(x, y, color, type = 'normal') {
        playFireworkBoom(type === 'heart' || type === 'supernova');

        if (type === 'heart') {
            // Heart shape burst
            const count = 75;
            for (let i = 0; i < count; i++) {
                const t = (i / count) * Math.PI * 2;
                // Parametric heart curve
                const hx = 16 * Math.pow(Math.sin(t), 3);
                const hy = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
                const speed = 0.35 + Math.random() * 0.08;

                sparks.push({
                    x, y,
                    vx: hx * speed,
                    vy: hy * speed,
                    color: '#ff007b',
                    life: 1.0,
                    decay: 0.012 + Math.random() * 0.006,
                    size: 3.5,
                    sparkle: true
                });
            }
        } else if (type === 'ring') {
            // Saturn ring burst
            const count = 80;
            for (let i = 0; i < count; i++) {
                const angle = (i / count) * Math.PI * 2;
                const spd = 4.5 + Math.random() * 0.6;
                sparks.push({
                    x, y,
                    vx: Math.cos(angle) * spd,
                    vy: Math.sin(angle) * spd * 0.35, // Flattened ring
                    color: '#ffe600',
                    life: 1.0,
                    decay: 0.014,
                    size: 3.0,
                    sparkle: true
                });
            }
            // Inner Core
            for (let i = 0; i < 40; i++) {
                const angle = Math.random() * Math.PI * 2;
                const spd = Math.random() * 3 + 1;
                sparks.push({
                    x, y,
                    vx: Math.cos(angle) * spd,
                    vy: Math.sin(angle) * spd,
                    color: '#00f7ff',
                    life: 1.0,
                    decay: 0.018,
                    size: 3.0,
                    sparkle: false
                });
            }
        } else {
            // Classic Peony & Chrysanthemum burst
            const count = type === 'supernova' ? 140 : 65;
            for (let i = 0; i < count; i++) {
                const angle = Math.random() * Math.PI * 2;
                const spd = Math.random() * (type === 'supernova' ? 8.5 : 5.5) + 1.5;
                sparks.push({
                    x, y,
                    vx: Math.cos(angle) * spd,
                    vy: Math.sin(angle) * spd,
                    color: color,
                    life: 1.0,
                    decay: 0.013 + Math.random() * 0.008,
                    size: type === 'supernova' ? 4.0 : 3.0,
                    sparkle: Math.random() > 0.4
                });
            }
        }
    }

    // Spawn "FRIENDS FOREVER" Stardust Word Burst
    function spawnTextFireworks() {
        const text = "FRIENDS FOREVER";
        const cx = canvas.width / 2;
        const cy = canvas.height * 0.38;

        const offCanvas = document.createElement('canvas');
        offCanvas.width = 650;
        offCanvas.height = 120;
        const octx = offCanvas.getContext('2d');

        octx.font = 'bold 55px Outfit, sans-serif';
        octx.fillStyle = '#ffffff';
        octx.textAlign = 'center';
        octx.textBaseline = 'middle';
        octx.fillText(text, 325, 60);

        const imgData = octx.getImageData(0, 0, 650, 120).data;
        const step = 6;

        for (let y = 0; y < 120; y += step) {
            for (let x = 0; x < 650; x += step) {
                const idx = (y * 650 + x) * 4;
                if (imgData[idx + 3] > 128) {
                    textParticles.push({
                        originX: cx - 325 + x,
                        originY: cy - 60 + y,
                        x: cx + (Math.random() * 200 - 100),
                        y: cy + (Math.random() * 200 - 100),
                        color: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
                        size: 2.8,
                        alpha: 0,
                        life: 0,
                        maxLife: 240
                    });
                }
            }
        }

        if (window.playCelestialHarp) {
            window.playCelestialHarp([523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98]);
        }
    }

    // Main Supernova Animation Loop
    function renderShow(now) {
        if (!isShowRunning) return;
        const elapsed = now - startTime;

        if (elapsed >= SHOW_DURATION) {
            stopGrandSupernovaShow();
            return;
        }

        // Dark trail fade for motion blur
        ctx.fillStyle = 'rgba(3, 1, 11, 0.22)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // ── CHOREOGRAPHY TIMELINE ──────────────────────────
        // 0-6s: Ascending single comet rockets
        if (elapsed < 6000 && Math.random() > 0.94) {
            launchRocket(
                Math.random() * (canvas.width * 0.7) + (canvas.width * 0.15),
                Math.random() * (canvas.height * 0.35) + 120,
                'normal'
            );
        }
        // 6-14s: Vibrant Peony bursts
        else if (elapsed >= 6000 && elapsed < 14000 && Math.random() > 0.88) {
            launchRocket(
                Math.random() * (canvas.width * 0.8) + (canvas.width * 0.1),
                Math.random() * (canvas.height * 0.4) + 100,
                'normal'
            );
        }
        // 14-22s: Heart-shaped Firework Centerpieces
        else if (elapsed >= 14000 && elapsed < 22000 && Math.random() > 0.92) {
            launchRocket(
                (canvas.width / 2) + (Math.random() * 200 - 100),
                canvas.height * 0.32,
                'heart',
                '#ff007b'
            );
        }
        // 22-30s: Saturn Ring bursts
        else if (elapsed >= 22000 && elapsed < 30000 && Math.random() > 0.90) {
            launchRocket(
                Math.random() * (canvas.width * 0.6) + (canvas.width * 0.2),
                Math.random() * (canvas.height * 0.35) + 120,
                'ring',
                '#ffe600'
            );
        }
        // 30s: Spawn "FRIENDS FOREVER" text explosion once
        else if (elapsed >= 30000 && elapsed < 30100 && textParticles.length === 0) {
            spawnTextFireworks();
        }
        // 34-42s: Grand Supernova Finale Barrage!
        else if (elapsed >= 34000 && Math.random() > 0.76) {
            launchRocket(
                Math.random() * canvas.width,
                Math.random() * (canvas.height * 0.5) + 80,
                Math.random() > 0.5 ? 'supernova' : 'normal'
            );
        }

        // ── UPDATE ROCKETS ───────────────────────────────
        for (let i = rockets.length - 1; i >= 0; i--) {
            const r = rockets[i];
            r.progress += r.speed;

            r.x += (r.targetX - r.x) * 0.08;
            r.y += (r.targetY - r.y) * 0.08;

            r.trail.push({ x: r.x, y: r.y, alpha: 1.0 });
            if (r.trail.length > 12) r.trail.shift();

            // Draw rocket head & tail
            ctx.save();
            ctx.strokeStyle = r.color;
            ctx.lineWidth = 3;
            ctx.shadowColor = r.color;
            ctx.shadowBlur = 12;

            ctx.beginPath();
            r.trail.forEach((t, idx) => {
                idx === 0 ? ctx.moveTo(t.x, t.y) : ctx.lineTo(t.x, t.y);
            });
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(r.x, r.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            ctx.restore();

            if (r.progress >= 0.92 || Math.hypot(r.targetX - r.x, r.targetY - r.y) < 25) {
                explode(r.targetX, r.targetY, r.color, r.type);
                rockets.splice(i, 1);
            }
        }

        // ── UPDATE SPARKS ────────────────────────────────
        for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            s.x += s.vx;
            s.y += s.vy;
            s.vy += 0.06; // gravity
            s.vx *= 0.985;
            s.vy *= 0.985;
            s.life -= s.decay;

            if (s.life <= 0) {
                sparks.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = s.life;
            ctx.fillStyle = s.color;
            ctx.shadowColor = s.color;
            ctx.shadowBlur = s.sparkle ? 10 : 4;

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // ── UPDATE TEXT PARTICLES ────────────────────────
        for (let i = textParticles.length - 1; i >= 0; i--) {
            const tp = textParticles[i];
            tp.life++;

            // Converge to origin position
            tp.x += (tp.originX - tp.x) * 0.08;
            tp.y += (tp.originY - tp.y) * 0.08;

            if (tp.life < 40) {
                tp.alpha = Math.min(1, tp.life / 40);
            } else if (tp.life > tp.maxLife - 40) {
                tp.alpha = Math.max(0, (tp.maxLife - tp.life) / 40);
            } else {
                tp.alpha = 1.0;
            }

            if (tp.life >= tp.maxLife) {
                textParticles.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = tp.alpha;
            ctx.fillStyle = tp.color;
            ctx.shadowColor = tp.color;
            ctx.shadowBlur = 8;

            ctx.beginPath();
            ctx.arc(tp.x, tp.y, tp.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        animId = requestAnimationFrame(renderShow);
    }

    // ==========================================
    //   PUBLIC API
    // ==========================================

    window.triggerGrandSupernovaShow = function () {
        if (isShowRunning) return;
        isShowRunning = true;
        initCanvas();

        canvas.style.display = 'block';
        letterboxTop.style.height = '60px';
        letterboxBottom.style.height = '60px';

        bannerEl.style.opacity = '1';
        bannerEl.style.transform = 'translateX(-50%) scale(1)';

        startTime = performance.now();
        rockets = [];
        sparks = [];
        textParticles = [];

        if (typeof showCustomAlert === 'function') {
            showCustomAlert("🎆 GRAND SUPERNOVA CELEBRATION COMMENCED! ✨", "🎉");
        }

        // Summon butterfly storm alongside the show
        if (window.summonButterflySwarm) {
            window.summonButterflySwarm();
            setTimeout(() => { if (window.summonButterflySwarm) window.summonButterflySwarm(); }, 15000);
        }

        if (window.boostVibe) window.boostVibe(50);

        animId = requestAnimationFrame(renderShow);
    };

    window.stopGrandSupernovaShow = function () {
        isShowRunning = false;
        if (animId) cancelAnimationFrame(animId);

        if (letterboxTop) letterboxTop.style.height = '0';
        if (letterboxBottom) letterboxBottom.style.height = '0';
        if (bannerEl) {
            bannerEl.style.opacity = '0';
            bannerEl.style.transform = 'translateX(-50%) scale(0.7)';
        }

        if (canvas) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            canvas.style.display = 'none';
        }

        if (typeof showCustomAlert === 'function') {
            showCustomAlert("✨ Supernova Spectacle Concluded! Friendship shines forever! 💖", "🌟");
        }
    };

    // Hotkey listener: press 'F' to launch fireworks show
    document.addEventListener('keydown', (e) => {
        const tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

        if (e.key.toLowerCase() === 'f') {
            if (isShowRunning) {
                stopGrandSupernovaShow();
            } else {
                triggerGrandSupernovaShow();
            }
        }
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCanvas);
    } else {
        initCanvas();
    }

})();

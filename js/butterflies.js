// ============================================================
//   🦋 3D BIOLUMINESCENT BUTTERFLIES & COSMIC WHISPERS
// ============================================================

(function () {
    'use strict';

    const BUTTERFLY_SPECIES = [
        {
            name: 'Cyan Morpho',
            glow: '#00f7ff',
            gradient: 'linear-gradient(135deg, #00f7ff, #0051ff)',
            speed: '0.14s',
            scale: 1.0
        },
        {
            name: 'Nebula Swallowtail',
            glow: '#ff007b',
            gradient: 'linear-gradient(135deg, #ff007b, #ff7700)',
            speed: '0.12s',
            scale: 0.95
        },
        {
            name: 'Aurora Emerald',
            glow: '#00ff9d',
            gradient: 'linear-gradient(135deg, #00ff9d, #00bfff)',
            speed: '0.16s',
            scale: 1.05
        },
        {
            name: 'Amethyst Queen',
            glow: '#bf00ff',
            gradient: 'linear-gradient(135deg, #bf00ff, #ff00a0)',
            speed: '0.13s',
            scale: 1.0
        },
        {
            name: 'Solar Phoenix',
            glow: '#ffe600',
            gradient: 'linear-gradient(135deg, #ffe600, #ff4500)',
            speed: '0.15s',
            scale: 1.1
        }
    ];

    const FRIENDSHIP_WHISPERS = [
        "Friends are the stars that guide us through deep space. ✨",
        "Your laughter is my favorite frequency in the cosmos! 🛸",
        "Across 100 billion galaxies, you are my favorite human. 💫",
        "Good friends are like stars: always illuminating your world. 🌟",
        "With you by my side, every planet feels like home. 🌍",
        "Co-piloting this journey with you is the adventure of a lifetime! 🚀",
        "No matter the distance, true friendship bends space and time. ⏳",
        "You make this entire universe a million times brighter! 💖",
        "A single conversation with you can terraform my whole day. 🌸",
        "Best friends forever — in this galaxy and every parallel one! 🌌"
    ];

    let butterflies = [];
    let caughtCount = 0;
    let animFrame = null;
    let isSpawningSwarm = false;
    let mouseX = -500, mouseY = -500;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Helper: Play celestial chime if available
    function playChime() {
        if (window.playSynthChime) {
            window.playSynthChime(660 + Math.random() * 400);
        } else if (typeof playClickSfx === 'function') {
            playClickSfx();
        }
    }

    // Helper: Create butterfly DOM element
    function createButterflyElement(spec) {
        const el = document.createElement('div');
        el.className = 'cosmic-butterfly';
        el.style.setProperty('--bf-glow', spec.glow);
        el.style.setProperty('--bf-gradient', spec.gradient);
        el.style.setProperty('--bf-speed', spec.speed);

        el.innerHTML = `
            <div class="bf-antennae"></div>
            <div class="bf-wing bf-wing-left"></div>
            <div class="bf-wing bf-wing-right"></div>
            <div class="bf-body"></div>
        `;

        return el;
    }

    // Spawn a single butterfly with autonomous flight state
    function spawnButterfly(startX, startY, spec = null) {
        const container = document.getElementById('butterflyContainer');
        if (!container) return null;

        const species = spec || BUTTERFLY_SPECIES[Math.floor(Math.random() * BUTTERFLY_SPECIES.length)];
        const el = createButterflyElement(species);

        const x = startX !== undefined ? startX : Math.random() * (window.innerWidth - 60) + 30;
        const y = startY !== undefined ? startY : Math.random() * (window.innerHeight - 100) + 50;

        container.appendChild(el);

        const bf = {
            el,
            species,
            x,
            y,
            targetX: Math.random() * (window.innerWidth - 80) + 40,
            targetY: Math.random() * (window.innerHeight - 120) + 60,
            angle: Math.random() * Math.PI * 2,
            targetAngle: 0,
            speed: Math.random() * 1.5 + 1.2,
            scale: species.scale,
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: Math.random() * 0.08 + 0.04,
            life: 0,
            caught: false,
            lastStardust: 0
        };

        // Click interaction: Catch butterfly!
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            catchButterfly(bf, e);
        });

        butterflies.push(bf);
        updateBadge();
        return bf;
    }

    // Handle clicking/catching a butterfly
    function catchButterfly(bf, event) {
        if (bf.caught) return;
        bf.caught = true;

        playChime();
        caughtCount++;
        updateBadge();

        // 360 Spin & Glow
        bf.el.style.transition = 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.6s';
        bf.el.style.transform = `translate3d(${bf.x}px, ${bf.y}px, 0) scale(1.6) rotate(360deg)`;
        bf.el.style.filter = 'drop-shadow(0 0 25px #ffffff) drop-shadow(0 0 40px ' + bf.species.glow + ')';

        // Stardust explosion
        spawnStardustExplosion(bf.x + 16, bf.y + 13, bf.species.glow);

        // Friendship Whisper bubble
        const whisper = FRIENDSHIP_WHISPERS[Math.floor(Math.random() * FRIENDSHIP_WHISPERS.length)];
        showWhisperBubble(bf.x + 16, bf.y, whisper, bf.species.glow);

        // Boost friendship vibe
        if (window.boostVibe) {
            window.boostVibe(25);
        }

        // Star reward check (catch 3 butterflies for bonus star!)
        if (caughtCount >= 3 && !window.butterflyStarAwarded) {
            window.butterflyStarAwarded = true;
            if (typeof collectStar === 'function') {
                collectStar('butterfly', {
                    clientX: bf.x + 16,
                    clientY: bf.y + 13
                });
                setTimeout(() => {
                    if (typeof showCustomAlert === 'function') {
                        showCustomAlert("⭐ Cosmic Butterfly Master: Friendship Star Earned!", "🦋");
                    }
                }, 800);
            }
        }

        // Fly away gently into the starry sky after whisper
        setTimeout(() => {
            bf.el.style.transition = 'transform 1.4s ease-in, opacity 1.4s ease-out';
            bf.el.style.transform = `translate3d(${bf.x + (Math.random() * 200 - 100)}px, ${-100}px, 0) scale(0.2) rotate(${Math.random() * 720}deg)`;
            bf.el.style.opacity = '0';

            setTimeout(() => {
                if (bf.el && bf.el.parentNode) bf.el.remove();
                butterflies = butterflies.filter(b => b !== bf);
                updateBadge();

                // Maintain at least 3 ambient butterflies in planet view
                checkAmbientCount();
            }, 1400);
        }, 1800);
    }

    // Display floating speech bubble with friendship whisper
    function showWhisperBubble(x, y, text, glowColor) {
        const bubble = document.createElement('div');
        bubble.className = 'butterfly-whisper-bubble';
        bubble.style.cssText = `
            position: fixed;
            left: ${Math.min(Math.max(20, x - 120), window.innerWidth - 260)}px;
            top: ${Math.max(30, y - 60)}px;
            z-index: 9999;
            background: rgba(10, 4, 36, 0.88);
            backdrop-filter: blur(12px);
            border: 1px solid ${glowColor};
            box-shadow: 0 0 25px ${glowColor}66, 0 10px 30px rgba(0,0,0,0.6);
            color: #ffffff;
            font-size: 13px;
            font-weight: 600;
            line-height: 1.4;
            padding: 10px 16px;
            border-radius: 18px;
            pointer-events: none;
            max-width: 250px;
            text-align: center;
            opacity: 0;
            transform: translateY(10px) scale(0.85);
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        `;

        bubble.innerHTML = `<span style="color:${glowColor}; font-size:15px; margin-right:4px;">🦋</span> ${text}`;
        document.body.appendChild(bubble);

        requestAnimationFrame(() => {
            bubble.style.opacity = '1';
            bubble.style.transform = 'translateY(0) scale(1)';
        });

        setTimeout(() => {
            bubble.style.opacity = '0';
            bubble.style.transform = 'translateY(-15px) scale(0.9)';
            setTimeout(() => bubble.remove(), 400);
        }, 3200);
    }

    // Stardust burst particles
    function spawnStardustExplosion(x, y, color) {
        const count = 16;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'butterfly-stardust';
            p.style.setProperty('--spark-color', color);
            p.style.left = x + 'px';
            p.style.top = y + 'px';

            const angle = (i / count) * Math.PI * 2 + (Math.random() * 0.4);
            const dist = Math.random() * 60 + 20;
            const vx = Math.cos(angle) * dist;
            const vy = Math.sin(angle) * dist;

            p.style.transition = 'transform 0.8s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 0.8s ease-out';
            document.body.appendChild(p);

            requestAnimationFrame(() => {
                p.style.transform = `translate(${vx}px, ${vy}px) scale(${Math.random() * 1.5 + 0.5})`;
                p.style.opacity = '0';
            });

            setTimeout(() => p.remove(), 850);
        }
    }

    // Drop trail stardust while flying
    function dropStardust(x, y, color) {
        const p = document.createElement('div');
        p.className = 'butterfly-stardust';
        p.style.setProperty('--spark-color', color);
        p.style.left = (x + 14 + (Math.random() * 6 - 3)) + 'px';
        p.style.top = (y + 12 + (Math.random() * 6 - 3)) + 'px';
        document.body.appendChild(p);

        setTimeout(() => p.remove(), 850);
    }

    // Update HUD butterfly counter badge
    function updateBadge() {
        const badge = document.getElementById('butterflyCountBadge');
        if (badge) {
            badge.textContent = butterflies.length;
        }
    }

    // Maintain 5 ambient butterflies at all times across all screens
    function checkAmbientCount() {
        if (butterflies.length < 5) {
            spawnButterfly();
        }
    }

    // Main animation loop for organic flight
    function animateButterflies(timestamp) {
        const w = window.innerWidth;
        const h = window.innerHeight;

        for (let i = 0; i < butterflies.length; i++) {
            const bf = butterflies[i];
            if (bf.caught) continue;

            bf.life++;
            bf.wobble += bf.wobbleSpeed;

            // Check distance to mouse cursor for playful curiosity
            const distToMouse = Math.hypot(mouseX - bf.x, mouseY - bf.y);
            const isNearMouse = distToMouse < 160 && mouseX > 0;

            let targetX = bf.targetX;
            let targetY = bf.targetY;

            if (isNearMouse) {
                // Playfully spiral around mouse
                const orbitAngle = (bf.life * 0.04) + (i * 1.2);
                targetX = mouseX + Math.cos(orbitAngle) * 70;
                targetY = mouseY + Math.sin(orbitAngle) * 60;
            }

            // Distance to target
            const dx = targetX - bf.x;
            const dy = targetY - bf.y;
            const dist = Math.hypot(dx, dy);

            // Reached target: pick new random destination
            if (!isNearMouse && (dist < 50 || bf.life % 220 === 0)) {
                // Spread across full screen
                const cx = w / 2;
                const cy = h / 2;
                const bias = Math.random() > 0.35;
                if (bias) {
                    const angle = Math.random() * Math.PI * 2;
                    const radius = Math.random() * 260 + 60;
                    bf.targetX = cx + Math.cos(angle) * radius;
                    bf.targetY = cy + Math.sin(angle) * radius;
                } else {
                    bf.targetX = Math.random() * (w - 100) + 50;
                    bf.targetY = Math.random() * (h - 140) + 70;
                }
            }

            // Desired heading
            const desiredAngle = Math.atan2(dy, dx);
            let diff = desiredAngle - bf.angle;
            while (diff < -Math.PI) diff += Math.PI * 2;
            while (diff > Math.PI) diff -= Math.PI * 2;
            bf.angle += diff * (isNearMouse ? 0.08 : 0.05);

            // Wobble sine wave for natural flutter
            const flutterOffset = Math.sin(bf.wobble) * 2.0;
            const curSpeed = isNearMouse ? bf.speed * 1.3 : bf.speed;
            bf.x += Math.cos(bf.angle) * curSpeed + Math.cos(bf.angle + Math.PI / 2) * flutterOffset;
            bf.y += Math.sin(bf.angle) * curSpeed + Math.sin(bf.angle + Math.PI / 2) * flutterOffset;

            // Keep within bounds
            if (bf.x < 10) bf.x = 10;
            if (bf.x > w - 40) bf.x = w - 40;
            if (bf.y < 30) bf.y = 30;
            if (bf.y > h - 50) bf.y = h - 50;

            // Wing roll angle based on turn
            const roll = diff * 35;
            const deg = (bf.angle * 180 / Math.PI) + 90; // Face forward

            bf.el.style.transform = `translate3d(${bf.x}px, ${bf.y}px, 0) scale(${bf.scale}) rotateZ(${deg}deg) rotateX(${roll}deg)`;

            // Trail stardust occasionally (more when near cursor)
            const stardustRate = isNearMouse ? 100 : 180;
            if (timestamp - bf.lastStardust > stardustRate && Math.random() > 0.4) {
                bf.lastStardust = timestamp;
                dropStardust(bf.x, bf.y, bf.species.glow);
            }
        }

        // Keep ambient population steady
        if (butterflies.length < 5 && Math.random() > 0.98) {
            checkAmbientCount();
        }

        animFrame = requestAnimationFrame(animateButterflies);
    }

    // ==========================================
    //   PUBLIC API
    // ==========================================

    // Summon Butterfly Swarm (Triggered by HUD button or keypress 'B')
    window.summonButterflySwarm = function () {
        if (isSpawningSwarm) return;
        isSpawningSwarm = true;

        playChime();

        if (typeof showCustomAlert === 'function') {
            showCustomAlert("🦋 Cosmic Butterfly Swarm Summoned! Tap them for whispers! ✨", "💫");
        }

        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;

        const count = 10;
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const spec = BUTTERFLY_SPECIES[i % BUTTERFLY_SPECIES.length];
                const angle = (i / count) * Math.PI * 2;
                const dist = 40 + Math.random() * 40;
                const x = cx + Math.cos(angle) * dist;
                const y = cy + Math.sin(angle) * dist;

                const bf = spawnButterfly(x, y, spec);
                if (bf) {
                    bf.speed = Math.random() * 2.2 + 1.8;
                }
            }, i * 90);
        }

        setTimeout(() => {
            isSpawningSwarm = false;
        }, 1200);

        if (window.boostVibe) {
            window.boostVibe(20);
        }
    };

    // Auto-init: Spawn butterflies immediately on startup!
    function initButterflySystem() {
        // Spawn 6 initial ambient butterflies right away
        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                spawnButterfly();
            }, i * 250);
        }

        requestAnimationFrame(animateButterflies);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initButterflySystem);
    } else {
        initButterflySystem();
    }

})();

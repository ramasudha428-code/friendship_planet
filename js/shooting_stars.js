// ============================================================
//   🌠 INTERACTIVE SHOOTING STARS & METEOR SHOWER SYSTEM
// ============================================================

(function () {
    'use strict';

    let meteorTimer = null;
    let isShowerActive = false;

    // Palette of vibrant cosmic meteor colors
    const METEOR_PALETTES = [
        { head: '#00f7ff', tail: 'rgba(0, 247, 255, 0.8)', glow: '#00f7ff' },
        { head: '#ffe600', tail: 'rgba(255, 230, 0, 0.8)', glow: '#ffe600' },
        { head: '#ff007b', tail: 'rgba(255, 0, 123, 0.8)', glow: '#ff007b' },
        { head: '#00ff9d', tail: 'rgba(0, 255, 157, 0.8)', glow: '#00ff9d' },
        { head: '#bf00ff', tail: 'rgba(191, 0, 255, 0.8)', glow: '#bf00ff' },
        { head: '#ffffff', tail: 'rgba(255, 255, 255, 0.9)', glow: '#ffffff' }
    ];

    // Spawn an interactive shooting star
    function spawnShootingStar(customOpts = {}) {
        const planet = document.getElementById('planet');
        if (!planet || planet.style.display === 'none') return;

        const palette = customOpts.palette || METEOR_PALETTES[Math.floor(Math.random() * METEOR_PALETTES.length)];
        const startX = customOpts.x !== undefined ? customOpts.x : Math.random() * (window.innerWidth * 0.8);
        const startY = customOpts.y !== undefined ? customOpts.y : Math.random() * (window.innerHeight * 0.35);

        const angle = customOpts.angle !== undefined ? customOpts.angle : (Math.PI / 4) + (Math.random() * 0.3 - 0.15); // ~45 deg
        const distance = customOpts.dist || (Math.random() * 350 + 250);
        const duration = customOpts.duration || (Math.random() * 900 + 800);

        const targetX = startX + Math.cos(angle) * distance;
        const targetY = startY + Math.sin(angle) * distance;

        // Create meteor DOM element
        const meteor = document.createElement('div');
        meteor.className = 'interactive-shooting-star';
        meteor.title = '✨ Click to catch wish!';
        meteor.style.cssText = `
            position: fixed;
            left: ${startX}px;
            top: ${startY}px;
            width: 140px;
            height: 3px;
            background: linear-gradient(90deg, ${palette.head}, ${palette.tail}, transparent);
            border-radius: 50% 0 0 50%;
            transform-origin: left center;
            transform: rotate(${angle}rad) scaleX(0.2);
            filter: drop-shadow(0 0 8px ${palette.glow});
            pointer-events: auto;
            cursor: pointer;
            z-index: 15;
            opacity: 0;
            transition: none;
        `;

        // Head glowing star core
        const head = document.createElement('div');
        head.style.cssText = `
            position: absolute;
            left: 0;
            top: -3px;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #ffffff;
            box-shadow: 0 0 12px #ffffff, 0 0 20px ${palette.glow};
        `;
        meteor.appendChild(head);
        document.body.appendChild(meteor);

        let caught = false;

        // Catch meteor interaction!
        meteor.addEventListener('click', (e) => {
            e.stopPropagation();
            if (caught) return;
            caught = true;

            // Celestial chime
            if (window.playSynthChime) {
                window.playSynthChime(1046.50 + Math.random() * 300, 1.8);
            } else if (typeof playClickSfx === 'function') {
                playClickSfx();
            }

            // Explosion coordinates
            const rect = meteor.getBoundingClientRect();
            const cx = rect.left + 10;
            const cy = rect.top + 5;

            spawnMeteorBurst(cx, cy, palette.glow);
            meteor.remove();

            if (typeof showCustomAlert === 'function') {
                showCustomAlert("🌠 Shooting Star Caught! Cosmic Wish Granted! ⭐", "✨");
            }

            if (window.boostVibe) {
                window.boostVibe(30);
            }
        });

        // Stereo pan sound effect
        if (window.playShootingStarSwoosh && Math.random() > 0.4) {
            const pan = (startX / window.innerWidth) * 2 - 1;
            window.playShootingStarSwoosh(pan);
        }

        // Animate flight using requestAnimationFrame
        const startTime = performance.now();

        function step(now) {
            if (caught) return;
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);

            if (progress >= 1) {
                meteor.remove();
                return;
            }

            // Fade in then out
            let opacity = 1;
            if (progress < 0.2) {
                opacity = progress / 0.2;
            } else if (progress > 0.7) {
                opacity = (1 - progress) / 0.3;
            }

            const curX = startX + (targetX - startX) * progress;
            const curY = startY + (targetY - startY) * progress;
            const scale = progress < 0.3 ? progress / 0.3 : 1;

            meteor.style.left = curX + 'px';
            meteor.style.top = curY + 'px';
            meteor.style.opacity = opacity;
            meteor.style.transform = `rotate(${angle}rad) scaleX(${scale})`;

            // Occasional sparkling tail particle
            if (Math.random() > 0.6) {
                dropTailSpark(curX, curY, palette.glow);
            }

            requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
    }

    // Sparkle trail dot
    function dropTailSpark(x, y, color) {
        const p = document.createElement('div');
        p.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 3px;
            height: 3px;
            border-radius: 50%;
            background: #ffffff;
            box-shadow: 0 0 6px ${color};
            pointer-events: none;
            z-index: 14;
            opacity: 0.9;
            transition: all 0.6s ease-out;
        `;
        document.body.appendChild(p);
        requestAnimationFrame(() => {
            p.style.opacity = '0';
            p.style.transform = `translate(${Math.random() * 10 - 5}px, ${Math.random() * 10 - 5}px) scale(0.2)`;
        });
        setTimeout(() => p.remove(), 600);
    }

    // Exploding star burst upon catch
    function spawnMeteorBurst(x, y, color) {
        const count = 18;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.innerHTML = Math.random() > 0.5 ? "⭐" : "✨";
            p.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                font-size: ${Math.floor(Math.random() * 14 + 12)}px;
                pointer-events: none;
                z-index: 9999;
                text-shadow: 0 0 12px ${color};
                transform: translate(-50%, -50%) scale(1);
                transition: transform 0.85s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 0.85s ease-out;
                opacity: 1;
            `;
            document.body.appendChild(p);

            const angle = (i / count) * Math.PI * 2 + (Math.random() * 0.4);
            const dist = Math.random() * 80 + 30;
            const vx = Math.cos(angle) * dist;
            const vy = Math.sin(angle) * dist;

            requestAnimationFrame(() => {
                p.style.transform = `translate(calc(-50% + ${vx}px), calc(-50% + ${vy}px)) scale(0.3)`;
                p.style.opacity = '0';
            });

            setTimeout(() => p.remove(), 900);
        }
    }

    // ==========================================
    //   PUBLIC API: METEOR SHOWER
    // ==========================================

    window.triggerMeteorShower = function (count = 22) {
        if (isShowerActive) return;
        isShowerActive = true;

        if (typeof showCustomAlert === 'function') {
            showCustomAlert("🌠 Spectacular Meteor Shower Incoming! Click falling stars! ✨", "💫");
        }

        if (window.playCelestialHarp) {
            window.playCelestialHarp([440, 554.37, 659.25, 880, 1108.73, 1318.51]);
        }

        let spawned = 0;
        const interval = setInterval(() => {
            spawnShootingStar({
                x: Math.random() * (window.innerWidth * 0.85),
                y: Math.random() * (window.innerHeight * 0.4),
                duration: Math.random() * 700 + 600,
                dist: Math.random() * 400 + 200
            });
            spawned++;
            if (spawned >= count) {
                clearInterval(interval);
                setTimeout(() => { isShowerActive = false; }, 2000);
            }
        }, 130);

        if (window.boostVibe) {
            window.boostVibe(35);
        }
    };

    // Auto-schedule occasional shooting stars in the background
    function scheduleAmbientMeteors() {
        function tick() {
            const planet = document.getElementById('planet');
            const isVisible = planet && planet.style.display !== 'none';
            if (isVisible && !isShowerActive) {
                spawnShootingStar();
            }
            const nextDelay = Math.random() * 12000 + 10000; // 10-22 seconds
            meteorTimer = setTimeout(tick, nextDelay);
        }
        tick();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', scheduleAmbientMeteors);
    } else {
        scheduleAmbientMeteors();
    }

})();

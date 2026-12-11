// ============================================================
//   🌌 DEEP GALAXY MAP & INTERSTELLAR SECTOR TELEPORTATION
// ============================================================

(function () {
    'use strict';

    let mapCanvas, mCtx;
    let animId = null;
    let galaxyAngle = 0;
    let selectedSector = null;
    let hoveredSector = null;

    const SECTORS = [
        {
            id: 'alpha-amicitia',
            name: 'Alpha Amicitia',
            code: 'SEC-0-BFF',
            dist: '0 LY (Home)',
            color: '#00f7ff',
            coreColor: '#ffffff',
            desc: 'The primordial birthplace star where your paths first converged. Radiates unconditional friendship and endless loyalty.',
            quote: '“True friendship is one mind in two celestial bodies.”',
            posRadius: 0.18,
            posAngle: 0.4
        },
        {
            id: 'heart-cosmos',
            name: 'Heart of Cosmos',
            code: 'SEC-7-LOVE',
            dist: '3,420 LY',
            color: '#ff007b',
            coreColor: '#ff99cc',
            desc: 'A supermassive pulsar pulsating at 120 beats per minute, forged entirely from heart-to-heart secrets and shared kindness.',
            quote: '“Distance means so little when someone means so much.”',
            posRadius: 0.38,
            posAngle: 2.1
        },
        {
            id: 'laughter-cluster',
            name: 'Laughter Supercluster',
            code: 'SEC-42-LOL',
            dist: '8,910 LY',
            color: '#ffe600',
            coreColor: '#fff59d',
            desc: 'A vibrant stellar kindergarten crackling with inside jokes, silly memories, and uncontrollable giggles.',
            quote: '“A day without laughter with you is a day lost in the void.”',
            posRadius: 0.58,
            posAngle: 4.2
        },
        {
            id: 'midnight-tea',
            name: 'Midnight Tea Nebula',
            code: 'SEC-3-AM',
            dist: '14,200 LY',
            color: '#bf00ff',
            coreColor: '#e1bee7',
            desc: 'A serene violet nebula where time stops during endless 3 AM conversations, advice, and quiet solace.',
            quote: '“Under the quiet stars, our voices echo forever.”',
            posRadius: 0.72,
            posAngle: 0.95
        },
        {
            id: 'citadel-moments',
            name: 'Citadel of Moments',
            code: 'SEC-9-MEM',
            dist: '22,500 LY',
            color: '#00ff9d',
            coreColor: '#b9f6ca',
            desc: 'Ancient crystalline rings orbiting a radiant sapphire star, preserving every polaroid photograph and shared memory.',
            quote: '“We didn’t realize we were making memories, we just knew we were having fun.”',
            posRadius: 0.82,
            posAngle: 3.3
        },
        {
            id: 'future-horizons',
            name: 'Future Horizons',
            code: 'SEC-∞-BEYOND',
            dist: '99,999 LY',
            color: '#ff6b00',
            coreColor: '#ffe0b2',
            desc: 'Uncharted stellar frontier brimming with adventures not yet lived, dreams waiting to unfold, and infinite tomorrows.',
            quote: '“The best part of the journey is who you travel the stars with.”',
            posRadius: 0.92,
            posAngle: 5.4
        }
    ];

    function initCanvas() {
        mapCanvas = document.getElementById('galaxyMapCanvas');
        if (!mapCanvas) return;
        mCtx = mapCanvas.getContext('2d');

        function resize() {
            const container = mapCanvas.parentElement;
            if (!container) return;
            mapCanvas.width = container.clientWidth || 700;
            mapCanvas.height = 480;
        }
        resize();
        window.addEventListener('resize', resize);

        // Click detection
        mapCanvas.addEventListener('click', onCanvasClick);
        mapCanvas.addEventListener('mousemove', onCanvasMouseMove);
        mapCanvas.addEventListener('mouseleave', () => {
            hoveredSector = null;
        });

        // Set default selection
        selectedSector = SECTORS[0];
        updateSectorCard(selectedSector);
    }

    function getSectorCoords(sec, W, H) {
        const cx = W / 2;
        const cy = H / 2;
        const maxR = Math.min(W, H) * 0.44;
        const r = sec.posRadius * maxR;
        const currentAng = sec.posAngle + galaxyAngle;
        return {
            x: cx + Math.cos(currentAng) * r,
            y: cy + Math.sin(currentAng) * (r * 0.72) // slight perspective tilt
        };
    }

    function onCanvasMouseMove(e) {
        if (!mapCanvas) return;
        const rect = mapCanvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;

        const W = mapCanvas.width;
        const H = mapCanvas.height;
        let found = null;

        for (const sec of SECTORS) {
            const pos = getSectorCoords(sec, W, H);
            const dist = Math.hypot(mx - pos.x, my - pos.y);
            if (dist <= 22) {
                found = sec;
                break;
            }
        }

        if (found !== hoveredSector) {
            hoveredSector = found;
            mapCanvas.style.cursor = hoveredSector ? 'pointer' : 'default';
        }
    }

    function onCanvasClick(e) {
        if (!mapCanvas) return;
        const rect = mapCanvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;

        const W = mapCanvas.width;
        const H = mapCanvas.height;

        for (const sec of SECTORS) {
            const pos = getSectorCoords(sec, W, H);
            const dist = Math.hypot(mx - pos.x, my - pos.y);
            if (dist <= 24) {
                selectSector(sec);
                return;
            }
        }
    }

    function selectSector(sec) {
        selectedSector = sec;
        updateSectorCard(sec);
        if (window.playCelestialChime) {
            window.playCelestialChime(520, 'sine', 0.8);
        }
    }

    function updateSectorCard(sec) {
        const nameEl = document.getElementById('galaxySectorName');
        const codeEl = document.getElementById('galaxySectorCode');
        const distEl = document.getElementById('galaxySectorDist');
        const descEl = document.getElementById('galaxySectorDesc');
        const quoteEl = document.getElementById('galaxySectorQuote');
        const warpBtn = document.getElementById('galaxyWarpBtn');

        if (nameEl) nameEl.textContent = sec.name;
        if (codeEl) codeEl.textContent = sec.code;
        if (distEl) distEl.textContent = sec.dist;
        if (descEl) descEl.textContent = sec.desc;
        if (quoteEl) quoteEl.textContent = sec.quote;

        if (warpBtn) {
            warpBtn.style.background = `linear-gradient(135deg, ${sec.color}, #bf00ff)`;
            warpBtn.style.boxShadow = `0 4px 20px ${sec.color}66`;
        }
    }

    function drawGalaxy() {
        if (!mCtx || !mapCanvas) return;
        const W = mapCanvas.width;
        const H = mapCanvas.height;
        const cx = W / 2;
        const cy = H / 2;

        // Clear with fade trail
        mCtx.fillStyle = 'rgba(5, 2, 18, 0.9)';
        mCtx.fillRect(0, 0, W, H);

        // Core supermassive glow
        const coreGlow = mCtx.createRadialGradient(cx, cy, 2, cx, cy, 140);
        coreGlow.addColorStop(0, 'rgba(255, 240, 200, 0.9)');
        coreGlow.addColorStop(0.2, 'rgba(191, 0, 255, 0.45)');
        coreGlow.addColorStop(0.5, 'rgba(0, 247, 255, 0.2)');
        coreGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        mCtx.fillStyle = coreGlow;
        mCtx.beginPath();
        mCtx.arc(cx, cy, 140, 0, Math.PI * 2);
        mCtx.fill();

        // Draw spiral arms (4 major arms)
        const arms = 4;
        const stepsPerArm = 180;
        const maxDist = Math.min(W, H) * 0.46;

        for (let a = 0; a < arms; a++) {
            const armOffset = (a * (Math.PI * 2)) / arms;
            for (let i = 0; i < stepsPerArm; i++) {
                const prog = i / stepsPerArm;
                const r = prog * maxDist;
                const theta = armOffset + prog * 4.8 + galaxyAngle;

                // Elliptical perspective
                const px = cx + Math.cos(theta) * r + (Math.sin(i * 123) * 12 * prog);
                const py = cy + Math.sin(theta) * (r * 0.72) + (Math.cos(i * 321) * 8 * prog);

                // Arm color modulation
                const hue = (a * 90 + prog * 120) % 360;
                mCtx.fillStyle = `hsla(${hue}, 85%, 70%, ${0.25 + 0.65 * (1 - prog * 0.5)})`;
                const size = 1.2 + (1 - prog) * 2.2;
                mCtx.fillRect(px, py, size, size);
            }
        }

        // Draw orbit guide rings
        mCtx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        mCtx.lineWidth = 1;
        mCtx.setLineDash([4, 6]);
        [0.2, 0.4, 0.6, 0.8, 0.95].forEach(scale => {
            mCtx.beginPath();
            mCtx.ellipse(cx, cy, maxDist * scale, maxDist * scale * 0.72, 0, 0, Math.PI * 2);
            mCtx.stroke();
        });
        mCtx.setLineDash([]);

        // Draw sectors
        SECTORS.forEach(sec => {
            const pos = getSectorCoords(sec, W, H);
            const isSel = selectedSector && selectedSector.id === sec.id;
            const isHov = hoveredSector && hoveredSector.id === sec.id;

            // Target ring if selected
            if (isSel) {
                mCtx.strokeStyle = sec.color;
                mCtx.lineWidth = 2;
                mCtx.beginPath();
                mCtx.arc(pos.x, pos.y, 18 + Math.sin(Date.now() / 200) * 3, 0, Math.PI * 2);
                mCtx.stroke();

                // Crosshairs
                mCtx.beginPath();
                mCtx.moveTo(pos.x - 24, pos.y);
                mCtx.lineTo(pos.x - 12, pos.y);
                mCtx.moveTo(pos.x + 12, pos.y);
                mCtx.lineTo(pos.x + 24, pos.y);
                mCtx.moveTo(pos.x, pos.y - 24);
                mCtx.lineTo(pos.x, pos.y - 12);
                mCtx.moveTo(pos.x, pos.y + 12);
                mCtx.lineTo(pos.x, pos.y + 24);
                mCtx.stroke();
            }

            // Glow aura
            const glow = mCtx.createRadialGradient(pos.x, pos.y, 1, pos.x, pos.y, isHov ? 26 : 16);
            glow.addColorStop(0, sec.coreColor);
            glow.addColorStop(0.4, sec.color);
            glow.addColorStop(1, 'rgba(0,0,0,0)');
            mCtx.fillStyle = glow;
            mCtx.beginPath();
            mCtx.arc(pos.x, pos.y, isHov ? 26 : 16, 0, Math.PI * 2);
            mCtx.fill();

            // Star center
            mCtx.fillStyle = '#ffffff';
            mCtx.beginPath();
            mCtx.arc(pos.x, pos.y, isSel ? 5 : 3.5, 0, Math.PI * 2);
            mCtx.fill();

            // Sector Label
            mCtx.fillStyle = isSel ? '#ffffff' : 'rgba(255, 255, 255, 0.75)';
            mCtx.font = `${isSel ? 'bold 12px' : '10px'} "Outfit", sans-serif`;
            mCtx.textAlign = 'center';
            mCtx.fillText(sec.name, pos.x, pos.y + 24);
        });

        // Rotate slowly
        galaxyAngle += 0.0022;

        animId = requestAnimationFrame(drawGalaxy);
    }

    // Modal triggers
    window.openGalaxyMapModal = function () {
        const modal = document.getElementById('galaxyMapModal');
        if (!modal) return;
        modal.classList.add('active');
        initCanvas();
        if (!animId) {
            animId = requestAnimationFrame(drawGalaxy);
        }
    };

    window.closeGalaxyMapModal = function () {
        const modal = document.getElementById('galaxyMapModal');
        if (!modal) return;
        modal.classList.remove('active');
        if (animId) {
            cancelAnimationFrame(animId);
            animId = null;
        }
    };

    // Teleportation / Warp Action
    window.warpToSelectedSector = function () {
        if (!selectedSector) return;
        const target = selectedSector;

        window.closeGalaxyMapModal();

        // Trigger hyperspace warp
        if (window.triggerHyperspaceSupernovaWarp) {
            window.triggerHyperspaceSupernovaWarp();
        }

        // Update sector label in Title HUD
        const sectorSub = document.querySelector('.hud-title p');
        if (sectorSub) {
            sectorSub.textContent = `${target.code} • ${target.name}`;
            sectorSub.style.color = target.color;
            sectorSub.style.textShadow = `0 0 12px ${target.color}`;
        }

        // Atmosphere glow tint change
        const atmo = document.getElementById('planetAtmosphere');
        if (atmo) {
            atmo.style.boxShadow = `inset 0 0 50px ${target.color}, 0 0 60px ${target.color}`;
        }

        if (window.playCelestialChime) {
            setTimeout(() => {
                window.playCelestialChime(784, 'sine', 1.6);
            }, 800);
        }

        if (window.showToast) {
            window.showToast(`🚀 WARP SUCCESSFUL! Arrived at ${target.name} (${target.code})!`);
        }
    };

})();

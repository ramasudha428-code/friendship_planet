// ============================================================
//   ✨ COSMIC CONSTELLATION STUDIO & STARGAZER
// ============================================================

(function () {
    'use strict';

    // Default mythical friendship presets
    const PRESET_CONSTELLATIONS = [
        {
            name: "The Cosmic Heart",
            meaning: "An unbreakable bond that pulses across the galaxy",
            color: "#ff007b",
            stars: [
                { x: 200, y: 150 }, { x: 260, y: 100 }, { x: 320, y: 120 },
                { x: 350, y: 170 }, { x: 260, y: 270 }, { x: 170, y: 170 }
            ],
            lines: [
                [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]
            ]
        },
        {
            name: "The Infinity Bond",
            meaning: "True friends across every iteration of space-time",
            color: "#00f7ff",
            stars: [
                { x: 150, y: 170 }, { x: 210, y: 130 }, { x: 260, y: 170 },
                { x: 310, y: 210 }, { x: 370, y: 170 }, { x: 310, y: 130 },
                { x: 210, y: 210 }
            ],
            lines: [
                [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 2], [2, 6], [6, 0]
            ]
        },
        {
            name: "The Crown of Besties",
            meaning: "Royalty in friendship, forged in laughter and trust",
            color: "#ffe600",
            stars: [
                { x: 150, y: 230 }, { x: 170, y: 140 }, { x: 220, y: 190 },
                { x: 260, y: 110 }, { x: 300, y: 190 }, { x: 350, y: 140 },
                { x: 370, y: 230 }
            ],
            lines: [
                [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [0, 2], [6, 4]
            ]
        }
    ];

    let savedConstellations = [];
    let currentStars = [];
    let currentLines = [];
    let selectedStarIndex = null;
    let currentColor = '#00f7ff';
    let canvas, ctx;
    let skyCanvas, skyCtx;

    // Load from LocalStorage
    function loadSavedConstellations() {
        const stored = localStorage.getItem('friendship_constellations');
        if (stored) {
            try {
                savedConstellations = JSON.parse(stored);
            } catch (e) {
                savedConstellations = [...PRESET_CONSTELLATIONS];
            }
        } else {
            savedConstellations = [...PRESET_CONSTELLATIONS];
            saveConstellations();
        }
    }

    function saveConstellations() {
        localStorage.setItem('friendship_constellations', JSON.stringify(savedConstellations));
    }

    // Modal DOM Injection
    function injectModalHTML() {
        const modalHTML = `
        <div id="constellationModal" class="planet-modal" style="z-index: 5500;">
            <div class="glass-card constellation-studio-card" style="max-width: 620px; width: 95vw; padding: 25px;">
                <button class="modal-close" onclick="closeModal('constellationModal')">×</button>
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
                    <h2 style="font-size: 22px; margin: 0; background: linear-gradient(45deg, #00f7ff, #ffe600); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
                        ✨ Stargazer: Constellation Studio
                    </h2>
                </div>
                <p style="color: rgba(255,255,255,0.6); font-size: 13px; margin-bottom: 15px;">
                    Click the sky to place stars • Click two stars to connect lines • Draw your friendship constellation!
                </p>

                <!-- Color & Tool Bar -->
                <div class="constellation-toolbar">
                    <div class="constellation-colors">
                        <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.5); margin-right: 6px;">Color:</span>
                        <button class="c-color-swatch active" style="background:#00f7ff;" onclick="setConstellationColor('#00f7ff', this)"></button>
                        <button class="c-color-swatch" style="background:#ff007b;" onclick="setConstellationColor('#ff007b', this)"></button>
                        <button class="c-color-swatch" style="background:#ffe600;" onclick="setConstellationColor('#ffe600', this)"></button>
                        <button class="c-color-swatch" style="background:#00ff9d;" onclick="setConstellationColor('#00ff9d', this)"></button>
                        <button class="c-color-swatch" style="background:#bf00ff;" onclick="setConstellationColor('#bf00ff', this)"></button>
                        <button class="c-color-swatch" style="background:#ffffff;" onclick="setConstellationColor('#ffffff', this)"></button>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <button class="premium-btn mini-btn secondary-btn" onclick="clearCurrentConstellation()" style="font-size: 11px; padding: 6px 12px;">🗑️ Clear</button>
                        <button class="premium-btn mini-btn" onclick="animateConstellationDraw()" style="font-size: 11px; padding: 6px 12px; background: linear-gradient(135deg, #00f7ff, #0080ff);">✨ Trace Path</button>
                    </div>
                </div>

                <!-- Canvas Area -->
                <div class="constellation-canvas-wrap" style="position: relative; margin: 12px 0; border-radius: 18px; overflow: hidden; border: 1px solid rgba(255,255,255,0.15); box-shadow: inset 0 0 30px rgba(0,0,0,0.8);">
                    <canvas id="constellationCanvas" width="520" height="340" style="display: block; width: 100%; height: auto; background: radial-gradient(circle at center, #0a0424 0%, #03010b 90%); cursor: crosshair;"></canvas>
                    <div id="constellationHint" style="position: absolute; bottom: 10px; left: 15px; font-size: 11px; color: rgba(255,255,255,0.45); pointer-events: none;">
                        Tip: Click two stars in sequence to link them
                    </div>
                </div>

                <!-- Name & Meaning Inputs -->
                <div style="display: flex; gap: 10px; margin-bottom: 12px;">
                    <input type="text" id="constellationNameInput" class="guest-name-input" placeholder="Constellation Name (e.g. Twin Voyagers)" maxlength="30" style="flex: 1; font-size: 12px; padding: 8px 14px;">
                    <input type="text" id="constellationMeaningInput" class="guest-name-input" placeholder="Friendship Meaning / Lore" maxlength="60" style="flex: 1.4; font-size: 12px; padding: 8px 14px;">
                </div>

                <!-- Presets & Save Buttons -->
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
                    <div class="preset-pill-group" style="display: flex; gap: 6px;">
                        <span style="font-size: 11px; color: rgba(255,255,255,0.5); align-self: center;">Presets:</span>
                        <button class="planet-pill" style="font-size: 11px; padding: 4px 10px;" onclick="loadConstellationPreset(0)">💖 Heart</button>
                        <button class="planet-pill" style="font-size: 11px; padding: 4px 10px;" onclick="loadConstellationPreset(1)">♾️ Infinity</button>
                        <button class="planet-pill" style="font-size: 11px; padding: 4px 10px;" onclick="loadConstellationPreset(2)">👑 Crown</button>
                    </div>
                    <button class="premium-btn mini-btn" onclick="saveCurrentConstellationToSky()" style="padding: 10px 22px; font-size: 13px; background: linear-gradient(135deg, #00f7ff, #00ff9d);">
                        🚀 Save into Cosmic Sky!
                    </button>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    // Initialize Canvas & Interactions
    function initStudioCanvas() {
        canvas = document.getElementById('constellationCanvas');
        if (!canvas) return;
        ctx = canvas.getContext('2d');

        canvas.addEventListener('click', (e) => {
            const rect = canvas.getBoundingClientRect();
            const scaleX = canvas.width / rect.width;
            const scaleY = canvas.height / rect.height;
            const x = (e.clientX - rect.left) * scaleX;
            const y = (e.clientY - rect.top) * scaleY;

            // Check if clicked near an existing star (within 18px)
            const clickedIdx = currentStars.findIndex(s => Math.hypot(s.x - x, s.y - y) < 18);

            if (clickedIdx !== -1) {
                // If a star was already selected, connect them!
                if (selectedStarIndex !== null && selectedStarIndex !== clickedIdx) {
                    // Avoid duplicate line
                    const exists = currentLines.some(([a, b]) =>
                        (a === selectedStarIndex && b === clickedIdx) || (a === clickedIdx && b === selectedStarIndex)
                    );
                    if (!exists) {
                        currentLines.push([selectedStarIndex, clickedIdx]);
                        if (window.playSynthChime) window.playSynthChime(880, 0.8);
                    }
                    selectedStarIndex = null;
                } else {
                    selectedStarIndex = clickedIdx;
                    if (window.playSynthChime) window.playSynthChime(660, 0.6);
                }
            } else {
                // Add a new star
                currentStars.push({ x, y, color: currentColor });
                const newIdx = currentStars.length - 1;
                if (window.playSynthChime) window.playSynthChime(784, 0.7);

                // Auto link with previous selected star if present
                if (selectedStarIndex !== null) {
                    currentLines.push([selectedStarIndex, newIdx]);
                    selectedStarIndex = newIdx;
                } else {
                    selectedStarIndex = newIdx;
                }
            }

            renderStudio();
        });
    }

    // Render Constellation Studio Canvas
    function renderStudio() {
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Soft grid lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.lineWidth = 1;
        for (let x = 0; x < canvas.width; x += 40) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += 40) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }

        // Draw connecting lines with stardust glow
        currentLines.forEach(([a, b]) => {
            const starA = currentStars[a];
            const starB = currentStars[b];
            if (!starA || !starB) return;

            ctx.save();
            ctx.strokeStyle = currentColor;
            ctx.lineWidth = 2;
            ctx.shadowColor = currentColor;
            ctx.shadowBlur = 10;
            ctx.setLineDash([6, 6]);

            ctx.beginPath();
            ctx.moveTo(starA.x, starA.y);
            ctx.lineTo(starB.x, starB.y);
            ctx.stroke();
            ctx.restore();
        });

        // Draw stars
        currentStars.forEach((star, idx) => {
            ctx.save();
            const isSelected = selectedStarIndex === idx;

            // Halo glow
            ctx.beginPath();
            ctx.arc(star.x, star.y, isSelected ? 12 : 8, 0, Math.PI * 2);
            ctx.fillStyle = isSelected ? 'rgba(255, 255, 255, 0.4)' : `${star.color || currentColor}44`;
            ctx.fill();

            // Star Core
            ctx.beginPath();
            ctx.arc(star.x, star.y, isSelected ? 6 : 4, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.shadowColor = star.color || currentColor;
            ctx.shadowBlur = 14;
            ctx.fill();

            // Four-point star sparkle spikes
            ctx.strokeStyle = star.color || currentColor;
            ctx.lineWidth = 1.5;
            const spikeLen = isSelected ? 14 : 9;
            ctx.beginPath();
            ctx.moveTo(star.x - spikeLen, star.y);
            ctx.lineTo(star.x + spikeLen, star.y);
            ctx.moveTo(star.x, star.y - spikeLen);
            ctx.lineTo(star.x, star.y + spikeLen);
            ctx.stroke();

            ctx.restore();
        });
    }

    // ==========================================
    //   PUBLIC API
    // ==========================================

    window.openConstellationStudio = function () {
        if (typeof playClickSfx === 'function') playClickSfx();
        loadSavedConstellations();

        const modal = document.getElementById('constellationModal');
        if (modal) {
            modal.style.display = 'flex';
            setTimeout(() => {
                if (!ctx) initStudioCanvas();
                if (currentStars.length === 0) {
                    loadConstellationPreset(0);
                } else {
                    renderStudio();
                }
            }, 100);
        }
    };

    window.setConstellationColor = function (color, btn) {
        currentColor = color;
        document.querySelectorAll('.c-color-swatch').forEach(s => s.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderStudio();
    };

    window.clearCurrentConstellation = function () {
        currentStars = [];
        currentLines = [];
        selectedStarIndex = null;
        renderStudio();
        if (typeof playClickSfx === 'function') playClickSfx();
    };

    window.loadConstellationPreset = function (index) {
        const preset = PRESET_CONSTELLATIONS[index];
        if (!preset) return;

        currentStars = JSON.parse(JSON.stringify(preset.stars));
        currentLines = JSON.parse(JSON.stringify(preset.lines));
        currentColor = preset.color;
        selectedStarIndex = null;

        const nameInput = document.getElementById('constellationNameInput');
        const meaningInput = document.getElementById('constellationMeaningInput');
        if (nameInput) nameInput.value = preset.name;
        if (meaningInput) meaningInput.value = preset.meaning;

        renderStudio();
        if (window.playSynthChime) window.playSynthChime(880, 0.8);
    };

    window.animateConstellationDraw = function () {
        if (currentLines.length === 0) return;
        if (window.playCelestialHarp) window.playCelestialHarp();

        let lineIdx = 0;
        const total = currentLines.length;

        function step() {
            if (lineIdx >= total) {
                renderStudio();
                return;
            }
            lineIdx++;
            renderStudio();
            setTimeout(step, 140);
        }
        step();
    };

    window.saveCurrentConstellationToSky = function () {
        if (currentStars.length < 2) {
            if (typeof showCustomAlert === 'function') {
                showCustomAlert("Please place at least 2 stars and a line! ✨", "⭐");
            }
            return;
        }

        const nameInput = document.getElementById('constellationNameInput');
        const meaningInput = document.getElementById('constellationMeaningInput');
        const name = (nameInput && nameInput.value.trim()) || "Bond of Friendship";
        const meaning = (meaningInput && meaningInput.value.trim()) || "A glowing memory in the cosmos";

        const newConstellation = {
            name,
            meaning,
            color: currentColor,
            stars: JSON.parse(JSON.stringify(currentStars)),
            lines: JSON.parse(JSON.stringify(currentLines)),
            createdAt: new Date().toISOString()
        };

        savedConstellations.push(newConstellation);
        saveConstellations();

        if (typeof showCustomAlert === 'function') {
            showCustomAlert(`✨ Constellation '${name}' placed in the Cosmic Sky!`, "🌌");
        }

        if (window.playCelestialHarp) {
            window.playCelestialHarp([523.25, 659.25, 783.99, 1046.50, 1318.51]);
        }

        if (window.boostVibe) {
            window.boostVibe(35);
        }

        // Star award
        if (!window.constellationStarAwarded && typeof collectStar === 'function') {
            window.constellationStarAwarded = true;
            collectStar('constellation', {
                clientX: window.innerWidth / 2,
                clientY: window.innerHeight / 2
            });
        }

        closeModal('constellationModal');
    };

    // Draw saved constellations in the main background spaceCanvas
    window.drawSkyConstellations = function (ctx, width, height) {
        if (!savedConstellations || savedConstellations.length === 0) return;

        // Position constellations in cosmic quadrants
        const positions = [
            { x: width * 0.08, y: height * 0.12, scale: 0.45 },
            { x: width * 0.72, y: height * 0.10, scale: 0.45 },
            { x: width * 0.80, y: height * 0.60, scale: 0.40 },
            { x: width * 0.06, y: height * 0.65, scale: 0.40 }
        ];

        const now = Date.now();

        savedConstellations.slice(0, 4).forEach((c, idx) => {
            const pos = positions[idx];
            if (!pos) return;

            const alpha = 0.35 + 0.18 * Math.sin(now * 0.0018 + idx * 1.5);

            ctx.save();
            ctx.translate(pos.x, pos.y);
            ctx.scale(pos.scale, pos.scale);

            // Draw lines
            c.lines.forEach(([a, b]) => {
                const sa = c.stars[a];
                const sb = c.stars[b];
                if (!sa || !sb) return;

                ctx.strokeStyle = c.color;
                ctx.lineWidth = 1.8;
                ctx.globalAlpha = alpha * 0.65;
                ctx.setLineDash([4, 6]);
                ctx.beginPath();
                ctx.moveTo(sa.x - 200, sa.y - 150);
                ctx.lineTo(sb.x - 200, sb.y - 150);
                ctx.stroke();
            });

            // Draw star nodes
            c.stars.forEach((s) => {
                const sx = s.x - 200;
                const sy = s.y - 150;
                ctx.globalAlpha = alpha;

                ctx.beginPath();
                ctx.arc(sx, sy, 3.5, 0, Math.PI * 2);
                ctx.fillStyle = '#ffffff';
                ctx.shadowColor = c.color;
                ctx.shadowBlur = 8;
                ctx.fill();
            });

            // Name label
            ctx.globalAlpha = alpha * 0.85;
            ctx.fillStyle = c.color;
            ctx.font = '18px Outfit, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`✨ ${c.name}`, 60, 160);

            ctx.restore();
        });
    };

    // Auto-init on load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            injectModalHTML();
            loadSavedConstellations();
        });
    } else {
        injectModalHTML();
        loadSavedConstellations();
    }

})();

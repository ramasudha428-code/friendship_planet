// ============================================================
//   🔮 COSMIC FRIENDSHIP ORACLE & BOND COMPASS
// ============================================================

(function () {
    'use strict';

    const ORACLE_ARCHETYPES = [
        {
            mascot: "Solar Phoenix & Lunar Wolf",
            signIcon: "🐺🔥",
            superpower: "Telepathic Giggles: Can communicate entire paragraphs across a crowded room with just one look.",
            motto: "In a universe of dark matter, our shared laughter is the brightest light.",
            element: "Cosmic Fire & Starlight",
            resonanceMin: 98.4
        },
        {
            mascot: "Nebula Voyagers & Crystal Dragon",
            signIcon: "🐉✨",
            superpower: "Reality Warp: Any mundane errand immediately transforms into a legendary, hilarious side quest.",
            motto: "Two wanderers, one compass, infinite galaxies to discover together.",
            element: "Aether & Quantum Synchrony",
            resonanceMin: 99.1
        },
        {
            mascot: "Twin Comets of Eternal Cheer",
            signIcon: "☄️💖",
            superpower: "Unconditional Gravity: Always pulling each other up out of black holes no matter what happens.",
            motto: "Time and distance are mere suggestions; our friendship is constant as gravity.",
            element: "Solar Radiance & Warmth",
            resonanceMin: 97.9
        },
        {
            mascot: "Constellation Guardians",
            signIcon: "🛡️🌟",
            superpower: "Shield of Loyalty: An unbreakable forcefield of trust that protects every secret and dream.",
            motto: "Even when light years apart, we share the same starry sky.",
            element: "Deep Space Aurora",
            resonanceMin: 99.5
        }
    ];

    function injectOracleModal() {
        const modalHTML = `
        <div id="oracleModal" class="planet-modal" style="z-index: 5600;">
            <div class="glass-card oracle-card" style="max-width: 520px; width: 95vw; padding: 25px; text-align: center;">
                <button class="modal-close" onclick="closeModal('oracleModal')">×</button>
                
                <h2 style="font-size: 24px; margin-bottom: 6px; background: linear-gradient(45deg, #bf00ff, #00f7ff, #ffe600); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
                    🔮 Cosmic Friendship Oracle
                </h2>
                <p style="color: rgba(255,255,255,0.6); font-size: 13px; margin-bottom: 16px;">
                    Align your cosmic astral frequencies and discover your celestial bond reading!
                </p>

                <!-- Oracle Input Stage -->
                <div id="oracleInputStage">
                    <div style="display: flex; gap: 10px; margin-bottom: 12px;">
                        <input type="text" id="oracleName1" class="guest-name-input" placeholder="Your Name" maxlength="20" style="flex:1;">
                        <input type="text" id="oracleName2" class="guest-name-input" placeholder="Friend's Name" maxlength="20" style="flex:1;">
                    </div>
                    
                    <div style="text-align: left; margin-bottom: 15px;">
                        <label style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.5);">Friendship Vibe</label>
                        <select id="oracleVibeSelect" class="guest-name-input" style="width: 100%; margin-top: 4px; background: rgba(0,0,0,0.6); color: white; border: 1px solid rgba(255,255,255,0.15); height: 38px; border-radius: 20px; padding: 0 15px; outline: none; cursor: pointer;">
                            <option value="adventure">🚀 Galactic Explorers (Endless Adventures & Shenanigans)</option>
                            <option value="laughs">😂 Chaos & Laughter (Unstoppable Giggle Fits)</option>
                            <option value="soulmates">💖 Soulmate BFFs (Deep Talks & Endless Loyalty)</option>
                            <option value="creative">🎨 Creative Masterminds (Dreams, Art & Brainstorms)</option>
                        </select>
                    </div>

                    <div class="compass-wheel-container" style="position: relative; width: 140px; height: 140px; margin: 0 auto 16px auto;">
                        <div id="oracleCompassDial" class="oracle-compass-dial">
                            <span class="rune r1">✨</span>
                            <span class="rune r2">🪐</span>
                            <span class="rune r3">☀️</span>
                            <span class="rune r4">🌙</span>
                            <span class="rune r5">💫</span>
                            <span class="rune r6">⭐</span>
                            <span class="rune r7">🔮</span>
                            <span class="rune r8">🌌</span>
                        </div>
                        <div class="oracle-compass-needle" id="oracleNeedle">🧭</div>
                    </div>

                    <button class="premium-btn" onclick="consultCosmicOracle()" style="width: 100%; font-size: 14px; background: linear-gradient(135deg, #bf00ff, #ff007b); box-shadow: 0 4px 20px rgba(191,0,255,0.4);">
                        🔮 Consult Cosmic Oracle & Spin!
                    </button>
                </div>

                <!-- Oracle Reading Result Stage -->
                <div id="oracleResultStage" style="display: none;">
                    <div class="astral-reading-box" id="astralReadingBox" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(191,0,255,0.4); border-radius: 20px; padding: 20px; text-align: left; box-shadow: inset 0 0 25px rgba(191,0,255,0.15); margin-bottom: 16px;">
                        <!-- Injected dynamically -->
                    </div>

                    <div style="display: flex; gap: 8px; justify-content: center; flex-wrap: wrap;">
                        <button class="premium-btn mini-btn" onclick="pinOracleToHouse()" style="font-size: 12px; padding: 8px 16px; background: linear-gradient(135deg, #ffe600, #ff007b);">
                            📌 Pin to House
                        </button>
                        <button class="premium-btn mini-btn" onclick="saveOracleToGallery()" style="font-size: 12px; padding: 8px 16px; background: linear-gradient(135deg, #00f7ff, #0080ff);">
                            📸 Save as Polaroid
                        </button>
                        <button class="premium-btn mini-btn secondary-btn" onclick="resetOracle()" style="font-size: 12px; padding: 8px 16px;">
                            🔄 Spin Again
                        </button>
                    </div>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    let currentReading = null;

    // Open Oracle Modal
    window.openOracleModal = function () {
        if (typeof playClickSfx === 'function') playClickSfx();
        const modal = document.getElementById('oracleModal');
        if (modal) {
            modal.style.display = 'flex';
            resetOracle();

            // Auto fill pilot name if exists
            const pilotName = localStorage.getItem('friendship_pilot_name');
            const n1 = document.getElementById('oracleName1');
            if (pilotName && n1 && !n1.value) {
                n1.value = pilotName;
            }
        }
    };

    window.resetOracle = function () {
        const inputStage = document.getElementById('oracleInputStage');
        const resultStage = document.getElementById('oracleResultStage');
        if (inputStage) inputStage.style.display = 'block';
        if (resultStage) resultStage.style.display = 'none';
    };

    window.consultCosmicOracle = function () {
        const n1 = document.getElementById('oracleName1').value.trim() || 'Cosmic Traveler';
        const n2 = document.getElementById('oracleName2').value.trim() || 'Star BFF';

        const needle = document.getElementById('oracleNeedle');
        const dial = document.getElementById('oracleCompassDial');

        // Spin animation
        const spinDeg = 1440 + Math.floor(Math.random() * 360);
        needle.style.transition = 'transform 2.2s cubic-bezier(0.15, 0.9, 0.25, 1)';
        needle.style.transform = `rotate(${spinDeg}deg) scale(1.2)`;

        dial.style.transition = 'transform 2.2s cubic-bezier(0.15, 0.9, 0.25, 1)';
        dial.style.transform = `rotate(-${spinDeg / 2}deg)`;

        if (window.playCelestialHarp) {
            window.playCelestialHarp([440, 554.37, 659.25, 880, 1108.73, 1318.51]);
        }

        // Random archetype
        const arch = ORACLE_ARCHETYPES[Math.floor(Math.random() * ORACLE_ARCHETYPES.length)];
        const resonance = (arch.resonanceMin + Math.random() * (100 - arch.resonanceMin)).toFixed(1);

        currentReading = {
            name1: n1,
            name2: n2,
            arch,
            resonance,
            coord: `Sector 7-BFF • Declination +${Math.floor(Math.random() * 80 + 10)}°`
        };

        setTimeout(() => {
            renderOracleResult();
            document.getElementById('oracleInputStage').style.display = 'none';
            document.getElementById('oracleResultStage').style.display = 'block';

            if (window.boostVibe) window.boostVibe(30);
            if (typeof showCustomAlert === 'function') {
                showCustomAlert("✨ Cosmic Oracle Reading Complete!", "🔮");
            }
        }, 2200);
    };

    function renderOracleResult() {
        if (!currentReading) return;
        const box = document.getElementById('astralReadingBox');
        const { name1, name2, arch, resonance, coord } = currentReading;

        box.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px;">
                <span style="font-size: 16px; font-weight: 700; color: #00f7ff;">${name1} & ${name2}</span>
                <span style="font-size: 13px; font-weight: 800; color: #ffe600; background: rgba(255,230,0,0.15); padding: 3px 10px; border-radius: 12px; border: 1px solid rgba(255,230,0,0.4);">
                    ${resonance}% Affinity
                </span>
            </div>
            
            <div style="margin-bottom: 10px;">
                <div style="font-size: 11px; text-transform: uppercase; color: rgba(255,255,255,0.5); letter-spacing: 1px;">Celestial Archetype</div>
                <div style="font-size: 18px; font-weight: 800; color: #ff007b; margin-top: 2px;">
                    ${arch.signIcon} ${arch.mascot}
                </div>
            </div>

            <div style="margin-bottom: 10px;">
                <div style="font-size: 11px; text-transform: uppercase; color: rgba(255,255,255,0.5); letter-spacing: 1px;">Friendship Superpower</div>
                <div style="font-size: 13px; color: rgba(255,255,255,0.85); line-height: 1.4; margin-top: 2px;">
                    ${arch.superpower}
                </div>
            </div>

            <div style="margin-bottom: 8px;">
                <div style="font-size: 11px; text-transform: uppercase; color: rgba(255,255,255,0.5); letter-spacing: 1px;">Cosmic Motto</div>
                <div style="font-size: 13px; font-style: italic; color: #00ff9d; line-height: 1.4; margin-top: 2px;">
                    "${arch.motto}"
                </div>
            </div>

            <div style="font-size: 10px; color: rgba(255,255,255,0.4); text-align: right; margin-top: 8px;">
                📍 ${coord}
            </div>
        `;
    }

    // Pin reading directly to Friendship House corkboard
    window.pinOracleToHouse = function () {
        if (!currentReading) return;
        const { name1, name2, arch, resonance } = currentReading;
        const msg = `${arch.signIcon} ${name1} & ${name2} (${resonance}% Affinity): "${arch.motto}"`;

        if (window.guestNotes) {
            window.guestNotes.push({ name: "🔮 Cosmic Oracle", message: msg });
            if (typeof saveGuestNotes === 'function') saveGuestNotes();
            if (typeof window.renderStickyNotes === 'function') window.renderStickyNotes();
        }

        if (typeof showCustomAlert === 'function') {
            showCustomAlert("📌 Reading pinned to Friendship House!", "🏡");
        }
        if (typeof playClickSfx === 'function') playClickSfx();
    };

    // Save reading as Polaroid in Retro Gallery
    window.saveOracleToGallery = function () {
        if (!currentReading) return;
        const { name1, name2, arch, resonance } = currentReading;

        // Render mini canvas card to image
        const c = document.createElement('canvas');
        c.width = 400;
        c.height = 400;
        const ctx = c.getContext('2d');

        // Background
        const grad = ctx.createRadialGradient(200, 200, 20, 200, 200, 240);
        grad.addColorStop(0, '#1c0a35');
        grad.addColorStop(1, '#05020e');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 400, 400);

        // Border
        ctx.strokeStyle = '#bf00ff';
        ctx.lineWidth = 4;
        ctx.strokeRect(15, 15, 370, 370);

        // Content
        ctx.textAlign = 'center';
        ctx.font = 'bold 24px Outfit, sans-serif';
        ctx.fillStyle = '#ffe600';
        ctx.fillText(`✨ ${name1} & ${name2} ✨`, 200, 90);

        ctx.font = '54px sans-serif';
        ctx.fillText(arch.signIcon, 200, 180);

        ctx.font = 'bold 18px Outfit, sans-serif';
        ctx.fillStyle = '#00f7ff';
        ctx.fillText(arch.mascot, 200, 240);

        ctx.font = '14px Outfit, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(`Resonance Affinity: ${resonance}%`, 200, 280);

        ctx.font = 'italic 12px Outfit, sans-serif';
        ctx.fillStyle = '#ff007b';
        ctx.fillText(`"${arch.motto.slice(0, 45)}..."`, 200, 320);

        const dataUrl = c.toDataURL('image/png');

        if (window.photos) {
            window.photos.unshift({
                src: dataUrl,
                caption: `🔮 ${name1} & ${name2} Astral Bond (${resonance}%)`
            });
            if (typeof saveGalleryPhotos === 'function') saveGalleryPhotos();
            if (typeof renderPolaroids === 'function') renderPolaroids();
        }

        if (typeof showCustomAlert === 'function') {
            showCustomAlert("📸 Oracle Card added to Memory Gallery!", "✨");
        }
        if (typeof playClickSfx === 'function') playClickSfx();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectOracleModal);
    } else {
        injectOracleModal();
    }

})();

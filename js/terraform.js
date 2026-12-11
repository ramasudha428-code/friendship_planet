// ============================================================
//   🪐 PLANET TERRAFORM LAB — CUSTOM FRIENDSHIP WORLDS
// ============================================================

(function () {
    'use strict';

    const TERRAFORM_PRESETS = [
        {
            name: "Planet Amity",
            desc: "Sector 7-Love • 1.0 BFF",
            landColor: "#ff007b",
            oceanColor: "#00f7ff",
            atmoColor: "rgba(255, 0, 123, 0.4)",
            atmoGlow: "0 0 60px rgba(255, 0, 123, 0.5), 0 0 100px rgba(0, 247, 255, 0.3)",
            hasRings: true,
            hasClouds: true,
            rotSpeed: 0.0006
        },
        {
            name: "Crystal Haven",
            desc: "Sector 9-Gem • 2.4 AU",
            landColor: "#bf00ff",
            oceanColor: "#00ff9d",
            atmoColor: "rgba(191, 0, 255, 0.4)",
            atmoGlow: "0 0 60px rgba(191, 0, 255, 0.5), 0 0 100px rgba(0, 255, 157, 0.3)",
            hasRings: false,
            hasClouds: true,
            rotSpeed: 0.0005
        },
        {
            name: "Solar Bliss",
            desc: "Sector 1-Sun • 0.8 AU",
            landColor: "#ffe600",
            oceanColor: "#ff6b00",
            atmoColor: "rgba(255, 230, 0, 0.4)",
            atmoGlow: "0 0 60px rgba(255, 230, 0, 0.5), 0 0 100px rgba(255, 107, 0, 0.3)",
            hasRings: true,
            hasClouds: false,
            rotSpeed: 0.0007
        },
        {
            name: "Glacial Spark",
            desc: "Sector 0-Frost • 5.2 AU",
            landColor: "#ffffff",
            oceanColor: "#0088ff",
            atmoColor: "rgba(0, 247, 255, 0.35)",
            atmoGlow: "0 0 50px rgba(0, 247, 255, 0.5), 0 0 90px rgba(255, 255, 255, 0.2)",
            hasRings: false,
            hasClouds: true,
            rotSpeed: 0.0004
        }
    ];

    function injectTerraformModal() {
        const modalHTML = `
        <div id="terraformModal" class="planet-modal" style="z-index: 5700;">
            <div class="glass-card terraform-card" style="max-width: 580px; width: 95vw; padding: 25px;">
                <button class="modal-close" onclick="closeModal('terraformModal')">×</button>
                
                <h2 style="font-size: 22px; margin-bottom: 6px; background: linear-gradient(45deg, #00f7ff, #bf00ff, #ffe600); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
                    🪐 Planet Terraform Lab
                </h2>
                <p style="color: rgba(255,255,255,0.6); font-size: 13px; margin-bottom: 16px;">
                    Design and terraform your very own 3D custom planet in the Friendship solar system!
                </p>

                <div style="display: flex; gap: 20px; align-items: center; flex-wrap: wrap;">
                    <!-- Live Mini Texture Preview -->
                    <div style="flex: 0 0 160px; text-align: center; margin: 0 auto;">
                        <div style="width: 140px; height: 140px; border-radius: 50%; overflow: hidden; border: 2px solid rgba(0,247,255,0.4); box-shadow: 0 0 25px rgba(0,247,255,0.3); margin: 0 auto 8px auto; position: relative;">
                            <canvas id="terraPreviewCanvas" width="140" height="140" style="display:block; width:100%; height:100%;"></canvas>
                        </div>
                        <span style="font-size: 11px; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing: 1px;">Live Core Preview</span>
                    </div>

                    <!-- Customizer Form -->
                    <div style="flex: 1; min-width: 250px; display: flex; flex-direction: column; gap: 10px;">
                        <div>
                            <label style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.5);">Planet Name</label>
                            <input type="text" id="terraNameInput" class="guest-name-input" placeholder="e.g. Planet Amity" maxlength="20" style="width:100%; margin-top:3px; font-size:13px; padding:7px 14px;">
                        </div>

                        <!-- Presets Bar -->
                        <div>
                            <label style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.5); display:block; margin-bottom:4px;">Presets</label>
                            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                                <button class="planet-pill" style="font-size: 11px; padding: 4px 8px;" onclick="applyTerraformPreset(0)">🌸 Amity</button>
                                <button class="planet-pill" style="font-size: 11px; padding: 4px 8px;" onclick="applyTerraformPreset(1)">💎 Crystal</button>
                                <button class="planet-pill" style="font-size: 11px; padding: 4px 8px;" onclick="applyTerraformPreset(2)">☀️ Solar</button>
                                <button class="planet-pill" style="font-size: 11px; padding: 4px 8px;" onclick="applyTerraformPreset(3)">❄️ Glacial</button>
                            </div>
                        </div>

                        <!-- Color Controls -->
                        <div style="display: flex; gap: 10px;">
                            <div style="flex: 1;">
                                <label style="font-size: 10px; color: rgba(255,255,255,0.6); text-transform: uppercase;">Land Color</label>
                                <input type="color" id="terraLandColor" value="#ff007b" onchange="updateTerraformPreview()" style="width:100%; height:32px; border:none; border-radius:10px; cursor:pointer; background:transparent;">
                            </div>
                            <div style="flex: 1;">
                                <label style="font-size: 10px; color: rgba(255,255,255,0.6); text-transform: uppercase;">Ocean Color</label>
                                <input type="color" id="terraOceanColor" value="#00f7ff" onchange="updateTerraformPreview()" style="width:100%; height:32px; border:none; border-radius:10px; cursor:pointer; background:transparent;">
                            </div>
                        </div>

                        <!-- Toggles -->
                        <div style="display: flex; gap: 15px; margin-top: 2px;">
                            <label style="font-size: 12px; display: flex; align-items: center; gap: 6px; cursor: pointer; color: white;">
                                <input type="checkbox" id="terraRingsCheck" checked onchange="updateTerraformPreview()"> 🪐 Saturn Rings
                            </label>
                            <label style="font-size: 12px; display: flex; align-items: center; gap: 6px; cursor: pointer; color: white;">
                                <input type="checkbox" id="terraCloudsCheck" checked onchange="updateTerraformPreview()"> ☁️ Atmospheric Clouds
                            </label>
                        </div>
                    </div>
                </div>

                <div style="margin-top: 20px; display: flex; gap: 10px; justify-content: flex-end;">
                    <button class="premium-btn mini-btn secondary-btn" onclick="closeModal('terraformModal')">Cancel</button>
                    <button class="premium-btn mini-btn" onclick="buildAndLaunchCustomPlanet()" style="padding: 10px 24px; font-size: 13px; background: linear-gradient(135deg, #00f7ff, #bf00ff); box-shadow: 0 4px 20px rgba(0,247,255,0.4);">
                        🚀 Terraform & Launch 3D World!
                    </button>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    // Hex to RGB helper
    function hexToRgb(hex) {
        const c = hex.replace('#', '');
        return {
            r: parseInt(c.substring(0, 2), 16) || 0,
            g: parseInt(c.substring(2, 4), 16) || 0,
            b: parseInt(c.substring(4, 6), 16) || 0
        };
    }

    // Procedural equirectangular map generation
    window.generateCustomPlanetTexture = function (params) {
        const mapW = 512, mapH = 256;
        const c = document.createElement('canvas');
        c.width = mapW;
        c.height = mapH;
        const ctx = c.getContext('2d');
        const img = ctx.createImageData(mapW, mapH);

        const land = hexToRgb(params.landColor);
        const ocean = hexToRgb(params.oceanColor);
        const fbm = window.fbm || function (x, y) { return Math.sin(x) * 0.5 + 0.5; };

        for (let y = 0; y < mapH; y++) {
            const v = y / mapH;
            const lat = (v - 0.5) * Math.PI;

            for (let x = 0; x < mapW; x++) {
                const u = x / mapW;
                const idx = (y * mapW + x) * 4;

                const elev = fbm(u * 5.0, v * 2.5, 6);
                const detail = fbm(u * 14.0, v * 7.0, 4);

                if (Math.abs(lat) > 1.3) {
                    // Ice caps
                    img.data[idx]     = 240;
                    img.data[idx + 1] = 245;
                    img.data[idx + 2] = 255;
                } else if (elev > 0.48) {
                    // Land
                    const blend = (elev - 0.48) / 0.52;
                    img.data[idx]     = Math.min(255, Math.floor(land.r * (0.8 + detail * 0.4)));
                    img.data[idx + 1] = Math.min(255, Math.floor(land.g * (0.8 + detail * 0.4)));
                    img.data[idx + 2] = Math.min(255, Math.floor(land.b * (0.8 + detail * 0.4)));
                } else {
                    // Ocean
                    const depth = elev / 0.48;
                    img.data[idx]     = Math.min(255, Math.floor(ocean.r * (0.5 + depth * 0.5)));
                    img.data[idx + 1] = Math.min(255, Math.floor(ocean.g * (0.5 + depth * 0.5)));
                    img.data[idx + 2] = Math.min(255, Math.floor(ocean.b * (0.5 + depth * 0.5)));
                }
                img.data[idx + 3] = 255;
            }
        }
        ctx.putImageData(img, 0, 0);
        return c;
    };

    // Live preview on mini canvas
    window.updateTerraformPreview = function () {
        const previewCanvas = document.getElementById('terraPreviewCanvas');
        if (!previewCanvas) return;
        const pCtx = previewCanvas.getContext('2d');

        const landColor = document.getElementById('terraLandColor').value;
        const oceanColor = document.getElementById('terraOceanColor').value;
        const hasRings = document.getElementById('terraRingsCheck').checked;

        // Draw sphere preview
        const cx = 70, cy = 70, r = 55;
        pCtx.clearRect(0, 0, 140, 140);

        // Core Gradient
        const grad = pCtx.createRadialGradient(cx - 15, cy - 15, 5, cx, cy, r);
        grad.addColorStop(0, landColor);
        grad.addColorStop(0.6, oceanColor);
        grad.addColorStop(1, '#050210');

        pCtx.beginPath();
        pCtx.arc(cx, cy, r, 0, Math.PI * 2);
        pCtx.fillStyle = grad;
        pCtx.fill();

        // Optional Rings
        if (hasRings) {
            pCtx.save();
            pCtx.translate(cx, cy);
            pCtx.rotate(-0.35);
            pCtx.scale(1.0, 0.28);
            pCtx.beginPath();
            pCtx.arc(0, 0, 80, 0, Math.PI * 2);
            pCtx.strokeStyle = landColor;
            pCtx.lineWidth = 14;
            pCtx.stroke();
            pCtx.restore();
        }
    };

    window.applyTerraformPreset = function (idx) {
        const p = TERRAFORM_PRESETS[idx];
        if (!p) return;

        const nameInput = document.getElementById('terraNameInput');
        const landInput = document.getElementById('terraLandColor');
        const oceanInput = document.getElementById('terraOceanColor');
        const ringsCheck = document.getElementById('terraRingsCheck');
        const cloudsCheck = document.getElementById('terraCloudsCheck');

        if (nameInput) nameInput.value = p.name;
        if (landInput) landInput.value = p.landColor;
        if (oceanInput) oceanInput.value = p.oceanColor;
        if (ringsCheck) ringsCheck.checked = p.hasRings;
        if (cloudsCheck) cloudsCheck.checked = p.hasClouds;

        updateTerraformPreview();
        if (window.playSynthChime) window.playSynthChime(880, 0.6);
    };

    // Open Modal
    window.openTerraformModal = function () {
        if (typeof playClickSfx === 'function') playClickSfx();
        const modal = document.getElementById('terraformModal');
        if (modal) {
            modal.style.display = 'flex';
            setTimeout(() => {
                applyTerraformPreset(0);
                updateTerraformPreview();
            }, 80);
        }
    };

    // Build, register and launch
    window.buildAndLaunchCustomPlanet = function () {
        const nameInput = document.getElementById('terraNameInput');
        const name = (nameInput && nameInput.value.trim()) || "Planet Amity";
        const landColor = document.getElementById('terraLandColor').value;
        const oceanColor = document.getElementById('terraOceanColor').value;
        const hasRings = document.getElementById('terraRingsCheck').checked;
        const hasClouds = document.getElementById('terraCloudsCheck').checked;

        const rgb = hexToRgb(landColor);
        const atmoColor = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.38)`;
        const atmoGlow = `0 0 60px ${landColor}, 0 0 100px ${oceanColor}`;

        const config = {
            name: name,
            title: `✨ ${name} (Terraformed)`,
            desc: `Custom Friendship Sector • 1.0 AU`,
            atmoColor,
            atmoGlow,
            shockColor: landColor,
            cloudSpeed: hasClouds ? 0.0007 : 0,
            rotSpeed: 0.0006,
            tilt: 0.41,
            hasRings,
            hasClouds
        };

        const texture = window.generateCustomPlanetTexture({
            landColor,
            oceanColor
        });

        // Register in realplanet engine
        if (window.registerCustomPlanet) {
            window.registerCustomPlanet('custom', config, texture);
        }

        // Save to localStorage
        localStorage.setItem('friendship_custom_planet', JSON.stringify({
            config,
            landColor,
            oceanColor,
            hasRings,
            hasClouds
        }));

        // Add or update pill in HUD
        ensureCustomPlanetPill(name);

        closeModal('terraformModal');

        // Switch and trigger shockwave!
        if (window.switchRealPlanet) {
            window.switchRealPlanet('custom');
        }

        if (window.playCelestialHarp) {
            window.playCelestialHarp([523.25, 659.25, 783.99, 1046.50, 1318.51]);
        }

        if (typeof showCustomAlert === 'function') {
            showCustomAlert(`🪐 ${name} successfully terraformed & launched into orbit! 🚀`, '✨');
        }

        if (window.boostVibe) {
            window.boostVibe(40);
        }
    };

    function ensureCustomPlanetPill(name) {
        const pillsContainer = document.querySelector('.planet-switch-pills');
        if (!pillsContainer) return;

        let pill = document.getElementById('pill-custom');
        if (!pill) {
            pill = document.createElement('button');
            pill.id = 'pill-custom';
            pill.className = 'planet-pill';
            pill.setAttribute('onclick', "switchRealPlanet('custom')");
            pillsContainer.appendChild(pill);
        }
        pill.innerHTML = `✨ ${name}`;
    }

    // Auto-init
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            injectTerraformModal();
            // Check if saved custom planet exists
            try {
                const saved = localStorage.getItem('friendship_custom_planet');
                if (saved) {
                    const data = JSON.parse(saved);
                    ensureCustomPlanetPill(data.config.name);
                }
            } catch (e) {}
        });
    } else {
        injectTerraformModal();
        try {
            const saved = localStorage.getItem('friendship_custom_planet');
            if (saved) {
                const data = JSON.parse(saved);
                ensureCustomPlanetPill(data.config.name);
            }
        } catch (e) {}
    }

})();

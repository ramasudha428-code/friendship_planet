// ============================================================
//   🚀 INTERACTIVE STARSHIP FLIGHT SIMULATOR (PILOT MODE)
// ============================================================

(function () {
    'use strict';

    let flightCanvas, fCtx;
    let isFlightMode = false;
    let animId = null;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let isMouseDown = false;
    let isTurbo = false;

    // Starship Physics State
    const ship = {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2 + 150,
        vx: 0,
        vy: 0,
        angle: -Math.PI / 2,
        targetAngle: -Math.PI / 2,
        speed: 0,
        maxSpeed: 8.5,
        turboSpeed: 16.0,
        thrustTrail: [],
        laserPulses: [],
        heatShield: 0 // 0 to 1
    };

    let cockpitHUD = null;

    function initFlightCanvas() {
        if (flightCanvas) return;
        flightCanvas = document.createElement('canvas');
        flightCanvas.id = 'starshipFlightCanvas';
        flightCanvas.style.cssText = `
            position: fixed;
            top: 0; left: 0;
            width: 100%; height: 100%;
            z-index: 99980;
            pointer-events: none;
            display: none;
        `;
        document.body.appendChild(flightCanvas);
        fCtx = flightCanvas.getContext('2d');

        function resize() {
            flightCanvas.width = window.innerWidth;
            flightCanvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        // Cockpit HUD
        cockpitHUD = document.createElement('div');
        cockpitHUD.id = 'starshipCockpitHUD';
        cockpitHUD.style.cssText = `
            position: fixed;
            bottom: 25px; left: 50%;
            transform: translateX(-50%);
            display: none;
            gap: 12px; align-items: center;
            background: rgba(10, 4, 36, 0.85);
            backdrop-filter: blur(14px);
            border: 1px solid rgba(0, 247, 255, 0.4);
            border-radius: 30px;
            padding: 8px 22px;
            z-index: 99985;
            box-shadow: 0 10px 30px rgba(0,0,0,0.6), 0 0 20px rgba(0,247,255,0.3);
            color: #ffffff;
            font-family: 'Outfit', sans-serif;
        `;
        cockpitHUD.innerHTML = `
            <div style="display:flex; align-items:center; gap:6px;">
                <span style="font-size:16px;">🚀</span>
                <span style="font-size:12px; font-weight:700; color:#00f7ff; letter-spacing:1px;">PILOT MODE</span>
            </div>
            <div style="width:1px; height:20px; background:rgba(255,255,255,0.2);"></div>
            <div style="font-size:11px; color:rgba(255,255,255,0.7);">
                Speed: <b id="shipSpeedLabel" style="color:#ffe600;">0.0</b> AU/s
            </div>
            <div style="width:1px; height:20px; background:rgba(255,255,255,0.2);"></div>
            <div style="font-size:11px; color:rgba(255,255,255,0.7);">
                <kbd style="background:rgba(255,255,255,0.15); padding:1px 5px; border-radius:4px; font-size:10px;">Shift</kbd> Turbo Boost
                <kbd style="background:rgba(255,255,255,0.15); padding:1px 5px; border-radius:4px; font-size:10px; margin-left:4px;">Click</kbd> Pulse
            </div>
            <button class="premium-btn mini-btn secondary-btn" onclick="stopStarshipFlightMode()" style="font-size:11px; padding:4px 12px; margin-left:6px;">
                ✕ Dock Ship
            </button>
        `;
        document.body.appendChild(cockpitHUD);

        // Flight Input Listeners
        window.addEventListener('mousemove', (e) => {
            if (!isFlightMode) return;
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        window.addEventListener('mousedown', (e) => {
            if (!isFlightMode) return;
            if (e.target.closest('#starshipCockpitHUD, button, input, select, textarea')) return;
            isMouseDown = true;
            fireLaserPulse();
        });

        window.addEventListener('mouseup', () => {
            isMouseDown = false;
        });

        window.addEventListener('keydown', (e) => {
            if (!isFlightMode) return;
            if (e.key === 'Shift') isTurbo = true;
            if (e.key === 'Escape') stopStarshipFlightMode();
            if (e.code === 'Space') {
                e.preventDefault();
                fireLaserPulse();
            }
        });

        window.addEventListener('keyup', (e) => {
            if (e.key === 'Shift') isTurbo = false;
        });
    }

    // Laser Starlight Pulse Cannon
    function fireLaserPulse() {
        const speed = 22;
        ship.laserPulses.push({
            x: ship.x + Math.cos(ship.angle) * 25,
            y: ship.y + Math.sin(ship.angle) * 25,
            vx: Math.cos(ship.angle) * speed,
            vy: Math.sin(ship.angle) * speed,
            color: Math.random() > 0.5 ? '#00f7ff' : '#ff007b',
            life: 1.0
        });

        if (window.playSynthChime) {
            window.playSynthChime(1200 + Math.random() * 300, 0.2);
        }
    }

    // Proximity Sensors to Celestial Bodies
    function checkProximitySensors() {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const distToCore = Math.hypot(ship.x - cx, ship.y - cy);

        // Atmospheric entry heat shield when close to central planet core (< 130px)
        if (distToCore < 140) {
            ship.heatShield = Math.min(1.0, ship.heatShield + 0.08);
            if (Math.random() > 0.8 && window.playPlanetShockwaveAudio) {
                window.playPlanetShockwaveAudio();
            }
        } else {
            ship.heatShield = Math.max(0, ship.heatShield - 0.05);
        }
    }

    // Main Flight Loop
    function flightLoop() {
        if (!isFlightMode) return;

        fCtx.clearRect(0, 0, flightCanvas.width, flightCanvas.height);

        // Steering towards mouse cursor
        const dx = mouseX - ship.x;
        const dy = mouseY - ship.y;
        const dist = Math.hypot(dx, dy);

        ship.targetAngle = Math.atan2(dy, dx);

        // Angle lerp with shortest arc
        let diff = ship.targetAngle - ship.angle;
        while (diff < -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;
        ship.angle += diff * 0.12;

        // Acceleration
        const maxSpd = isTurbo ? ship.turboSpeed : ship.maxSpeed;
        const targetSpeed = Math.min(maxSpd, dist * 0.06);
        ship.speed += (targetSpeed - ship.speed) * (isTurbo ? 0.25 : 0.12);

        ship.vx = Math.cos(ship.angle) * ship.speed;
        ship.vy = Math.sin(ship.angle) * ship.speed;

        ship.x += ship.vx;
        ship.y += ship.vy;

        // Screen wrap or bounce
        if (ship.x < 30) ship.x = 30;
        if (ship.x > flightCanvas.width - 30) ship.x = flightCanvas.width - 30;
        if (ship.y < 30) ship.y = 30;
        if (ship.y > flightCanvas.height - 30) ship.y = flightCanvas.height - 30;

        // Update speed label
        const spdLabel = document.getElementById('shipSpeedLabel');
        if (spdLabel) spdLabel.textContent = (ship.speed * 1.8).toFixed(1);

        checkProximitySensors();

        // ── DRAW THRUSTER EXHAUST TRAIL ─────────────────────
        if (ship.speed > 1.0) {
            ship.thrustTrail.push({
                x: ship.x - Math.cos(ship.angle) * 22,
                y: ship.y - Math.sin(ship.angle) * 22,
                alpha: 1.0,
                color: isTurbo ? '#ffe600' : (Math.random() > 0.5 ? '#00f7ff' : '#ff007b')
            });
        }
        if (ship.thrustTrail.length > 25) ship.thrustTrail.shift();

        for (let i = ship.thrustTrail.length - 1; i >= 0; i--) {
            const t = ship.thrustTrail[i];
            t.alpha -= 0.04;
            if (t.alpha <= 0) {
                ship.thrustTrail.splice(i, 1);
                continue;
            }

            fCtx.save();
            fCtx.beginPath();
            fCtx.arc(t.x, t.y, 4 * t.alpha, 0, Math.PI * 2);
            fCtx.fillStyle = t.color;
            fCtx.shadowColor = t.color;
            fCtx.shadowBlur = 10;
            fCtx.globalAlpha = t.alpha;
            fCtx.fill();
            fCtx.restore();
        }

        // ── DRAW LASER PULSES ───────────────────────────────
        for (let i = ship.laserPulses.length - 1; i >= 0; i--) {
            const lp = ship.laserPulses[i];
            lp.x += lp.vx;
            lp.y += lp.vy;
            lp.life -= 0.025;

            if (lp.life <= 0 || lp.x < 0 || lp.x > flightCanvas.width || lp.y < 0 || lp.y > flightCanvas.height) {
                ship.laserPulses.splice(i, 1);
                continue;
            }

            fCtx.save();
            fCtx.beginPath();
            fCtx.arc(lp.x, lp.y, 5, 0, Math.PI * 2);
            fCtx.fillStyle = lp.color;
            fCtx.shadowColor = lp.color;
            fCtx.shadowBlur = 12;
            fCtx.fill();

            // Heart icon inside laser!
            fCtx.font = '12px sans-serif';
            fCtx.textAlign = 'center';
            fCtx.textBaseline = 'middle';
            fCtx.fillText('💖', lp.x, lp.y);
            fCtx.restore();
        }

        // ── DRAW HEAT SHIELD ────────────────────────────────
        if (ship.heatShield > 0.05) {
            fCtx.save();
            fCtx.beginPath();
            fCtx.arc(ship.x, ship.y, 38, 0, Math.PI * 2);
            fCtx.strokeStyle = `rgba(255, 90, 30, ${ship.heatShield * 0.9})`;
            fCtx.lineWidth = 4;
            fCtx.shadowColor = '#ff4500';
            fCtx.shadowBlur = 25;
            fCtx.stroke();
            fCtx.restore();
        }

        // ── DRAW SLEEK 3D STARSHIP ──────────────────────────
        fCtx.save();
        fCtx.translate(ship.x, ship.y);
        fCtx.rotate(ship.angle);

        // Left wing
        fCtx.beginPath();
        fCtx.moveTo(22, 0);
        fCtx.lineTo(-14, -18);
        fCtx.lineTo(-8, -6);
        fCtx.closePath();
        fCtx.fillStyle = '#0a1a3a';
        fCtx.strokeStyle = '#00f7ff';
        fCtx.lineWidth = 1.8;
        fCtx.shadowColor = '#00f7ff';
        fCtx.shadowBlur = 8;
        fCtx.fill();
        fCtx.stroke();

        // Right wing
        fCtx.beginPath();
        fCtx.moveTo(22, 0);
        fCtx.lineTo(-14, 18);
        fCtx.lineTo(-8, 6);
        fCtx.closePath();
        fCtx.fill();
        fCtx.stroke();

        // Ship Fuselage Core
        fCtx.beginPath();
        fCtx.moveTo(28, 0);
        fCtx.lineTo(-16, -9);
        fCtx.lineTo(-20, 0);
        fCtx.lineTo(-16, 9);
        fCtx.closePath();
        fCtx.fillStyle = '#ffffff';
        fCtx.strokeStyle = '#ff007b';
        fCtx.lineWidth = 2;
        fCtx.shadowColor = '#ff007b';
        fCtx.shadowBlur = 14;
        fCtx.fill();
        fCtx.stroke();

        // Glass Cockpit Visor
        fCtx.beginPath();
        fCtx.ellipse(8, 0, 7, 4, 0, 0, Math.PI * 2);
        fCtx.fillStyle = '#00f7ff';
        fCtx.shadowColor = '#00f7ff';
        fCtx.shadowBlur = 10;
        fCtx.fill();

        // Engine Thruster Flame
        const flameLen = isTurbo ? 26 + Math.random() * 8 : (12 + (ship.speed / ship.maxSpeed) * 12);
        fCtx.beginPath();
        fCtx.moveTo(-18, -4);
        fCtx.lineTo(-18 - flameLen, 0);
        fCtx.lineTo(-18, 4);
        fCtx.closePath();
        fCtx.fillStyle = isTurbo ? '#ffe600' : 'rgba(0, 247, 255, 0.9)';
        fCtx.shadowColor = isTurbo ? '#ff4500' : '#00f7ff';
        fCtx.shadowBlur = 15;
        fCtx.fill();

        fCtx.restore();

        animId = requestAnimationFrame(flightLoop);
    }

    // ==========================================
    //   PUBLIC API
    // ==========================================

    window.startStarshipFlightMode = function () {
        if (isFlightMode) return;
        isFlightMode = true;
        initFlightCanvas();

        flightCanvas.style.display = 'block';
        cockpitHUD.style.display = 'flex';

        ship.x = window.innerWidth / 2;
        ship.y = window.innerHeight / 2 + 180;
        ship.speed = 2;
        ship.thrustTrail = [];
        ship.laserPulses = [];

        if (window.playShootingStarSwoosh) {
            window.playShootingStarSwoosh(0);
        }

        if (typeof showCustomAlert === 'function') {
            showCustomAlert("🚀 Starship Piloting Mode Engaged! Steer with mouse!", "🛸");
        }

        if (window.boostVibe) window.boostVibe(30);

        animId = requestAnimationFrame(flightLoop);
    };

    window.stopStarshipFlightMode = function () {
        isFlightMode = false;
        if (animId) cancelAnimationFrame(animId);

        if (cockpitHUD) cockpitHUD.style.display = 'none';
        if (flightCanvas) {
            fCtx.clearRect(0, 0, flightCanvas.width, flightCanvas.height);
            flightCanvas.style.display = 'none';
        }

        if (typeof showCustomAlert === 'function') {
            showCustomAlert("🛸 Starship safely docked back to planetary orbit!", "✨");
        }
    };

    // Hotkey: 'V' for Voyager Starship flight mode
    document.addEventListener('keydown', (e) => {
        const tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

        if (e.key.toLowerCase() === 'v') {
            if (isFlightMode) {
                stopStarshipFlightMode();
            } else {
                startStarshipFlightMode();
            }
        }
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFlightCanvas);
    } else {
        initFlightCanvas();
    }

})();

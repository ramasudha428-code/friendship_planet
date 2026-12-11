// ==========================================
//   🌟 CREATIVE ENHANCEMENTS — FRIENDSHIP PLANET
// ==========================================

// ─────────────────────────────────────────
// 1. CURSOR COMET TRAIL
// ─────────────────────────────────────────

(function initCometTrail() {
    const TRAIL_LENGTH = 18;
    const trail = [];
    const colors = ['#00f7ff', '#ff007b', '#ffe600', '#bf00ff', '#00ff9d'];
    let mouseX = -200, mouseY = -200;

    // Create trail particles
    for (let i = 0; i < TRAIL_LENGTH; i++) {
        const dot = document.createElement('div');
        dot.className = 'comet-dot';
        dot.style.cssText = `
            position: fixed;
            pointer-events: none;
            z-index: 99999;
            border-radius: 50%;
            opacity: 0;
            transform: translate(-50%, -50%) scale(1);
            transition: none;
            mix-blend-mode: screen;
        `;
        document.body.appendChild(dot);
        trail.push({ el: dot, x: -200, y: -200 });
    }

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateTrail() {
        let x = mouseX;
        let y = mouseY;

        for (let i = 0; i < TRAIL_LENGTH; i++) {
            const dot = trail[i];
            const prev = trail[i - 1] || { x: mouseX, y: mouseY };

            // Smooth trailing lerp
            dot.x += (prev.x - dot.x) * 0.35;
            dot.y += (prev.y - dot.y) * 0.35;

            const progress = 1 - i / TRAIL_LENGTH;
            const size = progress * 12 + 2;
            const colorIndex = Math.floor((i / TRAIL_LENGTH) * colors.length);
            const color = colors[colorIndex];

            dot.el.style.left = dot.x + 'px';
            dot.el.style.top = dot.y + 'px';
            dot.el.style.width = size + 'px';
            dot.el.style.height = size + 'px';
            dot.el.style.background = color;
            dot.el.style.opacity = progress * 0.7;
            dot.el.style.boxShadow = `0 0 ${size * 2}px ${color}, 0 0 ${size}px ${color}`;
        }

        // First dot follows mouse directly
        trail[0].x = mouseX;
        trail[0].y = mouseY;

        requestAnimationFrame(animateTrail);
    }

    animateTrail();
})();


// ─────────────────────────────────────────
// 2. AURORA BOREALIS BACKGROUND
// ─────────────────────────────────────────

(function initAurora() {
    const canvas = document.createElement('canvas');
    canvas.id = 'auroraCanvas';
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 0;
        pointer-events: none;
        opacity: 0.25;
        mix-blend-mode: screen;
    `;
    document.body.insertBefore(canvas, document.body.firstChild);

    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const bands = [
        { y: 0.15, hue: 170, width: 0.35, speed: 0.0006, offset: 0 },
        { y: 0.25, hue: 280, width: 0.28, speed: 0.0009, offset: 2 },
        { y: 0.10, hue: 140, width: 0.22, speed: 0.0004, offset: 5 },
        { y: 0.30, hue: 320, width: 0.18, speed: 0.0011, offset: 8 },
    ];

    let t = 0;

    function drawAurora() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        bands.forEach(band => {
            const yBase = band.y * canvas.height;
            const waveAmp = canvas.height * band.width;

            const gradient = ctx.createLinearGradient(0, yBase - waveAmp, 0, yBase + waveAmp);
            const alpha = 0.4 + 0.2 * Math.sin(t * band.speed * 500 + band.offset);
            gradient.addColorStop(0, `hsla(${band.hue}, 100%, 60%, 0)`);
            gradient.addColorStop(0.5, `hsla(${band.hue}, 100%, 65%, ${alpha})`);
            gradient.addColorStop(1, `hsla(${band.hue}, 100%, 60%, 0)`);

            ctx.beginPath();
            ctx.moveTo(0, 0);

            // Draw wavy aurora band with sine curves
            const steps = 80;
            for (let i = 0; i <= steps; i++) {
                const px = (i / steps) * canvas.width;
                const wave1 = Math.sin(i * 0.12 + t * band.speed * 300 + band.offset) * 60;
                const wave2 = Math.sin(i * 0.08 + t * band.speed * 200 + band.offset * 1.5) * 40;
                const py = yBase + wave1 + wave2;
                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            }

            for (let i = steps; i >= 0; i--) {
                const px = (i / steps) * canvas.width;
                const wave1 = Math.sin(i * 0.12 + t * band.speed * 300 + band.offset) * 60;
                const wave2 = Math.sin(i * 0.08 + t * band.speed * 200 + band.offset * 1.5) * 40;
                const py = yBase + wave1 + wave2 + waveAmp;
                ctx.lineTo(px, py);
            }

            ctx.closePath();
            ctx.fillStyle = gradient;
            ctx.fill();
        });

        t++;
        requestAnimationFrame(drawAurora);
    }

    drawAurora();
})();


// ─────────────────────────────────────────
// 3. VIBE METER — Friendship Energy Bar
// ─────────────────────────────────────────

(function initVibeMeter() {
    const vibeMessages = [
        '💤 Cosmic Silence...', '🌱 Friendship Sprouting', '✨ Good Vibes Only',
        '🔥 Friendship on Fire!', '🚀 Cosmic BFF Energy!', '💥 MAXIMUM FRIENDSHIP POWER!'
    ];

    const panel = document.createElement('div');
    panel.id = 'vibeMeter';
    panel.innerHTML = `
        <div class="vibe-label">🌌 Friendship Vibe</div>
        <div class="vibe-track">
            <div class="vibe-fill" id="vibeFill"></div>
        </div>
        <div class="vibe-msg" id="vibeMsg">${vibeMessages[0]}</div>
    `;
    panel.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        z-index: 200;
        background: rgba(255,255,255,0.03);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.08);
        border-radius: 20px;
        padding: 12px 20px;
        width: 220px;
        opacity: 0;
        transition: opacity 1s ease;
        display: none;
        flex-direction: column;
        gap: 6px;
    `;
    document.body.appendChild(panel);

    let vibeLevel = 0;
    const maxVibe = 100;

    window.boostVibe = function(amount = 20) {
        vibeLevel = Math.min(maxVibe, vibeLevel + amount);
        updateVibeMeter();

        // Gradually decay
        setTimeout(() => {
            vibeLevel = Math.max(0, vibeLevel - 5);
            updateVibeMeter();
        }, 4000);
    };

    function updateVibeMeter() {
        const fill = document.getElementById('vibeFill');
        const msg = document.getElementById('vibeMsg');
        if (!fill || !msg) return;

        const pct = vibeLevel / maxVibe;
        fill.style.width = (pct * 100) + '%';

        // Hue from cold (blue) to hot (magenta)
        const hue = Math.round(180 + pct * 150);
        fill.style.background = `linear-gradient(90deg, hsl(${hue}, 100%, 55%), hsl(${hue + 40}, 100%, 65%))`;
        fill.style.boxShadow = `0 0 10px hsl(${hue}, 100%, 55%)`;

        const msgIndex = Math.min(vibeMessages.length - 1, Math.floor(pct * vibeMessages.length));
        msg.textContent = vibeMessages[msgIndex];

        // Pulse border on high vibe
        const panelEl = document.getElementById('vibeMeter');
        if (pct > 0.7) {
            panelEl.style.borderColor = `hsl(${hue}, 100%, 55%)`;
            panelEl.style.boxShadow = `0 0 20px hsl(${hue}, 100%, 35%)`;
        } else {
            panelEl.style.borderColor = 'rgba(255,255,255,0.08)';
            panelEl.style.boxShadow = 'none';
        }
    }

    // Show vibe meter when planet screen is visible
    const observer = new MutationObserver(() => {
        const planet = document.getElementById('planet');
        if (planet && planet.style.display !== 'none') {
            panel.style.display = 'flex';
            setTimeout(() => { panel.style.opacity = '1'; }, 100);
        }
    });
    observer.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['style'] });
})();


// ─────────────────────────────────────────
// 4. CONSTELLATION SVG CONNECTOR LINES
// ─────────────────────────────────────────

(function initConstellationLines() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.id = 'constellationSVG';
    svg.setAttribute('style', `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9;
        opacity: 0;
        transition: opacity 1s ease;
    `);
    document.body.appendChild(svg);

    const nodeIds = ['treeNode', 'moonNode', 'cameraNode', 'houseNode'];
    const lines = [];

    // Create lines for each pair
    const pairs = [
        [0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]
    ];

    pairs.forEach(([a, b]) => {
        const line = document.createElementNS(svgNS, 'line');
        line.setAttribute('stroke', 'rgba(0, 247, 255, 0.15)');
        line.setAttribute('stroke-width', '1');
        line.setAttribute('stroke-dasharray', '4 8');
        svg.appendChild(line);
        lines.push({ line, a, b });
    });

    // Add tiny star dots at nodes
    const dots = [];
    nodeIds.forEach(() => {
        const circle = document.createElementNS(svgNS, 'circle');
        circle.setAttribute('r', '3');
        circle.setAttribute('fill', '#00f7ff');
        circle.setAttribute('filter', 'url(#glow)');
        svg.appendChild(circle);
        dots.push(circle);
    });

    // SVG glow filter
    const defs = document.createElementNS(svgNS, 'defs');
    defs.innerHTML = `
        <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
        </filter>
    `;
    svg.insertBefore(defs, svg.firstChild);

    function getNodeCenter(id) {
        const el = document.getElementById(id);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
        };
    }

    function updateLines() {
        const planet = document.getElementById('planet');
        if (!planet || planet.style.display === 'none' || planet.style.opacity === '0') {
            svg.style.opacity = '0';
            requestAnimationFrame(updateLines);
            return;
        }
        svg.style.opacity = '1';

        const centers = nodeIds.map(id => getNodeCenter(id));

        // Update dots
        centers.forEach((center, i) => {
            if (center) {
                dots[i].setAttribute('cx', center.x);
                dots[i].setAttribute('cy', center.y);
            }
        });

        // Update lines
        lines.forEach(({ line, a, b }) => {
            const ca = centers[a];
            const cb = centers[b];
            if (ca && cb) {
                line.setAttribute('x1', ca.x);
                line.setAttribute('y1', ca.y);
                line.setAttribute('x2', cb.x);
                line.setAttribute('y2', cb.y);
            }
        });

        requestAnimationFrame(updateLines);
    }

    updateLines();
})();


// ─────────────────────────────────────────
// 5. FRIENDSHIP TIMELINE MODAL
// ─────────────────────────────────────────

(function initFriendshipTimeline() {
    // Inject Timeline Button into HUD
    function addTimelineButton() {
        if (document.getElementById('timelineBtnHUD') || document.getElementById('timelineBtn')) return;
        const hudTitle = document.querySelector('.hud-title');
        if (!hudTitle) return;

        const btn = document.createElement('button');
        btn.id = 'timelineBtn';
        btn.className = 'premium-btn mini-btn';
        btn.innerHTML = '📅 Timeline';
        btn.style.cssText = `
            position: absolute;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            font-size: 12px;
            padding: 8px 18px;
            z-index: 200;
        `;
        btn.onclick = openTimeline;
        document.getElementById('planet').appendChild(btn);
    }

    // Create Timeline Modal
    const modal = document.createElement('div');
    modal.id = 'timelineModal';
    modal.className = 'planet-modal';
    modal.innerHTML = `
        <div class="glass-card timeline-card">
            <button class="modal-close" onclick="closeModal('timelineModal')">×</button>
            <h2>📅 Friendship Timeline</h2>
            <p style="color:rgba(255,255,255,0.5);font-size:13px;margin-bottom:20px;">A cosmic record of every beautiful friendship moment</p>
            
            <div class="timeline-add-form">
                <input type="text" id="timelineEventInput" class="guest-name-input" placeholder="Describe a friendship moment..." maxlength="80" style="width:100%;margin-bottom:8px;">
                <input type="date" id="timelineDateInput" class="guest-name-input" style="width:100%;margin-bottom:10px;color:white;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.1);padding:8px 15px;border-radius:20px;font-family:inherit;outline:none;">
                <button class="premium-btn mini-btn" onclick="addTimelineEvent()" style="width:100%">✨ Add Moment</button>
            </div>

            <div id="timelineContainer" class="timeline-container">
                <!-- Events injected here -->
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Default events
    const defaultEvents = [
        { date: '2024-01-01', text: '🚀 Friendship Planet was born!', color: '#00f7ff' },
        { date: '2024-03-14', text: '🌟 First star collected together', color: '#ffe600' },
        { date: '2024-07-20', text: '🎁 Secret Gift finally unlocked!', color: '#ff007b' },
        { date: '2024-12-31', text: '🎆 New Year cosmic countdown!', color: '#bf00ff' },
    ];

    function loadTimeline() {
        const saved = localStorage.getItem('fp_timeline');
        return saved ? JSON.parse(saved) : defaultEvents;
    }

    function saveTimeline(events) {
        localStorage.setItem('fp_timeline', JSON.stringify(events));
    }

    function renderTimeline() {
        const container = document.getElementById('timelineContainer');
        if (!container) return;
        const events = loadTimeline();
        events.sort((a, b) => new Date(a.date) - new Date(b.date));

        container.innerHTML = events.map((ev, i) => `
            <div class="timeline-event" style="--ev-color: ${ev.color}; animation-delay: ${i * 0.08}s;">
                <div class="timeline-dot" style="background:${ev.color}; box-shadow:0 0 10px ${ev.color};"></div>
                <div class="timeline-line"></div>
                <div class="timeline-content">
                    <div class="timeline-date">${formatDate(ev.date)}</div>
                    <div class="timeline-text">${ev.text}</div>
                </div>
            </div>
        `).join('');
    }

    function formatDate(dateStr) {
        const d = new Date(dateStr + 'T00:00:00');
        return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    }

    window.addTimelineEvent = function () {
        const text = document.getElementById('timelineEventInput').value.trim();
        const date = document.getElementById('timelineDateInput').value;
        if (!text) { showCustomAlert('Please write a moment!', '📅'); return; }
        if (!date) { showCustomAlert('Please pick a date!', '📅'); return; }

        const colors = ['#00f7ff', '#ffe600', '#ff007b', '#bf00ff', '#00ff9d'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        const events = loadTimeline();
        events.push({ date, text, color });
        saveTimeline(events);

        document.getElementById('timelineEventInput').value = '';
        document.getElementById('timelineDateInput').value = '';

        renderTimeline();
        showCustomAlert('Moment added to the cosmic timeline! ✨', '📅');
        playClickSfx();
        if (window.boostVibe) boostVibe(15);
    };

    window.openTimeline = function () {
        playClickSfx();
        document.getElementById('timelineModal').style.display = 'flex';
        renderTimeline();
    };

    // Wait for planet screen to exist, then add button
    window.addEventListener('load', () => {
        setTimeout(addTimelineButton, 500);
        // Set today's date as default
        const dateInput = document.getElementById('timelineDateInput');
        if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
    });
})();


// ─────────────────────────────────────────
// 6. ORBIT NODE HOVER SPARKLE RINGS
// ─────────────────────────────────────────

(function initOrbitSparkles() {
    function createSparkleRing(node) {
        const colors = ['#00f7ff', '#ff007b', '#ffe600', '#bf00ff'];
        const numSparks = 8;

        for (let i = 0; i < numSparks; i++) {
            const spark = document.createElement('div');
            const angle = (i / numSparks) * Math.PI * 2;
            const color = colors[i % colors.length];

            spark.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: ${color};
                box-shadow: 0 0 8px ${color};
                pointer-events: none;
                z-index: 9999;
                opacity: 1;
                transition: transform 0.6s ease-out, opacity 0.6s ease;
            `;

            const rect = node.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;

            spark.style.left = cx + 'px';
            spark.style.top = cy + 'px';
            spark.style.transform = 'translate(-50%, -50%)';

            document.body.appendChild(spark);

            // Force reflow
            spark.offsetWidth;

            const dist = 50 + Math.random() * 30;
            spark.style.transform = `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist}px)) scale(0.2)`;
            spark.style.opacity = '0';

            setTimeout(() => spark.remove(), 700);
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        const nodeIds = ['treeNode', 'moonNode', 'cameraNode', 'houseNode', 'giftNode'];
        nodeIds.forEach(id => {
            const node = document.getElementById(id);
            if (node) {
                node.addEventListener('mouseenter', () => createSparkleRing(node));
            }
        });
    });
})();


// ─────────────────────────────────────────
// 8. AMBIENT FLOATING PARTICLES ON PLANET
// ─────────────────────────────────────────

(function initAmbientParticles() {
    const colors = ['#00f7ff', '#ff007b', '#ffe600', '#bf00ff', '#00ff9d', '#ffffff'];
    let active = false;
    let particleInterval;

    function spawnParticle() {
        const planet = document.getElementById('planet');
        if (!planet || planet.style.display === 'none') return;

        const p = document.createElement('div');
        p.className = 'ambient-particle';
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 4 + 2;
        const startX = Math.random() * window.innerWidth;
        const duration = Math.random() * 12 + 8;
        const delay = Math.random() * 2;

        p.style.cssText = `
            left: ${startX}px;
            bottom: -10px;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            box-shadow: 0 0 ${size * 3}px ${color};
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
        `;

        planet.appendChild(p);
        setTimeout(() => p.remove(), (duration + delay) * 1000);
    }

    // Watch for planet becoming visible
    const observer = new MutationObserver(() => {
        const planet = document.getElementById('planet');
        const isVisible = planet && planet.style.display !== 'none' && planet.style.opacity !== '0';
        if (isVisible && !active) {
            active = true;
            // Start spawning ambient particles
            particleInterval = setInterval(spawnParticle, 800);
            // Spawn a burst at start
            for (let i = 0; i < 5; i++) setTimeout(spawnParticle, i * 200);
        } else if (!isVisible && active) {
            active = false;
            clearInterval(particleInterval);
        }
    });
    observer.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['style'] });
})();


// ─────────────────────────────────────────
// 9. WELCOME SCREEN RANDOM STARFIELD BURST
// ─────────────────────────────────────────

(function initWelcomeStars() {
    window.addEventListener('load', () => {
        const welcome = document.getElementById('welcome');
        if (!welcome) return;

        const colors = ['#00f7ff', '#ff007b', '#ffe600', '#ffffff', '#bf00ff'];
        for (let i = 0; i < 30; i++) {
            const star = document.createElement('div');
            star.style.cssText = `
                position: absolute;
                width: ${Math.random() * 3 + 1}px;
                height: ${Math.random() * 3 + 1}px;
                border-radius: 50%;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                opacity: ${Math.random() * 0.6 + 0.2};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                pointer-events: none;
                animation: twinkle ${Math.random() * 4 + 2}s infinite ease-in-out ${Math.random() * 3}s;
            `;
            welcome.appendChild(star);
        }
    });
})();


// ─────────────────────────────────────────
// 7. VIBE BOOST HOOKS — inject into existing events
// ─────────────────────────────────────────

// Hook into navigation events to boost vibe
document.addEventListener('click', (e) => {
    const target = e.target.closest('.orbit-node, .premium-btn, .gallery-btn');
    if (target && window.boostVibe) {
        boostVibe(12);
    }
});

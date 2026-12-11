// ==========================================
//  🎮 CATCH THE FALLING STARS — MINI GAME
// ==========================================

(function () {

    // ── Inject HTML Modal ──────────────────────────────
    const modalHTML = `
    <div id="gameModal" class="planet-modal" style="z-index:5000;">
        <div class="game-wrapper glass-card" style="max-width:480px; padding:0; overflow:hidden; border-radius:24px;">

            <!-- Header Bar -->
            <div class="game-header">
                <div class="game-stat">
                    <span class="game-stat-label">SCORE</span>
                    <span class="game-stat-val" id="gameScore">0</span>
                </div>
                <div class="game-title-label">🌟 Star Catcher</div>
                <div class="game-stat" style="text-align:right;">
                    <span class="game-stat-label">LIVES</span>
                    <span class="game-stat-val" id="gameLives">❤️❤️❤️</span>
                </div>
            </div>

            <!-- Canvas Area -->
            <div class="game-canvas-wrap" style="position:relative;">
                <canvas id="gameCanvas" width="480" height="360"></canvas>

                <!-- Overlay screens -->
                <div id="gameStartScreen" class="game-overlay">
                    <div class="game-overlay-content">
                        <div class="game-overlay-icon">🚀</div>
                        <h3>Star Catcher</h3>
                        <p>Catch falling stars with your spaceship!<br>
                        Move with <b>← →</b> keys or <b>drag</b> on mobile.<br>
                        Miss 3 stars and it's game over!</p>
                        <div class="game-controls-hint">
                            <span>⭐ Catch 15 stars → win a Friendship Star!</span>
                        </div>
                        <button class="premium-btn mini-btn" id="gameStartBtn" style="margin-top:18px;">🚀 Launch!</button>
                    </div>
                </div>

                <div id="gameOverScreen" class="game-overlay" style="display:none;">
                    <div class="game-overlay-content">
                        <div class="game-overlay-icon" id="gameOverIcon">💫</div>
                        <h3 id="gameOverTitle">Game Over!</h3>
                        <p id="gameOverMsg">You caught <b id="gameOverScore">0</b> stars!</p>
                        <div id="gameRewardMsg" class="game-reward-msg" style="display:none;">
                            ⭐ You earned a Friendship Star!
                        </div>
                        <div style="display:flex;gap:10px;justify-content:center;margin-top:18px;">
                            <button class="premium-btn mini-btn" id="gameRestartBtn">🔄 Play Again</button>
                            <button class="premium-btn mini-btn secondary-btn" onclick="closeGameModal()">Close</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Footer -->
            <div class="game-footer">
                <span id="gameLevelLabel">Level 1</span>
                <div class="game-progress-wrap">
                    <div class="game-progress-bar" id="gameProgressBar" style="width:0%"></div>
                </div>
                <button class="game-close-btn" onclick="closeGameModal()">✕ Exit</button>
            </div>
        </div>
    </div>`;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // ── Game State ─────────────────────────────────────
    const CANVAS_W = 480;
    const CANVAS_H = 360;
    const STARS_TO_WIN = 15;
    const MAX_LIVES = 3;

    let canvas, ctx;
    let gameRunning = false;
    let animFrame;
    let score = 0;
    let lives = MAX_LIVES;
    let level = 1;
    let fallingObjects = [];
    let particles = [];
    let lastSpawn = 0;
    let spawnInterval = 1400;
    let objectSpeed = 2.2;
    let starsCaught = 0;
    let rewardGiven = false;
    let touchX = null;

    // Spaceship
    const ship = {
        x: CANVAS_W / 2,
        y: CANVAS_H - 44,
        w: 64,
        h: 38,
        speed: 7,
        targetX: CANVAS_W / 2
    };

    // Key state
    const keys = {};

    // Power-up & Combo State
    let magnetTimer = 0;
    let shieldActive = false;
    let timeWarpTimer = 0;
    let comboStreak = 0;

    // ── Falling Object Types ──────────────────────────
    const OBJECT_TYPES = [
        { emoji: '⭐', type: 'star', points: 10, radius: 18, weight: 45 },
        { emoji: '💫', type: 'superstar', points: 25, radius: 20, weight: 15 },
        { emoji: '🌙', type: 'moon', points: 15, radius: 18, weight: 15 },
        { emoji: '💜', type: 'heart', points: 20, radius: 16, weight: 15 },
        { emoji: '🧲', type: 'magnet', points: 25, radius: 20, weight: 8, power: 'magnet' },
        { emoji: '🛡️', type: 'shield', points: 25, radius: 20, weight: 8, power: 'shield' },
        { emoji: '⏱️', type: 'timewarp', points: 20, radius: 20, weight: 7, power: 'timewarp' },
        { emoji: '💎', type: 'gem', points: 50, radius: 20, weight: 10, power: 'gem' },
        { emoji: '☄️', type: 'comet', points: -5, radius: 20, weight: 20, bad: true },
    ];

    function pickType() {
        const total = OBJECT_TYPES.reduce((s, t) => s + t.weight, 0);
        let r = Math.random() * total;
        for (const t of OBJECT_TYPES) {
            r -= t.weight;
            if (r <= 0) return { ...t };
        }
        return { ...OBJECT_TYPES[0] };
    }

    function spawnObject(now) {
        const t = pickType();
        const x = t.radius + Math.random() * (CANVAS_W - t.radius * 2);
        fallingObjects.push({
            ...t,
            x,
            y: -t.radius,
            speed: objectSpeed + Math.random() * 1.2,
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: 0.04 + Math.random() * 0.03,
            wobbleAmp: 18 + Math.random() * 20,
            rotation: 0,
            rotSpeed: (Math.random() - 0.5) * 0.08,
        });
        lastSpawn = now;
    }

    // ── Particle Burst ─────────────────────────────────
    function burst(x, y, color, count = 10) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4 + 1.5;
            particles.push({
                x, y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                decay: 0.035 + Math.random() * 0.03,
                size: Math.random() * 5 + 2,
                color
            });
        }
    }

    function badBurst(x, y) {
        for (let i = 0; i < 12; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 5 + 2;
            particles.push({
                x, y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                decay: 0.04,
                size: Math.random() * 4 + 2,
                color: `hsl(${Math.floor(Math.random() * 30)}, 100%, 55%)`
            });
        }
    }

    // ── Draw Helpers ───────────────────────────────────
    function drawSpaceship(x, y) {
        ctx.save();
        ctx.translate(x, y);

        // Engine glow
        const grd = ctx.createRadialGradient(0, 18, 2, 0, 18, 28);
        grd.addColorStop(0, 'rgba(0,247,255,0.6)');
        grd.addColorStop(1, 'rgba(0,247,255,0)');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.ellipse(0, 22, 18, 14, 0, 0, Math.PI * 2);
        ctx.fill();

        // Body
        ctx.fillStyle = '#1a0a3d';
        ctx.strokeStyle = '#00f7ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -18);       // nose
        ctx.lineTo(26, 16);       // right
        ctx.lineTo(16, 10);
        ctx.lineTo(0, 14);
        ctx.lineTo(-16, 10);
        ctx.lineTo(-26, 16);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Cockpit
        ctx.fillStyle = 'rgba(0,247,255,0.25)';
        ctx.strokeStyle = '#00f7ff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 9, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Wings
        ctx.fillStyle = '#3d1b7a';
        ctx.strokeStyle = '#bf00ff';
        ctx.lineWidth = 1.5;

        // Left wing
        ctx.beginPath();
        ctx.moveTo(-16, 6);
        ctx.lineTo(-34, 20);
        ctx.lineTo(-22, 18);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Right wing
        ctx.beginPath();
        ctx.moveTo(16, 6);
        ctx.lineTo(34, 20);
        ctx.lineTo(22, 18);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Engine flames
        const flameH = 8 + Math.random() * 8;
        ctx.fillStyle = 'rgba(255,160,0,0.8)';
        ctx.beginPath();
        ctx.moveTo(-8, 16);
        ctx.lineTo(0, 16 + flameH);
        ctx.lineTo(8, 16);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(0,247,255,0.5)';
        ctx.beginPath();
        ctx.moveTo(-5, 16);
        ctx.lineTo(0, 16 + flameH * 0.6);
        ctx.lineTo(5, 16);
        ctx.closePath();
        ctx.fill();

        // 🛡️ Shield Bubble
        if (shieldActive) {
            ctx.beginPath();
            ctx.arc(0, 4, 38, 0, Math.PI * 2);
            ctx.strokeStyle = '#00ff9d';
            ctx.lineWidth = 2.5;
            ctx.fillStyle = 'rgba(0, 255, 157, 0.12)';
            ctx.shadowColor = '#00ff9d';
            ctx.shadowBlur = 15;
            ctx.fill();
            ctx.stroke();
        }

        // 🧲 Magnet Aura
        if (magnetTimer > 0) {
            ctx.beginPath();
            ctx.arc(0, 4, 46, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(0, 247, 255, 0.6)';
            ctx.setLineDash([4, 6]);
            ctx.lineWidth = 2;
            ctx.stroke();
        }

        ctx.restore();
    }

    function drawObject(obj) {
        ctx.save();
        ctx.translate(obj.x, obj.y);
        ctx.rotate(obj.rotation);
        ctx.font = `${obj.radius * 1.8}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Glow for good stars
        if (!obj.bad) {
            ctx.shadowColor = obj.type === 'superstar' ? '#ffe600' : '#00f7ff';
            ctx.shadowBlur = 14;
        } else {
            ctx.shadowColor = '#ff4400';
            ctx.shadowBlur = 12;
        }
        ctx.fillText(obj.emoji, 0, 0);
        ctx.restore();
    }

    function drawParticles() {
        particles.forEach(p => {
            ctx.save();
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
    }

    function drawBackground() {
        // Dark space gradient
        const bg = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
        bg.addColorStop(0, '#030112');
        bg.addColorStop(1, '#0a0424');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Twinkling stars (static)
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        for (let i = 0; i < bgStars.length; i++) {
            const s = bgStars[i];
            const twinkle = 0.3 + 0.7 * Math.abs(Math.sin(Date.now() * s.speed + s.phase));
            ctx.globalAlpha = twinkle * s.opacity;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Ground catch zone indicator
        const grad = ctx.createLinearGradient(0, CANVAS_H - 50, 0, CANVAS_H);
        grad.addColorStop(0, 'rgba(0,247,255,0)');
        grad.addColorStop(1, 'rgba(0,247,255,0.06)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, CANVAS_H - 50, CANVAS_W, 50);

        // Catch zone line
        ctx.strokeStyle = 'rgba(0,247,255,0.12)';
        ctx.lineWidth = 1;
        ctx.setLineDash([6, 10]);
        ctx.beginPath();
        ctx.moveTo(0, CANVAS_H - 8);
        ctx.lineTo(CANVAS_W, CANVAS_H - 8);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    // Pre-generate bg stars
    const bgStars = Array.from({ length: 55 }, () => ({
        x: Math.random() * CANVAS_W,
        y: Math.random() * CANVAS_H * 0.8,
        r: Math.random() * 1.2 + 0.3,
        opacity: Math.random() * 0.5 + 0.2,
        speed: 0.0005 + Math.random() * 0.001,
        phase: Math.random() * Math.PI * 2
    }));

    // ── Update Logic ───────────────────────────────────
    function updateShip() {
        if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
            ship.x -= ship.speed;
        }
        if (keys['ArrowRight'] || keys['d'] || keys['D']) {
            ship.x += ship.speed;
        }

        // Mouse/touch tracking
        if (touchX !== null) {
            ship.x += (touchX - ship.x) * 0.18;
        }

        ship.x = Math.max(ship.w / 2, Math.min(CANVAS_W - ship.w / 2, ship.x));
    }

    function updateObjects(now) {
        // Timers
        if (magnetTimer > 0) magnetTimer--;
        if (timeWarpTimer > 0) timeWarpTimer--;

        // Spawn
        if (now - lastSpawn > spawnInterval) {
            spawnObject(now);
        }

        // Move & check
        for (let i = fallingObjects.length - 1; i >= 0; i--) {
            const obj = fallingObjects[i];

            // 🧲 Magnet attraction
            if (magnetTimer > 0 && !obj.bad) {
                const pullDx = ship.x - obj.x;
                const pullDy = ship.y - obj.y;
                const pullDist = Math.hypot(pullDx, pullDy);
                if (pullDist < 190 && pullDist > 5) {
                    obj.x += (pullDx / pullDist) * 5.8;
                    obj.y += (pullDy / pullDist) * 5.8;
                }
            }

            const effectiveSpeed = timeWarpTimer > 0 ? obj.speed * 0.55 : obj.speed;
            obj.wobble += obj.wobbleSpeed;
            obj.x += Math.sin(obj.wobble) * obj.wobbleAmp * 0.015;
            obj.y += effectiveSpeed;
            obj.rotation += obj.rotSpeed;

            // Catch check
            const dx = obj.x - ship.x;
            const dy = obj.y - ship.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < obj.radius + 30) {
                fallingObjects.splice(i, 1);
                if (obj.bad) {
                    if (shieldActive) {
                        shieldActive = false;
                        burst(ship.x, ship.y, '#00ff9d', 16);
                        showGameAlert('🛡️ Shield Absorbed Comet!', '#00ff9d');
                        if (window.playSynthChime) window.playSynthChime(660, 0.4);
                    } else {
                        lives--;
                        comboStreak = 0;
                        badBurst(obj.x, obj.y);
                        showGameAlert('💥 Ouch! Comet hit!', '#ff4400');
                        screenShake();
                    }
                } else {
                    comboStreak++;
                    const mult = comboStreak >= 6 ? 3 : comboStreak >= 3 ? 2 : 1;
                    const earned = obj.points * mult;
                    score += earned;
                    starsCaught++;

                    if (obj.power === 'magnet') {
                        magnetTimer = 350;
                        showGameAlert('🧲 Magnet Activated!', '#00f7ff');
                    } else if (obj.power === 'shield') {
                        shieldActive = true;
                        showGameAlert('🛡️ Shield Armed!', '#00ff9d');
                    } else if (obj.power === 'timewarp') {
                        timeWarpTimer = 220;
                        showGameAlert('⏱️ Time Slowed Down!', '#ffe600');
                    } else if (obj.power === 'gem') {
                        burst(obj.x, obj.y, '#ff007b', 24);
                        showGameAlert('💎 SUPER GEM! +' + earned, '#ff007b');
                    } else if (mult > 1) {
                        showGameAlert(`🔥 ${mult}x COMBO! (+${earned})`, '#ffe600');
                    } else {
                        showGameAlert(`+${earned} ${obj.emoji}`, '#00f7ff');
                    }

                    if (window.playSynthChime) {
                        window.playSynthChime(880 + Math.min(600, comboStreak * 60), 0.3);
                    }

                    const color = obj.type === 'superstar' ? '#ffe600' :
                        obj.type === 'gem' ? '#ff007b' :
                        obj.type === 'magnet' ? '#00f7ff' :
                        obj.type === 'shield' ? '#00ff9d' : '#00f7ff';
                    burst(obj.x, obj.y, color, 14);
                }
                updateHUD();
                continue;
            }

            // Missed — off screen
            if (obj.y > CANVAS_H + obj.radius) {
                fallingObjects.splice(i, 1);
                if (!obj.bad) {
                    lives--;
                    comboStreak = 0;
                    showGameAlert('💔 Missed!', '#ff6b8a');
                    screenShake();
                    updateHUD();
                }
            }
        }
    }

    function updateParticles() {
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.08; // gravity
            p.vx *= 0.97;
            p.life -= p.decay;
            if (p.life <= 0) particles.splice(i, 1);
        }
    }

    function updateLevel() {
        const newLevel = Math.floor(starsCaught / 5) + 1;
        if (newLevel !== level) {
            level = newLevel;
            objectSpeed = 2.2 + (level - 1) * 0.5;
            spawnInterval = Math.max(600, 1400 - (level - 1) * 120);
            document.getElementById('gameLevelLabel').textContent = `Level ${level}`;
            showGameAlert(`⬆️ Level ${level}!`, '#ffe600');
        }

        // Progress bar
        const progress = (starsCaught % 5) / 5 * 100;
        document.getElementById('gameProgressBar').style.width = progress + '%';
    }

    // ── Screen shake ───────────────────────────────────
    let shakeOffset = { x: 0, y: 0 };
    let shakeMag = 0;

    function screenShake() {
        shakeMag = 8;
    }

    function applyShake() {
        if (shakeMag > 0.3) {
            shakeOffset.x = (Math.random() - 0.5) * shakeMag;
            shakeOffset.y = (Math.random() - 0.5) * shakeMag;
            shakeMag *= 0.7;
        } else {
            shakeOffset.x = 0;
            shakeOffset.y = 0;
            shakeMag = 0;
        }
    }

    // ── In-canvas floating alerts ──────────────────────
    const gameAlerts = [];

    function showGameAlert(text, color) {
        gameAlerts.push({ text, color, y: CANVAS_H - 80, life: 1, decay: 0.025 });
    }

    function drawGameAlerts() {
        gameAlerts.forEach(a => {
            ctx.save();
            ctx.globalAlpha = a.life;
            ctx.font = 'bold 15px Outfit, sans-serif';
            ctx.fillStyle = a.color;
            ctx.shadowColor = a.color;
            ctx.shadowBlur = 8;
            ctx.textAlign = 'center';
            ctx.fillText(a.text, CANVAS_W / 2, a.y);
            ctx.restore();
            a.y -= 1.2;
            a.life -= a.decay;
        });
        for (let i = gameAlerts.length - 1; i >= 0; i--) {
            if (gameAlerts[i].life <= 0) gameAlerts.splice(i, 1);
        }
    }

    // ── HUD Update ─────────────────────────────────────
    function updateHUD() {
        document.getElementById('gameScore').textContent = score;
        const heartStr = '❤️'.repeat(Math.max(0, lives)) + '🖤'.repeat(Math.max(0, MAX_LIVES - lives));
        document.getElementById('gameLives').textContent = heartStr;
    }

    // ── Main Loop ──────────────────────────────────────
    function gameLoop(now) {
        if (!gameRunning) return;

        // Check win/lose
        if (starsCaught >= STARS_TO_WIN) {
            endGame(true);
            return;
        }
        if (lives <= 0) {
            endGame(false);
            return;
        }

        applyShake();

        ctx.save();
        ctx.translate(shakeOffset.x, shakeOffset.y);

        drawBackground();
        updateShip();
        updateObjects(now);
        updateParticles();
        updateLevel();

        // Draw objects
        fallingObjects.forEach(drawObject);

        // Draw particles
        drawParticles();

        // Draw spaceship
        drawSpaceship(ship.x, ship.y);

        // Draw alerts
        drawGameAlerts();

        ctx.restore();

        animFrame = requestAnimationFrame(gameLoop);
    }

    // ── Start / End ────────────────────────────────────
    function startGame() {
        score = 0;
        lives = MAX_LIVES;
        level = 1;
        starsCaught = 0;
        rewardGiven = false;
        fallingObjects = [];
        particles = [];
        gameAlerts.length = 0;
        objectSpeed = 2.2;
        spawnInterval = 1400;
        ship.x = CANVAS_W / 2;

        // Reset power-ups
        magnetTimer = 0;
        shieldActive = false;
        timeWarpTimer = 0;
        comboStreak = 0;

        document.getElementById('gameStartScreen').style.display = 'none';
        document.getElementById('gameOverScreen').style.display = 'none';
        document.getElementById('gameLevelLabel').textContent = 'Level 1';
        document.getElementById('gameProgressBar').style.width = '0%';

        updateHUD();
        gameRunning = true;

        cancelAnimationFrame(animFrame);
        animFrame = requestAnimationFrame(gameLoop);
    }

    function endGame(won) {
        gameRunning = false;
        cancelAnimationFrame(animFrame);

        const overlay = document.getElementById('gameOverScreen');
        const icon = document.getElementById('gameOverIcon');
        const title = document.getElementById('gameOverTitle');
        const msg = document.getElementById('gameOverMsg');
        const rewardMsg = document.getElementById('gameRewardMsg');

        document.getElementById('gameOverScore').textContent = starsCaught;

        const prevBest = parseInt(localStorage.getItem('fp_game_highscore') || '0');
        const newBest = Math.max(score, prevBest);
        localStorage.setItem('fp_game_highscore', newBest);

        let rank = score >= 350 ? '💎 Diamond Cosmic Legend' :
                   score >= 200 ? '🥇 Gold Nebula Master' :
                   score >= 100 ? '🥈 Silver Star-Surfer' : '🥉 Bronze Starlight Cadet';

        if (won) {
            icon.textContent = '🏆';
            title.textContent = 'You Win! Amazing!';
            msg.innerHTML = `You caught all <b>${STARS_TO_WIN}</b> stars! Score: <b>${score}</b><br><span style="color:#00f7ff;font-size:12px;display:block;margin-top:6px;">Rank: <b>${rank}</b> • Personal Best: <b>${newBest} pts</b></span>`;

            // Award a friendship star
            if (!rewardGiven && window.collectStar) {
                rewardGiven = true;
                rewardMsg.style.display = 'block';
                setTimeout(() => {
                    collectStar('game', null);
                    if (window.boostVibe) boostVibe(40);
                    if (window.showCustomAlert) showCustomAlert('⭐ Game Star Collected! 🎮', '🏆');
                }, 800);
            }

            // Victory celebration
            for (let i = 0; i < 6; i++) {
                setTimeout(() => {
                    if (window.triggerSecretGiftCelebration) return; // don't override
                    const colors = ['#ffe600', '#00f7ff', '#ff007b', '#bf00ff', '#00ff9d'];
                    burst(
                        Math.random() * CANVAS_W,
                        Math.random() * CANVAS_H * 0.5,
                        colors[i % colors.length],
                        20
                    );
                    ctx.save();
                    drawBackground();
                    drawParticles();
                    updateParticles();
                    ctx.restore();
                }, i * 200);
            }
        } else {
            icon.textContent = '💫';
            title.textContent = 'Game Over!';
            msg.innerHTML = `You caught <b>${starsCaught}</b> stars! Score: <b>${score}</b><br><span style="color:#00f7ff;font-size:12px;display:block;margin-top:6px;">Rank: <b>${rank}</b> • Personal Best: <b>${newBest} pts</b></span>`;
            rewardMsg.style.display = 'none';
            if (window.boostVibe) boostVibe(10);
        }

        setTimeout(() => {
            overlay.style.display = 'flex';
        }, won ? 1000 : 300);
    }

    // ── Controls ───────────────────────────────────────
    document.addEventListener('keydown', e => { keys[e.key] = true; });
    document.addEventListener('keyup', e => { keys[e.key] = false; });

    // Mouse/Touch tracking on canvas
    function setupCanvasControls() {
        canvas.addEventListener('mousemove', e => {
            const rect = canvas.getBoundingClientRect();
            touchX = (e.clientX - rect.left) * (CANVAS_W / rect.width);
        });
        canvas.addEventListener('mouseleave', () => { touchX = null; });

        canvas.addEventListener('touchmove', e => {
            e.preventDefault();
            const rect = canvas.getBoundingClientRect();
            touchX = (e.touches[0].clientX - rect.left) * (CANVAS_W / rect.width);
        }, { passive: false });
        canvas.addEventListener('touchend', () => { touchX = null; });
    }

    // ── Public API ─────────────────────────────────────
    window.openGameModal = function () {
        if (window.playClickSfx) playClickSfx();
        const modal = document.getElementById('gameModal');
        modal.style.display = 'flex';

        if (!canvas) {
            canvas = document.getElementById('gameCanvas');
            ctx = canvas.getContext('2d');
            setupCanvasControls();
        }

        // Show start screen
        document.getElementById('gameStartScreen').style.display = 'flex';
        document.getElementById('gameOverScreen').style.display = 'none';
        gameRunning = false;

        // Draw initial background
        drawBackground();
        drawSpaceship(ship.x, ship.y);
    };

    window.closeGameModal = function () {
        gameRunning = false;
        cancelAnimationFrame(animFrame);
        if (window.playClickSfx) playClickSfx();
        document.getElementById('gameModal').style.display = 'none';
    };

    // Wire up buttons after DOM is ready
    window.addEventListener('load', () => {
        document.getElementById('gameStartBtn').addEventListener('click', startGame);
        document.getElementById('gameRestartBtn').addEventListener('click', startGame);
    });

})();

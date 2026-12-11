// ============================================================
//   🎶 WEB AUDIO SYNTHESIZER & CELESTIAL SOUNDSCAPES
//   100% Standalone Generative Soundscapes & Interactive SFX
// ============================================================

(function () {
    'use strict';

    let audioCtx = null;
    let masterGain = null;
    let currentSoundscape = 'mp3'; // 'mp3', 'nebula', 'chimes', 'waves'
    let soundscapeNode = null;
    let chimesInterval = null;

    function getAudioContext() {
        if (!audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) {
                audioCtx = new AudioContextClass();
                masterGain = audioCtx.createGain();
                masterGain.gain.setValueAtTime(0.5, audioCtx.currentTime);
                masterGain.connect(audioCtx.destination);
            }
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    // ──────────────────────────────────────────
    // §1 INTERACTIVE CELESTIAL SFX
    // ──────────────────────────────────────────

    // Crystalline Bell / Chime tone
    window.playSynthChime = function (freq = 880, duration = 1.2) {
        const ctx = getAudioContext();
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2.76, ctx.currentTime);

        const now = ctx.currentTime;
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.28, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        overtone.connect(gain);
        gain.connect(masterGain);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + duration);
        overtone.stop(now + duration);
    };

    // Celestial Arpeggio Harp Strum
    window.playCelestialHarp = function (notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]) {
        const ctx = getAudioContext();
        if (!ctx) return;

        notes.forEach((freq, idx) => {
            setTimeout(() => {
                window.playSynthChime(freq, 1.6);
            }, idx * 75);
        });
    };

    // Shooting Star Swoosh with Stereo Pan
    window.playShootingStarSwoosh = function (panVal = 0) {
        const ctx = getAudioContext();
        if (!ctx) return;

        const bufferSize = ctx.sampleRate * 1.0;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.Q.value = 4.0;

        const now = ctx.currentTime;
        filter.frequency.setValueAtTime(300, now);
        filter.frequency.exponentialRampToValueAtTime(3200, now + 0.4);
        filter.frequency.exponentialRampToValueAtTime(400, now + 0.95);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.2, now + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

        // Panner if available
        if (ctx.createStereoPanner) {
            const panner = ctx.createStereoPanner();
            panner.pan.setValueAtTime(panVal, now);
            noise.connect(filter);
            filter.connect(gain);
            gain.connect(panner);
            panner.connect(masterGain);
        } else {
            noise.connect(filter);
            filter.connect(gain);
            gain.connect(masterGain);
        }

        noise.start(now);
        noise.stop(now + 1.0);

        // High shimmer bell note
        setTimeout(() => {
            window.playSynthChime(1567.98, 1.4); // G6 note
        }, 300);
    };

    // Sub-bass planetary shockwave rumble
    window.playPlanetShockwaveAudio = function () {
        const ctx = getAudioContext();
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const now = ctx.currentTime;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(35, now + 0.6);

        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(now);
        osc.stop(now + 0.7);
    };

    // ──────────────────────────────────────────
    // §2 GENERATIVE COSMIC SOUNDSCAPES
    // ──────────────────────────────────────────

    function stopCurrentSoundscape() {
        if (soundscapeNode) {
            try {
                if (soundscapeNode.stop) soundscapeNode.stop();
                if (soundscapeNode.disconnect) soundscapeNode.disconnect();
            } catch (e) {}
            soundscapeNode = null;
        }
        if (chimesInterval) {
            clearInterval(chimesInterval);
            chimesInterval = null;
        }
    }

    // 1. Nebula Drone (Deep ethereal binaural meditation pad)
    function startNebulaDrone() {
        const ctx = getAudioContext();
        if (!ctx) return;
        stopCurrentSoundscape();

        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const osc3 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(110, ctx.currentTime); // A2

        osc2.type = 'sawtooth';
        osc2.frequency.setValueAtTime(110.8, ctx.currentTime); // Detuned for warmth

        osc3.type = 'sine';
        osc3.frequency.setValueAtTime(55, ctx.currentTime); // A1 Sub

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(320, ctx.currentTime);
        filter.Q.value = 2.0;

        // Filter modulation LFO
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.12, ctx.currentTime);
        lfoGain.gain.setValueAtTime(140, ctx.currentTime);
        lfo.connect(filter.frequency);

        gain.gain.setValueAtTime(0.01, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 3.0);

        osc1.connect(filter);
        osc2.connect(filter);
        osc3.connect(gain);
        filter.connect(gain);
        gain.connect(masterGain);

        osc1.start();
        osc2.start();
        osc3.start();
        lfo.start();

        soundscapeNode = {
            stop: () => {
                gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 1.0);
                setTimeout(() => {
                    osc1.stop();
                    osc2.stop();
                    osc3.stop();
                    lfo.stop();
                }, 1000);
            }
        };
    }

    // 2. Celestial Wind Chimes (Gentle pentatonic space chimes)
    function startCelestialChimes() {
        const ctx = getAudioContext();
        if (!ctx) return;
        stopCurrentSoundscape();

        const pentatonicScale = [
            523.25, 587.33, 659.25, 783.99, 880.00,
            1046.50, 1174.66, 1318.51, 1567.98, 1760.00
        ];

        function playRandomChime() {
            if (currentSoundscape !== 'chimes') return;
            const note = pentatonicScale[Math.floor(Math.random() * pentatonicScale.length)];
            window.playSynthChime(note, Math.random() * 1.5 + 1.0);

            // Stardust particle in HUD
            const eq = document.getElementById('eqVisualizer');
            if (eq) {
                eq.classList.add('playing');
                setTimeout(() => eq.classList.remove('playing'), 600);
            }
        }

        playRandomChime();
        chimesInterval = setInterval(playRandomChime, 1800);
    }

    // 3. Stardust Rain & Cosmic Waves
    function startCosmicWaves() {
        const ctx = getAudioContext();
        if (!ctx) return;
        stopCurrentSoundscape();

        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0.0;

        // Pink noise generation
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            lastOut = (lastOut + (0.02 * white)) / 1.02;
            data[i] = lastOut * 3.5;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(450, ctx.currentTime);

        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.08, ctx.currentTime);
        lfoGain.gain.setValueAtTime(250, ctx.currentTime);
        lfo.connect(filter.frequency);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.01, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 2.0);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);

        noise.start();
        lfo.start();

        soundscapeNode = {
            stop: () => {
                gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 1.0);
                setTimeout(() => {
                    noise.stop();
                    lfo.stop();
                }, 1000);
            }
        };
    }

    // Switch soundscapes seamlessly
    window.switchSoundscape = function (mode) {
        currentSoundscape = mode;
        const mp3Audio = document.getElementById('friendshipMusic');
        const trackTitle = document.querySelector('.audio-track-name');
        const eq = document.getElementById('eqVisualizer');
        const toggleBtn = document.getElementById('musicToggleBtn');

        if (mode === 'mp3') {
            stopCurrentSoundscape();
            if (mp3Audio) {
                mp3Audio.play().then(() => {
                    if (toggleBtn) toggleBtn.innerHTML = '⏸';
                    if (eq) eq.classList.add('playing');
                }).catch(() => {});
            }
            if (trackTitle) trackTitle.textContent = '🎵 Friendship Theme (Ambient)';
        } else {
            if (mp3Audio) mp3Audio.pause();
            if (toggleBtn) toggleBtn.innerHTML = '⏸';
            if (eq) eq.classList.add('playing');

            if (mode === 'nebula') {
                startNebulaDrone();
                if (trackTitle) trackTitle.textContent = '🌌 Deep Nebula Meditation';
            } else if (mode === 'chimes') {
                startCelestialChimes();
                if (trackTitle) trackTitle.textContent = '🌠 Celestial Wind Chimes';
            } else if (mode === 'waves') {
                startCosmicWaves();
                if (trackTitle) trackTitle.textContent = '🌧️ Cosmic Dust & Rain';
            }
        }

        if (typeof showCustomAlert === 'function') {
            showCustomAlert(`Soundscape: ${trackTitle ? trackTitle.textContent : mode}`, "🎶");
        }
    };

    // ──────────────────────────────────────────
    // §3 CELESTIAL KEYBOARD PIANO (Keys 1-7 or Q-U)
    // ──────────────────────────────────────────

    const KEY_NOTE_MAP = {
        '1': 523.25, // C5
        '2': 587.33, // D5
        '3': 659.25, // E5
        '4': 698.46, // F5
        '5': 783.99, // G5
        '6': 880.00, // A5
        '7': 987.77, // B5
        '8': 1046.50 // C6
    };

    const NOTE_COLORS = ['#00f7ff', '#00ff9d', '#ffe600', '#ff007b', '#bf00ff', '#ff8800', '#ffffff', '#00f7ff'];

    document.addEventListener('keydown', (e) => {
        // Ignore if user is currently typing in an input or textarea
        const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
        if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;

        const freq = KEY_NOTE_MAP[e.key];
        if (freq) {
            window.playSynthChime(freq, 1.4);
            const idx = parseInt(e.key) - 1;
            const color = NOTE_COLORS[idx % NOTE_COLORS.length];
            spawnMusicalNoteParticle(color, e.key);
            if (window.boostVibe) window.boostVibe(6);
        }
    });

    function spawnMusicalNoteParticle(color, keyNum) {
        const notes = ['🎵', '🎶', '✨', '⭐', '💫'];
        const icon = notes[Math.floor(Math.random() * notes.length)];
        const p = document.createElement('div');
        p.className = 'celestial-note-particle';
        p.textContent = icon;

        const x = window.innerWidth / 2 + (parseInt(keyNum) - 4.5) * 50 + (Math.random() * 20 - 10);
        const y = window.innerHeight / 2 + 120 + (Math.random() * 20 - 10);

        p.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: 22px;
            color: ${color};
            text-shadow: 0 0 15px ${color};
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%) scale(0.6);
            transition: all 0.85s cubic-bezier(0.1, 0.8, 0.3, 1);
            opacity: 1;
        `;
        document.body.appendChild(p);

        requestAnimationFrame(() => {
            p.style.transform = `translate(calc(-50% + ${Math.random() * 60 - 30}px), calc(-50% - 90px)) scale(1.4)`;
            p.style.opacity = '0';
        });

        setTimeout(() => p.remove(), 900);
    }

})();

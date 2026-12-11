// ============================================================
//   📀 VOYAGER GOLDEN RECORD & COSMIC TIME CAPSULE
//   Interstellar Friendship Archive & Future Message Vault
// ============================================================

(function () {
    'use strict';

    let isPlaying = false;
    let audioLoopTimer = null;
    let discRotation = 0;
    let animFrame = null;

    // Web Audio synthesizer for nostalgic celestial Golden Record tones
    let actx = null;
    let masterGain = null;

    function getAudioCtx() {
        if (!actx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                actx = new AudioCtx();
                masterGain = actx.createGain();
                masterGain.gain.value = 0.25;
                masterGain.connect(actx.destination);
            }
        }
        if (actx && actx.state === 'suspended') {
            actx.resume();
        }
        return actx;
    }

    const GOLDEN_CHORDS = [
        [261.63, 329.63, 392.00, 523.25], // C Major celestial
        [293.66, 369.99, 440.00, 587.33], // D Major radiant
        [349.23, 440.00, 523.25, 698.46], // F Major warmth
        [392.00, 493.88, 587.33, 783.99], // G Major cosmic
        [220.00, 261.63, 329.63, 440.00]  // A minor eternity
    ];
    let chordIndex = 0;

    function playGoldenRecordChord() {
        const ctx = getAudioCtx();
        if (!ctx || !isPlaying) return;

        const chord = GOLDEN_CHORDS[chordIndex % GOLDEN_CHORDS.length];
        chordIndex++;
        const now = ctx.currentTime;

        chord.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = i % 2 === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq, now);

            // Vinyl warmth subtle vibrato
            const lfo = ctx.createOscillator();
            const lfoGain = ctx.createGain();
            lfo.frequency.value = 4.5 + Math.random();
            lfoGain.gain.value = 2.5;
            lfo.connect(osc.frequency);
            lfo.start(now);
            lfo.stop(now + 3.8);

            g.gain.setValueAtTime(0.001, now);
            g.gain.linearRampToValueAtTime(0.08, now + 0.6);
            g.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

            osc.connect(g);
            g.connect(masterGain);

            osc.start(now);
            osc.stop(now + 4.0);
        });

        // Add subtle cosmic pulsar click
        const clickOsc = ctx.createOscillator();
        const clickGain = ctx.createGain();
        clickOsc.type = 'sawtooth';
        clickOsc.frequency.setValueAtTime(800 + Math.random() * 400, now);
        clickGain.gain.setValueAtTime(0.02, now);
        clickGain.exponentialRampToValueAtTime(0.0001, now + 0.08);
        clickOsc.connect(clickGain);
        clickGain.connect(masterGain);
        clickOsc.start(now);
        clickOsc.stop(now + 0.1);

        if (isPlaying) {
            audioLoopTimer = setTimeout(playGoldenRecordChord, 3500);
        }
    }

    window.toggleGoldenRecordPlay = function () {
        const btn = document.getElementById('recordPlayBtn');
        const needle = document.getElementById('turntableNeedle');
        const record = document.getElementById('goldenDisc');

        if (!isPlaying) {
            isPlaying = true;
            getAudioCtx();
            if (btn) btn.innerHTML = '⏸️ Pause Transmission';
            if (needle) needle.classList.add('playing');
            if (record) record.classList.add('spinning');
            playGoldenRecordChord();
            if (window.showToast) window.showToast('📀 Voyager Golden Record Playing Extraterrestrial Transmission!');
        } else {
            isPlaying = false;
            if (audioLoopTimer) clearTimeout(audioLoopTimer);
            if (btn) btn.innerHTML = '▶️ Play Interstellar Sounds';
            if (needle) needle.classList.remove('playing');
            if (record) record.classList.remove('spinning');
            if (window.showToast) window.showToast('⏸️ Golden Record Paused.');
        }
    };

    // Modal open/close
    window.openGoldenRecordModal = function () {
        const modal = document.getElementById('goldenRecordModal');
        if (!modal) return;
        modal.classList.add('active');
        loadSavedTimeCapsule();
        drawPlaqueCanvas();
    };

    window.closeGoldenRecordModal = function () {
        const modal = document.getElementById('goldenRecordModal');
        if (!modal) return;
        modal.classList.remove('active');
        if (isPlaying) {
            window.toggleGoldenRecordPlay();
        }
    };

    // Time Capsule Management
    const CAPSULE_STORAGE_KEY = 'fp_golden_record_capsule';

    window.sealTimeCapsule = function () {
        const friendName = (document.getElementById('capsuleFriendName')?.value || '').trim();
        const pledge = (document.getElementById('capsulePledgeText')?.value || '').trim();
        const unlockYears = parseInt(document.getElementById('capsuleYearsSelect')?.value || '1', 10);

        if (!pledge) {
            if (window.showToast) window.showToast('✍️ Please write a friendship message to seal!');
            return;
        }

        const sealDate = new Date();
        const unlockDate = new Date(sealDate.getTime() + unlockYears * 365.25 * 24 * 60 * 60 * 1000);

        const capsuleData = {
            friend: friendName || 'Dearest Friend',
            pledge: pledge,
            sealedAt: sealDate.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }),
            unlockDateStr: unlockDate.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }),
            unlockTimestamp: unlockDate.getTime(),
            id: 'CAPSULE-' + Date.now().toString(36).toUpperCase()
        };

        try {
            localStorage.setItem(CAPSULE_STORAGE_KEY, JSON.stringify(capsuleData));
        } catch (e) {
            console.warn('Capsule save error:', e);
        }

        if (window.playCelestialChime) window.playCelestialChime(880, 'sine', 1.5);
        if (window.createStardustBurst) {
            const btn = document.getElementById('sealCapsuleBtn');
            if (btn) {
                const rect = btn.getBoundingClientRect();
                window.createStardustBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 35);
            }
        }
        if (window.showToast) window.showToast('🔒 Time Capsule sealed & beamed into deep space!');
        loadSavedTimeCapsule();
    };

    function loadSavedTimeCapsule() {
        const displayEl = document.getElementById('sealedCapsuleDisplay');
        const formEl = document.getElementById('capsuleFormSection');
        if (!displayEl) return;

        let data = null;
        try {
            data = JSON.parse(localStorage.getItem(CAPSULE_STORAGE_KEY));
        } catch (e) {}

        if (data && data.pledge) {
            displayEl.style.display = 'block';
            if (formEl) formEl.style.display = 'none';

            const now = Date.now();
            const isUnlocked = now >= data.unlockTimestamp;

            document.getElementById('capsuleDisplayFriend').textContent = data.friend;
            document.getElementById('capsuleDisplaySealed').textContent = 'Sealed: ' + data.sealedAt;
            document.getElementById('capsuleDisplayUnlock').textContent = 'Scheduled Unlock: ' + data.unlockDateStr;

            const msgEl = document.getElementById('capsuleDisplayPledge');
            if (isUnlocked) {
                msgEl.textContent = `"${data.pledge}"`;
                msgEl.style.filter = 'none';
                document.getElementById('capsuleLockStatus').innerHTML = '🔓 <b style="color:#00ff9d;">UNLOCKED & REVEALED</b>';
            } else {
                msgEl.textContent = `"${data.pledge}"`;
                msgEl.style.filter = 'none'; // Visible to creator with a cosmic seal indicator
                document.getElementById('capsuleLockStatus').innerHTML = `🔒 <b>SEALED UNTIL ${data.unlockDateStr}</b>`;
            }
        } else {
            displayEl.style.display = 'none';
            if (formEl) formEl.style.display = 'block';
        }
    }

    window.resetTimeCapsule = function () {
        if (!confirm('Seal a new Time Capsule message? The previous archive will be refreshed.')) return;
        localStorage.removeItem(CAPSULE_STORAGE_KEY);
        loadSavedTimeCapsule();
        if (window.showToast) window.showToast('✨ Ready to forge a new interstellar message!');
    };

    // Draw high-resolution Voyager Plaque Canvas for visual display & export
    function drawPlaqueCanvas() {
        const cvs = document.getElementById('plaqueCanvas');
        if (!cvs) return;
        const ctx = cvs.getContext('2d');
        const W = cvs.width;
        const H = cvs.height;

        // Background gold shimmer gradient
        const bg = ctx.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, '#ffd700');
        bg.addColorStop(0.3, '#d4af37');
        bg.addColorStop(0.7, '#aa7c11');
        bg.addColorStop(1, '#664600');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // Circular phonograph disc outline
        const cx = W / 2;
        const cy = H / 2;
        const radius = Math.min(W, H) * 0.44;

        // Grooves
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
        for (let r = radius * 0.35; r < radius; r += 5) {
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Center hub
        const hubGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, radius * 0.3);
        hubGrad.addColorStop(0, '#fff4a3');
        hubGrad.addColorStop(0.7, '#b8860b');
        hubGrad.addColorStop(1, '#3b2904');
        ctx.fillStyle = hubGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 0.3, 0, Math.PI * 2);
        ctx.fill();

        // Pulsar map lines (Voyager pulsar beacon map)
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        const pulsarAngles = [0, 0.4, 0.9, 1.3, 1.8, 2.2, 2.7, 3.2, 3.7, 4.2, 4.8, 5.3, 5.7, 6.1];
        pulsarAngles.forEach((ang, idx) => {
            const length = 40 + ((idx * 17) % 65);
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang) * length, cy + Math.sin(ang) * length);
            ctx.stroke();

            // Binary tick marks
            const endX = cx + Math.cos(ang) * length;
            const endY = cy + Math.sin(ang) * length;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(endX, endY, 2.5, 0, Math.PI * 2);
            ctx.fill();
        });

        // Hydrogen transition diagram at top
        ctx.strokeStyle = 'rgba(0,0,0,0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx - 35, cy - radius * 0.65, 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + 35, cy - radius * 0.65, 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 23, cy - radius * 0.65);
        ctx.lineTo(cx + 23, cy - radius * 0.65);
        ctx.stroke();

        // Central spindle hole
        ctx.fillStyle = '#110d05';
        ctx.beginPath();
        ctx.arc(cx, cy, 7, 0, Math.PI * 2);
        ctx.fill();

        // Friendship Record inscription text around ring
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = '#2a1a00';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('✦ SOUNDS OF EARTH & FRIENDSHIP ✦ TO THE MAKERS OF MUSIC ✦ ALL WORLDS ✦', 0, radius * 0.22);
        ctx.restore();
    }

    // Export Voyager Plaque PNG
    window.downloadVoyagerPlaque = function () {
        const cvs = document.getElementById('plaqueCanvas');
        if (!cvs) return;

        // Create high-res certificate version
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = 1200;
        exportCanvas.height = 1200;
        const ectx = exportCanvas.getContext('2d');

        // Draw deep space frame
        ectx.fillStyle = '#050212';
        ectx.fillRect(0, 0, 1200, 1200);

        // Add stars to background
        for (let i = 0; i < 200; i++) {
            ectx.fillStyle = `rgba(255, 255, 255, ${0.3 + Math.random() * 0.7})`;
            ectx.beginPath();
            ectx.arc(Math.random() * 1200, Math.random() * 1200, Math.random() * 2, 0, Math.PI * 2);
            ectx.fill();
        }

        // Gold border
        ectx.strokeStyle = '#ffd700';
        ectx.lineWidth = 6;
        ectx.strokeRect(40, 40, 1120, 1120);
        ectx.strokeStyle = 'rgba(255, 215, 0, 0.4)';
        ectx.lineWidth = 2;
        ectx.strokeRect(55, 55, 1090, 1090);

        // Title
        ectx.fillStyle = '#ffe600';
        ectx.font = 'bold 36px "Outfit", sans-serif';
        ectx.textAlign = 'center';
        ectx.fillText('VOYAGER INTERSTELLAR FRIENDSHIP RECORD', 600, 120);

        ectx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ectx.font = '16px monospace';
        ectx.fillText('DEEP SPACE PROBE TRANSMISSION • SECTOR 7-BFF • ETERNAL ARCHIVE', 600, 160);

        // Draw plaque disc in center
        ectx.drawImage(cvs, 600 - 320, 220, 640, 640);

        // Capsule message or default plaque quote
        let capsule = null;
        try {
            capsule = JSON.parse(localStorage.getItem(CAPSULE_STORAGE_KEY));
        } catch (e) {}

        const recipient = capsule ? capsule.friend : 'All Cosmic Companions';
        const pledge = capsule ? capsule.pledge : 'Across all galaxies and light years, our bond remains unbreakable.';

        ectx.fillStyle = '#00f7ff';
        ectx.font = 'bold 24px "Outfit", sans-serif';
        ectx.fillText(`DEDICATED TO: ${recipient.toUpperCase()}`, 600, 930);

        ectx.fillStyle = '#ffffff';
        ectx.font = 'italic 18px "Outfit", sans-serif';
        ectx.fillText(`"${pledge.slice(0, 90)}"`, 600, 975);

        ectx.fillStyle = '#ffd700';
        ectx.font = '14px monospace';
        ectx.fillText(`OFFICIALLY ENCODED ON FRIENDSHIP PLANET • ${new Date().toLocaleDateString()}`, 600, 1030);

        // Download
        const link = document.createElement('a');
        link.download = `Voyager_Golden_Record_${Date.now()}.png`;
        link.href = exportCanvas.toDataURL('image/png');
        link.click();

        if (window.showToast) window.showToast('🚀 Interstellar Plaque exported & saved to downloads!');
    }

})();

// ============================================================
//   🏆 CELESTIAL HALL OF FAME & TROPHY CITADEL
//   Honoring Legendary Friendship Bonds Across the Cosmos
// ============================================================

(function () {
    'use strict';

    const TROPHIES = [
        {
            id: 'chalice',
            name: 'The Eternal Bond Chalice',
            icon: '🏆',
            tier: 'Celestial Grand Tier',
            aura: '#ffd700',
            glow: 'rgba(255, 215, 0, 0.5)',
            tagline: 'Best Friend Forever • Sector Champion',
            desc: 'Awarded to the friend whose loyalty is unwavering, whose presence makes the entire universe brighter, and whose bond transcends time and space.'
        },
        {
            id: 'crystal-heart',
            name: 'Crystal Heart of Empathy',
            icon: '💎',
            tier: 'Radiant Stellar Tier',
            aura: '#ff007b',
            glow: 'rgba(255, 0, 123, 0.5)',
            tagline: 'Unconditional Kindness & Deepest Secrets',
            desc: 'Forged in the heart of a gentle supernova. Commemorates endless listening, warm hugs across miles, and always knowing what to say.'
        },
        {
            id: 'compass',
            name: 'Cosmic Compass of Loyalty',
            icon: '🧭',
            tier: 'Interstellar Vanguard Tier',
            aura: '#00f7ff',
            glow: 'rgba(0, 247, 255, 0.5)',
            tagline: 'Always Pointing True • Inseparable Allies',
            desc: 'A mystical pulsar compass that always points toward each other, guiding two souls through every storm, test, and uncharted journey.'
        },
        {
            id: 'medallion',
            name: 'Laughter Nebula Medallion',
            icon: '⭐',
            tier: 'Infinite Joy Tier',
            aura: '#ffe600',
            glow: 'rgba(255, 230, 0, 0.5)',
            tagline: 'Master of Inside Jokes & Pure Euphoria',
            desc: 'Sparkling with cosmic laughter particles. Celebrates the hilarious memories, wheezing laughter, and silly moments that brighten any dark day.'
        }
    ];

    let currentTrophy = TROPHIES[0];

    window.openHallOfFameModal = function () {
        const modal = document.getElementById('hallOfFameModal');
        if (!modal) return;
        modal.classList.add('active');
        renderTrophyPedestals();
        selectTrophy(TROPHIES[0].id);
    };

    window.closeHallOfFameModal = function () {
        const modal = document.getElementById('hallOfFameModal');
        if (!modal) return;
        modal.classList.remove('active');
    };

    function renderTrophyPedestals() {
        const container = document.getElementById('trophyPedestalsContainer');
        if (!container) return;

        container.innerHTML = TROPHIES.map(t => `
            <div class="trophy-pedestal-card ${t.id === currentTrophy.id ? 'active' : ''}" 
                 id="pedestal-${t.id}"
                 onclick="selectTrophy('${t.id}')">
                <div class="trophy-halo" style="box-shadow: 0 0 25px ${t.aura};"></div>
                <div class="trophy-emblem">${t.icon}</div>
                <div class="trophy-card-title">${t.name}</div>
                <div class="trophy-card-tier" style="color: ${t.aura};">${t.tier}</div>
            </div>
        `).join('');
    }

    window.selectTrophy = function (id) {
        const trophy = TROPHIES.find(t => t.id === id);
        if (!trophy) return;
        currentTrophy = trophy;

        document.querySelectorAll('.trophy-pedestal-card').forEach(c => c.classList.remove('active'));
        const activeCard = document.getElementById(`pedestal-${id}`);
        if (activeCard) activeCard.classList.add('active');

        // Update Spotlight Stage
        const spotlightIcon = document.getElementById('spotlightTrophyIcon');
        const spotlightName = document.getElementById('spotlightTrophyName');
        const spotlightTier = document.getElementById('spotlightTrophyTier');
        const spotlightDesc = document.getElementById('spotlightTrophyDesc');
        const spotlightTag = document.getElementById('spotlightTrophyTag');
        const podiumGlow = document.getElementById('spotlightPodiumGlow');

        if (spotlightIcon) spotlightIcon.textContent = trophy.icon;
        if (spotlightName) spotlightName.textContent = trophy.name;
        if (spotlightTier) {
            spotlightTier.textContent = trophy.tier;
            spotlightTier.style.color = trophy.aura;
        }
        if (spotlightTag) spotlightTag.textContent = trophy.tagline;
        if (spotlightDesc) spotlightDesc.textContent = trophy.desc;
        if (podiumGlow) {
            podiumGlow.style.background = `radial-gradient(ellipse at center, ${trophy.glow} 0%, rgba(0,0,0,0) 70%)`;
        }

        // Live preview base engraving
        updateLiveEngraving();

        if (window.playCelestialChime) {
            window.playCelestialChime(660, 'sine', 0.8);
        }
    };

    window.updateLiveEngraving = function () {
        const nameInput = document.getElementById('engraveNameInput');
        const titleInput = document.getElementById('engraveTitleInput');
        const plateText = document.getElementById('trophyPlateText');

        const friendName = (nameInput?.value || '').trim() || 'My Best Friend';
        const title = (titleInput?.value || '').trim() || 'Supreme Galactic Companion';

        if (plateText) {
            plateText.innerHTML = `★ INSCRIBED TO <b>${friendName.toUpperCase()}</b> ★<br><span style="font-size:10px;opacity:0.8;">${title}</span>`;
        }
    };

    window.inductIntoHallOfFame = function () {
        const nameInput = document.getElementById('engraveNameInput');
        const friendName = (nameInput?.value || '').trim() || 'My Best Friend';

        if (window.playCelestialFanfare) {
            window.playCelestialFanfare();
        } else if (window.playCelestialChime) {
            window.playCelestialChime(880, 'sine', 1.8);
        }

        if (window.createStardustBurst) {
            const btn = document.getElementById('inductBtn');
            if (btn) {
                const rect = btn.getBoundingClientRect();
                window.createStardustBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 40);
            }
        }

        if (window.showToast) {
            window.showToast(`🏆 INDUCTION COMPLETE! ${friendName} is now immortalized in the Celestial Citadel!`);
        }
    };

    // Download High-Resolution Friendship Diploma & Hall of Fame Induction Certificate
    window.downloadFriendshipDiploma = function () {
        const nameInput = document.getElementById('engraveNameInput');
        const titleInput = document.getElementById('engraveTitleInput');
        const friendName = (nameInput?.value || '').trim() || 'My Best Friend';
        const title = (titleInput?.value || '').trim() || 'Supreme Galactic Companion';

        const canvas = document.createElement('canvas');
        canvas.width = 1400;
        canvas.height = 950;
        const ctx = canvas.getContext('2d');

        // Dark Nebula Royal Background
        const bg = ctx.createLinearGradient(0, 0, 1400, 950);
        bg.addColorStop(0, '#0a031a');
        bg.addColorStop(0.5, '#150630');
        bg.addColorStop(1, '#05020c');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 1400, 950);

        // Subtle background stars
        for (let i = 0; i < 220; i++) {
            ctx.fillStyle = `rgba(255, 255, 255, ${0.2 + Math.random() * 0.7})`;
            ctx.beginPath();
            ctx.arc(Math.random() * 1400, Math.random() * 950, Math.random() * 2, 0, Math.PI * 2);
            ctx.fill();
        }

        // Royal Gold Ornamental Border
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 8;
        ctx.strokeRect(50, 50, 1300, 850);

        ctx.strokeStyle = 'rgba(255, 215, 0, 0.4)';
        ctx.lineWidth = 2;
        ctx.strokeRect(66, 66, 1268, 818);

        // Corner Flourishes
        const corners = [
            [70, 70], [1330, 70], [70, 880], [1330, 880]
        ];
        corners.forEach(([cx, cy]) => {
            ctx.fillStyle = '#ffd700';
            ctx.beginPath();
            ctx.arc(cx, cy, 8, 0, Math.PI * 2);
            ctx.fill();
        });

        // Diploma Header
        ctx.fillStyle = '#ffe600';
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('✦ UNIVERSAL CONCORDAT OF CELESTIAL FRIENDSHIP ✦', 700, 130);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 54px "Outfit", sans-serif';
        ctx.fillText('HALL OF FAME DIPLOMA', 700, 205);

        ctx.fillStyle = '#00f7ff';
        ctx.font = '600 20px "Outfit", sans-serif';
        ctx.fillText('THIS HIGH COSMIC HONOR IS PROUDLY CONFERRED UPON', 700, 260);

        // Recipient Name
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 64px "Outfit", sans-serif';
        ctx.fillText(friendName.toUpperCase(), 700, 350);

        // Title Underline
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(350, 375);
        ctx.lineTo(1050, 375);
        ctx.stroke();

        // Honorary Title
        ctx.fillStyle = '#ff007b';
        ctx.font = 'bold 26px "Outfit", sans-serif';
        ctx.fillText(title.toUpperCase(), 700, 420);

        // Trophy & Citation
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.font = 'italic 21px "Outfit", sans-serif';
        ctx.fillText(`“For embodying the spirit of ${currentTrophy.name}.”`, 700, 480);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.font = '17px "Outfit", sans-serif';
        ctx.fillText(currentTrophy.desc, 700, 525);

        // Cosmic Seal emblem
        const sealX = 700;
        const sealY = 660;
        const sealGrad = ctx.createRadialGradient(sealX, sealY, 10, sealX, sealY, 65);
        sealGrad.addColorStop(0, '#fff4a3');
        sealGrad.addColorStop(0.6, '#ffd700');
        sealGrad.addColorStop(1, '#996f00');
        ctx.fillStyle = sealGrad;
        ctx.beginPath();
        ctx.arc(sealX, sealY, 60, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#2b1b00';
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText(currentTrophy.icon, sealX, sealY + 12);

        // Signatures and Date
        const today = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
        
        ctx.textAlign = 'left';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '16px monospace';
        ctx.fillText('DATE OF INDUCTION:', 160, 770);
        ctx.fillStyle = '#00f7ff';
        ctx.font = 'bold 18px monospace';
        ctx.fillText(today, 160, 800);

        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '16px monospace';
        ctx.fillText('REGISTERED SECTOR:', 1240, 770);
        ctx.fillStyle = '#00f7ff';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('SECTOR 7-BFF • ETERNAL CITADEL', 1240, 800);

        // Trigger Download
        const link = document.createElement('a');
        link.download = `Celestial_Friendship_Diploma_${friendName.replace(/\s+/g, '_')}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();

        if (window.showToast) {
            window.showToast(`📜 Grand Friendship Diploma exported! Checked & saved.`);
        }
    };

})();

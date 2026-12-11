// =====================================
//      MAGICAL WISHING MOON SYSTEM
// =====================================

// Mouse move parallax tracking for the entire planet system
document.addEventListener("mousemove", (event) => {
    const orbitSystem = document.querySelector(".orbit-system");
    if (orbitSystem) {
        let x = (event.clientX - window.innerWidth / 2) / 35;
        let y = (event.clientY - window.innerHeight / 2) / 35;
        orbitSystem.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    }
});

const MOON_PHASES = [
    { id: 'full', name: '🌕 Full Moon', glow: '0 0 35px #ffffff, 0 0 70px rgba(0,247,255,0.4)', color: '#ffffff' },
    { id: 'pink', name: '🌸 Pink Supermoon', glow: '0 0 40px #ff007b, 0 0 80px rgba(255,0,123,0.5)', color: '#ff77bb' },
    { id: 'crescent', name: '🌒 Crescent', glow: '0 0 30px #ffe600, 0 0 60px rgba(255,230,0,0.4)', color: '#ffe600' },
    { id: 'eclipse', name: '🔮 Eclipse Moon', glow: '0 0 45px #bf00ff, 0 0 90px rgba(191,0,255,0.5)', color: '#bf00ff' }
];

let currentMoonPhaseIdx = 0;

function setMoonPhase(idx, btn) {
    currentMoonPhaseIdx = idx;
    const phase = MOON_PHASES[idx] || MOON_PHASES[0];
    
    document.querySelectorAll('.moon-phase-selector .planet-pill').forEach(p => p.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const moonNodeImg = document.querySelector("#moonNode img");
    if (moonNodeImg) {
        moonNodeImg.style.filter = `drop-shadow(${phase.glow})`;
    }

    if (window.playSynthChime) {
        window.playSynthChime(880, 0.6);
    } else {
        playClickSfx();
    }
}

function switchMoonTab(tab) {
    playClickSfx();
    const castTab = document.getElementById("moonTabCast");
    const archiveTab = document.getElementById("moonTabArchive");
    const btnCast = document.getElementById("btnMoonTabCast");
    const btnArchive = document.getElementById("btnMoonTabArchive");

    if (tab === 'cast') {
        if (castTab) castTab.style.display = 'block';
        if (archiveTab) archiveTab.style.display = 'none';
        if (btnCast) btnCast.classList.add('active');
        if (btnArchive) btnArchive.classList.remove('active');
    } else {
        if (castTab) castTab.style.display = 'none';
        if (archiveTab) archiveTab.style.display = 'block';
        if (btnCast) btnCast.classList.remove('active');
        if (btnArchive) btnArchive.classList.add('active');
        renderMoonWishesArchive();
    }
}

function getSavedWishes() {
    try {
        const saved = localStorage.getItem("friendship_moon_wishes");
        return saved ? JSON.parse(saved) : [
            { text: "I wish that we always stay best friends forever!", date: "Cosmic Year 2026", phase: "🌕" },
            { text: "May all our wildest dreams and adventures come true!", date: "Starlight Time", phase: "🌸" }
        ];
    } catch (e) {
        return [];
    }
}

function saveWishToStorage(wishText) {
    const list = getSavedWishes();
    const phase = MOON_PHASES[currentMoonPhaseIdx] || MOON_PHASES[0];
    list.unshift({
        text: wishText,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' }),
        phase: phase.name.split(' ')[0]
    });
    localStorage.setItem("friendship_moon_wishes", JSON.stringify(list));
}

function renderMoonWishesArchive() {
    const container = document.getElementById("moonWishesArchiveList");
    if (!container) return;

    const list = getSavedWishes();
    if (list.length === 0) {
        container.innerHTML = `<p style="color:rgba(255,255,255,0.4); font-size:13px; text-align:center; padding:20px;">No wishes cast yet. Send your first wish!</p>`;
        return;
    }

    container.innerHTML = list.map((w) => `
        <div class="moon-wish-item" style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); border-radius:14px; padding:10px 14px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center;">
            <div>
                <div style="font-size:13px; color:#ffffff; font-style:italic;">"${w.text}"</div>
                <div style="font-size:10px; color:rgba(255,255,255,0.45); margin-top:3px;">${w.date}</div>
            </div>
            <span style="font-size:20px; margin-left:10px;">${w.phase || '✨'}</span>
        </div>
    `).join('');
}

function castWish(event) {
    const wishBox = document.getElementById("wishText");
    const wish = wishBox ? wishBox.value.trim() : "";
    
    if (wish === "") {
        showCustomAlert("Please write a wish first! ✨", "🌙");
        return;
    }
    
    // Save to archive
    saveWishToStorage(wish);

    // Close modal
    closeModal("moonModal");
    
    // Clear textarea
    if (wishBox) wishBox.value = "";
    
    // Trigger flying shooting wishing star & sky lantern
    const moonNode = document.getElementById("moonNode");
    const startRect = moonNode ? moonNode.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;
    
    if (window.playCelestialHarp) {
        window.playCelestialHarp([523.25, 659.25, 783.99, 1046.50]);
    } else {
        playClickSfx();
    }

    // Launch Glowing Sky Lantern
    launchSkyLantern(startX, startY, wish);
    
    // Random landing spot in upper viewport area
    const destX = Math.random() * (window.innerWidth - 200) + 100;
    const destY = Math.random() * (window.innerHeight - 300) + 60;
    
    setTimeout(() => {
        createSkyWishStar(destX, destY, wish);
        if (typeof collectStar === 'function') collectStar('moon', event);
        showCustomAlert("Your wish has joined the cosmos as a celestial lantern! 🏮✨", "🌌");
        if (window.boostVibe) window.boostVibe(25);
    }, 1800);
}

// Glowing Sky Lantern rising into space
function launchSkyLantern(startX, startY, wishText) {
    const lantern = document.createElement("div");
    lantern.className = "sky-lantern-flight";
    lantern.innerHTML = `
        <div class="lantern-body">
            <span class="lantern-flame">🔥</span>
            <span class="lantern-glow">🏮</span>
        </div>
    `;
    lantern.style.cssText = `
        position: fixed;
        left: ${startX}px;
        top: ${startY}px;
        z-index: 9999;
        pointer-events: none;
        transform: translate(-50%, -50%) scale(0.6);
        transition: transform 2.8s cubic-bezier(0.2, 0.8, 0.4, 1), opacity 2.8s ease-out;
        filter: drop-shadow(0 0 20px #ffe600);
    `;
    document.body.appendChild(lantern);

    const targetX = startX + (Math.random() * 200 - 100);
    const targetY = -80;

    requestAnimationFrame(() => {
        lantern.style.transform = `translate(${targetX - startX}px, ${targetY - startY}px) scale(1.4)`;
        lantern.style.opacity = '0';
    });

    setTimeout(() => lantern.remove(), 2900);
}

// Spawns a glowing interactive star in the background
function createSkyWishStar(x, y, wishText) {
    const star = document.createElement("div");
    star.className = "sky-wish-star";
    star.style.left = x + "px";
    star.style.top = y + "px";
    star.title = "Click to read wish";
    
    // Show wish when clicked
    star.addEventListener("click", (event) => {
        event.stopPropagation();
        if (window.playSynthChime) window.playSynthChime(1046.50, 1.2);
        showCustomAlert(`✨ Wish: "${wishText}"`, "🌙");
    });
    
    // Fade in
    star.style.opacity = "0";
    const planetEl = document.getElementById("planet");
    if (planetEl) planetEl.appendChild(star);
    
    setTimeout(() => {
        star.style.transition = "opacity 1.5s ease-in";
        star.style.opacity = "1";
    }, 50);
}

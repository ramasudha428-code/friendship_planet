// ==========================================
//        FRIENDSHIP PLANET NAVIGATION
// ==========================================

const FRIENDSHIP_HOROSCOPES = [
    "✨ Today's Astral Alignment: 100% chance of random belly laughs and unforgettable memories!",
    "🚀 Cosmic Forecast: A message from your best friend will make your day infinitely brighter.",
    "🌟 Planetary Advice: Send a random meme to your BFF — the stars command it!",
    "💖 Nebula Wisdom: True friends are the gravity that keeps our souls grounded in deep space.",
    "🔮 Starlight Reading: You and your bestie are an unstoppable supernova duo!"
];

function cycleHoroscope() {
    const el = document.getElementById("welcomeHoroscope");
    if (!el) return;
    const h = FRIENDSHIP_HOROSCOPES[Math.floor(Math.random() * FRIENDSHIP_HOROSCOPES.length)];
    el.style.opacity = '0';
    if (window.playSynthChime) window.playSynthChime(880, 0.4);
    setTimeout(() => {
        el.innerHTML = `🔮 <i>${h}</i>`;
        el.style.opacity = '1';
    }, 200);
}

function startPlanet() {
    playClickSfx();
    if (window.playCelestialHarp) window.playCelestialHarp([440, 554.37, 659.25, 880, 1108.73, 1318.51]);
    
    let welcome = document.getElementById("welcome");
    let planet = document.getElementById("planet");

    // Supernova warp flash
    const flash = document.createElement("div");
    flash.className = "supernova-flash";
    flash.style.cssText = `
        position: fixed;
        top: 0; left: 0; width: 100%; height: 100%;
        background: radial-gradient(circle, #ffffff 10%, #00f7ff 60%, transparent 100%);
        z-index: 99999;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.5s ease-out;
    `;
    document.body.appendChild(flash);
    requestAnimationFrame(() => { flash.style.opacity = '0.85'; });
    
    // Warp Zoom Out transition
    welcome.style.transition = "transform 0.8s cubic-bezier(0.6, -0.28, 0.735, 0.045), opacity 0.8s";
    welcome.style.transform = "scale(0.3) rotate(8deg)";
    welcome.style.opacity = "0";
    
    setTimeout(function() {
        flash.style.opacity = '0';
        setTimeout(() => flash.remove(), 600);

        welcome.style.display = "none";
        planet.style.display = "block";
        planet.style.opacity = "0";
        planet.style.transition = "opacity 0.8s ease-out";
        
        // Auto-play ambient theme song
        playMusic();
        
        setTimeout(function() {
            planet.style.opacity = "1";
            showCustomAlert("Welcome to Friendship Planet! 🌍", "💫");
        }, 100);
    }, 800);
}

// Custom Modal management
function openTreeModal() {
    playClickSfx();
    document.getElementById("treeModal").style.display = "flex";
}

function openMoonModal() {
    playClickSfx();
    document.getElementById("moonModal").style.display = "flex";
}

function openHouseModal() {
    playClickSfx();
    document.getElementById("houseModal").style.display = "flex";
    // Initialize/Render house sticky notes
    if (window.renderStickyNotes) {
        window.renderStickyNotes();
    }
}

function openGiftModal() {
    playClickSfx();
    if (typeof openGrandGiftExperience === 'function') {
        openGrandGiftExperience();
    } else if (typeof openGiftWorkshop === 'function') {
        openGiftWorkshop();
    }
}

function openStarGuide() {
    const modal = document.getElementById('starGuideModal');
    if (!modal) return;
    
    // Update progress count
    const progressEl = document.getElementById('starGuideProgress');
    if (progressEl) {
        progressEl.textContent = `You have ${stars} / 4 stars collected`;
    }
    
    // Mark collected sources with a checkmark
    const sourceMap = {
        tree: 'guide-tree',
        camera: 'guide-camera',
        house: 'guide-house',
        moon: 'guide-moon'
    };
    
    for (const [source, guideId] of Object.entries(sourceMap)) {
        const item = document.getElementById(guideId);
        if (!item) continue;
        const icon = item.querySelector('.guide-star-icon');
        if (collectedSources[source]) {
            item.style.opacity = '0.5';
            item.style.textDecoration = 'line-through';
            if (icon) { icon.textContent = '✅'; icon.style.filter = 'none'; }
        } else {
            item.style.opacity = '1';
            item.style.textDecoration = 'none';
            if (icon) { icon.textContent = '⭐'; }
        }
    }
    
    modal.style.display = 'flex';
}

function closeModal(modalId) {
    playClickSfx();
    document.getElementById(modalId).style.display = "none";
}

// Central planet core glow burst
function triggerPlanetGlow() {
    playClickSfx();
    const planetCore = document.getElementById("planetCore");
    planetCore.style.transform = "scale(1.15)";
    setTimeout(function() {
        planetCore.style.transform = "scale(1)";
    }, 400);
    showCustomAlert("The planet pulses with your friendship energy! ❤️", "✨");
}

// Gorgeous glassmorphic custom toast notification
function showCustomAlert(message, icon = "⭐") {
    const alertBox = document.getElementById("customAlert");
    const alertIcon = document.getElementById("customAlertIcon");
    const alertText = document.getElementById("customAlertText");
    
    alertIcon.innerHTML = icon;
    alertText.innerHTML = message;
    
    alertBox.classList.add("show");
    
    // Clear previous timeout if exists
    if (window.alertTimeout) {
        clearTimeout(window.alertTimeout);
    }
    
    window.alertTimeout = setTimeout(function() {
        alertBox.classList.remove("show");
    }, 3500);
}

// Generic click sound hook
function playClickSfx() {
    const clickSfx = document.getElementById("clickSfx");
    if (clickSfx) {
        clickSfx.currentTime = 0;
        clickSfx.volume = 0.4;
        clickSfx.play().catch(() => {});
    }
}
// =====================================
//   🌳 MAGICAL FRIENDSHIP TREE SYSTEM
// =====================================

const treeMemories = [
    "🌱 Every friendship starts with one small, happy 'hello'!",
    "😂 Remember that hilarious day when we couldn't stop laughing?",
    "📸 All of our shared memories are safely stored in my heart forever.",
    "❤️ Thank you for always being there to support me through thick and thin.",
    "🌍 In this entire cosmos, you are truly my favorite person. Best Friends Forever!",
    "🚀 Through dark nebulae and sparkling supernovas, our bond stays unbreakable.",
    "✨ You bring more warmth to my world than a thousand radiant stars.",
    "🌟 Thank you for being the friend I can always be completely myself with."
];

const FRUIT_FORTUNES = {
    kindness: [
        "🍎 Apple of Kindness: 'Your gentle heart makes this galaxy a much softer place.' 💖",
        "🍎 Apple of Kindness: 'A kind word from you can illuminate the darkest day.' ✨"
    ],
    joy: [
        "🍊 Orange of Joy: 'Your laughter is the ultimate cosmic energy booster!' 😂",
        "🍊 Orange of Joy: 'Guaranteed: Endless smiles whenever we hang out!' 🌟"
    ],
    laughter: [
        "🍇 Grape of Laughter: 'Remember: Inside jokes are our secret language!' 🛸",
        "🍇 Grape of Laughter: 'Warning: Spending time together may cause cheeks to hurt from smiling!' 💫"
    ]
};

let treeIndex = 0;
let isWatering = false;
let treeGrowthLevel = 1; // 1 to 4
let treeWaterCount = 0;
let currentTreeSeason = 'spring';

// Growth stage configs
const GROWTH_STAGES = [
    { level: 1, name: "🌱 Sprouting Bonsai", minWaters: 0, scale: 0.9, glow: "none" },
    { level: 2, name: "🌿 Lush Celestial Tree", minWaters: 2, scale: 1.0, glow: "drop-shadow(0 0 15px #00ff9d)" },
    { level: 3, name: "🌸 Blossoming Star-Tree", minWaters: 5, scale: 1.1, glow: "drop-shadow(0 0 25px #ff007b)" },
    { level: 4, name: "💎 Grand Crystal World Tree", minWaters: 9, scale: 1.2, glow: "drop-shadow(0 0 35px #00f7ff) drop-shadow(0 0 45px #ffe600)" }
];

function waterTree() {
    if (isWatering) return;
    isWatering = true;
    
    if (window.playSynthChime) {
        window.playSynthChime(784, 0.8);
    } else {
        playClickSfx();
    }
    
    const drop = document.getElementById("waterDrop");
    const treeImg = document.getElementById("modalTreeImg");
    
    if (drop) drop.classList.add("drip-active");
    
    setTimeout(() => {
        if (drop) drop.classList.remove("drip-active");
        
        // Bounce the tree
        if (treeImg) {
            treeImg.style.transform = `scale(${getStageScale() * 1.15})`;
            treeImg.style.filter = "brightness(1.3) " + getStageGlow();
        }
        
        // Splash particles
        createTreeSplashParticles();
        
        treeWaterCount++;
        updateTreeGrowth();
        
        setTimeout(() => {
            if (treeImg) {
                treeImg.style.transform = `scale(${getStageScale()})`;
                treeImg.style.filter = getStageGlow();
            }
            
            // Collect star
            if (typeof collectStar === 'function') {
                collectStar('tree', {
                    clientX: window.innerWidth / 2,
                    clientY: window.innerHeight / 2 - 50
                });
            }
            
            // Reveal next memory
            revealNextMemory();
            isWatering = false;

            if (window.boostVibe) window.boostVibe(18);
        }, 350);
        
    }, 700);
}

function getStageScale() {
    const stage = GROWTH_STAGES[treeGrowthLevel - 1] || GROWTH_STAGES[0];
    return stage.scale;
}

function getStageGlow() {
    const stage = GROWTH_STAGES[treeGrowthLevel - 1] || GROWTH_STAGES[0];
    return stage.glow;
}

function updateTreeGrowth() {
    // Check level progression
    let newLevel = 1;
    for (let i = GROWTH_STAGES.length - 1; i >= 0; i--) {
        if (treeWaterCount >= GROWTH_STAGES[i].minWaters) {
            newLevel = GROWTH_STAGES[i].level;
            break;
        }
    }

    if (newLevel > treeGrowthLevel) {
        treeGrowthLevel = newLevel;
        triggerLevelUpCelebration();
    }

    renderTreeGrowthUI();
}

function renderTreeGrowthUI() {
    const badge = document.getElementById("treeLevelBadge");
    const pBar = document.getElementById("treeProgressBar");
    const fruits = document.getElementById("treeFruitsContainer");

    const stage = GROWTH_STAGES[treeGrowthLevel - 1] || GROWTH_STAGES[0];
    if (badge) badge.textContent = stage.name;

    const maxWaters = GROWTH_STAGES[GROWTH_STAGES.length - 1].minWaters;
    const pct = Math.min(100, Math.round((treeWaterCount / maxWaters) * 100));
    if (pBar) pBar.style.width = pct + "%";

    // Show fruits from Level 2 onward
    if (fruits) {
        fruits.style.display = treeGrowthLevel >= 2 ? "flex" : "none";
    }
}

function triggerLevelUpCelebration() {
    const stage = GROWTH_STAGES[treeGrowthLevel - 1];
    if (window.playCelestialHarp) {
        window.playCelestialHarp([523.25, 659.25, 783.99, 1046.50, 1318.51]);
    }
    if (typeof showCustomAlert === 'function') {
        showCustomAlert(`🌳 Friendship Tree Evolved: ${stage.name}! ✨`, "🌟");
    }
    // Sparkle burst around tree
    const treeArea = document.querySelector(".tree-illustration");
    if (treeArea) {
        const rect = treeArea.getBoundingClientRect();
        if (typeof createSparkleBurst === 'function') {
            createSparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
        }
    }
}

function revealNextMemory() {
    const memText = document.getElementById("memoryText");
    if (!memText) return;
    const memory = treeMemories[treeIndex];
    
    memText.style.opacity = '0';
    setTimeout(() => {
        memText.innerHTML = memory;
        memText.style.transition = "opacity 0.5s ease";
        memText.style.opacity = '1';
        treeIndex = (treeIndex + 1) % treeMemories.length;
    }, 200);
}

// Interactive Fruit Harvesting
function harvestFruit(type) {
    if (window.playSynthChime) window.playSynthChime(987.77, 0.7);
    const list = FRUIT_FORTUNES[type] || FRUIT_FORTUNES.kindness;
    const fortune = list[Math.floor(Math.random() * list.length)];
    
    const memText = document.getElementById("memoryText");
    if (memText) {
        memText.style.opacity = '0';
        setTimeout(() => {
            memText.innerHTML = `<span style="color:#ffe600; font-weight:700;">Plucked Fortune:</span><br>${fortune}`;
            memText.style.opacity = '1';
        }, 150);
    }
    
    if (typeof showCustomAlert === 'function') {
        showCustomAlert("🍎 You harvested a golden friendship fortune!", "✨");
    }
    if (window.boostVibe) window.boostVibe(20);
}

// Seasonal Tree Filter
function setTreeSeason(season, btn) {
    currentTreeSeason = season;
    const treeImg = document.getElementById("modalTreeImg");
    document.querySelectorAll('.tree-theme-selector .planet-pill').forEach(p => p.classList.remove('active'));
    if (btn) btn.classList.add('active');

    if (!treeImg) return;
    if (season === 'spring') {
        treeImg.style.filter = "hue-rotate(300deg) saturate(1.4) drop-shadow(0 0 20px #ff007b)";
    } else if (season === 'autumn') {
        treeImg.style.filter = "hue-rotate(30deg) saturate(1.6) drop-shadow(0 0 20px #ffe600)";
    } else if (season === 'crystal') {
        treeImg.style.filter = "hue-rotate(180deg) saturate(1.2) brightness(1.2) drop-shadow(0 0 25px #00f7ff)";
    } else if (season === 'nebula') {
        treeImg.style.filter = "hue-rotate(240deg) saturate(1.8) drop-shadow(0 0 25px #bf00ff)";
    }
    if (window.playSynthChime) window.playSynthChime(880, 0.5);
}

// Cosmic Rain Shower
function triggerCosmicRain() {
    if (window.playCelestialHarp) {
        window.playCelestialHarp([440, 523.25, 659.25, 783.99, 880, 1046.50]);
    }
    if (typeof showCustomAlert === 'function') {
        showCustomAlert("🌧️ Cosmic Rain showers the Friendship Tree with stardust!", "💧");
    }

    const treeArea = document.querySelector(".tree-illustration");
    if (!treeArea) return;
    const rect = treeArea.getBoundingClientRect();

    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            const drop = document.createElement("span");
            drop.innerHTML = Math.random() > 0.4 ? "💧" : "✨";
            drop.style.position = "fixed";
            drop.style.left = (rect.left + Math.random() * rect.width) + "px";
            drop.style.top = (rect.top - 30) + "px";
            drop.style.fontSize = (Math.random() * 8 + 12) + "px";
            drop.style.pointerEvents = "none";
            drop.style.zIndex = "6000";
            drop.style.transition = "transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.8s";
            document.body.appendChild(drop);

            requestAnimationFrame(() => {
                drop.style.transform = `translateY(${rect.height + 40}px)`;
                drop.style.opacity = '0';
            });

            setTimeout(() => drop.remove(), 850);
        }, i * 45);
    }

    treeWaterCount += 2;
    updateTreeGrowth();
    revealNextMemory();
    if (window.boostVibe) window.boostVibe(25);
}

// Splash particles
function createTreeSplashParticles() {
    const treeArea = document.querySelector(".tree-illustration");
    if (!treeArea) return;
    const rect = treeArea.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 18; i++) {
        const particle = document.createElement("span");
        particle.innerHTML = Math.random() > 0.5 ? "💧" : "✨";
        particle.style.position = "fixed";
        particle.style.left = centerX + "px";
        particle.style.top = centerY + "px";
        particle.style.fontSize = "16px";
        particle.style.pointerEvents = "none";
        particle.style.zIndex = "6005";
        
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 55 + 20;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist - 30;
        
        particle.style.transition = "transform 0.8s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 0.8s";
        document.body.appendChild(particle);
        
        requestAnimationFrame(() => {
            particle.style.transform = `translate(${tx}px, ${ty}px) scale(0.3)`;
            particle.style.opacity = "0";
        });
        
        setTimeout(() => particle.remove(), 850);
    }
}

// Auto init on tree open
window.addEventListener('load', () => {
    renderTreeGrowthUI();
});

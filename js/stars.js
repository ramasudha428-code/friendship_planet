// ==========================================
//         STAR COLLECTION SYSTEM
// ==========================================

let stars = 0;
const targetStars = 4;

// Collected sources tracker to avoid double collection from the same actions
const collectedSources = {
    tree: false,
    camera: false,
    house: false,
    moon: false,
    game: false
};

function collectStar(source, event) {
    // If already collected from this action source, ignore
    if (collectedSources[source]) return;
    
    collectedSources[source] = true;
    stars++;
    
    // Execute visually flying star animation
    if (event) {
        animateStarFly(event.clientX, event.clientY);
    } else {
        // Fail-safe directly update if no coordinates
        updateStarHUD();
    }
}

function updateStarHUD() {
    document.getElementById("starCount").innerHTML = stars;
    
    // Highlight progress circle border matching collection scale
    const circle = document.getElementById("starProgressCircle");
    circle.classList.add("active");
    setTimeout(() => {
        circle.classList.remove("active");
    }, 600);
    
    // Check if gift unlocked
    checkStars();
}

function checkStars() {
    const giftNode = document.getElementById("giftNode");

    // Near-unlock glow at 3/4 stars
    if (stars === targetStars - 1) {
        if (giftNode && !giftNode.classList.contains("unlocked")) {
            giftNode.classList.add("near-unlock");
            setTimeout(() => {
                showCustomAlert("🎁 Almost there! One more star to unlock the gift!", "✨");
            }, 1200);
        }
    }

    if (stars >= targetStars) {
        if (giftNode && !giftNode.classList.contains("unlocked")) {
            giftNode.classList.remove("near-unlock");
            giftNode.classList.add("unlocked");
            
            // Trigger visual glow alert
            setTimeout(() => {
                showCustomAlert("🎉 Friendship Gift Unlocked! Click it to open! 🎁", "💝");
                // Play notification alert sound
                playClickSfx();
            }, 1000);
        }
    }
}

// Animate Star Flying from click position to Star Counter HUD
function animateStarFly(startX, startY) {
    const starHUD = document.getElementById("starProgressCircle");
    if (!starHUD) {
        updateStarHUD();
        return;
    }
    
    const hudRect = starHUD.getBoundingClientRect();
    const destX = hudRect.left + hudRect.width / 2;
    const destY = hudRect.top + hudRect.height / 2;
    
    // Create animated star element
    const flyingStar = document.createElement("div");
    flyingStar.innerHTML = "⭐";
    flyingStar.style.position = "fixed";
    flyingStar.style.left = startX + "px";
    flyingStar.style.top = startY + "px";
    flyingStar.style.fontSize = "26px";
    flyingStar.style.zIndex = "9999";
    flyingStar.style.pointerEvents = "none";
    
    // Calculate displacement
    const dx = destX - startX;
    const dy = destY - startY;
    
    flyingStar.style.setProperty("--dx", dx + "px");
    flyingStar.style.setProperty("--dy", dy + "px");
    
    // Apply flight animation style
    flyingStar.style.animation = "glideToCounter 1.2s cubic-bezier(0.25, 1, 0.5, 1) forwards";
    
    document.body.appendChild(flyingStar);
    
    // On flight completion, trigger counter update and sparkles burst
    setTimeout(() => {
        flyingStar.remove();
        updateStarHUD();
        createSparkleBurst(destX, destY);
        
        // Play star collect audio chime
        playClickSfx();
    }, 1200);
}

// Sparkle Burst Particle Effect
function createSparkleBurst(x, y) {
    for (let i = 0; i < 12; i++) {
        const spark = document.createElement("div");
        spark.innerHTML = "✨";
        spark.style.position = "fixed";
        spark.style.left = x + "px";
        spark.style.top = y + "px";
        spark.style.fontSize = Math.floor(Math.random() * 12 + 10) + "px";
        spark.style.pointerEvents = "none";
        spark.style.zIndex = "9999";
        
        // Random velocity angles
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 60 + 20;
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;
        
        spark.style.transition = "transform 0.8s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 0.8s";
        
        document.body.appendChild(spark);
        
        // Force layout repaint
        spark.offsetWidth;
        
        spark.style.transform = `translate(${vx}px, ${vy}px) scale(0.3)`;
        spark.style.opacity = "0";
        
        setTimeout(() => {
            spark.remove();
        }, 800);
    }
}

function resetStars() {
    stars = 0;
    document.getElementById("starCount").innerHTML = stars;
    
    // Reset all keys in collectedSources
    for (let key in collectedSources) {
        if (collectedSources.hasOwnProperty(key)) {
            delete collectedSources[key];
        }
    }
    collectedSources.tree = false;
    collectedSources.camera = false;
    collectedSources.house = false;
    collectedSources.moon = false;
    collectedSources.game = false;
    
    // Clear dynamic crew stars from localStorage and global state
    localStorage.removeItem("friendship_collected_crew_stars");
    if (window.collectedCrewStars) {
        window.collectedCrewStars = {};
    }
    
    const giftNode = document.getElementById("giftNode");
    if (giftNode) {
        giftNode.classList.remove("unlocked");
    }
}
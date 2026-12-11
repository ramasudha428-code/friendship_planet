// =====================================
//      FRIENDSHIP CELEBRATION FIREWORKS
// =====================================

function createFireworks() {
    // Launch a series of 5 fireworks bursts at random intervals
    const burstCount = 5;
    
    for (let b = 0; b < burstCount; b++) {
        setTimeout(() => {
            // Burst 1 is in center, others at random coordinates
            let x = b === 0 ? window.innerWidth / 2 : Math.random() * (window.innerWidth - 300) + 150;
            let y = b === 0 ? window.innerHeight / 2 : Math.random() * (window.innerHeight - 200) + 100;
            
            triggerSingleBurst(x, y);
            
            // Sub-burst sound effect
            if (b > 0) {
                const sfx = document.getElementById("fireworkSfx");
                if (sfx) {
                    const clonedSfx = sfx.cloneNode(true);
                    clonedSfx.volume = 0.3;
                    clonedSfx.play().catch(() => {});
                }
            }
        }, b * 600);
    }
}

// Spawns 35 outward expanding spark elements from target center coordinates
function triggerSingleBurst(centerX, centerY) {
    const sparkCount = 35;
    const colors = ["#00f7ff", "#ff007b", "#ffe600", "#bf00ff", "#00ff9d", "#ff5b00"];
    const chosenColor = colors[Math.floor(Math.random() * colors.length)];
    
    for (let i = 0; i < sparkCount; i++) {
        const spark = document.createElement("div");
        spark.className = "firework-spark";
        
        // Match color scheme
        spark.style.color = chosenColor;
        spark.style.background = chosenColor;
        
        // Initial spawn coordinates
        spark.style.left = centerX + "px";
        spark.style.top = centerY + "px";
        
        // Random travel trajectories
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 120 + 30;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        spark.style.setProperty("--x", tx + "px");
        spark.style.setProperty("--y", ty + "px");
        
        document.body.appendChild(spark);
        
        // Trigger CSS animation clean-up
        setTimeout(() => {
            spark.remove();
        }, 1500);
    }
}
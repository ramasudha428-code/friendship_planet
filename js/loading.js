// ==========================================
//           LOADING SCREEN & STAR SYSTEM
// ==========================================

window.addEventListener("DOMContentLoaded", function () {
    // Generate Space Canvas particles
    initSpaceCanvas();

    let loading = document.getElementById("loading");
    let welcome = document.getElementById("welcome");
    let progress = document.querySelector(".progress-bar");
    let percent = document.getElementById("percent");
    
    let value = 0;
    
    // Smooth loading increment
    let timer = setInterval(function () {
        // Dynamic loading speed steps
        let step = Math.floor(Math.random() * 3) + 1;
        value = Math.min(100, value + step);
        
        progress.style.width = value + "%";
        percent.innerHTML = value + "%";
        
        if (value >= 100) {
            clearInterval(timer);
            
            setTimeout(function () {
                // Add warp zoom-out animation to loading screen
                loading.style.transition = "transform 0.8s cubic-bezier(0.6, -0.28, 0.735, 0.045), opacity 0.8s";
                loading.style.transform = "scale(2.5)";
                loading.style.opacity = "0";
                
                setTimeout(function () {
                    loading.style.display = "none";
                    welcome.style.display = "flex";
                    // Initialize welcome screen typing effect
                    if (window.startTyping) {
                        window.startTyping();
                    }
                }, 800);
            }, 600);
        }
    }, 50);
});

// Space Background Canvas Particle Logic
function initSpaceCanvas() {
    const canvas = document.getElementById("spaceCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    
    // Fit canvas to viewport
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    
    const stars = [];
    const starCount = 120;
    
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.8 + 0.2,
            speed: Math.random() * 0.05 + 0.01,
            brightness: Math.random(),
            twinkleSpeed: Math.random() * 0.02 + 0.005
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Deep space dark glow centers
        ctx.fillStyle = "rgba(10, 4, 36, 0.2)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw each background star
        for (let i = 0; i < stars.length; i++) {
            let star = stars[i];
            
            // Adjust brightness (twinkle)
            star.brightness += star.twinkleSpeed;
            if (star.brightness > 1 || star.brightness < 0.2) {
                star.twinkleSpeed = -star.twinkleSpeed;
            }
            
            // Draw star
            ctx.fillStyle = `rgba(255, 255, 255, ${star.brightness})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();
            
            // Drift slightly
            star.y -= star.speed;
            if (star.y < 0) {
                star.y = canvas.height;
                star.x = Math.random() * canvas.width;
            }
        }
        
        // Render saved friendship constellations in the background sky
        if (window.drawSkyConstellations) {
            window.drawSkyConstellations(ctx, canvas.width, canvas.height);
        }
        
        requestAnimationFrame(animate);
    }
    animate();
}
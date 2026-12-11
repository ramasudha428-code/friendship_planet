// =====================================
//      FRIENDSHIP MUSIC & SOUND EFFECTS
// =====================================

let song = document.getElementById("friendshipMusic");
let toggleBtn = document.getElementById("musicToggleBtn");
let eq = document.getElementById("eqVisualizer");

// Set default volumes
if (song) {
    song.volume = 0.5;
}

function playMusic() {
    if (!song) return;
    
    song.play().then(() => {
        if (toggleBtn) toggleBtn.innerHTML = "⏸";
        if (eq) eq.classList.add("playing");
    }).catch(error => {
        console.log("Auto-play blocked by browser. Music will start on user interaction.", error);
    });
}

function pauseMusic() {
    if (!song) return;
    song.pause();
    if (toggleBtn) toggleBtn.innerHTML = "▶";
    if (eq) eq.classList.remove("playing");
}

function toggleMusic() {
    playClickSfx();
    if (!song) return;
    
    if (song.paused) {
        playMusic();
    } else {
        pauseMusic();
    }
}

function changeVolume(value) {
    if (song) {
        song.volume = parseFloat(value);
    }
}

function stopMusic() {
    if (!song) return;
    song.pause();
    song.currentTime = 0;
    if (toggleBtn) toggleBtn.innerHTML = "▶";
    if (eq) eq.classList.remove("playing");
}
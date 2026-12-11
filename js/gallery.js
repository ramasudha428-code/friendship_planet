// =====================================
//      FRIENDSHIP RETRO GALLERY SYSTEM
// =====================================

const DEFAULT_PHOTOS = [
    { src: "assets/photos/photo1.png", caption: "Our first adventure together! 🌟", mood: "🎒 Adventure" },
    { src: "assets/photos/photo2.png", caption: "Laughs, talks, and endless smiles! 😂", mood: "😂 Giggles" },
    { src: "assets/photos/photo3.png", caption: "Under the beautiful starry night sky. ✨", mood: "🌌 Starry" },
    { src: "assets/photos/photo4.png", caption: "Friends forever, no matter what! ❤️", mood: "💖 Soulmates" }
];

let photos = [];
let activePhotoIndex = 0;
let isSwiping = false;
let isHologramMode = false;
let isAutoplay = false;
let autoplayTimer = null;

function loadGalleryPhotos() {
    const saved = localStorage.getItem("friendship_photos_list");
    if (saved) {
        try {
            photos = JSON.parse(saved);
        } catch (e) {
            photos = [...DEFAULT_PHOTOS];
        }
    } else {
        photos = [...DEFAULT_PHOTOS];
        saveGalleryPhotos();
    }
}

function saveGalleryPhotos() {
    localStorage.setItem("friendship_photos_list", JSON.stringify(photos));
}

function openGallery(event) {
    loadGalleryPhotos();
    document.getElementById("gallery").style.display = "flex";
    renderPolaroids();
    
    // Collect star for viewing the gallery
    if (typeof collectStar === 'function') collectStar('camera', event);
    if (window.boostVibe) window.boostVibe(15);
}

function renderPolaroids() {
    const deck = document.getElementById("polaroidDeck");
    const dotsContainer = document.getElementById("photoDots");
    if (!deck || !dotsContainer) return;
    
    deck.innerHTML = "";
    dotsContainer.innerHTML = "";
    
    // Render polaroids based on stack order
    for (let i = 0; i < photos.length; i++) {
        let stackIndex = (i - activePhotoIndex + photos.length) % photos.length;
        const photo = photos[i];
        
        const card = document.createElement("div");
        card.className = `polaroid-card stack-${stackIndex} ${isHologramMode ? 'hologram-mode' : ''}`;
        card.id = `polaroidCard-${i}`;
        
        // Mood badge
        if (photo.mood) {
            const moodBadge = document.createElement("span");
            moodBadge.className = "polaroid-mood-badge";
            moodBadge.style.cssText = "position: absolute; top: 12px; right: 12px; background: rgba(0,0,0,0.65); border: 1px solid rgba(255,255,255,0.3); color: white; font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 12px; z-index: 5;";
            moodBadge.textContent = photo.mood;
            card.appendChild(moodBadge);
        }

        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = "Memory";
        
        const caption = document.createElement("div");
        caption.className = "polaroid-caption";
        caption.innerHTML = photo.caption;
        
        card.appendChild(img);
        card.appendChild(caption);
        deck.appendChild(card);
        
        // Dot indicator
        const dot = document.createElement("span");
        dot.className = `photo-index-dot ${i === activePhotoIndex ? 'active' : ''}`;
        dotsContainer.appendChild(dot);
    }
}

// Toggle 3D Holographic Projector Mode
function toggleHologramMode() {
    isHologramMode = !isHologramMode;
    const btn = document.getElementById("btnHologramToggle");
    if (btn) {
        btn.classList.toggle("active", isHologramMode);
        btn.style.background = isHologramMode ? "linear-gradient(135deg, #00f7ff, #0051ff)" : "rgba(255,255,255,0.1)";
    }

    if (window.playSynthChime) {
        window.playSynthChime(isHologramMode ? 1046.50 : 660, 0.5);
    } else {
        playClickSfx();
    }

    renderPolaroids();
    if (typeof showCustomAlert === 'function') {
        showCustomAlert(isHologramMode ? "🔮 3D Holographic Memory Projection Engaged!" : "📷 Switched to Classic Polaroid View", "✨");
    }
}

// Toggle Autoplay Slideshow
function toggleAutoplay() {
    isAutoplay = !isAutoplay;
    const btn = document.getElementById("btnAutoplayToggle");
    if (btn) {
        btn.classList.toggle("active", isAutoplay);
        btn.innerHTML = isAutoplay ? "⏸️ Pause Reel" : "▶️ Autoplay";
    }

    if (isAutoplay) {
        autoplayTimer = setInterval(() => {
            nextPhoto();
        }, 3200);
        if (typeof showCustomAlert === 'function') {
            showCustomAlert("▶️ Autoplay Reel Started!", "📸");
        }
    } else {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
    }
}

function nextPhoto() {
    if (isSwiping) return;
    isSwiping = true;
    
    if (window.playSynthChime) {
        window.playSynthChime(784, 0.3);
    } else {
        playClickSfx();
    }
    
    const currentCard = document.getElementById(`polaroidCard-${activePhotoIndex}`);
    if (currentCard) {
        currentCard.classList.add("swipe-right");
        
        setTimeout(() => {
            activePhotoIndex = (activePhotoIndex + 1) % photos.length;
            renderPolaroids();
            isSwiping = false;
        }, 450);
    } else {
        isSwiping = false;
    }
}

function previousPhoto() {
    if (isSwiping) return;
    isSwiping = true;
    
    if (window.playSynthChime) {
        window.playSynthChime(659.25, 0.3);
    } else {
        playClickSfx();
    }
    
    let prevIndex = (activePhotoIndex - 1 + photos.length) % photos.length;
    activePhotoIndex = prevIndex;
    renderPolaroids();
    
    const newTopCard = document.getElementById(`polaroidCard-${activePhotoIndex}`);
    if (newTopCard) {
        newTopCard.classList.add("swipe-left");
        newTopCard.offsetHeight;
        
        setTimeout(() => {
            newTopCard.classList.remove("swipe-left");
            isSwiping = false;
        }, 50);
    } else {
        isSwiping = false;
    }
}

function closeGallery() {
    playClickSfx();
    if (isAutoplay) toggleAutoplay();
    document.getElementById("gallery").style.display = "none";
}

// Upload custom user images directly to Memory Lane polaroid stack
function uploadGalleryPhoto() {
    const captionInput = document.getElementById("galleryCaptionInput");
    const fileInput = document.getElementById("galleryPhotoFile");
    const moodSelect = document.getElementById("galleryMoodSelect");
    
    const caption = captionInput.value.trim() || "A beautiful memory in space! ✨";
    const mood = moodSelect ? moodSelect.value : "💖 Soulmates";
    
    if (fileInput.files && fileInput.files[0]) {
        playClickSfx();
        const reader = new FileReader();
        reader.onload = function(e) {
            const src = e.target.result; 
            
            if (!photos || photos.length === 0) {
                photos = [];
            }
            
            photos.push({ src, caption, mood });
            saveGalleryPhotos();
            
            activePhotoIndex = photos.length - 1; 
            renderPolaroids();
            
            captionInput.value = "";
            fileInput.value = "";
            
            showCustomAlert("New memory photo pinned to deck! 📸", "✨");
            if (window.boostVibe) window.boostVibe(20);
        };
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        showCustomAlert("Please select an image file first! 📷", "📸");
    }
}

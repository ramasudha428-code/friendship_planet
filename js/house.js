// =====================================
//      FRIENDSHIP HOUSE GUESTBOOK SYSTEM
// =====================================

// Default bulletin sticky notes with reactions
const defaultNotes = [
    { 
        name: "Alex 🎒", 
        message: "BFFs forever! This planet is awesome.", 
        color: "#ffeaa7", 
        shape: "square",
        reactions: { heart: 4, laugh: 2, star: 5, pizza: 3 }
    },
    { 
        name: "Taylor 🎨", 
        message: "Thanks for always making me laugh! 😂", 
        color: "#ffcccc", 
        shape: "heart",
        reactions: { heart: 6, laugh: 7, star: 3, pizza: 1 }
    },
    { 
        name: "Jordan 🍕", 
        message: "Here's a virtual slice of pizza for you!", 
        color: "#dff9fb", 
        shape: "square",
        reactions: { heart: 3, laugh: 5, star: 2, pizza: 9 }
    }
];

let guestNotes = [];
let currentStickyColor = "#ffeaa7";
let currentStickyShape = "square";

// Load from LocalStorage or fallback to defaults
function loadGuestNotes() {
    const saved = localStorage.getItem("friendship_guest_notes");
    if (saved) {
        try {
            guestNotes = JSON.parse(saved);
        } catch (e) {
            guestNotes = JSON.parse(JSON.stringify(defaultNotes));
        }
    } else {
        guestNotes = JSON.parse(JSON.stringify(defaultNotes));
        saveGuestNotes();
    }
}

function saveGuestNotes() {
    localStorage.setItem("friendship_guest_notes", JSON.stringify(guestNotes));
}

// Select note color
function selectStickyColor(color, btn) {
    currentStickyColor = color;
    document.querySelectorAll('.sticky-color-swatch').forEach(s => s.classList.remove('active'));
    if (btn) btn.classList.add('active');
    if (window.playSynthChime) window.playSynthChime(880, 0.4);
}

// Select note shape
function selectStickyShape(shape, btn) {
    currentStickyShape = shape;
    document.querySelectorAll('.sticky-shape-btn').forEach(s => s.classList.remove('active'));
    if (btn) btn.classList.add('active');
    if (window.playSynthChime) window.playSynthChime(780, 0.4);
}

// Render bulletin corkboard stickies
window.renderStickyNotes = function () {
    loadGuestNotes();
    const board = document.getElementById("guestbookBoard");
    if (!board) return;
    
    board.innerHTML = "";
    const angles = [-5, -3, 2, 4, -4, 3, -2, 5];
    
    guestNotes.forEach((note, index) => {
        const sticky = document.createElement("div");
        sticky.className = `guest-sticky shape-${note.shape || 'square'}`;
        
        // Tilt angle & color
        const rot = angles[index % angles.length];
        sticky.style.setProperty("--rot", rot + "deg");
        sticky.style.background = note.color || "#ffeaa7";
        
        if (note.shape === 'heart') {
            sticky.style.borderRadius = "20px 20px 24px 24px";
            sticky.style.boxShadow = "0 8px 20px rgba(255,0,123,0.25)";
        }
        
        const msg = document.createElement("div");
        msg.className = "guest-sticky-msg";
        msg.innerHTML = `"${note.message}"`;
        
        const author = document.createElement("div");
        author.className = "guest-sticky-author";
        author.innerHTML = `— ${note.name}`;

        // Reactions Bar
        const reactionsBar = document.createElement("div");
        reactionsBar.className = "sticky-reactions-bar";
        reactionsBar.style.cssText = "display: flex; gap: 4px; margin-top: 8px; justify-content: flex-end; flex-wrap: wrap;";

        const r = note.reactions || { heart: 0, laugh: 0, star: 0, pizza: 0 };
        const emojiMap = [
            { type: 'heart', icon: '❤️' },
            { type: 'laugh', icon: '😂' },
            { type: 'star',  icon: '⭐' },
            { type: 'pizza', icon: '🍕' }
        ];

        emojiMap.forEach(({ type, icon }) => {
            const btn = document.createElement("button");
            btn.className = "reaction-pill";
            btn.style.cssText = `
                background: rgba(0,0,0,0.1);
                border: none;
                border-radius: 10px;
                padding: 2px 6px;
                font-size: 11px;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 2px;
                transition: transform 0.2s, background 0.2s;
            `;
            btn.innerHTML = `${icon} <span id="r-${index}-${type}">${r[type] || 0}</span>`;
            
            btn.onclick = (e) => {
                e.stopPropagation();
                reactToNote(index, type, btn, icon);
            };
            reactionsBar.appendChild(btn);
        });
        
        sticky.appendChild(msg);
        sticky.appendChild(author);
        sticky.appendChild(reactionsBar);
        board.appendChild(sticky);
    });
};

function reactToNote(noteIndex, reactionType, btnEl, emoji) {
    if (!guestNotes[noteIndex]) return;
    if (!guestNotes[noteIndex].reactions) {
        guestNotes[noteIndex].reactions = { heart: 0, laugh: 0, star: 0, pizza: 0 };
    }

    guestNotes[noteIndex].reactions[reactionType] = (guestNotes[noteIndex].reactions[reactionType] || 0) + 1;
    saveGuestNotes();

    // Update count label
    const span = document.getElementById(`r-${noteIndex}-${reactionType}`);
    if (span) span.textContent = guestNotes[noteIndex].reactions[reactionType];

    // Pop animation on button
    btnEl.style.transform = "scale(1.35)";
    setTimeout(() => { btnEl.style.transform = "scale(1)"; }, 200);

    // Play chime
    if (window.playSynthChime) window.playSynthChime(980 + Math.random() * 200, 0.4);

    // Floating reaction burst
    const rect = btnEl.getBoundingClientRect();
    spawnFloatingEmojiBurst(rect.left + rect.width / 2, rect.top, emoji);

    if (window.boostVibe) window.boostVibe(8);
}

function spawnFloatingEmojiBurst(x, y, emoji) {
    for (let i = 0; i < 3; i++) {
        const p = document.createElement("span");
        p.textContent = emoji;
        p.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: 18px;
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%) scale(0.6);
            transition: transform 0.8s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 0.8s ease-out;
            opacity: 1;
        `;
        document.body.appendChild(p);

        const vx = (Math.random() - 0.5) * 40;
        const vy = -40 - Math.random() * 30;

        requestAnimationFrame(() => {
            p.style.transform = `translate(calc(-50% + ${vx}px), calc(-50% + ${vy}px)) scale(1.2)`;
            p.style.opacity = '0';
        });

        setTimeout(() => p.remove(), 850);
    }
}

function addStickyNote(event) {
    const nameInput = document.getElementById("guestNameInput");
    const msgInput = document.getElementById("guestMsgInput");
    
    const name = nameInput.value.trim();
    const message = msgInput.value.trim();
    
    if (name === "" || message === "") {
        showCustomAlert("Please fill in both name and message! 📌", "🏡");
        return;
    }
    
    // Add to list with selected color, shape, and reactions
    guestNotes.push({ 
        name, 
        message, 
        color: currentStickyColor, 
        shape: currentStickyShape,
        reactions: { heart: 1, laugh: 0, star: 1, pizza: 0 }
    });
    saveGuestNotes();
    
    // Re-render
    window.renderStickyNotes();
    
    // Clear inputs
    nameInput.value = "";
    msgInput.value = "";
    
    playClickSfx();
    if (window.playCelestialHarp) window.playCelestialHarp();
    
    // Trigger floating message bubble animation from the house node
    createFloatingHouseBubble(name, message);

    // Trigger heart smoke from chimney
    triggerChimneyHeartSmoke();
    
    // Collect a star
    if (typeof collectStar === 'function') collectStar('house', event);
    
    showCustomAlert("Custom sticky note pinned to bulletin board! 📌", "🏡");
    if (window.boostVibe) window.boostVibe(20);
}

// Chimney heart smoke puffs
function triggerChimneyHeartSmoke() {
    const houseNode = document.getElementById("houseNode");
    if (!houseNode) return;
    const rect = houseNode.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.7; // Chimney position
    const cy = rect.top + 5;

    for (let i = 0; i < 4; i++) {
        setTimeout(() => {
            const puff = document.createElement("div");
            puff.textContent = Math.random() > 0.4 ? "💖" : "☁️";
            puff.style.cssText = `
                position: fixed;
                left: ${cx}px;
                top: ${cy}px;
                font-size: 16px;
                pointer-events: none;
                z-index: 9999;
                transform: translate(-50%, -50%) scale(0.5);
                transition: transform 1.6s ease-out, opacity 1.6s ease-out;
                opacity: 0.9;
            `;
            document.body.appendChild(puff);

            requestAnimationFrame(() => {
                puff.style.transform = `translate(calc(-50% + ${Math.random() * 30 - 15}px), calc(-50% - 90px)) scale(1.4)`;
                puff.style.opacity = '0';
            });

            setTimeout(() => puff.remove(), 1700);
        }, i * 220);
    }
}

// Create a cute cartoon dialogue bubble floating above the house node
function createFloatingHouseBubble(author, text) {
    const houseNode = document.getElementById("houseNode");
    if (!houseNode) return;
    
    const rect = houseNode.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top;
    
    const bubble = document.createElement("div");
    bubble.innerHTML = `💬 <strong>${author}</strong>: ${text}`;
    bubble.style.position = "fixed";
    bubble.style.left = startX + "px";
    bubble.style.top = startY + "px";
    bubble.style.transform = "translateX(-50%)";
    bubble.style.background = "rgba(255, 255, 255, 0.92)";
    bubble.style.color = "#333";
    bubble.style.padding = "8px 16px";
    bubble.style.borderRadius = "20px";
    bubble.style.fontSize = "12px";
    bubble.style.boxShadow = "0 5px 20px rgba(0,0,0,0.35)";
    bubble.style.pointerEvents = "none";
    bubble.style.zIndex = "1000";
    bubble.style.whiteSpace = "nowrap";
    
    bubble.style.animation = "floatBubble 3s ease-in-out forwards";
    document.body.appendChild(bubble);
    
    setTimeout(() => {
        bubble.remove();
    }, 3000);
}

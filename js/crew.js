// ==========================================
//           COSMIC CREW SYSTEM LOGIC
// ==========================================

const DEFAULT_CREW = [
    {
        id: "alex",
        name: "Alex 🎒",
        role: "Captain",
        message: "Co-piloting our cosmic friendship since day one! 🚀 Thanks for being the best friend in the universe.",
        avatar: "assets/photos/photo1.png"
    },
    {
        id: "taylor",
        name: "Taylor 🎨",
        role: "Science Officer",
        message: "Scanning local sectors for maximum vibes... 🔬 You are the brightest star in my galaxy!",
        avatar: "assets/photos/photo2.png"
    }
];

const DEFAULT_PILOT = {
    name: "Explorer",
    role: "Pilot",
    message: "Navigating the deep wonders of Friendship Planet!",
    avatar: "assets/photos/photo3.png"
};

let crewList = [];
let pilotProfile = null;
let collectedCrewStars = {};

// Load crew and pilot data from localStorage
function loadCrewData() {
    // Load crew list
    const savedCrew = localStorage.getItem("friendship_crew_list");
    if (savedCrew) {
        try {
            crewList = JSON.parse(savedCrew);
        } catch (e) {
            crewList = [...DEFAULT_CREW];
        }
    } else {
        crewList = [...DEFAULT_CREW];
        saveCrewData();
    }

    // Load pilot profile
    const savedPilot = localStorage.getItem("friendship_pilot_profile");
    if (savedPilot) {
        try {
            pilotProfile = JSON.parse(savedPilot);
        } catch (e) {
            pilotProfile = { ...DEFAULT_PILOT };
        }
    } else {
        pilotProfile = { ...DEFAULT_PILOT };
        savePilotData();
    }

    // Load collected stars tracker
    const savedStars = localStorage.getItem("friendship_collected_crew_stars");
    if (savedStars) {
        try {
            collectedCrewStars = JSON.parse(savedStars);
        } catch (e) {
            collectedCrewStars = {};
        }
    }
}

function saveCrewData() {
    localStorage.setItem("friendship_crew_list", JSON.stringify(crewList));
}

function savePilotData() {
    localStorage.setItem("friendship_pilot_profile", JSON.stringify(pilotProfile));
}

function saveCrewStars() {
    localStorage.setItem("friendship_collected_crew_stars", JSON.stringify(collectedCrewStars));
}

// Render dynamic crew members on the third orbit track
function renderCrewOrbit() {
    const orbitTrack = document.getElementById("crewOrbitTrack");
    if (!orbitTrack) return;

    // Clear existing nodes on the track
    const existingNodes = orbitTrack.querySelectorAll(".orbit-node");
    existingNodes.forEach(node => node.remove());

    const N = crewList.length;
    if (N === 0) return;

    // Orbit Radius (Track 3 size is 760px wide, so Radius = 380px)
    const R = 380; 

    crewList.forEach((member, i) => {
        // Calculate angle for even distribution around the circle
        const angle = (i * 2 * Math.PI) / N - Math.PI / 2; // offset by 90deg to start at top

        // Calculate coordinates (centered at R, R)
        const x = R + R * Math.cos(angle);
        const y = R + R * Math.sin(angle);

        // Create orbit node element
        const node = document.createElement("div");
        node.className = "orbit-node node-crew-member";
        node.style.left = x + "px";
        node.style.top = y + "px";
        node.style.marginTop = "-40px"; // half of 80px size
        node.style.marginLeft = "-40px";
        node.setAttribute("data-label", `${member.name} (${member.role})`);
        
        // Modal trigger
        node.onclick = (e) => {
            e.stopPropagation();
            openCrewProfile(member.id);
        };

        // Helmet HTML design
        node.innerHTML = `
            <div class="crew-avatar-wrapper">
                <div class="space-helmet">
                    <img src="${member.avatar || 'assets/photos/photo1.png'}" alt="${member.name}" class="crew-face">
                    <div class="helmet-visor"></div>
                </div>
            </div>
        `;

        orbitTrack.appendChild(node);
    });
}

// Render the pilot's avatar directly next to the central planet
function renderPilotUI() {
    const pilotImg = document.getElementById("pilotFaceImg");
    const pilotNode = document.getElementById("pilotAvatarNode");
    
    if (pilotImg && pilotProfile) {
        pilotImg.src = pilotProfile.avatar || "assets/photos/photo3.png";
    }
    
    if (pilotNode && pilotProfile) {
        pilotNode.setAttribute("data-label", `You: ${pilotProfile.name} (${pilotProfile.role})`);
    }
}

// Open individual crew member profile card
function openCrewProfile(id) {
    playClickSfx();
    const member = crewList.find(c => c.id === id);
    if (!member) return;

    document.getElementById("profileModalAvatar").src = member.avatar || "assets/photos/photo1.png";
    document.getElementById("profileModalName").innerHTML = member.name;
    document.getElementById("profileModalRole").innerHTML = `🚀 ${member.role}`;
    document.getElementById("profileModalMsg").innerHTML = `"${member.message}"`;

    // Render profile modal
    document.getElementById("crewProfileModal").style.display = "flex";

    // Award star if first time reading profile
    if (!collectedCrewStars[id]) {
        collectedCrewStars[id] = true;
        saveCrewStars();
        // Trigger star collect animation from client coordinates
        setTimeout(() => {
            collectStar('crew_member', {
                clientX: window.innerWidth / 2,
                clientY: window.innerHeight / 2
            });
        }, 800);
    }
}

// Open Pilot profile customizer
function openPilotProfile(event) {
    if (event) event.stopPropagation();
    playClickSfx();
    
    // Fill uploader fields with current values
    document.getElementById("pilotNameInput").value = pilotProfile.name;
    document.getElementById("pilotMsgInput").value = pilotProfile.message;
    document.getElementById("pilotRoleSelect").value = pilotProfile.role;
    
    document.getElementById("pilotSetupModal").style.display = "flex";
}

// Open general crew Hub modal
function openCrewHub() {
    playClickSfx();
    renderCrewListInHub();
    switchCrewTab('manage');
    document.getElementById("crewHubModal").style.display = "flex";
}

function switchCrewTab(tab) {
    if (typeof playClickSfx === 'function') playClickSfx();
    const tabManage = document.getElementById("tabManage");
    const tabSummon = document.getElementById("tabSummon");
    const tabManageBtn = document.getElementById("tabManageBtn");
    const tabSummonBtn = document.getElementById("tabSummonBtn");

    if (tab === 'manage') {
        if (tabManage) tabManage.style.display = "block";
        if (tabSummon) tabSummon.style.display = "none";
        if (tabManageBtn) {
            tabManageBtn.className = "crew-tab active-tab";
            tabManageBtn.style.background = "rgba(255,255,255,0.08)";
            tabManageBtn.style.color = "white";
        }
        if (tabSummonBtn) {
            tabSummonBtn.className = "crew-tab";
            tabSummonBtn.style.background = "transparent";
            tabSummonBtn.style.color = "rgba(255,255,255,0.6)";
        }
        renderCrewListInHub();
    } else {
        if (tabManage) tabManage.style.display = "none";
        if (tabSummon) tabSummon.style.display = "block";
        if (tabSummonBtn) {
            tabSummonBtn.className = "crew-tab active-tab";
            tabSummonBtn.style.background = "rgba(255,255,255,0.08)";
            tabSummonBtn.style.color = "white";
        }
        if (tabManageBtn) {
            tabManageBtn.className = "crew-tab";
            tabManageBtn.style.background = "transparent";
            tabManageBtn.style.color = "rgba(255,255,255,0.6)";
        }
    }
}
window.switchCrewTab = switchCrewTab;

// Render lists of crew in manager grid
function renderCrewListInHub() {
    const container = document.getElementById("hubCrewList");
    if (!container) return;

    container.innerHTML = "";

    crewList.forEach(member => {
        const item = document.createElement("div");
        item.className = "crew-manager-card";
        item.innerHTML = `
            <img src="${member.avatar || 'assets/photos/photo1.png'}" class="crew-manager-avatar">
            <div class="crew-manager-info">
                <h4>${member.name}</h4>
                <p>${member.role}</p>
            </div>
            <button class="dismiss-crew-btn" onclick="dismissCrewMember('${member.id}')">Dismiss</button>
        `;
        container.appendChild(item);
    });
}

// Add new crew member (form handler)
function addCrewMember() {
    playClickSfx();
    const nameInput = document.getElementById("crewNameInput");
    const roleSelect = document.getElementById("crewRoleSelect");
    const msgInput = document.getElementById("crewMsgInput");
    const fileInput = document.getElementById("crewAvatarFile");

    const name = nameInput.value.trim();
    const role = roleSelect.value;
    const message = msgInput.value.trim();

    if (name === "" || message === "") {
        showCustomAlert("Please enter a name and message! 👨‍🚀", "🚀");
        return;
    }

    const newId = "crew_" + Date.now();

    const addMemberToList = (avatarDataUrl) => {
        const newMember = {
            id: newId,
            name: name + " 🧑‍🚀",
            role: role,
            message: message,
            avatar: avatarDataUrl || "assets/photos/photo1.png"
        };

        crewList.push(newMember);
        saveCrewData();
        renderCrewOrbit();
        renderCrewListInHub();

        // Reset inputs
        nameInput.value = "";
        msgInput.value = "";
        fileInput.value = "";

        showCustomAlert(`${name} has boarded Friendship Planet! 🚀`, "👨‍🚀");
    };

    // If file chosen, read as base64
    if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            addMemberToList(e.target.result);
        };
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        // Use default avatar
        addMemberToList(null);
    }
}

// Dismiss crew member
function dismissCrewMember(id) {
    playClickSfx();
    crewList = crewList.filter(c => c.id !== id);
    saveCrewData();
    renderCrewOrbit();
    renderCrewListInHub();
    showCustomAlert("Crew member dismissed to orbit. 👋", "🚀");
}

// Visor color customizer
function setVisorColor(type) {
    const visors = document.querySelectorAll('.helmet-visor');
    visors.forEach(v => {
        if (type === 'gold') {
            v.style.background = 'linear-gradient(135deg, rgba(255, 230, 0, 0.75), rgba(255, 107, 0, 0.45))';
            v.style.boxShadow = 'inset 0 0 10px #ffe600, 0 0 10px rgba(255, 230, 0, 0.5)';
        } else if (type === 'rainbow') {
            v.style.background = 'conic-gradient(from 180deg, #ff007b, #00f7ff, #ffe600, #bf00ff, #ff007b)';
            v.style.boxShadow = 'inset 0 0 10px #00f7ff, 0 0 12px rgba(255, 0, 123, 0.5)';
        } else if (type === 'cyan') {
            v.style.background = 'linear-gradient(135deg, rgba(0, 247, 255, 0.8), rgba(0, 128, 255, 0.5))';
            v.style.boxShadow = 'inset 0 0 10px #00f7ff, 0 0 12px rgba(0, 247, 255, 0.6)';
        }
    });
    if (window.playSynthChime) window.playSynthChime(880, 0.4);
}

// Astronaut Space-Walk Jetpack Loop
function launchCrewSpaceWalk() {
    const activeName = document.getElementById("profileModalName").textContent || "Astronaut";
    const avatarSrc = document.getElementById("profileModalAvatar").src || "assets/photos/photo1.png";
    closeModal("crewProfileModal");

    if (window.playShootingStarSwoosh) {
        window.playShootingStarSwoosh(0);
    } else {
        playClickSfx();
    }

    const walker = document.createElement("div");
    walker.className = "spacewalker-flight";
    walker.innerHTML = `
        <div class="space-helmet mini-helmet" style="width:50px;height:50px;border-radius:50%;overflow:hidden;position:relative;border:2px solid #00f7ff;box-shadow:0 0 20px #00f7ff;">
            <img src="${avatarSrc}" style="width:100%;height:100%;object-fit:cover;">
            <div class="helmet-visor" style="background:rgba(0,247,255,0.4);position:absolute;top:0;left:0;right:0;bottom:0;"></div>
        </div>
        <div class="spacewalk-thruster" style="font-size:14px;position:absolute;bottom:-10px;left:50%;transform:translateX(-50%);">🔥</div>
    `;
    walker.style.cssText = `
        position: fixed;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        z-index: 9999;
        pointer-events: none;
    `;
    document.body.appendChild(walker);

    let angle = 0;
    const radius = 240;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const duration = 3200;
    const startTime = performance.now();

    function fly(now) {
        const elapsed = now - startTime;
        const progress = elapsed / duration;
        if (progress >= 1) {
            walker.remove();
            showCustomAlert(`${activeName} completed cosmic space-walk! 🚀✨`, "👨‍🚀");
            return;
        }

        angle = progress * Math.PI * 2;
        const x = cx + Math.cos(angle) * (radius + Math.sin(progress * 6) * 40);
        const y = cy + Math.sin(angle) * (radius * 0.7);

        walker.style.left = x + "px";
        walker.style.top = y + "px";
        walker.style.transform = `translate(-50%, -50%) rotate(${angle + Math.PI/2}rad) scale(${1.0 + Math.sin(progress * Math.PI) * 0.4})`;

        // Thruster sparks
        if (Math.random() > 0.5) {
            const spark = document.createElement("div");
            spark.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                width: 4px;
                height: 4px;
                background: #00f7ff;
                box-shadow: 0 0 8px #00f7ff;
                border-radius: 50%;
                pointer-events: none;
                z-index: 9998;
                opacity: 1;
                transition: opacity 0.4s;
            `;
            document.body.appendChild(spark);
            setTimeout(() => { spark.style.opacity = '0'; }, 50);
            setTimeout(() => spark.remove(), 450);
        }

        requestAnimationFrame(fly);
    }

    requestAnimationFrame(fly);
    if (window.boostVibe) window.boostVibe(30);
}

// Update Pilot profile details
function updatePilotProfile() {
    playClickSfx();
    const nameInput = document.getElementById("pilotNameInput");
    const roleSelect = document.getElementById("pilotRoleSelect");
    const msgInput = document.getElementById("pilotMsgInput");
    const fileInput = document.getElementById("pilotAvatarFile");

    const name = nameInput.value.trim() || "Explorer";
    const role = roleSelect.value;
    const message = msgInput.value.trim() || "Navigating Friendship Planet!";

    const savePilotDetails = (avatarDataUrl) => {
        pilotProfile.name = name;
        pilotProfile.role = role;
        pilotProfile.message = message;
        if (avatarDataUrl) {
            pilotProfile.avatar = avatarDataUrl;
        }

        savePilotData();
        renderPilotUI();
        closeModal("pilotSetupModal");
        showCustomAlert("Astronaut Identity Updated! 👨‍🚀", "✨");
    };

    if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            savePilotDetails(e.target.result);
        };
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        savePilotDetails(null);
    }
}

// Initialize Crew Orbit on load
window.addEventListener("DOMContentLoaded", () => {
    loadCrewData();
    renderCrewOrbit();
    renderPilotUI();
});

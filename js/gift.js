// ==========================================
//   🎁 GRAND GIFT SYSTEM — FRIENDSHIP PLANET
// ==========================================

/* ──────────────────────────────────────────
   §1  DATA CONSTANTS
   ────────────────────────────────────────── */

const GIFT_TYPES = [
  { id: 'letter',       icon: '💌', label: 'Cosmic Letter',      desc: 'A heartfelt letter from the stars' },
  { id: 'certificate',  icon: '🏆', label: 'Certificate',        desc: 'An official award of cosmic friendship' },
  { id: 'playlist',     icon: '🎵', label: 'Star Playlist',      desc: 'A celestial mixtape of favorite songs' },
  { id: 'treasure-map', icon: '🗺️', label: 'Treasure Map',       desc: 'A starry map leading to cosmic treasures' },
  { id: 'photo-album',  icon: '📸', label: 'Photo Album',        desc: 'A polaroid collection of memories' },
  { id: 'time-capsule', icon: '⏳', label: 'Time Capsule',       desc: 'A message sealed through space and time' }
];

const WRAP_PATTERNS = [
  { id: 'cosmic-purple', bg: 'linear-gradient(135deg, #2d0e3d, #bf00ff)', label: 'Cosmic Purple' },
  { id: 'nebula-pink',   bg: 'linear-gradient(135deg, #ff007b, #ff69b4)', label: 'Nebula Pink' },
  { id: 'starfield',     bg: 'linear-gradient(135deg, #0a0424, #1a1a4e)', label: 'Starfield' },
  { id: 'aurora-green',  bg: 'linear-gradient(135deg, #00ff9d, #00b36b)', label: 'Aurora Green' },
  { id: 'sunset-gold',   bg: 'linear-gradient(135deg, #ffe600, #ff6b00)', label: 'Sunset Gold' },
  { id: 'midnight-blue', bg: 'linear-gradient(135deg, #001f3f, #0074D9)', label: 'Midnight Blue' },
  { id: 'rainbow-swirl', bg: 'conic-gradient(#ff007b, #ffe600, #00ff9d, #00f7ff, #bf00ff, #ff007b)', label: 'Rainbow Swirl' },
  { id: 'holographic',   bg: 'linear-gradient(135deg, #00f7ff, #ff007b, #ffe600, #bf00ff)', label: 'Holographic' }
];

const RIBBON_COLORS = ['#ffe600', '#ff007b', '#00f7ff', '#bf00ff', '#00ff9d', '#ff6b00', '#ffffff', '#ff69b4'];
const CONFETTI_COLORS = ['#ffe600', '#ff007b', '#00f7ff', '#bf00ff', '#00ff9d', '#ffffff', '#ff6b00'];

const ALL_STARTERS = [
  {
    id:            'starter_letter_universe',
    type:          'letter',
    senderName:    'The Universe',
    recipientName: 'Best Friend',
    message: `Welcome to Friendship Planet! 🌍✨

Across billions of galaxies and trillions of stars, true friendship is the rarest, most luminous phenomenon in the cosmos. 

Every laugh we share creates ripples across nebulae. Every memory is a constellation written across the heavens. Thank you for walking through this universe with me and making everything infinitely brighter!

You are truly out of this world. ❤️`,
    wrapPattern:   'cosmic-purple',
    ribbonColor:   '#ff007b',
    createdAt:     new Date(Date.now() - 300000).toISOString(),
    opened:        false
  },
  {
    id:            'starter_cert_council',
    type:          'certificate',
    senderName:    'The Cosmic Council',
    recipientName: 'Best Friend',
    message: `For extraordinary loyalty, boundless warmth, and illuminating every dark corner of deep space.

By celestial decree, you are officially proclaimed Champion of Cosmic Friendship — with all privileges across Sector 7-BFF, including infinite cosmic hugs and eternal high-fives!`,
    wrapPattern:   'sunset-gold',
    ribbonColor:   '#ffe600',
    createdAt:     new Date(Date.now() - 240000).toISOString(),
    opened:        false
  },
  {
    id:            'starter_playlist_nebula',
    type:          'playlist',
    senderName:    'DJ Nebula',
    recipientName: 'Star Explorer',
    message: `Across the Universe — The Beatles
A Sky Full of Stars — Coldplay
Starman — David Bowie
Rocket Man — Elton John
Fly Me to the Moon — Frank Sinatra
Walking on Sunshine — Katrina & The Waves
You've Got a Friend in Me — Randy Newman
Count on Me — Bruno Mars`,
    wrapPattern:   'nebula-pink',
    ribbonColor:   '#00f7ff',
    createdAt:     new Date(Date.now() - 180000).toISOString(),
    opened:        false
  },
  {
    id:            'starter_map_stardust',
    type:          'treasure-map',
    senderName:    'Captain Stardust',
    recipientName: 'Cosmic Explorer',
    message: `1. Orbit the Friendship Planet core to gather cosmic warmth
2. Feed the Friendship Tree with sweet memories to see it blossom
3. Cast a glowing wish upon the Wishing Moon
4. Visit the Memory Camera to freeze time forever
5. The Ultimate Treasure: The unbreakable bond of our friendship! 💎`,
    wrapPattern:   'aurora-green',
    ribbonColor:   '#00ff9d',
    createdAt:     new Date(Date.now() - 120000).toISOString(),
    opened:        false
  },
  {
    id:            'starter_album_memories',
    type:          'photo-album',
    senderName:    'Memory Keepers',
    recipientName: 'Star Friend',
    message: `First Day We Met Under The Stars ✨
Late Night Cosmic Convos & Laughs 🚀
Adventures Across Space & Time 🌌
Celebrating Every Friendship Milestone 🎆
Best Friends Forever in the Universe ❤️`,
    wrapPattern:   'rainbow-swirl',
    ribbonColor:   '#ffe600',
    createdAt:     new Date(Date.now() - 60000).toISOString(),
    opened:        false
  },
  {
    id:            'starter_capsule_future',
    type:          'time-capsule',
    senderName:    'Future BFF',
    recipientName: 'Explorer of Tomorrow',
    message: `To whoever unseals this celestial capsule in the far reaches of space:

Remember that no matter how vast the universe gets, true friendship never fades. Wherever you go, whatever galaxy you explore, you always have a home right here on Friendship Planet.

Stay shining, stay curious, and keep being the amazing friend you are! ✨💫`,
    wrapPattern:   'midnight-blue',
    ribbonColor:   '#bf00ff',
    createdAt:     new Date().toISOString(),
    opened:        false
  }
];

/* ──────────────────────────────────────────
   §2  SYSTEM STATE
   ────────────────────────────────────────── */

let selectedGiftType     = 'letter';
let selectedWrapPattern  = 'cosmic-purple';
let selectedRibbonColor  = '#ffe600';
let currentWorkshopTab   = 'create';
let currentCarouselIndex = 0;
let isUnwrapping         = false;

/* ──────────────────────────────────────────
   §3  PERSISTENCE & STARTERS
   ────────────────────────────────────────── */

function generateGiftId() {
  return 'gift_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
}

function loadGifts() {
  try {
    const raw = localStorage.getItem('fp_gifts');
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}

function saveGifts(gifts) {
  try {
    localStorage.setItem('fp_gifts', JSON.stringify(gifts));
  } catch (_) {}
}

function ensureStarterGifts() {
  const existing = loadGifts();
  const existingTypes = new Set(existing.map(g => g.type));

  // If any of the 6 core types is missing, add it
  const missing = ALL_STARTERS.filter(s => !existingTypes.has(s.type));
  if (missing.length > 0 || existing.length === 0) {
    const merged = [...existing, ...missing];
    saveGifts(merged);
  }
}

/* ──────────────────────────────────────────
   §4  GIFT WORKSHOP MODAL & TABS
   ────────────────────────────────────────── */

function openGiftWorkshop(defaultTab = 'create') {
  if (typeof playClickSfx === 'function') playClickSfx();

  ensureStarterGifts();

  const modal = document.getElementById('giftWorkshopModal');
  if (!modal) return;

  modal.style.display = 'flex';
  modal.classList.add('active');

  switchGiftTab(defaultTab);
  updateGiftPreview();
  updateGiftBadge();
}

function openGrandGiftExperience() {
  if (typeof playClickSfx === 'function') playClickSfx();

  ensureStarterGifts();
  const gifts = loadGifts();

  // Find first unopened gift index, or default to 0
  const unreadIndex = gifts.findIndex(g => !g.opened);
  const targetIndex = unreadIndex !== -1 ? unreadIndex : 0;

  openGrandUnwrapByIndex(targetIndex);
}

function openGiftModal() {
  openGrandGiftExperience();
}

function switchGiftTab(tabName) {
  if (typeof playClickSfx === 'function') playClickSfx();
  currentWorkshopTab = tabName;

  const createTabBtn = document.querySelector('.gift-tab[data-tab="create"]');
  const vaultTabBtn  = document.querySelector('.gift-tab[data-tab="vault"]');
  const createPanel  = document.getElementById('giftTabCreate');
  const vaultPanel   = document.getElementById('giftTabVault');

  if (createTabBtn && vaultTabBtn) {
    createTabBtn.classList.toggle('active', tabName === 'create');
    vaultTabBtn.classList.toggle('active', tabName === 'vault');
  }

  if (createPanel && vaultPanel) {
    createPanel.style.display = tabName === 'create' ? 'block' : 'none';
    vaultPanel.style.display  = tabName === 'vault'  ? 'block' : 'none';
  }

  if (tabName === 'vault') {
    renderGiftVault();
  }
}

/* ──────────────────────────────────────────
   §5  SELECTION & PREVIEW
   ────────────────────────────────────────── */

function selectGiftType(type) {
  if (typeof playClickSfx === 'function') playClickSfx();
  selectedGiftType = type;

  document.querySelectorAll('.gift-type-card').forEach(card => {
    card.classList.toggle('selected', card.dataset.type === type);
  });

  const msgInput = document.getElementById('giftMessageInput');
  if (msgInput && !msgInput.value.trim()) {
    const placeholders = {
      'letter':       'Write a heartfelt letter across the stars...',
      'certificate':  'Awarded for being the most incredible best friend in the universe!',
      'playlist':     'List your favorite songs (one per line)...',
      'treasure-map': 'Write clues leading to the hidden cosmic treasure...',
      'photo-album':  'Describe favorite memory moments (one per line)...',
      'time-capsule': 'Write a message to be discovered in the deep future...'
    };
    msgInput.placeholder = placeholders[type] || 'Write something beautiful from the heart...';
  }
}

function selectWrapPattern(pattern) {
  if (typeof playClickSfx === 'function') playClickSfx();
  selectedWrapPattern = pattern;

  document.querySelectorAll('.wrap-pattern-swatch').forEach(swatch => {
    swatch.classList.toggle('selected', swatch.dataset.pattern === pattern);
  });

  updateGiftPreview();
}

function selectRibbonColor(color) {
  if (typeof playClickSfx === 'function') playClickSfx();
  selectedRibbonColor = color;

  document.querySelectorAll('.ribbon-swatch').forEach(swatch => {
    swatch.classList.toggle('selected', swatch.dataset.color === color);
  });

  updateGiftPreview();
}

function updateGiftPreview() {
  const wrap = WRAP_PATTERNS.find(w => w.id === selectedWrapPattern) || WRAP_PATTERNS[0];
  const color = selectedRibbonColor || '#ffe600';

  const previewBody = document.getElementById('previewBody');
  const previewLid  = document.getElementById('previewLid');
  const ribbonV     = document.getElementById('previewRibbonV');
  const ribbonH     = document.getElementById('previewRibbonH');

  if (previewBody) previewBody.style.background = wrap.bg;
  if (previewLid)  previewLid.style.background  = wrap.bg;
  if (ribbonV)     ribbonV.style.background     = color;
  if (ribbonH)     ribbonH.style.background     = color;
}

/* ──────────────────────────────────────────
   §6  CREATE & SEND GIFTS
   ────────────────────────────────────────── */

function createGift() {
  const senderEl    = document.getElementById('giftSenderInput');
  const recipientEl = document.getElementById('giftRecipientInput');
  const messageEl   = document.getElementById('giftMessageInput');

  const senderName    = senderEl ? senderEl.value.trim() : '';
  const recipientName = recipientEl ? recipientEl.value.trim() : '';
  const message       = messageEl ? messageEl.value.trim() : '';

  if (!senderName) {
    if (typeof showCustomAlert === 'function') showCustomAlert('Please write your name! ✍️', '⚠️');
    return;
  }
  if (!recipientName) {
    if (typeof showCustomAlert === 'function') showCustomAlert("Who is this gift for? 💌", '⚠️');
    return;
  }
  if (!message) {
    if (typeof showCustomAlert === 'function') showCustomAlert('Add a special message to the gift! 💫', '⚠️');
    return;
  }

  const gift = {
    id:            generateGiftId(),
    type:          selectedGiftType || 'letter',
    senderName:    senderName,
    recipientName: recipientName,
    message:       message,
    wrapPattern:   selectedWrapPattern || 'cosmic-purple',
    ribbonColor:   selectedRibbonColor || '#ffe600',
    createdAt:     new Date().toISOString(),
    opened:        false
  };

  const gifts = loadGifts();
  gifts.unshift(gift);
  saveGifts(gifts);

  // Record milestone in timeline
  try {
    const rawTimeline = localStorage.getItem('fp_timeline');
    const timeline = rawTimeline ? JSON.parse(rawTimeline) : [];
    timeline.push({
      date: new Date().toISOString().split('T')[0],
      text: `🎁 Created a special ${gift.type} gift for ${recipientName}!`,
      color: gift.ribbonColor
    });
    localStorage.setItem('fp_timeline', JSON.stringify(timeline));
  } catch (_) {}

  if (typeof playClickSfx === 'function') playClickSfx();
  if (typeof window.boostVibe === 'function') window.boostVibe(20);
  if (typeof showCustomAlert === 'function') showCustomAlert(`Gift launched for ${recipientName}! 🚀✨`, '🎁');

  playGiftSendAnimation();

  // Reset inputs
  if (senderEl) senderEl.value = '';
  if (recipientEl) recipientEl.value = '';
  if (messageEl) messageEl.value = '';

  updateGiftBadge();

  // Switch to vault after send animation
  setTimeout(() => {
    switchGiftTab('vault');
  }, 1200);
}

function playGiftSendAnimation() {
  const rocket = document.createElement('div');
  rocket.className = 'gift-send-rocket';
  rocket.textContent = '🚀🎁';
  rocket.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 20px;
    font-size: 40px;
    z-index: 99999;
    pointer-events: none;
    transition: transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 1.2s;
    filter: drop-shadow(0 0 15px #00f7ff);
  `;
  document.body.appendChild(rocket);

  requestAnimationFrame(() => {
    rocket.style.transform = `translate(${window.innerWidth * 0.8}px, -${window.innerHeight * 0.8}px) scale(1.6) rotate(35deg)`;
    rocket.style.opacity = '0';
  });

  setTimeout(() => { rocket.remove(); }, 1400);
}

/* ──────────────────────────────────────────
   §7  GIFT VAULT RENDERING
   ────────────────────────────────────────── */

function renderGiftVault() {
  const grid  = document.getElementById('giftVaultGrid');
  const empty = document.getElementById('giftVaultEmpty');
  if (!grid) return;

  ensureStarterGifts();
  const gifts = loadGifts();

  if (gifts.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.style.display = 'block';
    return;
  }
  if (empty) empty.style.display = 'none';

  const unopenedCount = gifts.filter(g => !g.opened).length;

  let html = '';

  // Quick Action Header Banner
  html += `
    <div style="grid-column: 1 / -1; background: linear-gradient(135deg, rgba(191,0,255,0.25), rgba(0,247,255,0.18)); border: 1px solid rgba(0,247,255,0.35); border-radius: 18px; padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; gap: 15px; flex-wrap: wrap;">
      <div>
        <h4 style="font-size: 16px; color: #fff; margin-bottom: 4px; font-weight: 800; display: flex; align-items: center; gap: 8px;">
          <span>🎁</span> <span>${gifts.length} Cosmic Gifts in Your Galaxy!</span>
          ${unopenedCount > 0 ? `<span style="background: #ff007b; color: white; font-size: 11px; padding: 2px 8px; border-radius: 10px; font-weight: 700;">${unopenedCount} NEW</span>` : ''}
        </h4>
        <p style="font-size: 12px; color: rgba(255,255,255,0.75); margin: 0;">Explore letters, certificates, playlists, maps, polaroids & time capsules!</p>
      </div>
      <button class="premium-btn mini-btn" onclick="openGrandGiftExperience()" style="font-size: 12px; padding: 9px 20px; background: linear-gradient(135deg, #ffe600, #ff007b); box-shadow: 0 4px 18px rgba(255,230,0,0.45); white-space: nowrap;">
        ✨ 3D Gift Carousel & Unwrap
      </button>
    </div>
  `;

  // Render cards for every gift
  html += gifts.map((g, idx) => {
    const wrap = WRAP_PATTERNS.find(w => w.id === g.wrapPattern) || WRAP_PATTERNS[0];
    const typeInfo = GIFT_TYPES.find(t => t.id === g.type) || GIFT_TYPES[0];
    const dateStr = new Date(g.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    return `
      <div class="gift-vault-item ${g.opened ? '' : 'unopened'}" onclick="openGrandUnwrapByIndex(${idx})">
        <div class="vault-icon">${typeInfo.icon}</div>
        <div class="vault-sender">${escapeHtml(g.senderName)}</div>
        <div class="vault-date">${dateStr}</div>
        <div class="vault-type">${typeInfo.label}</div>
        <div style="margin-top: 10px;">
          <span class="premium-btn mini-btn" style="display: block; text-align: center; font-size: 11px; padding: 6px 10px; border-radius: 12px; background: ${g.opened ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, #00f7ff, #bf00ff)'};">
            ${g.opened ? '👁️ View in Carousel' : '🎁 Unwrap in Grand Way!'}
          </span>
        </div>
      </div>
    `;
  }).join('');

  grid.innerHTML = html;
}

function getGiftCount() {
  return loadGifts().filter(g => !g.opened).length;
}

function updateGiftBadge() {
  const count = getGiftCount();

  // Vault badge in workshop
  const badge = document.getElementById('vaultBadge');
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-block' : 'none';
  }

  // Orbit node badge
  const orbitBadge = document.getElementById('giftOrbitBadge');
  if (orbitBadge) {
    orbitBadge.textContent = count;
    orbitBadge.style.display = count > 0 ? 'flex' : 'none';
  }

  // HUD button badge
  const hudBadge = document.getElementById('hudGiftBadge');
  if (hudBadge) {
    hudBadge.textContent = count;
    hudBadge.style.display = count > 0 ? 'inline-flex' : 'none';
  }
}

/* ──────────────────────────────────────────
   §8  GRAND UNWRAP EXPERIENCE WITH 3D CAROUSEL
   ────────────────────────────────────────── */

function openGrandUnwrapByIndex(index) {
  ensureStarterGifts();
  const gifts = loadGifts();
  if (gifts.length === 0) return;

  currentCarouselIndex = (index >= 0 && index < gifts.length) ? index : 0;
  setupStage1Carousel();

  // Close workshop if open to give full focus to grand unwrap
  const workshopModal = document.getElementById('giftWorkshopModal');
  if (workshopModal) {
    workshopModal.style.display = 'none';
    workshopModal.classList.remove('active');
  }

  const unwrapModal = document.getElementById('grandUnwrapModal');
  if (!unwrapModal) return;

  const stage1 = document.getElementById('unwrapStage1');
  const stage2 = document.getElementById('unwrapStage2');
  const stage3 = document.getElementById('unwrapStage3');

  if (stage1) stage1.style.display = 'flex';
  if (stage2) { stage2.style.display = 'none'; stage2.classList.remove('active'); }
  if (stage3) stage3.style.display = 'none';

  unwrapModal.style.display = 'flex';
  unwrapModal.classList.add('active');
}

function openGrandUnwrap(giftId) {
  const gifts = loadGifts();
  const idx = gifts.findIndex(g => g.id === giftId);
  openGrandUnwrapByIndex(idx !== -1 ? idx : 0);
}

function setupStage1Carousel() {
  const gifts = loadGifts();
  if (gifts.length === 0) return;

  const gift = gifts[currentCarouselIndex];
  const typeInfo = GIFT_TYPES.find(t => t.id === gift.type) || GIFT_TYPES[0];
  const wrap = WRAP_PATTERNS.find(w => w.id === gift.wrapPattern) || WRAP_PATTERNS[0];
  const ribbonColor = gift.ribbonColor || '#ffe600';

  // Update carousel indicator
  const indicator = document.getElementById('stage1GiftIndicator');
  if (indicator) {
    indicator.innerHTML = `<span>${typeInfo.icon}</span> ${typeInfo.label} (${currentCarouselIndex + 1} of ${gifts.length})`;
  }

  // Update prompt text
  const prompt = document.getElementById('unwrapPromptText');
  if (prompt) {
    prompt.innerHTML = `✨ Tap the 3D box to unwrap <strong>${typeInfo.label}</strong>! ✨`;
  }

  // Render Stage 1 Pills Bar
  renderPillsBar('stage1PillsBar', gift.id, 'selectCarouselGiftById');

  // Update 3D Box Styling
  const box  = document.getElementById('grandGiftBox');
  const lid  = document.getElementById('grandGiftLid');
  const body = document.getElementById('grandGiftBody');
  const ribV = document.getElementById('grandRibbonV');
  const ribH = document.getElementById('grandRibbonH');

  if (box) {
    box.classList.remove('opened');
    box.style.cursor = 'pointer';
  }
  if (lid) {
    lid.style.background = wrap.bg;
    lid.style.transform = 'none';
    lid.style.opacity = '1';
  }
  if (body) body.style.background = wrap.bg;
  if (ribV) {
    ribV.style.background = ribbonColor;
    ribV.style.opacity = '1';
    ribV.style.transform = 'translateX(-50%)';
  }
  if (ribH) {
    ribH.style.background = ribbonColor;
    ribH.style.opacity = '1';
    ribH.style.transform = 'translateY(-50%)';
  }

  // Populate particle ring
  const ring = document.getElementById('unwrapParticlesRing');
  if (ring) {
    ring.innerHTML = '';
    const particleCount = 26;
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 175;
      const x = Math.cos(angle) * radius + 175;
      const y = Math.sin(angle) * radius + 175;

      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = x + 'px';
      p.style.top  = y + 'px';
      p.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      ring.appendChild(p);
    }
  }
}

function prevCarouselGift() {
  if (typeof playClickSfx === 'function') playClickSfx();
  const gifts = loadGifts();
  currentCarouselIndex = (currentCarouselIndex - 1 + gifts.length) % gifts.length;
  setupStage1Carousel();
}

function nextCarouselGift() {
  if (typeof playClickSfx === 'function') playClickSfx();
  const gifts = loadGifts();
  currentCarouselIndex = (currentCarouselIndex + 1) % gifts.length;
  setupStage1Carousel();
}

function selectCarouselGiftById(giftId) {
  if (typeof playClickSfx === 'function') playClickSfx();
  const gifts = loadGifts();
  const idx = gifts.findIndex(g => g.id === giftId);
  if (idx !== -1) {
    currentCarouselIndex = idx;
    setupStage1Carousel();
  }
}

/* ──────────────────────────────────────────
   §9  PILL SWITCHER BAR (ALL GIFTS VISIBLE)
   ────────────────────────────────────────── */

function renderPillsBar(containerId, activeGiftId, callbackName) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const gifts = loadGifts();
  container.innerHTML = gifts.map(g => {
    const typeInfo = GIFT_TYPES.find(t => t.id === g.type) || GIFT_TYPES[0];
    const isActive = g.id === activeGiftId;
    const isUnread = !g.opened;

    return `
      <button class="gift-nav-pill ${isActive ? 'active' : ''}" onclick="${callbackName}('${g.id}')">
        <span>${typeInfo.icon}</span>
        <span>${typeInfo.label}</span>
        ${isUnread ? '<span class="pill-dot"></span>' : ''}
      </button>
    `;
  }).join('');
}

/* ──────────────────────────────────────────
   §10  UNWRAP TRIGGER & CELEBRATION
   ────────────────────────────────────────── */

function triggerGrandUnwrap() {
  if (isUnwrapping) return;
  isUnwrapping = true;

  if (typeof playClickSfx === 'function') playClickSfx();

  const fwSfx = document.getElementById('fireworkSfx');
  if (fwSfx) {
    fwSfx.currentTime = 0;
    fwSfx.play().catch(() => {});
  }

  const box = document.getElementById('grandGiftBox');
  if (box) box.classList.add('opened');

  const lid = document.getElementById('grandGiftLid');
  if (lid) {
    lid.style.transition = 'transform 0.9s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.5s ease 0.4s';
    lid.style.transform = 'translateY(-290px) rotateX(45deg) scale(0.8)';
    lid.style.opacity = '0';
  }

  createGiftExplosionParticles();

  setTimeout(() => {
    isUnwrapping = false;
    showStage2RevealedGift();
  }, 950);
}

function createGiftExplosionParticles() {
  const box = document.getElementById('grandGiftBox');
  if (!box) return;

  const rect = box.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  for (let i = 0; i < 45; i++) {
    const p = document.createElement('div');
    const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    const angle = Math.random() * Math.PI * 2;
    const speed = 75 + Math.random() * 150;

    p.style.cssText = `
      position: fixed;
      left: ${centerX}px;
      top: ${centerY}px;
      width: ${Math.random() * 8 + 4}px;
      height: ${Math.random() * 8 + 4}px;
      background: ${color};
      border-radius: 50%;
      pointer-events: none;
      z-index: 18000;
      box-shadow: 0 0 12px ${color};
      transition: transform 0.85s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 0.85s;
    `;
    document.body.appendChild(p);

    p.offsetWidth;
    p.style.transform = `translate(${Math.cos(angle) * speed}px, ${Math.sin(angle) * speed}px) scale(0.2)`;
    p.style.opacity = '0';

    setTimeout(() => p.remove(), 900);
  }
}

function showStage2RevealedGift() {
  const gifts = loadGifts();
  if (gifts.length === 0) return;

  const gift = gifts[currentCarouselIndex];
  const stage1 = document.getElementById('unwrapStage1');
  const stage2 = document.getElementById('unwrapStage2');
  const revealContent = document.getElementById('revealContent');

  if (stage1) stage1.style.display = 'none';
  if (stage2) {
    stage2.style.display = 'flex';
    stage2.classList.add('active');
  }

  // Mark gift as opened
  if (!gift.opened) {
    gift.opened = true;
    gifts[currentCarouselIndex] = gift;
    saveGifts(gifts);
  }

  // Render Universal Gift Switcher Bar at top of reveal
  renderPillsBar('stage2PillsBar', gift.id, 'switchRevealedGift');

  // Render Content
  if (revealContent) {
    revealContent.innerHTML = renderGiftContent(gift);
  }

  // Celebration effects
  launchConfetti(4000);
  if (typeof window.createFireworks === 'function') window.createFireworks();
  if (typeof window.boostVibe === 'function') window.boostVibe(30);

  // Collect star if not yet collected
  if (typeof collectStar === 'function') {
    try { collectStar('gift'); } catch (_) {}
  }

  // Record milestone in timeline
  try {
    const typeInfo = GIFT_TYPES.find(t => t.id === gift.type) || GIFT_TYPES[0];
    const rawTimeline = localStorage.getItem('fp_timeline');
    const timeline = rawTimeline ? JSON.parse(rawTimeline) : [];
    timeline.push({
      date: new Date().toISOString().split('T')[0],
      text: `✨ Unwrapped "${typeInfo.label}" from ${gift.senderName}!`,
      color: gift.ribbonColor || '#ff007b'
    });
    localStorage.setItem('fp_timeline', JSON.stringify(timeline));
  } catch (_) {}

  if (typeof showCustomAlert === 'function') {
    const typeInfo = GIFT_TYPES.find(t => t.id === gift.type) || GIFT_TYPES[0];
    showCustomAlert(`Unwrapped ${typeInfo.label} from ${gift.senderName}! 💝🎆`, '🎁');
  }

  updateGiftBadge();
}

/* ──────────────────────────────────────────
   §11  SWITCH REVEALED GIFT DIRECTLY
   ────────────────────────────────────────── */

function switchRevealedGift(giftId) {
  if (typeof playClickSfx === 'function') playClickSfx();

  const gifts = loadGifts();
  const idx = gifts.findIndex(g => g.id === giftId);
  if (idx === -1) return;

  currentCarouselIndex = idx;
  const gift = gifts[idx];

  // Mark opened
  if (!gift.opened) {
    gift.opened = true;
    gifts[idx] = gift;
    saveGifts(gifts);
    if (typeof window.boostVibe === 'function') window.boostVibe(15);
    launchConfetti(2500);
  }

  // Update Switcher Pills
  renderPillsBar('stage2PillsBar', gift.id, 'switchRevealedGift');

  // Animate content swap
  const revealContent = document.getElementById('revealContent');
  if (revealContent) {
    revealContent.style.opacity = '0';
    revealContent.style.transform = 'scale(0.9)';
    revealContent.style.transition = 'all 0.3s ease';

    setTimeout(() => {
      revealContent.innerHTML = renderGiftContent(gift);
      revealContent.style.opacity = '1';
      revealContent.style.transform = 'scale(1)';
    }, 250);
  }

  updateGiftBadge();
}

function nextRevealedGift() {
  const gifts = loadGifts();
  const nextIdx = (currentCarouselIndex + 1) % gifts.length;
  switchRevealedGift(gifts[nextIdx].id);
}

function reUnwrapCurrentGift() {
  if (typeof playClickSfx === 'function') playClickSfx();

  const stage1 = document.getElementById('unwrapStage1');
  const stage2 = document.getElementById('unwrapStage2');

  if (stage2) {
    stage2.style.display = 'none';
    stage2.classList.remove('active');
  }
  if (stage1) {
    stage1.style.display = 'flex';
  }

  setupStage1Carousel();
}

function closeGrandUnwrap() {
  if (typeof playClickSfx === 'function') playClickSfx();

  const unwrapModal = document.getElementById('grandUnwrapModal');
  if (unwrapModal) {
    unwrapModal.style.display = 'none';
    unwrapModal.classList.remove('active');
  }

  isUnwrapping = false;
  renderGiftVault();
  updateGiftBadge();
}

/* ──────────────────────────────────────────
   §12  CONTENT RENDERERS FOR ALL TYPES
   ────────────────────────────────────────── */

function renderGiftContent(gift) {
  let content = '';
  switch (gift.type) {
    case 'letter':      content = renderLetterContent(gift); break;
    case 'certificate': content = renderCertificateContent(gift); break;
    case 'playlist':    content = renderPlaylistContent(gift); break;
    case 'treasure-map':content = renderTreasureMapContent(gift); break;
    case 'photo-album': content = renderPhotoAlbumContent(gift); break;
    case 'time-capsule':content = renderTimeCapsuleContent(gift); break;
    default:            content = renderLetterContent(gift); break;
  }
  return content + renderScratchTicketHtml();
}

const SCRATCH_PRIZES = [
  "🎟️ GOLDEN VOUCHER: 10,000 Cosmic Hugs (Never Expires!) 💖",
  "🍕 FOODIE PASS: 1 Late-Night Pizza Feasting & Life Ranting Session 🍕",
  "🎮 CO-OP PASS: Guaranteed Victory in Any Video Game of Choice 🏆",
  "🚀 CO-PILOT AWARD: Official Navigator of My Life Adventures 🛸",
  "🍿 MOVIE PASS: Unlimited Popcorn & Bad Movie Marathon Night 🎬",
  "✨ WISH COUPON: 1 Free Favor, No Questions Asked ⭐"
];

function renderScratchTicketHtml() {
  return `
    <div class="scratch-ticket-container" style="margin-top: 18px; width: 100%; max-width: 440px; background: rgba(0,0,0,0.45); border: 1.5px dashed #ffe600; border-radius: 16px; padding: 12px; text-align: center;">
      <div style="font-size: 11px; text-transform: uppercase; color: #ffe600; letter-spacing: 1px; font-weight: 700; margin-bottom: 6px;">
        🪙 Bonus Cosmic Scratch-Off Ticket
      </div>
      <div class="scratch-card" onclick="revealScratchPrize(this)" style="background: linear-gradient(135deg, #2b1055, #7597de); border-radius: 12px; padding: 14px 18px; cursor: pointer; border: 1px solid rgba(255,230,0,0.6); box-shadow: 0 4px 15px rgba(255,230,0,0.25); transition: transform 0.2s;">
        <span class="scratch-cover" style="font-size: 13px; font-weight: 700; color: #ffffff; text-shadow: 0 0 10px #ffe600;">
          ✨ Click to Scratch & Reveal Hidden Prize! 🪙
        </span>
      </div>
    </div>
  `;
}

window.revealScratchPrize = function(el) {
  if (el.dataset.revealed) return;
  el.dataset.revealed = "true";
  
  if (window.playCelestialHarp) {
    window.playCelestialHarp([523.25, 659.25, 783.99, 1046.50, 1318.51]);
  }
  
  const prize = SCRATCH_PRIZES[Math.floor(Math.random() * SCRATCH_PRIZES.length)];
  el.style.background = "linear-gradient(135deg, #11998e, #38ef7d)";
  el.style.transform = "scale(1.05)";
  el.innerHTML = `
    <div style="font-size: 14px; font-weight: 800; color: #ffffff; text-shadow: 0 2px 4px rgba(0,0,0,0.5); animation: zoom 0.5s;">
      🎉 PRIZE UNLOCKED!<br><span style="font-size: 13px; color: #fff;">${prize}</span>
    </div>
  `;
  
  if (window.boostVibe) window.boostVibe(30);
  if (typeof showCustomAlert === 'function') {
    showCustomAlert("🎉 Scratch-Off Friendship Prize Unlocked!", "🪙");
  }
};

function renderLetterContent(gift) {
  const dateStr = new Date(gift.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  return `
    <div class="gift-letter gift-scale-in">
      <div class="letter-stamp">💫</div>
      <div class="letter-date">${dateStr}</div>
      <div style="font-size: 1.25rem; font-weight: 700; margin-bottom: 12px; color: #8e24aa;">Dearest ${escapeHtml(gift.recipientName)},</div>
      <div class="letter-body">${escapeHtml(gift.message).replace(/\n/g, '<br>')}</div>
      <div class="letter-signature">Forever with love,<br><span style="font-size: 1.5rem; color: #d81b60;">${escapeHtml(gift.senderName)}</span> ✨</div>
    </div>
  `;
}

function renderCertificateContent(gift) {
  const dateStr = new Date(gift.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  return `
    <div class="cosmic-certificate gift-scale-in">
      <div class="cert-inner">
        <div class="cert-title">Cosmic Bond</div>
        <p style="font-size: 0.95rem; color: rgba(255,255,255,0.7); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 15px;">Official Certificate of Celestial Friendship</p>
        <p style="font-size: 0.85rem; color: #ffd700; letter-spacing: 1px;">PROUDLY PRESENTED TO</p>
        <h2 style="font-size: 2.1rem; color: #fff; margin: 8px 0 16px; font-weight: 900; text-shadow: 0 0 20px rgba(255,215,0,0.8);">${escapeHtml(gift.recipientName)}</h2>
        <div style="font-size: 1rem; line-height: 1.8; color: #fce4ec; margin-bottom: 22px;">${escapeHtml(gift.message).replace(/\n/g, '<br>')}</div>
        <div style="display: flex; justify-content: space-around; align-items: center; border-top: 1px dashed rgba(255,215,0,0.3); padding-top: 18px;">
          <div>
            <div style="font-size: 0.75rem; color: rgba(255,255,255,0.5);">CERTIFIED BY</div>
            <div style="font-weight: 700; color: #00f7ff; font-size: 14px;">${escapeHtml(gift.senderName)}</div>
          </div>
          <div style="font-size: 2.5rem; filter: drop-shadow(0 0 10px gold);">🏅</div>
          <div>
            <div style="font-size: 0.75rem; color: rgba(255,255,255,0.5);">DATE</div>
            <div style="font-weight: 700; color: #ffd700; font-size: 14px;">${dateStr}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderPlaylistContent(gift) {
  const lines = gift.message.split('\n').filter(l => l.trim());
  const tracksHTML = lines.map((line, idx) => `
    <div class="playlist-track" onclick="playMockTrack(this)">
      <span class="track-num">${String(idx + 1).padStart(2, '0')}</span>
      <div class="track-info">
        <div class="track-name">${escapeHtml(line)}</div>
        <div style="font-size: 11px; color: rgba(255,255,255,0.4);">Cosmic Orbit Recording • 320kbps</div>
      </div>
      <button class="track-play-btn" style="background:rgba(0,247,255,0.1); border:1px solid rgba(0,247,255,0.3); width:32px; height:32px; border-radius:50%; color:#00f7ff; cursor:pointer; font-size:14px; display:flex; align-items:center; justify-content:center;">▶</button>
    </div>
  `).join('');

  return `
    <div class="gift-playlist gift-scale-in">
      <div class="playlist-cover">
        <div class="vinyl-spin" style="width: 120px; height: 120px; border-radius: 50%; background: radial-gradient(circle, #111 25%, #333 26%, #111 50%, #444 51%, #111 80%, #333 81%, #111 100%); border: 3px solid #222; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 25px rgba(0,0,0,0.85);">
          <div style="width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, #ff007b, #bf00ff); display: flex; align-items: center; justify-content: center; color: white; font-size: 18px; box-shadow: 0 0 10px rgba(255,0,123,0.6);">🎵</div>
        </div>
      </div>
      <div style="padding: 16px 20px 8px;">
        <h3 style="font-size: 19px; margin-bottom: 3px; color: #fff; font-weight: 800;">${escapeHtml(gift.senderName)}'s Celestial Mixtape</h3>
        <p style="font-size: 12px; color: rgba(255,255,255,0.5);">Curated with stardust for ${escapeHtml(gift.recipientName)}</p>
      </div>
      <div class="playlist-tracks">
        ${tracksHTML}
      </div>
    </div>
  `;
}

function playMockTrack(trackEl) {
  if (typeof playClickSfx === 'function') playClickSfx();
  document.querySelectorAll('.playlist-track').forEach(t => {
    t.classList.remove('playing');
    const btn = t.querySelector('.track-play-btn');
    if (btn) btn.textContent = '▶';
  });

  trackEl.classList.add('playing');
  const btn = trackEl.querySelector('.track-play-btn');
  if (btn) btn.textContent = '⏸';

  const name = trackEl.querySelector('.track-name')?.textContent || 'Song';
  if (typeof showCustomAlert === 'function') {
    showCustomAlert(`Now playing: ${name} 🎶`, '🎵');
  }
}

function renderTreasureMapContent(gift) {
  const steps = gift.message.split('\n').filter(s => s.trim());
  const stepsHTML = steps.map((step, idx) => `
    <div style="display: flex; gap: 14px; align-items: flex-start; margin-bottom: 14px;">
      <div style="background: linear-gradient(135deg, #00f7ff, #00ff9d); color: #0a0424; font-weight: 900; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 13px; box-shadow: 0 0 12px #00f7ff;">
        ${idx + 1}
      </div>
      <div style="color: #fff; font-size: 14px; line-height: 1.6; padding-top: 2px;">
        ${escapeHtml(step)}
      </div>
    </div>
  `).join('');

  return `
    <div class="gift-scale-in" style="max-width: 480px; margin: 0 auto; background: rgba(10, 5, 30, 0.95); border: 2px dashed #00f7ff; border-radius: 20px; padding: 32px 28px; box-shadow: 0 0 45px rgba(0, 247, 255, 0.25);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 22px;">
        <h2 style="font-size: 21px; font-weight: 900; color: #00f7ff; margin: 0; letter-spacing: 0.5px;">🗺️ Cosmic Treasure Map</h2>
        <span style="font-size: 28px; filter: drop-shadow(0 0 8px cyan);">🧭</span>
      </div>
      <div style="margin-bottom: 22px;">${stepsHTML}</div>
      <div style="text-align: right; font-size: 13px; color: #ffe600; font-style: italic; border-top: 1px dashed rgba(255,255,255,0.15); padding-top: 14px;">
        — Star trail charted by <strong>${escapeHtml(gift.senderName)}</strong>
      </div>
    </div>
  `;
}

function renderPhotoAlbumContent(gift) {
  const memories = gift.message.split('\n').filter(m => m.trim());
  const emojis = ['🌟', '📸', '🚀', '🌺', '🎨', '🏖️', '🎆', '💫'];
  const polaroidsHTML = memories.map((mem, i) => `
    <div style="background: white; padding: 10px 10px 22px; border-radius: 4px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); transform: rotate(${(i % 2 === 0 ? -4 : 4)}deg); transition: transform 0.3s ease; cursor: pointer;" onmouseenter="this.style.transform='scale(1.08) rotate(0deg)'" onmouseleave="this.style.transform='rotate(${i % 2 === 0 ? -4 : 4}deg)'">
      <div style="width: 100%; height: 95px; background: linear-gradient(135deg, #2d0e3d, #bf00ff); border-radius: 2px; display: flex; align-items: center; justify-content: center; font-size: 36px;">
        ${emojis[i % emojis.length]}
      </div>
      <div style="font-family: 'Pacifico', cursive; color: #222; font-size: 12px; margin-top: 8px; text-align: center; line-height: 1.3;">
        ${escapeHtml(mem)}
      </div>
    </div>
  `).join('');

  return `
    <div class="gift-scale-in" style="max-width: 480px; margin: 0 auto; background: rgba(10, 5, 30, 0.95); border-radius: 20px; padding: 28px; border: 1px solid rgba(255,255,255,0.12); box-shadow: 0 0 40px rgba(255,0,123,0.2);">
      <h2 style="font-size: 21px; font-weight: 900; color: #ff007b; margin-bottom: 18px; text-align: center;">📸 Cosmic Memory Album</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(135px, 1fr)); gap: 12px;">
        ${polaroidsHTML}
      </div>
      <div style="text-align: center; margin-top: 18px; font-size: 12px; color: rgba(255,255,255,0.65);">
        Curated by <strong>${escapeHtml(gift.senderName)}</strong> for <strong>${escapeHtml(gift.recipientName)}</strong>
      </div>
    </div>
  `;
}

function renderTimeCapsuleContent(gift) {
  const dateStr = new Date(gift.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  return `
    <div class="gift-scale-in" style="max-width: 480px; margin: 0 auto; background: radial-gradient(circle, #2d0e3d 0%, #0a0424 100%); border: 2px solid #bf00ff; border-radius: 22px; padding: 36px 28px; text-align: center; box-shadow: 0 0 50px rgba(191,0,255,0.35);">
      <div style="font-size: 48px; margin-bottom: 10px; animation: floating 3s infinite ease-in-out;">⏳</div>
      <h2 style="font-size: 23px; font-weight: 900; color: #00f7ff; margin-bottom: 4px;">Time Capsule Unsealed!</h2>
      <p style="font-size: 12px; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 20px;">Cosmic Epoch • ${dateStr}</p>
      <div style="background: rgba(0,0,0,0.45); border-radius: 14px; padding: 22px; font-size: 15px; line-height: 1.8; color: #fff; margin-bottom: 22px; border: 1px solid rgba(255,255,255,0.1);">
        ${escapeHtml(gift.message).replace(/\n/g, '<br>')}
      </div>
      <div style="color: #ff007b; font-weight: 700; font-size: 14px;">— Sealed with stardust by <strong>${escapeHtml(gift.senderName)}</strong></div>
    </div>
  `;
}

/* ──────────────────────────────────────────
   §13  CONFETTI SYSTEM
   ────────────────────────────────────────── */

function launchConfetti(duration = 3500) {
  const container = document.getElementById('confettiContainer') || document.body;
  const pieceCount = 75;

  for (let i = 0; i < pieceCount; i++) {
    const piece = document.createElement('div');
    const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    const size = 6 + Math.random() * 8;
    const startX = Math.random() * window.innerWidth;
    const fallDuration = 2 + Math.random() * 2.5;
    const delay = Math.random() * 0.8;

    piece.style.cssText = `
      position: fixed;
      top: -20px;
      left: ${startX}px;
      width: ${size}px;
      height: ${size * 0.6}px;
      background: ${color};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      pointer-events: none;
      z-index: 20000;
      opacity: ${0.7 + Math.random() * 0.3};
      transition: transform ${fallDuration}s ease-in ${delay}s, opacity ${fallDuration}s ease-in ${delay}s;
    `;
    container.appendChild(piece);

    requestAnimationFrame(() => {
      const drift = (Math.random() - 0.5) * 160;
      const rotate = Math.random() * 720;
      piece.style.transform = `translate(${drift}px, ${window.innerHeight + 40}px) rotate(${rotate}deg)`;
      piece.style.opacity = '0';
    });

    setTimeout(() => { piece.remove(); }, (fallDuration + delay + 0.5) * 1000);
  }
}

/* ──────────────────────────────────────────
   §14  UTILITIES & NOTIFICATIONS
   ────────────────────────────────────────── */

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function checkForNewGifts() {
  const count = getGiftCount();
  if (count > 0) {
    setTimeout(() => {
      if (typeof showCustomAlert === 'function') {
        showCustomAlert(`You have ${count} gifts in your galaxy! 🎁 Tap to explore!`, '✨');
      }
    }, 1800);
  }
  updateGiftBadge();
}

/* ──────────────────────────────────────────
   §15  INITIALIZATION
   ────────────────────────────────────────── */

function bootGiftSystem() {
  ensureStarterGifts();

  // Inject orbit badge if gift node exists
  const giftNode = document.getElementById('giftNode');
  if (giftNode && !document.getElementById('giftOrbitBadge')) {
    giftNode.style.position = 'relative';
    const badge = document.createElement('div');
    badge.id = 'giftOrbitBadge';
    badge.className = 'gift-badge';
    badge.textContent = '0';
    badge.style.display = 'none';
    giftNode.appendChild(badge);
  }

  updateGiftPreview();
  updateGiftBadge();
  checkForNewGifts();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootGiftSystem);
} else {
  bootGiftSystem();
}

// Global Exports
window.openGiftWorkshop         = openGiftWorkshop;
window.openGrandGiftExperience   = openGrandGiftExperience;
window.openGiftModal             = openGiftModal;
window.switchGiftTab             = switchGiftTab;
window.selectGiftType            = selectGiftType;
window.selectWrapPattern         = selectWrapPattern;
window.selectRibbonColor         = selectRibbonColor;
window.updateGiftPreview         = updateGiftPreview;
window.createGift                = createGift;
window.renderGiftVault           = renderGiftVault;
window.getGiftCount              = getGiftCount;
window.updateGiftBadge           = updateGiftBadge;
window.openGrandUnwrap           = openGrandUnwrap;
window.openGrandUnwrapByIndex    = openGrandUnwrapByIndex;
window.prevCarouselGift          = prevCarouselGift;
window.nextCarouselGift          = nextCarouselGift;
window.selectCarouselGiftById    = selectCarouselGiftById;
window.switchRevealedGift        = switchRevealedGift;
window.nextRevealedGift          = nextRevealedGift;
window.reUnwrapCurrentGift       = reUnwrapCurrentGift;
window.triggerGrandUnwrap         = triggerGrandUnwrap;
window.closeGrandUnwrap          = closeGrandUnwrap;
window.launchConfetti            = launchConfetti;
window.playGiftSendAnimation     = playGiftSendAnimation;
window.playMockTrack             = playMockTrack;
window.checkForNewGifts          = checkForNewGifts;

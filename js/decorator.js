// ============================================================
//   🎨 POLAROID STICKER & FILTER DECORATOR STUDIO
// ============================================================

(function () {
    'use strict';

    const STICKER_ICONS = ['👑', '💖', '⭐', '🚀', '🕶️', '🎀', '🛸', '🌸', '🐱', '✨', '🍕', '🔥'];

    let activeStickers = [];
    let selectedStickerIdx = null;
    let currentFilter = 'none';
    let baseImage = null;
    let canvas, ctx;
    let isDraggingSticker = false;
    let dragStartX = 0, dragStartY = 0;

    function injectDecoratorModal() {
        const modalHTML = `
        <div id="polaroidDecoratorModal" class="planet-modal" style="z-index: 5800;">
            <div class="glass-card decorator-card" style="max-width: 540px; width: 95vw; padding: 22px; text-align: center;">
                <button class="modal-close" onclick="closeModal('polaroidDecoratorModal')">×</button>
                
                <h2 style="font-size: 22px; margin-bottom: 4px; background: linear-gradient(45deg, #ff007b, #ffe600, #00f7ff); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
                    🎨 Polaroid Decorator Studio
                </h2>
                <p style="color: rgba(255,255,255,0.6); font-size: 12px; margin-bottom: 12px;">
                    Stamp cosmic stickers, apply dreamy filters, and make your friendship memories pop!
                </p>

                <!-- Sticker Ribbon -->
                <div style="display: flex; gap: 6px; justify-content: center; overflow-x: auto; padding-bottom: 6px; margin-bottom: 10px;">
                    ${STICKER_ICONS.map((icon, i) => `
                        <button class="sticker-btn" onclick="addStickerToCanvas('${icon}')" style="background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; font-size: 20px; padding: 6px 10px; cursor: pointer; transition: all 0.2s;" title="Add ${icon}">
                            ${icon}
                        </button>
                    `).join('')}
                </div>

                <!-- Canvas Work Area -->
                <div style="position: relative; width: 340px; height: 340px; margin: 0 auto 12px auto; border-radius: 16px; overflow: hidden; border: 2px solid rgba(255,255,255,0.2); box-shadow: 0 10px 30px rgba(0,0,0,0.6);">
                    <canvas id="decoratorCanvas" width="340" height="340" style="display:block; width:100%; height:100%; cursor: pointer;"></canvas>
                </div>

                <!-- Filter Controls -->
                <div style="display: flex; gap: 6px; justify-content: center; margin-bottom: 14px; flex-wrap: wrap;">
                    <span style="font-size: 11px; color: rgba(255,255,255,0.5); align-self: center;">Filters:</span>
                    <button class="planet-pill active" onclick="setDecoratorFilter('none', this)">Normal</button>
                    <button class="planet-pill" onclick="setDecoratorFilter('sepia', this)">📼 90s Vintage</button>
                    <button class="planet-pill" onclick="setDecoratorFilter('cyber', this)">🌌 Cyber Neon</button>
                    <button class="planet-pill" onclick="setDecoratorFilter('warm', this)">☀️ Golden Hour</button>
                    <button class="planet-pill" onclick="setDecoratorFilter('bw', this)">🖤 Film Noir</button>
                </div>

                <!-- Actions -->
                <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                    <button class="premium-btn mini-btn secondary-btn" onclick="clearStickers()" style="font-size: 12px; padding: 8px 14px;">
                        🗑️ Clear Stickers
                    </button>
                    <button class="premium-btn mini-btn" onclick="saveDecoratedPolaroid()" style="font-size: 12px; padding: 8px 18px; background: linear-gradient(135deg, #00f7ff, #00ff9d);">
                        💾 Save to Gallery
                    </button>
                    <button class="premium-btn mini-btn" onclick="downloadDecoratedPolaroid()" style="font-size: 12px; padding: 8px 18px; background: linear-gradient(135deg, #ff007b, #ffe600);">
                        📥 Download PNG
                    </button>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    function initCanvasInteractions() {
        canvas = document.getElementById('decoratorCanvas');
        if (!canvas) return;
        ctx = canvas.getContext('2d');

        canvas.addEventListener('mousedown', (e) => {
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Check if clicked a sticker (reverse order for top-first)
            selectedStickerIdx = null;
            for (let i = activeStickers.length - 1; i >= 0; i--) {
                const s = activeStickers[i];
                if (Math.hypot(s.x - x, s.y - y) < s.size * 0.7) {
                    selectedStickerIdx = i;
                    isDraggingSticker = true;
                    dragStartX = x - s.x;
                    dragStartY = y - s.y;
                    break;
                }
            }
            renderCanvas();
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDraggingSticker || selectedStickerIdx === null || !canvas) return;
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            activeStickers[selectedStickerIdx].x = x - dragStartX;
            activeStickers[selectedStickerIdx].y = y - dragStartY;
            renderCanvas();
        });

        window.addEventListener('mouseup', () => {
            isDraggingSticker = false;
        });
    }

    function renderCanvas() {
        if (!ctx || !canvas) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Filter settings
        ctx.save();
        if (currentFilter === 'sepia') {
            ctx.filter = 'sepia(0.7) contrast(1.1) brightness(0.95)';
        } else if (currentFilter === 'cyber') {
            ctx.filter = 'contrast(1.3) saturate(1.6) hue-rotate(20deg)';
        } else if (currentFilter === 'warm') {
            ctx.filter = 'sepia(0.3) saturate(1.4) brightness(1.05)';
        } else if (currentFilter === 'bw') {
            ctx.filter = 'grayscale(1) contrast(1.2)';
        } else {
            ctx.filter = 'none';
        }

        // Draw Base Photo
        if (baseImage) {
            ctx.drawImage(baseImage, 0, 0, canvas.width, canvas.height);
        } else {
            ctx.fillStyle = '#0a0424';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.restore();

        // Draw Stickers
        activeStickers.forEach((s, idx) => {
            ctx.save();
            ctx.translate(s.x, s.y);
            ctx.font = `${s.size}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            if (selectedStickerIdx === idx) {
                // Highlight ring
                ctx.beginPath();
                ctx.arc(0, 0, s.size * 0.7, 0, Math.PI * 2);
                ctx.strokeStyle = '#00f7ff';
                ctx.lineWidth = 2;
                ctx.setLineDash([4, 4]);
                ctx.stroke();
            }

            ctx.fillText(s.icon, 0, 0);
            ctx.restore();
        });
    }

    // ==========================================
    //   PUBLIC API
    // ==========================================

    window.openPolaroidDecorator = function () {
        if (typeof playClickSfx === 'function') playClickSfx();
        injectDecoratorModalIfNeeded();

        const currentPhoto = (window.photos && window.photos[window.activePhotoIndex]) || {
            src: 'assets/photos/photo1.png',
            caption: 'Friendship Memory'
        };

        const modal = document.getElementById('polaroidDecoratorModal');
        if (modal) {
            modal.style.display = 'flex';
            activeStickers = [];
            selectedStickerIdx = null;
            currentFilter = 'none';

            setTimeout(() => {
                if (!canvas) initCanvasInteractions();
                baseImage = new Image();
                baseImage.crossOrigin = 'anonymous';
                baseImage.onload = () => renderCanvas();
                baseImage.src = currentPhoto.src;
            }, 80);
        }
    };

    function injectDecoratorModalIfNeeded() {
        if (!document.getElementById('polaroidDecoratorModal')) {
            injectDecoratorModal();
        }
    }

    window.addStickerToCanvas = function (icon) {
        if (window.playSynthChime) window.playSynthChime(980, 0.5);
        activeStickers.push({
            icon,
            x: 170 + (Math.random() * 40 - 20),
            y: 170 + (Math.random() * 40 - 20),
            size: 42
        });
        selectedStickerIdx = activeStickers.length - 1;
        renderCanvas();
    };

    window.clearStickers = function () {
        activeStickers = [];
        selectedStickerIdx = null;
        renderCanvas();
        if (typeof playClickSfx === 'function') playClickSfx();
    };

    window.setDecoratorFilter = function (filter, btn) {
        currentFilter = filter;
        document.querySelectorAll('#polaroidDecoratorModal .planet-pill').forEach(p => p.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderCanvas();
        if (window.playSynthChime) window.playSynthChime(780, 0.4);
    };

    // Save back to Polaroid Gallery
    window.saveDecoratedPolaroid = function () {
        if (!canvas) return;
        selectedStickerIdx = null;
        renderCanvas();

        const dataUrl = canvas.toDataURL('image/png');
        if (window.photos && window.photos[window.activePhotoIndex]) {
            window.photos[window.activePhotoIndex].src = dataUrl;
            if (typeof saveGalleryPhotos === 'function') saveGalleryPhotos();
            if (typeof renderPolaroids === 'function') renderPolaroids();
        }

        closeModal('polaroidDecoratorModal');

        if (typeof showCustomAlert === 'function') {
            showCustomAlert("✨ Memory Polaroid updated with stickers! 📸", "🎨");
        }

        if (window.boostVibe) window.boostVibe(20);
    };

    // Download formatted polaroid as PNG
    window.downloadDecoratedPolaroid = function () {
        if (!canvas) return;
        selectedStickerIdx = null;
        renderCanvas();

        // Build authentic Polaroid card with white border and handwritten caption
        const pCard = document.createElement('canvas');
        pCard.width = 420;
        pCard.height = 510;
        const pCtx = pCard.getContext('2d');

        // White paper background
        pCtx.fillStyle = '#ffffff';
        pCtx.fillRect(0, 0, 420, 510);

        // Photo
        pCtx.drawImage(canvas, 30, 30, 360, 360);

        // Caption text
        const caption = (window.photos && window.photos[window.activePhotoIndex] && window.photos[window.activePhotoIndex].caption) || "Cosmic Best Friends Forever ❤️";
        pCtx.fillStyle = '#222222';
        pCtx.textAlign = 'center';
        pCtx.font = '22px Pacifico, cursive, sans-serif';
        pCtx.fillText(caption, 210, 445);

        pCtx.font = '12px Outfit, sans-serif';
        pCtx.fillStyle = '#888888';
        pCtx.fillText('🌍 Friendship Planet Memory', 210, 480);

        const a = document.createElement('a');
        a.download = `friendship-polaroid-${Date.now()}.png`;
        a.href = pCard.toDataURL('image/png');
        a.click();

        if (typeof showCustomAlert === 'function') {
            showCustomAlert("📥 Downloaded Friendship Polaroid! 📷", "✨");
        }
    };

    window.downloadCurrentPolaroid = function () {
        window.openPolaroidDecorator();
        setTimeout(() => {
            window.downloadDecoratedPolaroid();
        }, 300);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectDecoratorModalIfNeeded);
    } else {
        injectDecoratorModalIfNeeded();
    }

})();

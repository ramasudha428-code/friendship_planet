// ============================================================
//   ⌨️ COSMIC KEYBOARD SHORTCUTS & EASTER EGGS
// ============================================================

(function () {
    'use strict';

    function injectShortcutsModal() {
        const modalHTML = `
        <div id="shortcutsModal" class="planet-modal" style="z-index: 5900;">
            <div class="glass-card" style="max-width: 480px; width: 95vw; padding: 25px; text-align: left;">
                <button class="modal-close" onclick="closeModal('shortcutsModal')">×</button>
                
                <h2 style="font-size: 22px; margin-bottom: 6px; background: linear-gradient(45deg, #00f7ff, #ffe600); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
                    ⌨️ Cosmic Shortcuts & Secrets
                </h2>
                <p style="color: rgba(255,255,255,0.6); font-size: 13px; margin-bottom: 16px;">
                    Control Friendship Planet with your keyboard at light speed!
                </p>

                <div class="shortcuts-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px;">
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">🪐 Shockwave</span>
                        <kbd style="background: rgba(0,247,255,0.2); border: 1px solid #00f7ff; color: #00f7ff; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">Space</kbd>
                    </div>
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">🦋 Butterfly Swarm</span>
                        <kbd style="background: rgba(0,255,157,0.2); border: 1px solid #00ff9d; color: #00ff9d; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">B</kbd>
                    </div>
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">🌠 Meteor Shower</span>
                        <kbd style="background: rgba(255,230,0,0.2); border: 1px solid #ffe600; color: #ffe600; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">S</kbd>
                    </div>
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">✨ Constellations</span>
                        <kbd style="background: rgba(0,247,255,0.2); border: 1px solid #00f7ff; color: #00f7ff; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">C</kbd>
                    </div>
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">🔮 Cosmic Oracle</span>
                        <kbd style="background: rgba(191,0,255,0.2); border: 1px solid #bf00ff; color: #bf00ff; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">O</kbd>
                    </div>
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">🪐 Terraform Lab</span>
                        <kbd style="background: rgba(255,0,123,0.2); border: 1px solid #ff007b; color: #ff007b; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">P</kbd>
                    </div>
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">🎮 Mini Game</span>
                        <kbd style="background: rgba(255,230,0,0.2); border: 1px solid #ffe600; color: #ffe600; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">G</kbd>
                    </div>
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">📅 Timeline</span>
                        <kbd style="background: rgba(0,128,255,0.2); border: 1px solid #0080ff; color: #0080ff; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">T</kbd>
                    </div>
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">🎶 Music Toggle</span>
                        <kbd style="background: rgba(255,255,255,0.2); border: 1px solid #ffffff; color: #ffffff; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">M</kbd>
                    </div>
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">🎆 Supernova Show</span>
                        <kbd style="background: rgba(255,0,123,0.2); border: 1px solid #ff007b; color: #ff007b; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">F</kbd>
                    </div>
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">🌌 Galaxy Map</span>
                        <kbd style="background: rgba(0,247,255,0.2); border: 1px solid #00f7ff; color: #00f7ff; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">Y</kbd>
                    </div>
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">📀 Golden Record</span>
                        <kbd style="background: rgba(255,215,0,0.2); border: 1px solid #ffd700; color: #ffd700; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">R</kbd>
                    </div>
                    <div class="shortcut-item" style="background: rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 13px;">🎹 Celestial Piano</span>
                        <kbd style="background: rgba(0,247,255,0.2); border: 1px solid #00f7ff; color: #00f7ff; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">1 - 8</kbd>
                    </div>
                </div>

                <button class="premium-btn mini-btn" onclick="closeModal('shortcutsModal')" style="width: 100%;">
                    🚀 Got it! Let's Explore!
                </button>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    window.openShortcutsModal = function () {
        if (typeof playClickSfx === 'function') playClickSfx();
        const m = document.getElementById('shortcutsModal');
        if (m) m.style.display = 'flex';
    };

    // Global Key Listener
    document.addEventListener('keydown', (e) => {
        const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
        if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;

        const k = e.key.toLowerCase();

        if (e.code === 'Space') {
            e.preventDefault();
            if (window.triggerPlanetGlow) window.triggerPlanetGlow();
        } else if (k === 'b') {
            if (window.summonButterflySwarm) window.summonButterflySwarm();
        } else if (k === 's') {
            if (window.triggerMeteorShower) window.triggerMeteorShower();
        } else if (k === 'c') {
            if (window.openConstellationStudio) window.openConstellationStudio();
        } else if (k === 'o') {
            if (window.openOracleModal) window.openOracleModal();
        } else if (k === 'p') {
            if (window.openTerraformModal) window.openTerraformModal();
        } else if (k === 'g') {
            if (typeof openGameModal === 'function') openGameModal();
        } else if (k === 't') {
            if (typeof openTimeline === 'function') openTimeline();
        } else if (k === 'm') {
            if (typeof toggleMusic === 'function') toggleMusic();
        } else if (k === 'f') {
            if (window.triggerGrandSupernovaShow) window.triggerGrandSupernovaShow();
        } else if (k === 'y') {
            if (window.openGalaxyMapModal) window.openGalaxyMapModal();
        } else if (k === 'r') {
            if (window.openGoldenRecordModal) window.openGoldenRecordModal();
        } else if (k === 'l') {
            if (window.openHallOfFameModal) window.openHallOfFameModal();
        } else if (k === 'h' || e.key === '?') {
            window.openShortcutsModal();
        }
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectShortcutsModal);
    } else {
        injectShortcutsModal();
    }

})();

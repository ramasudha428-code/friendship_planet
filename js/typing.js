// ==========================================
//      FRIENDSHIP MESSAGE TYPING EFFECT
// ==========================================

const typingMessages = [
    "🌍 Welcome to our magical cosmic home...",
    "✨ Where sweet memories reside.",
    "💙 Friends make life infinitely beautiful.",
    "🌙 You are my brightest shining star.",
    "🎁 Collect stars to unlock your gift!"
];

let typingMsgIndex = 0;
let typingCharIndex = 0;
let typingElement = null;

// Initialize hook called after loading screen transition completes
window.startTyping = function () {
    typingElement = document.getElementById("typing");
    if (typingElement) {
        typingCharIndex = 0;
        typingMsgIndex = 0;
        typingElement.innerHTML = "";
        typeEffect();
    }
};

function typeEffect() {
    if (!typingElement) return;
    
    const currentMessage = typingMessages[typingMsgIndex];
    
    if (typingCharIndex < currentMessage.length) {
        typingElement.innerHTML += currentMessage.charAt(typingCharIndex);
        typingCharIndex++;
        setTimeout(typeEffect, 80);
    } else {
        // Pause before erasing
        setTimeout(eraseEffect, 2000);
    }
}

function eraseEffect() {
    if (!typingElement) return;
    
    const currentMessage = typingMessages[typingMsgIndex];
    
    if (typingCharIndex > 0) {
        typingElement.innerHTML = currentMessage.substring(0, typingCharIndex - 1);
        typingCharIndex--;
        setTimeout(eraseEffect, 40);
    } else {
        // Switch to next quote
        typingMsgIndex = (typingMsgIndex + 1) % typingMessages.length;
        setTimeout(typeEffect, 400);
    }
}
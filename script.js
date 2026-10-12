const noMessages = [
    "Are you sure? 💔",
    "Think again! 🥺",
    "Pretty please? 🙏",
    "I'll be sad 😢",
    "Don't break my heart 💔",
    "Just one chance! 💕",
    "I'll cry real tears 😭",
    "You're breaking me! 💔",
    "Last chance! ⏰",
    "Okay, I'm begging now! 🙏💕",
    "Why are you doing this? 😭",
    "I can't take this anymore! 💔",
    "Just say YES already! 🥺",
    "You're killing me softly! 💔",
    "Please don't do this! 🙏"
];

let noClickCount = 0;
let yesScale = 1;
let isGameOver = false;

// Show the cute image that reacts to the player's choice
function showValentineImage(src) {
    const image = document.getElementById('valentine-image');
    if (!image) return;

    image.src = src;
    image.hidden = false;

    // Restart the pop animation so it reacts every time
    image.style.animation = 'none';
    void image.offsetWidth;
    image.style.animation = '';
}

// Move no button away from cursor
function moveNoButtonAway() {
    const noBtn = document.querySelector('.no-btn');
    
    // Store original position for return when needed
    if (!noBtn.dataset.originalPosition) {
        noBtn.dataset.originalPosition = JSON.stringify({
            position: noBtn.style.position,
            left: noBtn.style.left,
            top: noBtn.style.top,
            transform: noBtn.style.transform,
            zIndex: noBtn.style.zIndex
        });
    }
    
    // Move no button to random position on entire screen
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    
    // Calculate random position (keep button fully visible)
    const randomX = Math.random() * (viewportWidth - btnWidth - 40) + 20;
    const randomY = Math.random() * (viewportHeight - btnHeight - 40) + 20;
    
    // Apply random position
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.zIndex = '10';
    
    // Add some rotation for fun
    const randomRotation = (Math.random() - 0.5) * 20;
    noBtn.style.transform = `rotate(${randomRotation}deg) scale(${1 + Math.random() * 0.3})`;
    
    // Add shake animation
    noBtn.style.animation = 'shake 0.3s';
    setTimeout(() => {
        noBtn.style.animation = '';
    }, 300);
}

// Handle No button click - randomly reposition it anywhere on screen
function handleNo() {
    if (isGameOver) return;
    
    const noBtn = document.querySelector('.no-btn');
    const yesBtn = document.querySelector('.yes-btn');
    const message = document.getElementById('message');
    
    // Change no button text
    noBtn.textContent = noMessages[noClickCount % noMessages.length];
    noClickCount++;
    
    // Move the no button away
    moveNoButtonAway();
    
    // Show the begging image
    showValentineImage('images/cutie beg.jpg');
    
    // Make yes button bigger
    yesScale += 0.3;
    yesBtn.style.transform = `scale(${yesScale})`;
    yesBtn.style.fontSize = (1.5 + yesScale * 0.5) + 'rem';
    yesBtn.style.padding = (20 + yesScale * 10) + 'px ' + (40 + yesScale * 20) + 'px';
    
    // Make yes button always on top of no button as it grows
    yesBtn.style.zIndex = Math.floor(50 + yesScale);
    
    // Check if yes button is big enough to cover screen
    if (yesScale >= 15) {
        message.textContent = "Just say YES already! It's taking over! 😱";
        // Make yes button cover whole screen
        yesBtn.style.position = 'fixed';
        yesBtn.style.left = '50%';
        yesBtn.style.top = '50%';
        yesBtn.style.width = '150vw';
        yesBtn.style.height = '150vh';
        yesBtn.style.transform = 'translate(-50%, -50%)';
        yesBtn.style.fontSize = '8rem';
        yesBtn.style.zIndex = '1000';
        yesBtn.style.borderRadius = '0';
        yesBtn.textContent = "SAY YES! 💕";
    }
    
    // Show message
    const messages = [
        "The 'Yes' button is getting bigger... 😉",
        "Say yes before it takes over the screen! 😊",
        "Look how big that yes button is getting! 💕",
        "Just say yes already! 🥺",
        "The yes button wants your attention! 💝",
        "It's calling your name! 🗣️",
        "Click it! You know you want to! 😘"
    ];
    message.textContent = messages[Math.floor(Math.random() * messages.length)];
    message.className = 'message show';
    
    // Gradually hide no button as yes button grows and covers it
    if (yesScale >= 3) {
        noBtn.style.opacity = Math.max(0.1, 1 - (yesScale - 3) * 0.1);
    }
}

// Handle Yes button click
function handleYes() {
    if (isGameOver) return;
    isGameOver = true;
    
    // Create success overlay
    const overlay = document.createElement('div');
    overlay.className = 'success-overlay';
    overlay.style.display = 'flex';
    
    const content = document.createElement('div');
    content.className = 'success-content';
    content.innerHTML = `
        <img class="valentine-image" src="images/cute yey.jpg" alt="Cute celebration">
        <h2>YESSSS! 🎉</h2>
        <div class="success-emoji">💕💖💕</div>
        <p style="font-size: 1.8rem; color: #e74c3c; margin: 20px 0;">
            I knew you'd say yes! 💝
        </p>
        <p style="font-size: 1.3rem; color: #666; margin: 10px 0;">
            You just made me the happiest person alive! 🥰
        </p>
        <p style="font-size: 1.1rem; color: #888; margin: 15px 0;">
            (Even though that no button was everywhere!)
        </p>

    `;
    
    overlay.appendChild(content);
    document.body.appendChild(overlay);
    
    // Create celebration explosion
    createCelebration();
}

// Create celebration effect
function createCelebration() {
    const shapes = ['❤️', '💕', '💖', '💗', '💝', '⭐', '✨', '🎉', '🥳', '💐'];
    
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const celebration = document.createElement('div');
            celebration.textContent = shapes[Math.floor(Math.random() * shapes.length)];
            celebration.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                font-size: ${Math.random() * 40 + 20}px;
                z-index: 1001;
                animation: celebrationFly 3s ease-out forwards;
                pointer-events: none;
            `;
            document.body.appendChild(celebration);
            
            setTimeout(() => celebration.remove(), 3000);
        }, i * 30);
    }
}



// Add CSS animations dynamically
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0) rotate(0deg); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px) rotate(-2deg); }
        20%, 40%, 60%, 80% { transform: translateX(5px) rotate(2deg); }
    }
    
    @keyframes celebrationFly {
        0% {
            transform: translateY(0) rotate(0deg) scale(0);
            opacity: 1;
        }
        50% {
            transform: translateY(-200px) rotate(180deg) scale(1.5);
            opacity: 1;
        }
        100% {
            transform: translateY(-500px) rotate(360deg) scale(0.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(additionalStyles);

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Make no button run away when cursor hovers over it
    const noBtn = document.querySelector('.no-btn');
    noBtn.addEventListener('mouseenter', () => {
        moveNoButtonAway();
    });
});
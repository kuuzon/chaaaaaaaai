// Get elements
const chaButton = document.getElementById('chaButton');
const popupOverlay = document.getElementById('popupOverlay');
const closePopup = document.getElementById('closePopup');

// Sparkle emojis
const sparkleEmojis = ['✨', '⭐', '💫', '🌟', '✨', '⭐'];

// Create sparkle function
function createSparkle(event) {
    const button = event.currentTarget;
    
    // Create multiple sparkles
    for (let i = 0; i < 6; i++) {
        const sparkle = document.createElement('span');
        sparkle.className = 'sparkle';
        sparkle.textContent = sparkleEmojis[i];
        
        // Random angle for sparkle direction
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
        const distance = 60 + Math.random() * 40;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        // Set CSS variables for animation
        sparkle.style.setProperty('--sparkle-x', `${x}px`);
        sparkle.style.setProperty('--sparkle-y', `${y}px`);
        
        // Position sparkle at button center
        sparkle.style.left = '50%';
        sparkle.style.top = '50%';
        sparkle.style.transform = 'translate(-50%, -50%)';
        
        button.appendChild(sparkle);
        
        // Trigger animation
        setTimeout(() => {
            sparkle.classList.add('animate');
        }, i * 50);
        
        // Remove sparkle after animation
        setTimeout(() => {
            sparkle.remove();
        }, 1500);
    }
}

// Sparkle interval for continuous sparkles on hover
let sparkleInterval;

chaButton.addEventListener('mouseenter', (e) => {
    createSparkle(e);
    // Create sparkles continuously while hovering
    sparkleInterval = setInterval(() => {
        createSparkle(e);
    }, 800);
});

chaButton.addEventListener('mouseleave', () => {
    clearInterval(sparkleInterval);
});

// Show popup when button is clicked
chaButton.addEventListener('click', () => {
    popupOverlay.classList.add('show');
});

// Close popup when close button is clicked
closePopup.addEventListener('click', () => {
    popupOverlay.classList.remove('show');
});

// Close popup when clicking outside the popup content
popupOverlay.addEventListener('click', (e) => {
    if (e.target === popupOverlay) {
        popupOverlay.classList.remove('show');
    }
});

// Close popup with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popupOverlay.classList.contains('show')) {
        popupOverlay.classList.remove('show');
    }
});


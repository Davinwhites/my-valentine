// Get DOM elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const proposalPage = document.getElementById('proposalPage');
const celebrationPage = document.getElementById('celebrationPage');
const buttonsContainer = document.querySelector('.buttons-container');

// Track if the No button is currently being avoided
let isMoving = false;

// Function to get random position within the window
function getRandomPosition() {
    // Calculate available window dimensions
    // Use visible window size to ensure it never goes off-screen
    const winWidth = window.innerWidth;
    const winHeight = window.innerHeight;
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // strict padding to keep away from edges
    const padding = 20;

    // Calculate safe boundaries
    const minX = padding;
    const maxX = winWidth - btnWidth - padding;
    const minY = padding;
    const maxY = winHeight - btnHeight - padding;

    // Ensure we have positive ranges (fallbacks for very small screens)
    const safeMaxX = Math.max(minX, maxX);
    const safeMaxY = Math.max(minY, maxY);

    // Generate random positions within safe bounds
    const randomX = Math.random() * (safeMaxX - minX) + minX;
    const randomY = Math.random() * (safeMaxY - minY) + minY;

    return { x: randomX, y: randomY };
}

// Function to move the No button
function moveNoButton() {
    if (isMoving) return;

    isMoving = true;

    // Switch to fixed position to allow movement across the whole screen
    noBtn.style.position = 'fixed';
    noBtn.style.zIndex = '100'; // Ensure it stays on top

    const newPos = getRandomPosition();

    // Apply new position using left/top instead of transform translate
    // This allows absolute positioning relative to window
    noBtn.style.left = `${newPos.x}px`;
    noBtn.style.top = `${newPos.y}px`;

    // Add a slight rotation for fun effect
    const rotation = Math.random() * 20 - 10; // Random rotation between -10 and 10 degrees
    noBtn.style.transform = `rotate(${rotation}deg)`;

    // Reset moving state after animation
    setTimeout(() => {
        isMoving = false;
    }, 200);
}

// Event listeners for No button
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

noBtn.addEventListener('mouseenter', () => {
    moveNoButton();
});

// For mobile touch devices
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Yes button click handler
yesBtn.addEventListener('click', () => {
    // Hide proposal page with fade out
    proposalPage.style.transition = 'opacity 0.5s ease';
    proposalPage.style.opacity = '0';

    setTimeout(() => {
        proposalPage.style.display = 'none';
        celebrationPage.classList.add('active');

        // Fade in celebration page
        celebrationPage.style.opacity = '0';
        setTimeout(() => {
            celebrationPage.style.transition = 'opacity 0.5s ease';
            celebrationPage.style.opacity = '1';
        }, 50);
    }, 500);
});

// Increase Yes button size as No button moves (fun effect)
let noButtonMoveCount = 0;
const originalYesBtnTransform = yesBtn.style.transform;

noBtn.addEventListener('click', () => {
    noButtonMoveCount++;
    const scaleIncrease = 1 + (noButtonMoveCount * 0.1); // Increase by 10% each time
    yesBtn.style.transform = `scale(${Math.min(scaleIncrease, 2)})`; // Max 2x size

    // Change the question text after several attempts
    const question = document.querySelector('.question');
    if (noButtonMoveCount === 3) {
        question.textContent = "Are you sure? 🥺💕";
    } else if (noButtonMoveCount === 5) {
        question.textContent = "Pretty please? 🥰💖";
    } else if (noButtonMoveCount === 8) {
        question.textContent = "I really like you! 😍💗";
    } else if (noButtonMoveCount > 10) {
        question.textContent = "Just click YES already! 😂❤️";
    }
});

// Prevent context menu on No button (right-click protection)
noBtn.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Add some fun interactions
document.addEventListener('DOMContentLoaded', () => {
    // Animate the content on load
    const content = document.querySelector('.content');
    content.style.opacity = '0';
    content.style.transform = 'scale(0.8)';

    setTimeout(() => {
        content.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        content.style.opacity = '1';
        content.style.transform = 'scale(1)';
    }, 100);
});

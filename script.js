const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const successDiv = document.getElementById('success');
const container = document.querySelector('.container');

// Sound (optional, not requested but nice)

// Move No Button Logic
const moveNoBtn = () => {
    // Make sure it's absolute/fixed so it can move anywhere
    noBtn.style.position = 'fixed';

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // Calculate random position
    // Ensure it doesn't go off screen
    const newX = Math.random() * (viewportWidth - btnWidth - 50); // 50px buffer
    const newY = Math.random() * (viewportHeight - btnHeight - 50);

    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
};

// Events for Moving
noBtn.addEventListener('mouseover', moveNoBtn);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent click on mobile
    moveNoBtn();
});
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoBtn();
    // Just in case they manage to click it
});

// Yes Button Logic
yesBtn.addEventListener('click', () => {
    // Add celebration style
    document.body.classList.add('celebrate');

    // Show success message
    successDiv.classList.remove('hidden');
    successDiv.classList.add('visible');

    // Launch Fireworks
    launchConfetti();
});

// Confetti Function
function launchConfetti() {
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 999 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // distinct bursts from different random locations
        // spread across the top half of the screen
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.2, 0.8), y: Math.random() - 0.2 }
        }));
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 }
        }));
    }, 250);
}

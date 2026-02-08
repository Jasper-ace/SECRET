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

// -- NEW SWEET FEATURES --

// 1. Mouse/Touch Heart Trail
document.addEventListener('mousemove', function (e) {
    createHeart(e.clientX, e.clientY);
});

function createHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'heart-trail';
    heart.innerHTML = '❤️';
    heart.style.left = (x - 10) + 'px';
    heart.style.top = (y - 10) + 'px';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// 2. Dynamic "No" Button Text & "Yes" Button Growth
const noTexts = [
    "Are you sure?",
    "Think again!",
    "Really?",
    "Last chance!",
    "Don't do not!",
    "Pls baby 🥺",
    "You're breaking my heart 💔",
    "I'll be sad...",
    "Say YES already! ❤️"
];

let yesScale = 1;

noBtn.addEventListener('mouseover', () => {
    // Change text randomly
    const randomText = noTexts[Math.floor(Math.random() * noTexts.length)];
    noBtn.innerText = randomText;

    // Make Yes button grow
    yesScale += 0.1;
    yesBtn.style.transform = `scale(${yesScale})`;
});


// 3. Tab Title "Come back" feature
const originalTitle = document.title;
window.addEventListener('blur', () => {
    document.title = "Come back baby! 🥺💔";
});
window.addEventListener('focus', () => {
    document.title = originalTitle;
});

// 4. Typewriter Effect
const typewriterElement = document.getElementById('typewriter');
const text = "Will you be my Valentine? 🌹";
let index = 0;

function typeWriter() {
    if (index < text.length) {
        typewriterElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    }
}

// Start typing after a short delay
setTimeout(typeWriter, 1000);

// 5. Floating Background Elements
const floatingEmojis = ["❤️", "🐻", "🌹", "🍫", "💌", "💖", "💕"];

function createFloatingElement() {
    const el = document.createElement('div');
    el.classList.add('floating-element');
    el.innerText = floatingEmojis[Math.floor(Math.random() * floatingEmojis.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDuration = (Math.random() * 10 + 10) + 's'; // 10-20s
    el.style.fontSize = (Math.random() * 2 + 1) + 'rem';

    document.body.appendChild(el);

    // Remove after animation
    setTimeout(() => {
        el.remove();
    }, 20000);
}

// Spawn background elements periodically
setInterval(createFloatingElement, 1500);

// 6. Countdown Timer to Valentine's Day
const countdownEl = document.getElementById('countdown');
// Set to Feb 14, 2026 00:00:00
const targetDate = new Date('February 14, 2026 00:00:00').getTime();

const timerInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        clearInterval(timerInterval);
        countdownEl.innerHTML = "It's Valentine's Day! ❤️";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}, 1000);


// 7. Gift Reveal Button
const giftBtn = document.getElementById('giftBtn');
const giftContainer = document.getElementById('giftContainer');

if (giftBtn && giftContainer) {
    giftBtn.addEventListener('click', () => {
        giftBtn.classList.add('hidden');
        giftContainer.classList.remove('hidden');

        // Launch more confetti for the gift
        launchConfetti();

        // Start Slideshow
        startSlideshow();
    });
}

const slideshowImages = [
    "1772535e-1699-4c0d-92bd-e3dd84d8de38.jpg",
    "268693b4-b8d6-4c0c-bde7-e179eac4bec5.jpg",
    "4d99ceea-48a9-4ef2-b452-5d4508ab02af.jpg",
    "56fa90e5-27f6-413e-af42-5dc5386a6980.jpg",
    "5f53dacd-e78d-4777-9e90-cb4293fbf552.jpg",
    "5fa90d05-cf2b-4b28-9ff2-07b569abb097.jpg",
    "759db794-4e07-46a1-ba12-f737da374364.jpg",
    "77373b92-dad3-49b1-8dcd-246843b24f3e.jpg",
    "8d08c20d-28ac-4f33-9455-b13c93a18348.jpg",
    "93ca06f8-7f1b-4e16-9003-97486a650e09.jpg",
    "9bae490b-2c00-4b0a-9f8a-28882cddd094.jpg",
    "IMG20250506152207.jpg",
    "IMG20250506152212.jpg",
    "IMG20250506152217.jpg",
    "IMG20250506152243.jpg",
    "IMG20250506152402.jpg",
    "IMG20250506152437.jpg",
    "IMG20250506152456.jpg",
    "IMG20250506152518.jpg",
    "IMG20250506152521.jpg",
    "IMG20250523104836.jpg",
    "IMG20250523104847.jpg",
    "IMG20250523104904.jpg",
    "IMG20250523104906.jpg",
    "IMG20250523104909.jpg",
    "IMG20250523104911.jpg",
    "IMG20250523104924.jpg",
    "IMG20250523104943.jpg",
    "IMG20250523105001.jpg",
    "IMG20250523105006.jpg",
    "IMG20250523105014.jpg",
    "IMG20250523105019.jpg",
    "IMG20250526114333.jpg",
    "IMG20250526114354.jpg",
    "IMG20250526114409.jpg",
    "IMG20250526142535.jpg",
    "IMG20250804115030.jpg",
    "IMG20250804115042.jpg",
    "IMG20250804115053.jpg",
    "IMG20250804115057.jpg",
    "IMG20250804115100.jpg",
    "IMG20250804115105.jpg",
    "IMG20250804115125.jpg",
    "IMG20250804115139.jpg",
    "IMG20250804120802.jpg",
    "IMG20250804120806.jpg",
    "IMG20250804120816.jpg",
    "IMG20250804120831.jpg",
    "IMG20250804120836.jpg",
    "IMG20250804120839.jpg",
    "IMG20250804120847.jpg",
    "IMG20250804120859.jpg",
    "ab7ae998-8e83-47eb-92cf-9b04a826b700.jpg",
    "ac63e2c0-f2ca-40a5-8e27-6fefc76c34e3.jpg",
    "bb4c9b8b-051e-4f92-908c-a3e77dccf8ab.jpg",
    "e7c07c0b-f665-4a0a-ba28-197ddf56b694.jpg",
    "e9414025-addd-49f0-8bac-02169ec236b6.jpg",
    "f5283d4b-6648-4e74-857d-60ac28f5a1ef.jpg"
];

function startSlideshow() {
    const imgElement = document.getElementById('slideshowImg');
    let currentIndex = 0;
    const speed = 100; // Super Fast speed!

    // Function to set the next image
    const showNextImage = () => {
        imgElement.src = `slideshow/${slideshowImages[currentIndex]}`;
        currentIndex = (currentIndex + 1) % slideshowImages.length;
    };

    // Show first image immediately
    showNextImage();

    // Start loop
    setInterval(showNextImage, speed);
}

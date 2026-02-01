const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const mainGif = document.getElementById('main-gif');
const mainText = document.getElementById('main-text');
const subText = document.getElementById('sub-text');

let yesSize = 1;
let noClicks = 0;

const phrases = [
    "No", "Are you sure? 🥺", "Really sure??", "Think about it!", 
    "Last chance!", "Surely not?", "You might regret this!", 
    "Give it another thought!", "Are you absolutely sure?", 
    "This could be a mistake!", "Have a heart!", 
    "Don't be so cold!", "Change of mind?", "Is that your final answer?", 
    "You're breaking my heart ;("
];

// Handle No Button
noBtn.addEventListener('click', () => {
    noClicks++;
    
    // Change "No" text
    noBtn.textContent = phrases[Math.min(noClicks, phrases.length - 1)];
    
    // Make "Yes" button bigger
    yesSize += 0.4;
    yesBtn.style.transform = `scale(${yesSize})`;
    
    // Move "No" button slightly away
    const x = Math.random() * 20 - 10;
    const y = Math.random() * 20 - 10;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// Handle Yes Button
yesBtn.addEventListener('click', () => {
    mainText.innerHTML = "I knew you'd say yes! ❤️";
    subText.innerHTML = "Best. Day. Ever.";
    mainGif.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcm5mZzRyc2p6ZzRyc2p6ZzRyc2p6ZzRyc2p6ZzRyc2p6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/l41lTfuxV5R2OInE4/giphy.gif";
    
    // Hide buttons
    document.querySelector('.btn-group').style.display = 'none';

    // Play Music
    const music = document.getElementById('bg-music');
    music.play();

    // Confetti Explosion
    var duration = 5 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
      var timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      var particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
});

// Create floating background hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.opacity = Math.random();
    document.getElementById('hearts-container').appendChild(heart);
    
    setTimeout(() => heart.remove(), 5000);
}

setInterval(createHeart, 300);
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const mainContainer = document.getElementById('main-container');
const successScreen = document.getElementById('success-screen');
let noClickCount = 0;
let yesScale = 1;

noBtn.addEventListener('click', () => {
    noClickCount++;
    
    // Make Yes button bigger and jump
    yesScale += 0.5;
    yesBtn.style.transform = `scale(${yesScale})`;
    yesBtn.classList.add('jumping');

    // Move No button to random position
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // Hide No button after 5 clicks
    if (noClickCount >= 5) {
        noBtn.style.display = 'none';
    }
});

yesBtn.addEventListener('click', () => {
    mainContainer.style.display = 'none';
    successScreen.style.display = 'block';
    document.getElementById('val-video').play();
});

// Randomize photo placement
const photos = ['photo1.jpg', 'photo2', 'photo3', 'photo4.png', 'photo5.png', 'photo5.png', 'photo6.png', 'photo7.png', 'photo8.png', 'photo9.png', 'photo10.png', 'photo11.png', 'photo12.png', 'photo13.png']; // Add your links
photos.forEach(src => {
    const img = document.createElement('img');
    img.src = src;
    img.className = 'random-photo';
    img.style.left = Math.random() * 80 + 'vw';
    img.style.top = Math.random() * 80 + 'vh';
    document.getElementById('photo-gallery').appendChild(img);
});
// --- 1. Cinematic Dust Particle Engine (Unchanged) ---
const canvas = document.getElementById('cinematic-dust');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resize); resize();

class Dust {
    constructor() {
        this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 0.5; this.speedX = Math.random() * 0.2 - 0.1;
        this.speedY = Math.random() * -0.3 - 0.1; this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
        this.x += this.speedX; this.y += this.speedY;
        if (this.y < 0) { this.y = canvas.height; this.x = Math.random() * canvas.width; }
    }
    draw() {
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 200, 180, ${this.opacity})`;
        ctx.shadowBlur = 8; ctx.shadowColor = "rgba(255, 140, 120, 0.8)"; ctx.fill();
    }
}
for (let i = 0; i < 40; i++) particles.push(new Dust());
function animateDust() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); }); requestAnimationFrame(animateDust);
}
animateDust();

// --- 2. Advanced 3D Tilt & Light Tracking (Unchanged) ---
const wrapper = document.getElementById('track-zone');
const card = document.querySelector('.monolith-card');
const glare = document.getElementById('glare');
const flare = document.querySelector('.ambient-flare');

function handleMove(e) {
    let clientX = e.touches ? e.touches[0].clientX : e.clientX;
    let clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const xAxis = (window.innerWidth / 2 - clientX) / 25;
    const yAxis = (window.innerHeight / 2 - clientY) / 25;

    card.style.transform = `rotateY(${xAxis}deg) rotateX(${-yAxis}deg)`;
    glare.style.transform = `translate(${clientX * 0.1}px, ${clientY * 0.1}px)`;
    flare.style.transform = `translateZ(-100px) translate(${clientX * -0.05}px, ${clientY * -0.05}px)`;
}
function handleLeave() {
    card.style.transition = 'all 0.5s ease';
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
    glare.style.transform = `translate(0px, 0px)`;
    setTimeout(() => { card.style.transition = 'none'; }, 500);
}
wrapper.addEventListener('mousemove', handleMove); wrapper.addEventListener('mouseleave', handleLeave);
wrapper.addEventListener('touchmove', handleMove); wrapper.addEventListener('touchend', handleLeave);

// --- 3. The Story Sequence Controller (NEW) ---
const igniteBtn = document.getElementById('ignite');
const introSequence = document.getElementById('intro-sequence');
const storySequence = document.getElementById('story-sequence');
const storyLines = document.querySelectorAll('.story-line');

igniteBtn.addEventListener('click', () => {
    // 1. Trigger massive cosmic flare
    flare.style.opacity = '1';
    flare.style.background = 'radial-gradient(circle at 50% 50%, rgba(255, 140, 120, 1) 0%, transparent 80%)';
    
    // 2. Dissolve the intro text
    introSequence.style.opacity = '0';
    introSequence.style.transform = 'translateY(-20px) scale(0.95)';
    introSequence.style.filter = 'blur(10px)';

    setTimeout(() => {
        // 3. Hide intro, show story container
        introSequence.style.display = 'none';
        storySequence.classList.remove('hidden');
        
        // Return flare to ambient mode
        flare.style.opacity = '0.4';
        flare.style.background = 'radial-gradient(circle at 50% 30%, rgba(255, 140, 120, 0.6) 0%, transparent 50%)';

        // 4. Staggered Cinematic Reveal of the story lines
        storyLines.forEach((line, index) => {
            setTimeout(() => {
                line.classList.add('visible');
            }, 600 + (index * 2200)); // Delays each paragraph by 2.2 seconds
        });

    }, 800); // Wait for the intro to fully dissolve
});
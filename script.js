// ============= WELCOME SCREEN & MUSIC =============
const welcomeScreen = document.getElementById('welcomeScreen');
const enterBtn = document.getElementById('enterBtn');
const mainContent = document.getElementById('mainContent');
const bgMusic = document.getElementById('bgMusic');
const musicControl = document.getElementById('musicControl');

let isMusicPlaying = false;

enterBtn.addEventListener('click', () => {
    bgMusic.volume = 0.5;
    bgMusic.play().then(() => {
        isMusicPlaying = true;
    }).catch(err => {
        console.log('Music autoplay blocked:', err);
    });

    welcomeScreen.classList.add('hidden');

    setTimeout(() => {
        mainContent.classList.add('visible');
        musicControl.classList.add('show');
        welcomeScreen.style.display = 'none';
    }, 1000);
});

// Music toggle
musicControl.addEventListener('click', () => {
    if (isMusicPlaying) {
        bgMusic.pause();
        musicControl.classList.add('muted');
        isMusicPlaying = false;
    } else {
        bgMusic.play();
        musicControl.classList.remove('muted');
        isMusicPlaying = true;
    }
});

// ============= FLOATING PARTICLES =============
const particlesContainer = document.getElementById('particles');

function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = Math.random() * 4 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    particle.style.opacity = Math.random() * 0.6 + 0.3;

    particlesContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 18000);
}

setInterval(createParticle, 400);
for (let i = 0; i < 20; i++) {
    setTimeout(createParticle, i * 300);
}

// ============= STARS CANVAS BACKGROUND =============
const canvas = document.getElementById('starsCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const stars = [];
const numStars = 150;

class Star {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.opacity = Math.random();
        this.speed = Math.random() * 0.05 + 0.02;
        this.twinkleSpeed = Math.random() * 0.02 + 0.01;
    }

    update() {
        this.opacity += this.twinkleSpeed;
        if (this.opacity > 1 || this.opacity < 0) {
            this.twinkleSpeed = -this.twinkleSpeed;
        }
        this.y += this.speed;
        if (this.y > canvas.height) {
            this.y = 0;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#d4af37';
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

class ShootingStar {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height * 0.5;
        this.length = Math.random() * 80 + 50;
        this.speed = Math.random() * 8 + 6;
        this.opacity = 1;
        this.active = false;
        this.delay = Math.random() * 8000 + 3000;
        setTimeout(() => { this.active = true; }, this.delay);
    }

    update() {
        if (!this.active) return;
        this.x += this.speed;
        this.y += this.speed * 0.5;
        this.opacity -= 0.015;
        if (this.opacity <= 0 || this.x > canvas.width || this.y > canvas.height) {
            this.reset();
        }
    }

    draw() {
        if (!this.active) return;
        const grad = ctx.createLinearGradient(this.x, this.y, this.x - this.length, this.y - this.length * 0.5);
        grad.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.length, this.y - this.length * 0.5);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.stroke();
    }
}

for (let i = 0; i < numStars; i++) {
    stars.push(new Star());
}

const shootingStars = [new ShootingStar(), new ShootingStar(), new ShootingStar()];

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    shootingStars.forEach(star => {
        star.update();
        star.draw();
    });
    requestAnimationFrame(animate);
}
animate();

// ============= COUNTDOWN TIMER =============
const eventDates = [
    { label: 'Shukrana', date: new Date('May 13, 2026 21:00:00') },
    { label: 'Nikah', date: new Date('May 14, 2026 11:30:00') },
    { label: 'Valima', date: new Date('May 16, 2026 14:00:00') }
];

function getNextEvent() {
    const now = Date.now();
    return eventDates
        .map(event => ({ ...event, time: event.date.getTime() }))
        .filter(event => event.time > now)
        .sort((a, b) => a.time - b.time)[0];
}

function updateCountdown() {
    const now = Date.now();
    const nextEvent = getNextEvent();
    const countdownEl = document.getElementById('countdown');
    const countdownTitle = document.querySelector('.countdown-section .section-title');

    if (!nextEvent) {
        const nikahDate = eventDates[1].date.getTime();
        const daysSince = Math.floor((now - nikahDate) / (1000 * 60 * 60 * 24));
        if (countdownTitle) {
            countdownTitle.textContent = 'Alhamdulillah — The Blessed Union';
        }
        countdownEl.innerHTML = `
            <div style="text-align:center; padding: 20px;">
                <h2 style="color: var(--gold); font-family: 'Great Vibes', cursive; font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 15px;">Mubarak!</h2>
                <p style="color: var(--cream); font-size: 1.1rem; margin-bottom: 20px;">Jaffar Sadiq &amp; Noor-e-Ayen are united in Nikah</p>
                <div style="display:inline-block; padding: 20px 40px; border: 2px solid var(--gold); border-radius: 15px; background: rgba(212,175,55,0.1);">
                    <div style="font-family:'Cinzel',serif; font-size: clamp(2.5rem,6vw,4rem); color: var(--gold); font-weight:700; line-height:1;">${daysSince}</div>
                    <div style="color: var(--cream); letter-spacing: 2px; text-transform: uppercase; font-size: 0.9rem; margin-top: 8px;">Days of Bliss</div>
                </div>
            </div>`;
        return;
    }

    const distance = nextEvent.time - now;
    if (countdownTitle) {
        countdownTitle.textContent = `Counting Down to ${nextEvent.label}`;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ============= SCROLL REVEAL =============
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// ============= MOUSE PARALLAX EFFECT =============
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    const mosque = document.querySelector('.mosque-silhouette');
    if (mosque) {
        mosque.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    }
});

// ============= CLICK SPARKLE EFFECT =============
document.addEventListener('click', (e) => {
    if (welcomeScreen.classList.contains('hidden')) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    for (let i = 0; i < 6; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.width = '6px';
        sparkle.style.height = '6px';
        sparkle.style.background = '#d4af37';
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.boxShadow = '0 0 10px #d4af37';
        document.body.appendChild(sparkle);

        const angle = (i / 6) * Math.PI * 2;
        const distance = 60;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;

        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: 'ease-out'
        }).onfinish = () => sparkle.remove();
    }
}

console.log('Wedding Invitation Loaded — May Allah Bless This Union');

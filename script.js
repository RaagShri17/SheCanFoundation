
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mouseX = 0, mouseY = 0;
let dotX   = 0, dotY   = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

function animateCursor() {
  dotX += (mouseX - dotX) * 0.12;
  dotY += (mouseY - dotY) * 0.12;
  cursor.style.left = dotX + 'px';
  cursor.style.top  = dotY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Scale cursor on interactive elements
document.querySelectorAll('a, button, .float-card, .impact-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '56px';
    cursor.style.height = '56px';
    cursor.style.background = 'rgba(192,132,252,.15)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '36px';
    cursor.style.height = '36px';
    cursor.style.background = 'transparent';
  });
});

// ── Navbar Scroll ─────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── Dark Mode Toggle ──────────────────────────────────────
const themeToggle = document.getElementById('themeToggle');
const html        = document.documentElement;

// Load saved preference
const savedTheme = localStorage.getItem('scf-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
themeToggle.querySelector('.toggle-icon').textContent = savedTheme === 'dark' ? '🌙' : '☀️';

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  themeToggle.querySelector('.toggle-icon').textContent = next === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('scf-theme', next);
});

// ── Mobile Menu ───────────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const open = mobileMenu.classList.contains('open');
  document.body.style.overflow = open ? 'hidden' : '';
  const spans = hamburger.querySelectorAll('span');
  if (open) {
    spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

function closeMobile() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
  hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}
window.closeMobile = closeMobile;

// ── Particle Canvas ───────────────────────────────────────
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x    = Math.random() * canvas.width;
    this.y    = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.3;
    this.vx   = (Math.random() - 0.5) * 0.3;
    this.vy   = (Math.random() - 0.5) * 0.3 - 0.15;
    this.life = 1;
    this.decay = Math.random() * 0.003 + 0.001;
    this.hue  = Math.random() > 0.5 ? '192,132,252' : '244,114,182';
  }
  update() {
    this.x    += this.vx;
    this.y    += this.vy;
    this.life -= this.decay;
    if (this.life <= 0 || this.y < -10) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.hue}, ${this.life * 0.6})`;
    ctx.fill();
  }
}

for (let i = 0; i < 100; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });

  // Draw subtle connecting lines
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(192,132,252,${(1 - dist/100) * 0.06})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ── 3D Tilt on Float Cards ────────────────────────────────
document.querySelectorAll('.float-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const cx     = rect.left + rect.width  / 2;
    const cy     = rect.top  + rect.height / 2;
    const dx     = (e.clientX - cx) / (rect.width  / 2);
    const dy     = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `
      rotateY(${dx * 15}deg)
      rotateX(${-dy * 15}deg)
      scale(1.06)
      translateZ(10px)
    `;
    card.style.transition = 'transform .1s';
    card.style.boxShadow  = `${-dx * 20}px ${dy * 20}px 60px rgba(0,0,0,.4),
                              0 0 40px rgba(192,132,252,.3)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform  = '';
    card.style.boxShadow  = '';
    card.style.transition = 'transform .5s ease, box-shadow .5s ease';
  });
});

// ── 3D Tilt on Impact Cards ───────────────────────────────
document.querySelectorAll('.impact-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const dx   = (e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2);
    const dy   = (e.clientY - rect.top  - rect.height / 2) / (rect.height / 2);
    card.style.transform  = `rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg) translateY(-8px)`;
    card.style.transition = 'transform .1s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform  = '';
    card.style.transition = 'transform .5s ease';
  });
});

// ── Scroll Reveal ─────────────────────────────────────────
const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.style.transitionDelay || (i % 4) * 100 + 'ms';
      setTimeout(() => entry.target.classList.add('visible'), parseFloat(delay) || 0);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach((el, i) => {
  el.style.transitionDelay = (i % 5) * 80 + 'ms';
  observer.observe(el);
});

// ── Counter Animation ─────────────────────────────────────
const counters = document.querySelectorAll('.card-num[data-count]');
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el    = entry.target;
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step  = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + '+';
      if (current >= target) clearInterval(timer);
    }, 25);
    counterObs.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObs.observe(c));

// ── Smooth active nav link ────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--accent)';
    }
  });
}, { threshold: 0.5 });
sections.forEach(s => sectionObs.observe(s));

// ── Orb follows mouse (subtle) ────────────────────────────
const orb1 = document.querySelector('.orb-1');
document.addEventListener('mousemove', e => {
  if (!orb1) return;
  const x = (e.clientX / window.innerWidth  - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  orb1.style.transform = `translate(${x}px, ${y}px)`;
});

// ── Page load entrance ────────────────────────────────────
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity .6s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});

console.log('%c✦ She Can Foundation ✦', 'color:#c084fc;font-size:1.4rem;font-weight:bold;');
console.log('%cEmpowering women. Transforming lives.', 'color:#f472b6;font-size:.9rem;');
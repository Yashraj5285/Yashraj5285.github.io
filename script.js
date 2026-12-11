// 1. Interactive Particle Constellation Canvas
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
const mouse = { x: null, y: null };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  const glow = document.getElementById('cursor-glow');
  if (glow) {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }
});

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.7;
    this.vy = (Math.random() - 0.5) * 0.7;
    this.size = Math.random() * 2 + 1;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }
  draw() {
    ctx.fillStyle = 'rgba(16, 185, 129, 0.6)';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

for (let i = 0; i < 65; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();
    for (let j = i; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.strokeStyle = `rgba(16, 185, 129, ${0.15 - dist / 800})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
    if (mouse.x) {
      const dx = particles[i].x - mouse.x;
      const dy = particles[i].y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        ctx.strokeStyle = `rgba(6, 182, 212, ${0.35 - dist / 430})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// 2. Typing Animation
const typedEl = document.getElementById('typed-role');
const roles = [
  "Software Development & AI Applications.",
  "Data Analytics & Python Automation.",
  "Intelligent LLM & Web Systems."
];
let rIdx = 0, cIdx = 0, deleting = false;
function typeLoop() {
  const word = roles[rIdx];
  typedEl.textContent = deleting ? word.slice(0, cIdx--) : word.slice(0, cIdx++);
  let delay = deleting ? 40 : 75;
  if (!deleting && cIdx > word.length) { delay = 1600; deleting = true; }
  else if (deleting && cIdx < 0) { deleting = false; rIdx = (rIdx + 1) % roles.length; cIdx = 0; delay = 350; }
  setTimeout(typeLoop, delay);
}
typeLoop();

// 3. 3D Holographic Card Tilt
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(900px) rotateY(0) rotateX(0) scale(1)';
  });
});

// 4. Scroll Reveal
document.querySelectorAll('.section, .stat-card').forEach(el => el.classList.add('reveal'));
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// 5. Ctrl + K Terminal
const modal = document.getElementById('terminalModal');
const input = document.getElementById('terminalInput');
const output = document.getElementById('terminalOutput');

function toggleTerminal() {
  modal.classList.toggle('hidden');
  if (!modal.classList.contains('hidden')) input.focus();
}
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); toggleTerminal(); }
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) toggleTerminal();
});
input.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const cmd = input.value.trim().toLowerCase();
    input.value = '';
    if (!cmd) return;
    output.innerHTML += `<div style="color:#9ca3af">&gt; ${cmd}</div>`;
    const map = {
      help: "Commands: whoami | education | projects | skills | contact | clear",
      whoami: "Yash Raj — B.Tech CSE Student at Techno India University, building AI & Software tools.",
      education: "B.Tech CSE (2026–2030) @ Techno India University, Kolkata | PCMB Graduate.",
      projects: "1. Lore-Guard (AI Screenplay Co-Writer) | 2. Programming (C & Algorithms)",
      skills: "Python, C, HTML/CSS, JavaScript, Streamlit, Gemini API, Data Analytics.",
      contact: "Email: yashraj5285ssp@gmail.com | GitHub: @Yashraj5285"
    };
    if (cmd === 'clear') output.innerHTML = '';
    else output.innerHTML += `<div class="emerald-text">${map[cmd] || "Unknown command. Type 'help'."}</div>`;
    output.scrollTop = output.scrollHeight;
  }
});

// 6. Magnetic Pull on Primary & Secondary Buttons
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.28;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0px, 0px)';
  });
});

// 7. Smooth Count-Up Animation for Numeric Stats
document.querySelectorAll('.stat-num').forEach(stat => {
  const raw = stat.textContent.trim();
  const target = parseInt(raw, 10);
  if (!isNaN(target)) {
    const padLength = raw.length;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 45));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        stat.textContent = String(target).padStart(padLength, '0');
        clearInterval(timer);
      } else {
        stat.textContent = String(current).padStart(padLength, '0');
      }
    }, 28);
  }
});

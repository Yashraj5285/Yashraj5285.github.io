// 1. Interactive Cursor Spotlight
const glow = document.createElement('div');
glow.id = 'cursor-glow';
document.body.appendChild(glow);

document.addEventListener('mousemove', (e) => {
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

// 2. Typing Role Effect in Hero
const heroPara = document.querySelector('header p span');
if (heroPara) {
  const roles = [
    "Software Development & AI Apps",
    "Data Analytics & Python Systems",
    "Intelligent Web & LLM Tools"
  ];
  let roleIndex = 0, charIndex = 0, isDeleting = false;
  heroPara.classList.add('typing-cursor', 'text-emerald-400');

  function typeEffect() {
    const current = roles[roleIndex];
    heroPara.textContent = isDeleting
      ? current.substring(0, charIndex--)
      : current.substring(0, charIndex++);

    let speed = isDeleting ? 45 : 85;
    if (!isDeleting && charIndex === current.length + 1) {
      speed = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }
    setTimeout(typeEffect, speed);
  }
  typeEffect();
}

// 3. 3D Holographic Card Tilt
document.querySelectorAll('.glow-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale3d(1.02, 1.02, 1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)';
  });
});

// 4. Scroll Reveal Observer
document.querySelectorAll('section, footer, .glow-card').forEach((el) => el.classList.add('reveal'));
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('active');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// 5. Ctrl + K Interactive Terminal
const modal = document.getElementById('terminalModal');
const input = document.getElementById('terminalInput');
const output = document.getElementById('terminalOutput');

function toggleTerminal() {
  modal.classList.toggle('hidden');
  if (!modal.classList.contains('hidden')) input.focus();
}

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    toggleTerminal();
  } else if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    toggleTerminal();
  }
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const cmd = input.value.trim().toLowerCase();
    input.value = '';
    if (!cmd) return;
    output.innerHTML += `<div class="text-zinc-400">&gt; ${cmd}</div>`;

    const responses = {
      help: "Commands: whoami | education | projects | skills | contact | clear",
      whoami: "Yash Raj — B.Tech CSE Student at Techno India University, passionate about Software Dev & Data Analytics.",
      education: "B.Tech CSE (2026–2030) @ Techno India University, Kolkata | PCMB Graduate.",
      projects: "1. Lore-Guard (AI Screenplay Co-Writer using Python, Streamlit, Gemini) | 2. Programming (C & Algorithms)",
      skills: "Python, C, HTML/CSS, Streamlit, Gemini API, Data Analytics, Git/GitHub.",
      contact: "Email: yashraj5285ssp@gmail.com | GitHub: @Yashraj5285"
    };

    if (cmd === 'clear') {
      output.innerHTML = '';
    } else {
      output.innerHTML += `<div class="text-emerald-400">${responses[cmd] || "Command not found. Type 'help'."}</div>`;
    }
    output.scrollTop = output.scrollHeight;
  }
});

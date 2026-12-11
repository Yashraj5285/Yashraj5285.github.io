const modal = document.getElementById('terminalModal');
const input = document.getElementById('terminalInput');
const output = document.getElementById('terminalOutput');

function toggleTerminal() {
  modal.classList.toggle('hidden');
  if (!modal.classList.contains('hidden')) {
    input.focus();
  }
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
      const reply = responses[cmd] || "Command not found. Type 'help'.";
      output.innerHTML += `<div class="text-emerald-400">${reply}</div>`;
    }

    output.scrollTop = output.scrollHeight;
  }
});

const projects = [
  {
    icon: "⚡",
    title: "Realtime Dashboard",
    desc: "Live metrics dashboard with streaming updates and resilient reconnects.",
    tags: ["React", "WebSocket", "TypeScript"],
  },
  {
    icon: "🛒",
    title: "Headless Storefront",
    desc: "Fast, accessible commerce frontend with optimistic cart updates.",
    tags: ["Next.js", "Stripe", "Tailwind"],
  },
  {
    icon: "📦",
    title: "TaskFlow API",
    desc: "Typed REST API for projects and tasks with pagination and filters.",
    tags: ["FastAPI", "SQLAlchemy", "Python"],
  },
  {
    icon: "🎨",
    title: "Component Library",
    desc: "Accessible, themeable UI kit with zero-runtime styling.",
    tags: ["TypeScript", "CSS", "Storybook"],
  },
  {
    icon: "🤖",
    title: "Automation Bot",
    desc: "Telegram bot that turns messy chat requests into tracked tickets.",
    tags: ["Node.js", "grammY", "MongoDB"],
  },
  {
    icon: "📊",
    title: "Insight Reports",
    desc: "Scheduled data reports with clean charts and CSV exports.",
    tags: ["Python", "Pandas", "Charts"],
  },
];

const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "GitHub Actions",
  "Vercel",
];

function renderProjects() {
  const grid = document.getElementById("projectGrid");
  if (!grid) return;
  grid.innerHTML = projects
    .map(
      (p) => `
      <article class="card">
        <div class="card-icon">${p.icon}</div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      </article>`
    )
    .join("");
}

function renderSkills() {
  const chips = document.getElementById("skillChips");
  if (!chips) return;
  chips.innerHTML = skills.map((s) => `<span class="chip">${s}</span>`).join("");
}

function setupTheme() {
  const toggle = document.getElementById("themeToggle");
  const stored = localStorage.getItem("theme");
  if (stored === "light") {
    document.body.classList.add("light");
    if (toggle) toggle.textContent = "🌐";
  }
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    toggle.textContent = isLight ? "🌐" : "🌚";
  });
}

function animateStats() {
  const nums = document.querySelectorAll(".stat-num");
  if (!nums.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count || 0);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = String(current);
        }, 24);
        observer.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  nums.forEach((n) => observer.observe(n));
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) {
      status.textContent = "Please fill in every field.";
      status.style.color = "#ff6b6b";
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = "That email doesn't look right.";
      status.style.color = "#ff6b6b";
      return;
    }
    status.style.color = "";
    status.textContent = `Thanks, ${name}! Your message is ready to send.`;
    form.reset();
  });
}

function setYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderSkills();
  setupTheme();
  animateStats();
  setupContactForm();
  setYear();
});
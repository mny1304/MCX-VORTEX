// ۱. مدیریت زبان آنی
let currentLang = "en";
const langToggle = document.getElementById("lang-toggle");
const langLabel = document.getElementById("lang-label");

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  langLabel.textContent = lang === "en" ? "FA" : "EN";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  renderLore();
}

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "fa" : "en");
});

// ۲. منوی ۹ نقطه‌ای و حالت سینمایی (Hide UI)
const ecoToggle = document.getElementById("eco-toggle");
const ecoMenu = document.getElementById("eco-menu");
const hideUiBtn = document.getElementById("hide-ui-btn");
const restoreUiBtn = document.getElementById("restore-ui-btn");
const topUi = document.getElementById("top-ui");
const mainUi = document.getElementById("main-ui");

ecoToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  ecoMenu.classList.toggle("hidden");
});

document.addEventListener("click", (e) => {
  if (!ecoMenu.contains(e.target) && e.target !== ecoToggle) {
    ecoMenu.classList.add("hidden");
  }
});

hideUiBtn.addEventListener("click", () => {
  topUi.classList.add("hidden");
  mainUi.classList.add("hidden");
  ecoMenu.classList.add("hidden");
  restoreUiBtn.classList.remove("hidden");
});

restoreUiBtn.addEventListener("click", () => {
  topUi.classList.remove("hidden");
  mainUi.classList.remove("hidden");
  restoreUiBtn.classList.add("hidden");
});

// ۳. موتور فیزیک Delta-Time بدون سقف فریم (Native Display Refresh Rate)
const canvas = document.getElementById("vortex-canvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

let simMode = "singularity";
let fieldEnergy = 2.5;
let paletteIndex = 0;

const palettes = [
  ["#00C8FF", "#6A00FF", "#38BDF8"],
  ["#10B981", "#00C8FF", "#A855F7"],
  ["#F43F5E", "#8B5CF6", "#00C8FF"]
];

const pointer = { x: width / 2, y: height / 2, active: false };

window.addEventListener("pointerdown", (e) => {
  pointer.active = true;
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  if (simMode === "supernova") triggerBurst(pointer.x, pointer.y);
});

window.addEventListener("pointermove", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
});

window.addEventListener("pointerup", () => {
  pointer.active = false;
});

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    simMode = btn.getAttribute("data-mode");
  });
});

document.getElementById("energy-slider").addEventListener("input", (e) => {
  fieldEnergy = parseFloat(e.target.value);
});

document.getElementById("palette-btn").addEventListener("click", () => {
  paletteIndex = (paletteIndex + 1) % palettes.length;
  particles.forEach((p) => {
    const colors = palettes[paletteIndex];
    p.color = colors[Math.floor(Math.random() * colors.length)];
  });
});

class QuantumParticle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 120;
    this.vy = (Math.random() - 0.5) * 120;
    this.size = Math.random() * 2.4 + 0.8;
    const colors = palettes[paletteIndex];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }
  update(dt, time) {
    const targetX = pointer.active ? pointer.x : width / 2 + Math.cos(time * 0.8) * 90;
    const targetY = pointer.active ? pointer.y : height / 2 + Math.sin(time * 0.8) * 90;
    const dx = targetX - this.x;
    const dy = targetY - this.y;
    const dist = Math.max(25, Math.hypot(dx, dy));

    if (simMode === "singularity") {
      // چرخش مداری و کشش به سمت مرکز
      const force = (180 * fieldEnergy) / dist;
      this.vx += (dx / dist) * force * dt * 60 - (dy / dist) * force * 0.65 * dt * 60;
      this.vy += (dy / dist) * force * dt * 60 + (dx / dist) * force * 0.65 * dt * 60;
      this.vx *= Math.pow(0.96, dt * 60);
      this.vy *= Math.pow(0.96, dt * 60);
    } else if (simMode === "supernova") {
      this.vx *= Math.pow(0.985, dt * 60);
      this.vy *= Math.pow(0.985, dt * 60);
      if (Math.hypot(this.vx, this.vy) < 15) {
        this.vx += (Math.random() - 0.5) * 40 * fieldEnergy * dt;
        this.vy += (Math.random() - 0.5) * 40 * fieldEnergy * dt;
      }
    } else if (simMode === "cyberwave") {
      const waveY = height * 0.5 + Math.sin(this.x * 0.008 + time * 2.5 * fieldEnergy) * 110;
      this.vy += (waveY - this.y) * 2.2 * dt;
      this.vx = 90 * fieldEnergy;
      this.vy *= Math.pow(0.92, dt * 60);
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    if (this.x < 0) this.x = width;
    if (this.x > width) this.x = 0;
    if (this.y < 0) this.y = height;
    if (this.y > height) this.y = 0;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

const particles = Array.from({ length: 160 }, () => new QuantumParticle());

function triggerBurst(bx, by) {
  particles.forEach((p) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = (Math.random() * 260 + 80) * (fieldEnergy * 0.6);
    p.x = bx;
    p.y = by;
    p.vx = Math.cos(angle) * speed;
    p.vy = Math.sin(angle) * speed;
  });
}

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  const time = now / 1000;

  // ایجاد رد نوری نرم روی فریم‌های قبلی
  ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < particles.length; i++) {
    particles[i].update(dt, time);
    particles[i].draw();
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// ۴. جعبه شگفتی روزانه با افکت رمزگشایی
const decryptBtn = document.getElementById("decrypt-btn");
const copyDropBtn = document.getElementById("copy-drop-btn");
const mysteryDisplay = document.getElementById("mystery-display");
let currentDropText = "";

decryptBtn.addEventListener("click", () => {
  const list = mysteryDrops[currentLang];
  const targetText = list[Math.floor(Math.random() * list.length)];
  currentDropText = targetText;
  copyDropBtn.classList.remove("hidden");

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&*";
  let iteration = 0;
  const interval = setInterval(() => {
    mysteryDisplay.textContent = targetText
      .split("")
      .map((char, index) => {
        if (char === " ") return " ";
        if (index < iteration) return targetText[index];
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join("");

    iteration += 2;
    if (iteration >= targetText.length) {
      clearInterval(interval);
      mysteryDisplay.textContent = targetText;
    }
  }, 20);
});

copyDropBtn.addEventListener("click", () => {
  if (!currentDropText) return;
  navigator.clipboard.writeText(currentDropText);
  copyDropBtn.textContent = translations[currentLang].btn_copied;
  setTimeout(() => {
    copyDropBtn.textContent = translations[currentLang].btn_copy;
  }, 1500);
});

// ۵. رندر آرشیو دنیاسازی
function renderLore() {
  const container = document.getElementById("lore-list");
  container.innerHTML = worldLore[currentLang]
    .map(
      (item) => `
      <div class="lore-item">
        <div class="lore-item-head">
          <span>${item.code}</span>
          <span>${item.title}</span>
        </div>
        <div class="lore-item-body">${item.text}</div>
      </div>`
    )
    .join("");
}

applyLanguage("en");

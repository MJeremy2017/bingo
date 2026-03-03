import { CARD_PROMPTS, FREE_SPACE_INDEX, hasBingo, getWinningLines } from "./bingo.js";

const STORAGE_KEY = "bingo-card";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function render() {
  const state = loadState();
  const app = document.getElementById("app");
  if (!app) return;

  const winningLines = getWinningLines(state);
  const won = winningLines.length > 0;
  const winningSet = new Set(winningLines.flat());

  let html = `
    <header class="header">
      <h1>Bingo</h1>
      <p class="instruction">Tap a square when you find someone who matches. Get 5 in a row, column, or diagonal to BINGO!</p>
      ${won ? '<p class="bingo-message">BINGO!</p>' : ""}
    </header>
    <div class="grid-wrapper">
      <div class="grid">
        <div class="grid-header">
          <span class="letter">B</span><span class="letter">I</span><span class="letter">N</span><span class="letter">G</span><span class="letter">O</span>
        </div>
        <div class="cells">
  `;

  for (let i = 0; i < 25; i++) {
    const prompt = CARD_PROMPTS[i];
    const name = state[String(i)] || "";
    const isFree = i === FREE_SPACE_INDEX;
    const isWinning = winningSet.has(i);
    const cellClass = ["cell", isFree ? "cell-free" : "", isWinning ? "cell-winning" : ""].filter(Boolean).join(" ");
    if (isFree) {
      html += `<div class="${cellClass}" data-index="${i}"><span class="cell-prompt">Free Space</span></div>`;
    } else {
      html += `<div class="${cellClass}" data-index="${i}" tabindex="0" role="button">
        <span class="cell-prompt">${escapeHtml(prompt)}</span>
        ${name ? `<span class="cell-name">${escapeHtml(name)}</span>` : ""}
      </div>`;
    }
  }

  html += `
        </div>
      </div>
    </div>
    <nav class="nav">
      <a href="#" data-view="play" class="nav-link nav-active">Play</a>
      <a href="#" data-view="host" class="nav-link">Show QR</a>
    </nav>
    <section id="host-section" class="host-section hidden">
      <h2>Scan to play</h2>
      <div id="qrcode" class="qrcode"></div>
      <p class="host-url" id="host-url"></p>
    </section>
  `;

  app.innerHTML = html;

  document.querySelectorAll(".cell[data-index]").forEach((el) => {
    const idx = parseInt(el.getAttribute("data-index"), 10);
    if (idx === FREE_SPACE_INDEX) return;
    el.addEventListener("click", () => openCellModal(idx));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCellModal(idx);
      }
    });
  });

  document.querySelectorAll("[data-view]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const view = link.getAttribute("data-view");
      setView(view);
    });
  });

  const view = window.location.hash === "#host" ? "host" : "play";
  setView(view);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function setView(view) {
  const app = document.getElementById("app");
  const play = app.querySelector(".header");
  const gridWrap = app.querySelector(".grid-wrapper");
  const nav = app.querySelector(".nav");
  const hostSection = app.querySelector("#host-section");
  const playLink = app.querySelector('[data-view="play"]');
  const hostLink = app.querySelector('[data-view="host"]');

  if (view === "host") {
    play.classList.add("hidden");
    gridWrap.classList.add("hidden");
    hostSection.classList.remove("hidden");
    playLink.classList.remove("nav-active");
    hostLink.classList.add("nav-active");
    window.location.hash = "host";
    renderQR();
  } else {
    play.classList.remove("hidden");
    gridWrap.classList.remove("hidden");
    hostSection.classList.add("hidden");
    playLink.classList.add("nav-active");
    hostLink.classList.remove("nav-active");
    window.location.hash = "";
  }
}

function renderQR() {
  const url = window.location.href.split("#")[0];
  const container = document.getElementById("qrcode");
  const urlEl = document.getElementById("host-url");
  if (!container || !urlEl) return;
  container.innerHTML = "";
  urlEl.textContent = url;
  if (window.QRCode) {
    try {
      new window.QRCode(container, { text: url, width: 256, height: 256 });
    } catch (e) {
      container.innerHTML = "<p>Could not generate QR code.</p>";
    }
  } else {
    container.innerHTML = "<p>Loading QR…</p>";
    const script = document.querySelector('script[data-qr]');
    if (!script) {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
      s.setAttribute("data-qr", "1");
      s.onload = () => renderQR();
      s.onerror = () => { if (container) container.innerHTML = "<p>Failed to load QR library.</p>"; };
      document.head.appendChild(s);
    }
  }
}

function openCellModal(index) {
  if (index === FREE_SPACE_INDEX) return;
  const state = loadState();
  const current = state[String(index)] || "";
  const prompt = CARD_PROMPTS[index];

  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-label="Enter name">
      <label class="modal-label" for="bingo-name">Who has: ${escapeHtml(prompt)}?</label>
      <input type="text" id="bingo-name" class="modal-input" value="${escapeHtml(current)}" placeholder="Enter name" autocomplete="off" />
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" data-action="clear">Clear</button>
        <button type="button" class="btn btn-primary" data-action="save">Done</button>
      </div>
    </div>
  `;

  const input = overlay.querySelector("#bingo-name");
  const save = () => {
    const value = input.value.trim();
    const next = { ...loadState() };
    if (value) next[String(index)] = value;
    else delete next[String(index)];
    saveState(next);
    overlay.remove();
    document.body.style.overflow = "";
    render();
  };

  overlay.querySelector("[data-action=save]").addEventListener("click", save);
  overlay.querySelector("[data-action=clear]").addEventListener("click", () => {
    input.value = "";
    const next = { ...loadState() };
    delete next[String(index)];
    saveState(next);
    overlay.remove();
    document.body.style.overflow = "";
    render();
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      save();
    }
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") save();
    if (e.key === "Escape") {
      overlay.remove();
      document.body.style.overflow = "";
    }
  });

  document.body.style.overflow = "hidden";
  document.body.appendChild(overlay);
  input.focus();
  input.select();
}

function init() {
  render();
}

// Hash change (e.g. back button) to switch view
window.addEventListener("hashchange", () => {
  const view = window.location.hash === "#host" ? "host" : "play";
  setView(view);
  if (view === "host") renderQR();
});

init();

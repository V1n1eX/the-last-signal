/* =========================================================
   THE LAST SIGNAL
   Core interactions
   ========================================================= */


/* =========================================================
   WAVEFORM GENERATOR
   ========================================================= */

const waveform = document.getElementById("waveform");

const BAR_COUNT = 90;

for (let i = 0; i < BAR_COUNT; i++) {

  const bar = document.createElement("span");

  bar.classList.add("wave");

  const distanceFromCenter =
    Math.abs(i - BAR_COUNT / 2);

  const baseHeight =
    10 +
    Math.random() * 45 +
    Math.max(0, 35 - distanceFromCenter);

  bar.style.height = `${baseHeight}px`;

  waveform.appendChild(bar);

}


/* =========================================================
   LIVE SIGNAL ANIMATION
   ========================================================= */

const waves =
  document.querySelectorAll(".wave");


function animateSignal() {

  waves.forEach((wave) => {

    const height =
      10 + Math.random() * 80;

    wave.style.height =
      `${height}px`;

  });

}


setInterval(animateSignal, 180);


/* =========================================================
   SIGNAL AUDIO PLAYER
   ========================================================= */

const signalAudio = {
  audio: null,
  isPlaying: false,

  init() {
    if (!this.audio) {
      this.audio = new Audio("assets/audio/plank.mp3");
      this.audio.loop = true;
      this.audio.preload = "auto";
      this.audio.volume = 0.7;
    }
  },

  async start() {
    this.init();

    try {
      await this.audio.play();
      this.isPlaying = true;
      return true;
    } catch (error) {
      console.warn("Audio playback blocked:", error);
      return false;
    }
  },

  stop() {
    if (!this.audio) {
      this.isPlaying = false;
      return;
    }

    this.audio.pause();
    this.audio.currentTime = 0;
    this.isPlaying = false;
  }
};


/* =========================================================
   BREACH SCREEN
   ========================================================= */

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function buildBreachLine() {
  const prefixes = ["RX", "TX", "NODE", "SIG", "VOID", "TRACE", "NEXUS", "RIFT"];
  const suffixes = ["ECHO", "FRACTURE", "GHOST", "ORBIT", "NULL", "CARRIER", "ARCHIVE", "MIRROR"];
  const words = ["signal", "memory", "ghost", "echo", "fracture", "vector", "orbit", "bloom", "archive", "relay"];

  const binary = Array.from({ length: 28 }, () =>
    Math.random() > 0.5 ? "1" : "0"
  ).join("");

  const phrase = Array.from({ length: 3 }, () =>
    randomFrom(words)
  ).join(" // ");

  return `${randomFrom(prefixes)} ${binary} :: ${randomFrom(suffixes)} // ${phrase}`;
}

function createBreachScreen() {
  const overlay = document.createElement("div");
  overlay.id = "breach-screen";
  overlay.innerHTML = `
    <div class="breach-noise"></div>
    <div class="breach-vignette"></div>

    <div class="breach-header">
      <span>NODE // 07-43-A</span>
      <span>LAST SITE IS BROKEN</span>
    </div>

    <div class="breach-content">
      <p class="breach-title">LAST SITE IS BROKEN</p>
      <p class="breach-subtitle">SIGNAL COLLISION DETECTED // MEMORY FRACTURE</p>
      <div class="breach-log"></div>
    </div>
  `;

  document.body.appendChild(overlay);
  return overlay;
}

const breachScreen = createBreachScreen();

function renderBreachScreen() {
  const log = breachScreen.querySelector(".breach-log");

  if (!log) return;

  const lines = Array.from({ length: 28 }, buildBreachLine);
  log.innerHTML = lines
    .map((line) => `<div class="breach-line">${line}</div>`)
    .join("");
}

function showBreachScreen() {
  renderBreachScreen();
  breachScreen.classList.add("visible");
  document.body.classList.add("breach-mode");
}


/* =========================================================
   LISTEN BUTTON
   ========================================================= */

const listenButton =
  document.getElementById("listenButton");


listenButton.addEventListener("click", async () => {

  if (listenButton.classList.contains("active")) {

    signalAudio.stop();
    showBreachScreen();
    listenButton.classList.remove("active");

    listenButton.innerHTML = `
      <span class="button-icon">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5l11 7-11 7z"/>
        </svg>
      </span>

      SIGNAL LOST
    `;

    return;
  }

  const started = await signalAudio.start();

  if (!started) {
    listenButton.innerHTML = `
      <span class="button-icon">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5l11 7-11 7z"/>
        </svg>
      </span>

      AUDIO UNSUPPORTED
    `;
    return;
  }

  listenButton.classList.add("active");

  listenButton.innerHTML = `
    <span class="button-icon">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="7" y="6" width="3" height="12"/>
        <rect x="14" y="6" width="3" height="12"/>
      </svg>
    </span>

    LISTENING...
  `;

});


/* =========================================================
   TRACE SIGNAL
   ========================================================= */

const traceButton =
  document.getElementById("traceButton");


traceButton.addEventListener("click", () => {

  document
    .getElementById("transmissions")
    .scrollIntoView({
      behavior: "smooth"
    });

});


/* =========================================================
   RANDOM TERMINAL INTERFERENCE
   ========================================================= */

const terminalLines =
  document.querySelectorAll(".terminal-line");


setInterval(() => {

  const randomLine =
    terminalLines[
      Math.floor(
        Math.random() * terminalLines.length
      )
    ];

  randomLine.style.opacity = "0.35";

  setTimeout(() => {

    randomLine.style.opacity = "1";

  }, 120);

}, 2500);
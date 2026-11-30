"use strict";

const chapters = new Map(Array.from(document.querySelectorAll(".chapter"), chapter => [chapter.id, chapter]));
const navLinks = document.querySelectorAll(".chapter-nav a, .grandpa-link");
const audioStatus = document.querySelector("#audio-status");
const audioButtons = document.querySelectorAll("[data-audio]");
let activeChapter;
let narration;

for (const button of audioButtons) {
  button.setAttribute("aria-pressed", "false");
  button.querySelector(".audio-label").dataset.idle = button.querySelector(".audio-label").textContent;
  button.addEventListener("click", () => toggleNarration(button));
}

function setListening(button, isPlaying, canResume = false) {
  const label = button.querySelector(".audio-label");
  button.setAttribute("aria-pressed", String(isPlaying));
  label.textContent = isPlaying ? "עִצְרִי הַקְרָאָה" : canResume ? "הַמְשִׁיכִי לְהַקְשִׁיב" : label.dataset.idle;
}

function stopNarration() {
  if (!narration) return;
  const { player, button } = narration;
  narration = undefined;
  player.pause();
  setListening(button, false);
  audioStatus.textContent = "";
}

async function toggleNarration(button) {
  if (narration?.button !== button) {
    stopNarration();
    const player = new Audio("assets/audio/" + button.dataset.audio + ".wav");
    narration = { player, button };
    player.addEventListener("ended", () => {
      if (narration?.player === player) stopNarration();
    });
  } else if (!narration.player.paused) {
    narration.player.pause();
    setListening(button, false, true);
    return;
  }

  const { player } = narration;
  try {
    await player.play();
    if (narration?.player === player && !player.paused) setListening(button, true);
  } catch (error) {
    if (narration?.player === player && error.name !== "AbortError") {
      stopNarration();
      audioStatus.textContent = "לֹא הִצְלַחְנוּ לְנַגֵּן אֶת הַהַקְרָאָה.";
    }
  }
}

function markChoice(buttons, selected) {
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button === selected));
  }
}

const circuit = document.querySelector(".circuit");
const circuitButtons = document.querySelectorAll("[data-circuit]");
const circuitStatus = document.querySelector("#circuit-status");
for (const button of circuitButtons) {
  button.addEventListener("click", () => {
    const closed = button.dataset.circuit === "closed";
    markChoice(circuitButtons, button);
    circuit.dataset.closed = String(closed);
    circuitStatus.textContent = closed
      ? "הַמַּסְלוּל שָׁלֵם. זֶרֶם עוֹבֵר וְהַנּוּרִית מְאִירָה."
      : "יֵשׁ רֶוַח בַּמַּסְלוּל. הַנּוּרִית כְּבוּיָה.";
  });
}

const lamp = document.querySelector(".led-demo");
const lampStatus = document.querySelector("#lamp-status");
const modes = document.querySelectorAll("[data-mode]");
const speeds = document.querySelectorAll("[data-speed]");
const colors = document.querySelectorAll("button[data-color]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const colorNames = { red: "אֲדֻמָּה", yellow: "צְהֻבָּה", green: "יְרֻקָּה" };
const modeNames = { on: "דּוֹלֶקֶת", off: "כְּבוּיָה", blink: "מְהַבְהֶבֶת" };
let lampMode = "off";
let lampSpeed = 500;
let blinkTimer;

function refreshLamp() {
  window.clearInterval(blinkTimer);
  lamp.dataset.lit = String(lampMode !== "off");
  const mode = lampMode === "blink" && reducedMotion.matches ? "הִבְהוּב בְּלִי תְּנוּעָה בַּמָּסָךְ" : modeNames[lampMode];
  lampStatus.textContent = "נוּרִית " + colorNames[lamp.dataset.color] + " · " + mode;
  if (lampMode === "blink" && activeChapter === "play" && !reducedMotion.matches) {
    blinkTimer = window.setInterval(() => {
      lamp.dataset.lit = String(lamp.dataset.lit === "false");
    }, lampSpeed);
  }
}
for (const button of modes) {
  button.addEventListener("click", () => {
    lampMode = button.dataset.mode;
    markChoice(modes, button);
    refreshLamp();
  });
}
for (const button of speeds) {
  button.addEventListener("click", () => {
    lampSpeed = Number(button.dataset.speed);
    markChoice(speeds, button);
    refreshLamp();
  });
}
for (const button of colors) {
  button.addEventListener("click", () => {
    lamp.dataset.color = button.dataset.color;
    markChoice(colors, button);
    refreshLamp();
  });
}
reducedMotion.addEventListener("change", refreshLamp);

for (const quiz of document.querySelectorAll(".quiz-card")) {
  const buttons = quiz.querySelectorAll("[data-answer]");
  const feedback = quiz.querySelector(".quiz-feedback");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      markChoice(buttons, button);
      feedback.textContent = button.dataset.answer === "true" ? "נָכוֹן!" : "נַסִּי שׁוּב.";
    });
  }
}

const medalButton = document.querySelector("#accept-medal");
medalButton.addEventListener("click", () => {
  medalButton.setAttribute("aria-pressed", "true");
  medalButton.closest(".medal-card").dataset.awarded = "true";
  document.querySelector("#medal-result").textContent = "הַמֵּדַלְיָה שֶׁלָּךְ, מַמְצִיאָה צְעִירָה!";
});

const sketchLink = document.querySelector("#download-sketch");
const sketchSource = document.querySelector("#sketch-source").textContent + "\n";
sketchLink.href = URL.createObjectURL(new Blob([sketchSource], { type: "text/plain;charset=utf-8" }));

document.querySelector("#print-guide").addEventListener("click", () => window.print());

function showChapter(id, fromNavigation = false) {
  if (!chapters.has(id)) id = "intro";
  if (id === activeChapter) return;

  stopNarration();
  for (const [chapterId, chapter] of chapters) chapter.hidden = chapterId !== id;
  for (const link of navLinks) {
    if (link.hash === "#" + id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  activeChapter = id;
  refreshLamp();

  if (fromNavigation) {
    chapters.get(id).querySelector("h1, h2").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
window.addEventListener("hashchange", () => {
  if (location.hash !== "#main-content") showChapter(location.hash.slice(1), true);
});
showChapter(location.hash.slice(1));

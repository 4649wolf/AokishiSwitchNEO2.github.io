const input = document.getElementById("textInput");
const kanaArea = document.getElementById("kanaArea");
const templateArea = document.getElementById("templateArea");
const speakBtn = document.getElementById("speakBtn");
const clearBtn = document.getElementById("clearBtn");

const kanaPanel = document.getElementById("kanaPanel");
const templatePanel = document.getElementById("templatePanel");

let isPlaying = false;

const kanaRows = [
  ["あ", "い", "う", "え", "お"],
  ["か", "き", "く", "け", "こ"],
  ["さ", "し", "す", "せ", "そ"],
  ["た", "ち", "つ", "て", "と"],
  ["な", "に", "ぬ", "ね", "の"],
  ["は", "ひ", "ふ", "へ", "ほ"],
  ["ま", "み", "む", "め", "も"],
  ["や", "ゆ", "よ"],
  ["ら", "り", "る", "れ", "ろ"],
  ["わ", "を", "ん"],
  ["が", "ぎ", "ぐ", "げ", "ご"],
  ["ざ", "じ", "ず", "ぜ", "ぞ"],
  ["だ", "ぢ", "づ", "で", "ど"],
  ["ば", "び", "ぶ", "べ", "ぼ"],
  ["ぱ", "ぴ", "ぷ", "ぺ", "ぽ"]
];

const templates = [
  "笑", "豚", "挿れて", "ちょっとぉ",
  "ダメだって", "アン", "おおお", "イった",
  "ざぁこざぁこ",
  "おちD",
  "いいよ",
  "遊んであげる一緒に",
  "今日は",
  "激しかったね",
  "君の熱い愛で",
  "お腹パンパンだよ",
  "赤ちゃんできちゃうかもね"
];

function createButton(text, parent) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = text;
  btn.onclick = () => {
    if (isPlaying) return;
    input.value += text;
  };
  parent.appendChild(btn);
}

kanaRows.forEach((row) => {
  const rowDiv = document.createElement("div");
  rowDiv.className = "kana-row";
  row.forEach((k) => createButton(k, rowDiv));
  kanaArea.appendChild(rowDiv);
});

templates.forEach((t) => createButton(t, templateArea));

clearBtn.onclick = () => {
  if (isPlaying) return;
  input.value = "";
};

speakBtn.onclick = async () => {
  if (isPlaying || input.value === "") return;

  isPlaying = true;
  toggleButtons(true);

  const text = input.value;
  const sortedTemplates = [...templates].sort((a, b) => b.length - a.length);

  let i = 0;
  while (i < text.length) {
    let matched = false;

    for (const t of sortedTemplates) {
      if (text.slice(i, i + t.length) === t) {
        await playAudio(t);
        i += t.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      await playAudio(text[i]);
      i++;
    }
  }

  toggleButtons(false);
  isPlaying = false;
};

function playAudio(key) {
  return new Promise((res) => {
    const path = getAudioPath(key);
    if (!path) {
      res(false);
      return;
    }

    const audio = new Audio(path);

    const done = (ok) => {
      audio.onended = null;
      audio.onerror = null;
      res(ok);
    };

    audio.onended = () => done(true);
    audio.onerror = () => done(false);

    audio.play().catch(() => done(false));
  });
}

const laughPaths = [
  "audio/lol.wav",
  "audio/lol2.wav",
  "audio/lol3.wav",
  "audio/lol4.wav",
  "audio/lol5.wav"
];
let lastLaughIndex = -1;

function randomLaughPath() {
  if (laughPaths.length === 0) return null;
  let idx = Math.floor(Math.random() * laughPaths.length);
  if (laughPaths.length > 1 && idx === lastLaughIndex) {
    idx = (idx + 1) % laughPaths.length;
  }
  lastLaughIndex = idx;
  return laughPaths[idx];
}

const pigPaths = [
  "audio/BH.wav",
  "audio/BH2.wav",
  "audio/BH3.wav"
];
let lastPigIndex = -1;

function randomPigPath() {
  if (pigPaths.length === 0) return null;
  let idx = Math.floor(Math.random() * pigPaths.length);
  if (pigPaths.length > 1 && idx === lastPigIndex) {
    idx = (idx + 1) % pigPaths.length;
  }
  lastPigIndex = idx;
  return pigPaths[idx];
}

function getAudioPath(k) {
  if (k === "笑") return randomLaughPath();
  if (k === "豚") return randomPigPath();

  const special = {
    "挿れて": "audio/IRETE.wav",
    "ちょっとぉ": "audio/tyotto.wav",
    "ダメだって": "audio/damedatte.wav",
    "アン": "audio/an.wav",
    "おおお": "audio/OOO.wav",
    "イった": "audio/itta.wav",

    "ざぁこざぁこ": "audio/zako.wav",
    "おちD": "audio/otiD.wav",
    "いいよ": "audio/iiyo.wav",
    "遊んであげる一緒に": "audio/issyoni.wav",
    "今日は": "audio/kyoha.wav",
    "激しかったね": "audio/hagesikattane.wav",
    "君の熱い愛で": "audio/kiminoatuiaide.wav",
    "お腹パンパンだよ": "audio/onakapanpandayo.wav",
    "赤ちゃんできちゃうかもね": "audio/akatyanndekityaukamone.wav"
  };

  if (special[k]) return special[k];

  const table = {
    "あ": "a", "い": "i", "う": "u", "え": "e", "お": "o",
    "か": "ka", "き": "ki", "く": "ku", "け": "ke", "こ": "ko",
    "さ": "sa", "し": "si", "す": "su", "せ": "se", "そ": "so",
    "た": "ta", "ち": "ti", "つ": "tu", "て": "te", "と": "to",
    "な": "na", "に": "ni", "ぬ": "nu", "ね": "ne", "の": "no",
    "は": "ha", "ひ": "hi", "ふ": "hu", "へ": "he", "ほ": "ho",
    "ま": "ma", "み": "mi", "む": "mu", "め": "me", "も": "mo",
    "や": "ya", "ゆ": "yu", "よ": "yo",
    "ら": "ra", "り": "ri", "る": "ru", "れ": "re", "ろ": "ro",
    "わ": "wa", "を": "wo", "ん": "n",
    "が": "ga", "ぎ": "gi", "ぐ": "gu", "げ": "ge", "ご": "go",
    "ざ": "za", "じ": "zi", "ず": "zu", "ぜ": "ze", "ぞ": "zo",
    "だ": "da", "ぢ": "di", "づ": "du", "で": "de", "ど": "do",
    "ば": "ba", "び": "bi", "ぶ": "bu", "べ": "be", "ぼ": "bo",
    "ぱ": "pa", "ぴ": "pi", "ぷ": "pu", "ぺ": "pe", "ぽ": "po"
  };

  if (table[k]) return "audio/" + table[k] + ".wav";
  return null;
}

function toggleButtons(state) {
  document.querySelectorAll("button").forEach((btn) => {
    btn.disabled = state;
  });
}

let resizeTimer = null;

function syncPanelHeights() {
  if (!kanaPanel || !templatePanel) return;

  templatePanel.style.height = "";

  const isTwoCol = window.matchMedia("(min-width: 921px)").matches;
  if (!isTwoCol) return;

  const kanaH = kanaPanel.offsetHeight;
  templatePanel.style.height = kanaH + "px";
}

const playArea = document.getElementById("playArea");
const toys = Array.from(document.querySelectorAll(".toy"));

toys.forEach((el) => makeDraggable(el, playArea));

function setToyPosition(el, left, top) {
  const elW = el.offsetWidth || 0;
  const elH = el.offsetHeight || 0;

  const maxLeft = playArea.clientWidth - elW;
  const maxTop = playArea.clientHeight - elH;

  el.style.left = clamp(left, 0, Math.max(0, maxLeft)) + "px";
  el.style.top = clamp(top, 0, Math.max(0, maxTop)) + "px";
}

function placeToysInitially() {
  if (!playArea) return;

  const w = playArea.clientWidth;
  const h = playArea.clientHeight;

  const xs = [0.08, 0.40, 0.72];
  const ys = [0.18, 0.28, 0.20];

  toys.forEach((el, i) => {
    setToyPosition(el, w * (xs[i] ?? 0.1), h * (ys[i] ?? 0.2));
  });
}

function clampToysToArea() {
  toys.forEach((el) => {
    const left = parseFloat(el.style.left) || 0;
    const top = parseFloat(el.style.top) || 0;
    setToyPosition(el, left, top);
  });
}

function makeDraggable(el, container) {
  let startX = 0;
  let startY = 0;
  let baseLeft = 0;
  let baseTop = 0;
  let dragging = false;

  el.addEventListener("pointerdown", (e) => {
    dragging = true;
    el.setPointerCapture(e.pointerId);

    const rect = el.getBoundingClientRect();
    startX = e.clientX;
    startY = e.clientY;
    baseLeft = rect.left;
    baseTop = rect.top;

    el.style.zIndex = String(Date.now());
  });

  el.addEventListener("pointermove", (e) => {
    if (!dragging) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    let nextLeft = (baseLeft + dx) - containerRect.left;
    let nextTop = (baseTop + dy) - containerRect.top;

    const maxLeft = container.clientWidth - elRect.width;
    const maxTop = container.clientHeight - elRect.height;

    nextLeft = clamp(nextLeft, 0, Math.max(0, maxLeft));
    nextTop = clamp(nextTop, 0, Math.max(0, maxTop));

    el.style.left = nextLeft + "px";
    el.style.top = nextTop + "px";
  });

  el.addEventListener("pointerup", () => {
    dragging = false;
  });

  el.addEventListener("pointercancel", () => {
    dragging = false;
  });
}

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

window.addEventListener("load", () => {
  syncPanelHeights();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      placeToysInitially();
      clampToysToArea();
    });
  });
});

window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    syncPanelHeights();
    clampToysToArea();
  }, 120);
});
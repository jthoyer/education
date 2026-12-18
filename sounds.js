// Sound builder: say a sound, find a word, build a word from its sounds.
// Sounds and words are written for this site. Words are split into the
// sounds a learner taps, written with hyphens: "sh-i-p" is ship.

const SOUND_STORAGE_KEY = "education.sounds.steps.v1";

// letters -> [what it says, a key word]
const PH = {
  a: ["short a", "cat"], e: ["short e", "pen"], i: ["short i", "pig"], o: ["short o", "dog"], u: ["short u", "sun"],
  s: ["/s/", "sun"], t: ["/t/", "top"], p: ["/p/", "pen"], n: ["/n/", "net"], m: ["/m/", "man"], b: ["/b/", "bat"],
  d: ["/d/", "dog"], g: ["/g/", "gum"], h: ["/h/", "hat"], k: ["/k/", "kit"], f: ["/f/", "fan"], r: ["/r/", "rug"],
  sh: ["/sh/", "ship"], ch: ["/ch/", "chip"], th: ["/th/", "thin"], wh: ["/w/", "whale"], ck: ["/k/", "duck"], ng: ["/ng/", "ring"],
  ai: ["long a", "rain"], ay: ["long a", "play"], ee: ["long e", "tree"], ea: ["long e", "leaf"], oa: ["long o", "boat"], igh: ["long i", "night"],
  ar: ["/ar/", "car"], er: ["/er/", "her"], ir: ["/er/", "bird"], ur: ["/er/", "turn"], or: ["/or/", "fork"], oo: ["/oo/", "moon"],
  oi: ["/oi/", "coin"], oy: ["/oy/", "boy"], ou: ["/ow/", "cloud"], ow: ["long o (snow) or /ow/", "cow"], ew: ["/oo/", "new"], ph: ["/f/", "phone"],
  kn: ["/n/", "knee"], wr: ["/r/", "write"], tch: ["/ch/", "match"], dge: ["/j/", "badge"], tion: ["/shun/", "station"], qu: ["/kw/", "queen"]
};

const STEPS = [
  { name: "Short vowels", items: ["a", "e", "i", "o", "u"] },
  { name: "First consonants", items: ["s", "t", "p", "n", "m", "b"] },
  { name: "More consonants", items: ["d", "g", "h", "k", "f", "r"] },
  { name: "Two letters, one sound", items: ["sh", "ch", "th", "wh", "ck", "ng"] },
  { name: "Vowel teams", items: ["ai", "ay", "ee", "ea", "oa", "igh"] },
  { name: "R and friends", items: ["ar", "er", "ir", "ur", "or", "oo"] },
  { name: "Sound pairs", items: ["oi", "oy", "ou", "ow", "ew", "ph"] },
  { name: "Tricky spellings", items: ["kn", "wr", "tch", "dge", "tion", "qu"] }
];

const WORD_SPLITS = (
  "c-a-t m-a-n b-a-t j-a-m f-a-n v-a-n h-a-t p-e-n n-e-t l-e-g w-e-b y-e-s p-i-g k-i-t z-i-p d-o-g t-o-p h-o-p s-u-n r-u-g g-u-m " +
  "sh-i-p sh-o-p f-i-sh ch-i-p ch-o-p m-u-ch th-i-n th-i-s b-a-th wh-a-l-e d-u-ck s-o-ck b-a-ck r-i-ng s-o-ng k-i-ng qu-ee-n ph-o-n-e g-r-a-ph " +
  "r-ai-n t-r-ai-n p-l-ay d-ay t-r-ee f-ee-t l-ea-f b-ea-ch b-oa-t c-oa-t s-n-ow n-igh-t l-igh-t " +
  "c-ar s-t-ar h-er f-er-n b-ir-d g-ir-l t-ur-n f-ur f-or-k c-or-n m-oo-n z-oo " +
  "c-oi-n b-oy t-oy c-l-ou-d h-ou-s-e c-ow n-ew f-ew " +
  "s-t-a-tion n-a-tion kn-ee kn-i-t wr-i-t-e wr-a-p m-a-tch c-a-tch b-a-dge b-r-i-dge"
).split(" ").map((entry) => {
  const parts = entry.split("-");
  return { text: parts.join(""), parts };
});

// Words where a vowel is long or silent, so they are not short-vowel examples.
const NOT_SHORT = new Set(["whale", "phone", "house", "write", "station", "nation"]);
const VOWELS = new Set(["a", "e", "i", "o", "u"]);
const ALL_PHONOGRAMS = [...new Set(WORD_SPLITS.flatMap((w) => w.parts))];

const $ = (id) => document.getElementById(id);
const stepsEl = $("soundSteps");
const playEl = $("soundPlay");
const stageEl = $("soundStage");
const noteEl = $("soundNote");
const actionsEl = $("soundActions");
const doneEl = $("soundDone");
const statusEl = $("soundStatus");

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
const pick = (list) => list[Math.floor(Math.random() * list.length)];

function wordsWith(p) {
  return WORD_SPLITS.filter((w) => w.parts.includes(p) && !(VOWELS.has(p) && NOT_SHORT.has(w.text)));
}
function wordsWithout(p) {
  return WORD_SPLITS.filter((w) => !w.text.includes(p));
}

function makeQueue(stepIndex) {
  const items = shuffle(STEPS[stepIndex].items);
  const queue = [];
  const usedWords = new Set();
  const addBuild = () => {
    const pool = WORD_SPLITS.filter((w) => !usedWords.has(w.text) && w.parts.some((p) => items.includes(p)));
    const word = pick(pool.length ? pool : WORD_SPLITS);
    usedWords.add(word.text);
    queue.push({ type: "build", word });
  };
  items.forEach((p, i) => {
    queue.push({ type: "say", p });
    queue.push({ type: "find", p });
    if (i === 2 || i === items.length - 1) addBuild();
  });
  return queue;
}

const state = { step: 0, queue: [], index: 0, round: null, practise: new Set(), solved: false, speechOk: "speechSynthesis" in window };

function readDone() {
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}
function writeDone(done) {
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, JSON.stringify([...done]));
  } catch {
    // Storage is optional; the game still works without it.
  }
}

function announce(message) {
  statusEl.textContent = "";
  window.requestAnimationFrame(() => { statusEl.textContent = message; });
}
function setNote(text, mode) {
  noteEl.textContent = text;
  noteEl.className = "pattern-note" + (mode ? ` pattern-note--${mode}` : "");
}
function speak(text) {
  if (!state.speechOk) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Speech is an extra; the game works without it.
  }
}
const says = (p) => `“${p}” says ${PH[p][0]} as in ${PH[p][1]}.`;

function button(label, className, onClick) {
  const el = document.createElement("button");
  el.type = "button";
  el.className = className;
  el.innerHTML = label;
  el.addEventListener("click", onClick);
  return el;
}
function setActions(...buttons) {
  actionsEl.innerHTML = "";
  buttons.forEach((b) => actionsEl.appendChild(b));
}

function renderSteps() {
  const done = readDone();
  stepsEl.innerHTML = "";
  STEPS.forEach((step, i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "step-button" + (done.has(i) ? " step-button--done" : "");
    el.dataset.step = String(i);
    el.setAttribute("aria-pressed", String(i === state.step));
    el.textContent = `${i + 1}. ${step.name}${done.has(i) ? " ✓" : ""}`;
    el.setAttribute("aria-label", `Step ${i + 1}, ${step.name}${done.has(i) ? ", done" : ""}`);
    stepsEl.appendChild(el);
  });
  $("soundStepNumber").textContent = String(state.step + 1);
  $("soundStepTotal").textContent = String(STEPS.length);
}

function nextRound() {
  if (state.index < state.queue.length - 1) {
    state.index += 1;
    showRound();
  } else {
    finishStep();
  }
}

function showRound() {
  const round = state.queue[state.index];
  state.round = round;
  state.solved = false;
  stageEl.innerHTML = "";
  noteEl.className = "pattern-note";
  $("soundProgress").textContent = `Card ${state.index + 1} of ${state.queue.length}`;
  $("soundKind").textContent = { say: "Say it", find: "Find the word", build: "Build the word" }[round.type];
  playEl.hidden = false;
  doneEl.hidden = true;
  if (round.type === "say") showSay(round);
  else if (round.type === "find") showFind(round);
  else showBuild(round);
}

function showSay({ p }) {
  const card = document.createElement("div");
  card.className = "sound-card";
  card.textContent = p;
  card.setAttribute("aria-label", `The letters ${p.split("").join(" ")}`);
  const prompt = document.createElement("p");
  prompt.className = "sound-prompt";
  prompt.textContent = "Say the sound out loud. Then check.";
  stageEl.append(card, prompt);
  setNote("Take your time. There is no clock.");
  const check = button('Check <span aria-hidden="true">→</span>', "button button--primary", () => {
    setNote(says(p), "right");
    announce(says(p));
    const got = button('Got it <span aria-hidden="true">→</span>', "button button--primary", nextRound);
    const again = button("Needs another look", "button button--outline", () => {
      state.practise.add(p);
      nextRound();
    });
    setActions(...[state.speechOk && button("Hear the word", "button button--outline", () => speak(PH[p][1])), again, got].filter(Boolean));
    got.focus();
  });
  setActions(check);
  announce(`Say the sound for ${p.split("").join(" ")}. Then check.`);
}

function showFind({ p }) {
  const answer = pick(wordsWith(p));
  const wrong = shuffle(wordsWithout(p)).slice(0, 3);
  const prompt = document.createElement("p");
  prompt.className = "sound-prompt";
  prompt.textContent = `Which word has “${p}” in it?`;
  const options = document.createElement("div");
  options.className = "pattern-options";
  options.setAttribute("role", "group");
  options.setAttribute("aria-label", "Choose a word");
  shuffle([answer, ...wrong]).forEach((word) => {
    const el = button(word.text, "pattern-option sound-option", () => {
      if (state.solved || el.disabled) return;
      if (word === answer) {
        state.solved = true;
        el.classList.add("pattern-option--right");
        options.querySelectorAll(".pattern-option").forEach((o) => { if (o !== el) o.disabled = true; });
        setNote(`Yes. “${word.text}” has “${p}” in it. ${says(p)}`, "right");
        announce(`Yes. ${word.text} has ${p} in it. ${says(p)}`);
        const next = button('Next card <span aria-hidden="true">→</span>', "button button--primary", nextRound);
        setActions(next);
        next.focus();
      } else {
        el.disabled = true;
        el.classList.add("pattern-option--wrong");
        el.setAttribute("aria-label", `${word.text}, not this one`);
        setNote(`Not quite. Look for the letters “${p}”. Try another word.`, "try");
        announce(`Not quite. Look for the letters ${p}. Try another word.`);
      }
    });
    options.appendChild(el);
  });
  stageEl.append(prompt, options);
  setNote("Look at each word. Which one has the letters?");
  setActions();
  announce(`Which word has ${p.split("").join(" ")} in it?`);
}

function showBuild({ word }) {
  const prompt = document.createElement("p");
  prompt.className = "sound-prompt";
  prompt.textContent = `Break “${word.text}” into its sounds. Tap them in order.`;
  const slots = document.createElement("div");
  slots.className = "sound-slots";
  slots.setAttribute("role", "list");
  slots.setAttribute("aria-label", `Sounds in ${word.text}`);
  word.parts.forEach(() => {
    const slot = document.createElement("span");
    slot.className = "sound-slot";
    slot.setAttribute("role", "listitem");
    slot.textContent = "?";
    slots.appendChild(slot);
  });
  const extras = shuffle(ALL_PHONOGRAMS.filter((p) => !word.parts.includes(p))).slice(0, 2);
  const tiles = document.createElement("div");
  tiles.className = "sound-tiles";
  tiles.setAttribute("role", "group");
  tiles.setAttribute("aria-label", "Sounds to choose from");
  let placed = 0;
  shuffle([...word.parts, ...extras]).forEach((p) => {
    const tile = button(p, "sound-tile", () => {
      if (state.solved || tile.disabled) return;
      if (p === word.parts[placed]) {
        slots.children[placed].textContent = p;
        slots.children[placed].classList.add("sound-slot--filled");
        tile.disabled = true;
        placed += 1;
        if (placed === word.parts.length) {
          state.solved = true;
          const message = `That's it. ${word.text} is ${word.parts.join(" + ")}.`;
          setNote(message, "right");
          announce(message);
          const next = button('Next card <span aria-hidden="true">→</span>', "button button--primary", nextRound);
          setActions(...[state.speechOk && button("Hear the word", "button button--outline", () => speak(word.text)), next].filter(Boolean));
          next.focus();
        } else {
          announce(`${p}. Now the next sound.`);
        }
      } else {
        tile.classList.remove("sound-tile--nope");
        void tile.offsetWidth;
        tile.classList.add("sound-tile--nope");
        const where = placed === 0 ? `Which sound comes first in “${word.text}”?` : `Which sound comes after “${word.parts[placed - 1]}”?`;
        setNote(`Not that one yet. ${where}`, "try");
        announce(`Not that one yet. ${where}`);
      }
    });
    tile.setAttribute("aria-label", `Sound ${p.split("").join(" ")}`);
    tiles.appendChild(tile);
  });
  stageEl.append(prompt, slots, tiles);
  setNote("Say the word slowly. What sound do you hear first?");
  setActions(...[state.speechOk && button("Hear the word", "button button--outline", () => speak(word.text))].filter(Boolean));
  announce(`Break ${word.text} into its sounds. Tap them in order.`);
}

function startStep(index) {
  state.step = index;
  state.queue = makeQueue(index);
  state.index = 0;
  state.practise = new Set();
  renderSteps();
  showRound();
}

function finishStep() {
  const done = readDone();
  done.add(state.step);
  writeDone(done);
  renderSteps();
  const last = state.step === STEPS.length - 1;
  const look = [...state.practise];
  const review = look.length ? ` Worth another look: ${look.join(", ")}.` : " You were sure of every sound.";
  playEl.hidden = true;
  doneEl.hidden = false;
  $("soundDoneText").textContent = (last
    ? "All eight steps done. Replay any step to keep the sounds fresh."
    : `Step ${state.step + 1} done.`) + review;
  $("soundDoneNext").innerHTML = last ? 'Start again <span aria-hidden="true">→</span>' : 'Next step <span aria-hidden="true">→</span>';
  announce($("soundDoneText").textContent);
  $("soundDoneNext").focus();
}

stepsEl.addEventListener("click", (event) => {
  const el = event.target.closest(".step-button");
  if (el) startStep(Number(el.dataset.step));
});
$("soundDoneNext").addEventListener("click", () => startStep(state.step === STEPS.length - 1 ? 0 : state.step + 1));
$("soundDoneAgain").addEventListener("click", () => startStep(state.step));

(function init() {
  const done = readDone();
  const first = STEPS.findIndex((_, i) => !done.has(i));
  startStep(first === -1 ? 0 : first);
})();

const PATTERN_STORAGE_KEY = "education.pattern.steps.v1";
const PATTERN_ROUNDS = 5;

const SHAPES = [
  { glyph: "●", name: "circle" },
  { glyph: "■", name: "square" },
  { glyph: "▲", name: "triangle" },
  { glyph: "★", name: "star" },
  { glyph: "◆", name: "diamond" }
];
const TONES = [
  { id: "coral", name: "red" },
  { id: "blue", name: "blue" },
  { id: "green", name: "green" },
  { id: "yellow", name: "yellow" },
  { id: "purple", name: "purple" }
];

const $ = (id) => document.getElementById(id);
const stepPicker = $("stepPicker");
const playEl = $("patternPlay");
const stripEl = $("patternStrip");
const optionsEl = $("patternOptions");
const noteEl = $("patternNote");
const nextBtn = $("patternNext");
const doneEl = $("patternDone");
const statusEl = $("patternStatus");

const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const pick = (list) => list[Math.floor(Math.random() * list.length)];
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const num = (value) => ({ kind: "num", value, key: `n${value}`, label: String(value) });
const shape = (s, t) => ({
  kind: "shape", glyph: s.glyph, tone: t.id, key: `${s.name}-${t.id}`, label: `${t.name} ${s.name}`
});

// Three wrong options for a number answer. d is the usual gap.
function numberOptions(answer, d, extras = []) {
  const gap = Math.max(1, Math.abs(d));
  const pool = shuffle([answer + gap, answer - gap, answer + 1, answer - 1, answer + 2 * gap, answer + 2, answer + 10, answer - 2, ...extras])
    .filter((v) => v !== answer && v >= 0);
  const wrong = [...new Set(pool)];
  let fill = answer + 3;
  while (wrong.length < 3) {
    if (fill !== answer && !wrong.includes(fill)) wrong.push(fill);
    fill += 1;
  }
  return shuffle([num(answer), ...wrong.slice(0, 3).map(num)]);
}

function fromValues(values, rule, hint, d, extras) {
  const answer = values[values.length - 1];
  return {
    seq: values.slice(0, -1).map(num),
    answer: num(answer),
    options: numberOptions(answer, d, extras),
    rule,
    hint
  };
}

// Step 1: shapes and colours that repeat.
function genRepeats() {
  const len = pick([2, 3]);
  const shapes = shuffle(SHAPES).slice(0, len);
  const toneStart = rand(0, TONES.length - 1);
  const unit = shapes.map((s, i) => shape(s, TONES[(toneStart + i) % TONES.length]));
  const total = len * 2 + rand(1, len);
  const all = Array.from({ length: total }, (_, i) => unit[i % len]);
  const answer = all.pop();
  const others = unit.filter((t) => t.key !== answer.key);
  const wrong = [...others];
  while (wrong.length < 3) {
    const stray = shape(pick(SHAPES), pick(TONES));
    if (stray.key !== answer.key && !wrong.some((t) => t.key === stray.key)) wrong.push(stray);
  }
  const options = shuffle([answer, ...wrong.slice(0, 3)]);
  return {
    seq: all,
    answer,
    options,
    rule: `The pattern repeats: ${unit.map((t) => t.label).join(", then ")}, then it starts again.`,
    hint: "Find the part that repeats. Where does it start again?"
  };
}

// Step 2: counting on by 1, 2 or 3.
function genCountingOn() {
  const d = rand(1, 3);
  const start = rand(1, 12);
  const values = Array.from({ length: 6 }, (_, i) => start + i * d);
  return fromValues(values, `Each number goes up by ${d}.`, "Look at the gap between each pair of numbers.", d);
}

// Step 3: bigger skips, up or down.
function genSkips() {
  const d = pick([4, 5, 6, 10]);
  const down = Math.random() < 0.4;
  const start = down ? d * 5 + rand(1, 9) : rand(1, 20);
  const values = Array.from({ length: 6 }, (_, i) => (down ? start - i * d : start + i * d));
  return fromValues(values, `Each number goes ${down ? "down" : "up"} by ${d}.`, "Compare two numbers side by side. How far apart are they?", d);
}

// Step 4: doubling, tripling, halving.
function genGrowth() {
  const kind = pick(["double", "triple", "halve"]);
  let values;
  let rule;
  if (kind === "double") {
    const start = rand(1, 3);
    values = Array.from({ length: 6 }, (_, i) => start * 2 ** i);
    rule = "Each number is double the one before.";
  } else if (kind === "triple") {
    const start = rand(1, 2);
    values = Array.from({ length: 5 }, (_, i) => start * 3 ** i);
    rule = "Each number is three times the one before.";
  } else {
    const start = 32 * rand(1, 3);
    values = Array.from({ length: 6 }, (_, i) => start / 2 ** i);
    rule = "Each number is half of the one before.";
  }
  const answer = values[values.length - 1];
  const prev = values[values.length - 2];
  return fromValues(values, rule, "Is it adding, or is it multiplying? Try the first two numbers.", answer - prev, [prev + (prev - values[values.length - 3])]);
}

// Step 5: a two-step rule, such as +5 then -2.
function genTwoSteps() {
  const up = rand(2, 6);
  const second = pick([-1, -2, -3, rand(1, 5)]);
  const steps = [up, second === 0 ? 2 : second];
  const start = rand(5, 14);
  const values = [start];
  for (let i = 0; i < 6; i += 1) values.push(values[i] + steps[i % 2]);
  const ruleText = (n) => (n >= 0 ? `up ${n}` : `down ${-n}`);
  const last = values[values.length - 1];
  return fromValues(
    values,
    `The numbers go ${ruleText(steps[0])}, then ${ruleText(steps[1])}, again and again.`,
    "The gap is not always the same. Look at two gaps in a row.",
    steps[0],
    [last - steps[0] + steps[1]]
  );
}

// Step 6: two patterns taking turns.
function genTakingTurns() {
  const a = rand(1, 9);
  const b = rand(12, 40);
  const da = rand(1, 4);
  const db = rand(2, 6);
  const total = pick([7, 8]);
  const values = Array.from({ length: total }, (_, i) => (i % 2 === 0 ? a + (i / 2) * da : b + ((i - 1) / 2) * db));
  const answer = values[total - 1];
  const prev = values[total - 2];
  return fromValues(
    values,
    `Two patterns take turns. One goes up by ${da}. The other goes up by ${db}.`,
    "Read every other number. Do you see two patterns?",
    answer > prev ? 1 : db,
    [prev + (answer > prev ? da : db)]
  );
}

const STEPS = [
  { name: "Repeats", make: genRepeats },
  { name: "Counting on", make: genCountingOn },
  { name: "Skips", make: genSkips },
  { name: "Grow and shrink", make: genGrowth },
  { name: "Two steps", make: genTwoSteps },
  { name: "Taking turns", make: genTakingTurns }
];

const state = { step: 0, round: 0, puzzle: null, solved: false };

function readDone() {
  try {
    const raw = window.localStorage.getItem(PATTERN_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function writeDone(done) {
  try {
    window.localStorage.setItem(PATTERN_STORAGE_KEY, JSON.stringify([...done]));
  } catch {
    // Storage is optional; the game still works without it.
  }
}

function announce(message) {
  statusEl.textContent = "";
  window.requestAnimationFrame(() => { statusEl.textContent = message; });
}

function tokenEl(token, className) {
  const el = document.createElement("span");
  el.className = className;
  el.setAttribute("aria-hidden", "true");
  if (token.kind === "shape") {
    el.textContent = token.glyph;
    el.classList.add(`tone-${token.tone}`);
  } else {
    el.textContent = token.label;
  }
  return el;
}

function stripLabel(filled) {
  const shown = state.puzzle.seq.map((t) => t.label).join(", ");
  return filled ? `Pattern: ${shown}, ${state.puzzle.answer.label}.` : `Pattern: ${shown}, then a missing piece.`;
}

function renderSteps() {
  const done = readDone();
  stepPicker.innerHTML = "";
  STEPS.forEach((step, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "step-button";
    button.dataset.step = String(i);
    button.setAttribute("aria-pressed", String(i === state.step));
    const finished = done.has(i);
    button.textContent = `${i + 1}. ${step.name}${finished ? " ✓" : ""}`;
    button.setAttribute("aria-label", `Step ${i + 1}, ${step.name}${finished ? ", done" : ""}`);
    if (finished) button.classList.add("step-button--done");
    stepPicker.appendChild(button);
  });
  $("patternStepNumber").textContent = String(state.step + 1);
  $("patternStepTotal").textContent = String(STEPS.length);
}

function renderPuzzle() {
  const { puzzle } = state;
  stripEl.innerHTML = "";
  puzzle.seq.forEach((token) => stripEl.appendChild(tokenEl(token, "pattern-token")));
  const gap = document.createElement("span");
  gap.className = "pattern-token pattern-token--gap";
  gap.id = "patternGap";
  gap.setAttribute("aria-hidden", "true");
  gap.textContent = "?";
  stripEl.appendChild(gap);
  stripEl.setAttribute("aria-label", stripLabel(false));

  optionsEl.innerHTML = "";
  puzzle.options.forEach((option, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pattern-option";
    button.dataset.key = option.key;
    button.setAttribute("aria-label", `Option ${i + 1}: ${option.label}`);
    button.appendChild(tokenEl(option, "pattern-option__face"));
    optionsEl.appendChild(button);
  });
  $("patternProgress").textContent = `Pattern ${state.round + 1} of ${PATTERN_ROUNDS}`;
}

function setNote(text, mode) {
  noteEl.textContent = text;
  noteEl.className = "pattern-note" + (mode ? ` pattern-note--${mode}` : "");
}

function newPuzzle() {
  state.puzzle = STEPS[state.step].make();
  state.solved = false;
  nextBtn.hidden = true;
  nextBtn.innerHTML = state.round === PATTERN_ROUNDS - 1
    ? 'Finish step <span aria-hidden="true">→</span>'
    : 'Next pattern <span aria-hidden="true">→</span>';
  playEl.hidden = false;
  doneEl.hidden = true;
  renderPuzzle();
  setNote("Look at the pieces. What repeats, grows or shrinks?");
  announce(`${STEPS[state.step].name}, pattern ${state.round + 1} of ${PATTERN_ROUNDS}. ${stripLabel(false)}`);
}

function startStep(index) {
  state.step = index;
  state.round = 0;
  renderSteps();
  newPuzzle();
}

function choose(button) {
  if (state.solved || button.disabled) return;
  const { puzzle } = state;
  if (button.dataset.key === puzzle.answer.key) {
    state.solved = true;
    button.classList.add("pattern-option--right");
    optionsEl.querySelectorAll(".pattern-option").forEach((b) => { if (b !== button) b.disabled = true; });
    const gap = $("patternGap");
    gap.textContent = "";
    gap.classList.remove("pattern-token--gap");
    gap.appendChild(tokenEl(puzzle.answer, "pattern-token__face"));
    gap.classList.add("pattern-token--solved");
    stripEl.setAttribute("aria-label", stripLabel(true));
    setNote(`That's it. ${puzzle.rule}`, "right");
    nextBtn.hidden = false;
    nextBtn.focus();
    announce(`That's it. ${puzzle.rule}`);
  } else {
    button.disabled = true;
    button.classList.add("pattern-option--wrong");
    button.setAttribute("aria-label", `${button.getAttribute("aria-label")}, not this one`);
    setNote(`Not quite. ${puzzle.hint} Try another piece.`, "try");
    announce(`Not quite. ${puzzle.hint} Try another piece.`);
  }
}

function nextPattern() {
  if (!state.solved) return;
  if (state.round < PATTERN_ROUNDS - 1) {
    state.round += 1;
    newPuzzle();
    return;
  }
  const done = readDone();
  done.add(state.step);
  writeDone(done);
  renderSteps();
  const last = state.step === STEPS.length - 1;
  playEl.hidden = true;
  doneEl.hidden = false;
  $("patternDoneText").textContent = last
    ? "All six steps done. You spotted every kind of pattern here. Play any step again to keep it sharp."
    : `Step ${state.step + 1} done. You spotted ${PATTERN_ROUNDS} patterns. Ready for “${STEPS[state.step + 1].name}”?`;
  $("patternDoneNext").innerHTML = last
    ? 'Start again <span aria-hidden="true">→</span>'
    : 'Next step <span aria-hidden="true">→</span>';
  announce($("patternDoneText").textContent);
  $("patternDoneNext").focus();
}

stepPicker.addEventListener("click", (event) => {
  const button = event.target.closest(".step-button");
  if (button) startStep(Number(button.dataset.step));
});
optionsEl.addEventListener("click", (event) => {
  const button = event.target.closest(".pattern-option");
  if (button) choose(button);
});
nextBtn.addEventListener("click", nextPattern);
$("patternDoneNext").addEventListener("click", () => {
  startStep(state.step === STEPS.length - 1 ? 0 : state.step + 1);
});
$("patternDoneAgain").addEventListener("click", () => startStep(state.step));

(function init() {
  const done = readDone();
  const first = STEPS.findIndex((_, i) => !done.has(i));
  startStep(first === -1 ? 0 : first);
})();

const WORDLE_VALID = new Set([...WORDLE_ANSWERS, ...WORDLE_EXTRA]);
const WORDLE_STORAGE_KEY = "education.wordle.solved.v1";
const WORDLE_ARCHIVE_LENGTH = 30;
const WORDLE_START_DATE = Date.UTC(2024, 0, 1);
const DAY_MS = 24 * 60 * 60 * 1000;
const WORDLE_KEYS = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["enter", "z", "x", "c", "v", "b", "n", "m", "backspace"]
];
const KEY_STATE_RANK = { absent: 1, present: 2, correct: 3 };

const $ = (id) => document.getElementById(id);
const grid = $("wordleGrid");
const keyboard = $("wordleKeyboard");
const status = $("wordleStatus");
const resultPanel = $("wordleResult");
const resultText = $("wordleResultText");
const guessesLeftEl = $("wordleGuessesLeft");
const captionEl = $("wordleCaption");
const puzzleNumberEl = $("wordlePuzzleNumber");
const archivePanel = $("archivePanel");
const archiveGrid = $("archiveGrid");
const noticeEl = $("wordleNotice");
let noticeTimer = 0;

const state = {
  answerIndex: 0,
  answer: "",
  puzzleNumber: 0,
  guesses: [],
  current: "",
  keyStates: {},
  over: false,
  won: false
};

function readSolved() {
  try {
    const raw = window.localStorage.getItem(WORDLE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function writeSolved(solved) {
  try {
    window.localStorage.setItem(WORDLE_STORAGE_KEY, JSON.stringify([...solved]));
  } catch {
    // Storage is optional; the game still works without it.
  }
}

function todayIndex() {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.floor((today - WORDLE_START_DATE) / DAY_MS);
  const wrapped = ((days % WORDLE_ANSWERS.length) + WORDLE_ANSWERS.length) % WORDLE_ANSWERS.length;
  return wrapped;
}

function puzzleNumberFor(index) {
  return index + 1;
}

function evaluate(guess, answer) {
  const result = Array(5).fill("absent");
  const counts = {};
  for (let i = 0; i < 5; i += 1) {
    if (guess[i] !== answer[i]) counts[answer[i]] = (counts[answer[i]] || 0) + 1;
  }
  for (let i = 0; i < 5; i += 1) {
    if (guess[i] === answer[i]) result[i] = "correct";
  }
  for (let i = 0; i < 5; i += 1) {
    if (result[i] === "correct") continue;
    if (counts[guess[i]] > 0) {
      result[i] = "present";
      counts[guess[i]] -= 1;
    }
  }
  return result;
}

function loadPuzzle(index) {
  state.answerIndex = index;
  state.answer = WORDLE_ANSWERS[index];
  state.puzzleNumber = puzzleNumberFor(index);
  state.guesses = [];
  state.current = "";
  state.keyStates = {};
  state.over = false;
  state.won = false;
  puzzleNumberEl.textContent = String(state.puzzleNumber).padStart(3, "0");
  resultPanel.hidden = true;
  hideNotice();
  captionEl.textContent = "Type a word, or use the keyboard below.";
  status.textContent = `Puzzle ${state.puzzleNumber} loaded. Type your first guess.`;
  renderGrid();
  renderKeyboard();
  updateScoreboard();
  renderArchive();
}

function buildGrid() {
  grid.innerHTML = "";
  for (let row = 0; row < 6; row += 1) {
    const rowEl = document.createElement("div");
    rowEl.className = "wordle-row";
    rowEl.setAttribute("role", "row");
    for (let col = 0; col < 5; col += 1) {
      const tile = document.createElement("div");
      tile.className = "wordle-tile";
      tile.setAttribute("role", "gridcell");
      tile.addEventListener("animationend", () => tile.classList.remove("wordle-tile--pop"));
      rowEl.appendChild(tile);
    }
    grid.appendChild(rowEl);
  }
}

// Update one row in place, so tiles are never rebuilt or re-animated.
function paintRow(row) {
  const rowEl = grid.children[row];
  if (!rowEl) return;
  const guess = state.guesses[row];
  const letters = guess ? guess.word : row === state.guesses.length ? state.current : "";
  const scores = guess ? guess.scores : [];
  for (let col = 0; col < 5; col += 1) {
    const tile = rowEl.children[col];
    const letter = letters[col] || "";
    tile.textContent = letter;
    tile.className = "wordle-tile" + (tile.classList.contains("wordle-tile--pop") ? " wordle-tile--pop" : "");
    tile.removeAttribute("aria-label");
    if (letter) tile.classList.add("wordle-tile--filled");
    if (scores[col]) {
      tile.classList.add(`wordle-tile--${scores[col]}`);
      tile.setAttribute("aria-label", `${letter.toUpperCase()}, ${scores[col]}`);
    } else if (letter) {
      tile.setAttribute("aria-label", letter.toUpperCase());
    }
  }
}

function renderGrid() {
  if (grid.children.length !== 6) buildGrid();
  for (let row = 0; row < 6; row += 1) paintRow(row);
}

function buildKeyboard() {
  keyboard.innerHTML = "";
  WORDLE_KEYS.forEach((keys) => {
    const rowEl = document.createElement("div");
    rowEl.className = "wordle-key-row";
    keys.forEach((key) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "wordle-key";
      button.dataset.key = key;
      if (key === "enter") {
        button.classList.add("wordle-key--wide");
        button.textContent = "Enter";
        button.setAttribute("aria-label", "Enter, submit guess");
      } else if (key === "backspace") {
        button.classList.add("wordle-key--wide");
        button.textContent = "Del";
        button.setAttribute("aria-label", "Del, delete letter");
      } else {
        button.textContent = key;
        button.setAttribute("aria-label", `Letter ${key.toUpperCase()}`);
      }
      rowEl.appendChild(button);
    });
    keyboard.appendChild(rowEl);
  });
}

// Update key colours and labels in place, so keyboard focus stays on the key.
function renderKeyboard() {
  if (!keyboard.children.length) buildKeyboard();
  keyboard.querySelectorAll(".wordle-key").forEach((button) => {
    const key = button.dataset.key;
    if (key.length !== 1) return;
    button.classList.remove("wordle-key--absent", "wordle-key--present", "wordle-key--correct");
    const keyState = state.keyStates[key];
    if (keyState) button.classList.add(`wordle-key--${keyState}`);
    button.setAttribute("aria-label", keyState ? `Letter ${key.toUpperCase()}, ${keyState}` : `Letter ${key.toUpperCase()}`);
  });
}

function updateKeyStates(scores, guess) {
  for (let i = 0; i < 5; i += 1) {
    const letter = guess[i];
    const next = scores[i];
    const current = state.keyStates[letter];
    if (!current || KEY_STATE_RANK[next] > KEY_STATE_RANK[current]) state.keyStates[letter] = next;
  }
}

function updateScoreboard() {
  const left = 6 - state.guesses.length;
  guessesLeftEl.textContent = String(left);
  if (state.over) {
    guessesLeftEl.textContent = state.won ? "✓" : "0";
    captionEl.textContent = state.won
      ? `Solved in ${state.guesses.length} ${state.guesses.length === 1 ? "guess" : "guesses"}.`
      : `The word was “${state.answer.toUpperCase()}”.`;
  } else {
    captionEl.textContent = left === 1 ? "Last guess. Make it count." : "Type a word, or use the keyboard below.";
  }
}

function announce(message) {
  // Clear first so a repeated message is read again.
  status.textContent = "";
  window.requestAnimationFrame(() => { status.textContent = message; });
}

// A visible message under the grid, for a guess that cannot be played.
// Screen readers get the same words through the status region.
function showNotice(message) {
  noticeEl.textContent = message;
  noticeEl.hidden = false;
  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(hideNotice, 3000);
  const rowEl = grid.children[state.guesses.length];
  if (rowEl) {
    rowEl.classList.remove("wordle-row--shake");
    void rowEl.offsetWidth;
    rowEl.classList.add("wordle-row--shake");
  }
  announce(message);
}

function hideNotice() {
  window.clearTimeout(noticeTimer);
  noticeEl.hidden = true;
  noticeEl.textContent = "";
}

function submitGuess() {
  if (state.over) return;
  if (state.current.length < 5) {
    showNotice("Not enough letters. Each guess needs five letters.");
    return;
  }
  if (!WORDLE_VALID.has(state.current)) {
    showNotice(`“${state.current.toUpperCase()}” is not in the word list. Try another word.`);
    return;
  }
  const scores = evaluate(state.current, state.answer);
  state.guesses.push({ word: state.current, scores });
  updateKeyStates(scores, state.current);
  hideNotice();
  state.current = "";
  const solved = state.guesses[state.guesses.length - 1].word === state.answer;
  const exhausted = state.guesses.length === 6;

  if (solved || exhausted) {
    state.over = true;
    state.won = solved;
    const stored = readSolved();
    if (solved) {
      stored.add(state.puzzleNumber);
      writeSolved(stored);
    }
    resultText.textContent = solved
      ? `Nice work — ${state.answer.toUpperCase()} in ${state.guesses.length} ${state.guesses.length === 1 ? "guess" : "guesses"}.`
      : `Out of guesses. The word was ${state.answer.toUpperCase()}. Next one?`;
    resultPanel.hidden = false;
    announce(solved ? "Solved. The next game button is ready." : `The word was ${state.answer.toUpperCase()}. Try another puzzle.`);
    $("wordleResultNext").focus();
  } else {
    const left = 6 - state.guesses.length;
    const spoken = state.guesses[state.guesses.length - 1].scores
      .map((score, i) => `${state.guesses[state.guesses.length - 1].word[i].toUpperCase()} ${score}`).join(", ");
    announce(`${spoken}. ${left} ${left === 1 ? "guess" : "guesses"} left.`);
  }

  updateScoreboard();
  paintRow(state.guesses.length - 1);
  paintRow(state.guesses.length);
  renderKeyboard();
  renderArchive();
}

function addLetter(letter) {
  if (state.over || state.current.length >= 5) return;
  hideNotice();
  state.current += letter;
  const tile = grid.children[state.guesses.length].children[state.current.length - 1];
  tile.classList.add("wordle-tile--pop");
  paintRow(state.guesses.length);
}

function removeLetter() {
  if (state.over || !state.current.length) return;
  hideNotice();
  state.current = state.current.slice(0, -1);
  paintRow(state.guesses.length);
}

function handleKey(key) {
  if (key === "enter") submitGuess();
  else if (key === "backspace") removeLetter();
  else if (/^[a-z]$/.test(key)) addLetter(key);
}

function renderArchive() {
  const today = todayIndex();
  const solved = readSolved();
  archiveGrid.innerHTML = "";
  for (let offset = 0; offset < WORDLE_ARCHIVE_LENGTH; offset += 1) {
    const index = ((today - offset) % WORDLE_ANSWERS.length + WORDLE_ANSWERS.length) % WORDLE_ANSWERS.length;
    const number = puzzleNumberFor(index);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "archive-item";
    button.dataset.index = String(index);
    button.innerHTML = `${number}<small>${offset === 0 ? "today" : "puzzle"}</small>`;
    button.setAttribute("aria-label", `Puzzle ${number}${offset === 0 ? ", today's puzzle" : ""}${solved.has(number) ? ", solved" : ""}`);
    if (solved.has(number)) button.classList.add("archive-item--solved");
    if (index === state.answerIndex) button.classList.add("archive-item--current");
    if (index === state.answerIndex) button.setAttribute("aria-current", "true");
    archiveGrid.appendChild(button);
  }
}

function openArchive() {
  archivePanel.hidden = false;
  $("archiveToggle").setAttribute("aria-expanded", "true");
  $("closeArchive").focus();
}

function closeArchive() {
  archivePanel.hidden = true;
  $("archiveToggle").setAttribute("aria-expanded", "false");
  $("archiveToggle").focus();
}

function nextRandomPuzzle() {
  const total = WORDLE_ANSWERS.length;
  const today = todayIndex();
  const offset = 1 + Math.floor(Math.random() * (WORDLE_ARCHIVE_LENGTH - 1));
  let index = ((today - offset) % total + total) % total;
  if (index === state.answerIndex) index = (index + 1) % total;
  loadPuzzle(index);
}

function shareResult() {
  const gridRows = state.guesses.map((guess) => guess.scores.map((score) => {
    if (score === "correct") return "🟩";
    if (score === "present") return "🟨";
    return "⬛";
  }).join("")).join("\n");
  const attempts = state.won ? state.guesses.length : "X";
  const text = `Education Wordle ${state.puzzleNumber} ${attempts}/6\n\n${gridRows}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => announce("Result copied to clipboard."),
      () => announce("Could not copy the result. Select the grid and copy it manually.")
    );
  } else {
    announce("Clipboard is unavailable in this browser.");
  }
}

function init() {
  const index = todayIndex();
  loadPuzzle(index);
}

keyboard.addEventListener("click", (event) => {
  const button = event.target.closest(".wordle-key");
  if (!button) return;
  handleKey(button.dataset.key);
});

document.addEventListener("keydown", (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key.toLowerCase();
  const target = event.target;
  const onControl =
    target instanceof Element &&
    target.closest("a, button, input, textarea, select, [contenteditable='true']");
  // Enter activates a focused link or button (the on-screen keyboard, result
  // actions, archive items). Only page-level input submits a guess.
  if (key === "enter" && onControl) return;
  if (key === "enter" || key === "backspace" || /^[a-z]$/.test(key)) {
    event.preventDefault();
    handleKey(key);
  }
});

$("wordleNextGame").addEventListener("click", nextRandomPuzzle);
$("wordleResultNext").addEventListener("click", nextRandomPuzzle);
$("wordleShare").addEventListener("click", shareResult);
$("archiveToggle").addEventListener("click", () => {
  if (archivePanel.hidden) openArchive();
  else closeArchive();
});
$("closeArchive").addEventListener("click", closeArchive);
$("wordleToday").addEventListener("click", () => {
  loadPuzzle(todayIndex());
  updateScoreboard();
  closeArchive();
});
archiveGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".archive-item");
  if (!button) return;
  loadPuzzle(Number(button.dataset.index));
  updateScoreboard();
  closeArchive();
});

init();

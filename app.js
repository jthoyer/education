const state = { numbers: [], target: 0, remaining: [], expression: [], result: null, pendingOperator: null, history: [], round: 1 };
const $ = (id) => document.getElementById(id);
const game = $("game");
const pool = $("numberPool");
const targetEl = $("target");
const distance = $("distance");
const distanceCaption = $("distanceCaption");
const status = $("gameStatus");

function randomNumber() {
  const small = Math.floor(Math.random() * 10) + 1;
  const large = [25, 50, 75, 100][Math.floor(Math.random() * 4)];
  return Math.random() < 0.34 ? large : small;
}
function makeRound() {
  state.numbers = Array.from({ length: 6 }, randomNumber);
  state.target = Math.floor(Math.random() * 900) + 100;
  state.remaining = [...state.numbers];
  state.expression = []; state.result = null; state.pendingOperator = null; state.history = [];
  targetEl.textContent = state.target; $("roundNumber").textContent = String(state.round).padStart(2, "0");
  status.textContent = "Use the cards to work on paper, then reveal the answers.";
  render();
}
function openGame() { game.hidden = false; document.body.style.overflow = "hidden"; makeRound(); $("closeGame").focus(); }
function closeGame() { game.hidden = true; document.body.style.overflow = ""; }
function calculate(a, op, b) { if (op === "+") return a + b; if (op === "-") return a - b; if (op === "*") return a * b; return b === 0 || a % b !== 0 ? null : a / b; }
function snapshot() { state.history.push({ remaining: [...state.remaining], expression: [...state.expression], result: state.result, pendingOperator: state.pendingOperator }); }
function useNumber(value, index) {
  if (state.pendingOperator === null && state.result !== null) return;
  if (state.pendingOperator === null && state.expression.length > 0) return;
  snapshot();
  state.remaining.splice(index, 1);
  state.expression.push({ type: "number", value });
  if (state.result === null) state.result = value;
  else {
    const previous = state.result;
    const next = calculate(previous, state.pendingOperator, value);
    if (next === null || !Number.isFinite(next)) { restore(); status.textContent = "That division would leave a remainder. Try another route."; return; }
    state.result = Math.round(next * 100) / 100;
    state.pendingOperator = null;
  }
  render();
  status.textContent = state.remaining.length ? (state.pendingOperator ? "Choose the next number." : "Choose an operator.") : "All numbers used. See how close you got.";
}
function chooseOperator(op) {
  if (state.result === null || state.pendingOperator !== null || state.remaining.length === 0) return;
  snapshot(); state.pendingOperator = op; state.expression.push({ type: "operator", value: op }); render();
}
function restore() { const last = state.history.pop(); if (!last) return; state.remaining = last.remaining; state.expression = last.expression; state.result = last.result; state.pendingOperator = last.pendingOperator; render(); }
function render() {
  pool.innerHTML = "";
  state.numbers.forEach((num) => { const card = document.createElement("div"); card.className = `number-card ${num >= 25 ? "number-card--large" : "number-card--small"}`; card.textContent = num; card.setAttribute("aria-label", `${num >= 25 ? "Large" : "Small"} number ${num}`); card.setAttribute("role", "img"); pool.appendChild(card); });
  distance.textContent = "—";
  distanceCaption.textContent = "Solve it on paper, then reveal a few routes.";
}
function solvePuzzle() {
  const numbers = state.numbers;
  const states = Array.from({ length: 1 << numbers.length }, () => new Map());
  numbers.forEach((number, index) => states[1 << index].set(number, String(number)));
  for (let mask = 1; mask < states.length; mask += 1) {
    const current = states[mask];
    if (!current.size) continue;
    for (const [value, expr] of current) {
      for (let index = 0; index < numbers.length; index += 1) {
        if (mask & (1 << index)) continue;
        const nextMask = mask | (1 << index);
        const number = numbers[index];
        const operations = [
          ["+", value + number],
          ["−", value - number],
          ["×", value * number],
          ["÷", number !== 0 && value % number === 0 ? value / number : null]
        ];
        for (const [operator, nextValue] of operations) {
          if (nextValue === null || !Number.isInteger(nextValue) || Math.abs(nextValue) > 100000) continue;
          if (!states[nextMask].has(nextValue)) states[nextMask].set(nextValue, `(${expr} ${operator} ${number})`);
        }
      }
    }
  }
  const results = [...states[(1 << numbers.length) - 1]]
    .map(([value, expr]) => ({ value, expr, distance: Math.abs(state.target - value) }))
    .sort((a, b) => a.distance - b.distance || Math.abs(a.value) - Math.abs(b.value));
  const selected = [];
  const seen = new Set();
  for (const result of results) {
    if (seen.has(result.value)) continue;
    selected.push(result);
    seen.add(result.value);
    if (selected.length === 4) break;
  }
  return selected;
}
function getStrategyTip() {
  const large = state.numbers.filter(number => number >= 25);
  if (state.target >= 500) return "Scale: for a large target, build a backbone with multiplication, then adjust with addition or subtraction.";
  if (large.length >= 2) return "Flexibility: keep one large card or a small card unused until you know how much you need to adjust.";
  return "Divisibility: before dividing, look for pairs that make a whole number. Exact division can unlock a cleaner route.";
}
function renderAnswers() {
  const answers = solvePuzzle();
  const content = $("answersContent");
  if (!answers.length) {
    content.innerHTML = '<p class="no-answers">No complete route was found with whole-number division. Try a new puzzle.</p>';
  } else {
    content.innerHTML = answers.map((answer, index) => `<article class="answer-card ${index === 0 ? "answer-card--best" : ""}"><div><span class="answer-label">${index === 0 ? "Closest route" : `Alternative ${index}`}</span><strong>${answer.expr}</strong></div><span class="answer-result">${answer.value}<small>${answer.distance === 0 ? "exact" : `${answer.distance} away`}</small></span></article>`).join("");
  }
  $("strategyTip").textContent = getStrategyTip();
  $("answersPanel").hidden = false;
  status.textContent = "Answers are shown below. Compare the ideas behind each route.";
  $("closeAnswers").focus();
}
$("newRoundButton").addEventListener("click", () => { state.round += 1; makeRound(); });
$("refreshRoundButton").addEventListener("click", () => { state.round += 1; makeRound(); });
$("answersButton").addEventListener("click", renderAnswers);
$("closeAnswers").addEventListener("click", () => { $("answersPanel").hidden = true; $("answersButton").focus(); });
$("closeGame").addEventListener("click", closeGame);
["headerStart", "heroStart", "cardStart"].forEach(id => $(id).addEventListener("click", openGame));
document.addEventListener("keydown", event => { if (event.key === "Escape" && !game.hidden) closeGame(); });
makeRound();

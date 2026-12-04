const state = { numbers: [], target: 0, remaining: [], expression: [], result: null, pendingOperator: null, history: [], round: 1 };
const $ = (id) => document.getElementById(id);
const game = $("game");
const pool = $("numberPool");
const expression = $("expression");
const targetEl = $("target");
const currentResult = $("currentResult");
const usedCount = $("usedCount");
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
  status.textContent = "Pick a number to begin your equation.";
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
  state.remaining.forEach((num, index) => { const button = document.createElement("button"); button.className = `number-button ${num >= 25 ? "number-button--large" : "number-button--small"}`; button.textContent = num; button.setAttribute("aria-label", `Use ${num >= 25 ? "large" : "small"} number ${num}`); button.addEventListener("click", () => useNumber(num, index)); pool.appendChild(button); });
  expression.innerHTML = state.expression.length ? state.expression.map(token => token.type === "operator" ? `<span class="expression-op">${token.value === "*" ? "×" : token.value === "/" ? "÷" : token.value}</span>` : `<span class="expression-token">${token.value}</span>`).join("") : '<span class="expression-placeholder">Choose a number to begin</span>';
  currentResult.textContent = state.result === null ? "—" : state.result;
  usedCount.textContent = `${6 - state.remaining.length} of 6 used`;
  document.querySelectorAll(".operator").forEach(button => { button.disabled = state.result === null || state.pendingOperator !== null || state.remaining.length === 0; });
  $("undoButton").disabled = state.history.length === 0;
  if (state.remaining.length === 0 && state.result !== null) {
    const gap = Math.abs(state.target - state.result);
    distance.textContent = gap === 0 ? "Exact!" : gap;
    distanceCaption.textContent = gap === 0 ? "You hit the target. Beautifully done." : `${gap} away from ${state.target}. Every route teaches you something.`;
  } else { distance.textContent = "—"; distanceCaption.textContent = "Use all six numbers to see your score."; }
}
document.querySelectorAll(".operator").forEach(button => button.addEventListener("click", () => chooseOperator(button.dataset.op)));
$("undoButton").addEventListener("click", restore);
$("resetButton").addEventListener("click", () => { state.remaining = [...state.numbers]; state.expression = []; state.result = null; state.pendingOperator = null; state.history = []; status.textContent = "Round reset. Pick a number to begin."; render(); });
$("newRoundButton").addEventListener("click", () => { state.round += 1; makeRound(); });
$("closeGame").addEventListener("click", closeGame);
["headerStart", "heroStart", "cardStart"].forEach(id => $(id).addEventListener("click", openGame));
document.addEventListener("keydown", event => { if (event.key === "Escape" && !game.hidden) closeGame(); });
makeRound();

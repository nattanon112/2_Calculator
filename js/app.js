const display = document.querySelector("#display");
const keys = document.querySelector("#keys");
const operators = ["+", "-", "*", "/"];

const state = {
  entry: "0",
  stored: null,
  operator: null,
  fresh: true,
  error: false
};

function render() {
  display.textContent = state.entry;
}

function clearAll() {
  state.entry = "0";
  state.stored = null;
  state.operator = null;
  state.fresh = true;
  state.error = false;
}

function enterDigit(key) {
  if (state.fresh) {
    state.entry = key === "." ? "0." : key;
    state.fresh = false;
    return;
  }
  if (key === ".") {
    if (!state.entry.includes(".")) state.entry += ".";
  } else if (state.entry.replace(/\D/g, "").length < 15) {
    state.entry = state.entry === "0" ? key
      : state.entry === "-0" ? "-" + key : state.entry + key;
  }
}

function formatResult(value) {
  return String(Number(value.toPrecision(12)));
}

function chooseOperator(operator) {
  if (state.operator !== null && !state.fresh) {
    const result = calculate(state.stored, Number(state.entry), state.operator);
    state.entry = formatResult(result);
  }
  state.stored = Number(state.entry);
  state.operator = operator;
  state.fresh = true;
}

function equals() {
  if (state.operator === null || state.fresh) return;
  const result = calculate(state.stored, Number(state.entry), state.operator);
  state.entry = formatResult(result);
  state.stored = null;
  state.operator = null;
  state.fresh = true;
}

function negate() {
  if (state.fresh && state.operator !== null) {
    state.entry = "-0";
    state.fresh = false;
  } else {
    state.entry = state.entry.startsWith("-")
      ? state.entry.slice(1)
      : "-" + state.entry;
    state.fresh = false;
  }
}

function deleteLast() {
  if (state.fresh) return;
  state.entry = state.entry.slice(0, -1);
  if (state.entry === "" || state.entry === "-") state.entry = "0";
}

function handleKey(key) {
  if (state.error) clearAll();
  try {
    if (/^[0-9.]$/.test(key)) enterDigit(key);
    else if (operators.includes(key)) chooseOperator(key);
    else if (key === "=") equals();
    else if (key === "clear") clearAll();
    else if (key === "delete") deleteLast();
    else if (key === "negate") negate();
  } catch (error) {
    clearAll();
    state.entry = error.message;
    state.error = true;
  }
  render();
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-key]");
  if (button && keys.contains(button)) handleKey(button.dataset.key);
});

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  // Let focused buttons retain their native Enter/Space behavior.
  if (event.target instanceof HTMLButtonElement &&
      (event.key === "Enter" || event.key === " ")) return;
  const mapping = { Enter: "=", Backspace: "delete", Escape: "clear", x: "*", X: "*" };
  const key = mapping[event.key] ?? event.key;
  if (/^[0-9.]$/.test(key) || operators.includes(key) ||
      ["=", "clear", "delete"].includes(key)) {
    event.preventDefault();
    handleKey(key);
  }
});

render();

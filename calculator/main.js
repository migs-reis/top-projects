import { OPERATIONS, Calculator } from "./calculator.js";

const calculator = new Calculator()
// const expressionDiv = document.querySelector(".display__expression");
const displayNumDiv = document.querySelector(".display__number");
const calculatorButtons = document.querySelector(".calculator__buttons")

const ACTIONS = {
  clear: () => calculator.clear(),
  backspace: () => calculator.backspace(),
  "decimal-point": () => calculator.inputDecimalPoint(),
  equals: () => calculator.equals(),
};

// Keys that trigger an action. Digits and operators are matched separately.
const KEYBOARD_ACTIONS = {
  Enter: "equals",
  "=": "equals",
  Escape: "clear",
  Delete: "clear",
  Backspace: "backspace",
  ".": "decimal",
  ",": "decimal",
  "%": "percent",
};

function render() {
  displayNumDiv.textContent = calculator.displayNumber;
}

function handleClick(event) {
  const button = event.target;
  // if (!button) return;
  // console.log(button.dataset);

  const { digit, operator, action } = button.dataset;

  if (digit) calculator.inputDigit(digit);
  else if (operator) calculator.handleOperator(operator);
  else ACTIONS[action]();

  render();
}

function handleKeydown(event) {
  // Leave browser shortcuts such as Ctrl + - alone
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  const button = findButton(event.key);
  if (!button) return;

  event.preventDefault();
  button.click(); // Keyboard and mouse share one code path
}

function findButton(key) {
  if (/^\d$/.test(key)) return calculatorButtons.querySelector(`[data-digit="${key}"]`);
  if (key in OPERATIONS) return calculatorButtons.querySelector(`[data-operator="${key}"]`);
  if (key in KEYBOARD_ACTIONS) {
    return calculatorButtons.querySelector(`[data-action="${KEYBOARD_ACTIONS[key]}"]`);
  }
  return null;
}

calculatorButtons.addEventListener("click", handleClick);
document.addEventListener("keydown", handleKeydown);
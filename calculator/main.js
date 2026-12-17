const expressionDiv = document.querySelector(".display__expression");
const displayNumDiv = document.querySelector(".display__number");
const digitButtons = document.querySelectorAll(".digit");
const decimalPointButton = document.querySelector(".decimal-point");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector(".equals");
const clearButton = document.querySelector(".clear");
const backspaceButton = document.querySelector(".backspace");

let number1 = null;
let operator = "";
let number2 = null;
let waitingForNumber2 = false;
let shouldClearExpression = false;
let dividedByZero = false;

//===============================================================
// HELPER FUNCTIONS
//===============================================================

// Thousands separator formatting, e.g. 1000 => 1,000
function formatNumber(number) {
  number = String(number);
  // toLocaleString removes decimal numbers if it's more than 3
  if (number.includes(".")) {
    const [whole, decimal] = number.split(".");
    return `${Number(whole).toLocaleString("en-US")}.${decimal}`;
  }
  return Number(number).toLocaleString("en-US");
}

function unformatNumber(number) {
  return number.split(",").join("");
}

function getDisplayNumber() {
  return unformatNumber(displayNumDiv.textContent);
}

function setDisplayNumber(number) {
  if (number === null) {
    displayNumDiv.textContent = "Cannot divide by zero";
  } else {
    displayNumDiv.textContent = formatNumber(number);
  }
}

function canAddCharacter() {
  return getDisplayNumber().length < 15;
}

function checkBeforeInputting() {
  if (dividedByZero) {
    shouldClearExpression = true;
    enableButtons();
    dividedByZero = false;
  }
  if (shouldClearExpression) {
    expressionDiv.textContent = "";
    shouldClearExpression = false;
  }
  if (waitingForNumber2) {
    setDisplayNumber(0);
    waitingForNumber2 = false;
  }
  /* I put this after the above condition because the division by zero message
  exceeds the 15-character limit and this won't allow inputting a digit without
  resetting the display value first */
  if (!canAddCharacter()) {
    return true;
  }
}

function handleDivisionByZero() {
  setDisplayNumber(null);
  number1 = "";
  operator = "";
  number2 = "";
  // Disable operator, equals, and backspace buttons
  operatorButtons.forEach((button) => {
    button.disabled = true;
  });
  equalsButton.disabled = true;
  backspaceButton.disabled = true;
}

function enableButtons() {
  operatorButtons.forEach((button) => {
    button.disabled = false;
  });
  equalsButton.disabled = false;
  backspaceButton.disabled = false;
}

function round(number) {
  return (number * 100) / 100;
}

//=======================================================================
// MAIN FUNCTIONS
//=======================================================================

function inputDigit(digit) {
  // If true, means the character limit is reached so can't add more digit
  if (checkBeforeInputting()) {
    return;
  }
  if (getDisplayNumber() === "0") {
    setDisplayNumber(digit);
  } else {
    setDisplayNumber(getDisplayNumber() + digit);
  }
  // console.log("inputDigit: ", digit);
}

function inputDecimalPoint() {
  if (checkBeforeInputting()) {
    return;
  }
  if (!getDisplayNumber().includes(".")) {
    setDisplayNumber(getDisplayNumber() + ".");
  }
}

const add = (a, b) => a + b;

const subtract = (a, b) => a - b;

const multiply = (a, b) => a * b;

function divide(a, b) {
  if (b === 0) {
    dividedByZero = true;
    return null;
  }
  return a / b;
}

function operate(operator, a, b) {
  a = Number(a);
  b = Number(b);
  switch (operator) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "×":
      return multiply(a, b);
    case "÷":
      return divide(a, b);
  }
}

function handleOperator(localOperator) {
  if (waitingForNumber2) return;

  if (!number1) {
    number1 = getDisplayNumber();
  } else {
    number2 = getDisplayNumber();
    const result = operate(operator, number1, number2);
    if (result !== null) {
      number1 = round(result);
      // Clear number2 so that pressing an operator after a successful calculation won't run this conditional block
      number2 = null;
      setDisplayNumber(number1);
    } else {
      handleDivisionByZero();
    }
  }

  if (!dividedByZero) {
    expressionDiv.textContent = `${formatNumber(number1)} ${localOperator}`;
  }
  operator = localOperator;
  waitingForNumber2 = true;
  // So that when using the result of equals() for another operation, pressing a digit
  // won't clear the expression
  shouldClearExpression = false;
  // ----------------------------------------------------------------------------
}

function equals() {
  if (!number1 || waitingForNumber2) return;

  number2 = getDisplayNumber();
  expressionDiv.textContent = `${formatNumber(number1)} ${operator} ${formatNumber(number2)} =`;
  const result = operate(operator, number1, number2);
  console.log(result);
  if (result !== null) {
    number1 = null;
    operator = "";
    number2 = null;
    setDisplayNumber(round(result));
  } else {
    handleDivisionByZero();
  }
  shouldClearExpression = true;
  waitingForNumber2 = false;
}

function backspace() {
  if (getDisplayNumber().length === 1) {
    setDisplayNumber(0);
  } else {
    setDisplayNumber(getDisplayNumber().slice(0, -1));
  }
}

function clear() {
  number1 = "";
  operator = "";
  number2 = "";
  waitingForNumber2 = false;
  shouldClearExpression = false;
  dividedByZero = false;
  expressionDiv.textContent = "";
  setDisplayNumber(0);
}

//===========================================================================
// EVENT LISTENERS
//===========================================================================

digitButtons.forEach((button) => {
  button.addEventListener("click", () => {
    inputDigit(button.textContent);
  });
});

decimalPointButton.addEventListener("click", inputDecimalPoint);

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => handleOperator(button.textContent));
});

equalsButton.addEventListener("click", equals);

clearButton.addEventListener("click", clear);

backspaceButton.addEventListener("click", backspace);

// This is for selecting the calculator button that corresponds to a key press
// so i can add my active class to it
const keyToButtonMap = {
  Enter: document.querySelector(".equals"),
};

// Populate keyToButtonMap
document.querySelectorAll("button").forEach((button) => {
  keyToButtonMap[button.dataset.key] = button;
});

// Keyboard support and adding the active class to the corresponding calculator button
document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") {
    inputDigit(e.key);
  } else if (e.key === ".") {
    inputDecimalPoint();
  } else if (e.key === "+" && !dividedByZero) {
    handleOperator("+");
  } else if (e.key === "-" && !dividedByZero) {
    handleOperator("-");
  } else if (e.key === "*" && !dividedByZero) {
    handleOperator("×");
  } else if (e.key === "/" && !dividedByZero) {
    e.preventDefault();
    handleOperator("÷");
  } else if ((e.key === "Enter" || e.key === "=") && !dividedByZero) {
    if (e.key === "Enter") {
      e.preventDefault();
    }
    equals();
  } else if (e.key === "Escape") {
    clear();
  } else if (e.key === "Backspace" && !dividedByZero) {
    backspace();
  }

  const button = keyToButtonMap[e.key];
  if (button) {
    if (e.key === "=" || e.key === "Enter") {
      button.classList.add("equals-button-active");
    } else {
      button.classList.add("button-active");
    }
  }
  // console.log(e.key);
});

// Remove active class of button on keyup
document.addEventListener("keyup", (e) => {
  const button = keyToButtonMap[e.key];
  if (button) {
    if (e.key === "=" || e.key === "Enter") {
      button.classList.remove("equals-button-active");
    } else {
      button.classList.remove("button-active");
    }
  }
  // console.log("keyup:", e.key);
});

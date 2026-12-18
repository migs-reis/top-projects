const MAX_DIGITS = 15;
const ERROR_MESSAGE = "Error";

class Calculator {
  constructor() {
    this.clear();
  }

  clear() {
    this.displayExpression = "";
    this.displayNumber = "0";
    this.storedNumber = null;
    this.operator = null;
    this.isAwaitingInput = true;
    // this.hasDividedByZero = false;
  }

  add = (a, b) => a + b;

  subtract = (a, b) => a - b;

  multiply = (a, b) => a * b;

  divide = (a, b) => a / b;

  operate(operator, a, b) {
    a = Number(a);
    b = Number(b);
    switch (operator) {
      case "+":
        return this.add(a, b);
      case "-":
        return this.subtract(a, b);
      case "*":
        return this.multiply(a, b);
      case "/":
        return this.divide(a, b);
    }
  }

  inputDigit(digit) {
    this.#recoverFromError();

    if (this.isAwaitingInput) {
      this.displayNumber = digit;
      this.isAwaitingInput = false;
    } else if (this.displayNumber.length < MAX_DIGITS) {
      this.displayNumber += digit;
    }
  }

  inputDecimal() {
    this.#recoverFromError();

    
  }

  handleOperator(operator) {
    if (this.#hasError() || this.isAwaitingInput) return;

    if (!this.storedNumber) {
      this.storedNumber = this.displayNumber;
    } else {
      const result = operate(operator, this.storedNumber, this.displayNumber);
      this.storedNumber = this.#format(result);
      this.displayNumber = this.#format(result);
    }

    // this.displayExpression = `${this.storedNumber} + `;
    this.operator = operator;
    this.isAwaitingInput = true;
  }

  equals() {
    if (this.#hasError() || !this.storedNumber || this.isAwaitingInput)
      return;
    
    const result = operate(operator, this.storedNumber, this.displayNumber);
    this.storedNumber = null;
    this.displayNumber = this.#format(result);

    // this.displayExpression = `${}`
  }

  #format(number) {
    if (!Number.isFinite(number)) return ERROR_MESSAGE;
    return number;
  }

  #hasError() {
    return this.displayNumber = ERROR_MESSAGE;
  }

  #recoverFromError() {
    if (this.#hasError()) this.clear();
  }
}

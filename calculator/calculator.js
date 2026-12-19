const MAX_DIGITS = 15;
const ERROR_MESSAGE = "Error";
const OPERATIONS = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => a / b,
};

class Calculator {
  constructor() {
    this.clear();
  }

  clear() {
    this.displayExpression = "";
    this.displayNumber = "0";
    this.storedNumber = null;
    this.operator = "";
    this.isAwaitingInput = true;
    // this.hasDividedByZero = false;
  }

  operate(operator, a, b) {
    a = Number(a);
    b = Number(b);
    return OPERATIONS[operator](a, b);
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

  inputDecimalPoint() {
    this.#recoverFromError();

    if (this.isAwaitingInput) {
      this.displayNumber = "0.";
      this.isAwaitingInput = false;
    } else if (!this.displayNumber.includes(".")) {
      this.displayNumber += ".";
    }
  }

  handleOperator(operator) {
    if (this.#hasError()) return;

    if (!this.storedNumber) {
      this.storedNumber = this.displayNumber;
      // don't put this as a guard clause because you won't be able to change the operation
    } else if (!this.isAwaitingInput) {
      const result = this.operate(
        this.operator,
        this.storedNumber,
        this.displayNumber,
      );
      this.displayNumber = this.#format(result);
      this.storedNumber = this.#format(result);
    }

    // this.displayExpression = `${this.storedNumber} + `;
    this.operator = operator;
    this.isAwaitingInput = true;
  }

  equals() {
    if (this.#hasError() || !this.storedNumber || this.isAwaitingInput) return;

    const result = this.operate(
      this.operator,
      this.storedNumber,
      this.displayNumber,
    );
    this.displayNumber = this.#format(result);
    this.storedNumber = null;
    this.operator = "";
    this.isAwaitingInput = true;

    // this.displayExpression = `${}`
  }

  backspace() {
    if (this.#hasError()) {
      this.clear();
      return;
    }
    if (this.isAwaitingInput) return;

    if (this.displayNumber.length > 1) {
      this.displayNumber = this.displayNumber.slice(0, -1);
    } else {
      this.displayNumber = "0";
    }
  }

  #format(number) {
    if (!Number.isFinite(number)) return ERROR_MESSAGE;
    return number;
  }

  #hasError() {
    return this.displayNumber === ERROR_MESSAGE;
  }

  #recoverFromError() {
    if (this.#hasError()) this.clear();
  }
}

export { OPERATIONS, Calculator };

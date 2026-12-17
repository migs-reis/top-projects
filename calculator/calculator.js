class Calculator {
  constructor() {
    this.clear();
  }

  clear() {
    this.displayExpression = "";
    this.displayNumber = "0";
    this.storedNumber = null
    this.operator = null;
  }

  add = (a, b) => a + b;

  subtract = (a, b) => a - b;

  multiply = (a, b) => a * b;

  divide(a, b) {
    if (b === 0) {
      this.dividedByZero = true;
      return null;
    }
    return a / b;
  }

  
}

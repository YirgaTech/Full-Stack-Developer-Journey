// ===================================
// 1. SELECT ELEMENTS
// ===================================

const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let previousInput = null;
let operator = null;
let shouldResetDisplay = false;


// ===================================
// 2. UPDATE DISPLAY
// ===================================

function updateDisplay() {
  display.value = currentInput;
}


// ===================================
// 3. INPUT NUMBERS
// ===================================

function inputNumber(number) {
  if (currentInput === "Error") {
    currentInput = "0";
  }

  if (shouldResetDisplay) {
    currentInput = number;
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  if (currentInput === "0") {
    currentInput = number;
  } else if (currentInput.length < 15) {
    currentInput += number;
  }

  updateDisplay();
}


// ===================================
// 4. INPUT DECIMAL
// ===================================

function inputDecimal() {
  if (currentInput === "Error") {
    currentInput = "0";
  }

  if (shouldResetDisplay) {
    currentInput = "0";
    shouldResetDisplay = false;
  }

  if (!currentInput.includes(".")) {
    currentInput += ".";
  }

  updateDisplay();
}


// ===================================
// 5. SELECT OPERATOR
// ===================================

function chooseOperator(selectedOperator) {
  if (currentInput === "Error") return;

  if (operator && !shouldResetDisplay) {
    calculate();
  }

  previousInput = currentInput;
  operator = selectedOperator;
  shouldResetDisplay = true;
}


// ===================================
// 6. CALCULATE RESULT
// ===================================

function calculate() {
  if (
    operator === null ||
    previousInput === null ||
    shouldResetDisplay
  ) {
    return;
  }

  const firstNumber = Number(previousInput);
  const secondNumber = Number(currentInput);

  let result;

  switch (operator) {
    case "+":
      result = firstNumber + secondNumber;
      break;

    case "-":
      result = firstNumber - secondNumber;
      break;

    case "*":
      result = firstNumber * secondNumber;
      break;

    case "/":
      if (secondNumber === 0) {
        currentInput = "Error";
        previousInput = null;
        operator = null;
        shouldResetDisplay = true;
        updateDisplay();
        return;
      }

      result = firstNumber / secondNumber;
      break;

    default:
      return;
  }

  if (!Number.isFinite(result)) {
    currentInput = "Error";
  } else {
    currentInput = String(
      Number.parseFloat(result.toPrecision(12))
    );
  }

  previousInput = null;
  operator = null;
  shouldResetDisplay = true;

  updateDisplay();
}


// ===================================
// 7. CLEAR CALCULATOR
// ===================================

function clearCalculator() {
  currentInput = "0";
  previousInput = null;
  operator = null;
  shouldResetDisplay = false;

  updateDisplay();
}


// ===================================
// 8. DELETE LAST CHARACTER
// ===================================

function deleteNumber() {
  if (currentInput === "Error" || shouldResetDisplay) {
    clearCalculator();
    return;
  }

  currentInput = currentInput.slice(0, -1);

  if (currentInput === "" || currentInput === "-") {
    currentInput = "0";
  }

  updateDisplay();
}


// ===================================
// 9. BUTTON EVENT DELEGATION
// ===================================

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) return;

  const value = button.dataset.value;
  const action = button.dataset.action;

  if (action === "clear") {
    clearCalculator();
  } else if (action === "delete") {
    deleteNumber();
  } else if (action === "calculate") {
    calculate();
  } else if (value !== undefined) {
    if (/^\d$/.test(value)) {
      inputNumber(value);
    } else if (value === ".") {
      inputDecimal();
    } else {
      chooseOperator(value);
    }
  }
});


// ===================================
// 10. INITIAL DISPLAY
// ===================================

updateDisplay();
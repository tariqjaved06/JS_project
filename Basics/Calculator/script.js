function calculate(firstExp, operator, secondExp) {
  switch (operator) {
    case "+":
      return firstExp + secondExp;
    case "-":
      return firstExp - secondExp;
    case "*":
      return firstExp * secondExp;
    case "/":
      return firstExp / secondExp;
    case "%":
      return firstExp % secondExp;
  }
}

const display = document.getElementById("display");
const expression = document.getElementById("expression");

let previousValue = null;
let currentOperator = null;
// Tracks whether the user has typed a new number since the last operator click.
// Prevents back-to-back operator clicks (e.g. "5 * +") from silently
// running calculate() against a leftover "0".
let awaitingNextNumber = false;

document.querySelector(".buttons").addEventListener("click", (e) => {
  if (!e.target.matches(".btn")) return;
  const { action, value } = e.target.dataset;

  switch (action) {
    // AC button — reset everything, including calculation state
    case "clear":
      display.textContent = "0";
      expression.textContent = "";
      previousValue = null;
      currentOperator = null;
      awaitingNextNumber = false;
      break;

    // Operator button (+ - * / %)
    case "operator": {
      // If the user clicks an operator right after another operator
      // (no new number typed in between), just swap the pending operator
      // instead of running calculate() against the reset "0".
      if (awaitingNextNumber) {
        currentOperator = value;
        expression.textContent = previousValue + " " + currentOperator;
        break;
      }

      const current = Number(display.textContent);

      if (previousValue !== null && currentOperator) {
        previousValue = calculate(previousValue, currentOperator, current);
        display.textContent = cleanNumber(previousValue);
      } else {
        previousValue = current;
      }

      currentOperator = value;
      expression.textContent = previousValue + " " + currentOperator;
      display.textContent = "0";
      awaitingNextNumber = true;
      break;
    }

    // Equals — compute the result
    case "equals": {
      // Nothing to compute if no operator has been set yet
      if (currentOperator === null) break;

      const current = Number(display.textContent);
      const result = calculate(previousValue, currentOperator, current);

      expression.textContent =
        previousValue + " " + currentOperator + " " + current + " =";
      display.textContent = cleanNumber(result);

      previousValue = null;
      currentOperator = null;
      awaitingNextNumber = false;
      break;
    }

    // Delete — remove last character
    case "delete":
      display.textContent = display.textContent.slice(0, -1);
      if (display.textContent === "") {
        display.textContent = "0";
      }
      break;

    // No data-action = it's a number button
    default:
      if (display.textContent === "0" || awaitingNextNumber) {
        display.textContent = value;
      } else {
        display.textContent += value;
      }
      awaitingNextNumber = false;
      break;
  }
});

function cleanNumber(num) {
  return parseFloat(num.toFixed(10));
}
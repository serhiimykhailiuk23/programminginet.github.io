const resultDisplay = document.getElementById("result");
const expressionDisplay = document.getElementById("expression");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let firstOperand = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
    resultDisplay.textContent = currentInput;
}

function enterNumber(number) {
    if (shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else if (currentInput === "0") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

function enterDecimal() {
    if (shouldResetDisplay) {
        currentInput = "0";
        shouldResetDisplay = false;
    }

    if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

function changeSign() {
    if (currentInput !== "0") {
        currentInput = currentInput.startsWith("-")
            ? currentInput.slice(1)
            : "-" + currentInput;
    }

    updateDisplay();
}

function backspace() {
    if (shouldResetDisplay) {
        return;
    }

    currentInput = currentInput.slice(0, -1);

    if (currentInput === "" || currentInput === "-") {
        currentInput = "0";
    }

    updateDisplay();
}

function clearCalculator() {
    currentInput = "0";
    firstOperand = null;
    operator = null;
    shouldResetDisplay = false;

    expressionDisplay.textContent = "";
    updateDisplay();
}

function calculate(a, b, operation) {
    switch (operation) {
        case "add":
            return a + b;

        case "subtract":
            return a - b;

        case "multiply":
            return a * b;

        case "divide":
            if (b === 0) {
                return null;
            }
            return a / b;

        default:
            return null;
    }
}

function selectOperation(operation) {
    const inputValue = Number(currentInput);

    if (operator !== null && !shouldResetDisplay) {
        const result = calculate(
            firstOperand,
            inputValue,
            operator
        );

        if (result === null) {
            currentInput = "Error";
            expressionDisplay.textContent = "Division by zero";
            firstOperand = null;
            operator = null;
            shouldResetDisplay = true;
            updateDisplay();
            return;
        }

        firstOperand = result;
        currentInput = String(result);
    } else {
        firstOperand = inputValue;
    }

    operator = operation;
    shouldResetDisplay = true;

    expressionDisplay.textContent =
        firstOperand + " " + getOperatorSymbol(operation);

    updateDisplay();
}

function getOperatorSymbol(operation) {
    const symbols = {
        add: "+",
        subtract: "−",
        multiply: "×",
        divide: "÷"
    };

    return symbols[operation];
}

function calculateResult() {
    if (operator === null || shouldResetDisplay) {
        return;
    }

    const secondOperand = Number(currentInput);
    const firstValue = firstOperand;
    const selectedOperator = operator;

    const result = calculate(
        firstValue,
        secondOperand,
        selectedOperator
    );

    if (result === null) {
        currentInput = "Error";
        expressionDisplay.textContent = "Division by zero";
    } else {
        const formattedResult = Number(result.toPrecision(12));

        expressionDisplay.textContent =
            firstValue + " " +
            getOperatorSymbol(selectedOperator) + " " +
            secondOperand + " =";

        currentInput = String(formattedResult);
    }

    firstOperand = null;
    operator = null;
    shouldResetDisplay = true;

    updateDisplay();
}

buttons.addEventListener("click", function (event) {
    const button = event.target;

    if (button.tagName !== "BUTTON") {
        return;
    }

    if (button.dataset.number !== undefined) {
        enterNumber(button.dataset.number);
    }

    if (button.dataset.operation !== undefined) {
        selectOperation(button.dataset.operation);
    }

    switch (button.dataset.action) {
        case "decimal":
            enterDecimal();
            break;

        case "sign":
            changeSign();
            break;

        case "backspace":
            backspace();
            break;

        case "clear":
            clearCalculator();
            break;

        case "equals":
            calculateResult();
            break;
    }
});

updateDisplay();

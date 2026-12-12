const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");

const buttons = document.querySelectorAll("button");

let expression = "";

function updateDisplay() {
    expressionDisplay.textContent = expression;
    resultDisplay.textContent = expression || "0";
}

function calculate() {

    if (!expression) return;
    try {
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        let answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid calculation");
        }

        expressionDisplay.textContent = expression;
        resultDisplay.textContent = Number(
            answer.toPrecision(12)
        );

        expression = String(
            Number(answer.toPrecision(12))
        );
    } 
        catch {
        resultDisplay.textContent = "Error";
        expression = "";
    }
}

function handleInput(value) {
     if (value === "clear") {
        expression = "";
        updateDisplay();
    }

    else if (value === "delete") {
        expression = expression.slice(0, -1);
        updateDisplay();
    }

    else if (value === "calculate") {
        calculate();
    }

    else if (value === "sign") {
        const match = expression.match(/(\d*\.?\d+)$/);

        if (match) {
            const number = match[0];
            const start = expression.length - number.length;

            if (expression[start - 1] === "-") {
                expression =
                    expression.slice(0, start - 1) + number;
        } 
            else {
                expression =
                    expression.slice(0, start) + "-" + number;
            }
        }

        updateDisplay();

    }

    else if (value === "percent") {
        const match = expression.match(/(\d*\.?\d+)$/);

        if (match) {
            const number = match[0];
            const percentage = Number(number) / 100;

            expression =
                expression.slice(0, -number.length) +
                percentage;
        }

        updateDisplay();

    }

    else {
        expression += value;
        updateDisplay();
    }
}

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const action = button.dataset.action;
        const value = button.dataset.value;

        handleInput(action || value);

    });

});

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        handleInput(key);
    }

    else if (["+", "-", "*", "/", "(", ")"].includes(key)) {
        handleInput(key);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleInput("calculate");
    }

    else if (key === "Backspace") {
        handleInput("delete");
    }

    else if (key === "Escape") {
        handleInput("clear");
    }

    else if (key === "%") {
        handleInput("percent");
    }

});
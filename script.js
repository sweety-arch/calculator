let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let currentValue = "";
let previousValue = "";
let operator = "";
let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.innerText;

        if (value === "C") {
            clearDisplay();
        } 
        else if (value === "=") {
            calculate();
        } 
        else if (isOperator(value)) {
            handleOperator(value);
        } 
        else {
            appendNumber(value);
        }
    });
});

function isOperator(value) {
    return ["+", "-", "*", "/"].includes(value);
}

function appendNumber(value) {
    currentValue += value;
    display.value = expression + currentValue;
}

function handleOperator(value) {
    if (currentValue === "") return;

    operator = value;
    previousValue = currentValue;

    expression = previousValue + " " + operator + " ";
    display.value = expression;

    currentValue = "";
}

function calculate() {
    if (previousValue === "" || currentValue === "" || operator === "") return;

    let num1 = parseFloat(previousValue);
    let num2 = parseFloat(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num2 !== 0 ? num1 / num2 : "Error";
            break;
    }

    display.value = expression + currentValue + " = " + result;

    // Reset for next calculation
    currentValue = result.toString();
    previousValue = "";
    operator = "";
    expression = "";
}

function clearDisplay() {
    currentValue = "";
    previousValue = "";
    operator = "";
    expression = "";
    display.value = "";
}

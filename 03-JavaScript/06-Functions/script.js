// ===================================
// 1. FUNCTION DECLARATION
// GREETING FUNCTION
// ===================================

function greetUser(name) {
    return `Hello, ${name}! Welcome to JavaScript Functions.`;
}

document.getElementById("greetingButton").addEventListener("click", function () {

    const name = document.getElementById("nameInput").value.trim();

    if (!name) {
        showResult("greetingResult", "Please enter your name.");
        return;
    }

    showResult("greetingResult", greetUser(name));

});


// ===================================
// 2. FUNCTION EXPRESSION
// CALCULATOR
// ===================================

const calculator = function (a, b, operation) {

    switch (operation) {
        case "add":
            return a + b;

        case "subtract":
            return a - b;

        case "multiply":
            return a * b;

        case "divide":
            return b === 0 ? "Cannot divide by zero." : a / b;

        default:
            return "Invalid operation.";
    }
};

document.querySelectorAll("[data-operation]").forEach(function (button) {

    button.addEventListener("click", function () {

        const first = document.getElementById("firstNumber").value;
        const second = document.getElementById("secondNumber").value;

        if (first.trim() === "" || second.trim() === "") {
            showResult("calculatorResult", "Please enter both numbers.");
            return;
        }

        const a = Number(first);
        const b = Number(second);

        const operation = button.dataset.operation;

        const result = calculator(a, b, operation);

        showResult("calculatorResult", `Result: ${result}`);

    });

});


// ===================================
// 3. ARROW FUNCTION
// EVEN OR ODD
// ===================================

const checkEvenOdd = number =>
    number % 2 === 0 ? "Even Number" : "Odd Number";

document.getElementById("evenOddButton").addEventListener("click", function () {

    const input = document.getElementById("evenOddInput").value;

    const number = Number(input);

    if (input.trim() === "" || !Number.isInteger(number)) {
        showResult("evenOddResult", "Please enter a valid whole number.");
        return;
    }

    showResult("evenOddResult", checkEvenOdd(number));

});


// ===================================
// 4. RETURN STATEMENT
// FIND LARGEST NUMBER
// ===================================

function findLargest(a, b, c) {
    return Math.max(a, b, c);
}

document.getElementById("largestButton").addEventListener("click", function () {

    const inputs = [
        document.getElementById("numberOne").value,
        document.getElementById("numberTwo").value,
        document.getElementById("numberThree").value
    ];

    if (inputs.some(value => value.trim() === "")) {
        showResult("largestResult", "Please enter all three numbers.");
        return;
    }

    const [a, b, c] = inputs.map(Number);

    showResult("largestResult", `Largest number: ${findLargest(a, b, c)}`);

});


// ===================================
// 5. DEFAULT PARAMETERS
// GREETING
// ===================================

function welcomeUser(name = "Guest") {
    return `Welcome, ${name}!`;
}

document.getElementById("defaultButton").addEventListener("click", function () {

    const name = document.getElementById("defaultName").value.trim();

    showResult("defaultResult", welcomeUser(name || undefined));

});


// ===================================
// 6. CALLBACK FUNCTION
// ===================================

function performCalculation(a, b, callback) {
    return callback(a, b);
}

function addNumbers(a, b) {
    return a + b;
}

document.getElementById("callbackButton").addEventListener("click", function () {

    const first = document.getElementById("callbackFirst").value;
    const second = document.getElementById("callbackSecond").value;

    if (first.trim() === "" || second.trim() === "") {
        showResult("callbackResult", "Please enter both numbers.");
        return;
    }

    const result = performCalculation(
        Number(first),
        Number(second),
        addNumbers
    );

    showResult("callbackResult", `Callback result: ${result}`);

});


// ===================================
// 7. TEMPERATURE CONVERSION
// CELSIUS TO FAHRENHEIT
// ===================================

const convertTemperature = celsius => (celsius * 9 / 5) + 32;

document.getElementById("convertButton").addEventListener("click", function () {

    const input = document.getElementById("celsiusInput").value;

    if (input.trim() === "" || !Number.isFinite(Number(input))) {
        showResult("convertResult", "Please enter a valid temperature.");
        return;
    }

    const celsius = Number(input);

    const fahrenheit = convertTemperature(celsius);

    showResult(
        "convertResult",
        `${celsius}°C = ${fahrenheit.toFixed(2)}°F`
    );

});


// ===================================
// 8. ANONYMOUS FUNCTION
// ===================================

const showMessage = function () {
    console.log("This is an anonymous function.");
};

showMessage();


// ===================================
// 9. IIFE
// IMMEDIATELY INVOKED FUNCTION
// ===================================

(function () {
    console.log("IIFE executed immediately!");
})();


// ===================================
// 10. GLOBAL AND LOCAL SCOPE
// ===================================

const applicationName = "JavaScript Functions";

function showApplication() {

    const localMessage = "This variable exists inside this function.";

    console.log(applicationName);
    console.log(localMessage);

}

showApplication();


// ===================================
// 11. REUSABLE DISPLAY FUNCTION
// ===================================

function showResult(elementId, message) {

    document.getElementById(elementId).textContent = message;

}


// ===================================
// 12. RESET ALL
// ===================================

document.getElementById("resetButton").addEventListener("click", function () {

    document.querySelectorAll("input").forEach(function (input) {
        input.value = "";
    });

    document.querySelectorAll(".result").forEach(function (result) {
        result.textContent = "";
    });

    document.getElementById("status").textContent =
        "Try the function examples above.";

    console.log("All function examples reset.");

});
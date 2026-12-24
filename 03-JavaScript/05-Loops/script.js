// ===================================
// 1. FOR LOOP
// PRINT NUMBERS FROM 1 TO 100
// ===================================

document.getElementById("forButton").addEventListener("click", function () {

    let numbers = [];

    for (let i = 1; i <= 100; i++) {
        numbers.push(i);
    }

    document.getElementById("forResult").textContent =
        numbers.join(", ");

    console.log("For Loop:", numbers);
});


// ===================================
// 2. WHILE LOOP
// FIND EVEN AND ODD NUMBERS
// ===================================

document.getElementById("whileButton").addEventListener("click", function () {

    let number = 1;
    let evenNumbers = [];
    let oddNumbers = [];

    while (number <= 20) {

        if (number % 2 === 0) {
            evenNumbers.push(number);
        } else {
            oddNumbers.push(number);
        }

        number++;
    }

    document.getElementById("whileResult").textContent =
        `Even: ${evenNumbers.join(", ")}\nOdd: ${oddNumbers.join(", ")}`;

    console.log("Even Numbers:", evenNumbers);
    console.log("Odd Numbers:", oddNumbers);
});


// ===================================
// 3. DO...WHILE LOOP
// CALCULATE SUM FROM 1 TO 10
// ===================================

document.getElementById("doWhileButton").addEventListener("click", function () {

    let number = 1;
    let sum = 0;

    do {
        sum += number;
        number++;
    } while (number <= 10);

    document.getElementById("doWhileResult").textContent =
        `Sum of numbers from 1 to 10: ${sum}`;

    console.log("Total Sum:", sum);
});


// ===================================
// 4. FOR...OF LOOP
// LOOP THROUGH AN ARRAY
// ===================================

document.getElementById("forOfButton").addEventListener("click", function () {

    const technologies = [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "MongoDB"
    ];

    let result = "";

    for (const technology of technologies) {
        result += technology + "\n";
    }

    document.getElementById("forOfResult").textContent = result;

    console.log("Technologies:", technologies);
});


// ===================================
// 5. FOR...IN LOOP
// LOOP THROUGH AN OBJECT
// ===================================

document.getElementById("forInButton").addEventListener("click", function () {

    const developer = {
        name: "Yirgalem",
        profession: "Full-Stack Developer",
        country: "Ethiopia",
        goal: "Build professional web applications"
    };

    let result = "";

    for (const key in developer) {
        result += `${key}: ${developer[key]}\n`;
    }

    document.getElementById("forInResult").textContent = result;

    console.log("Developer:", developer);
});


// ===================================
// 6. BREAK STATEMENT
// STOP THE LOOP
// ===================================

document.getElementById("breakButton").addEventListener("click", function () {

    let result = "";

    for (let i = 1; i <= 10; i++) {

        if (i === 6) {
            break;
        }

        result += i + " ";
    }

    document.getElementById("controlResult").textContent =
        `Break example: ${result}`;

    console.log("Break Example:", result);
});


// ===================================
// 7. CONTINUE STATEMENT
// SKIP EVEN NUMBERS
// ===================================

document.getElementById("continueButton").addEventListener("click", function () {

    let result = "";

    for (let i = 1; i <= 10; i++) {

        if (i % 2 === 0) {
            continue;
        }

        result += i + " ";
    }

    document.getElementById("controlResult").textContent =
        `Continue example (odd numbers): ${result}`;

    console.log("Continue Example:", result);
});


// ===================================
// 8. NESTED LOOPS
// MULTIPLICATION TABLE
// ===================================

document.getElementById("nestedButton").addEventListener("click", function () {

    let result = "";

    for (let i = 1; i <= 5; i++) {

        for (let j = 1; j <= 5; j++) {

            result += `${i} × ${j} = ${i * j}\n`;

        }

        result += "\n";
    }

    document.getElementById("nestedResult").textContent = result;

    console.log("Multiplication Table Generated");
});


// ===================================
// 9. FACTORIAL CALCULATOR
// ===================================

document.getElementById("factorialButton").addEventListener("click", function () {

    const input = document.getElementById("factorialInput");

    const resultElement = document.getElementById("factorialResult");

    const value = input.value;

    const number = Number(value);

    if (
        value.trim() === "" ||
        !Number.isInteger(number) ||
        number < 0 ||
        number > 18
    ) {
        resultElement.textContent =
            "Please enter a whole number between 0 and 18.";

        return;
    }

    let factorial = 1;

    for (let i = 1; i <= number; i++) {
        factorial *= i;
    }

    resultElement.textContent =
        `${number}! = ${factorial}`;

    console.log("Factorial:", factorial);
});


// ===================================
// 10. RESET ALL RESULTS
// ===================================

document.getElementById("resetButton").addEventListener("click", function () {

    const resultIds = [
        "forResult",
        "whileResult",
        "doWhileResult",
        "forOfResult",
        "forInResult",
        "controlResult",
        "nestedResult",
        "factorialResult"
    ];

    resultIds.forEach(function (id) {
        document.getElementById(id).textContent = "";
    });

    document.getElementById("factorialInput").value = "";

    document.getElementById("status").textContent =
        "Choose an example to get started.";

    console.log("All loop examples reset.");
});
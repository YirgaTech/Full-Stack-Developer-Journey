// ===================================
// 1. ARITHMETIC OPERATORS
// ===================================

let a = 10;
let b = 3;

let addition = a + b;
let subtraction = a - b;
let multiplication = a * b;
let division = a / b;
let modulus = a % b;
let exponentiation = a ** b;

console.log("Arithmetic Operators:");
console.log("Addition:", addition);
console.log("Subtraction:", subtraction);
console.log("Multiplication:", multiplication);
console.log("Division:", division);
console.log("Modulus:", modulus);
console.log("Exponentiation:", exponentiation);


// ===================================
// 2. ASSIGNMENT OPERATORS
// ===================================

let score = 10;

score += 5;
console.log("After += 5:", score);

score -= 3;
console.log("After -= 3:", score);

score *= 2;
console.log("After *= 2:", score);

score /= 4;
console.log("After /= 4:", score);


// ===================================
// 3. COMPARISON OPERATORS
// ===================================

let x = 10;
let y = "10";

console.log("Comparison Operators:");

console.log("x == y:", x == y);
console.log("x === y:", x === y);
console.log("x != y:", x != y);
console.log("x !== y:", x !== y);
console.log("x > 5:", x > 5);
console.log("x < 5:", x < 5);
console.log("x >= 10:", x >= 10);
console.log("x <= 10:", x <= 10);


// ===================================
// 4. LOGICAL OPERATORS
// ===================================

let age = 25;
let hasID = true;

let canEnter = age >= 18 && hasID;
let canAccess = age >= 18 || hasID;
let cannotEnter = !hasID;

console.log("Logical Operators:");
console.log("AND:", canEnter);
console.log("OR:", canAccess);
console.log("NOT:", cannotEnter);


// ===================================
// 5. INCREMENT AND DECREMENT
// ===================================

let number = 5;

number++;
console.log("Increment:", number);

number--;
console.log("Decrement:", number);


// ===================================
// 6. TERNARY OPERATOR
// ===================================

let userAge = 20;

let result = userAge >= 18
    ? "You are an adult."
    : "You are a minor.";

console.log("Ternary Result:", result);


// ===================================
// 7. OPERATOR PRECEDENCE
// ===================================

let calculation = 10 + 5 * 2;

console.log("Operator Precedence:", calculation);


// ===================================
// 8. DISPLAY RESULTS IN HTML
// ===================================

const arithmetic = document.getElementById("arithmetic");
const assignment = document.getElementById("assignment");
const comparison = document.getElementById("comparison");
const logical = document.getElementById("logical");
const other = document.getElementById("other");

const status = document.getElementById("status");

const calculateButton = document.getElementById("calculateButton");
const resetButton = document.getElementById("resetButton");

calculateButton.addEventListener("click", function () {

    arithmetic.innerHTML = `
        <p>10 + 3 = ${addition}</p>
        <p>10 - 3 = ${subtraction}</p>
        <p>10 * 3 = ${multiplication}</p>
        <p>10 / 3 = ${division}</p>
        <p>10 % 3 = ${modulus}</p>
        <p>10 ** 3 = ${exponentiation}</p>
    `;

    assignment.innerHTML = `
        <p>Initial score: 10</p>
        <p>After += 5: 15</p>
        <p>After -= 3: 12</p>
        <p>After *= 2: 24</p>
        <p>After /= 4: 6</p>
    `;

    comparison.innerHTML = `
        <p>10 == "10": ${x == y}</p>
        <p>10 === "10": ${x === y}</p>
        <p>10 != "10": ${x != y}</p>
        <p>10 !== "10": ${x !== y}</p>
        <p>10 > 5: ${x > 5}</p>
        <p>10 < 5: ${x < 5}</p>
        <p>10 >= 10: ${x >= 10}</p>
        <p>10 <= 10: ${x <= 10}</p>
    `;

    logical.innerHTML = `
        <p>Age >= 18 AND has ID: ${canEnter}</p>
        <p>Age >= 18 OR has ID: ${canAccess}</p>
        <p>NOT has ID: ${cannotEnter}</p>
    `;

    other.innerHTML = `
        <p>Increment: 5 becomes ${number + 1}</p>
        <p>Decrement: 5 becomes ${number - 1}</p>
        <p>Ternary: ${result}</p>
        <p>10 + 5 * 2 = ${calculation}</p>
    `;

    status.textContent = "All operator results displayed successfully!";
});


// ===================================
// 9. RESET RESULTS
// ===================================

resetButton.addEventListener("click", function () {

    arithmetic.innerHTML = "";
    assignment.innerHTML = "";
    comparison.innerHTML = "";
    logical.innerHTML = "";
    other.innerHTML = "";

    status.textContent = "Click Show Results to explore operators.";

    console.log("Operator results cleared.");
});
// ===================================
// 1. VARIABLES: var, let, and const
// ===================================

var country = "Ethiopia";

let age = 25;

const profession = "Full-Stack Developer";

// let can be reassigned
age = 26;

// ===================================
// 2. DATA TYPES
// ===================================

// String
let firstName = "Yirgalem";

// Number
let salary = 15000;

// Boolean
let isDeveloper = true;

// Undefined
let email;

// Null
let phoneNumber = null;

// ===================================
// 3. TEMPLATE LITERALS
// ===================================

let introduction = `My name is ${firstName} and I live in ${country}.`;

// ===================================
// 4. TYPEOF OPERATOR
// ===================================

console.log(typeof firstName);
console.log(typeof salary);
console.log(typeof isDeveloper);
console.log(typeof email);
console.log(typeof phoneNumber);

// Note: typeof null returns "object".
// This is a historical JavaScript behavior.

// ===================================
// 5. TYPE CONVERSION
// ===================================

let numberString = "100";

let convertedNumber = Number(numberString);

let number = 50;

let convertedString = String(number);

let booleanValue = Boolean(1);

console.log(convertedNumber);
console.log(convertedString);
console.log(booleanValue);

// ===================================
// 6. DISPLAY INFORMATION IN HTML
// ===================================

const personalInfo = document.getElementById("personalInfo");
const dataTypes = document.getElementById("dataTypes");
const conversion = document.getElementById("conversion");

const statusMessage = document.getElementById("status");

const showButton = document.getElementById("showButton");
const resetButton = document.getElementById("resetButton");

showButton.addEventListener("click", function () {

    personalInfo.innerHTML = `
        <p><strong>Name:</strong> ${firstName}</p>
        <p><strong>Country:</strong> ${country}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Profession:</strong> ${profession}</p>
        <p><strong>Introduction:</strong> ${introduction}</p>
    `;

    dataTypes.innerHTML = `
        <p>String: ${firstName} (${typeof firstName})</p>
        <p>Number: ${salary} (${typeof salary})</p>
        <p>Boolean: ${isDeveloper} (${typeof isDeveloper})</p>
        <p>Undefined: ${email} (${typeof email})</p>
        <p>Null: ${phoneNumber} (${typeof phoneNumber})</p>
    `;

    conversion.innerHTML = `
        <p>"100" converted to Number: ${convertedNumber}</p>
        <p>50 converted to String: ${convertedString}</p>
        <p>Boolean conversion of 1: ${booleanValue}</p>
    `;

    statusMessage.textContent = "JavaScript information displayed successfully!";

    console.log("Variables and data types demonstrated.");
});

// ===================================
// 7. RESET INFORMATION
// ===================================

resetButton.addEventListener("click", function () {

    personalInfo.innerHTML = "";
    dataTypes.innerHTML = "";
    conversion.innerHTML = "";

    statusMessage.textContent = "Click the button to display the results.";

    console.log("Information cleared.");
});
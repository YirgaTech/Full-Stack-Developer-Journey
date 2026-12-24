// ===================================
// 1. IF, ELSE IF AND ELSE
// AGE ELIGIBILITY CHECKER
// ===================================

const ageInput = document.getElementById("ageInput");
const ageResult = document.getElementById("ageResult");

document.getElementById("checkAgeButton").addEventListener("click", function () {

    let age = Number(ageInput.value);

    if (ageInput.value.trim() === "" || !Number.isFinite(age) || age < 0) {
        ageResult.textContent = "Please enter a valid age.";
    } else if (age < 18) {
        ageResult.textContent = "You are a minor.";
    } else if (age < 60) {
        ageResult.textContent = "You are an adult.";
    } else {
        ageResult.textContent = "You are a senior adult.";
    }

});


// ===================================
// 2. IF, ELSE IF AND ELSE
// STUDENT GRADE CALCULATOR
// ===================================

const scoreInput = document.getElementById("scoreInput");
const gradeResult = document.getElementById("gradeResult");

document.getElementById("gradeButton").addEventListener("click", function () {

    let score = Number(scoreInput.value);

    if (scoreInput.value.trim() === "" || !Number.isFinite(score) || score < 0 || score > 100) {
        gradeResult.textContent = "Enter a valid score between 0 and 100.";
    } else if (score >= 90) {
        gradeResult.textContent = "Grade A - Excellent!";
    } else if (score >= 80) {
        gradeResult.textContent = "Grade B - Very Good!";
    } else if (score >= 70) {
        gradeResult.textContent = "Grade C - Good!";
    } else if (score >= 60) {
        gradeResult.textContent = "Grade D - Pass.";
    } else {
        gradeResult.textContent = "Grade F - Fail.";
    }

});


// ===================================
// 3. NESTED IF STATEMENTS
// LOGIN STATUS CHECKER
// ===================================

let isLoggedIn = false;
let hasPermission = true;

const loginResult = document.getElementById("loginResult");

document.getElementById("loginButton").addEventListener("click", function () {

    isLoggedIn = true;

    if (isLoggedIn) {

        if (hasPermission) {
            loginResult.textContent = "Login successful! Welcome to your dashboard.";
        } else {
            loginResult.textContent = "You do not have permission.";
        }

    } else {
        loginResult.textContent = "Please log in first.";
    }

});

document.getElementById("logoutButton").addEventListener("click", function () {

    isLoggedIn = false;

    loginResult.textContent = "You are currently logged out.";

});


// ===================================
// 4. SWITCH STATEMENT
// DAY SELECTOR
// ===================================

const dayInput = document.getElementById("dayInput");
const dayResult = document.getElementById("dayResult");

document.getElementById("dayButton").addEventListener("click", function () {

    let day = Number(dayInput.value);

    switch (day) {

        case 1:
            dayResult.textContent = "Monday - Start of the work week.";
            break;

        case 2:
            dayResult.textContent = "Tuesday - Keep going!";
            break;

        case 3:
            dayResult.textContent = "Wednesday - Halfway through the week.";
            break;

        case 4:
            dayResult.textContent = "Thursday - Almost there!";
            break;

        case 5:
            dayResult.textContent = "Friday - End of the work week.";
            break;

        case 6:
            dayResult.textContent = "Saturday - Enjoy your weekend!";
            break;

        case 7:
            dayResult.textContent = "Sunday - Have a relaxing day!";
            break;

        default:
            dayResult.textContent = "Please select a valid day.";

    }

});


// ===================================
// 5. TRUTHY AND FALSY VALUES
// ===================================

document.getElementById("truthyButton").addEventListener("click", function () {

    let values = [
        { value: "Hello", data: "Hello" },
        { value: "100", data: 100 },
        { value: "True", data: true },
        { value: "0", data: 0 },
        { value: "Empty String", data: "" },
        { value: "Null", data: null },
        { value: "Undefined", data: undefined }
    ];

    let result = "";

    values.forEach(function (item) {

        result += `
            <p>${item.value}: ${Boolean(item.data) ? "Truthy" : "Falsy"}</p>
        `;

    });

    document.getElementById("truthyResult").innerHTML = result;

});


// ===================================
// 6. TERNARY OPERATOR
// ===================================

let userAge = 20;

let eligibility = userAge >= 18
    ? "Eligible"
    : "Not eligible";

console.log("Ternary Result:", eligibility);


// ===================================
// 7. RESET ALL
// ===================================

document.getElementById("resetButton").addEventListener("click", function () {

    ageInput.value = "";
    scoreInput.value = "";
    dayInput.value = "";

    ageResult.textContent = "";
    gradeResult.textContent = "";
    loginResult.textContent = "You are currently logged out.";
    document.getElementById("truthyResult").innerHTML = "";

    isLoggedIn = false;

    document.getElementById("status").textContent = "Try the examples above.";

    console.log("All examples have been reset.");

});
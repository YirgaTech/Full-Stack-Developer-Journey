// JavaScript Fundamentals

// Display a message in the browser console
console.log("Hello, JavaScript!");

// Display a welcome message
console.log("Welcome to JavaScript Fundamentals");

// Select HTML elements
const message = document.getElementById("message");
const output = document.getElementById("output");

const changeButton = document.getElementById("changeButton");
const resetButton = document.getElementById("resetButton");

// Change content when the user clicks the button
changeButton.addEventListener("click", function () {
    message.textContent = "Congratulations! JavaScript is working.";

    output.textContent = "You successfully connected HTML, CSS, and JavaScript!";

    console.log("The button was clicked!");
});

// Reset the content
resetButton.addEventListener("click", function () {
    message.textContent = "Welcome! Click the button to see JavaScript in action.";

    output.textContent = "Your output will appear here.";

    console.log("The page was reset!");
});
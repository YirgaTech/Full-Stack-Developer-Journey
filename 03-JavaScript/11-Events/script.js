// ===================================
// 1. CLICK EVENTS
// ===================================

const clickButton = document.getElementById("clickButton");
const clickMessage = document.getElementById("clickMessage");

clickButton.addEventListener("click", function () {
  clickMessage.textContent = "Button clicked successfully!";
});

const doubleClickButton = document.getElementById("doubleClickButton");

doubleClickButton.addEventListener("dblclick", function () {
  clickMessage.textContent = "Double-click event detected!";
});


// ===================================
// 2. MOUSE EVENTS
// ===================================

const mouseBox = document.getElementById("mouseBox");
const mouseMessage = document.getElementById("mouseMessage");

mouseBox.addEventListener("mouseenter", function () {
  mouseMessage.textContent = "Mouse entered the box.";
});

mouseBox.addEventListener("mouseleave", function () {
  mouseMessage.textContent = "Mouse left the box.";
});

mouseBox.addEventListener("mousemove", function (event) {
  mouseMessage.textContent =
    `Mouse position: X = ${event.offsetX}, Y = ${event.offsetY}`;
});


// ===================================
// 3. KEYBOARD EVENTS
// ===================================

const keyboardInput = document.getElementById("keyboardInput");
const keyboardMessage = document.getElementById("keyboardMessage");

keyboardInput.addEventListener("keydown", function (event) {
  keyboardMessage.textContent = `Key pressed: ${event.key}`;
});

keyboardInput.addEventListener("keyup", function (event) {
  console.log(`Key released: ${event.key}`);
});


// ===================================
// 4. INPUT AND CHANGE EVENTS
// ===================================

const nameInput = document.getElementById("nameInput");
const inputMessage = document.getElementById("inputMessage");

nameInput.addEventListener("input", function (event) {
  inputMessage.textContent = `Hello, ${event.target.value}`;
});

const colorSelect = document.getElementById("colorSelect");
const colorMessage = document.getElementById("colorMessage");

colorSelect.addEventListener("change", function (event) {
  const selectedColor = event.target.value;

  colorMessage.textContent = selectedColor
    ? `You selected ${selectedColor}.`
    : "No color selected.";

  colorMessage.style.color = selectedColor || "#222";
});


// ===================================
// 5. FORM EVENTS AND VALIDATION
// ===================================

const registrationForm = document.getElementById("registrationForm");
const formName = document.getElementById("formName");
const formEmail = document.getElementById("formEmail");
const formMessage = document.getElementById("formMessage");

registrationForm.addEventListener("submit", function (event) {
  // Prevent the browser from refreshing the page.
  event.preventDefault();

  const name = formName.value.trim();
  const email = formEmail.value.trim();

  if (name === "" || email === "") {
    formMessage.textContent = "Please fill in all fields.";
    formMessage.style.color = "red";
    return;
  }

  if (!formEmail.checkValidity()) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.style.color = "red";
    return;
  }

  formMessage.textContent = `Welcome, ${name}! Registration successful.`;
  formMessage.style.color = "green";

  registrationForm.reset();
});


// ===================================
// 6. EVENT OBJECT
// ===================================

const eventObjectButton = document.getElementById("eventObjectButton");
const eventObjectMessage = document.getElementById("eventObjectMessage");

eventObjectButton.addEventListener("click", function (event) {
  eventObjectMessage.textContent =
    `Event type: ${event.type} | Target: ${event.target.id}`;
});


// ===================================
// 7. EVENT BUBBLING
// ===================================

const parentBox = document.getElementById("parentBox");
const childButton = document.getElementById("childButton");
const bubblingMessage = document.getElementById("bubblingMessage");

parentBox.addEventListener("click", function () {
  bubblingMessage.textContent += " Parent event triggered.";
});

childButton.addEventListener("click", function () {
  bubblingMessage.textContent = "Child event triggered.";
});


// ===================================
// 8. EVENT DELEGATION
// ===================================

const productContainer = document.getElementById("productContainer");
const productMessage = document.getElementById("productMessage");

productContainer.addEventListener("click", function (event) {
  const product = event.target.closest(".product");

  if (!product || !productContainer.contains(product)) {
    return;
  }

  const productName = product.dataset.name;

  productMessage.textContent = `You selected: ${productName}`;
});


// ===================================
// 9. REMOVING EVENT LISTENERS
// ===================================

const listenerButton = document.getElementById("listenerButton");
const removeListenerButton = document.getElementById("removeListenerButton");
const listenerMessage = document.getElementById("listenerMessage");

function handleListenerClick() {
  listenerMessage.textContent = "Event listener is working!";
}

listenerButton.addEventListener("click", handleListenerClick);

removeListenerButton.addEventListener("click", function () {
  listenerButton.removeEventListener("click", handleListenerClick);

  listenerMessage.textContent = "Event listener has been removed.";
});


// ===================================
// 10. INTERACTIVE COLOR CHANGER
// ===================================

const colorBox = document.getElementById("colorBox");
const changeColorButton = document.getElementById("changeColorButton");

const colors = [
  "#e9ddff",
  "#b8e6ff",
  "#b8f2d0",
  "#ffe0b2",
  "#ffc9d5"
];

let colorIndex = 0;

changeColorButton.addEventListener("click", function () {
  colorIndex = (colorIndex + 1) % colors.length;

  colorBox.style.backgroundColor = colors[colorIndex];
});
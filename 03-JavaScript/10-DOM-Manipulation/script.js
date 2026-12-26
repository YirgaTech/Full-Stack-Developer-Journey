// ==========================================
// 1. getElementById()
// ==========================================

const welcomeMessage = document.getElementById("welcomeMessage");

document.getElementById("changeText").addEventListener("click", () => {
  welcomeMessage.textContent = "JavaScript successfully changed this text!";
});


// ==========================================
// 2. getElementsByClassName()
// ==========================================

document.getElementById("changeClassText").addEventListener("click", () => {
  const paragraphs = document.getElementsByClassName("highlight");

  for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].textContent = `Paragraph ${i + 1} updated!`;
  }
});


// ==========================================
// 3. getElementsByTagName()
// ==========================================

document.getElementById("countParagraphs").addEventListener("click", () => {
  const paragraphs = document.getElementsByTagName("p");

  document.getElementById("paragraphCount").textContent =
    `Total paragraphs on this page: ${paragraphs.length}`;
});


// ==========================================
// 4. querySelector()
// ==========================================

document.getElementById("changeDescription").addEventListener("click", () => {
  const description = document.querySelector(".description");

  description.textContent = "querySelector() selected and changed this paragraph.";
});


// ==========================================
// 5. querySelectorAll()
// ==========================================

document.getElementById("highlightTechnologies").addEventListener("click", () => {
  const technologies = document.querySelectorAll(".technology");

  technologies.forEach((technology) => {
    technology.classList.add("highlight");
  });
});


// ==========================================
// 6. textContent, innerText and innerHTML
// ==========================================

document.getElementById("changeContent").addEventListener("click", () => {
  const content = document.getElementById("contentExample");

  // textContent changes text.
  content.textContent = "This content was changed using textContent.";

  // innerText changes visible text.
  console.log("Visible text:", content.innerText);

  // innerHTML can insert HTML elements.
  content.innerHTML = "<strong>Content updated using innerHTML!</strong>";
});


// ==========================================
// 7. STYLE PROPERTY
// ==========================================

document.getElementById("changeStyle").addEventListener("click", () => {
  const element = document.getElementById("styleExample");

  element.style.color = "white";
  element.style.backgroundColor = "#2563eb";
  element.style.padding = "15px";
  element.style.borderRadius = "8px";
});


// ==========================================
// 8. classList.add(), remove(), toggle()
// ==========================================

const classExample = document.getElementById("classExample");

document.getElementById("addClass").addEventListener("click", () => {
  classExample.classList.add("active");
});

document.getElementById("removeClass").addEventListener("click", () => {
  classExample.classList.remove("active");
});

document.getElementById("toggleClass").addEventListener("click", () => {
  classExample.classList.toggle("active");
});


// ==========================================
// 9. CREATE ELEMENTS
// ==========================================

document.getElementById("createElement").addEventListener("click", () => {
  const newElement = document.createElement("p");

  newElement.textContent = "A new paragraph was created using JavaScript.";

  newElement.classList.add("dynamic-item");

  document.getElementById("dynamicContainer").appendChild(newElement);
});


// ==========================================
// 10. REMOVE ELEMENTS
// ==========================================

document.getElementById("removeElement").addEventListener("click", () => {
  const list = document.getElementById("removeList");

  if (list.lastElementChild) {
    list.lastElementChild.remove();
  } else {
    alert("There are no more items to remove.");
  }
});


// ==========================================
// 11. DYNAMIC TO-DO LIST
// ==========================================

const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

document.getElementById("addTodo").addEventListener("click", () => {
  const task = todoInput.value.trim();

  if (task === "") {
    alert("Please enter a task.");
    return;
  }

  const listItem = document.createElement("li");
  listItem.classList.add("todo-item");

  const taskText = document.createElement("span");
  taskText.textContent = task;

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";

  deleteButton.addEventListener("click", () => {
    listItem.remove();
  });

  listItem.appendChild(taskText);
  listItem.appendChild(deleteButton);

  todoList.appendChild(listItem);

  todoInput.value = "";
  todoInput.focus();
});


// ==========================================
// 12. BACKGROUND COLOR CHANGER
// ==========================================

const backgroundColors = [
  "#fef3c7",
  "#dbeafe",
  "#dcfce7",
  "#fce7f3",
  "#ede9fe"
];

let colorIndex = 0;

document.getElementById("changeBackground").addEventListener("click", () => {
  document.body.style.backgroundColor = backgroundColors[colorIndex];

  colorIndex = (colorIndex + 1) % backgroundColors.length;
});

document.getElementById("resetBackground").addEventListener("click", () => {
  document.body.style.backgroundColor = "#f4f6f9";
  colorIndex = 0;
});


// ==========================================
// 13. DOM TRAVERSAL
// ==========================================

document.getElementById("showParent").addEventListener("click", () => {
  const child = document.getElementById("childElement");

  const parent = child.parentElement;

  document.getElementById("parentResult").textContent =
    `Parent element: ${parent.tagName}`;
});


// ==========================================
// ADDITIONAL DOM PRACTICE
// ==========================================

// Selecting an element
const header = document.querySelector("header");

// Reading an attribute
console.log("Header class:", header.getAttribute("class"));

// Checking classes
console.log("Has active class:", classExample.classList.contains("active"));

// Reading the parent element
console.log("Parent of child:", document.getElementById("childElement").parentElement);

// Reading child elements
console.log("Children:", document.getElementById("parentElement").children);
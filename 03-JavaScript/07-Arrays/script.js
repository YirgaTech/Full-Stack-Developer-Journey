// ==========================================
// 1. CREATING AND ACCESSING ARRAYS
// ==========================================

const students = ["Abebe", "Hana", "John", "Sara"];

document.getElementById("showStudents").addEventListener("click", () => {
  document.getElementById("students").textContent =
    `Students: ${students.join(", ")}`;

  console.log("First student:", students[0]);
  console.log("Last student:", students[students.length - 1]);
  console.log("Number of students:", students.length);
});


// ==========================================
// 2. SHOPPING LIST MANAGER
// ==========================================

let shoppingList = ["Milk", "Bread", "Eggs"];

const itemInput = document.getElementById("itemInput");
const shoppingListElement = document.getElementById("shoppingList");

function displayShoppingList() {
  shoppingListElement.innerHTML = "";

  shoppingList.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    shoppingListElement.appendChild(li);
  });
}

document.getElementById("addItem").addEventListener("click", () => {
  const item = itemInput.value.trim();

  if (item === "") {
    alert("Please enter an item.");
    return;
  }

  shoppingList.push(item);
  itemInput.value = "";
  displayShoppingList();
});

document.getElementById("removeLast").addEventListener("click", () => {
  shoppingList.pop();
  displayShoppingList();
});

document.getElementById("clearList").addEventListener("click", () => {
  shoppingList = [];
  displayShoppingList();
});

displayShoppingList();


// ==========================================
// 3. NUMBER COLLECTION AND CALCULATIONS
// ==========================================

const numbers = [10, 25, 5, 40, 15, 30];

document.getElementById("calculate").addEventListener("click", () => {
  const total = numbers.reduce((sum, number) => sum + number, 0);

  const largest = Math.max(...numbers);
  const smallest = Math.min(...numbers);
  const average = total / numbers.length;

  document.getElementById("numbers").textContent =
    `Numbers: ${numbers.join(", ")}`;

  document.getElementById("largest").textContent =
    `Largest Number: ${largest}`;

  document.getElementById("smallest").textContent =
    `Smallest Number: ${smallest}`;

  document.getElementById("total").textContent =
    `Total: ${total}`;

  document.getElementById("average").textContent =
    `Average: ${average}`;
});


// ==========================================
// 4. SEARCHING ARRAYS
// ==========================================

document.getElementById("searchButton").addEventListener("click", () => {
  const searchValue = document
    .getElementById("searchInput")
    .value.trim();

  const searchResult = document.getElementById("searchResult");

  if (searchValue === "") {
    searchResult.textContent = "Please enter a student name.";
    return;
  }

  const studentExists = students.includes(searchValue);

  if (studentExists) {
    const index = students.indexOf(searchValue);

    searchResult.textContent =
      `${searchValue} found at index ${index}.`;
  } else {
    searchResult.textContent =
      `${searchValue} was not found.`;
  }
});


// ==========================================
// 5. ARRAY METHODS
// ==========================================

document.getElementById("showOperations").addEventListener("click", () => {
  const original = [40, 10, 30, 20, 50];

  // Reverse creates a reversed copy.
  const reversed = [...original].reverse();

  // Sort creates a sorted copy.
  const sorted = [...original].sort((a, b) => a - b);

  // Slice extracts elements without changing original.
  const sliced = original.slice(1, 4);

  // Splice changes the array it is called on.
  const modified = [...original];
  modified.splice(1, 2, 99);

  document.getElementById("originalArray").textContent =
    `Original: ${original}`;

  document.getElementById("reversedArray").textContent =
    `Reversed: ${reversed}`;

  document.getElementById("sortedArray").textContent =
    `Sorted: ${sorted}`;

  document.getElementById("slicedArray").textContent =
    `Sliced: ${sliced}`;

  document.getElementById("modifiedArray").textContent =
    `Modified using splice: ${modified}`;
});


// ==========================================
// 6. MULTIDIMENSIONAL ARRAYS
// ==========================================

const studentMarks = [
  ["Abebe", 85, 90, 78],
  ["Hana", 92, 88, 95],
  ["John", 75, 80, 85]
];

document.getElementById("marks").textContent =
  `Student Marks: ${JSON.stringify(studentMarks)}`;

document.getElementById("firstStudentMarks").textContent =
  `First Student: ${studentMarks[0][0]}`;

document.getElementById("firstMark").textContent =
  `Abebe's First Mark: ${studentMarks[0][1]}`;


// ==========================================
// 7. ARRAY DESTRUCTURING
// ==========================================

const colors = ["Red", "Green", "Blue"];

const [firstColor, secondColor, thirdColor] = colors;

document.getElementById("destructuring").textContent =
  `First: ${firstColor}, Second: ${secondColor}, Third: ${thirdColor}`;


// ==========================================
// 8. ADDITIONAL ARRAY PRACTICE
// ==========================================

// push() - adds an element to the end.
const fruits = ["Apple", "Banana"];
fruits.push("Orange");

// unshift() - adds an element to the beginning.
fruits.unshift("Mango");

// pop() - removes the last element.
fruits.pop();

// shift() - removes the first element.
fruits.shift();

// includes() - checks whether an element exists.
console.log("Contains Banana:", fruits.includes("Banana"));

// indexOf() - finds an element's index.
console.log("Banana index:", fruits.indexOf("Banana"));

// for...of - loops through array values.
for (const fruit of fruits) {
  console.log(fruit);
}

console.log("Final fruits array:", fruits);
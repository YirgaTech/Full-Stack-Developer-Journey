// ==========================================
// 1. FOREACH METHOD
// ==========================================

const students = [
  { name: "Abebe", grade: 85 },
  { name: "Hana", grade: 92 },
  { name: "John", grade: 75 },
  { name: "Sara", grade: 95 }
];

document.getElementById("showStudents").addEventListener("click", () => {
  const allNames = [];

  students.forEach((student) => {
    allNames.push(student.name);
  });

  document.getElementById("allStudents").innerHTML =
    `<div class="result">${allNames.join(", ")}</div>`;

  const gradeHTML = students.map((student) => {
    return `<div class="result">${student.name}: ${student.grade}</div>`;
  }).join("");

  document.getElementById("studentGrades").innerHTML = gradeHTML;
});


// ==========================================
// 2. MAP METHOD
// ==========================================

const numbers = [2, 4, 6, 8, 10];

document.getElementById("showMap").addEventListener("click", () => {
  const doubledNumbers = numbers.map((number) => number * 2);

  document.getElementById("originalNumbers").textContent =
    numbers.join(", ");

  document.getElementById("mappedNumbers").textContent =
    doubledNumbers.join(", ");
});


// ==========================================
// 3. FILTER METHOD
// ==========================================

const products = [
  { name: "Laptop", price: 45000 },
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1200 },
  { name: "Headphones", price: 800 },
  { name: "Monitor", price: 15000 }
];

document.getElementById("filterProducts").addEventListener("click", () => {
  const affordableProducts = products.filter((product) => {
    return product.price < 1000;
  });

  document.getElementById("allProducts").textContent =
    products.map((product) => `${product.name}: ${product.price} ETB`).join(" | ");

  document.getElementById("filteredProducts").innerHTML =
    affordableProducts.map((product) => {
      return `<div class="result">${product.name}: ${product.price} ETB</div>`;
    }).join("");
});


// ==========================================
// 4. FIND AND FINDINDEX
// ==========================================

document.getElementById("findStudent").addEventListener("click", () => {
  const student = students.find((student) => student.grade > 90);

  const studentIndex = students.findIndex((student) => {
    return student.name === "John";
  });

  document.getElementById("findResult").innerHTML = `
    <div class="result">
      <p>First student with grade above 90: ${student.name}</p>
      <p>John's index: ${studentIndex}</p>
    </div>
  `;
});


// ==========================================
// 5. REDUCE METHOD
// ==========================================

const prices = [500, 1000, 1500, 2000];

document.getElementById("calculateTotal").addEventListener("click", () => {
  const total = prices.reduce((sum, price) => {
    return sum + price;
  }, 0);

  document.getElementById("reduceResult").innerHTML = `
    <div class="result">
      <p>Prices: ${prices.join(", ")} ETB</p>
      <p>Total: ${total} ETB</p>
    </div>
  `;
});


// ==========================================
// 6. SOME AND EVERY
// ==========================================

document.getElementById("checkStudents").addEventListener("click", () => {
  const somePassed = students.some((student) => {
    return student.grade >= 90;
  });

  const everyonePassed = students.every((student) => {
    return student.grade >= 50;
  });

  document.getElementById("someResult").innerHTML = `
    <div class="result">
      At least one student scored 90 or above: ${somePassed}
    </div>
  `;

  document.getElementById("everyResult").innerHTML = `
    <div class="result">
      Every student passed: ${everyonePassed}
    </div>
  `;
});


// ==========================================
// 7. SORT AND REVERSE
// ==========================================

document.getElementById("sortNumbers").addEventListener("click", () => {
  const values = [40, 10, 100, 5, 25];

  const ascending = [...values].sort((a, b) => a - b);
  const descending = [...values].sort((a, b) => b - a);
  const reversed = [...values].reverse();

  document.getElementById("sortResult").innerHTML = `
    <div class="result">
      <p>Original: ${values.join(", ")}</p>
      <p>Ascending: ${ascending.join(", ")}</p>
      <p>Descending: ${descending.join(", ")}</p>
      <p>Reversed: ${reversed.join(", ")}</p>
    </div>
  `;
});


// ==========================================
// 8. INCLUDES METHOD
// ==========================================

const fruits = ["Apple", "Banana", "Orange", "Mango"];

document.getElementById("searchFruit").addEventListener("click", () => {
  const searchValue = document
    .getElementById("searchInput")
    .value.trim();

  const result = document.getElementById("includesResult");

  if (!searchValue) {
    result.textContent = "Please enter a fruit name.";
    return;
  }

  const exists = fruits.some((fruit) => {
    return fruit.toLowerCase() === searchValue.toLowerCase();
  });

  result.textContent = exists
    ? `${searchValue} exists in the fruits array.`
    : `${searchValue} was not found.`;
});


// ==========================================
// 9. FLAT AND FLATMAP
// ==========================================

const nestedNumbers = [1, 2, [3, 4], [5, 6]];

const flatNumbers = nestedNumbers.flat();

const studentCourses = [
  { name: "Abebe", courses: ["HTML", "CSS"] },
  { name: "Hana", courses: ["JavaScript", "React"] }
];

const allCourses = studentCourses.flatMap((student) => {
  return student.courses;
});

document.getElementById("flatResult").innerHTML = `
  <div class="result">
    <strong>Flat:</strong> ${flatNumbers.join(", ")}
  </div>
`;

document.getElementById("flatMapResult").innerHTML = `
  <div class="result">
    <strong>FlatMap:</strong> ${allCourses.join(", ")}
  </div>
`;


// ==========================================
// 10. METHOD CHAINING
// ==========================================

const scores = [45, 80, 95, 30, 70, 100];

document.getElementById("runChaining").addEventListener("click", () => {
  const result = scores
    .filter((score) => score >= 70)
    .map((score) => score + 5)
    .sort((a, b) => a - b);

  document.getElementById("chainingResult").innerHTML = `
    <div class="result">
      <p>Original scores: ${scores.join(", ")}</p>
      <p>Scores after filtering, mapping, and sorting:</p>
      <p>${result.join(", ")}</p>
    </div>
  `;
});


// ==========================================
// ADDITIONAL CONSOLE PRACTICE
// ==========================================

console.log("Students:", students);

console.log(
  "Student names:",
  students.map((student) => student.name)
);

console.log(
  "Students who passed:",
  students.filter((student) => student.grade >= 50)
);

console.log(
  "Total grades:",
  students.reduce((total, student) => total + student.grade, 0)
);
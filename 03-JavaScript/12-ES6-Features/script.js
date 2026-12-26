// ===================================
// 1. LET AND CONST
// ===================================

let developerName = "Yirgalem";
const profession = "Full-Stack Developer";

console.log(developerName);
console.log(profession);


// ===================================
// 2. ARROW FUNCTIONS
// ===================================

const addNumbers = (a, b) => a + b;

document.getElementById("arrowButton").addEventListener("click", () => {
  document.getElementById("arrowResult").textContent =
    `10 + 20 = ${addNumbers(10, 20)}`;
});


// ===================================
// 3. TEMPLATE LITERALS
// ===================================

const firstName = "Yirgalem";
const experience = "JavaScript";

document.getElementById("templateButton").addEventListener("click", () => {
  const message = `Hello, ${firstName}! You are practicing ${experience}.`;

  document.getElementById("templateResult").textContent = message;
});


// ===================================
// 4. DESTRUCTURING
// ===================================

const student = {
  name: "Abebe",
  age: 22,
  course: "Computer Science"
};

const { name, age, course } = student;

document.getElementById("destructuringButton").addEventListener("click", () => {
  document.getElementById("destructuringResult").textContent =
    `Name: ${name}, Age: ${age}, Course: ${course}`;
});


// ===================================
// 5. SPREAD OPERATOR
// ===================================

const frontendSkills = ["HTML", "CSS", "JavaScript"];
const backendSkills = ["Node.js", "Express", "MongoDB"];

const allSkills = [...frontendSkills, ...backendSkills];

document.getElementById("spreadButton").addEventListener("click", () => {
  document.getElementById("spreadResult").textContent =
    allSkills.join(", ");
});


// ===================================
// 6. REST PARAMETERS
// ===================================

const calculateTotal = (...numbers) => {
  return numbers.reduce((total, number) => total + number, 0);
};

document.getElementById("restButton").addEventListener("click", () => {
  document.getElementById("restResult").textContent =
    `Total: ${calculateTotal(10, 20, 30, 40, 50)}`;
});


// ===================================
// 7. DEFAULT PARAMETERS
// ===================================

const greet = (user = "Guest") => {
  return `Welcome, ${user}!`;
};

document.getElementById("defaultButton").addEventListener("click", () => {
  document.getElementById("defaultResult").textContent = greet();
});


// ===================================
// 8. ENHANCED OBJECT LITERALS
// ===================================

const productName = "Laptop";
const price = 1200;

const product = {
  productName,
  price,

  display() {
    return `${this.productName} costs $${this.price}.`;
  }
};

document.getElementById("objectButton").addEventListener("click", () => {
  document.getElementById("objectResult").textContent = product.display();
});


// ===================================
// 9. OPTIONAL CHAINING
// ===================================

const user = {
  name: "John",
  address: {
    city: "Addis Ababa"
  }
};

document.getElementById("optionalButton").addEventListener("click", () => {
  const city = user.address?.city ?? "City not available";

  document.getElementById("optionalResult").textContent =
    `User city: ${city}`;
});


// ===================================
// 10. NULLISH COALESCING
// ===================================

const username = null;
const displayName = username ?? "Guest";

document.getElementById("nullishButton").addEventListener("click", () => {
  document.getElementById("nullishResult").textContent =
    `Display name: ${displayName}`;
});


// ===================================
// 11. CLASSES
// ===================================

class Student {
  constructor(name, course) {
    this.name = name;
    this.course = course;
  }

  introduce() {
    return `My name is ${this.name}. I study ${this.course}.`;
  }
}

document.getElementById("classButton").addEventListener("click", () => {
  const newStudent = new Student("Sara", "Software Engineering");

  document.getElementById("classResult").textContent =
    newStudent.introduce();
});


// ===================================
// 12. SETS AND MAPS
// ===================================

const uniqueNumbers = new Set([1, 2, 2, 3, 4, 4, 5]);

document.getElementById("setButton").addEventListener("click", () => {
  document.getElementById("collectionResult").textContent =
    `Unique numbers: ${[...uniqueNumbers].join(", ")}`;
});

const studentScores = new Map();

studentScores.set("Abebe", 85);
studentScores.set("Hana", 92);
studentScores.set("John", 78);

document.getElementById("mapButton").addEventListener("click", () => {
  const scores = [...studentScores]
    .map(([studentName, score]) => `${studentName}: ${score}`)
    .join(" | ");

  document.getElementById("collectionResult").textContent = scores;
});


// ===================================
// 13. FOR...OF
// ===================================

const programmingLanguages = [
  "JavaScript",
  "Python",
  "Java",
  "PHP"
];

document.getElementById("forOfButton").addEventListener("click", () => {
  let result = "";

  for (const language of programmingLanguages) {
    result += `${language} | `;
  }

  document.getElementById("forOfResult").textContent = result;
});


// ===================================
// 14. PROMISES AND ASYNC/AWAIT
// ===================================

const getMessage = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Promise completed successfully!");
    }, 1000);
  });
};

document.getElementById("promiseButton").addEventListener("click", async () => {
  const promiseResult = document.getElementById("promiseResult");

  promiseResult.textContent = "Loading...";

  try {
    const message = await getMessage();
    promiseResult.textContent = message;
  } catch (error) {
    promiseResult.textContent = "Something went wrong.";
  }
});


// ===================================
// 15. IMPORT AND EXPORT MODULES
// ===================================

import { calculateArea } from "./utils.js";

document.getElementById("moduleButton").addEventListener("click", () => {
  const area = calculateArea(10, 5);

  document.getElementById("moduleResult").textContent =
    `Rectangle area: ${area}`;
});
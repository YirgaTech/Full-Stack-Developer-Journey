// ==========================================
// 1. CREATING OBJECTS
// ==========================================

const student = {
  name: "Abebe",
  age: 22,
  course: "Computer Science",
  grade: "A"
};

document.getElementById("studentInfo").innerHTML = `
  <p><strong>Name:</strong> ${student.name}</p>
  <p><strong>Age:</strong> ${student.age}</p>
  <p><strong>Course:</strong> ${student.course}</p>
  <p><strong>Grade:</strong> ${student.grade}</p>
`;


// ==========================================
// 2. EMPLOYEE MANAGEMENT
// ==========================================

const employee = {
  id: 101,
  name: "Hana",
  department: "IT",
  salary: 15000
};

// Accessing properties
console.log(employee.name);
console.log(employee["salary"]);

// Updating a property
employee.salary = 18000;

// Adding a property
employee.email = "hana@example.com";

// Deleting a property
delete employee.department;

document.getElementById("employeeInfo").innerHTML = `
  <p><strong>ID:</strong> ${employee.id}</p>
  <p><strong>Name:</strong> ${employee.name}</p>
  <p><strong>Salary:</strong> ${employee.salary}</p>
  <p><strong>Email:</strong> ${employee.email}</p>
`;


// ==========================================
// 3. PRODUCT INFORMATION
// ==========================================

const product = {
  name: "Laptop",
  brand: "Dell",
  price: 45000,
  inStock: true
};

document.getElementById("productInfo").innerHTML = `
  <p><strong>Product:</strong> ${product.name}</p>
  <p><strong>Brand:</strong> ${product.brand}</p>
  <p><strong>Price:</strong> ${product.price} ETB</p>
  <p><strong>Available:</strong> ${product.inStock ? "Yes" : "No"}</p>
`;


// ==========================================
// 4. USER PROFILE MANAGER
// ==========================================

let user = {
  name: "Yirgalem",
  email: "user@example.com",
  role: "Developer"
};

function displayProfile() {
  document.getElementById("profileInfo").innerHTML = `
    <p><strong>Name:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Role:</strong> ${user.role}</p>
  `;
}

document.getElementById("updateProfile").addEventListener("click", () => {
  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();

  if (!name || !email) {
    alert("Please enter both name and email.");
    return;
  }

  user.name = name;
  user.email = email;

  displayProfile();
});

displayProfile();


// ==========================================
// 5. OBJECT PROPERTIES
// ==========================================

const person = {
  name: "John",
  age: 25,
  city: "Addis Ababa"
};

// Object.keys()
const keys = Object.keys(person);

// Object.values()
const values = Object.values(person);

document.getElementById("objectProperties").innerHTML = `
  <p><strong>Keys:</strong> ${keys.join(", ")}</p>
  <p><strong>Values:</strong> ${values.join(", ")}</p>
`;


// ==========================================
// 6. NESTED OBJECTS
// ==========================================

const userDetails = {
  name: "Sara",
  address: {
    city: "Bahir Dar",
    country: "Ethiopia"
  },
  contact: {
    email: "sara@example.com",
    phone: "0912345678"
  }
};

document.getElementById("nestedObjects").innerHTML = `
  <p><strong>Name:</strong> ${userDetails.name}</p>
  <p><strong>City:</strong> ${userDetails.address.city}</p>
  <p><strong>Country:</strong> ${userDetails.address.country}</p>
  <p><strong>Email:</strong> ${userDetails.contact.email}</p>
`;


// ==========================================
// 7. OBJECT DESTRUCTURING
// ==========================================

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2025
};

const { brand, model, year } = car;

document.getElementById("destructuring").innerHTML = `
  <p><strong>Brand:</strong> ${brand}</p>
  <p><strong>Model:</strong> ${model}</p>
  <p><strong>Year:</strong> ${year}</p>
`;


// ==========================================
// 8. OBJECT METHODS AND THIS KEYWORD
// ==========================================

const calculator = {
  firstNumber: 20,
  secondNumber: 10,

  add() {
    return this.firstNumber + this.secondNumber;
  },

  subtract() {
    return this.firstNumber - this.secondNumber;
  },

  multiply() {
    return this.firstNumber * this.secondNumber;
  },

  divide() {
    return this.firstNumber / this.secondNumber;
  }
};

document.getElementById("objectMethods").innerHTML = `
  <p><strong>Addition:</strong> ${calculator.add()}</p>
  <p><strong>Subtraction:</strong> ${calculator.subtract()}</p>
  <p><strong>Multiplication:</strong> ${calculator.multiply()}</p>
  <p><strong>Division:</strong> ${calculator.divide()}</p>
`;


// ==========================================
// 9. OBJECT ENTRIES
// ==========================================

const book = {
  title: "JavaScript Guide",
  author: "John Smith",
  pages: 300
};

// Object.entries()
const entries = Object.entries(book);

const entryHTML = entries.map(([key, value]) => {
  return `<p><strong>${key}:</strong> ${value}</p>`;
}).join("");

document.getElementById("objectEntries").innerHTML = entryHTML;


// ==========================================
// 10. ARRAYS OF OBJECTS
// ==========================================

const employees = [
  {
    name: "Abebe",
    position: "Developer",
    salary: 20000
  },
  {
    name: "Hana",
    position: "Designer",
    salary: 18000
  },
  {
    name: "John",
    position: "Manager",
    salary: 25000
  }
];

const employeeHTML = employees.map((employee) => {
  return `
    <div>
      <p><strong>Name:</strong> ${employee.name}</p>
      <p><strong>Position:</strong> ${employee.position}</p>
      <p><strong>Salary:</strong> ${employee.salary} ETB</p>
      <hr>
    </div>
  `;
}).join("");

document.getElementById("arrayOfObjects").innerHTML = employeeHTML;


// ==========================================
// 11. LOOPING THROUGH OBJECTS
// ==========================================

const developer = {
  name: "Yirgalem",
  role: "Developer",
  goal: "Full-Stack Development"
};

for (const key in developer) {
  console.log(`${key}: ${developer[key]}`);
}

console.log("Developer object:", developer);
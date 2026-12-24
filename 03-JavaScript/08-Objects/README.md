# 08 — JavaScript Objects

## Overview

This section covers JavaScript objects and how to store and manage related data using properties and methods.

## Learning Objectives

- Create JavaScript objects.
- Access object properties.
- Add, update, and delete properties.
- Create object methods.
- Understand the `this` keyword.
- Work with nested objects.
- Understand object destructuring.
- Use built-in object methods.
- Loop through objects.
- Work with arrays of objects.

## Topics Covered

1. Creating Objects
2. Object Properties
3. Dot and Bracket Notation
4. Adding Properties
5. Updating Properties
6. Deleting Properties
7. Object Methods
8. Nested Objects
9. The `this` Keyword
10. Object Destructuring
11. `Object.keys()`
12. `Object.values()`
13. `Object.entries()`
14. Looping Through Objects
15. Arrays of Objects

## Examples

### 1. Creating Objects

```javascript
const person = {
  name: "Abebe",
  age: 25,
  city: "Addis Ababa"
};
```

### 2. Accessing Properties

```javascript
console.log(person.name);
console.log(person["age"]);
```

### 3. Adding Properties

```javascript
person.email = "abebe@example.com";
```

### 4. Updating Properties

```javascript
person.age = 26;
```

### 5. Deleting Properties

```javascript
delete person.city;
```

### 6. Object Methods

```javascript
const calculator = {
  add(a, b) {
    return a + b;
  }
};

console.log(calculator.add(10, 20));
```

### 7. Nested Objects

```javascript
const student = {
  name: "Hana",
  address: {
    city: "Bahir Dar",
    country: "Ethiopia"
  }
};

console.log(student.address.city);
```

### 8. Object Destructuring

```javascript
const user = {
  name: "John",
  role: "Developer"
};

const { name, role } = user;
```

### 9. Object Methods

```javascript
const person = {
  name: "Sara",
  age: 24
};

console.log(Object.keys(person));
console.log(Object.values(person));
console.log(Object.entries(person));
```

### 10. Arrays of Objects

```javascript
const employees = [
  { name: "Abebe", position: "Developer" },
  { name: "Hana", position: "Designer" }
];

console.log(employees[0].name);
```

## Practical Projects

1. Student Information System
2. Employee Management
3. Product Information Manager
4. User Profile Manager
5. Calculator Using Object Methods

## How to Run

1. Open the folder in VS Code.
2. Open `index.html` in your browser.
3. Test the interactive examples.
4. Open Developer Tools.
5. Check the Console for additional examples.

## Completion Checklist

- [ ] Create objects.
- [ ] Access object properties.
- [ ] Add, update, and delete properties.
- [ ] Create object methods.
- [ ] Understand `this`.
- [ ] Practice nested objects.
- [ ] Practice destructuring.
- [ ] Use Object.keys().
- [ ] Use Object.values().
- [ ] Use Object.entries().
- [ ] Loop through objects.
- [ ] Practice arrays of objects.
- [ ] Complete practical examples.

## Status

**Completed:** JavaScript Objects
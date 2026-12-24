# 07 — JavaScript Arrays

## Overview

This section covers JavaScript arrays, including creating arrays, accessing elements, modifying values, using array methods, searching, sorting, and destructuring.

## Learning Objectives

- Understand JavaScript arrays.
- Create and access arrays.
- Modify array elements.
- Understand array indexes and length.
- Add and remove elements.
- Search for array elements.
- Use array methods.
- Sort and reverse arrays.
- Work with multidimensional arrays.
- Loop through arrays.
- Understand array destructuring.

## Topics Covered

### 1. Creating Arrays

```javascript
const fruits = ["Apple", "Banana", "Orange"];
```

### 2. Accessing Array Elements

```javascript
console.log(fruits[0]);
console.log(fruits[1]);
```

### 3. Modifying Array Elements

```javascript
fruits[1] = "Mango";
```

### 4. Array Length

```javascript
console.log(fruits.length);
```

### 5. Adding Elements

```javascript
fruits.push("Grapes");
fruits.unshift("Pineapple");
```

### 6. Removing Elements

```javascript
fruits.pop();
fruits.shift();
```

### 7. Searching Arrays

```javascript
fruits.indexOf("Banana");
fruits.includes("Apple");
```

### 8. Extracting Elements

```javascript
fruits.slice(0, 2);
fruits.splice(1, 1);
```

### 9. Sorting and Reversing

```javascript
const numbers = [40, 10, 30, 20];

numbers.sort((a, b) => a - b);
numbers.reverse();
```

### 10. Multidimensional Arrays

```javascript
const students = [
  ["Abebe", 85],
  ["Hana", 90]
];

console.log(students[0][0]);
```

### 11. Looping Through Arrays

```javascript
for (const fruit of fruits) {
  console.log(fruit);
}
```

### 12. Array Destructuring

```javascript
const colors = ["Red", "Green", "Blue"];

const [first, second, third] = colors;
```

## Practical Projects

1. Student Names Manager
2. Shopping List Manager
3. Number Collection and Calculator
4. Student Search System
5. Array Operations Demonstration
6. Student Marks Table

## How to Run

1. Open the folder in VS Code.
2. Open `index.html` in your browser.
3. Test the interactive examples.
4. Open the browser Developer Tools.
5. Check the Console for additional examples.

## Completion Checklist

- [ ] Understand array creation and access.
- [ ] Practice modifying array elements.
- [ ] Understand array length.
- [ ] Practice adding and removing elements.
- [ ] Understand searching methods.
- [ ] Practice slice and splice.
- [ ] Understand sorting and reversing.
- [ ] Practice multidimensional arrays.
- [ ] Understand array loops.
- [ ] Practice destructuring.
- [ ] Complete the practical examples.

## Status

**Completed:** JavaScript Arrays
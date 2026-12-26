# 09 — JavaScript Array Methods

## Overview

This section covers important JavaScript array methods used to transform, search, filter, calculate, and manipulate array data.

## Learning Objectives

- Understand array iteration methods.
- Transform arrays using map().
- Filter data using filter().
- Search arrays using find() and findIndex().
- Calculate values using reduce().
- Check conditions using some() and every().
- Sort and reverse arrays.
- Flatten nested arrays.
- Use method chaining.

## Topics Covered

1. forEach()
2. map()
3. filter()
4. find()
5. findIndex()
6. reduce()
7. some()
8. every()
9. includes()
10. sort()
11. reverse()
12. flat()
13. flatMap()
14. Method Chaining

## Examples

### 1. forEach()

```javascript
const numbers = [1, 2, 3, 4];

numbers.forEach((number) => {
  console.log(number);
});
```

### 2. map()

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.map((number) => number * 2);
```

### 3. filter()

```javascript
const numbers = [10, 20, 30, 40];

const result = numbers.filter((number) => number > 20);
```

### 4. find()

```javascript
const numbers = [10, 20, 30];

const result = numbers.find((number) => number > 15);
```

### 5. findIndex()

```javascript
const numbers = [10, 20, 30];

const index = numbers.findIndex((number) => number === 20);
```

### 6. reduce()

```javascript
const numbers = [10, 20, 30];

const total = numbers.reduce((sum, number) => sum + number, 0);
```

### 7. some()

```javascript
const numbers = [10, 20, 30];

const result = numbers.some((number) => number > 25);
```

### 8. every()

```javascript
const numbers = [10, 20, 30];

const result = numbers.every((number) => number > 5);
```

### 9. includes()

```javascript
const fruits = ["Apple", "Banana"];

console.log(fruits.includes("Apple"));
```

### 10. sort()

```javascript
const numbers = [40, 10, 30, 20];

numbers.sort((a, b) => a - b);
```

### 11. reverse()

```javascript
const numbers = [1, 2, 3];

numbers.reverse();
```

### 12. flat()

```javascript
const numbers = [1, 2, [3, 4]];

console.log(numbers.flat());
```

### 13. flatMap()

```javascript
const numbers = [1, 2, 3];

const result = numbers.flatMap((number) => [number, number * 2]);
```

### 14. Method Chaining

```javascript
const numbers = [10, 20, 30, 40, 50];

const result = numbers
  .filter((number) => number >= 30)
  .map((number) => number * 2)
  .sort((a, b) => a - b);
```

## Practical Projects

1. Student Grades Manager
2. Product Filtering System
3. Shopping Cart Calculator
4. Employee Salary Calculator
5. Student Search System
6. Array Method Chaining

## Important Notes

- forEach() executes a function for each array element.
- map() creates a new transformed array.
- filter() creates a new array containing matching elements.
- find() returns the first matching element.
- findIndex() returns the index of the first matching element.
- reduce() combines array elements into one result.
- some() checks whether at least one element matches.
- every() checks whether all elements match.
- sort() and reverse() modify the original array.
- flat() creates a flattened array.
- flatMap() maps and flattens one level.

## How to Run

1. Open the folder in VS Code.
2. Open index.html in your browser.
3. Test each interactive example.
4. Open Developer Tools.
5. Check the Console for additional examples.

## Completion Checklist

- [ ] Practice forEach().
- [ ] Practice map().
- [ ] Practice filter().
- [ ] Practice find().
- [ ] Practice findIndex().
- [ ] Practice reduce().
- [ ] Practice some().
- [ ] Practice every().
- [ ] Practice includes().
- [ ] Practice sort() and reverse().
- [ ] Practice flat() and flatMap().
- [ ] Practice method chaining.
- [ ] Complete practical examples.

## Status

**Completed:** JavaScript Array Methods
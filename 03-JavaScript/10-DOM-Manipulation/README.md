# 10 — JavaScript DOM Manipulation

## Overview

This section covers the Document Object Model (DOM) and how JavaScript interacts with HTML elements to create dynamic and interactive web pages.

## Learning Objectives

- Understand the DOM.
- Select HTML elements.
- Change HTML content.
- Change CSS styles using JavaScript.
- Add and remove CSS classes.
- Create HTML elements dynamically.
- Remove HTML elements.
- Navigate between DOM elements.
- Build interactive web page features.

## Topics Covered

1. Document Object Model (DOM)
2. getElementById()
3. getElementsByClassName()
4. getElementsByTagName()
5. querySelector()
6. querySelectorAll()
7. textContent
8. innerHTML
9. innerText
10. style Property
11. classList.add()
12. classList.remove()
13. classList.toggle()
14. createElement()
15. appendChild()
16. remove()
17. DOM Traversal

## Examples

### 1. getElementById()

```javascript
const title = document.getElementById("title");
```

### 2. getElementsByClassName()

```javascript
const elements = document.getElementsByClassName("item");
```

### 3. getElementsByTagName()

```javascript
const paragraphs = document.getElementsByTagName("p");
```

### 4. querySelector()

```javascript
const element = document.querySelector(".container");
```

### 5. querySelectorAll()

```javascript
const elements = document.querySelectorAll(".item");
```

### 6. Changing Content

```javascript
element.textContent = "New Content";

element.innerHTML = "<strong>New Content</strong>";
```

### 7. Changing Styles

```javascript
element.style.color = "blue";
element.style.backgroundColor = "lightgray";
```

### 8. Class List Methods

```javascript
element.classList.add("active");

element.classList.remove("active");

element.classList.toggle("active");
```

### 9. Creating Elements

```javascript
const paragraph = document.createElement("p");

paragraph.textContent = "New Paragraph";

document.body.appendChild(paragraph);
```

### 10. Removing Elements

```javascript
element.remove();
```

### 11. DOM Traversal

```javascript
const parent = element.parentElement;

const children = parent.children;
```

## Practical Projects

1. Interactive Profile Card
2. Dynamic To-Do List
3. Student Information Display
4. Background Color Changer
5. Dynamic Content Manager

## How to Run

1. Open the folder in VS Code.
2. Open index.html in your browser.
3. Test each interactive example.
4. Open Developer Tools.
5. Check the Console for additional examples.

## Completion Checklist

- [ ] Understand the DOM.
- [ ] Practice getElementById().
- [ ] Practice getElementsByClassName().
- [ ] Practice getElementsByTagName().
- [ ] Practice querySelector().
- [ ] Practice querySelectorAll().
- [ ] Change content using textContent and innerHTML.
- [ ] Change styles using JavaScript.
- [ ] Practice classList methods.
- [ ] Create HTML elements dynamically.
- [ ] Remove HTML elements.
- [ ] Practice DOM traversal.
- [ ] Complete practical examples.

## Status

**Completed:** JavaScript DOM Manipulation
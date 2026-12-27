# CSS Grid Responsive Layouts

## Overview
This project demonstrates how to create responsive website layouts using CSS Grid. It includes a collection of cards that automatically adjust their columns according to the screen size.

## Learning Objectives
- Understand CSS Grid.
- Use `display: grid`.
- Define columns with `grid-template-columns`.
- Understand the `fr` unit.
- Use `repeat()` and `minmax()`.
- Control spacing with `gap`.
- Build responsive layouts using media queries.

## Technologies
- HTML5
- CSS3

## Project Structure
```text
05-CSS-Grid-Responsive-Layouts/
├── index.html
├── style.css
└── README.md
```

## Features
- Responsive header and footer.
- Six content cards.
- Automatic grid layout.
- Tablet layout with two columns.
- Mobile layout with one column.
- Card styling with shadows and rounded corners.

## Key CSS Concepts

### CSS Grid
```css
display: grid;
```

### Grid Columns
```css
grid-template-columns: repeat(3, 1fr);
```

### Responsive Grid
```css
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
```

### Grid Spacing
```css
gap: 20px;
```

## Responsive Behavior
- Desktop: Automatically fits cards into available columns.
- Tablet: Two columns.
- Mobile: One column.

## Testing
Test the project at:
- Desktop: 1200px
- Tablet: 768px
- Mobile: 375px

## Author
**Yirgalem Birhanie**

GitHub: [@YirgaTech](https://github.com/YirgaTech)

## Repository
[Full-Stack-Developer-Journey](https://github.com/YirgaTech/Full-Stack-Developer-Journey)

---
Keep building, keep practicing, and keep growing as a developer!
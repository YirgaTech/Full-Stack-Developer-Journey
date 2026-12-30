# Responsive Typography

## Overview
This project demonstrates how to create readable and flexible typography that adapts to different screen sizes using CSS.

It explores responsive font sizing, CSS units, line height, text alignment, and the `clamp()` function.

## Learning Objectives
- Understand responsive typography.
- Use `px`, `rem`, and `em`.
- Use viewport units such as `vw`.
- Apply the CSS `clamp()` function.
- Control font size and line height.
- Use media queries to adjust text layouts.

## Technologies
- HTML5
- CSS3

## Project Structure
```text
08-Responsive-Typography/
├── index.html
├── style.css
└── README.md
```

## Features
- Responsive headings.
- Flexible paragraph sizes.
- Examples of CSS font-size units.
- Responsive content card.
- Text alignment changes on mobile.
- Tablet and mobile media queries.

## Key Concepts

### Rem Units
```css
html {
  font-size: 16px;
}

p {
  font-size: 1.25rem;
}
```

### Viewport Units
```css
h1 {
  font-size: 5vw;
}
```

### Clamp Function
```css
h1 {
  font-size: clamp(2rem, 5vw, 4rem);
}
```

The `clamp()` function defines a minimum size, a preferred flexible size, and a maximum size.

### Line Height
```css
p {
  line-height: 1.8;
}
```

## Testing
Test at:
- Desktop: 1200px
- Tablet: 768px
- Mobile: 375px

Check that:
- Headings remain readable.
- Paragraphs fit their containers.
- Text does not overflow.
- Font sizes adjust smoothly.
- Content remains comfortable to read.

## Author
**Yirgalem Birhanie**

GitHub: [@YirgaTech](https://github.com/YirgaTech)

## Repository
[Full-Stack-Developer-Journey](https://github.com/YirgaTech/Full-Stack-Developer-Journey)

---
Keep building, keep practicing, and keep growing as a developer!
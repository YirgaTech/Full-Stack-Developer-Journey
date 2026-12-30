# Responsive Breakpoints

## Overview
This project demonstrates how to use CSS media queries and responsive breakpoints to create layouts for mobile phones, tablets, laptops, and desktop screens.

The project follows a mobile-first approach, starting with a single-column layout and progressively adding columns as the screen gets wider.

## Learning Objectives
- Understand responsive breakpoints.
- Use CSS media queries.
- Understand `min-width` and `max-width`.
- Build mobile-first layouts.
- Apply multiple breakpoints.
- Test layouts at different viewport widths.

## Technologies
- HTML5
- CSS3

## Project Structure
```text
09-Responsive-Breakpoints/
├── index.html
├── style.css
└── README.md
```

## Features
- Mobile-first layout.
- Four responsive content cards.
- Different layouts for mobile, tablet, laptop, and desktop.
- Screen-size status messages.
- Responsive heading and content spacing.

## Breakpoints Used

| Device | Breakpoint | Card Columns |
|---|---:|---:|
| Mobile | Below 600px | 1 |
| Tablet | 600px and above | 2 |
| Laptop | 900px and above | 3 |
| Desktop | 1200px and above | 4 |

These are practice breakpoints, not fixed standards for every device.

## Key Concepts

### Mobile-first Media Query
```css
@media (min-width: 600px) {
  /* Styles for wider screens */
}
```

### Desktop-first Media Query
```css
@media (max-width: 768px) {
  /* Styles for smaller screens */
}
```

### Responsive Grid
```css
.cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}
```

## Testing
Test at:
- 375px — Mobile
- 768px — Tablet
- 1024px — Laptop
- 1440px — Desktop

Check that:
- Cards change columns correctly.
- Screen messages match the active layout.
- Text remains readable.
- No horizontal scrolling occurs.

## Author
**Yirgalem Birhanie**

GitHub: [@YirgaTech](https://github.com/YirgaTech)

## Repository
[Full-Stack-Developer-Journey](https://github.com/YirgaTech/Full-Stack-Developer-Journey)

---
Keep building, keep practicing, and keep growing as a developer!
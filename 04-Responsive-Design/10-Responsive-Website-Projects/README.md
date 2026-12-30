# Responsive Developer Portfolio Website

## Overview
This project is a complete responsive developer portfolio website built with HTML5, CSS3, and JavaScript.

It combines responsive navigation, CSS Grid, Flexbox, responsive images, typography, and media queries into one practical project.

## Learning Objectives
- Build a complete responsive website.
- Combine HTML, CSS, and JavaScript.
- Create responsive navigation.
- Use CSS Grid and Flexbox.
- Apply responsive typography.
- Display responsive images.
- Use mobile-first design principles.
- Organize a multi-section website.

## Technologies
- HTML5
- CSS3
- JavaScript

## Project Structure
```text
10-Responsive-Website-Projects/
├── index.html
├── style.css
├── script.js
├── images/
│   └── profile.jpg
└── README.md
```

## Website Sections
1. Navigation
2. Hero
3. About
4. Skills
5. Projects
6. Contact
7. Footer

## Features
- Sticky navigation.
- Mobile hamburger menu.
- Responsive hero section.
- Profile image.
- Responsive skills grid.
- Responsive project cards.
- Responsive typography.
- Smooth scrolling.
- Mobile navigation closes after selecting a link.
- Escape key closes the mobile menu.

## Responsive Breakpoints

| Screen | Width | Layout |
|---|---:|---|
| Mobile | 600px and below | Single-column content |
| Tablet | 601px–900px | Two-column grids |
| Desktop | Above 900px | Multi-column layouts |

## Important CSS Concepts

### CSS Grid
```css
.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}
```

### Flexbox
```css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

### Responsive Images
```css
img {
  max-width: 100%;
  height: auto;
}
```

### Responsive Typography
```css
h1 {
  font-size: clamp(2rem, 5vw, 3.5rem);
}
```

## Testing
Test the website at:
- 375px — Mobile
- 600px — Mobile breakpoint
- 768px — Tablet
- 1024px — Desktop
- 1440px — Large desktop

Check navigation, images, cards, typography, and horizontal scrolling.

## Customization
Replace the sample profile image and example portfolio content with your own information and projects before publishing the website.

## Author
**Yirgalem Birhanie**

GitHub: [@YirgaTech](https://github.com/YirgaTech)

## Repository
[Full-Stack-Developer-Journey](https://github.com/YirgaTech/Full-Stack-Developer-Journey)

---
Keep building, keep practicing, and keep growing as a developer!
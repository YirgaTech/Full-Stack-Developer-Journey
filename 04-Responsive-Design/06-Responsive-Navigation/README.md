# Responsive Navigation

## Overview
This project demonstrates how to build a responsive navigation bar that adapts to desktop, tablet, and mobile screen sizes.

On smaller screens, a hamburger button opens and closes the navigation menu.

## Learning Objectives
- Create navigation menus using HTML.
- Style navigation with CSS Flexbox.
- Use media queries.
- Create a hamburger menu.
- Use JavaScript to toggle CSS classes.
- Update accessibility attributes with JavaScript.

## Technologies
- HTML5
- CSS3
- JavaScript

## Project Structure
```text
06-Responsive-Navigation/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Features
- Desktop navigation links.
- Mobile hamburger menu.
- Open and close menu functionality.
- Menu closes after selecting a link.
- Sticky navigation header.
- Smooth scrolling.
- Accessible menu button labels and expanded state.

## Key Concepts

### CSS Flexbox
```css
display: flex;
justify-content: space-between;
align-items: center;
```

### Media Queries
```css
@media (max-width: 768px) {
  /* Mobile navigation styles */
}
```

### JavaScript Class Toggle
```javascript
navLinks.classList.toggle("active");
```

### Accessibility
The menu button uses `aria-expanded` to communicate whether the mobile menu is open or closed.

## Testing
Test the navigation at:
- Desktop: 1200px
- Tablet: 768px
- Mobile: 375px

Check that:
- Desktop links display horizontally.
- The hamburger button appears on mobile.
- Clicking the button opens and closes the menu.
- Clicking a navigation link closes the menu.
- The page has no horizontal scrolling.

## Author
**Yirgalem Birhanie**

GitHub: [@YirgaTech](https://github.com/YirgaTech)

## Repository
[Full-Stack-Developer-Journey](https://github.com/YirgaTech/Full-Stack-Developer-Journey)

---
Keep building, keep practicing, and keep growing as a developer!
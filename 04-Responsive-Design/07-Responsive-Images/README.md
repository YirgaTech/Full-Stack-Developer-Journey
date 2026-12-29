# Responsive Images

## Overview
This project demonstrates how to display images that adapt to different screen sizes using HTML and CSS.

It covers responsive image sizing, object fitting, the picture element, and responsive image galleries.

## Learning Objectives
- Display images using HTML.
- Make images responsive with CSS.
- Understand `width: 100%` and `height: auto`.
- Use `object-fit` and `object-position`.
- Use the HTML `<picture>` element.
- Understand responsive image selection.

## Technologies
- HTML5
- CSS3

## Project Structure
```text
07-Responsive-Images/
├── index.html
├── style.css
├── images/
│   ├── desktop.jpg
│   ├── mobile.jpg
│   └── profile.jpg
└── README.md
```

## Features
- Responsive image sizing.
- Object-fit cover and contain examples.
- Picture element for different screen sizes.
- Responsive image gallery.
- Desktop, tablet, and mobile layouts.

## Key Concepts

### Responsive Image
```css
img {
  max-width: 100%;
  height: auto;
}
```

### Object Fit
```css
img {
  width: 100%;
  height: 250px;
  object-fit: cover;
}
```

### Picture Element
```html
<picture>
  <source media="(max-width: 600px)" srcset="images/mobile.jpg">
  <img src="images/desktop.jpg" alt="Responsive example">
</picture>
```

The browser uses the matching source when its media condition is satisfied.

## Testing
Test at:
- Desktop: 1200px
- Tablet: 768px
- Mobile: 375px

Check that:
- Images stay inside their containers.
- Images resize without distortion.
- The picture element selects the appropriate source.
- The gallery adjusts to smaller screens.
- No horizontal scrolling occurs.

## Author
**Yirgalem Birhanie**

GitHub: [@YirgaTech](https://github.com/YirgaTech)

## Repository
[Full-Stack-Developer-Journey](https://github.com/YirgaTech/Full-Stack-Developer-Journey)

---
Keep building, keep practicing, and keep growing as a developer!
# Homepage — The Odin Project

A responsive personal homepage built with **HTML5 and CSS3** as part of The Odin Project's Advanced HTML and CSS curriculum.

The project showcases a personal developer profile, selected projects, social links, and contact information in a clean, responsive layout.

## Preview

### 1. Homepage Preview

![Homepage Preview](./screenshots/hero-preview.png)

### 2. Footer Preview

![Footer Preview](./screenshots/footer-preview.png)


## Features

- **About Me Section:** Personal introduction with a profile image and social media links.
- **My Work Section:** Project showcase displayed using a responsive card grid.
- **Contact Section:** Contact information, email link, social media links, and a developer workspace image.
- **Responsive Layout:** Adapts to desktop, tablet, and mobile screen sizes.
- **Interactive Hover Effects:** Smooth transitions and visual feedback on links and project cards.
- **Custom Typography:** Uses Playfair Display and Roboto from Google Fonts.
- **Modern Styling:** Teal color scheme, card shadows, spacing, and visual hierarchy.

## Technologies Used

- HTML5
- CSS3
- CSS Grid
- Flexbox
- CSS Custom Properties
- Media Queries
- Google Fonts

## Layout & Responsive Design

The homepage is divided into three main sections:

### 1. Hero / About Me
- Profile image with an overlaid name.
- About Me content and social media links.
- Teal diagonal background using `clip-path`.
- Desktop layout using Flexbox.

### 2. My Work
- Six project cards showcasing previous work.
- Three-column grid on desktop.
- Two-column grid on tablets.
- Single-column layout on mobile.
- Hover effects on project cards.

### 3. Contact Footer
- Contact information and social media links.
- Developer workspace image.
- Two-column layout on desktop and tablet.
- Stacked layout on mobile.

### Responsive Breakpoints

| Screen Size | Layout |
|---|---|
| Desktop | Three-column project grid and two-column footer |
| Tablet (601px–1024px) | Two-column project grid |
| Mobile (320px–600px) | Single-column layout |

## Project Structure

```text
homepage/
├── assets/
│   ├── profile.jpeg
│   ├── battleship.png
│   ├── weather.png
│   └── admin-dashboard.png
├── screenshots/
│   ├── desktop-preview.png
│   └── mobile-preview.png
├── index.html
├── style.css
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Noorullah814/the-odin-project.git
```

### 2. Navigate to the Project Folder

```bash
cd the-odin-project
```

Navigate to the directory containing this homepage project.

### 3. Run the Project

Open `index.html` in your browser or use the VS Code Live Server extension.

No additional dependencies or build tools are required.

## Concepts Practiced

- Semantic HTML structure.
- CSS Flexbox and Grid layouts.
- Responsive web design.
- CSS media queries.
- CSS custom properties.
- Image positioning and `object-fit`.
- Float-based text wrapping.
- CSS `clip-path` for decorative backgrounds.
- Hover and focus states.
- Typography and visual hierarchy.
- Mobile-first considerations and responsive layout adjustments.

## Learning Outcome

This project strengthened my understanding of responsive web design and advanced CSS layout techniques. It provided practical experience building a complete homepage that adapts to different screen sizes while maintaining a consistent visual structure and user experience.

## The Odin Project

[Advanced HTML and CSS — The Odin Project](https://www.theodinproject.com/paths/full-stack-javascript/courses/advanced-html-and-css)

## 👨‍💻 Author

**Noor Ullah**

- GitHub: [Noorullah814](https://github.com/Noorullah814)
- Repository: [The Odin Project](https://github.com/Noorullah814/the-odin-project)

---

*Part of my journey through The Odin Project's Full Stack JavaScript curriculum.*

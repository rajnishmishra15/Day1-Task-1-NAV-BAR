# 🌐 Digital Agency — Responsive Website

A modern, responsive website built with **HTML, CSS (Flexbox & Grid)** and **vanilla JavaScript**. No CSS frameworks are used.

---

## 🚀 Highlights & New Features

- Responsive, sticky navbar with desktop links and a mobile hamburger menu.
- Dark / Light theme toggle in the navbar (persists via `localStorage`).
- Hero section with clear CTAs.
- Services laid out with CSS Grid; cards have glassy backgrounds and hover lift micro-interactions.
- Buttons animate on hover/press for subtle feedback.

---

## 🛠 Tech Stack

- HTML5
- CSS3 (Custom properties, Flexbox, Grid)
- JavaScript (ES6)

---

## 📁 Files of Interest

- `index.html` — markup and the new theme toggle button.
- `style.css` — variables, `body.light` overrides for light mode, hover/micro-interaction styles, sticky navbar rules.
- `script.js` — mobile menu toggle, close-on-link-click, active link highlighting, theme toggle and persistence.
- `Prompts.md` — updated to document prompts and implemented changes.

---

## ▶ How to Run / Quick Start

1. Open the project folder in your file manager or editor.
2. Open `index.html` in a browser (double-click or right-click → Open with).

No build step or server is required for basic testing.

---

## ✅ Quick Test Checklist

1. Open [index.html](index.html) in a browser.
2. Verify the navbar stays at the top while scrolling (sticky).
3. Resize the window to mobile width and click the hamburger to open/close the menu.
4. Click any nav link — on small screens the menu should close automatically.
5. Click the moon/sun button in the navbar to toggle theme; reload the page — the selected theme should persist.
6. Hover the CTAs and service cards to observe micro-interactions (scale / lift and shadow).

---

## 🔧 Developer Notes

- Theme toggle works by toggling the `light` class on `<body>`; CSS variables in `body.light` override colors.
- Theme is stored in `localStorage` under the key `theme` with values `'light'` or `'dark'`.
- Micro-interactions use CSS transforms and transitions for smooth, accessible feedback.

---

## 👷‍♂️ Future Improvements

- Replace emoji icons with accessible SVG icons.
- Add smooth navbar background transition on scroll.
- Add an optional contact form with validation and backend integration.

---

## 👨‍💻 Author

**Rajnish Mishra**

---

If you'd like, I can also commit these documentation updates and run a quick local preview script.

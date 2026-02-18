# 🤖 AI Prompts & Implemented Changes

This document records the prompts used and the UI/UX changes implemented in the project.

---

## 🧩 Main Project Prompt (summary)

Create a responsive website that looks great on Mobile and Desktop with a simple navbar, hero, services, and footer. Use raw CSS (Flexbox/Grid) and vanilla JavaScript. No CSS frameworks.

---

## ✅ Implemented Features (matches code changes)

- Navbar
	- Logo at left and navigation links at right.
	- Mobile hamburger menu with animated toggle.
	- Sticky navbar (stays fixed at top while scrolling).
	- Dark/Light theme toggle button added to the navbar (`#themeToggle`).

- Hero
	- Large headline, supporting text and two CTAs (`Get Started`, `Our Services`).

- Services
	- Three service cards laid out with CSS Grid.
	- Cards have subtle glassy background and hover lift animation.

- Contact & Footer
	- Contact CTA and simple footer with social links.

---

## ✨ Micro-interactions added

- Buttons scale slightly on hover and press (`transform: scale(...)`).
- Service cards lift and increase shadow on hover (translate + shadow).
- Navbar hamburger animates and closes when a link is clicked.

---

## 🌓 Dark Mode Toggle

- A theme toggle button is present in the navbar and toggles the `light` class on `<body>`.
- Theme persists using `localStorage` (`theme` key).
- The script initializes the theme from `localStorage` or the `prefers-color-scheme` media query.

Usage notes:

- Toggle with the button in the navbar (moon/sun emoji).
- To default to light mode programmatically, set `localStorage.setItem('theme', 'light')` in the console and reload.

---

## 🔧 Files changed

- `index.html` — added `#themeToggle` button and improved semantic sections.
- `style.css` — variables, color system, `body.light` overrides, hover and transition rules for buttons and cards, sticky navbar styling.
- `script.js` — mobile menu toggle, close-on-click behavior, active-link on scroll, theme toggle and persistence logic.

---

## ▶ Quick test checklist

1. Open [index.html](index.html) in a browser.
2. Verify the navbar stays at top when scrolling.
3. Click the hamburger on small screens to open/close the menu.
4. Click navigation links — mobile menu should close.
5. Click the moon/sun button in the navbar to switch themes; reload — theme should persist.
6. Hover buttons and service cards to see micro-interactions (scale / lift).

---

## ⚙️ Developer notes

- Theme is toggled by adding/removing the `light` class on `<body>` and stored in `localStorage` as `theme` (`'light'` or `'dark'`).
- CSS uses custom properties (variables) to make theme overrides straightforward — adjust `:root` and `body.light` values in `style.css`.

---

If you'd like, I can:

- Replace emoji icons with accessible SVG icons.
- Add a smooth navbar background transition on scroll.
- Wire a simple contact form that sends email via `mailto:` or a lightweight backend endpoint.


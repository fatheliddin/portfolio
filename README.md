<div align="center">

# Fazliddin Abdulazizov

### Front-end developer · Portfolio

Clean code, careful details and interfaces that look refined on any screen.

[![Live demo](https://img.shields.io/badge/Live_demo-fatheliddin.github.io%2Fportfolio-C8A96A?style=for-the-badge&labelColor=0E0F0D)](https://fatheliddin.github.io/portfolio/)

![React](https://img.shields.io/badge/React_18-0E0F0D?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-0E0F0D?style=flat-square&logo=vite&logoColor=C8A96A)
![Three.js](https://img.shields.io/badge/Three.js-0E0F0D?style=flat-square&logo=threedotjs&logoColor=white)
![Languages](https://img.shields.io/badge/UZ_·_EN_·_RU-0E0F0D?style=flat-square&labelColor=0E0F0D&color=C8A96A)

<br />

<img src="assets/preview.png" alt="Portfolio preview" width="860" />

</div>

<br />

## About

A personal portfolio in a modern luxury style: a dark canvas, champagne-gold accents and a serif display face. A Three.js scene sits behind the page and reacts to scrolling, while content reveals softly as it enters the screen.

## Features

- **Three languages**: Uzbek, English and Russian, with a switcher in the navbar. The choice is remembered.
- **Scroll-driven 3D background**: a gold wireframe torus knot and particle field built with Three.js, eased so it follows the scroll smoothly.
- **Smooth reveal animations**: elements fade in one after another as you scroll.
- **Skills with logos**: a minimal ruled grid of brand icons that turn gold on hover.
- **Working navbar**: smooth scrolling, active section highlighting and a mobile menu.
- **Contact form**: messages are delivered straight to my inbox, no backend needed.
- **Accessible and responsive**: keyboard focus states, labelled controls, `prefers-reduced-motion` respected, tested down to 375 px.

## Tech stack

| | |
|---|---|
| UI | React 18 |
| Build | Vite, `vite-plugin-singlefile` |
| 3D | Three.js |
| Icons | Simple Icons (inline SVG) |
| Fonts | Cormorant Garamond, Manrope |
| Contact | [FormSubmit](https://formsubmit.co) |

## Getting started

```bash
git clone https://github.com/fatheliddin/portfolio.git
cd portfolio
npm install
npm run dev
```

Open the address Vite prints (usually `http://localhost:5173`).

### Build

```bash
npm run build        # outputs one self-contained dist/index.html
npm run build:docs   # same, but into docs/ for GitHub Pages
```

## Project structure

```
src/
├── App.jsx      sections, navbar, language switcher, contact form
├── Scene.jsx    Three.js background scene
├── i18n.js      Uzbek, English and Russian text
├── icons.js     brand icon paths
└── styles.css   design tokens and styles
docs/            built site served by GitHub Pages
```

## Deploy on GitHub Pages

1. Run `npm run build:docs` and commit the `docs/` folder.
2. In the repository open **Settings → Pages**.
3. Set **Source** to *Deploy from a branch*, choose `main` and the `/docs` folder, then save.

The site appears at `https://fatheliddin.github.io/portfolio/`.

## Contact form setup

The form posts to FormSubmit. The first time a message is sent, FormSubmit emails a confirmation link to the receiving address. Confirm it once and every later message arrives normally. To use your own address, change `EMAIL` in `src/App.jsx`.

## Contact

- Email: [abdulazizovfazliddin487@gmail.com](mailto:abdulazizovfazliddin487@gmail.com)
- Telegram: [@FazliddinAbdulazizov](https://t.me/FazliddinAbdulazizov)
- GitHub: [@fatheliddin](https://github.com/fatheliddin)

<br />

<details>
<summary><b>🇺🇿 O‘zbekcha qisqacha</b></summary>

<br />

Bu mening shaxsiy portfolio saytim. Zamonaviy luxury uslubda: qora fon, oltin ranglar va nafis serif shrift. Orqa fonda Three.js sahnasi skroll bilan birga harakatlanadi, elementlar esa ekranga kirganda yumshoq paydo bo‘ladi.

**Imkoniyatlar:** uch til (o‘zbek, ingliz, rus), skrollga bog‘langan 3D fon, logotiplar bilan ko‘nikmalar bo‘limi, ishlaydigan navbar va to‘g‘ridan-to‘g‘ri emailga yuboriladigan aloqa formasi.

**Ishga tushirish:**

```bash
npm install
npm run dev
```

**Tayyor sayt:** `npm run build:docs` buyrug‘i `docs/` papkasini yaratadi. GitHub'da *Settings → Pages* bo‘limida `main` tarmog‘i va `/docs` papkasini tanlang.

</details>

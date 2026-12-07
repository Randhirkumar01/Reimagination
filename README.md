
# 🎤 InteractUp — Reimagined

> A concept redesign of [interactup.in](https://interactup.in) built for the **InteractUp Nexus National Hackathon (Round 1)**.

A reimagined InteractUp website that adapts to how confident you feel about speaking up, featuring a **personalised 4-week path**, an **interactive community map**, a **gallery**, and a **speaking-prompt timer**.

Built with **plain HTML, CSS, and JavaScript** — no build step, no dependencies, no backend.

---

## ✨ Features

| Feature | Description |
|---|---|
| **Adaptive 4-Week Path** | Personalised learning journey based on your confidence level |
| **Interactive Community Map** | Visualise and explore the InteractUp community network |
| **Gallery & Lightbox** | SVG scene art gallery with full-screen lightbox viewing |
| **Speaking-Prompt Timer** | Footer-mounted timer for impromptu speaking practice |
| **Hero Ripples & Rotating Headline** | Engaging hero section with dynamic animations |
| **Track Tabs & Path Builder** | Navigate between tracks and customise your learning path |
| **Join Message Builder** | Craft and preview your InteractUp join message |
| **Light / Dark Theme** | Toggle between themes with smooth transitions |
| **Scroll Progress Indicator** | Visual progress bar as you scroll through the page |
| **Fully Responsive** | Works beautifully on desktop, tablet, and mobile |

---

## 📁 Project Structure

```
├── index.html        # Page structure and content
├── style.css         # Design tokens, light/dark themes, layout & components
├── script.js         # All interactive behaviour and animations
└── README.md         # This file
```

---

## 🚀 Getting Started

### Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/Randhirkumar01/Reimagination.git
   cd Reimagination
   ```

2. Open `index.html` directly in your browser, **or** run a local server:
   ```bash
   npx serve .
   ```

### Deploy

#### Vercel
Import this repository into Vercel or drag the folder into the Vercel dashboard.

> **Live Link:** [reimagination-omega.vercel.app](https://reimagination-omega.vercel.app/)

---

## 🛠️ Built With

- **HTML5** — Semantic page structure
- **CSS3** — Custom properties (design tokens), flexbox, grid, animations, responsive design
- **Vanilla JavaScript (ES6+)** — DOM manipulation, event handling, dynamic content generation

No frameworks. No build tools. No dependencies.

---

## 📝 Notes

- **Gallery tiles** are generated SVG scene art. Swap in real event photos by replacing the `scene(...)` calls in `script.js` with `<img>` tags.
- **Community figures** are sourced from InteractUp's public materials — verify before any public launch.
- This project was built with **AI assistance** (Claude). This has been disclosed as required by the hackathon submission guidelines.

---

## 📄 License

This project is provided as-is for educational and hackathon purposes.

---

## 👤 Author

**Randhir Kumar** — [@Randhirkumar01](https://github.com/Randhirkumar01)

---

## 🙏 Acknowledgements

- Built for the **InteractUp Nexus National Hackathon (Round 1)**
- Concept inspired by [interactup.in](https://interactup.in)
```
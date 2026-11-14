# Avinash Reddy — Developer & CSE Portfolio

A modern, high-performance portfolio website built in the exact visual design and aesthetic of the [Figma Portfolio Prototype](https://www.figma.com/proto/4xk3jx00huukSbrjTLbmqf/Portfoloio--Community-?node-id=7-14&p=f&t=QvJkpos0tkgWFRjZ-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1).

---

## 🎨 Design System & Fidelity Breakdown

| Section | Figma Specification | Implementation |
| :--- | :--- | :--- |
| **Top Bar** | Minimal editorial header with live status dot & bio summary | Pulsing status indicator, `© Code by Avinash`, right-aligned bio tagline |
| **Hero Studio Card** | Neutral cool grey studio backdrop (`#E2E4E8`) with giant typography watermark | Oversized `CREATIVE DEVELOPER & CSE` watermark behind Avinash's framed portrait cutout with hover color transition and top-right `↗` action circle |
| **Floating Dock** | Apple macOS / Dynamic Island dark pill navigation | 7 interactive icons with frosted glass blur, magnification physics, active section indicator, and tooltips |
| **About Section** | 2-column asymmetric editorial layout | Bold lead statement paired with SRM CSE background (**9.35 CGPA**) and link to accepted research paper |
| **Research Spotlight** | Accepted IEEE publication spotlight card with architecture pipeline diagram | **Graph-Conditioned Decision Transformers for Automated Classical Dance Generation** (Lead Author: Chinthalacheruvu Avinash Reddy) with 100% validity, +25.4% continuity, >80 FPS generation, and diagram zoom |
| **Project Showcase** | 2-column rounded cards with circular arrow buttons | 4 key engineering projects including **ShopEZ** (React/Node/Express/MongoDB e-commerce platform with UPI payment verification) + **live interactive Ananta clock widget** & **live interactive Circular Queue memory visualizer** + architecture deep-dive modal |
| **Skills Bento Grid** | Ultra-sleek **Dark Theme** (`#0A0A0A`) with charcoal cards (`#161618`) | 14 modular Bento cards: Front-End, Programming Languages (**C, C++, Java, Python, PHP**), **Machine Learning & Generative AI** (LLMs, Prompt Engineering, RAG), Core CS (DSA, OOP, DBMS), Database, Academic Highlight (**9.35 CGPA**), Version Control, Schooling, Soft Skills, Languages, Live GitHub Telemetry |
| **Contact Section** | Monospace kicker, headline, and overlapping electric blue CTA | `"That's all for now."` + `"Got an idea or project in mind? / Let's talk"` with 140px electric blue circular CTA (`Get in touch ↗`) and one-click copy email button with toast notification |
| **Footer Banner** | Inverted full-bleed marquee signature | Giant `Avinashhhhhh` typography with top-right scroll-to-top button and social links |
| **Micro-Interactions** | Dynamic cursor, spring physics & sound effects | Custom dual-ring cursor follower, Web Audio UI click sound engine (with mute toggle), and smooth scrollspy |

---

## 🚀 How to Run Locally

### Option 1: Direct File Opening
Double-click `index.html` in your file explorer to open the portfolio instantly in Chrome, Edge, Brave, or Safari.

### Option 2: Local HTTP Server
Run in PowerShell / Terminal:
```bash
python -m http.server 8899
```
Then open `http://localhost:8899` in your web browser.

---

## 🌐 One-Click Deployment Options

### GitHub Pages (Recommended)
1. Initialize git in this directory or push to your repository:
   ```bash
   git init
   git add .
   git commit -m "feat: modern figma-style portfolio"
   git remote add origin https://github.com/avinashreddych21/portfolio.git
   git push -u origin main
   ```
2. In your GitHub repo settings, navigate to **Pages** &rarr; select **Deploy from a branch** (`main` / `/ root`).
3. Your portfolio will be live at `https://avinashreddych21.github.io/portfolio`!

### Vercel / Netlify
- Drag and drop this folder directly into [Vercel Dashboard](https://vercel.com) or [Netlify Drop](https://app.netlify.com/drop) for instant global edge deployment.

---

## 📁 File Structure

```text
├── index.html                   # Main portfolio webpage
├── styles.css                   # Complete design system & responsive styling
├── script.js                    # Interactive engine, clock, queue visualizer & modal
├── PORTFOLIO_GUIDE.md           # Documentation & design overview
├── assets/
│   ├── img/
│   │   └── photo.jpeg           # Avinash's high-resolution portrait
│   └── docs/
│       └── Avinash_Reddy_Resume.docx  # Downloadable resume document
└── portfolio/                   # Standalone mirrored copy for separate repo usage
```

# GIRINDRA MOHAN.WORK

Personal portfolio website for **Girindra Mohan** — Cloud & IoT Engineer and Team Lead based in Pune, India.

Built with **React 18**, **Vite**, and **Tailwind CSS**, featuring a Swiss editorial brutalist design, interactive 72-tick radial dial, Skills Ring curriculum, procedural Web Audio soundscapes, light/dark theme mode, and a standalone ATS-friendly resume page.

Live at: **https://girindrag.github.io/**

---

## Features

- **Interactive Radial Dial Hero**: 72-tick rotary discipline dial with wheel/drag tuning and procedural Web Audio tactile feedback.
- **Light & Dark Theme System**: Charcoal dark mode (`#0B0B0B`) and porcelain light mode (`#F8F6F0`) with `localStorage` persistence, system-preference detection, anti-FOUC bootstrap script, and `T` keyboard shortcut.
- **Selected Work Showcase**: 9 projects combining 4 enterprise Cloud/IoT case studies and 5 public GitHub repositories with category filters (`All`, `Cloud & IoT`, `Courses`, `Apps`), terminal log previews, and direct repository links.
- **Skills Ring & Curriculum**: 6 core pillars (Cloud, Kubernetes, Automation, Linux, Networking, Terraform) with CLI references and documentation links.
- **Procedural Web Audio Engine**: Zero-asset ambient soundscapes (`Pulse` and `Drift`) muted by default until user interaction.
- **Custom Cursor & Accessibility**: Dual-layer spotlight cursor on fine-pointer desktop devices, automatically disabled on touch devices and when `prefers-reduced-motion: reduce` is enabled.
- **Standalone Resume (`resume.html`)**: Print-ready resume page with one-click PDF download (`public/Girindra_Mohan_Resume.pdf`).
- **SEO & Social Sharing**: Open Graph / Twitter Card metadata, generated `og-preview.png`, canonical URL, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`.

---

## Tech Stack

- **Framework**: React 18
- **Bundler**: Vite 5
- **Styling**: Tailwind CSS 3 + custom CSS variables/keyframes
- **Icons**: Lucide React + custom social SVGs
- **Deployment**: GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)

---

## Local Development

```bash
git clone https://github.com/girindrag/girindrag.github.io.git
cd girindrag.github.io

npm install
npm run dev      # Start Vite dev server
npm run build    # Build production bundle to dist/
npm run preview  # Preview production bundle
npm run check    # Verify required assets and production build
```

---

## Repository Structure

```text
├── .github/workflows/deploy.yml   # Check, build, and GitHub Pages deploy pipeline
├── docs/                          # Architecture & decision records
├── public/
│   ├── Girindra_Mohan_Resume.pdf  # Downloadable PDF resume
│   ├── og-preview.png             # 1200x630 Open Graph preview image
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/                # Active portfolio UI components (12 modules)
│   ├── context/ThemeContext.jsx   # Light/dark theme state & keyboard shortcut
│   ├── data/                      # Single source of truth for portfolio & skills data
│   ├── utils/audioEngine.js       # Procedural Web Audio API synthesizer
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── resume.html
```

---

## Contact

- **Email**: [iamgirindra@gmail.com](mailto:iamgirindra@gmail.com)
- **LinkedIn**: [linkedin.com/in/girindrag](https://www.linkedin.com/in/girindrag/)
- **GitHub**: [github.com/girindrag](https://github.com/girindrag)
- **Resume**: [girindrag.github.io/resume.html](https://girindrag.github.io/resume.html) (full contact details included)
- **Location**: Pune, India

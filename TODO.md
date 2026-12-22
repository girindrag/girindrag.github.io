# Project Roadmap & Task Tracker (`TODO.md`)

This file tracks the current state, recent releases, and planned enhancements for `girindrag.github.io`.

---

## 🟢 Completed Milestones

- [x] **Tom de Koning & Nakiti Design Overhaul**: Integrated luxury brutalism typography, 4-red-dots diamond motif, and deep charcoal/cream palette.
- [x] **Skhiladze Radial Dial Hero Centerpiece**: Replaced kinetic running marquee with the interactive 72-tick rotary dial tuner as the primary hero centerpiece, with clean minimal context bar.
- [x] **Procedural Web Audio Engine**: Zero-asset generative ambient soundscapes (`Pulse` synth arpeggios & `Drift` lush pads) with instant click and chime feedback.
- [x] **Interactive Sound Bar**: Redesigned bottom dock pill button with 5 animated equalizer bars (`Sound on`) and 5 muted dots (`Sound off`).
- [x] **Skhiladze Interactive Cursor**: Dual-layer precision cursor with ambient radial spotlight (`.cur-light`), glowing core dot (`.cur__p`), magnetic hover ring (`.cur__r`), dynamic action badges (`.cur__l`), and exponential lerp motion physics.
- [x] **Skhiladze Radial Dial Tuner**: Interactive circular wheel with 72 dial ticks, 12 disciplines, glowing orange indicator needle, "CLICK TO TUNE IN" prompt, spiderweb background radial lines, drag & wheel rotation, and procedural audio synthesis (mechanical tick, rattle, whoosh, dock, and strike).
- [x] **Skills Ring & Masterclass Curriculum**: Added "SKILLS RING" to MENU and interactive section with 6 core pillars (Cloud, Kubernetes, Automation, Linux, Networking, Terraform) structured from Start to End with IoT and System Administrator application guides, verified CLI commands, and official documentation links.
- [x] **Editorial Resume Page (`resume.html`)**: Clean standalone resume view styled with site typography, ATS-friendly semantic markup, and PDF download button.
- [x] **CI/CD Reliability**: Fixed GitHub Actions workflow race condition by separating `build` and `deploy` jobs for 100% reliable GitHub Pages deployment.
- [x] **Light & Dark Theme System**: Luxury Swiss brutalist light palette (porcelain `#F8F6F0` & obsidian `#121214`), header & dock toggle buttons, drawer selector, keyboard shortcut (`T` guarded against modifier keys), anti-FOUC bootstrap script, localStorage persistence, and system preference detection.
- [x] **OG Meta Tags, Social Preview & SEO**: Added Open Graph / Twitter Card tags, generated `public/og-preview.png` (1200×630), canonical URL, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`.
- [x] **Interactive Project Filters & Real GitHub Showcase**: Added 5 public GitHub repos (`devops-mastery-course`, `python-mastery-course`, `Bash-Shell-Scripting`, `MI-TV-launcher-apple-style`, `partydj`) alongside 4 enterprise case studies with category filter tabs (`All`, `Cloud & IoT`, `Courses`, `Apps`) and direct GitHub links.
- [x] **Accessibility, Privacy & Cleanup**: Added `prefers-reduced-motion` support, trimmed unused Google Fonts weights, removed phone number from homepage/README (kept in `resume.html` only), deleted 31 unused legacy components, refreshed `README.md`, and added post-build verification (`npm run check`) to CI.
- [x] **Agent Infrastructure**: Created `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, `.agents/skills/`, and `TODO.md` for fast, autonomous updates.

---

## 🟡 In Progress / Active Backlog

- [ ] **Lighthouse 100/100 Audit**: Run automated Lighthouse checks across Performance, Accessibility, Best Practices, and SEO.

---

## 📋 Fast Change Checklist for Agents

When making updates:
1. Check `AGENTS.md` for rules and design constraints.
2. Edit `src/data/portfolioData.js` for content/data changes.
3. Test build: `npm run build`.
4. Commit, push to `main`, and verify deployment via `.agents/skills/deploy-and-verify/SKILL.md`.

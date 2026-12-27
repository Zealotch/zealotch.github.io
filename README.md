<div align="center">

<a href="https://zealotch.github.io">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=21&duration=2600&pause=1200&color=38BDF8&center=true&vCenter=true&width=720&height=48&lines=zealotch%40portfolio%3A~%24+.%2Finit+--v2;CS+Student+%2F%2F+Extensions%2C+Utilities+%26+Automation;Live+at+zealotch.github.io" alt="zealotch@portfolio:~$" />
</a>

<p>
  <a href="https://zealotch.github.io">
    <img src="https://img.shields.io/badge/live-zealotch.github.io-38bdf8?style=flat-square&labelColor=09090b" alt="Live Site" />
  </a>
  <a href="https://github.com/Zealotch/zealotch.github.io/actions/workflows/deploy.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/Zealotch/zealotch.github.io/deploy.yml?branch=main&label=deploy&style=flat-square&labelColor=09090b&color=34d399" alt="Deploy Status" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Astro-7-18181b?style=flat-square&labelColor=09090b&logo=astro&logoColor=f4f4f5" alt="Astro 7" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-18181b?style=flat-square&labelColor=09090b&logo=tailwindcss&logoColor=38bdf8" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-18181b?style=flat-square&labelColor=09090b&logo=typescript&logoColor=38bdf8" alt="TypeScript" />
  <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-18181b?style=flat-square&labelColor=09090b&logo=greensock&logoColor=34d399" alt="GSAP" />
  <img src="https://img.shields.io/badge/Lenis-Smooth_Scroll-18181b?style=flat-square&labelColor=09090b" alt="Lenis" />
</p>

<br />

<a href="https://zealotch.github.io">
  <img src=".github/assets/preview.png" alt="Zealotch Portfolio v2.0 Preview" width="100%" />
</a>

</div>

---

<details open>
<summary><code>$ cat mission.txt</code></summary>

<br />

Personal portfolio **v2.0** for **Zealotch** — a minimalist dark-mode scrollytelling site engineered for speed, low JS overhead, and restrained motion.

- **Interactive Terminal Hero (`HeroTerminal.astro`):** Working shell input with `help`, `whoami`, `projects`, `stack`, and `clear`, keyboard command history (`↑`/`↓`), and one-tap quick-command chips for mobile.
- **Mood-Morphing Scrollytelling (`ProjectStage.astro` + `ProjectModal.astro`):** Desktop sticky split-screen powered by GSAP `ScrollTrigger` (`gsap.matchMedia()`) that smoothly morphs `--accent-glow` per project, paired with a schema-validated Astro Content Collection (`src/content/projects/*.json`) and an accessible detail modal.
- **Late Night Interests (`BentoHobbies.astro`):** Asymmetric Bento grid backed by lightweight H.264 looping MP4s (`~1.8 MB` total, down from `16.7 MB` GIFs) with subtle grayscale-to-color hover transitions.
- **Live Context & Accessibility (`LiveClockWidget.astro`):** Real-time `Asia/Jakarta` (WIB) clock with `IntersectionObserver` footer anti-overlap and full `@media (prefers-reduced-motion: reduce)` handling.

</details>

<details>
<summary><code>$ ls -la ./architecture</code></summary>

<br />

| Layer | Technology |
| :--- | :--- |
| Framework | Astro 7 (Static Site Generation, Content Layer API) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), `Plus Jakarta Sans` & `JetBrains Mono` |
| Motion & Scroll | GSAP (`ScrollTrigger`) synchronized with Lenis via `gsap.ticker` |
| Type Safety | TypeScript Strict + Zod schema validation (`astro/zod`) |
| CI / CD | GitHub Actions (`deploy.yml`) → GitHub Pages |

```text
zealotch.github.io/
├── .github/
│   ├── assets/preview.png           # Repository preview image
│   └── workflows/deploy.yml         # Auto-build & deploy to GitHub Pages
├── public/
│   ├── favicon.svg
│   └── media/                       # Project icons & lightweight hobby MP4s
└── src/
    ├── components/
    │   ├── Navbar.astro             # Sticky nav + active section observer
    │   ├── LiveClockWidget.astro    # Real-time WIB clock + footer fade
    │   ├── HeroTerminal.astro       # 2-column hero + interactive shell
    │   ├── ProjectStage.astro       # Sticky split-screen scrollytelling
    │   ├── ProjectModal.astro       # Accessible project detail modal
    │   ├── BentoHobbies.astro       # Asymmetric bento interests grid
    │   └── FooterContact.astro      # GitHub, Discord & Email click-to-copy
    ├── content/projects/*.json      # Project entries (1 JSON per project)
    ├── content.config.ts            # Astro Content Layer Zod schema
    ├── layouts/BaseLayout.astro     # SEO meta, ambient glow, Lenis + GSAP
    ├── pages/index.astro
    └── styles/global.css
```

</details>

<details>
<summary><code>$ npm run dev</code></summary>

<br />

```bash
git clone https://github.com/Zealotch/zealotch.github.io.git
cd zealotch.github.io
npm install
npm run dev
```

Verification & production preview:

```bash
npx astro check && npm run build
npm run preview
```

> Adding a new project only requires dropping a JSON file into `src/content/projects/` matching the schema in `src/content.config.ts`.

</details>

---

<div align="center">
  <sub><code>zealotch.github.io</code> · Built with Astro, Tailwind CSS, GSAP &amp; Lenis</sub>
</div>

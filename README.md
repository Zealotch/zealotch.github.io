<div align="center">

<a href="https://zealotch.github.io"><img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=21&duration=2600&pause=1200&color=F4F4F5&center=true&vCenter=true&width=720&height=48&lines=zealotch%40portfolio%3A~%24+.%2Finit+--v2;CS+Student+%2F%2F+Extensions%2C+Utilities+%26+Automation;Live+at+zealotch.github.io" alt="zealotch@portfolio:~$" /></a>

<p>
  <a href="https://zealotch.github.io"><img src="https://img.shields.io/badge/live-zealotch.github.io-38bdf8?style=flat-square&labelColor=09090b" alt="Live Site" /></a>
  <a href="https://github.com/Zealotch/zealotch.github.io/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/Zealotch/zealotch.github.io/deploy.yml?branch=main&label=deploy&style=flat-square&labelColor=09090b&color=34d399" alt="Deploy Status" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Astro-7-18181b?style=flat-square&labelColor=09090b&logo=astro&logoColor=f4f4f5" alt="Astro 7" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-18181b?style=flat-square&labelColor=09090b&logo=tailwindcss&logoColor=38bdf8" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-18181b?style=flat-square&labelColor=09090b&logo=typescript&logoColor=38bdf8" alt="TypeScript" />
  <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-18181b?style=flat-square&labelColor=09090b&logo=greensock&logoColor=34d399" alt="GSAP" />
  <img src="https://img.shields.io/badge/Lenis-Smooth_Scroll-18181b?style=flat-square&labelColor=09090b" alt="Lenis" />
</p>

<br />

<a href="https://zealotch.github.io"><img src=".github/assets/preview.png" alt="zealotch.github.io preview" width="100%" /></a>

</div>

---

Source code for my personal portfolio at [zealotch.github.io](https://zealotch.github.io), built with Astro, Tailwind CSS, GSAP, and Lenis. It pairs an interactive terminal hero with scroll-driven project breakdowns, hobby clips, and quick contact links.

### Featured Projects

| Project | What it does |
| :--- | :--- |
| [**ImmerseTL**](https://github.com/Zealotch/ImmerseTL) | YouTube subtitle translator extension |
| [**TransChat**](https://github.com/Zealotch/TransChat) | YouTube live chat & comment translator |
| [**MediaForge**](https://github.com/Zealotch/MediaForge) | Desktop GUI for yt-dlp & FFmpeg |
| [**AetherSleep**](https://github.com/Zealotch/AetherSleep) | Scheduled sleep & hibernate utility |

---

<details>
<summary><strong>Architecture &amp; folder layout</strong></summary>

<br />

| Layer | Stack |
| :--- | :--- |
| Framework | Astro 7 (static output, Content Layer API) |
| Styling | Tailwind CSS v4, Plus Jakarta Sans & JetBrains Mono |
| Motion | GSAP ScrollTrigger synced with Lenis |
| Validation | TypeScript strict + Zod schemas |
| Deployment | GitHub Actions → GitHub Pages |

```text
zealotch.github.io/
├── .github/
│   ├── assets/preview.png
│   └── workflows/deploy.yml
├── public/
│   ├── favicon.svg
│   └── media/
└── src/
    ├── components/
    │   ├── Navbar.astro
    │   ├── LiveClockWidget.astro
    │   ├── HeroTerminal.astro
    │   ├── ProjectStage.astro
    │   ├── ProjectModal.astro
    │   ├── BentoHobbies.astro
    │   └── FooterContact.astro
    ├── content/projects/*.json
    ├── content.config.ts
    ├── layouts/BaseLayout.astro
    ├── pages/index.astro
    └── styles/global.css
```

</details>

<details>
<summary><strong>Run locally</strong></summary>

<br />

```bash
git clone https://github.com/Zealotch/zealotch.github.io.git
cd zealotch.github.io
npm install
npm run dev
```

To type-check and preview the production build:

```bash
npx astro check && npm run build
npm run preview
```

New projects can be added by creating a JSON file inside `src/content/projects/` matching the schema in `src/content.config.ts`.

</details>

---

<div align="center">
  <a href="https://zealotch.github.io">zealotch.github.io</a> · <a href="https://github.com/Zealotch">GitHub</a>
</div>

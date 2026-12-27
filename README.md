<div align="center">

# zealotch.github.io

Source code for my personal portfolio — rebuilt from static HTML into Astro with scrollytelling and an interactive terminal.

<p>
  <a href="https://zealotch.github.io"><img src="https://img.shields.io/badge/live-zealotch.github.io-38bdf8?style=flat-square&labelColor=09090b" alt="Live Site" /></a>
  <a href="https://github.com/Zealotch/zealotch.github.io/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/Zealotch/zealotch.github.io/deploy.yml?branch=main&label=deploy&style=flat-square&labelColor=09090b&color=34d399" alt="Deploy Status" /></a>
  <img src="https://img.shields.io/badge/Astro-7-18181b?style=flat-square&labelColor=09090b&logo=astro&logoColor=f4f4f5" alt="Astro" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-18181b?style=flat-square&labelColor=09090b&logo=tailwindcss&logoColor=38bdf8" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-18181b?style=flat-square&labelColor=09090b&logo=typescript&logoColor=38bdf8" alt="TypeScript" />
  <img src="https://img.shields.io/badge/GSAP-18181b?style=flat-square&logo=greensock&logoColor=34d399" alt="GSAP" />
  <img src="https://img.shields.io/badge/Lenis-18181b?style=flat-square" alt="Lenis" />
</p>

<br />

<a href="https://zealotch.github.io"><img src=".github/assets/preview.png" alt="zealotch.github.io preview" width="100%" /></a>

</div>

---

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
    ├── lib/github.ts
    ├── pages/index.astro
    └── styles/global.css
```

</details>

<details>
<summary><strong>Run locally</strong></summary>

<br />

```bash
npm install
npm run dev
npm run build
```

</details>

---

<div align="center">
  <a href="https://zealotch.github.io">zealotch.github.io</a> · <a href="https://github.com/Zealotch">github.com/Zealotch</a>
</div>

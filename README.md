# Arturo Yion Jaime — Software Engineering Portfolio

[![Live Site](https://img.shields.io/badge/Live-arturoyion.com-a78bfa?style=for-the-badge)](https://arturoyion.com)
[![Next.js 16](https://img.shields.io/badge/Next.js%2016-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript 5](https://img.shields.io/badge/TypeScript%205-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vercel Deploy](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

Personal engineering portfolio and case-study showcase for **Arturo Yion Jaime** (Full-Stack & Software Engineer), live at **[https://arturoyion.com](https://arturoyion.com)**. Built with **Next.js 16 (App Router)**, **React 19 (React Compiler enabled)**, and strict **TypeScript**.

---

## Engineering Architecture & Performance

- **React Server Components (RSC) First:** Sections (`Experience`, `Projects`, `Stack`, `About`, `Contact`) render as pure Server Components. Client JavaScript is isolated to interactive boundaries (`Nav`, `Hero`, `FrameBackground`, `FadeIn`, `ProjectCarousel`, `CopyEmailButton`).
- **Zero-Dependency Compositor Motion:** Removed `animejs` in favor of native CSS `@keyframes` and `IntersectionObserver`-driven `data-reveal-state` transitions on `opacity` and `transform`, preserving SSR Largest Contentful Paint (LCP) visibility and `prefers-reduced-motion` accessibility.
- **Strict Type Safety:** Zero `any` usage across `src/`, validated by TypeScript `noEmit` and ESLint 9 with React Compiler rules.
- **Optimized Media Pipeline:** Landscape `960x540` dual-codec background video (`WebM` VP9 + `MP4` H.264 + `WebP` poster), `800x800` `WebP` portrait, and inline `16:9` technical architecture SVGs (`3.1 MB` total `public/` footprint).
- **Technical SEO & Metadata:** Configured `metadataBase` (`https://arturoyion.com`), dynamic `opengraph-image.tsx` (`next/og`), `sitemap.ts`, `robots.ts`, and `Person` JSON-LD structured data.

---

## Featured Engineering Projects

| Project | Domain | Architecture & Stack | Key Outcomes |
| :--- | :--- | :--- | :--- |
| **[GlamStock](https://github.com/ArturoYJ/GlamStock)** | SME Inventory System | **SOA**, Next.js, Express.js, PostgreSQL, Docker, AWS, Zod | Migrated monolith to SOA; normalized 7-entity PostgreSQL schema (+1,500 SKUs); reduced integration errors by 70%. |
| **[SAVIA](https://github.com/ArturoYJ/FreshMarket)** | Recurrent Local Supply | **Hexagonal Architecture**, Next.js 16, Raw `pg` SQL, Zod, JWT `HttpOnly`, Playwright | Zero-ORM parameterized SQL with transactional `withTransaction` idempotent order generator and E2E verification. |
| **[Hugin & Munin](https://github.com/ArturoYJ/hugin_munin_ng)** | ZOOMAT Wildlife Management | **Hexagonal Architecture**, Kotlin, Ktor, Angular, PostgreSQL | Centralized +200 protected species records; decoupled domain logic from Ktor API; cut report generation to seconds. |
| **[EnlaceSeguro](https://github.com/ArturoYJ/Enlace-Seguro)** | Suspicious Link Sandbox | **Async Worker Queue**, Node.js, Expo, Headless Chromium, MongoDB, Docker | Decoupled mobile submission from headless Chromium detonation via background workers and CodeQL static checks. |
| **[PillUp](https://github.com/ArturoYJ/PillUp)** | Native Android Health App | **Strict MVVM**, Kotlin, Jetpack Compose, ViewModel, LiveData, Firebase | Configuration-change state survival with ViewModel/LiveData and real-time Firebase synchronization. |

---

## Local Development & Verification

```bash
npm ci
npm run dev
```

Run quality checks before committing:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## Contact

- **Website:** [https://arturoyion.com](https://arturoyion.com)
- **GitHub:** [@ArturoYJ](https://github.com/ArturoYJ)
- **LinkedIn:** [linkedin.com/in/arturo-yion](https://www.linkedin.com/in/arturo-yion)
- **Email:** [yionjaime@gmail.com](mailto:yionjaime@gmail.com)

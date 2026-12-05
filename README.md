# Muhammad Danny Amsyar — Software Development Portfolio

Personal portfolio website for **Muhammad Danny Amsyar bin Mohd Zaidi**, a Bachelor of Computer Science (Software Development) with Honours student at **Universiti Teknikal Malaysia Melaka (UTeM)**.

Designed with a **Botanical Modern** visual identity using semantic CSS design tokens, `Manrope` headings, `Inter` body typography, and full light/dark theme switching.

---

## Technologies Used

- **React 19** + **TypeScript**
- **Vite 6** (build tool & dev server)
- **React Router (`react-router-dom`)** (client-side routing across all pages and project detail routes)
- **Lucide React** (UI iconography)
- **Fontsource (`@fontsource/manrope`, `@fontsource/inter`)** (locally bundled typography)
- **CSS Custom Properties** (`src/styles/themes.css`, `src/styles/globals.css`)

---

## Installation

1. Navigate to the project directory:
   ```bash
   cd ePorfolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
   *(On Windows PowerShell if script execution policy blocks `npm.ps1`, run `npm.cmd install`.)*

---

## Development Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run typecheck` | Run TypeScript compiler type checking (`tsc --noEmit`) |
| `npm run build` | Type-check and build production assets to `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Project Structure

```text
ePorfolio/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── public/
│   └── favicon.svg
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── vite-env.d.ts
    ├── styles/
    │   ├── themes.css
    │   └── globals.css
    ├── hooks/
    │   └── useTheme.ts
    ├── data/
    │   ├── profile.ts
    │   ├── education.ts
    │   ├── projects.ts
    │   ├── skills.ts
    │   └── qualities.ts
    ├── components/
    │   ├── layout/
    │   │   ├── Layout.tsx
    │   │   ├── Footer.tsx
    │   │   └── Footer.css
    │   ├── navigation/
    │   │   ├── Navbar.tsx
    │   │   └── Navbar.css
    │   ├── projects/
    │   │   ├── ProjectCard.tsx
    │   │   ├── ProjectCard.css
    │   │   ├── ProjectPreviewVisual.tsx
    │   │   └── ProjectPreviewVisual.css
    │   └── ui/
    │       ├── BotanicalMotifs.tsx
    │       ├── Button.tsx
    │       ├── Button.css
    │       ├── ContactInfoCard.tsx
    │       ├── ContactInfoCard.css
    │       ├── SectionHeading.tsx
    │       ├── SectionHeading.css
    │       ├── SkillCategoryCard.tsx
    │       ├── SkillCategoryCard.css
    │       ├── ThemeToggle.tsx
    │       ├── ThemeToggle.css
    │       ├── TimelineEntryCard.tsx
    │       └── TimelineEntryCard.css
    └── pages/
        ├── Home.tsx / Home.css
        ├── About.tsx / About.css
        ├── Education.tsx
        ├── Projects.tsx
        ├── ProjectDetails.tsx / ProjectDetails.css
        ├── Skills.tsx / Skills.css
        ├── Qualities.tsx / Qualities.css
        └── Contact.tsx / Contact.css
```

---

## Implemented Features

- **Semantic Design Tokens & Theme Switching**:
  - Light and dark theme palettes defined in `src/styles/themes.css` without hardcoded component colors.
  - System preference (`prefers-color-scheme`) detection on first visit, `localStorage` persistence, and an inline pre-paint script in `index.html` to prevent theme flashing.
- **Seven Dedicated Pages + Project Detail Views**:
  - **Home (`/`)**: Editorial hero with `DA` monogram, botanical SVG accents, developer profile card, featured projects, and skills preview.
  - **About (`/about`)**: Personal background, UTeM degree focus, GitHub link, and areas of technical exploration.
  - **Education (`/education`)**: Chronological timeline covering Sekolah Menengah Sains Setiu, Kolej Matrikulasi Kejuruteraan Pahang (KMKPh), and UTeM (highlighted as current institution).
  - **Projects (`/projects` & `/projects/:slug`)**: Showcases **RMCS**, **ShelfSense**, and **Questism** with custom conceptual CSS/SVG mockups (explicitly labeled as representative mockups), expandable quick summaries, and dedicated detail pages.
  - **Skills (`/skills`)**: Categorised technology dashboard with category filtering and no misleading proficiency bars.
  - **Qualities (`/qualities`)**: Expressive bento layout highlighting analytical thinking, problem solving, continuous learning, adaptability, and collaboration.
  - **Contact (`/contact`)**: Clickable `mailto:` and `tel:` links, GitHub profile, internship roles of interest, and a validated contact form that prepares a pre-filled `mailto:` draft rather than simulating a backend submission.
- **Accessibility & Responsive Design**:
  - Skip-to-content link, semantic landmarks, visible `:focus-visible` outlines, keyboard-accessible mobile drawer (`Escape` closes), and `prefers-reduced-motion` support.

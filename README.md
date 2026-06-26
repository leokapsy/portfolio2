# Leo — Portfolio

Bold/maximalist portfolio built with React + Vite + TypeScript + Tailwind v4.

**Concept:** the site reads like an open design file. Crop marks pin the corners, the hero name is set in misregistered CMYK plates that snap into place on load, and a live "Layers" panel on the right doubles as scroll-spy navigation — each layer shows its scroll progress as an opacity percentage.

## Run it

```
npm install
npm run dev
```

## Customize

- **Projects** — edit `src/data/projects.ts`: title, client, category, description, tags, accent colour. Add a `thumbnail` path once you drop real images into `public/`.
- **Copy** — `Hero.tsx` (name/role), `About.tsx` (bio/skills), `Contact.tsx` (email/social links).
- **Palette** — `src/index.css` → `@theme` block (`--color-paper`, `--color-ink`, `--color-cyan`, `--color-magenta`, `--color-yellow`).
- **Fonts** — Google Fonts `<link>` in `index.html`, mapped to `--font-*` vars in `index.css`.

## Structure

```
src/
  components/   Hero, Work, ProjectCard, CaseStudyModal, Process, About, Contact, LayersPanel, CropMarks
  data/         projects.ts
  hooks/        useScrollSpy.ts, useReveal.ts
```
# portfolio2

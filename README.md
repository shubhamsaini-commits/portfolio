# Shubham Saini — Portfolio

An editorial, motion-led personal portfolio built with React and plain JSX.

## Stack

- React + Vite
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- Three.js hero signal scene
- Lucide interface icons

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run lint
npm run build
```

The deployable output is generated in `dist/`. For Netlify, use `npm run build` as the build command and `dist` as the publish directory.

## Content and assets

- Portfolio copy and project data: `src/App.jsx`
- Visual system and responsive layout: `src/App.css`
- Scroll-driven Three.js data foundry: `src/components/FoundryScene.jsx`
- Social preview: `public/og.png`
- Downloadable résumé: `public/Shubham-Saini-Resume.docx`
- SEO and social metadata: `index.html`

If the production domain changes, update the canonical and Open Graph URLs in `index.html` before deploying.

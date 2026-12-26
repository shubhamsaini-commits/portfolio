# Shubham Saini — Portfolio

A React and Vite portfolio with a photo journal, project engineering notes, experience and a downloadable résumé. It uses locally hosted fonts and Lucide icons. Lenis smooths wheel scrolling and section jumps, keeps native touch scrolling and respects reduced motion preferences.

## Development

```sh
npm ci
npm run dev
```

## Production

```sh
npm run lint
npm run build
npm run preview
```

Publish only `dist/`. On Netlify, use `npm run build` as the build command. If the public domain changes, update the canonical, social and structured data URLs in `index.html`.

## Updating the site

- Edit the introduction, social profiles and contact details in `src/App.jsx`.
- Add journal entries and import their photographs in `src/stories.js`. The first photo appears in the journal. Set `cover` to a different photo index for the opening stack. Set `sideways: true` on any gallery photo that needs a quarter turn counterclockwise.
- Keep original photos and notes in `story-telling/`, outside `public/`. Vite bundles only imported photos. Git ignores raw text notes and the dev server blocks them.
- Edit projects, roles, skills and education in `src/components/Work.jsx`. The project illustrations live in `src/components/ProjectArtwork.jsx`.
- The portrait stack, journal viewer and decorative drawings live in `src/components/PhotoStack.jsx`, `Journey.jsx` and `Sketches.jsx`.
- The published résumé and link preview are `public/Shubham-Saini-Resume.docx` and `public/og.png`.

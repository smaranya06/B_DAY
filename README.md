# B_DAY

A 3D interactive birthday site built with React, Vite, and Three.js.

## Stack

- React 19
- Vite 6
- Three.js
- Lucide Icons

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Structure

- `src/models/` - app config and 3D scene presets
- `src/controllers/` - auth, scroll/video, slideshow, cake ceremony, and audio hooks
- `src/renderers/` - Three.js scenes
- `src/views/` - UI components
- `public/` - images and videos

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml` and publishes `dist/` to GitHub Pages.

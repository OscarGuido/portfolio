# Portfolio (React scaffold)

This repository was scaffolded to run as a React app using Vite while keeping your original static assets.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
npm run preview
```

Notes

- Your original `index.html` has been backed up as `index.original.html`.
- The new React entry mounts at the DOM node `#root` defined in `index.html`.
- Static assets (CSS, images, vendor scripts) remain in the project root (`css/`, `js/`, `img/`, `vendor/`).
- Recommended migration plan:
  - Create `src/components/` and split sections from `index.original.html` into components.
  - Replace direct DOM-dependent jQuery code with React equivalents, or keep vendor scripts and initialize them inside `useEffect` hooks.

If you want, I can now:

- run `npm install` and start the dev server (requires network), or
- begin converting the header and banner into React components automatically.

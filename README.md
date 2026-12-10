# Royal Kings Security website

React 19 and Vite website for Royal Kings Security. Production files are generated in `dist/`.

## Local development

```sh
npm ci
npm run dev
```

## Production checks and preview

```sh
npm run lint
npm run build
npm run preview
```

## Deployment

The repository includes `render.yaml` for a Render static site and `vercel.json` for Vercel. Both route page URLs to `index.html`, so client routes such as `/projects` continue to work when opened directly or refreshed. Deploy the repository root with build command `npm ci && npm run build` and publish directory `dist/`.

The homepage video starts after page load/idle, avoiding competition with the initial render. It remains off when reduced motion is requested or the browser reports a 2G/save-data connection; the poster image remains visible.

# GlobalPath Consulting

A responsive marketing site for GlobalPath Consulting, built from the supplied Stitch project screens.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

Import this repository into Vercel. The included `vercel.json` rewrites direct page visits (such as `/services` and `/consultation`) to the single-page app. Vercel will automatically run `npm run build` and publish `dist`.

## Routes

- `/` — Homepage
- `/services` — Services and process
- `/destinations` — Searchable destination guide
- `/consultation` — Consultation request form
- `/about` — Company overview

The images and source HTML retrieved from Stitch remain in `public/images` and `stitch` as project references.

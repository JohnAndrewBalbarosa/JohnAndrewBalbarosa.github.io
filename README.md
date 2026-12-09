# johnandrewbalbarosa.github.io

Personal site of John Andrew Balbarosa, software and AI engineer.

Live: https://johnandrewbalbarosa.github.io/

## Stack

- Vite + React + TypeScript, no animation library
- Inter + JetBrains Mono (self-hosted via Fontsource)
- Light/dark theme, scroll reveal and card spotlight that turn off under `prefers-reduced-motion`

## Edit content

All text, numbers and links live in [`src/data.ts`](src/data.ts). Every figure comes from the resume
evidence; do not add numbers that are not in the source resume.

## Develop

Requires Node 22.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Deploy

GitHub Pages serves the `main` branch, which holds only the built files. Source lives on the
`source` branch. To publish a change: run `npm run build`, then commit the contents of `dist/`
(plus an empty `.nojekyll`) to `main`.

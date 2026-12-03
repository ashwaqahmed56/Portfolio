# Ashwaq Ahmed — Portfolio

Personal portfolio for **Ashwaq Ahmed**, Associate Developer at Copyright Integrity International (CII) in Bengaluru. Features dark/light theming, animated Lottie iconography and project cards, interactive case-study demos, and automated GitHub Pages deployment.

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

Open `http://localhost:5500/`.

## Production Build & Checks

```bash
npm run lint
npm run build
```

Built static files are written to `dist/`. Pushing to `main` triggers [deploy.yml](.github/workflows/deploy.yml) for GitHub Pages when **Settings → Pages → Source** is set to **GitHub Actions**.

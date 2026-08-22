# Asa Putra Pratama — Portfolio

Professional personal portfolio for entry-level IT Support, Desktop Support, and Technical Support opportunities.

## Run

```bash
npm install
npm run dev
```

Open the local address shown in the terminal, usually `http://localhost:5173`.

## Build

```bash
npm run build
```

The production files will be created inside `dist/`.

## Responsive Layout

The layout is optimized for Android and other mobile browsers from 360 px upward. The mobile menu, buttons, project gallery, typography, spacing, and long text adapt without horizontal scrolling.

## Change Profile Photo

Place a WebP portrait named `profile.webp` inside:

```text
src/assets/profile/
```

The initials placeholder will be replaced automatically after the project is restarted or rebuilt.

## Change Portfolio Content

Edit almost all personal text, links, experience, skills, and project information in:

```text
src/data/portfolio.js
```

## Change Experience and Project Images

Use the filenames listed in the asset-folder instructions:

```text
src/assets/experience/
src/assets/projects/
```

The labeled placeholders will be replaced automatically when matching image files exist.

## Add CV

1. Place `Asa-Putra-Pratama-CV.pdf` inside `public/`.
2. Change `cv.available` from `false` to `true` inside `src/data/portfolio.js`.

## Deploy

- **Vercel:** Import the repository, use `npm run build`, and set the output directory to `dist`.
- **Netlify:** Import the repository, use `npm run build`, and set the publish directory to `dist`.
- **GitHub Pages:** Set `base` in `vite.config.js` to the repository path, build the project, then publish the `dist` folder with GitHub Actions.

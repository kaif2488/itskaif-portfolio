# Kaaf Siddique — Portfolio

A responsive developer portfolio built with React 19, Vite 8, and plain CSS. Includes selected client and API projects, professional experience, skills, education, contact links, and a downloadable resume.

## Development

```sh
npm install
npm run dev
```

## Checks and production preview

```sh
npm run lint
npm run build
npm run preview
```

## Updating the portfolio

- `src/data/portfolio.js`: profile links, projects, experience, skills, and education.
- `src/App.jsx`: page sections and reusable components. Hero, about, and contact copy live here.
- `src/App.css`: component layout, mobile navigation, and print styles.
- `src/index.css`: fonts, theme, and accessibility defaults.
- `public/Kaaf_Siddique_Resume.pdf`: downloadable resume; replace this file to update it.
- `index.html`: search and social sharing metadata.

The site uses system fonts. It has no backend, analytics, or contact form. Contact is through email, LinkedIn, and GitHub. Email copying uses the Clipboard API and requires HTTPS or localhost; a visible email link remains available when copying is unavailable.

## Hosting

Deploy the `dist` folder after running `npm run build`. Configure the host to serve `index.html` for application paths such as `/blog`. The blog route is retained for future notes and currently shows an honest empty state; it is linked in the footer rather than the main recruiter navigation. Asset URLs assume the site is hosted at the domain root.

Portfolio content is aligned with the supplied ATS resume. No traffic figures, business results, or other unverified metrics are included.

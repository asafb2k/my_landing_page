# asafishayberreby.com

Personal site and CV of Asaf Berreby. React, TypeScript, Vite, and Tailwind, deployed to GitHub Pages by `.github/workflows/deploy-pages.yml` on every push to `main`.

## Develop

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run lint
```

## Edit the content

- Site copy (intro, experience, projects, skills, education): `src/data/profile.ts`
- CV: edit `resume/resume.html`, then run `npm run cv` to rebuild `public/Asaf-Berreby-CV.pdf`. The script prints the page with a local Chrome or Edge; set `CHROME_PATH` if neither is in the default location. Keep the CV to one page.

Keep the two in sync when a fact changes.

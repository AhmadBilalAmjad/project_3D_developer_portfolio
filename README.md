# bigsk1 portfolio

A portfolio of self-hosted AI, private desktop software, browser extensions, and homelab projects. The site runs on React and Vite and is hosted on Vercel at [portfolio.bigsk1.com](https://portfolio.bigsk1.com/).

## Development

Use Node.js 24.

```sh
npm ci
npm run dev
```

Run `npm run build` to build into `dist/` and `npm run preview` to serve that build locally. No environment variables are required.

Edit [src/projects.js](src/projects.js) to update the featured project, gallery, or timeline. The intro and About text are in [src/App.jsx](src/App.jsx). Colours and fonts are defined as custom properties at the top of [src/index.css](src/index.css); the site uses plain CSS with no Tailwind. Project images are local WebP copies of public project screenshots or listing artwork from the linked repositories and Mozilla Add-ons. The Voice Chat AI star milestone reflects the public GitHub count in December 2026.

The original site used [Adrian Hajdin's 3D portfolio template](https://github.com/adrianhajdin/project_3D_developer_portfolio).

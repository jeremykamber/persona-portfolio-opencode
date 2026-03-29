# Persona Portfolio

Personal portfolio built with Vite + React + Tailwind CSS.

## Tech Stack

- Vite (React)
- React 18
- Tailwind CSS
- Jest + Testing Library (basic snapshot test)
- Netlify deploy config included

## Local development

Prerequisites: Node.js >= 18, npm

Install dependencies:

npm ci

Run dev server:

npm run dev

Open http://localhost:5173

## Build

npm run build

Production files will be in `dist/`.

## Tests

npm test

This project includes a basic snapshot test for the App component.

## CI

A GitHub Actions workflow is provided at `.github/workflows/ci.yml` to run `npm ci`, `npm run build`, and `npm test` on push and PRs.

## Deploy

Netlify configuration is provided in `netlify.toml`. To deploy on Netlify:

1. Create a Netlify site and connect the GitHub repository.
2. Build command: `npm run build`
3. Publish directory: `dist`

Alternatively, you can deploy to Vercel by connecting the repository and setting the build command to `npm run build` and the output directory to `dist`.

## License

This repository is licensed under the MIT License (see LICENSE).

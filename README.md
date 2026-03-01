# Shenzhen Shell Website

Official website project for Shenzhen Shell, built with Vite, React, and TypeScript.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Build output is generated in `dist/`.

## Deploy To EdgeOne Pages

[![Use EdgeOne Pages to deploy](https://cdnstatic.tencentcs.com/edgeone/pages/deploy.svg)](https://edgeone.ai/pages/new?repository-url=https%3A%2F%2Fgithub.com%2Fzorro1990%2Fshenzhen-shell-website&project-name=shenzhen-shell-website&install-command=npm%20install&build-command=npm%20run%20build&output-directory=.%2Fdist)

This repository already includes `edgeone.json`, so EdgeOne Pages can reuse the correct build settings automatically.

Recommended settings:

- Production branch: `main`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `./dist`
- Node.js version: `22.11.0`

## Repository

- GitHub: [zorro1990/shenzhen-shell-website](https://github.com/zorro1990/shenzhen-shell-website)

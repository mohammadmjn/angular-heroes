# Angular Tour of Heroes

This project uses Angular 21 and the Angular CLI application builder.

## Prerequisites

Use a Node.js version supported by this project: 22.22.2 or newer in the 22.x line, 24.15.0 or newer in the 24.x line, or 26.0.0 or newer.

## Install dependencies

```bash
npm ci
```

## Run the development server

```bash
npm start
```

Open <http://localhost:4200/>. The app reloads when source files change.

## Build

```bash
npm run build
```

For a production build, run `npm run build -- --configuration production`. Build output is written to `dist/`.

## Run unit tests

```bash
npm test
```

Tests run with Vitest and jsdom. In CI, use `npm run test:ci` to run once without watch mode.

## Continuous integration

GitHub Actions runs `npm ci`, `npm audit`, `npm run build`, and the unit tests for pull requests and pushes to `master`.

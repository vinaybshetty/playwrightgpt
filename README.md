# Playwright + Cucumber + POM (TypeScript)

Starter project for end-to-end testing using:

- Playwright
- Cucumber (BDD)
- Page Object Model (POM)
- TypeScript

## Project structure

```text
playwright-cucumber-pom/
├── features/
│   └── navigation.feature
├── src/
│   ├── hooks/
│   │   └── hooks.ts
│   ├── pages/
│   │   ├── docs.page.ts
│   │   └── home.page.ts
│   ├── steps/
│   │   └── navigation.steps.ts
│   └── support/
│       └── world.ts
├── cucumber.js
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Setup

```bash
npm install
npx playwright install chromium
```

## Run tests

```bash
npm test
```

Headed mode:

```bash
npm run test:headed
```

Debug mode:

```bash
npm run test:debug
```

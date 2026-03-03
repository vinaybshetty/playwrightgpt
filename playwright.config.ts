import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'https://playwright.dev',
    headless: process.env.PW_HEADLESS === 'false' ? false : true,
    trace: 'off'
  }
});

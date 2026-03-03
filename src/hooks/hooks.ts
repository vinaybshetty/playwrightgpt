import { BeforeAll, AfterAll, Before, After } from '@cucumber/cucumber';
import { chromium, type Browser } from '@playwright/test';
import { CustomWorld } from '../support/world';

let browser: Browser;

BeforeAll(async () => {
  browser = await chromium.launch({
    headless: process.env.PW_HEADLESS === 'false' ? false : true
  });
});

Before(async function (this: CustomWorld) {
  this.browser = browser;
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld) {
  await this.context.close();
});

AfterAll(async () => {
  await browser.close();
});

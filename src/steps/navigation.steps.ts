import { Given, Then, When } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { HomePage } from '../pages/home.page';
import { DocsPage } from '../pages/docs.page';

Given('I am on the Playwright homepage', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.goto();
});

When('I click the Get started link', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.clickGetStarted();
});

Then('I should see the Playwright docs intro page', async function (this: CustomWorld) {
  const docsPage = new DocsPage(this.page);
  await docsPage.expectIntroPage();
});

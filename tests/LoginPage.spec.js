import { test, expect } from '@playwright/test';
import POManager from '../pageobjectsmodel/POManager.js';
//const testData = require('../utils/loginData.json');

import testData from '../utils/loginData.json' assert { type: 'json' };

for (const data of testData) {
 
test(`User should be able to login successfully with ${data.username}`, async ({ page }) => {
  const poManager = new POManager(page);
  const loginPage = poManager.getLoginPage();

  await loginPage.goTo(data.landingPageUrl);
  await loginPage.overlayAd();
  await loginPage.validLogin(data.username, data.password);

  //await page.pause();
});


}
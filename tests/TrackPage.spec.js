import { test, expect } from '@playwright/test';
import POManager from '../pageobjectsmodel/POManager.js';

let trackPage;

test.beforeEach(async ({ page }) => {
  const poManager = new POManager(page);
  trackPage = poManager.getTrackPage();
});

test('To verify dropdown is clickable and article redirection', async ({ page }) => {
  const enteredTrackname = "Gul";
  const expectedTrackname = "Gulfstream Park";
  const url = "https://sbtest.drf.com/horse-racing-tracks/belmont-at-the-big-a";

  await trackPage.gotoTrackpage(url);
  await trackPage.verifyDropdown(enteredTrackname, expectedTrackname);

  await trackPage.selectedTrackvalidation(expectedTrackname);

  console.log(`Selected track from dropdown is: ${expectedTrackname}`);
  await trackPage.articleTitleRedirection();

});



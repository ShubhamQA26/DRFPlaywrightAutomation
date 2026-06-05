import {test, expect} from '@playwright/test';
import POManager from '../pageobjectsmodel/POManager';
//import data from '../utils/loginData.json';
import data from '../utils/loginData.json' assert { type: 'json' };

let poManager;
let homePage;
let loginPage;

test.beforeEach(async ({ page }) => {
  poManager = new POManager(page);
  homePage = poManager.getHomePage();
  loginPage = poManager.getLoginPage();

  await loginPage.goTo(data[0].landingPageUrl);
});


test('To verify highlight of the day section and its CTAs redirection' , async ({page}) => {

//const poManager = new POManager(page);
//const homePage = poManager.getHomePage();
//const loginPage = poManager.getLoginPage();
//await loginPage.goTo(data[0].landingPageUrl);
await homePage.verifyHighlightOfTheDaySection(data[0].bannerTitle);


});

test('To verify track news section and hero article redirection' , async ({page}) => {

//const poManager = new POManager(page);
//const homePage = poManager.getHomePage();
//const loginPage = poManager.getLoginPage();
//await loginPage.goTo(data[0].landingPageUrl);
await homePage.trackNewsSection();

});

test('To verify DRF Recommends section and cards' , async ({page}) => {
  await homePage.verifyDRFRecommendsSection();
  await homePage.verifyDRFRecommendsCards(3);
});

test('To verify redirection to the track page on click of track name from the news section' , async ({page}) => {

  await homePage.redirectToTrackPage();

});

test('To verify DRF TV section and playlist dropdown functionality' , async ({page}) => { 

await homePage.verifyDrfTvSection();


});

test('To verify Featured Products section and redirection on click of first tile' , async ({page}) => {
await homePage.verifyFeaturedProductsSection();
});

test('To verify track news grid section with dropdown and article redirection' , async ({page}) => {
await homePage.verifyTrackNewsGridSection();
});

test.only('To verify Entries & Results calendar section and redirection of its CTAs' , async ({page}) => {
await homePage.verifyEntriesResultsCalendar();
});
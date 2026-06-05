import { expect } from '@playwright/test';

export default class HomePage {
  constructor(page) {
    this.page = page;
    this.highlightOfTheDayHeader = page.getByRole('heading', { name: /2026 Nov Breeders Cup Challenge Series/i });
    this.firstCTA = page.getByRole('link', { name: 'Breeder’s Hub' });
    this.secondCTA = page.getByRole('link', { name: 'Breeder’s Cup Shop' });

    this.trackNewsHeader = page.locator('#news-section-fc0c77db-58bd-4564-91f7-bc595d927963 h2.nd-text-subheading-l-bold');
    this.heroArticleTrack = page.locator('a').filter({ hasText: 'Churchill Downs' }).first();
    this.heroArticleNewsTitle = page.locator('a').filter({ hasText: 'Brown applauds DeVaux for Derby win while thinking of Paladin' }).first();
    this.newsSectionTrackLink = page.locator('.tracks-news-section-tag-link').first();

    this.drfRecommendsSection = page.locator('section.drf-recommends-section');
    this.drfRecommendsHeader = this.drfRecommendsSection.locator('span', { hasText: 'DRF Recommends' });
    this.drfRecommendsViewAllOffersLink = this.drfRecommendsSection.getByRole('link', { name: /View all Offers/i });
    this.drfRecommendsCards = this.drfRecommendsSection.locator('.drf-recommends-card');
    this.drfRecommendsCardLink = this.drfRecommendsSection.locator('.drf-recommends-carousel-card-link').first();

    this.drfTvSlider = page.locator("//div[@class='relative drf-tv-slider']");
    this.drfTvDropdown = page.locator('.drf-tv-playlist-btn');
    this.drfTvPlaylistItemBtn = page.locator(".drf-tv-playlist-item-btn");
    this.drfTvplayIcon = page.locator(".drf-tv-video-card-btn div")
    this.drfTvvideoCardTitle = page.getByText('DRF Road to the Derby | Grade 1 Santa Anita Derby | April 6, 2024');
  
    this.featuredProductsSection = page.locator('section:has(h2:text("Featured Products"))');
    this.firstFeaturedTile = page.locator('a.featured-products-card-link div div div h4').first();
  
    this.trackNewsgridSection = page.locator("//div[contains(@class,'section-da885247-9ce9-4dc5-8d15-da4e665c9955 empty:hidden')]");
    this.trackNewsgridHeader = page.locator('.mb-0 h2') ;
    this.viewMoreTracksDropdown = page.getByRole('button', { name: 'View more tracks' });
    this.trackNewsgridDrodownOptions = page.locator('.absolute ul li');
    this.newsGridTrack= page.getByRole('heading', { name: 'Woodbine' });
    this.newsGridArticle= page.locator("//a[@href='/news/eponas-hope-another-likely-favorite-winner-in-goldwood']");
  
    this.verifyEntriesResultsCalendarsection = page.locator(".tabs-container").first();
    this.trackName  = page.locator("//span[@class='hover:text-drf-blue-2 text-drf-blue-1 !truncate overflow-hidden text-[14px] leading-[20px] font-medium tracking-[-0.15px] whitespace-nowrap'][normalize-space()='Belterra Park']");
    this.getPPsCTA = page.locator("(//a[contains(@aria-label,'Get PPs (opens in a new tab)')][normalize-space()='Get PPs'])[1]");
    this.resultsHeader = page.locator('.tab-tab-btn span').nth(1);
    this.resultsTrackName = page.getByText('Ajax Downs');
    this.raceofthedayLabel = page.getByText('Race of the day', { exact: true });
    this.getFreePPsCTA = page.getByRole('link', { name: 'Get Free PPs' });

  }

  async verifyHighlightOfTheDaySection(bannerTitle) {
    

    await expect(this.highlightOfTheDayHeader).toBeVisible();
    await expect(this.highlightOfTheDayHeader).toHaveText(bannerTitle);

    console.log("Highlight of the Day Section Title :", await this.highlightOfTheDayHeader.textContent());
    console.log("First CTA Text:", await this.firstCTA.textContent());
    console.log("Second CTA Text:", await this.secondCTA.textContent());

    //First CTA
    await expect(this.firstCTA).toBeVisible();
    await this.firstCTA.click();

    
    await expect(this.page).toHaveURL(/breeders-cup/);

    // Go back to original page
    await this.page.goBack();

    //Second CTA
    const [newPage] = await Promise.all([
        this.page.context().waitForEvent('page'),
        await this.secondCTA.click(),
]);

// Wait for new tab to load
await newPage.waitForLoadState();

// Capture URL of new tab
const newTabURL = newPage.url();
console.log("Second CTA opened URL:", newTabURL);

// Assertion (recommended)
await expect(newPage).toHaveURL(/shop\.drf\.com/);
  }

async trackNewsSection() {
await expect(this.trackNewsHeader).toBeVisible();  
await expect(this.trackNewsHeader).toHaveText('Track News Section');
await this.heroArticleTrack.click();
await this.page.waitForLoadState('domcontentloaded');
await expect(this.page).toHaveURL(/horse-racing-tracks/);
const heroArticleTrackURL = await this.page.url();
console.log("Hero Article Track URL:", heroArticleTrackURL);
await this.page.goBack();

await this.page.waitForLoadState('domcontentloaded');
await this.heroArticleNewsTitle.click();
await this.page.waitForLoadState('domcontentloaded');
await expect(this.page).toHaveURL(/news/);
const heroArticleTrackNewsURL = await this.page.url();
console.log("Hero Article Track News URL:", heroArticleTrackNewsURL);

}

async redirectToTrackPage() {

  await this.newsSectionTrackLink.click();
  await this.page.waitForLoadState('domcontentloaded');
  await expect(this.page).toHaveURL(/horse-racing-tracks/);
  console.log("Track Page URL after clicking track link from news section:", await this.page.url());

  }

  async verifyDRFRecommendsSection() {
    await expect(this.drfRecommendsSection).toBeVisible();
    await expect(this.drfRecommendsHeader).toBeVisible();
    
    await expect(this.drfRecommendsHeader).toHaveText(/DRF Recommends/i);
    console.log("DRF Recommends Header Text:", await this.drfRecommendsHeader.textContent());

    await expect(this.drfRecommendsViewAllOffersLink).toBeVisible();
    console.log("View All Offers Link Text:", await this.drfRecommendsViewAllOffersLink.textContent());

    
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.drfRecommendsViewAllOffersLink.click()
    ]);
    await newPage.waitForLoadState('domcontentloaded');
   await expect(newPage).toHaveURL('https://newbie.drf.com/');
   console.log("View All Offers Link URL:", await newPage.url());

  }

  async verifyDRFRecommendsCards(minimumCardCount = 3) {
    const cardCount = await this.drfRecommendsCards.count();
    expect(cardCount).toBeGreaterThanOrEqual(minimumCardCount);

    const firstCardHref = await this.drfRecommendsCardLink.getAttribute('href');
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.drfRecommendsCardLink.click(),
    ]);

    await newPage.waitForLoadState('domcontentloaded');
    await expect(newPage).toHaveURL(firstCardHref);
    console.log("First DRF Recommends Card URL:", await newPage.url());
  }

async verifyDrfTvSection(){
const optionName = "Race of the Day";
await expect(this.drfTvSlider).toBeVisible();
await expect(this.drfTvDropdown).toBeVisible({ timeout: 10000 });
await this.drfTvDropdown.hover(); 
await this.drfTvDropdown.click();
const itemCount = await this.drfTvPlaylistItemBtn.count();
for(let i=0; i<itemCount; i++)
{
  const itemName = await this.drfTvPlaylistItemBtn.nth(i).textContent();
  if(itemName.trim() === optionName)
  {

    await this.drfTvPlaylistItemBtn.nth(i).click();
    await this.page.waitForLoadState('domcontentloaded');
    console.log(await this.drfTvDropdown.textContent());
    break;
  }

}
await expect(this.drfTvDropdown).toHaveText(optionName);
console.log("Selected DRF TV Playlist Option:", await this.drfTvDropdown.textContent());

await this.drfTvplayIcon.first().click();
//console.log("first video card title:", await this.drfTvvideoCardTitle.textContent());




}

async verifyFeaturedProductsSection() {

await expect(this.featuredProductsSection).toBeVisible();
await expect(this.firstFeaturedTile).toBeVisible();
console.log("First Featured Product Tile Text:", await this.firstFeaturedTile.textContent());
await this.firstFeaturedTile.click();
await this.page.waitForLoadState('domcontentloaded');
await expect(this.page).toHaveURL(/pp-details/);
console.log("First Featured Product Tile URL:", await this.page.url());
}

async verifyTrackNewsGridSection() {
await expect(this.trackNewsgridSection).toBeVisible();
await expect(this.trackNewsgridHeader).toHaveText('Tracks News');
console.log("Track News Grid Section Header Text:", await this.trackNewsgridHeader.textContent());
await this.viewMoreTracksDropdown.click();
this.trackNewsgridDrodownOptionscount = await this.trackNewsgridDrodownOptions.count();
for(let i=0; i<this.trackNewsgridDrodownOptionscount; i++)
{
  const optionText = await this.trackNewsgridDrodownOptions.nth(i).textContent();
    if(optionText.trim() === 'Gulfstream Park')
  {
    await this.trackNewsgridDrodownOptions.nth(i).click();
    break;
  }
}
await this.page.waitForLoadState('domcontentloaded');
await expect (this.page).toHaveURL(/gulfstream-park/);
console.log("Track News Grid Dropdown selected option URL:", await this.page.url());
await this.page.goBack();
await this.page.waitForLoadState('domcontentloaded');
await this.newsGridTrack.click();
await this.page.waitForLoadState('domcontentloaded');
await expect(this.page).toHaveURL(/woodbine/);
console.log("Selected news grid track link URL:", await this.page.url());
await this.page.goBack();
await this.page.waitForLoadState('domcontentloaded');
await this.newsGridArticle.click();
await this.page.waitForLoadState('domcontentloaded');
await expect(this.page).toHaveURL(/eponas-hope-another-likely-favorite-winner-in-goldwood/);
console.log("Selected news grid article URL:", await this.page.url());
}

async verifyEntriesResultsCalendar() {

  await expect(this.verifyEntriesResultsCalendarsection).toBeVisible();
  await expect(this.trackName).toBeVisible();
  await expect(this.trackName).toHaveText('Belterra Park');
  const [entriesPage] = await Promise.all([
  this.page.context().waitForEvent('page'),
  this.trackName.click(),
]);
  await entriesPage.waitForLoadState('domcontentloaded');
  await expect(entriesPage).toHaveURL(/BTP/);
  const currentUrl = entriesPage.url();
  console.log("URL on click of track name from entries section:", currentUrl);
  await entriesPage.close();

const [ppPage] = await Promise.all([
this.page.context().waitForEvent('page'),
this.getPPsCTA.click(),
]);

await ppPage.waitForLoadState('domcontentloaded');
await expect(ppPage).toHaveURL(/pp-details/);
console.log("URL after clicking Get PPs CTA:", await ppPage.url());
await ppPage.close();


await this.resultsHeader.click();
await expect(this.resultsTrackName).toBeVisible();
const [resultsPage] = await Promise.all([
  this.page.context().waitForEvent('page'),
  this.resultsTrackName.click(),
]);

await resultsPage.waitForLoadState('domcontentloaded');
await expect(resultsPage).toHaveURL(/AJX/);
console.log("URL after clicking track name from results tab:", await resultsPage.url());
}
}

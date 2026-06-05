import { expect } from '@playwright/test';

export default class TrackPage {

    constructor(page) {
        this.page = page;
        this.dropDown = page.locator(".bg-drf-red-5").first();
        this.enterTrackname = page.getByPlaceholder("Select Track Name");
        this.selectedDropdown = page.locator(".track-listing-dropdown-dropdown-btn");
        this.dropdownOptions = page.locator("ul li a");
        this.articleTitle = page.getByText('At long last, 9-year-old makes racing debut',{ exact: true });
    }

    async gotoTrackpage(url) {
        await this.page.goto(url);
    }

    async verifyDropdown(enteredTrackname, expectedTrackname) {
        await this.page.waitForLoadState('domcontentloaded');

        await this.dropDown.click();
        await expect(this.enterTrackname).toBeVisible();
        await this.enterTrackname.fill(enteredTrackname);

        await expect(this.dropdownOptions.first()).toBeVisible();

        const optionCount = await this.dropdownOptions.count();

        for (let i = 0; i < optionCount; i++) {

            const optionText = (await this.dropdownOptions.nth(i).innerText()).trim();

            if (optionText === expectedTrackname) {
                const trackOption = await this.dropdownOptions.nth(i);
                await trackOption.click();
                break;
            }
        }


    }
async selectedTrackvalidation(expectedTrackname) {

  const selectedValue = this.page.locator(".track-listing-dropdown-dropdown-btn");
  await this.page.waitForLoadState('domcontentloaded');

  await expect(selectedValue).toBeVisible();

  await expect(selectedValue).toContainText(expectedTrackname, {
    timeout: 15000
  });
}

async articleTitleRedirection() {
    await this.articleTitle.click();
    //await this.page.waitForLoadState('networkidle');
    await expect(this.page).toHaveURL(/at-long-last-9-year-old-makes-racing-debut/);
    const currentURL = this.page.url();
    console.log("Current URL after clicking article title: " + currentURL);
}

}

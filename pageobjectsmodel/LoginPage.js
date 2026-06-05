
class LoginPage {
  constructor(page) {
    this.page = page;
    this.adClose = page.locator('#adOverlayClose');
    this.loginButton = page.getByLabel('login');
    this.userName = page.locator('#email');
    this.passWord = page.locator('#password');
    this.signInbutton = page.getByRole('button', { name: /Log In/i });
  }

  async goTo(landingPageUrl) {
    await this.page.goto(landingPageUrl);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async overlayAd() {
    if (await this.adClose.isVisible()) {
      await this.adClose.click();
    }
  }

  async validLogin(username, password) {
    await this.loginButton.click();
    await this.userName.fill(username);
    await this.passWord.fill(password);
    await this.signInbutton.click();
  }
}

export default LoginPage;
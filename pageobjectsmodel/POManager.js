import LoginPage from './LoginPage.js';
import TrackPage from './TrackPage.js';
import HomePage from './HomePage.js';
//const TrackPage = require('./TrackPage');

class POManager {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.trackPage = new TrackPage(this.page);
    this.homePage =  new HomePage(this.page);
  }

  getLoginPage() {
    return this.loginPage;
  }

  getHomePage() {
    return this.homePage;
  }

  getTrackPage() {
    return this.trackPage;
  }
}

export default POManager;
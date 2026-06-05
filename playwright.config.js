// @ts-check
import { defineConfig, devices, firefox } from '@playwright/test';
import AllureReporter from 'allure-playwright'; 

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  retries: 1,

  // Global test timeout
  timeout: 30 * 1000,

  // Expect timeout
  expect: {
    timeout: 8000,
  },


 projects: [
  {
    name: 'chrome',
    use: {
      viewport: { width: 1920, height: 1080 },
      browserName: 'chromium',
      headless: false,
      screenshot: 'on',
      trace: 'retain-on-failure',
      // storageState: 'LoginInfo.json',
    },
  },
  {
    name: 'firefox',
    use: {
      
      browserName: 'firefox',
      headless: false,
      screenshot: 'on',
      trace: 'retain-on-failure',
      // storageState: 'LoginInfo.json',
    },
  },
],


  // Reporter configuration
  reporter: [['allure-playwright', { outputFolder: 'allure-results' }], ['html']],
  
});
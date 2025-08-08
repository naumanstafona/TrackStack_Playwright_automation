import { test, chromium, Page, Browser, BrowserContext } from '@playwright/test';
import config from '../config';
import { LoginPage } from '../Pages/LoginPage';
import { GmailLoginPage } from '../Pages/GmailLoginPage';
import { SentPage } from '../Pages/SentPage';

let browser: Browser;
let context: BrowserContext;
let page: Page;
let loginPage: LoginPage;
let sentPage: SentPage;
let gmaillogin: GmailLoginPage;
let otpElement: string;

test.describe('This file contains all the test cases related to Sent functionality', () => {
  test.beforeAll(async () => {
    
    browser = await chromium.launch({ headless: false });
    context = await browser.newContext();
    page = await context.newPage();

    const gmailBrowser = await chromium.launch({ headless: true });
    const gmailContext = await gmailBrowser.newContext();
    const gmailPage = await gmailContext.newPage();

    gmaillogin = new GmailLoginPage(gmailPage);
    loginPage = new LoginPage(page);
    sentPage = new SentPage(page);

    await loginPage.navigateToTrackStack(config.email, config.url);

    // Get OTP from Gmail and close Gmail context
    otpElement = await gmaillogin.gmailLogin();
    await gmailContext.close();

    // Login using OTP
    await loginPage.loginToTrackStackWithOtp(otpElement);
  });

  test('Verifying all elements in Sent page', async () => {
    await sentPage.verifyingAllElementsInSentPage();
  });

  test('Verifying the Tracks', async () => {
    await sentPage.verifyingTheTracks();
  });

  test('Verifying all elements on Insights tab in Sent module', async () => {
    await sentPage.verifyingAllElementsOnInsightsTabinSentModule();
  });

  test.afterAll(async () => {
    console.log('Ending test suite');
    await browser.close();
  });
});
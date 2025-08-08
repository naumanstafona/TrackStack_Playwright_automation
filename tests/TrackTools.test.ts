import {test, chromium, Page, Browser, BrowserContext} from "@playwright/test";
import config from "../config";
import { LoginPage } from "../Pages/LoginPage";
import { GmailLoginPage } from "../Pages/GmailLoginPage";
import { TrackToolsPage } from "../Pages/TrackToolsPage";

let browser: Browser;
let context: BrowserContext;
let page: Page;
let loginPage: LoginPage;
let tracktools: TrackToolsPage;
let gmaillogin: GmailLoginPage;

let otpElement: string;

test.describe("This file contains all the testcases related to track tools page", () => {
  test.beforeAll(async () => {
    browser = await chromium.launch({ headless: false });
    context = await browser.newContext();
    page = await context.newPage();

    const gmailBrowser = await chromium.launch({ headless: true });
    const gmailContext = await gmailBrowser.newContext();
    const gmailPage = await gmailContext.newPage();

    gmaillogin = new GmailLoginPage(gmailPage);
    loginPage = new LoginPage(page);
    tracktools = new TrackToolsPage(page);

    await loginPage.navigateToTrackStack(config.email, config.url);

    otpElement = await gmaillogin.gmailLogin();
    gmailBrowser.close();

    await loginPage.loginToTrackStackWithOtp(otpElement);
  });

  test("User should be able to navigate through all the drawer options", async () => {
    await tracktools.verificationOfTrackTools();
  });

  test.afterAll(async () => {
    console.log("Ending File");
    await browser.close();
  });
});

import {test, chromium, Page, Browser, BrowserContext} from "@playwright/test";
import config from "../config";
import { LoginPage } from "../Pages/LoginPage";
import { GmailLoginPage } from "../Pages/GmailLoginPage";
import { DiscoverPage } from "../Pages/DiscoverPage";


let browser: Browser;
let page: Page;
let loginPage: LoginPage;
let discover: DiscoverPage;
let context: BrowserContext;
let gmaillogin: GmailLoginPage;

let otpElement: string;

test.describe("This file contains all the testcases related to Discover functionality", () => {
  test.beforeAll(async () => {
    //TS001, TS003, TS004
    browser = await chromium.launch({ headless: false , args: ['--start-maximized']});
    const context = await browser.newContext({viewport: null, deviceScaleFactor: undefined});
    page = await context.newPage();
    
    const gmailBrowser = await chromium.launch({ headless: true });
    const gmailContext = await gmailBrowser.newContext();
    const gmailPage = await gmailContext.newPage();

    gmaillogin = new GmailLoginPage(gmailPage);
    loginPage = new LoginPage(page);
    discover = new DiscoverPage(page);

    await loginPage.navigateToTrackStack(config.email, config.url);

    otpElement = await gmaillogin.gmailLogin();
    gmailBrowser.close();

    await loginPage.loginToTrackStackWithOtp(otpElement);
  });

  test("Verifying all elements in discover page", async () => {
    await discover.verifyingAllElementsInDiscoverPage();
  });

  test("verifying headings on collection section in discover module", async () => {
    await discover.verifyHeadingsInCollectionSectionInDiscoverModule();
  });

  test("verifying all available genres on genres section in discover module", async () => {
    await discover.verifyAllAvailableGenresInGenresSectionInDiscoverModule();
  });

  test("Verifying studios on studio section in disCover module", async () => {
    await discover.VerifyStudiosInStudioSectionInDisCoverModule();
  });

  test("Verifying user is able to send track through user inbox", async () => {
    await discover.verifyUserIsableToSendTrack();
  });

  test.afterAll(async () => {
    console.log("Ending File");
    await browser.close();
  });
});

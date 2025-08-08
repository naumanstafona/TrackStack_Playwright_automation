import { test, chromium, Page, BrowserContext, Browser } from "@playwright/test";
import config from "../config";
import { LoginPage } from "../Pages/LoginPage";
import { GmailLoginPage } from "../Pages/GmailLoginPage";
import { InboxPage } from "../Pages/InboxPage";
import path from 'path';

let browser: Browser;
let page: Page;
let loginPage: LoginPage;
let inboxpage: InboxPage;
let context: BrowserContext;
let gmaillogin: GmailLoginPage;

let otpElement: string;

test.describe("This file contains all the test cases related to inbox functionality", () => {
  test.beforeAll(async () => {
    browser = await chromium.launch({ headless: false });
    context = await browser.newContext();
    page = await context.newPage();
    
    const gmailBrowser = await chromium.launch({ headless: true });
    const gmailContext = await gmailBrowser.newContext();
    const gmailPage = await gmailContext.newPage();
    
    gmaillogin = new GmailLoginPage(gmailPage);

    // Instantiate page objects
    gmaillogin = new GmailLoginPage(gmailPage);
    loginPage = new LoginPage(page);
    inboxpage = new InboxPage(page, context);

    // Start login flow
    await loginPage.navigateToTrackStack(config.email, config.url);

    otpElement = await gmaillogin.gmailLogin();
    await gmailContext.close(); // Close Gmail context after OTP received

    await loginPage.loginToTrackStackWithOtp(otpElement);
  });

  test("verifying all available elements in inboxPage", async () => {
    await inboxpage.verifyingAllAvailableElementsOnInboxPage();
  });

  test("verifying all elements in releases folder", async () => {
    await inboxpage.verifyingAllElementInReleasesFolder();
  });

  test("verifying all elements in high priority folder", async () => {
    await inboxpage.verifyingAllElementsInHighPriorityFolder();
  });

  test("verifying all elements in second listen folder", async () => {
    await inboxpage.verifyingAllElementsInSecondListenFolder();
  });

  test("verifying all elements in declined folder", async () => {
    await inboxpage.verifyingAllElementsInDeclinedFolder();
  });

  test("verifying all elements in archived folder", async () => {
    await inboxpage.verifyingAllElementsInArchivedFolder();
  });

  test("verifying all elements in new stack tab", async () => {
    await inboxpage.verifyingAllElementsInNewStackTab();
  });

  test("Verify user is able to open the drawer by clicking on username", async () => {
    await test.step("Verify the dropdown by clicking on the user name", async () => {
      await inboxpage.byClickingOnUserNameDropdownOpens();
    });

    await test.step("Verify the search popup by clicking on the search icon", async () => {
      await inboxpage.VerifySearchPopupByClickingOnSearchIcon();
    });
  });

  test("verifying confirm releases", async () => {
    await inboxpage.verifyConfirmRelease();
  });

  test("verifying releases cancellation", async () => {
    await inboxpage.verifyingReleaseCancilation();
  });
  //TS018
  test("verifying story Generation", async () => {
    await inboxpage.storyGeneration();
  });
  test.afterAll(async () => {
    console.log("Ending File");
    await context.close();
  });
});

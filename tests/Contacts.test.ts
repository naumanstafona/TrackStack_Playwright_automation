import { test, chromium, Page, Browser } from "@playwright/test";
import { ContactsPage } from "../Pages/ContactsPage";
import { GmailLoginPage } from "../Pages/GmailLoginPage";
import { LoginPage } from "../Pages/LoginPage";
import config from "../config";

let browser: Browser;
let page: Page;
let gmaillogin: GmailLoginPage;
let loginPage: LoginPage;
let otpElement: any;
let contacts: ContactsPage;

test.describe("This file contains all the testcases related to contacts page", () => {
  test.beforeAll(async () => {
    //TS001, TS003, TS004
    browser = await chromium.launch({
      headless: false,
      args: ["--start-maximized"],
    });
    const context = await browser.newContext({
      viewport: null,
      deviceScaleFactor: undefined,
    });
    page = await context.newPage();

    const gmailBrowser = await chromium.launch({ headless: true });
    const gmailContext = await gmailBrowser.newContext();
    const gmailPage = await gmailContext.newPage();

    gmaillogin = new GmailLoginPage(gmailPage);
    loginPage = new LoginPage(page);
    contacts = new ContactsPage(page);

    await loginPage.navigateToTrackStack(config.email, config.url);

    otpElement = await gmaillogin.gmailLogin();
    gmailBrowser.close();

    await loginPage.loginToTrackStackWithOtp(otpElement);
  });

  test("User should be able to navigate through all the contacts", async () => {
    await contacts.verificationOfContactsPage();
  });
});

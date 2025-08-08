import {
  test,
  chromium,
  Page,
  Browser,
  BrowserContext,
} from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { DrawerOptionPage } from "../Pages/DrawerOptions";
import { GmailLoginPage } from "../Pages/GmailLoginPage";
import config from "../config";

let browser: Browser;
let context: BrowserContext;
let page: Page;
let loginPage: LoginPage;
let drawerOptions: DrawerOptionPage;
let gmaillogin: GmailLoginPage;

let otpElement: string;

test.describe("This file contains all the testcases related to Drawer Options", () => {
  test.beforeAll(async () => {
    browser = await chromium.launch({ headless: false });
    context = await browser.newContext();
    page = await context.newPage();

    const gmailBrowser = await chromium.launch({ headless: true });
    const gmailContext = await gmailBrowser.newContext();
    const gmailPage = await gmailContext.newPage();

    gmaillogin = new GmailLoginPage(gmailPage);
    loginPage = new LoginPage(page);
    drawerOptions = new DrawerOptionPage(page);

    await loginPage.navigateToTrackStack(config.email, config.url);

    otpElement = await gmaillogin.gmailLogin();
    gmailBrowser.close();

    await loginPage.loginToTrackStackWithOtp(otpElement);
  });

  test("User should be able to navigate through all the drawer options", async () => {
    await drawerOptions.drawerOptions();
  });

  test.afterAll(async () => {
    console.log("Ending File");
    await browser.close();
  });
});

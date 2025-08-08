import {test, chromium, Page, Browser, BrowserContext} from "@playwright/test";
import config from "../config";
import { LoginPage } from "../Pages/LoginPage";
import { GmailLoginPage } from "../Pages/GmailLoginPage";
import { SettingsPage } from "../Pages/SettingsPage";

let browser: Browser;
let page: Page;
let loginPage: LoginPage;
let context: BrowserContext;
let gmaillogin: GmailLoginPage;
let settings: SettingsPage;
let otpElement: string;

test.describe("This file will contain all test cases for settings page", async () => {
  test.beforeAll(async () => {
    browser = await chromium.launch({ headless: false });
    context = await browser.newContext();
    page = await context.newPage();

    const gmailBrowser = await chromium.launch({ headless: true });
    const gmailContext = await gmailBrowser.newContext();
    const gmailPage = await gmailContext.newPage();

    gmaillogin = new GmailLoginPage(gmailPage);
    loginPage = new LoginPage(page);
    settings = new SettingsPage(page);

    await loginPage.navigateToTrackStack(config.email, config.url);

    otpElement = await gmaillogin.gmailLogin();
    gmailBrowser.close();

    await loginPage.loginToTrackStackWithOtp(otpElement);
  });

  test("User should be able to navigate through all the tabs", async () => {
    await settings.settingsTabVerification();
  });

  test("User should be able to change name and email", async () => {
    await settings.verificationForNameAndEmail();
  });

  test("User should be able to invite and remove team member", async () => {
    await settings.teamMemberVerification();
  });

  test("User should be able to verify notification section in settings", async () => {
    await settings.verifyingNotificationSectionInSettings();
  });

  test.afterAll(async () => {
    console.log("Ending File");
    await browser.close();
  });
});

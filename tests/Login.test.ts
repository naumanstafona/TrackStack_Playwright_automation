import {test, chromium, Page, Browser, BrowserContext} from "@playwright/test";
import config from "../config";
import { LoginPage } from "../Pages/LoginPage";
import { GmailLoginPage } from "../Pages/GmailLoginPage";

let browser: Browser;
let gmailBrowser: Browser;
let page: Page;
let context: BrowserContext;
let loginPage: LoginPage;
let gmaillogin: GmailLoginPage;
let otpElement: string;

test.describe("This file will contain all test cases for login", () => {
  test.beforeAll(async () => {
    // Main browser setup
    browser = await chromium.launch({ headless: false });
    context = await browser.newContext();
    page = await context.newPage();

    // Gmail browser setup
    gmailBrowser = await chromium.launch({ headless: true });
    const gmailContext = await gmailBrowser.newContext();
    const gmailPage = await gmailContext.newPage();

    loginPage = new LoginPage(page);
    gmaillogin = new GmailLoginPage(gmailPage);
  });

  // TS002, TS005
  test("User should see an error message when entering the wrong email or OTP", async () => {
    await test.step("Enter wrong email and verify error message", async () => {
      await loginPage.errorMessageOnEntringWrongEmail(config.url);
    });

    await test.step("Enter wrong OTP and verify error message", async () => {
      await loginPage.errorMessageOnEntringWrongOTP(config.email, config.url);
    });

    await test.step("Navigate, fetch OTP, and login with correct OTP", async () => {
      await loginPage.navigateToTrackStack(config.email, config.url);
      otpElement = await gmaillogin.gmailLogin();
      await gmailBrowser.close(); 
    });
    await test.step("Enter the correct OTP", async () => {
      await loginPage.loginToTrackStackWithOtp(otpElement);
    });
  });

  test.afterAll(async () => {
    console.log("Ending File");
    await browser.close();
  });
});

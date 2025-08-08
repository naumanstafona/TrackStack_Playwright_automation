import {test, chromium, Page, Browser, BrowserContext} from "@playwright/test";
import config from "../config";
import { LoginPage } from "../Pages/LoginPage";
import { SendTrackPage } from "../Pages/SendTrackPage";
import { GmailLoginPage } from "../Pages/GmailLoginPage";
import { InboxLocators } from "../Locators/InboxLocators";
import { CommonLocators } from "../Locators/CommonLocators";


let browser: Browser;
let page: Page;
let loginPage: LoginPage;
let sendTrack: SendTrackPage;
let context: BrowserContext;
let gmaillogin: GmailLoginPage;

let otpElement: string;

test.describe("Send Track Test Suite", () => {
  test.beforeAll(async () => {
    browser = await chromium.launch({ headless: false });
    context = await browser.newContext();
    page = await context.newPage();

    const gmailBrowser = await chromium.launch({ headless: true });
    const gmailContext = await gmailBrowser.newContext();
    const gmailPage = await gmailContext.newPage();

    gmaillogin = new GmailLoginPage(gmailPage);
    loginPage = new LoginPage(page);
    sendTrack = new SendTrackPage(page);

    await loginPage.navigateToTrackStack(config.email, config.url);

    otpElement = await gmaillogin.gmailLogin();
    gmailBrowser.close();

    await loginPage.loginToTrackStackWithOtp(otpElement);
  });

  test("User should be able to send track through drawer options", async () => {
    await sendTrack.sendingTracks(CommonLocators.sendIconLocator);
  });

  test("User should be able to send track through inbox edit option", async () => {
    await sendTrack.sendingTracks(InboxLocators.inboxEditIcon);
  });

  test.afterAll(async () => {
    console.log("Ending File");
    await browser.close();
  });
});

import {
  test,
  chromium,
  Page,
  Browser,
  BrowserContext,
} from "@playwright/test";
import config from "../config";
import { LoginPage } from "../Pages/LoginPage";
import { UploadTrackPage } from "../Pages/UploadTrack";
import { GmailLoginPage } from "../Pages/GmailLoginPage";

let browser: Browser;
let context: BrowserContext;
let page: Page;
let loginPage: LoginPage;
let gmaillogin: GmailLoginPage;
let uploadTracks: UploadTrackPage;

let otpElement: string;

test.describe("This file contains all the test cases related to Upload Track", () => {
  test.beforeAll(async () => {
    browser = await chromium.launch({ headless: false , args: ['--start-maximized']});
    const context = await browser.newContext({viewport: null, deviceScaleFactor: undefined});
    page = await context.newPage();

    const gmailBrowser = await chromium.launch({ headless: true });
    const gmailContext = await gmailBrowser.newContext();
    const gmailPage = await gmailContext.newPage();

    gmaillogin = new GmailLoginPage(gmailPage);
    loginPage = new LoginPage(page);
    uploadTracks = new UploadTrackPage(page, context);

    await loginPage.navigateToTrackStack(config.email, config.url);

    otpElement = await gmaillogin.gmailLogin();
    gmailBrowser.close();

    await loginPage.loginToTrackStackWithOtp(otpElement);
  });

  test("User should be able to upload track", async () => {
    await uploadTracks.uploadingTrack();
  });

  test("User should be able to edit track", async () => {
    await uploadTracks.editTrack();
  });

  test("Verifying upload picture and creating project", async () => {
    await uploadTracks.VerifyingUploadPictureAndCreatingProject();
  });

  test.afterAll(async () => {
    console.log("Ending File");
    await browser.close();
  });
});

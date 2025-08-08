import { Page } from "playwright";
import { CommonSteps } from "./CommonSteps";
import { GmailLoginLocators } from "../Locators/GmailLoginLocators";

export class GmailLoginPage extends CommonSteps {
  constructor(page: Page) {
    super(page);
  }

  async gmailLogin() {
    await this.navigateTo("https://mail.google.com");
    await this.waitForLocator(GmailLoginLocators.emailLocator);
    await this.fillingLocator(
      GmailLoginLocators.emailLocator,
      "nauman@trackstack.app"
    );
    await this.waitForLocator(GmailLoginLocators.nextButtonLocatoor);
    await this.clickOnLocator(GmailLoginLocators.nextButtonLocatoor);
    await this.waitForTime(8000);
    await this.waitForLocator(GmailLoginLocators.passwordLocator);
    await this.fillingLocator(
      GmailLoginLocators.passwordLocator,
      "BasketBall@2025"
    );
    await this.waitForLocator(GmailLoginLocators.nextButtonLocatoor);
    await this.clickOnLocator(GmailLoginLocators.nextButtonLocatoor);
    await this.waitForTime(6000);
    await this.waitForLocator(GmailLoginLocators.searchMailLocator);
    await this.fillingLocator(
      GmailLoginLocators.searchMailLocator,
      "Please use the code below to confirm your email address and continue to Inbox. "
    );
    await this.page.keyboard.press("Enter");
    await this.waitForLocator(GmailLoginLocators.firstMailLocator);
    await this.clickOnLocator(GmailLoginLocators.firstMailLocator);
    await this.waitForTime(1000);
    const otpElement = await this.page.locator(GmailLoginLocators.otpLocator);
    const otp = await otpElement.textContent();
    //await this.waitForTime(10000);
    return otp?.trim() || "";
  }
}

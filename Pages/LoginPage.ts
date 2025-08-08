import { Page } from "playwright";
import { CommonSteps } from "./CommonSteps";
import { LoginLocators } from "../Locators/LoginLocators";
import { InboxLocators } from "../Locators/InboxLocators";
import { url } from "inspector";

export class LoginPage extends CommonSteps {
  constructor(page: Page) {
    super(page);
  }

  async login(email: string, url: string) {
    await this.navigateTo(url);
    await this.waitForLocator(LoginLocators.emailField);
    await this.fillingLocator(LoginLocators.emailField, email);
    await this.waitForButton(LoginLocators.continueWithEmailButton);
    await this.clickOnButton(LoginLocators.continueWithEmailButton);
    await this.waitForTime(10000);
    await this.waitForLocator(InboxLocators.inboxHeading);
  }

  async navigateToTrackStack(email: string, url: string) {
    await this.navigateTo(url);
    await this.waitForLocator(LoginLocators.emailField);
    await this.fillingLocator(LoginLocators.emailField, email);
    await this.waitForButton(LoginLocators.continueWithEmailButton);
    await this.clickOnButton(LoginLocators.continueWithEmailButton);
  }

  async loginToTrackStackWithOtp(otp: string) {
    await this.waitForLocator(LoginLocators.codeLocator);
    await this.fillingLocator(LoginLocators.codeLocator, otp);
    await this.waitForLocator(InboxLocators.inboxHeading);
  }

  async errorMessageOnEntringWrongEmail(url: string){
    await this.navigateTo(url);
    await this.waitForLocator(LoginLocators.emailField);
    await this.fillingLocator(LoginLocators.emailField, "nauman+wrong@trackstack.app");
    await this.waitForButton(LoginLocators.continueWithEmailButton);
    await this.clickOnButton(LoginLocators.continueWithEmailButton);
    await this.waitForLocator(LoginLocators.errorMessageOnWrongEmail);
  }

  async errorMessageOnEntringWrongOTP(email: string, url: string){
    await this.navigateTo(url);
    await this.waitForLocator(LoginLocators.emailField);
    await this.fillingLocator(LoginLocators.emailField, email);
    await this.waitForButton(LoginLocators.continueWithEmailButton);
    await this.clickOnButton(LoginLocators.continueWithEmailButton);
    await this.waitForLocator(LoginLocators.codeLocator);
    await this.fillingLocator(LoginLocators.codeLocator, "123654");
    await this.waitForLocator(LoginLocators.errorMessageOnWrongOTP);
    await this.waitForLocator(LoginLocators.resendCodeHyperLinkLocator);
    await this.clickOnLocator(LoginLocators.resendCodeHyperLinkLocator);
  }
  async verifyCodeResendFunctionality(){
    await this.waitForLocator(LoginLocators.resendCodeHyperLinkLocator);
    await this.clickOnLocator(LoginLocators.resendCodeHyperLinkLocator);
    
  }

}

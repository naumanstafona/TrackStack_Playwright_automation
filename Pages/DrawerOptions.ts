import { Page } from "playwright";
import { CommonSteps } from "./CommonSteps";
import { CommonLocators } from "../Locators/CommonLocators";
import config from "../config";
import { InboxLocators } from "../Locators/InboxLocators";

export class DrawerOptionPage extends CommonSteps {
  constructor(page: Page) {
    super(page);
  }

  async drawerOptions() {
    await this.waitForLocator(CommonLocators.notificationIconLocator);
    await this.clickOnLocator(CommonLocators.notificationIconLocator);
    await this.waitingForURL(config.url + "workspace/notifications");
    await this.waitForLocator(CommonLocators.discoverIconLocator);
    await this.clickOnLocator(CommonLocators.discoverIconLocator);
    await this.waitingForURL(config.url + "workspace/discover");
    await this.waitForLocator(CommonLocators.sentIconLocator);
    await this.clickOnLocator(CommonLocators.sentIconLocator);
    await this.waitingForURL(config.url + "workspace/sent");
    await this.waitForLocator(CommonLocators.libraryIconLocator);
    await this.clickOnLocator(CommonLocators.libraryIconLocator);
    await this.waitingForURL(config.url + "workspace/library");
    await this.waitForLocator(CommonLocators.searchIconLocator);
    await this.waitForLocator(CommonLocators.sendIconLocator);
    await this.waitForLocator(CommonLocators.menuIconLocator);
    await this.clickOnLocator(CommonLocators.menuIconLocator);
    await this.waitForText(InboxLocators.contactsLocator);
    await this.waitForLocator(InboxLocators.trackTools);
    await this.waitForLocator(CommonLocators.studioIconLocator);
    await this.clickOnLocator(CommonLocators.tracktoolsLocator);
    await this.waitForLocator(CommonLocators.profileIconLocator);
  }
}

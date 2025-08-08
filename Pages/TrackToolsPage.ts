import { Page } from "playwright";
import { CommonSteps } from "./CommonSteps";
import { CommonLocators } from "../Locators/CommonLocators";
import { TrackToolsLocators } from "../Locators/TrackToolsLocators";

export class TrackToolsPage extends CommonSteps {
  constructor(page: Page) {
    super(page);
  }

  async verificationOfTrackTools() {
    await this.waitForLocator(CommonLocators.menuIconLocator);
    await this.clickOnLocator(CommonLocators.menuIconLocator);
    await this.waitForLocator(TrackToolsLocators.trackToolsLocatorFromMenuOption);
    await this.clickOnLocator(TrackToolsLocators.trackToolsLocatorFromMenuOption);
    await this.waitForLocator(TrackToolsLocators.trackToolsHeadingLocator);
    await this.waitForLocator(TrackToolsLocators.artWorkHeadingLocator);
    await this.waitForLocator(TrackToolsLocators.aIMastringHeadingLocator);
    await this.waitForButton(TrackToolsLocators.createArtWorkButtonlocator);
    await this.waitForButton(TrackToolsLocators.masterTrackButtonlocator);
  }
}

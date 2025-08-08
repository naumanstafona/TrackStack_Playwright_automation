import { Page } from "playwright";
import { CommonSteps } from "./CommonSteps";
import config from "../config";
import { DiscoverLocators } from "../Locators/DiscoverLocators";
import { CommonLocators } from "../Locators/CommonLocators";
import { SentLocator } from "../Locators/Sentlocator";

export class SentPage extends CommonSteps {
  constructor(page: Page) {
    super(page);
  }

  async verifyingAllElementsInSentPage() {
    await this.waitForLocator(CommonLocators.sentIconLocator);
    await this.clickOnLocator(CommonLocators.sentIconLocator);
    await this.waitingForURL(config.url + "workspace/sent");
    await this.waitForLocator(SentLocator.firstArticle);
    await this.waitForLocator(SentLocator.sentHeadingLocator);
    await this.waitForLocator(SentLocator.allSubmissionsTabLocator);
    await this.clickOnLocator(SentLocator.searchTrackField);
    await this.fillingLocator(SentLocator.searchTrackField, "Alpha");
    await this.waitForLocator(SentLocator.tryDifferentKewordsTextLocator);
    await this.removeTextFromField(SentLocator.searchTrackField);
    await this.fillingLocator(SentLocator.searchTrackField, "Good_Day");
    await this.removeTextFromField(SentLocator.searchTrackField);
    await this.waitForLocator(SentLocator.firstArticle);
    await this.clickOnLocator(SentLocator.searchTrackField);
    await this.waitForLocator(SentLocator.firstPromoStatus);
    await this.waitForLocator(SentLocator.insightsTabLocator);
    await this.waitForLocator(SentLocator.filtersLocator);
    await this.clickOnLocator(SentLocator.filtersLocator);
    await this.waitForLocator(SentLocator.allTrackDropdown);
    await this.waitForLocator(SentLocator.allStatusDropdown);
    await this.waitForLocator(DiscoverLocators.sortingDropdown);
    await this.waitForLocator(DiscoverLocators.allTypesDropDownLocator);
  }

  async verifyingTheTracks() {
    await this.waitForLocator(CommonLocators.sentIconLocator);
    await this.clickOnLocator(CommonLocators.sentIconLocator);
    await this.waitForLocator(SentLocator.firstTrackName);
    await this.clickOnLocator(SentLocator.firstTrackName);
    await this.waitForLocator(SentLocator.userNameheadingOnTrackDrawer);
    await this.waitForLocator(SentLocator.statusHeadingOfTrack);
    await this.waitForLocator(SentLocator.typeHeadingOfTrack);
    await this.waitForLocator(SentLocator.genreHeadingOfTrack);
    await this.waitForLocator(SentLocator.playButtonOnTrack);
    await this.clickOnLocator(SentLocator.playButtonOnTrack);
    await this.waitForLocator(SentLocator.songInFooterLocator);
    await this.uploadFile(SentLocator.audioInputField, "Upload\\Test_File.wav")
    await this.waitForLocator(SentLocator.copyLinkLocator);
    await this.waitForLocator(SentLocator.cancelButtonLocator);
    await this.waitForLocator(SentLocator.trackAfterUploading);
    await this.uploadFile(SentLocator.audioInputField, "Upload\\Good_Day.mp3")
    await this.waitForLocator(SentLocator.trackModelCloseButton);
    await this.clickOnLocator(SentLocator.trackModelCloseButton);
    await this.waitForLocator(SentLocator.senderDropdownLocator);
    await this.clickOnLocator(SentLocator.senderDropdownLocator);
    await this.waitForLocator(SentLocator.selectingSenderFromDropDown);
    await this.clickOnLocator(SentLocator.selectingSenderFromDropDown);
    await this.waitForLocator(SentLocator.setAsDefaultButtonLocator);
    await this.clickOnLocator(SentLocator.setAsDefaultButtonLocator);
  }

  async verifyingAllElementsOnInsightsTabinSentModule() {
    await this.waitForLocator(CommonLocators.sentIconLocator);
    await this.clickOnLocator(CommonLocators.sentIconLocator);
    await this.waitForLocator(SentLocator.sentHeadingLocator);
    await this.waitForLocator(SentLocator.insightsTabLocator);
    await this.clickOnLocator(SentLocator.insightsTabLocator);
    await this.waitForLocator(SentLocator.insightsHeadinglocator);
    await this.waitForLocator(SentLocator.allSubmissionsHeadingLocator);
    await this.waitForLocator(SentLocator.monthlyEngagementHeadingLocator);
    await this.waitForLocator(SentLocator.graphLocator);
    // await this.waitForLocator(SentLocator.interactionsBreakdownlocator);
    await this.waitForLocator(SentLocator.submissionsCheckboxlocator);
    await this.waitForLocator(SentLocator.playsCheckboxLocator);
    await this.waitForLocator(SentLocator.downloadsCheckboxLocator);
    await this.waitForLocator(SentLocator.supportsCheckboxLocator);
    await this.waitForLocator(SentLocator.ShortlistsCheckboxLocator);

  }

}

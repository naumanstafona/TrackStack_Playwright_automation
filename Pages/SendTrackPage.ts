import { Page } from "playwright";
import { CommonSteps } from "./CommonSteps";
import { InboxLocators } from "../Locators/InboxLocators";
import { SendTrackLocator } from "../Locators/SendTrackLocators";


export class SendTrackPage extends CommonSteps {
  constructor(page: Page) {
    super(page);
  }

  async sendingTracks(sendButton:string) {
    await this.waitForLocator(sendButton);
    await this.clickOnLocator(sendButton);
    await this.waitForLocator(SendTrackLocator.closePopupButton);
    await this.clickOnLocator(SendTrackLocator.closePopupButton);
    await this.waitForLocator(InboxLocators.inboxHeading);
    await this.waitForLocator(sendButton);
    await this.clickOnLocator(sendButton);
    await this.waitForLocator(SendTrackLocator.searchInboxesText);
    await this.clickOnLocator(SendTrackLocator.searchInboxesText);
    await this.waitForLocator(SendTrackLocator.searchInboxesInputField);
    await this.fillingLocator(SendTrackLocator.searchInboxesInputField, "Automation user person");
    await this.waitForLocator(SendTrackLocator.searchedUser);
    await this.clickOnLocator(SendTrackLocator.searchedUser);
    await this.waitForLocator(InboxLocators.viewHistoryButtonLocator);
    await this.clickOnLocator(InboxLocators.viewHistoryButtonLocator);
    await this.waitForLocator(InboxLocators.historyTrackLocator);
    await this.waitForLocator(InboxLocators.backToSubimittedTracksButtonLocator);
    await this.clickOnLocator(InboxLocators.backToSubimittedTracksButtonLocator);
    await this.waitForLocator(SendTrackLocator.titleTextField);
    await this.fillingLocator(SendTrackLocator.titleTextField, "Automation Test");
    await this.waitForLocator(SendTrackLocator.addTrackButton);
    await this.clickOnLocator(SendTrackLocator.addTrackButton);
    await this.waitForLocator(SendTrackLocator.searchLibraryInputField);
    await this.fillingLocator(SendTrackLocator.searchLibraryInputField,"Test_File")
    await this.waitForLocator(SendTrackLocator.firstAudioTrackFile);
    await this.clickOnLocator(SendTrackLocator.firstAudioTrackFile);
    await this.waitForLocator(SendTrackLocator.addSelectedtrackButtonLocator);
    await this.clickOnLocator(SendTrackLocator.addSelectedtrackButtonLocator);
    await this.waitForLocator(SendTrackLocator.addingGenreLocator);
    await this.clickOnLocator(SendTrackLocator.addingGenreLocator);
    await this.waitForLocator(SendTrackLocator.searchGenres);
    await this.fillingLocator(SendTrackLocator.searchGenres, "House");
    await this.waitForLocator(SendTrackLocator.selectingSoundType);
    await this.clickOnLocator(SendTrackLocator.selectingSoundType);
    await this.waitForLocator(SendTrackLocator.demosTabLocator);
    await this.waitForLocator(SendTrackLocator.promosTabLocator);
    await this.waitForLocator(SendTrackLocator.submitButton);
    await this.clickOnLocator(SendTrackLocator.submitButton);
    await this.waitForLocator(SendTrackLocator.sentTrackNotification);
  }
}

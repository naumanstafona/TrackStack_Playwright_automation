import { Page } from "playwright";
import { CommonSteps } from "./CommonSteps";
import { BrowserContext, expect } from '@playwright/test';
import { InboxLocators } from "../Locators/InboxLocators";
import { CommonLocators } from "../Locators/CommonLocators";

export class InboxPage extends CommonSteps {
  private context: BrowserContext;
  constructor(page: Page, context: BrowserContext) {
    super(page);
    this.context = context;
  }

  async verifyingAllAvailableElementsOnInboxPage() {
    await this.waitForLocator(InboxLocators.userNameHeadingLocator);
    await this.waitForLocator(InboxLocators.filtersButtonLocator);
    // await this.waitForLocator(InboxLocators.trackViewChangeLocator);
    await this.waitForLocator(InboxLocators.sortingDropdownLocator);
    await this.waitForLocator(InboxLocators.openButtonLocator);
    await this.waitForLocator(InboxLocators.settingsButtonLocator);
    await this.waitForLocator(InboxLocators.shareButtonLocator);
    await this.waitForLocator(InboxLocators.thumbsUpButtonLoactor);
    // await this.waitForLocator(InboxLocators.thumbsDownButtonLocator);
    // await this.waitForLocator(InboxLocators.commentButtonLocator);
    await this.waitForLocator(InboxLocators.releasesFolderLocator);
    await this.waitForLocator(InboxLocators.highPriorityFolderLocator);
    await this.waitForLocator(InboxLocators.secondListenFolderLocator);
    await this.waitForLocator(InboxLocators.moreOptionLocator);
    await this.clickOnLocator(InboxLocators.moreOptionLocator);
    await this.waitForLocator(InboxLocators.declinedFolderLocator);
    await this.waitForLocator(InboxLocators.archivedFolderLocator);
    await this.waitForLocator(InboxLocators.newStackTabLocator);
    await this.waitForLocator(InboxLocators.lessOptionlocator);
  }

  async verifyingAllElementInReleasesFolder() {
    await this.waitForLocator(InboxLocators.releasesFolderLocator);
    await this.clickOnLocator(InboxLocators.releasesFolderLocator);
    await this.waitForLocator(InboxLocators.releasesFolderLocator);
    await this.waitForLocator(InboxLocators.shortlistedTabLocator);
    await this.waitForLocator(InboxLocators.releaseConfirmedTabLocator);
    await this.waitForLocator(InboxLocators.releaseCompleteTabLocator);
    await this.waitForLocator(InboxLocators.releaseCancelledTabLocator);    
  }

  async verifyingAllElementsInHighPriorityFolder() {
    await this.waitForLocator(InboxLocators.highPriorityFolderLocator);
    await this.clickOnLocator(InboxLocators.highPriorityFolderLocator);
    await this.waitForLocator(InboxLocators.highPriorityHeadingLocator);
    await this.waitForLocator(InboxLocators.publicButtonLocator);
    await this.clickOnLocator(InboxLocators.publicButtonLocator);
    await this.waitForLocator(InboxLocators.privateButtonLocator);
    await this.clickOnLocator(InboxLocators.privateButtonLocator);
    await this.waitForTime(2000);
    await this.waitForLocator(InboxLocators.downloadButtonLocator);
    await this.waitForLocator(InboxLocators.sortingIconLocator);
    await this.waitForLocator(InboxLocators.searchFiledLocator);
    // await this.waitForLocator(InboxLocators.organiseTrackinHighPriorityLocator);
    await this.waitForLocator(InboxLocators.settingsButtonLocator);
  }
  async verifyingAllElementsInSecondListenFolder() {
    await this.waitForLocator(InboxLocators.secondListenFolderLocator);
    await this.clickOnLocator(InboxLocators.secondListenFolderLocator);
    await this.waitForLocator(InboxLocators.secondListenHeadingLocator);
    await this.waitForLocator(InboxLocators.settingsButtonLocator);
    await this.waitForLocator(InboxLocators.publicButtonLocator);
    await this.clickOnLocator(InboxLocators.publicButtonLocator);
    await this.waitForLocator(InboxLocators.privateButtonLocator);
    await this.clickOnLocator(InboxLocators.privateButtonLocator);
    await this.waitForLocator(InboxLocators.downloadButtonLocator);
    await this.waitForLocator(InboxLocators.searchFiledLocator);
    // await this.waitForLocator(InboxLocators.organiseTrackinSecondListenHeadingLocator);
  }

  async verifyingAllElementsInDeclinedFolder(){
    await this.waitForLocator(InboxLocators.moreOptionLocator);
    await this.clickOnLocator(InboxLocators.moreOptionLocator);
    await this.waitForLocator(InboxLocators.declinedFolderLocator);
    await this.clickOnLocator(InboxLocators.declinedFolderLocator);
    await this.waitForLocator(InboxLocators.declinedheadingLocator);
    await this.waitForLocator(InboxLocators.tracksareDeletedAfter14DaysHeadingLocator);
    await this.waitForLocator(InboxLocators.refreshIconlocator);
    
  }
  async verifyingAllElementsInArchivedFolder(){
    await this.waitForLocator(InboxLocators.moreOptionLocator);
    await this.clickOnLocator(InboxLocators.moreOptionLocator);
    await this.waitForLocator(InboxLocators.archivedFolderLocator);
    await this.clickOnLocator(InboxLocators.archivedFolderLocator);
    await this.waitForLocator(InboxLocators.archivedHeadingLocator);
    await this.waitForLocator(InboxLocators.archivedTracksParagraphLocator);
  }

  async verifyingAllElementsInNewStackTab(){
    await this.waitForLocator(InboxLocators.moreOptionLocator);
    await this.clickOnLocator(InboxLocators.moreOptionLocator);
    await this.waitForLocator(InboxLocators.newStackTabLocator);
    await this.clickOnLocator(InboxLocators.newStackTabLocator);
    await this.waitForLocator(InboxLocators.newStacksHeadingLocator);
    await this.waitForLocator(InboxLocators.nameHeadingLocator);
    await this.waitForLocator(InboxLocators.nameFieldlocator);
    await this.waitForLocator(InboxLocators.privacyHeadingLocator);
    await this.waitForLocator(InboxLocators.publicInputValue);
    await this.waitForLocator(InboxLocators.privateInputValue);
    await this.waitForLocator(InboxLocators.autoCommentMessageHeadingLocator);
    await this.waitForLocator(InboxLocators.autoCommentMessageTextAreaLocator);
    await this.waitForLocator(InboxLocators.autoCommentMessageTextAreaLocator);
    await this.waitForLocator(InboxLocators.createStackButtonLocator)
  }
  async byClickingOnUserNameDropdownOpens(){
    await this.waitForLocator(InboxLocators.userNameDropdownButton);
    await this.clickOnLocator(InboxLocators.userNameDropdownButton);
    await this.clickOnLocator(InboxLocators.userNameDropdownButton);
    await expect(this.page.locator(InboxLocators.moreOptionLocator)).toBeHidden();
    await this.waitForLocator(InboxLocators.userNameDropdownButton);
    await this.clickOnLocator(InboxLocators.userNameDropdownButton);
    await this.waitForLocator(InboxLocators.moreOptionLocator);
  }
  async VerifySearchPopupByClickingOnSearchIcon(){
    await this.waitForLocator(CommonLocators.searchIconLocator);
    await this.clickOnLocator(CommonLocators.searchIconLocator);
    await this. waitForLocator(InboxLocators.searchInputLocator);
  }
  async verifyConfirmRelease(){
    await this.waitForLocator(InboxLocators.releasesFolderLocator);
    await this.clickOnLocator(InboxLocators.releasesFolderLocator);
    await this.waitForLocator(InboxLocators.trackVerification);
    await this.waitForLocator(InboxLocators.threeDotsAgainstFirstSong);
    await this.clickOnLocator(InboxLocators.threeDotsAgainstFirstSong);
    await this.waitForLocator(InboxLocators.confirmForReleaseLocator);
    await this.clickOnLocator(InboxLocators.confirmForReleaseLocator);
    await this.waitForButton(InboxLocators.confirmReleaseButton);
    await this.clickOnButton(InboxLocators.confirmReleaseButton);
    await this.waitForLocator(InboxLocators.releaseConfirmedNotification);
    await this.clickOnLocator(InboxLocators.releasesFolderLocator);
    await this.waitForLocator(InboxLocators.releaseConfirmedTabLocator);
    await this.clickOnLocator(InboxLocators.releaseConfirmedTabLocator)
    await this.waitForLocator(InboxLocators.trackVerification);
    await this.waitForLocator(InboxLocators.threeDotsAgainstFirstSong);
    await this.clickOnLocator(InboxLocators.threeDotsAgainstFirstSong);
    await this.waitForLocator(InboxLocators.markReleasesActionComplete);
    await this.clickOnLocator(InboxLocators.markReleasesActionComplete);
    await this.waitForButton(InboxLocators.completeButton);
    await this.clickOnButton(InboxLocators.completeButton);
    await this.waitForLocator(InboxLocators.releaseCompletedNotification);
    await this.waitForLocator(InboxLocators.releaseCompleteTabLocator);
    await this.clickOnLocator(InboxLocators.releaseCompleteTabLocator);
    await this.waitForLocator(InboxLocators.threeDotsAgainstFirstSong);
    await this.clickOnLocator(InboxLocators.threeDotsAgainstFirstSong);
    await this.waitForLocator(InboxLocators.moveLocatorInDropdown);
    await this.clickOnLocator(InboxLocators.moveLocatorInDropdown);
    await this.waitForLocator(InboxLocators.secondListenInDropdown);
    await this.clickOnLocator(InboxLocators.secondListenInDropdown);
    await this.waitForLocator(InboxLocators.movedToSecondListenNotification);
    await this.clickOnLocator(InboxLocators.secondListenFolderLocator);
    await this.waitForLocator(InboxLocators.trackVerification);
  }

  async verifyingReleaseCancilation(){
    await this.waitForLocator(InboxLocators.releasesFolderLocator);
    await this.clickOnLocator(InboxLocators.releasesFolderLocator);
    await this.waitForLocator(InboxLocators.trackVerification);
    await this.waitForLocator(InboxLocators.likeButtonOnShortListedTab);
    await this.clickOnLocator(InboxLocators.likeButtonOnShortListedTab);
    await this.waitForLocator(InboxLocators.likeButtonVerification);
    await this.clickOnLocator(InboxLocators.likeButtonOnShortListedTab);
    await this.waitForLocator(InboxLocators.threeDotsAgainstFirstSong);
    await this.clickOnLocator(InboxLocators.threeDotsAgainstFirstSong);
    await this.waitForLocator(InboxLocators.confirmForReleaseLocator);
    await this.clickOnLocator(InboxLocators.confirmForReleaseLocator);
    await this.waitForButton(InboxLocators.confirmReleaseButton);
    await this.clickOnButton(InboxLocators.confirmReleaseButton);
    await this.waitForLocator(InboxLocators.releaseConfirmedNotification);
    await this.waitForLocator(InboxLocators.releaseConfirmedTabLocator);
    await this.clickOnLocator(InboxLocators.releaseConfirmedTabLocator)
    await this.waitForLocator(InboxLocators.trackVerification);
    await this.waitForLocator(InboxLocators.threeDotsAgainstFirstSong);
    await this.clickOnLocator(InboxLocators.threeDotsAgainstFirstSong);
    await this.waitForLocator(InboxLocators.cancelReleaseLocator);
    await this.clickOnLocator(InboxLocators.cancelReleaseLocator);
    await this.waitForButton(InboxLocators.cancelReleaseButton);
    await this.clickOnButton(InboxLocators.cancelReleaseButton);
    await this.waitForLocator(InboxLocators.releaseCancelledNotification);
    await this.waitForLocator(InboxLocators.releaseCancelledTabLocator);
    await this.clickOnLocator(InboxLocators.releaseCancelledTabLocator);
    await this.waitForLocator(InboxLocators.threeDotsAgainstFirstSong);
    await this.clickOnLocator(InboxLocators.threeDotsAgainstFirstSong);
    await this.waitForLocator(InboxLocators.moveLocatorInDropdown);
    await this.clickOnLocator(InboxLocators.moveLocatorInDropdown);
    await this.waitForLocator(InboxLocators.secondListenInDropdown);
    await this.clickOnLocator(InboxLocators.secondListenInDropdown);
    await this.waitForLocator(InboxLocators.movedToSecondListenNotification);
    await this.clickOnLocator(InboxLocators.secondListenFolderLocator);
    await this.waitForLocator(InboxLocators.trackVerification);
  }

  //Not added in the test file
  async VerifyingArchive(){
    await this.waitForLocator(CommonLocators.searchIconLocator);
    await this.clickOnLocator(CommonLocators.searchIconLocator);
    await this. waitForLocator(InboxLocators.searchInputLocator);
  }

  async verifyingCopyLinkFunctionality(){
    await this.waitForLocator(InboxLocators.releasesFolderLocator);
    await this.clickOnLocator(InboxLocators.releasesFolderLocator);
    await this.waitForLocator(InboxLocators.releasesHeadingLocator);
    await this.waitForLocator(InboxLocators.hamburgerDropdownLocator);
    await this.clickOnLocator(InboxLocators.hamburgerDropdownLocator);
    await this.waitForLocator(InboxLocators.copyLinkLocator);
    await this.clickOnLocator(InboxLocators.copyLinkLocator);
    await this.verifyURLisCopied();
  }

  async verifyingFiltersOnInboxPage() {
    await this.waitForLocator(InboxLocators.sortFilterLocator);
    await this.clickOnLocator(InboxLocators.sortFilterLocator);
    await this.waitForLocator("(//div[contains(@class,'px-3 py-1.5')])[2]");
    await this.clickOnLocator("(//div[contains(@class,'px-3 py-1.5')])[2]");
    await this.waitForLocator(InboxLocators.firstItemLocatorInGrid);
    await this.waitForLocator(InboxLocators.sortFilterLocator);
    await this.clickOnLocator(InboxLocators.sortFilterLocator);
    await this.waitForLocator("(//div[contains(@class,'px-3 py-1.5')])[2]");
    await this.clickOnLocator("(//div[contains(@class,'px-3 py-1.5')])[2]");
    await this.waitForLocator(InboxLocators.firstItemLocatorInGrid);
  }

  async storyGeneration() {
    await this.waitForLocator(InboxLocators.inboxDashboardHeading);
    await this.waitForLocator(InboxLocators.storyGeneratorHeading);
    await this.waitForLocator(InboxLocators.libraryHeading);
    await this.waitForLocator(InboxLocators.contactsHeading);
    await this.waitForLocator(InboxLocators.updateNowButton);
    await this.waitForLocator(InboxLocators.viewContactsButton);
    await this.clickOnLocator(InboxLocators.generateStoryImageButton);
    await this.waitForLocator(InboxLocators.selectInboxHeading);
    await this.waitForLocator(InboxLocators.backgroundImageLabel);
    await this.waitForLocator(InboxLocators.colorsLabelLocator);
    await this.waitForLocator(InboxLocators.hideLinkCheckboxLocator);
  } 
  async verifyURLisCopied(){
    const copiedLink = await this.page.evaluate(() => navigator.clipboard.readText());
    console.log("Copied Link: ", copiedLink);
    expect(copiedLink).toContain("https://app.trackstack.io/track/");
  }
}

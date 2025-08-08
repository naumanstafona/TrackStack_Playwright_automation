export const InboxLocators = {
  inboxEditIcon: "(//button[contains(@class,'sc-kAyceB sc-jEACwC')])[1]",
  trackTools: "(//span[normalize-space()='Track Tools'])[1]",
  contactsLocator: "Contacts",
  inboxHeading: "//h4[normalize-space()='Inbox']",
  inboxProfileNameLocator:
    "//span[normalize-space(text())='Automation User Label']",
  releasesFolderLocator: "//span[normalize-space(text())='Releases']",
  releasesHeadingLocator: "//h4[contains(@class,'text-[18px] text-grunge')]",
  shortlistedTabLocator: "//button[normalize-space(text())='Shortlisted']",
  releaseConfirmedTabLocator:
    "//button[normalize-space(text())='Release Confirmed']",
  releaseCompleteTabLocator:
    "//button[normalize-space(text())='Release Complete']",
  releaseCancelledTabLocator:
    "//button[normalize-space(text())='Release Cancelled']",
  secondListenFolderLocator:
    "(//div[normalize-space(text())='Second listen'])[1]",
  secondListenHeadingLocator: "//h4[normalize-space(text())='Second listen']",
  publicButtonLocator: "//span[normalize-space(text())='Public']",
  privateButtonLocator: "//span[normalize-space(text())='Private']",
  sortingIconLocator: "(//button[contains(@class,'sc-kAyceB sc-cPiKLX')])[3]",
  searchFiledLocator: "//input[@placeholder='Search']",
  settingsButtonLocator:
    "(//div[contains(@class,'flex items-center')]//button)[3]",
  highPriorityFolderLocator: "//div[normalize-space(text())='High Priority']",
  highPriorityHeadingLocator: "//h4[normalize-space(text())='High Priority']",
  moreOptionLocator:
    "//span[normalize-space(text())='More']",
  declinedFolderLocator: "//span[normalize-space(text())='Declined']",
  declinedheadingLocator: "//h4[normalize-space()='Declined']",
  tracksareDeletedAfter14DaysHeadingLocator:
    "//span[normalize-space(text())='Tracks are deleted after 14 days']",
  refreshIconlocator: "//button[contains(@class,'sc-kAyceB sc-cPiKLX')]",
  archivedFolderLocator: "//span[normalize-space(text())='Archived']",
  archivedHeadingLocator: "//h4[normalize-space(text())='Archived']",
  archivedTracksParagraphLocator: "//h4[normalize-space(text())='Archived']",
  newStackTabLocator: "//span[normalize-space(text())='New Stack']",
  newStacksHeadingLocator: "//h4[normalize-space(text())='New Stack']",
  nameHeadingLocator: "//span[normalize-space(text())='Name']",
  nameFieldlocator: "//input[@placeholder='Trying Out']",
  privacyHeadingLocator: "//span[normalize-space(text())='Privacy']",
  publicInputValue: "//input[@value='public']",
  privateInputValue: "//input[@value='private']",
  autoCommentMessageHeadingLocator:
    "//span[normalize-space(text())='Auto-Comment message']",
  autoCommentMessageTextAreaLocator:
    "//textarea[@placeholder='Hold for two weeks whilst I try it out. I will be in touch via email with further feedback.']",
  createStackButtonLocator: "//div[normalize-space(text())='Create Stack']",
  userNameHeadingLocator: "//h4[contains(.,'Automation User Label')]",
  filtersButtonLocator: "//span[normalize-space(text())='Filters']",
  sortingDropdownLocator: "//button[@title='Sort options']",
  firstTrackLocator: "//div[@id='cmbi98gc5000uk0024i2igf97']/div[1]/div[1]/div",
  thumbsUpButtonLoactor: "(//button[@data-state='closed'])[2]",
  // thumbsDownButtonLocator: "(//div[@class='flex items-center']//button)[3]",
  // commentButtonLocator:"(//button[contains(@class,'p-2 flex')]/following-sibling::button)[2]",
  openButtonLocator: "//span[@title='Open']",
  shareButtonLocator: "//button[normalize-space(text())='Share']",
  lessOptionlocator:
    "//span[normalize-space(text())='More' or normalize-space(text())='Less']",
  downloadButtonLocator:
    "(//button[contains(@class,'sc-kAyceB sc-cPiKLX')])[2]",
  userNameDropdownButton: "//button[@class='c-bxclEF']//div[1]",

  //Search popup locators
  searchInputLocator:
    "//input[@placeholder='Search tracks, contacts, inboxes...']",
  //Releases locator
  threeDotsAgainstFirstSong: "#dropdown",
  confirmForReleaseLocator:
    "//div[normalize-space(text())='Confirm for release']",
  confirmReleaseButton: "Confirm Release",
  markReleasesActionComplete:
    "//div[normalize-space(text())='Mark ReleaseAction complete']",
  trackVerification: "//span[normalize-space(text())='Track6']",
  completeButton: "Complete",
  moveLocatorInDropdown: "//span[normalize-space(text())='Move']",
  secondListenInDropdown: '(//div[text()="Second listen"])[2]',
  cancelReleaseLocator: "//div[normalize-space(text())='Cancel release']",
  cancelReleaseButton: "Cancel Release",
  likeButtonOnShortListedTab: "//button[@class='sc-dMhUDd bmNJZw']",
  likeButtonVerification: "//button[@color='#1C1D22']",
  hamburgerDropdownLocator: "(//*[name()='svg'][@id='dropdown'])[1]",
  copyLinkLocator: "//div[normalize-space(text())='Copy Link']",

  //Notifications locators
  releaseConfirmedNotification:
    "//div[normalize-space(text())='Track marked as Release confirmed']",
  releaseCompletedNotification:
    "//div[normalize-space(text())='Track marked as Release completed']",
  movedToSecondListenNotification:
    "//div[normalize-space(text())='Track moved to Second listen']",
  releaseCancelledNotification:
    "//div[normalize-space(text())='Track marked as Release cancelled']",

  //Automation User Label main Inbox Locators
  sortFilterLocator: "//span[contains(.,'Sort: Older first')]",
  firstItemLocatorInGrid: "(//div[@class='sc-idnGQK dmlstt']//div)[1]",

  //Inbox landing page locators
  inboxDashboardHeading: "//h4[normalize-space(text())='Inbox Dashboard']",
  storyGeneratorHeading: "//h3[normalize-space(text())='Story Generator']",
  libraryHeading: "//h3[normalize-space(text())='Library']",
  contactsHeading: "//h3[normalize-space(text())='Contacts']",
  updateNowButton: "//button[contains(.,'Upload Now')]",
  viewContactsButton: "//button[contains(.,'View Contacts')]",
  generateStoryImageButton: "//button[contains(.,'Generate Story Image')]",
  selectInboxHeading: "//label[normalize-space(text())='Select Inbox']",
  backgroundImageLabel: "//label[normalize-space(text())='Background Image']",
  colorsLabelLocator: "//label[normalize-space(text())='Colors']",
  hideLinkCheckboxLocator:
    "//label[normalize-space(text())='Hide link from image']",
  viewHistoryButtonLocator: "//div[normalize-space(text())='View History']",
  backToSubimittedTracksButtonLocator:
    "//div[normalize-space(text())='Back to submission']",
  historyTrackLocator: "(//span[contains(@class,'text-sm font-medium')])[1]",

  //View history locators
};

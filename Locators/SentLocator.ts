export const SentLocator = {
  //These locators are for heading on sent Module
  sentHeadingLocator: "//h4[normalize-space(text())='Sent']",
  allSubmissionsTabLocator: "//div[normalize-space(text())='All Submissions']",
  insightsTabLocator: "//div[normalize-space(text())='Insights']",
  filtersLocator: "//div[normalize-space(text())='Filters']",
  allTrackDropdown: "//span[normalize-space(text())='All Track']",
  allStatusDropdown: "//button[contains(.,'All Status')]",
  searchTrackField: "//input[@placeholder='Search tracks...']",
  firstArticle: "(//div[contains(@class,'bg-white border-solid')])[1]",
  tryDifferentKewordsTextLocator:
    "//span[normalize-space(text())='Try different keywords or clear your search']",
  firstPromoStatus: "(//div[normalize-space(text())='DEMO'])[1]",
  firstTrackName: "(//span[normalize-space(text())='Good_Day'])[1]",
  senderDropdownLocator: "//span[normalize-space(text())='Sender']",
  selectingSenderFromDropDown:
    "(//span[@class='font-medium text-grunge text-sm ml-2'][normalize-space()='Automation User Label'])[1]",
  setAsDefaultButtonLocator: "//button[normalize-space()='Set as default']",

  //These locators are related to insights section of sent page
  insightsHeadinglocator: "//h4[normalize-space(text())='Insights']",
  allSubmissionsHeadingLocator:
    "//h4[normalize-space(text())='All submissions']",
  monthlyEngagementHeadingLocator:
    "//h5[normalize-space(text())='Monthly Engagement']",
  graphLocator: "(//div[@class='recharts-responsive-container']//div)[1]",
  //   interactionsBreakdownlocator:"//h5[normalize-space(text())='Interactions Breakdown']",
  submissionsCheckboxlocator: "//span[normalize-space(text())='Submissions']",
  playsCheckboxLocator: "//span[normalize-space(text())='Plays']",
  downloadsCheckboxLocator: "//span[normalize-space(text())='Downloads']",
  supportsCheckboxLocator: "//span[normalize-space(text())='Supports']",
  ShortlistsCheckboxLocator: "//span[normalize-space(text())='Shortlists']",

  //These locators are related to clicking on Track Name section of sent page
  userNameheadingOnTrackDrawer:
    "//h5[normalize-space()='Automation User Personal'] | (//span[text()='Automation User Label'])[1]",
  statusHeadingOfTrack: "//span[normalize-space()='Status']",
  typeHeadingOfTrack: "//span[normalize-space()='Type']",
  genreHeadingOfTrack: "//span[normalize-space()='Genre']",
  playButtonOnTrack: "(//div[contains(@class,'relative mt-4')]//div)[1]",
  songInFooterLocator: "((//div[@class='sc-jOnpCo iCIqV'])[2])/div/div/div/div/span",
  audioInputField: "//input[@accept='audio/mpeg, audio/wav']",
  copyLinkLocator: "//span[normalize-space(text())='Copy Link']",
  cancelButtonLocator: "//span[normalize-space()='Cancel']",
  trackAfterUploading: "//h3[normalize-space()='Test_File']",
  trackModelCloseButton: "(//button[@aria-label='Close modal'])[1]",
};

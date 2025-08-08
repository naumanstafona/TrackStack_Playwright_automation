import { Page } from "playwright";
import { CommonSteps } from "./CommonSteps";
import { DiscoverLocators } from "../Locators/DiscoverLocators";
import { CommonLocators } from "../Locators/CommonLocators";
import { SendTrackLocator } from "../Locators/SendTrackLocators";

export class DiscoverPage extends CommonSteps {
  constructor(page: Page) {
    super(page);
  }

  async verifyingAllElementsInDiscoverPage() {
    await this.waitForLocator(CommonLocators.discoverIconLocator);
    await this.clickOnLocator(CommonLocators.discoverIconLocator);
    await this.waitForLocator(DiscoverLocators.discoverheadingLocator);
    await this.waitForLocator(DiscoverLocators.inboxesExplorerSectionLocator);
    await this.waitForLocator(DiscoverLocators.searchFieldLocator);
    await this.clickOnLocator(DiscoverLocators.searchFieldLocator);
    await this.fillingLocator(DiscoverLocators.searchFieldLocator, "Automation user personal");
    await this.clickOnLocator(DiscoverLocators.searchedUserInSearchedField);
    await this.waitForLocator(DiscoverLocators.addButtonLocator);
    await this.clickOnLocator(DiscoverLocators.addButtonLocator);
    await this.waitForLocator(DiscoverLocators.removeButtonLocator);
    await this.clickOnLocator(DiscoverLocators.removeButtonLocator);
    await this.waitForTime(2000);
    await this.clickOnLocator(DiscoverLocators.closeIconLocator);
    await this.waitForLocator(DiscoverLocators.advancedSearchSectionLocator);
    await this.waitForLocator(DiscoverLocators.studiosSectionlocator);
    await this.waitForLocator(DiscoverLocators.favouritesSectionLocator);
    await this.waitForLocator(DiscoverLocators.allTypesDropDownLocator);
    await this.clickOnLocator(DiscoverLocators.allTypesDropDownLocator);
    await this.waitForLocator(DiscoverLocators.labelTypeinDropdownLocator);
    await this.clickOnLocator(DiscoverLocators.labelTypeinDropdownLocator);
    await this.waitForLocator(DiscoverLocators.allGenresDropdownLocator);
    await this.waitForLocator(DiscoverLocators.allCountriesDropdownLocator);
    await this.waitForLocator(DiscoverLocators.clearButtonlocator);
    await this.clickIfXPathVisible(DiscoverLocators.closeIconLocator, "Close Icon");
    await this.clickOnLocator(DiscoverLocators.clearButtonlocator);
    await this.waitForLocator(DiscoverLocators.sortingDropdown);
    await this.waitForLocator(DiscoverLocators.firstSendButtonInGrid);
    await this.waitForLocator(DiscoverLocators.genresSectionLocator);
    await this.waitForLocator(DiscoverLocators.searchFieldLocator);
    await this.clickOnLocator(DiscoverLocators.searchFieldLocator);
    await this.fillingLocator(DiscoverLocators.searchFieldLocator, "Automation User Personal");
    await this.waitForLocator(DiscoverLocators.searchedInbox);
    await this.clickOnLocator(DiscoverLocators.firstPlusButtonInGrid);

  }

  async verifyHeadingsInCollectionSectionInDiscoverModule() {
    await this.waitForLocator(CommonLocators.discoverIconLocator);
    await this.clickOnLocator(CommonLocators.discoverIconLocator);
    await this.waitForLocator(DiscoverLocators.discoverheadingLocator);
    await this.waitForLocator(DiscoverLocators.advancedSearchSectionLocator);
    await this.clickOnLocator(DiscoverLocators.advancedSearchSectionLocator);
    await this.waitForLocator(DiscoverLocators.advancedSearchHeadingLocator);
    await this.waitForLocator(DiscoverLocators.trendingNowHeadingLocator);
    await this.waitForLocator(DiscoverLocators.firstCardOnCollectionPage);
    await this.clickOnLocator(DiscoverLocators.firstCardOnCollectionPage);
    await this.waitForLocator(DiscoverLocators.connectHeadingOnOpenedCard);
    await this.clickOnLocator(DiscoverLocators.closeIconLocator);
    await this.waitForLocator(DiscoverLocators.madeForYouHeadingLocator);
  }

  async verifyAllAvailableGenresInGenresSectionInDiscoverModule() {
    await this.waitForLocator(CommonLocators.discoverIconLocator);
    await this.clickOnLocator(CommonLocators.discoverIconLocator);
    await this.waitForLocator(DiscoverLocators.advancedSearchSectionLocator);
    await this.clickOnLocator(DiscoverLocators.advancedSearchSectionLocator);
    await this.waitForLocator(DiscoverLocators.genresSectionLocator);
    await this.clickOnLocator(DiscoverLocators.genresSectionLocator);
    await this.waitForLocator(DiscoverLocators.afroHouseGenreLocator);
    await this.waitForLocator(DiscoverLocators.bassHouseGenreLocator);
    await this.waitForLocator(DiscoverLocators.danceElectroPopGenreLocator);
    await this.waitForLocator(DiscoverLocators.deepHouseGenreLocator);
    await this.waitForLocator(DiscoverLocators.drumAndBassGenreLocator);
    await this.waitForLocator(DiscoverLocators.electronicaGenreLocator);
    await this.waitForLocator(DiscoverLocators.funckyHouseGenreLocator);
    await this.waitForLocator(DiscoverLocators.houseGenreLocator);
    await this.waitForLocator(DiscoverLocators.indieDanceGenreLocator);
    await this.waitForLocator(DiscoverLocators.melodicHouseandTechnoGenreLocator);
    await this.waitForLocator(DiscoverLocators.minimalDeepTechGenreLocator);
    await this.waitForLocator(DiscoverLocators.nuDiscoGenreLocator);
    await this.waitForLocator(DiscoverLocators.progressiveHouseGenreLocator);
    await this.waitForLocator(DiscoverLocators.techHouseGenreLocator);
    await this.waitForLocator(DiscoverLocators.technoGenrelocator);
    await this.clickOnLocator(DiscoverLocators.bassHouseGenreLocator);
    await this.waitForLocator(DiscoverLocators.verificationOfTrackInbox);
  }
  async VerifyStudiosInStudioSectionInDisCoverModule() {
    await this.waitForLocator(CommonLocators.discoverIconLocator);
    await this.clickOnLocator(CommonLocators.discoverIconLocator);
    await this.waitForLocator(DiscoverLocators.advancedSearchSectionLocator);
    await this.clickOnLocator(DiscoverLocators.advancedSearchSectionLocator);
    await this.waitForLocator(DiscoverLocators.studiosSectionlocator);
    await this.clickOnLocator(DiscoverLocators.studiosSectionlocator);
    // await this.waitForLocator(DiscoverLocators.firstStudioHeading);
  }
  async verifyUserIsableToSendTrack(){
    await this.waitForLocator(CommonLocators.discoverIconLocator);
    await this.clickOnLocator(CommonLocators.discoverIconLocator);
    await this.waitForLocator(DiscoverLocators.searchFieldLocator);
    await this.clickOnLocator(DiscoverLocators.searchFieldLocator);
    await this.fillingLocator(DiscoverLocators.searchFieldLocator, "Automation User Personal");
    await this.clickOnLocator(DiscoverLocators.searchedUserInSearchedField);
    await this.waitForLocator(DiscoverLocators.sendTrackButtonOnUserProfile);
    await this.clickOnLocator(DiscoverLocators.sendTrackButtonOnUserProfile);
    await this.waitForLocator(SendTrackLocator.titleTextField);
    await this.fillingLocator(SendTrackLocator.titleTextField, "Automation Test");
    await this.waitForLocator(SendTrackLocator.addTrackButton);
    await this.clickOnLocator(SendTrackLocator.addTrackButton);
    await this.waitForLocator(SendTrackLocator.firstAudioTrackFile);
    await this.clickOnLocator(SendTrackLocator.firstAudioTrackFile);
    await this.waitForLocator(SendTrackLocator.addSelectedtrackButtonLocator);
    await this.clickOnLocator(SendTrackLocator.addSelectedtrackButtonLocator);
    await this.clickOnLocator(SendTrackLocator.addingGenreLocator)
    await this.waitForLocator(SendTrackLocator.searchGenres);
    await this.fillingLocator(SendTrackLocator.searchGenres, "House");
    await this.waitForLocator(SendTrackLocator.selectingSoundType);
    await this.clickOnLocator(SendTrackLocator.selectingSoundType);
    await this.waitForLocator(SendTrackLocator.submitButton);
    await this.clickOnLocator(SendTrackLocator.submitButton);
    await this.waitForLocator(SendTrackLocator.sentTrackNotification)
  }

}

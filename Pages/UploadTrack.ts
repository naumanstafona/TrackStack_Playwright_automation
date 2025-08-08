import { BrowserContext, Page } from "playwright";
import { CommonSteps } from "./CommonSteps";
import { CommonLocators } from "../Locators/CommonLocators";
import { UploadTrackLocators } from "../Locators/UploadTracks";

export class UploadTrackPage extends CommonSteps {
  private context: BrowserContext;
  constructor(page: Page, context: BrowserContext) {
    super(page);
    this.context = context;
  }

  async uploadingTrack() {
    await this.waitForLocator(CommonLocators.libraryIconLocator);
    await this.clickOnLocator(CommonLocators.libraryIconLocator);
    await this.waitForLocator(UploadTrackLocators.uploadButton);
    await this.clickOnLocator(UploadTrackLocators.uploadButton);
    await this.uploadFile(UploadTrackLocators.fileLocator,"Upload\\Test_File.wav");
    await this.waitForTime(300);
    await this.waitForLocator(CommonLocators.libraryIconLocator);
    await this.clickOnLocator(CommonLocators.libraryIconLocator);
    await this.clickOnLocator(CommonLocators.libraryIconLocator);
    await this.waitForLocator(UploadTrackLocators.searchField);
    await this.fillingLocator(UploadTrackLocators.searchField, "Test_File");
    await this.waitForLocator(UploadTrackLocators.uploadedFile);
    await this.clickOnLocator(CommonLocators.libraryIconLocator);
    await this.clickOnLocator(UploadTrackLocators.searchField);
    await this.waitForTime(2500);
    await this.waitForLocator(UploadTrackLocators.deleteButton);
    await this.clickOnLocator(UploadTrackLocators.deleteButton);
    await this.waitForButton(UploadTrackLocators.deleteButtonOnPopup)
    await this.clickOnButton(UploadTrackLocators.deleteButtonOnPopup)
    await this.waitForTime(400);
    await this.removeTextFromField(UploadTrackLocators.searchField);

  }

  async editTrack() {
    await this.waitForLocator(CommonLocators.libraryIconLocator);
    await this.clickOnLocator(CommonLocators.libraryIconLocator);
    await this.waitForLocator(UploadTrackLocators.firstTrackName);
    await this.removeTextFromField(UploadTrackLocators.firstTrackName);
    await this.fillingLocator(UploadTrackLocators.TrackNameInputLocator, "Automation Test 1");
    await this.waitForLocator(UploadTrackLocators.nameUnderTrack);
    await this.clickOnLocator(UploadTrackLocators.nameUnderTrack);
    await this.waitForText(UploadTrackLocators.trackUpdateText);
    await this.waitForText(UploadTrackLocators.updatedTextofTrack);
    await this.waitForLocator(UploadTrackLocators.genreButton);
    await this.clickOnLocator(UploadTrackLocators.genreButton);
    await this.waitForLocator(UploadTrackLocators.genreSearchField);
    await this.fillingLocator(UploadTrackLocators.genreSearchField, "House");
    await this.waitForLocator(UploadTrackLocators.houseGenreinDropdown);
    await this.clickOnLocator(UploadTrackLocators.houseGenreinDropdown);
    await this.waitForText(UploadTrackLocators.trackUpdateText);
    await this.uploadFile(UploadTrackLocators.revisionUploadFileField,"Upload\\Test_File.wav");
    await this.waitForTime(25000);
    await this.reloadPage();
    await this.waitForLocator(UploadTrackLocators.searchField);
    await this.fillingLocator(UploadTrackLocators.searchField, "Test_File");
    await this.waitForLocator(UploadTrackLocators.uploadedFile);
  }
  
  async VerifyingUploadPictureAndCreatingProject(){
    await this.waitForLocator(CommonLocators.libraryIconLocator);
    await this.clickOnLocator(CommonLocators.libraryIconLocator);
    await this.waitForLocator(UploadTrackLocators.uploadButton);
    await this.clickOnLocator(UploadTrackLocators.uploadButton);
    await this.uploadFile(UploadTrackLocators.fileLocator,"Upload\\2nd_Test_Picture.jpeg");
    await this.waitForText(UploadTrackLocators.unsupportedFileErrorMessage);
    await this.waitForLocator(CommonLocators.libraryIconLocator);
    await this.clickOnLocator(CommonLocators.libraryIconLocator);
    await this.waitForLocator(UploadTrackLocators.createProjectButtonLocator);
    await this.clickOnLocator(UploadTrackLocators.createProjectButtonLocator);
    await this.waitForLocator(UploadTrackLocators.projectNameInputFieldLocator);
    await this.fillingLocator(UploadTrackLocators.projectNameInputFieldLocator, "Automation Project");
    await this.waitForButton(UploadTrackLocators.createButton);
    await this.clickOnButton(UploadTrackLocators.createButton);
    await this.waitForText(UploadTrackLocators.projectCreatedNotification);
    await this.waitForLocator(UploadTrackLocators.projectFolderHeadingLocator);
    await this.waitForLocator(UploadTrackLocators.addExistingTrackButton);
    await this.clickOnLocator(UploadTrackLocators.addExistingTrackButton);
    await this.waitForLocator(UploadTrackLocators.searchLibraryField);
    await this.fillingLocator(UploadTrackLocators.searchLibraryField, "Test_File");
    await this.waitForLocator(UploadTrackLocators.firstTrackCheckbox);
    await this.clickOnLocator(UploadTrackLocators.firstTrackCheckbox);
    await this.waitForButton(UploadTrackLocators.addSelectedTrackButton);
    await this.clickOnButton(UploadTrackLocators.addSelectedTrackButton);
    await this.waitForText(UploadTrackLocators.VerifyingTrackAddedNotification);
    await this.waitForLocator(UploadTrackLocators.oneTrackAddedLocator);
    await this.waitForLocator(UploadTrackLocators.projectNameLocator);
    await this.hoverOverElement(UploadTrackLocators.projectNameLocator);
    await this.page.locator(UploadTrackLocators.DeleteProjectIconLocator).click();
    await this.waitForButton(UploadTrackLocators.deleteButtonOnPopup);
    await this.clickOnButton(UploadTrackLocators.deleteButtonOnPopup);
    await this.waitForText(UploadTrackLocators.deleteProjectNotification);
  }

}

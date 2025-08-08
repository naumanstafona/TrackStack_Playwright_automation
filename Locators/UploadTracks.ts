import { Verify } from "crypto";

export const UploadTrackLocators = {
  uploadButton: "//button[@class='sc-kAyceB sc-imWYAI WqPUo hXteRa']",
  fileLocator: "//input[@type='file']",
  searchField: "//input[@placeholder='Search']",
  uploadedFile: "//label[normalize-space()='Test_File']",
  deleteButton: "(//div[@class='relative flex items-center'])[8]",
  blankPage: "//div[@class='h-full overflow-y-auto']",
  createNewProjectButton: "//button[@aria-label='Create new project']",
  ProjectNameFieldOnPopup: "//input[@placeholder='Project name']",
  firstTrackName: "(//label[@data-testid='label-component'])[1]",
  trackUpdateText: "Track Updated",
  updatedTextofTrack: "Automation Test 1",
  revisionUploadFileField:"(//input[@type='file'])[1]",
  trackReplacedNotification: "(//div[contains(text(),'Track replaced. Latest version will be reflected i')])[1]",
  TrackNameInputLocator: "//input[@data-testid='input-component']",
  genreButton: "(//button[contains(@class,'sc-kAyceB sc-jXbUNg')]//div)[2]",
  genreSearchField:"//input[@placeholder='Search genres...']",
  houseGenreinDropdown:"//span[normalize-space()='House']",
  nameUnderTrack: "(//span[contains(text(),'Automation User Label')])[1]",
  

  //Locators on library Page.
  unsupportedFileErrorMessage: "Unsupported file type. Please upload a WAV, MP3, or AIFF file.",
  createProjectButtonLocator: "//button[@aria-label='Create new project']",
  projectNameInputFieldLocator: "//input[@placeholder='Project name']",
  createButton: "Create",
  projectCreatedNotification: "Project created successfully",
  projectNameLocator: "(//label[@data-testid='label-component'])[1]",
  projectFolderHeadingLocator: "//h2[normalize-space(text())='Your Project is Empty']",
  addExistingTrackButton: "//div[text()='Add Existing Tracks']",
  searchLibraryField: "//input[@placeholder='Search library...']",
  firstTrackCheckbox: "(//span[@title='Test_File'])[1]",
  oneTrackAddedLocator: "//span[contains(.,'1 tracks')]",
  addSelectedTrackButton: "Add Selected tracks (",
  VerifyingTrackAddedNotification: "Track added to project successfully",
  DeleteProjectIconLocator: "(//button[contains(@class,'flex items-center')])[3]",
  deleteButtonOnPopup: "Delete",
  deleteProjectNotification: 'Project "Automation Project" deleted successfully',
  editabletextLocator: "//label[contains(@class,'editable-label text-grunge')]",

  
};

import { Page } from "playwright";
import { CommonSteps } from "./CommonSteps";
import { CommonLocators } from "../Locators/CommonLocators";
import { SettingsLocator } from "../Locators/SettingsLocator";
import config from "../config";
import { InboxLocators } from "../Locators/InboxLocators";

export class SettingsPage extends CommonSteps {
  constructor(page: Page) {
    super(page);
  }

  async settingsTabVerification() {
    await this.waitForLocator(CommonLocators.profileIconLocator);
    await this.clickOnLocator(CommonLocators.profileIconLocator);
    await this.waitForLocator(SettingsLocator.settingsLOcator);
    await this.clickOnLocator(SettingsLocator.settingsLOcator);
    await this.waitingForURL(config.url + "workspace/settings/account");
    await this.waitForLocator(SettingsLocator.accountSettingsHeadingLocator);
    await this.waitForLocator(SettingsLocator.workspaceDetailsLocator);
    await this.clickOnLocator(SettingsLocator.workspaceDetailsLocator);
    await this.waitingForURL(config.url + "workspace/settings/general");
    await this.waitForLocator(SettingsLocator.workspaceDetailsHeadingLocator);
    await this.waitForLocator(SettingsLocator.teamMembersLocator);
    await this.clickOnLocator(SettingsLocator.teamMembersLocator);
    await this.waitingForURL(config.url + "workspace/settings/team");
    await this.waitForLocator(SettingsLocator.teamMembersHeadingLocator);
    await this.waitForLocator(SettingsLocator.billingLocator);
    await this.clickOnLocator(SettingsLocator.billingLocator);
    await this.waitingForURL(config.url + "workspace/settings/billing");
    await this.waitForLocator(SettingsLocator.billingHeadingLocator);
    await this.waitForLocator(SettingsLocator.reviewPreferencesLocator);
    await this.clickOnLocator(SettingsLocator.reviewPreferencesLocator);
    await this.waitingForURL(config.url + "workspace/settings/preferences");
    await this.waitForLocator(SettingsLocator.reviewPrefrancesheadingLocator);
    await this.waitForLocator(SettingsLocator.personalSettingsHeadingLocator);
    await this.waitForLocator(SettingsLocator.accountManagementLocator);
    await this.clickOnLocator(SettingsLocator.accountManagementLocator);
    await this.waitingForURL(config.url + "workspace/settings/account");
    await this.waitForLocator(SettingsLocator.accountSettingsHeadingLocator);
    await this.waitForLocator(SettingsLocator.notificationsLocator);
    await this.clickOnLocator(SettingsLocator.notificationsLocator);
    await this.waitingForURL(config.url + "workspace/settings/notifications");
    await this.waitForLocator(
      SettingsLocator.notoficationPrefrancesHeadingLocator
    );
    await this.waitForLocator(SettingsLocator.yourInboxHeadingLocator);
    await this.waitForLocator(SettingsLocator.profileonSettingsPageLocator);
    await this.clickOnLocator(SettingsLocator.profileonSettingsPageLocator);
    await this.waitForLocator(SettingsLocator.genralLocator);
    await this.clickOnLocator(SettingsLocator.genralLocator);
    await this.waitForLocator(
      SettingsLocator.accountGenralSettingsHeadingLocator
    );
    await this.waitForLocator(SettingsLocator.profileLocator);
    await this.clickOnLocator(SettingsLocator.profileLocator);
    await this.waitForLocator(SettingsLocator.accountProfileHeadingLocator);
    await this.waitForLocator(SettingsLocator.prefrancesLocator);
    await this.clickOnLocator(SettingsLocator.prefrancesLocator);
    await this.waitForLocator(SettingsLocator.accountPreferencesHeadingLocator);
    await this.waitForLocator(SettingsLocator.shareLocator);
    await this.clickOnLocator(SettingsLocator.shareLocator);
    await this.waitForLocator(SettingsLocator.shareAccountHeadingLocator);
    await this.waitForLocator(SettingsLocator.feedbackTemplatesLocator);
    await this.clickOnLocator(SettingsLocator.feedbackTemplatesLocator);
    await this.waitForLocator(
      SettingsLocator.AccountFeedbackTemplateHeadingLocator
    );
    await this.waitForLocator(SettingsLocator.addNewInboxLocator);
    await this.clickOnLocator(SettingsLocator.addNewInboxLocator);
    await this.page.keyboard.press('Escape');
    await this.waitForLocator(InboxLocators.inboxHeading);
  }

  async verificationForNameAndEmail() {
    await this.waitForLocator(CommonLocators.profileIconLocator);
    await this.clickOnLocator(CommonLocators.profileIconLocator);
    await this.waitForLocator(SettingsLocator.settingsLOcator);
    await this.clickOnLocator(SettingsLocator.settingsLOcator);
    await this.waitForLocator(SettingsLocator.nameLocator);
    await this.clickOnLocator(SettingsLocator.nameInputFieldLocator);
    await this.removeTextFromField(SettingsLocator.nameInputFieldLocator);
    await this.waitForLocator(SettingsLocator.failedToSaveLocator);
    await this.fillingLocator(
      SettingsLocator.nameInputFieldLocator,
      "Automation test User"
    );
    await this.clickOnLocator(SettingsLocator.securityHeadingLocator);
    await this.waitForLocator(SettingsLocator.nameByTextForVerification);
    await this.waitForLocator(SettingsLocator.saveLocator);
    await this.removeTextFromField(SettingsLocator.nameInputFieldLocator);
    await this.fillingLocator(
      SettingsLocator.nameInputFieldLocator,
      "Automation User Label"
    );
    await this.clickOnLocator(SettingsLocator.emailInputFieldLocator);
    await this.removeTextFromField(SettingsLocator.emailInputFieldLocator);
    await this.waitForLocator(SettingsLocator.failedToSaveLocator);
    await this.fillingLocator(
      SettingsLocator.emailInputFieldLocator,
      "nauman+test@trackstack.app"
    );
    await this.clickOnLocator(SettingsLocator.securityHeadingLocator);
    await this.waitForLocator(SettingsLocator.emailByTextForVerification);
    await this.waitForLocator(SettingsLocator.saveLocator);
    await this.fillingLocator(SettingsLocator.emailInputFieldLocator, "nauman+autol@trackstack.app");
    await this.clickOnLocator(SettingsLocator.closeButtonLocator);
  }

  async teamMemberVerification() {
    await this.waitForLocator(CommonLocators.profileIconLocator);
    await this.clickOnLocator(CommonLocators.profileIconLocator);
    await this.waitForLocator(SettingsLocator.settingsLOcator);
    await this.clickOnLocator(SettingsLocator.settingsLOcator);
    await this.waitForLocator(SettingsLocator.teamMembersLocator);
    await this.clickOnLocator(SettingsLocator.teamMembersLocator);
    await this.waitForLocator(SettingsLocator.emailInputFieldLocator);
    await this.fillingLocator(
      SettingsLocator.emailInputFieldLocator,
      "nauman@mailinator.com"
    );
    await this.waitForLocator(SettingsLocator.inviteButtonLocator);
    await this.clickOnLocator(SettingsLocator.inviteButtonLocator);
    await this.waitForText(SettingsLocator.invitationNotificationLocator);
    await this.clickOnLocator(SettingsLocator.removeTeamMemberLocator);
    await this.waitForTime(300);
    await this.handleAndAcceptDialog(SettingsLocator.removeTeamMemberLocator);
    await this.waitForLocator(CommonLocators.crossButtonLocator);
    await this.waitForTime(2000)
  }

  async verifyingNotificationSectionInSettings() {
    await this.waitForLocator(CommonLocators.profileIconLocator);
    await this.clickOnLocator(CommonLocators.profileIconLocator);
    await this.waitForLocator(SettingsLocator.settingsLOcator);
    await this.clickOnLocator(SettingsLocator.settingsLOcator);
    await this.waitForLocator(SettingsLocator.notificationsLocator);
    await this.clickOnLocator(SettingsLocator.notificationsLocator);
    await this.waitForLocator(SettingsLocator.notificationPreferencesHeadingLocator);
    await this.waitForLocator(SettingsLocator.emailNotificationHeadingLocator);
    await this.waitForLocator(SettingsLocator.otherNotificationHeadingLocator);
    await this.waitForLocator(SettingsLocator.allSubmissionsCheckbox);
    await this.waitForLocator(SettingsLocator.engagementReportsCheckbox);
    await this.waitForLocator(SettingsLocator.mobilepushNotificationCheckbox);
    await this.assertCheckboxState(SettingsLocator.allSubmissionsCheckbox, true);
    await this.clickOnLocator(SettingsLocator.allSubmissionsCheckbox);
    await this.assertCheckboxState(SettingsLocator.checkboxDisabledLocatot, false);
    await this.clickOnLocator(SettingsLocator.checkboxDisabledLocatot);
    await this.assertCheckboxState(SettingsLocator.engagementReportsCheckbox, true);
    await this.clickOnLocator(SettingsLocator.engagementReportsCheckbox);
    await this.assertCheckboxState(SettingsLocator.checkboxDisabledLocatot, false);
    await this.clickOnLocator(SettingsLocator.checkboxDisabledLocatot);
    await this.assertCheckboxState(SettingsLocator.mobilepushNotificationCheckbox, true);
    await this.clickOnLocator(SettingsLocator.mobilepushNotificationCheckbox);
    await this.assertCheckboxState(SettingsLocator.checkboxDisabledLocatot, false);
    await this.clickOnLocator(SettingsLocator.checkboxDisabledLocatot);
    await this.waitForLocator(SettingsLocator.savedTextLocator);
    await this.waitForTime(2000);
  }
}

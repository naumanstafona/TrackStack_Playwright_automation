import { Page } from "playwright";
import { test, expect } from "@playwright/test";
import { CommonSteps } from "./CommonSteps";
import { CommonLocators } from "../Locators/CommonLocators";
import { ContactsLocators } from "../Locators/Contactslocator";
import path from "path";
import * as XLSX from "xlsx";
import fs from "fs-extra";

export class ContactsPage extends CommonSteps {
  constructor(page: Page) {
    super(page);
  }

  async verificationOfContactsPage() {
    await this.waitForLocator(CommonLocators.menuIconLocator);
    await this.clickOnLocator(CommonLocators.menuIconLocator);
    await this.waitForLocator(ContactsLocators.contactLocatorFromMenu);
    await this.clickOnLocator(ContactsLocators.contactLocatorFromMenu);
    await this.waitForLocator(ContactsLocators.contactsHeadingLocator);
    await this.waitForLocator(ContactsLocators.overViewHeadingLocator);
    await this.waitForLocator(ContactsLocators.userNameInGridLocator);
    await this.downloadFile();
    await this.waitForLocator(ContactsLocators.insightsTablocator);
    await this.clickOnLocator(ContactsLocators.insightsTablocator);
    await this.waitForLocator(ContactsLocators.insightsHeadingLocator);
    await this.waitForLocator(ContactsLocators.monthlyGrowthHeadingLocator);
    await this.waitForLocator(ContactsLocators.monthlyGrowthGridLocator);
    await this.waitForLocator(ContactsLocators.allContactsHeadingLocator);
    await this.waitForLocator(
      ContactsLocators.averageMonthlyGrowthTileHeadingLocator
    );
    await this.waitForLocator(
      ContactsLocators.newContactsThisMonthTileHeadingLocator
    );
    await this.waitForLocator(
      ContactsLocators.totalGrowthLast12MonthsTileHeadingLocator
    );
    await this.waitForLocator(ContactsLocators.typeBreakdown);
    await this.waitForLocator(
      ContactsLocators.acquisitionByDayOfWeekHeadingLocator
    );
    await this.waitForLocator(ContactsLocators.countryBreakdownHeadingLocator);
    await this.waitForLocator(ContactsLocators.regionBreakDownHeadingLocator);
    await this.waitForLocator(ContactsLocators.topContactsHeadingLocator);
  }

  async downloadFile() {
  const nameText = await this.page
    .locator(ContactsLocators.userNameInGridLocator)
    .textContent();
  console.log("UI Name:", nameText);

  const [download] = await Promise.all([
    this.page.waitForEvent("download"),
    this.page.click(ContactsLocators.exportButtonLocator),
  ]);

  const downloadPath = await download.path();
  const fileName = download.suggestedFilename();
  const tempDir = path.join(__dirname, "downloads");
  const filePath = path.join(tempDir, fileName);

  await fs.ensureDir(tempDir);
  await download.saveAs(filePath);

  const workbook = XLSX.readFile(filePath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];

  // Read sheet as raw arrays (header: 1)
  const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as string[][];
  const nameColumnIndex = jsonData[0].indexOf('Name'); // Match column header exactly

  if (nameColumnIndex === -1) {
    throw new Error("Name column not found in Excel sheet.");
  }

  // Extract all names in that column
  const allNames = jsonData
    .slice(1) // Skip header row
    .map(row => row[nameColumnIndex]?.toString().trim())
    .filter(Boolean);

  console.log("Names from Excel:", allNames);
  expect(allNames).toContain(nameText?.trim());

  await fs.remove(filePath);
}
}

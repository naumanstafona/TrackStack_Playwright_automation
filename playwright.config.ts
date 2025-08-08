import { defineConfig, devices } from "@playwright/test";
import fs from "fs-extra";

// Clean previous HTML report before test run
fs.removeSync("./playwright-html-report");

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 0 : 0,
  workers: 1,
  timeout: 10 * 60 * 1000,

  use: {
    baseURL: "https://testing.trackstack.app/",
    viewport: { width: 1920, height: 1080 },
    headless: true,
    permissions: ["notifications"],
    screenshot: "only-on-failure", // change this to avoid missing screenshot error
    trace: {
      mode: "retain-on-failure",
      attachments: true,
      screenshots: true,
      snapshots: true,
      sources: true,
    },
  },

  reporter: [["list"], ["allure-playwright"]],

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});

import { ITestCaseHookParameter } from "@cucumber/cucumber";
import { page } from '../support/world'

export async function attachScreenshotOnFailure(scenario: ITestCaseHookParameter) {
  if (scenario.result?.status === "FAILED") {
    const screenshot = await page.get().screenshot({ fullPage: true });
    // Use Allure reporter to attach screenshot
    const { allure } = require('allure-cucumberjs');
    allure.attachment('Screenshot', screenshot, 'image/png');
  }
}

export function logStep(message: string) {
  console.log(`[STEP] ${message}`);
}

export function addLabels() {
  // You can use this to add custom labels if your Allure plugin supports it
  // Example: allure.label("feature", "Login");
}

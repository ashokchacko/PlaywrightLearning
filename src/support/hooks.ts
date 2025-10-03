import { Before, After, AfterStep, Status } from "@cucumber/cucumber";
import { firefox } from "playwright";
import { page } from "./world";
import fs from "fs";
import path from "path";

Before(async () => {
  const browser = await firefox.launch({ headless: false });
  const context = await browser.newContext();
  const p = await context.newPage();
  page.set(p);
});

AfterStep(async function ({ result }) {
  if (result?.status === Status.FAILED) {
    const screenshot = await page.get().screenshot({ fullPage: true });
    const screenshotPath = path.join("reports", "screenshots", `failed-step-${Date.now()}.png`);
    fs.mkdirSync(path.dirname(screenshotPath), { recursive: true });
    fs.writeFileSync(screenshotPath, screenshot);
    this.attach(screenshot, "image/png");
  }
});

After(async () => {
  await page.get().close();
});

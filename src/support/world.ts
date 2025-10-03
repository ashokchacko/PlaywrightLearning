import { chromium, Page } from "playwright";

let _page: Page;

export const page = {
  get: () => _page,
  set: (p: Page) => { _page = p; },
  goto: async (url: string) => await _page.goto(url),
  fill: async (selector: string, value: string) => await _page.fill(selector, value),
  click: async (selector: string) => await _page.click(selector),
  locator: (selector: string) => _page.locator(selector)
};

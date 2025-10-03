import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "chai";
import { page } from "../../support/world";
import { LoginPage } from "../../pages/LoginPage";

let loginPage: LoginPage;

Given("I navigate to the SauceDemo login page", async () => {
  loginPage = new LoginPage(page.get());
  await loginPage.goto();
});

When("I login with username {string} and password {string}", async (username: string, password: string) => {
  await loginPage.login(username, password);
});

Then("I should see the products page", async () => {
  const title = await loginPage.getPageTitle();
  expect(title).to.equal("Products");
});
import { test, expect } from "@playwright/test";

test("Check left menu options", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );
  await page.getByRole("textbox", { name: "Username" }).fill("Admin");
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByRole("link", { name: "Admin" })).toBeVisible();

  const leftMenuItems = await page
    .getByLabel("Sidepanel")
    .getByRole("listitem");

  const currentMenuItemsCount = await leftMenuItems.count();
  console.log("Current menu items count", currentMenuItemsCount);

  const currentMenuItems: string[] = [];

  for (let i = 0; i < currentMenuItemsCount; i++) {
    const menuText = await leftMenuItems.nth(i).innerText();
    currentMenuItems.push(menuText);
  }

  console.log(currentMenuItems);

  const expectedMenuItems = [
    "Admin",
    "PIM",
    "Leave",
    "Time",
    "Recruitment",
    "My Info",
    "Performance",
    "Dashboard",
    "Directory",
    "Maintenance",
    "Claim",
    "Buzz",
  ];

  expect(currentMenuItems).toEqual(expectedMenuItems);
});

test("Navigate through left panel", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );
  await page.getByRole("textbox", { name: "Username" }).fill("Admin");
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByRole("link", { name: "Admin" })).toBeVisible();

  const leftMenuItems = await page
    .getByLabel("Sidepanel")
    .getByRole("listitem");

  const currentMenuItemsCount = await leftMenuItems.count();

  for (let i = 0; i < currentMenuItemsCount; i++) {
    const menuItem = leftMenuItems.nth(i);
    const menuText = await menuItem.innerText();

    console.log("Current menu item", menuText);

    if (menuText == "Maintenance") {
      await menuItem.click();
      await page.goBack();
    } else {
      await menuItem.click();
    }
  }
});

test("Check all de qualifications links", async ({ page }) => {
  const expectedPages = [
    {
      menu: "skills",
      url: "https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSkills",
    },
    {
      menu: "Education",
      url: "https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewEducation",
    },
  ];

  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );
  await page.getByRole("textbox", { name: "Username" }).fill("Admin");
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Login" }).click();

  await page.getByRole("link", { name: "Admin" }).click();

  await page
    .getByRole("navigation", { name: "Topbar Menu" })
    .getByText("Qualifications")
    .click();

  const qualificationsOptions = page.getByRole("menu").locator("li");

  for (let expectedPage of expectedPages) {
    const menuOptions = qualificationsOptions.filter({
      hasText: expectedPage.menu,
    });

    await menuOptions.click();
    await expect(page).toHaveURL(expectedPage.url);

    await page
      .getByRole("navigation", { name: "Topbar Menu" })
      .getByText("Qualifications")
      .click();
  }
});

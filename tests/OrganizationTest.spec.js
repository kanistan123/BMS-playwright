import { test, expect } from "@playwright/test";

import { OrganizationPage } from "../pages/Oraganization";

test("Organization Creation", async ({ page }) => {
  const Organizationpage = new OrganizationPage(page);

  await Organizationpage.clickCreateOrganizationButton();
  await Organizationpage.enterOrganizationName("Test Organization");
  await Organizationpage.enterEmail("test@example.com");
  await Organizationpage.enterPhone("1234567890");
  await Organizationpage.clickSubmitButton();
  await page.waitForTimeout(2000);
});

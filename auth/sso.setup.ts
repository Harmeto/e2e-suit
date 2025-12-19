// auth/sso.setup.ts
import { chromium, FullConfig } from "@playwright/test";
import "dotenv/config";

async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto(process.env.ADMIN_URL!);

  await page.getByTestId("login-with-sso").click();

  // SSO
  await page.fill("#email", process.env.SSO_EMAIL!);
  await page.fill("#password", process.env.SSO_PASSWORD!);
  await page.click("#submit");

  // De vuelta en la app
  await page.waitForURL(/dashboard/);

  await page.context().storageState({
    path: "storage/admin.json",
  });

  await browser.close();
}

export default globalSetup;

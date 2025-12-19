import { defineConfig } from "@playwright/test";
import "dotenv/config";

export default defineConfig({
  testDir: "./",
  timeout: 60_000,
  retries: 1,

  reporter: [["html", { open: "never" }], ["list"]],

  use: {
    headless: false,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  globalSetup: "./auth/sso.setup.ts",

  projects: [
    {
      name: "admin",
      use: {
        baseURL: process.env.ADMIN_URL,
        storageState: "storage/admin.json",
      },
    },
    {
      name: "pos",
      use: {
        baseURL: process.env.POS_URL,
        storageState: "storage/cashier.json",
      },
    },
  ],
});

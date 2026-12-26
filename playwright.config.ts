import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  testMatch: "tarot.spec.ts",
  timeout: 90000,
  fullyParallel: false,
  retries: 0,
  use: {
    baseURL: "http://127.0.0.1:8080",
    trace: "off",
  },
  webServer: [
    {
      command: "npm run dev",
      url: "http://127.0.0.1:8080",
      reuseExistingServer: true,
      timeout: 120000,
    },
  ],
});

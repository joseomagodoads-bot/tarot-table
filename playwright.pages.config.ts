import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  testMatch: "pages-subpath.spec.ts",
  timeout: 90000,
  use: {
    baseURL: "http://127.0.0.1:4177",
    trace: "off",
  },
  webServer: {
    command: "node scripts/serve-pages.mjs",
    url: "http://127.0.0.1:4177/tarot-table/",
    reuseExistingServer: true,
    timeout: 30000,
  },
});

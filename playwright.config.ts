import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

// Runs against `next start`, so build first (`npm run test:e2e` does).
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // Results in the terminal, plus playwright-report/ for `npx playwright show-report`
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `next start -p ${PORT}`,
    url: `http://localhost:${PORT}/api/hello`,
    // A fresh seeded database each run, so data/farmart.db is never touched
    env: { FARMART_DB: ":memory:" },
    reuseExistingServer: false,
  },
});

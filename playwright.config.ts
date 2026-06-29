import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env
dotenv.config({
  path: path.resolve(__dirname, '.env'),
});

export default defineConfig({
  // Folder where all test files are located
  testDir: './tests',

  // Maximum time allowed for one test
  timeout: 30 * 1000,

  // Timeout for assertions
  expect: {
    timeout: 5000,
  },

  // Run tests in parallel
  fullyParallel: true,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests only in CI
  retries: process.env.CI ? 2 : 0,

  // Number of workers
  workers: process.env.CI ? 1 : undefined,

  // HTML Report
  reporter: 'html',

  // Shared settings
  use: {
    // Base URL
    baseURL: process.env.BASE_URL,

    // Run browser in headed mode
    headless: false,

    // Browser size
    viewport: {
      width: 1366,
      height: 768,
    },

    // Ignore SSL errors
    ignoreHTTPSErrors: true,

    // Capture screenshot on failure
    screenshot: 'only-on-failure',

    // Record video only if test fails
    video: 'retain-on-failure',

    // Collect trace on first retry
    trace: 'on-first-retry',

    // Default action timeout
    actionTimeout: 10000,

    // Default navigation timeout
    navigationTimeout: 30000,
  },

  // Browser Projects
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
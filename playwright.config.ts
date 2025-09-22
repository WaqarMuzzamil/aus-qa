import { defineConfig } from '@playwright/test';
import { ELEVATUS_LOGIN_URL } from './config';

export default defineConfig({
  timeout: 30000,
  testDir: './tests',
  reporter: 'html',
  use: {
    headless: false,
    baseURL: ELEVATUS_LOGIN_URL,
    trace: 'off',
    screenshot: 'only-on-failure',
    viewport: { width: 1280, height: 720 },
  },

  projects: [
    { name: 'Chrome', use: { browserName: 'chromium' } }
  ],
});

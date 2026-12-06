import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.js',
  use: {
    baseURL: 'http://localhost:3001',
    channel: 'chrome',
  },
  webServer: {
    command: 'npm start',
    cwd: '../server',
    url: 'http://localhost:3001/api/products',
    reuseExistingServer: false,
  },
});
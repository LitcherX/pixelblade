import { defineConfig } from '@playwright/test';

const PORT = 4329;
export default defineConfig({
  testDir: 'site/e2e',
  testMatch: '*.e2e.ts',
  fullyParallel: true,
  workers: 6,
  reporter: 'line',
  use: { baseURL: `http://localhost:${PORT}`, viewport: { width: 1280, height: 860 } },
  webServer: { command: `node site/e2e/serve.ts ${PORT}`, url: `http://localhost:${PORT}/`, timeout: 60_000 },
});

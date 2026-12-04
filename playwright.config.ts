import { defineConfig } from '@playwright/test';

const port = Number(process.env.PLAYWRIGHT_PORT) || 42731;
const origin = `http://127.0.0.1:${port}`;
const base = '/social-media-graphics-designer/';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 3,
  reporter: 'list',
  use: {
    baseURL: `${origin}${base}`,
    browserName: 'chromium',
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROME_PATH },
    reducedMotion: 'reduce',
  },
  webServer: {
    command: `npm run preview -- --host 127.0.0.1 --port ${port}`,
    url: `${origin}${base}`,
    env: { SITE_URL: 'https://alesoldato.github.io', BASE_PATH: base },
    reuseExistingServer: !process.env.CI,
  },
});

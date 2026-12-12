import { defineConfig } from '@playwright/test';
import config from './playwright.config';

const origin = 'http://127.0.0.1:4321';
const base = '/PortfolioV2';

export default defineConfig({
  ...config,
  testMatch: 'work-cross-links.spec.ts',
  use: { ...config.use, baseURL: `${origin}${base}/` },
  webServer: {
    command: `pnpm preview --host 127.0.0.1 --port 4321 --base ${base}`,
    url: `${origin}${base}/`,
  },
});

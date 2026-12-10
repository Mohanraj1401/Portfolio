import { defineConfig } from '@playwright/test';

const port = Number(process.env.PLAYWRIGHT_PORT ?? 3110);
const mockPort = port + 1;
const baseURL = `http://127.0.0.1:${port}`;
export default defineConfig({
  testDir: './tests',
  workers: 1,
  timeout: 90_000,
  expect: {timeout: 15_000},
  use: {baseURL, browserName: 'chromium', channel: process.env.PLAYWRIGHT_CHANNEL},
  webServer: {
    command: `node node_modules/next/dist/bin/next dev --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    timeout: 120_000,
    env: {
      MOVIGO_TEST_BUILD: '1',
      AI_API_KEY: 'test-key', AI_MODEL: 'test-model', AI_PROVIDER: 'openai',
      AI_BASE_URL: `http://127.0.0.1:${mockPort}/v1`,
      RESEND_API_KEY: '', CONTACT_FROM: '', CONTACT_TO: '',
      UPSTASH_REDIS_REST_URL: '', UPSTASH_REDIS_REST_TOKEN: '',
      VERCEL: '', ASSISTANT_RATE_LIMIT: '20', CONTACT_RATE_LIMIT: '3',
    },
  },
});

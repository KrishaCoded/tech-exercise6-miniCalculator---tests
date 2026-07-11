import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'http://localhost:5173',
  },
  // Tell Playwright to ONLY execute your browser click spec file
  testMatch: 'calculator.spec.ts',
});
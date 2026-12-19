import { defineConfig, devices } from "@playwright/test";

/**
 * Böngészős (végponttól végpontig tartó) tesztek: a lefordított weboldal a helyi Supabase-szel és egy Resend- és Stripe-utánzattal
 * fut, így valódi levél, fizetés vagy éles adat nem érintett. Futtatás: `npm run e2e` (előtte `npm run build`).
 */
const PORT = 3100;

export default defineConfig({
  testDir: "./e2e",
  globalSetup: "./e2e/global-setup.ts",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  timeout: 60_000,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "off",
    locale: "hu-HU",
    timezoneId: "Europe/Budapest",
  },
  projects: [
    { name: "asztali", use: { ...devices["Desktop Chrome"] } },
    { name: "telefon", use: { ...devices["Pixel 7"] }, grep: /@telefon/ },
  ],
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/robots.txt`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      RESEND_BASE_URL: "http://127.0.0.1:4010",
      RESEND_API_KEY: "re_e2e_utanzat",
      STRIPE_TEST_API_BASE: "http://127.0.0.1:4011",
      STRIPE_SECRET_KEY: "sk_test_e2e_utanzat",
      STRIPE_WEBHOOK_SECRET: "whsec_e2e_csak_teszthez",
      NEXT_PUBLIC_SITE_URL: `http://localhost:${PORT}`,
      NEXT_PUBLIC_TARSASAG_URL: `http://localhost:${PORT}/tarsasag`,
    },
  },
});

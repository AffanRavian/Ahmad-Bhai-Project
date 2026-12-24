import { mkdir } from "node:fs/promises";
import { chromium, type Page } from "@playwright/test";
import { findMail, MAILPIT_URL } from "./mailpit.ts";

/**
 * Usage: npm run screenshots:booking -- <output folder>
 * Needs the test copy of the site from compose.test.yaml.
 */
const [folder = "docs/screenshots"] = process.argv.slice(2);
const {
  BASE_URL: SITE = "http://localhost:8080",
  MAIL_DOWN_URL: SITE_MAIL_DOWN = "http://localhost:8081",
} = process.env;
const PATH = "/services/ac-repair";

type State = { name: string; site: string; prepare: (page: Page) => Promise<void> };

const submit = (page: Page) => page.getByRole("button", { name: "Send request" }).click();

async function fill(page: Page) {
  await page.getByLabel("Your name").fill("Test Customer");
  await page.getByLabel("Saudi mobile number").fill("0500000000");
  await page.getByLabel("Area in Jeddah").selectOption("Other");
  await page.getByLabel("Name of your area").fill("Al Hamra");
  // The reference makes each request new, and finds its email afterwards.
  await page
    .getByLabel("What is the problem?")
    .fill(`Blows warm air since yesterday.\nIt also drips near the window. Ref ${reference}`);
  await page.getByLabel("Preferred time (optional)").fill("Sunday after 5 pm");
}

const reference = `test${Date.now()}`;

const states: State[] = [
  { name: "form-empty", site: SITE, prepare: async () => {} },
  {
    name: "form-errors",
    site: SITE,
    prepare: async (page) => {
      await page.getByLabel("Your name").fill("Test Customer");
      await page.getByLabel("Saudi mobile number").fill("05 123");
      await submit(page);
    },
  },
  {
    name: "form-sending",
    site: SITE,
    prepare: async (page) => {
      await page.route("**/api/booking", () => {}); // Never answered, so the state stays visible.
      await fill(page);
      await submit(page);
      await page.getByRole("button", { name: "Sending" }).waitFor();
    },
  },
  {
    name: "form-success",
    site: SITE,
    prepare: async (page) => {
      await fill(page);
      await submit(page);
      await page.getByRole("heading", { name: "Your request has been sent" }).waitFor();
    },
  },
  {
    name: "form-email-failure",
    site: SITE_MAIL_DOWN,
    prepare: async (page) => {
      await fill(page);
      await submit(page);
      await page.getByRole("heading", { name: /couldn't confirm/ }).waitFor();
    },
  },
];

await mkdir(folder, { recursive: true });
const browser = await chromium.launch();

for (const width of [390, 1440]) {
  const options = {
    viewport: { width, height: width === 390 ? 844 : 900 },
    deviceScaleFactor: width === 390 ? 2 : 1,
    reducedMotion: "reduce" as const,
  };
  await Promise.all(
    states.map(async ({ name, site, prepare }) => {
      const page = await browser.newPage(options);
      await page.goto(site + PATH, { waitUntil: "networkidle" });
      await prepare(page);
      // A tall window, so the fixed header and mobile bar stay clear of the section.
      await page.setViewportSize({ width, height: 6000 });
      await page.mouse.move(0, 0);
      const section = page.getByRole("region", { name: "Request a repair" });
      await section.screenshot({ path: `${folder}/${name}-${width}.png` });
      await page.close();
    }),
  );

  const [mail] = await findMail(reference);
  if (!mail) throw new Error("The email did not arrive");
  const inbox = await browser.newPage(options);
  await inbox.goto(`${MAILPIT_URL}/view/${mail.ID}`, { waitUntil: "networkidle" });
  await inbox.waitForTimeout(1000);
  await inbox.screenshot({ path: `${folder}/email-received-${width}.png` });
}
await browser.close();

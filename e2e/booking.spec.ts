import { randomInt, randomUUID } from "node:crypto";
import { expect, test as base, type Page } from "@playwright/test";
import { findMail } from "./mailpit";

/** A copy of the site whose mail server refuses connections. See compose.test.yaml. */
const { MAIL_DOWN_URL } = process.env;

/**
 * `address` stands for the visitor's internet address, as the proxy on the server reports it.
 * 198.18.0.0/15 is reserved for tests, and the site takes it for a public address.
 */
const test = base.extend<{ address: string; word: string }>({
  address: async ({}, provide) =>
    provide(`198.${18 + randomInt(2)}.${randomInt(256)}.${randomInt(256)}`),
  /** Unique in each test, to find its email. */
  word: async ({}, provide) => provide(`word${randomUUID().replaceAll("-", "")}`),
  extraHTTPHeaders: async ({ address }, provide) => provide({ "X-Forwarded-For": address }),
  page: async ({ page }, provide) => {
    // The placeholder number may belong to someone. No test may ever open a chat with it.
    const opened: string[] = [];
    await page.context().route(/wa\.me|whatsapp\.com/, (route) => {
      opened.push(route.request().url());
      return route.abort();
    });
    await provide(page);
    expect(opened).toEqual([]);
  },
});

const form = (page: Page) => page.getByRole("region", { name: "Request a repair" });
const submit = (page: Page) => form(page).getByRole("button", { name: "Send request" });

async function fill(page: Page, problem: string) {
  await form(page).getByLabel("Your name").fill("Test Person");
  await form(page).getByLabel("Saudi mobile number").fill("0512345678");
  await form(page).getByLabel("Area in Jeddah").selectOption("Ash Shati");
  await form(page).getByLabel("What is the problem?").fill(problem);
}

const request = (word: string, changes = {}) => ({
  name: "Test Person",
  phone: "0512345678",
  service: "ac-repair",
  area: "ash-shati",
  otherArea: "",
  problem: word,
  preferredTime: "",
  website: "",
  ...changes,
});

test("carries the picker's answers into the form and the form into an email", async ({
  page,
  word,
}) => {
  const errors: string[] = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));

  await page.goto("/");
  await page.getByRole("button", { name: /^AC/ }).click();
  await page.getByRole("button", { name: "Leaking water" }).click();
  await page.getByRole("main").getByRole("link", { name: "Request a repair" }).click();

  await expect(form(page).getByLabel("Service")).toHaveValue("ac-repair");
  const problem = form(page).getByLabel("What is the problem?");
  await expect(problem).toHaveValue("Leaking water");

  const text = `Leaking water & "noise" #2?\n50% + مكيف 😀 <b>${word}</b>`;
  await fill(page, text);
  await form(page).getByLabel("Area in Jeddah").selectOption("Other");
  await form(page).getByLabel("Name of your area").fill("Al Hamra");
  await form(page).getByLabel("Preferred time (optional)").fill("Sunday after 5 pm");
  await submit(page).click();

  await expect(form(page).getByRole("heading", { level: 3 })).toHaveText(
    "Your request has been sent",
  );
  await expect(form(page).getByRole("heading", { level: 3 })).toBeFocused();
  await expect(form(page)).toContainText("+966 51 234 5678");
  await expect(form(page)).toContainText("not confirmed until we agree it");

  const [mail, ...others] = await findMail(word);
  expect(others).toEqual([]);
  expect(mail?.Subject).toMatch(/^Repair request: AC repair \(/);
  expect(mail?.To.map(({ Address }) => Address)).toEqual(["hello@example.com"]);
  expect(mail?.Text.replaceAll("\r\n", "\n")).toContain(
    `Name: Test Person\nPhone: +966 51 234 5678\nService: AC repair\nArea: Al Hamra\nProblem: ${text}\nPreferred time (not confirmed): Sunday after 5 pm`,
  );
  expect(mail?.HTML).toContain(`&lt;b&gt;${word}&lt;/b&gt;`);

  const link = form(page).getByRole("link", { name: "Send it on WhatsApp too" });
  const url = new URL((await link.getAttribute("href"))!);
  expect(url.origin).toBe("https://wa.me");
  expect(url.searchParams.get("text")).toBe(
    `Repair request\nName: Test Person\nPhone: +966 51 234 5678\nService: AC repair\nArea: Al Hamra\nProblem: ${text}\nPreferred time (not confirmed): Sunday after 5 pm`,
  );

  expect(new URL(page.url()).search).toBe("");
  expect(await page.context().cookies()).toEqual([]);
  expect(errors).toEqual([]);
});

test("follows the picker until the visitor writes their own words", async ({ page }) => {
  await page.goto("/");
  const problem = form(page).getByLabel("What is the problem?");
  await page.getByRole("button", { name: "Fridge" }).click();
  await page.getByRole("button", { name: "Not cooling" }).click();
  await expect(problem).toHaveValue("Not cooling");

  await problem.fill("Milk goes off in a day");
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByRole("button", { name: "Washing machine" }).click();
  await page.getByRole("button", { name: "Not spinning" }).click();
  await expect(form(page).getByLabel("Service")).toHaveValue("washing-machine-repair");
  await expect(problem).toHaveValue("Milk goes off in a day");
});

test("shows errors beside their fields, moves focus and keeps the answers", async ({ page }) => {
  let calls = 0;
  page.on("request", (sent) => sent.url().endsWith("/api/booking") && calls++);
  await page.goto("/services/fridge-repair");
  const phone = form(page).getByLabel("Saudi mobile number");
  await form(page).getByLabel("Your name").fill("Test Person");
  await phone.fill("0112345678");
  await submit(page).click();

  await expect(phone).toBeFocused();
  await expect(phone).toHaveAccessibleDescription(/Enter a Saudi mobile number/);
  await expect(form(page).getByLabel("Area in Jeddah")).toHaveAccessibleDescription(/Choose your/);
  await expect(form(page).getByLabel("Service")).toHaveValue("fridge-repair");
  await expect(form(page).getByLabel("Your name")).toHaveValue("Test Person");
  await expect(phone).toHaveValue("0112345678");

  await phone.fill("+966 51 234 5678");
  await expect(phone).toHaveAttribute("aria-invalid", "false");
  expect(calls).toBe(0);
});

test("shows the server's own errors beside the fields too", async ({ page }) => {
  await page.goto("/contact");
  await page.route("**/api/booking", (route) =>
    route.fulfill({ status: 400, json: { status: "invalid", errors: { name: "Server says no" } } }),
  );
  await fill(page, "Warm air");
  await form(page).getByLabel("Service").selectOption("I'm not sure");
  await submit(page).click();
  await expect(form(page).getByLabel("Your name")).toBeFocused();
  await expect(form(page).getByLabel("Your name")).toHaveAccessibleDescription("Server says no");
});

test("a double click sends one email", async ({ page, word }) => {
  await page.goto("/services/ac-repair");
  await fill(page, word);
  await submit(page).dblclick();
  await expect(form(page)).toContainText("Your request has been sent");
  expect(await findMail(word)).toHaveLength(1);
});

test("two identical requests at the same moment send one email", async ({ request: api, word }) => {
  const send = () => api.post("/api/booking", { data: request(word) });
  const responses = await Promise.all([send(), send(), send()]);
  expect(responses.map((response) => response.status())).toEqual([200, 200, 200]);
  expect(await findMail(word)).toHaveLength(1);
});

test("a failed email keeps the answers and offers WhatsApp and Call", async ({ page, word }) => {
  test.skip(!MAIL_DOWN_URL, "Needs the second site from compose.test.yaml");
  await page.goto(`${MAIL_DOWN_URL}/services/ac-repair`);
  await fill(page, word);
  await submit(page).click();

  const heading = form(page).getByRole("heading", { name: /couldn't confirm/ });
  await expect(heading).toBeFocused();
  await expect(form(page).getByLabel("What is the problem?")).toHaveValue(word);
  await expect(form(page).getByRole("link", { name: "Call" }).last()).toHaveAttribute(
    "href",
    /^tel:/,
  );
  const whatsApp = form(page).getByRole("link", { name: "Send it on WhatsApp" });
  await expect(whatsApp).toHaveAttribute("href", new RegExp(word));

  await form(page).getByLabel("Your name").fill("Changed Name");
  await expect(whatsApp).toHaveAttribute("href", /Changed%20Name/);
  await submit(page).click();
  await expect(heading).toBeVisible();
  expect(await findMail(word)).toEqual([]);
});

test("a lost connection is reported as a failure, and trying again works", async ({
  page,
  word,
}) => {
  await page.goto("/services/ac-repair");
  await page.route("**/api/booking", (route) => route.abort(), { times: 1 });
  await fill(page, word);
  await submit(page).click();
  await expect(form(page).getByRole("heading", { name: /couldn't confirm/ })).toBeFocused();
  await submit(page).click();
  await expect(form(page)).toContainText("Your request has been sent");
  expect(await findMail(word)).toHaveLength(1);
});

test("limits repeated requests, even when the sender fakes earlier addresses", async ({
  page,
  request: api,
  address,
  word,
}) => {
  const statuses: number[] = [];
  for (let count = 1; count <= 6; count++) {
    const response = await api.post("/api/booking", {
      data: request(`${word} ${count}`),
      headers: { "X-Forwarded-For": `203.0.113.${count}, ${address}` },
    });
    statuses.push(response.status());
  }
  expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);

  await page.goto("/services/ac-repair");
  await fill(page, word);
  await submit(page).click();
  await expect(
    form(page).getByRole("heading", { name: "Your request was not sent" }),
  ).toBeFocused();
  await expect(form(page).getByLabel("What is the problem?")).toHaveValue(word);
  expect(await findMail(word)).toHaveLength(5);
});

test("visitors who cannot be told apart do not use up one small shared limit", async ({
  request: api,
  word,
}) => {
  const statuses: number[] = [];
  for (let count = 1; count <= 6; count++) {
    const response = await api.post("/api/booking", {
      data: request(`${word} ${count}`),
      headers: { "X-Forwarded-For": "172.18.0.1" },
    });
    statuses.push(response.status());
  }
  expect(statuses).toEqual([200, 200, 200, 200, 200, 200]);
});

test("a filled honeypot sends nothing and never claims success", async ({ page, word }) => {
  await page.goto("/services/ac-repair");
  const trap = page.locator("input[name=website]");
  await expect(page.getByRole("textbox", { name: "Leave this empty" })).toHaveCount(0);
  await fill(page, word);
  await trap.evaluate((input: HTMLInputElement) => (input.value = "https://spam.example"));
  await submit(page).click();
  await expect(form(page).getByRole("heading", { name: /couldn't confirm/ })).toBeVisible();
  expect(await findMail(word)).toEqual([]);
});

test("line breaks in a name cannot add email headers", async ({ request: api, word }) => {
  const name = `Test\r\nBcc: victim@example.com\r\nSubject: Fake`;
  const response = await api.post("/api/booking", { data: request(word, { name }) });
  expect(response.status()).toBe(200);
  const [mail] = await findMail(word);
  expect(mail?.Subject).toMatch(/^Repair request: AC repair/);
  expect(mail?.To).toHaveLength(1);
  expect([...(mail?.Cc ?? []), ...(mail?.Bcc ?? [])]).toEqual([]);
  expect(mail?.Text).toContain("Name: Test Bcc: victim@example.com Subject: Fake");
});

test("the server checks everything itself", async ({ request: api, word }) => {
  const invalid = await api.post("/api/booking", { data: request(word, { phone: "123" }) });
  expect(invalid.status()).toBe(400);
  expect(await invalid.json()).toMatchObject({
    status: "invalid",
    errors: { phone: expect.any(String) },
  });

  const tooLarge = await api.post("/api/booking", { data: request(word.repeat(1000)) });
  expect(tooLarge.status()).toBe(400);
  const fromAnotherSite = await api.post("/api/booking", { form: request(word) });
  expect(fromAnotherSite.status()).toBe(400);
  expect((await api.get("/api/booking")).status()).toBe(405);
  expect(await findMail(word)).toEqual([]);
});

import assert from "node:assert/strict";
import { after, afterEach, before, beforeEach, test } from "node:test";
import { chromium } from "playwright";

let browser;
let page;

before(async () => {
  browser = await chromium.launch();
});
after(() => browser.close());

beforeEach(async () => {
  page = await browser.newPage();
  page.setDefaultTimeout(5000);
  await page.route("https://stat.sys256.com/**", (route) => route.abort());
  await page.goto(
    `http://127.0.0.1:${process.env.PORT ?? 3000}/?zone=expo-hall-4&custom=abc#agenda`,
  );
  await page.waitForURL((url) => url.searchParams.has("past"));
});
afterEach(() => page.close());

test("mount, filter changes and switching views keep the fragment and unrelated parameters", async () => {
  assert.equal(new URL(page.url()).hash, "#agenda");
  await page.getByRole("button", { name: "Hide past events" }).click();
  await page.waitForURL((url) => url.searchParams.get("past") === "0");
  assert.equal(new URL(page.url()).hash, "#agenda");
  await page.getByRole("button", { name: "Exhibitors", exact: true }).click();
  await page.waitForURL((url) => url.searchParams.get("view") === "exhibitors");
  const url = new URL(page.url());
  assert.equal(url.hash, "#agenda");
  assert.equal(url.searchParams.get("custom"), "abc");
  assert.equal(url.searchParams.get("past"), "0");
});

test("back and forward restore the view as well as the filters", async () => {
  await page.evaluate(() => {
    location.hash = "directory";
  });
  await page.getByRole("button", { name: "Exhibitors", exact: true }).click();
  await page.waitForURL((url) => url.searchParams.get("view") === "exhibitors");
  await page.goBack();
  await page.getByPlaceholder("Search sessions...").waitFor();
  assert.equal(new URL(page.url()).searchParams.get("zone"), "expo-hall-4");
  await page.goForward();
  await page.getByPlaceholder("Search exhibitors...").waitFor();
});

test("back discards a pending query even when both URLs have no q", async () => {
  await page.evaluate(() => {
    location.hash = "later";
  });
  await page.getByRole("tab", { name: /Feb 17/ }).click();
  await page.waitForURL((url) => url.searchParams.has("date"));
  await page.clock.install({ time: new Date("2026-03-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-03-01T00:00:01Z"));
  const input = page.getByPlaceholder("Search sessions...");
  await input.fill("nepal");
  await page.goBack();
  await page.waitForURL((url) => !url.searchParams.has("date"));
  await page.clock.runFor(350);
  assert.equal(await input.inputValue(), "");
  assert.equal(new URL(page.url()).searchParams.has("q"), false);
});

test("a replacement query selects its first result even if the count is unchanged", async () => {
  await page.keyboard.press("Control+k");
  const input = page.getByPlaceholder("Search sessions, speakers, topics...");
  const items = page.locator("button[data-active]");
  await input.fill("korea");
  assert.equal(await items.count(), 2);
  await input.press("ArrowDown");
  assert.equal(await items.nth(1).getAttribute("data-active"), "true");
  await input.fill("nepal");
  assert.equal(await items.count(), 2);
  assert.equal(await items.first().getAttribute("data-active"), "true");
  await input.press("Enter");
  await page
    .getByRole("dialog")
    .getByText(/Nepal Engagement Session/)
    .first()
    .waitFor();
});

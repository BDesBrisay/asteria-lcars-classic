import assert from "node:assert/strict";
import { resolve } from "node:path";

export async function exerciseForm(page, output) {
  await page.goto("https://asteria.test/?station=kit");
  await page.getByRole("button", { name: /Station form/ }).click();
  const live = page.locator(".kit-live");
  const name = live.getByRole("textbox", { name: "Profile name" });
  await name.fill(" ");
  await live.getByRole("button", { name: "Apply profile" }).click();
  assert.ok(await name.evaluate(el => el === document.activeElement && el.getAttribute("aria-invalid") === "true"));
  assert.match(await name.getAttribute("aria-describedby"), /-detail$/);
  await name.fill("Relay watch");
  await live.getByLabel("Station", { exact: true }).selectOption("Astrometrics");
  const disclosure = live.getByText("Watch notes", { exact: true });
  await disclosure.focus();
  await page.keyboard.press("Enter");
  await live.getByLabel("Handover note").fill("Array calibrated.");
  await live.getByRole("button", { name: "Apply profile" }).click();
  await live.getByRole("status").getByText("Relay watch · Astrometrics").waitFor();
  await page.getByRole("switch", { name: "Narrow preview" }).check();
  assert.equal(await name.inputValue(), "Relay watch");
  assert.equal(await live.getByLabel("Handover note").inputValue(), "Array calibrated.");
  await page.locator(".kit-grid > section").first().screenshot({ path: resolve(output, "form-narrow.png"), scale: "css" });
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
  }
}

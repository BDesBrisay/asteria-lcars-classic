import assert from "node:assert/strict";
import { resolve } from "node:path";

export async function exerciseOutput(page, surface) {
  const slider = surface.getByRole("slider", { name: "Target level" });
  const meter = surface.getByRole("progressbar", { name: "Applied level" });
  const apply = surface.getByRole("button", { name: "Apply level" });
  const revert = surface.getByRole("button", { name: "Revert" });
  assert.equal(await slider.inputValue(), "72");
  assert.equal(await meter.getAttribute("aria-valuenow"), "64");
  await slider.focus();
  await page.keyboard.press("End");
  assert.equal(await slider.getAttribute("aria-valuetext"), "100%");
  await apply.click();
  await surface.getByRole("status").getByText("Synchronized").waitFor();
  assert.equal(await meter.getAttribute("aria-valuenow"), "100");
  assert.ok(await apply.isDisabled() && await revert.isDisabled());
  await slider.focus();
  await page.keyboard.press("Home");
  await page.keyboard.press("ArrowRight");
  assert.equal(await slider.inputValue(), "1");
  await surface.getByRole("status").getByText("Unapplied change").waitFor();
  await revert.click();
  assert.equal(await slider.inputValue(), "100");
}

export async function exerciseKit(page, mobile, output) {
  await page.goto("https://asteria.test/?station=kit");
  await page.evaluate(() => document.fonts.ready);
  const live = page.locator(".kit-live");
  const bank = page.getByRole("group", { name: "Component family" });
  assert.equal(await bank.getByRole("button", { pressed: true }).count(), 1);
  await live.getByLabel("Workspace name").waitFor();
  await bank.getByRole("button", { name: /Control panel/ }).click();
  await exerciseOutput(page, live);
  const toggle = page.getByRole("switch", { name: "Narrow preview" });
  await toggle.focus();
  await page.keyboard.press("Space");
  assert.ok(await toggle.isChecked());
  assert.equal(Math.round((await page.locator(".kit-sample").boundingBox()).width), 280);
  assert.equal(await live.getByRole("slider").inputValue(), "100");
  await page.locator(".kit-grid > section").first().screenshot({ path: resolve(output, "component-narrow.png"), scale: "css" });
  await page.keyboard.press("Space");
  assert.ok(!(await toggle.isChecked()));
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.locator(".kit-page").screenshot({ path: resolve(output, "component-panel.png"), scale: "css" });
  for (const width of [320,390]) {
    await mobile.setViewportSize({ width, height: 844 });
    await mobile.goto("https://asteria.test/?station=kit");
    await mobile.evaluate(() => document.fonts.ready);
    await mobile.getByRole("button", { name: /Control panel/ }).click();
    const range = mobile.locator(".kit-live").getByRole("slider");
    assert.ok((await range.boundingBox()).height >= 44);
    assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), width);
    if (width === 390)
      await mobile.locator(".kit-grid > section").first().screenshot({ path: resolve(output,"component-phone.png"), scale:"css" });
  }
}

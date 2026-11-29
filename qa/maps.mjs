import { resolve } from "node:path";
import assert from "node:assert/strict";

export async function exerciseMaps(page, mobile, output) {
  const button = (name, surface = page) => surface.getByRole("button", { name, exact: true });
  const markerFor = (name, surface = page) => surface.getByRole("button", { name: new RegExp("^\\d+ " + name + "$") });
  const tab = (name, surface = page) => surface.getByRole("tab", { name, exact: true });
  async function snapshot(name) {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: resolve(output, name + ".png"), fullPage: true, scale: "css" });
  }

  await page.goto("https://asteria.test/");
  const directory = page.getByRole("group", { name: "Deck directory" });
  for (const [deck, title, rooms] of [
    ["01", "Main bridge", ["Command well", "Tactical rail", "Starboard lift"]],
    ["04", "Astrometrics", ["Projection well", "Sensor lab", "Analysis bank"]],
    ["12", "Engineering", ["Intermix chamber", "EPS manifold", "Coolant bank"]],
  ]) {
    await directory.getByRole("button", { name: new RegExp("Deck " + deck) }).click();
    await page.getByRole("img", { name: "Starboard elevation, Deck " + deck + " highlighted" }).waitFor();
    for (const room of rooms) {
      const marker = markerFor(room);
      await marker.focus();
      await page.keyboard.press("Enter");
      assert.equal(await marker.getAttribute("aria-pressed"), "true");
      assert.equal(await page.locator(".atlas-detail strong").textContent(), room);
    }
    await snapshot("deck-" + deck);
    await button("Inspect " + title + " plan").click();
    await page.getByRole("dialog", { name: title + " plan" }).waitFor();
    await page.keyboard.press("Escape");
  }
  await button("Open Engineering station").click();
  await tab("Power grid").click();
  const power = page.getByRole("img", { name: /EPS power grid/ });
  await power.waitFor();
  const primary = await power.evaluate(canvas => canvas.toDataURL());
  await snapshot("primary-feed");
  await button("Divert auxiliary").click();
  await page.getByRole("img", { name: "EPS power grid, auxiliary feed online" }).waitFor();
  await page.waitForFunction(before => document.querySelector('canvas[aria-label="EPS power grid, auxiliary feed online"]').toDataURL() !== before, primary);
  await snapshot("auxiliary-feed");
  await page.getByRole("button", { name: /^Watch log/ }).click();
  const log = page.getByRole("dialog", { name: "Watch log" });
  await log.getByRole("cell", { name: "Auxiliary power diverted to warp core" }).first().waitFor();
  await page.keyboard.press("Escape");
  await page.goBack();
  assert.equal(await directory.getByRole("button", { name: /Deck 12/ }).getAttribute("aria-pressed"), "true");
  await directory.getByRole("button", { name: /Deck 04/ }).click();
  await button("Open Astrometrics station").click();
  await tab("Contacts").click();
  for (const [target, type] of [["Relay 04", "Navigation beacon"], ["H-12", "Ice fragment"], ["S-19", "Survey probe"]]) {
    await markerFor(target).click();
    await page.locator(".contact-return").getByText(type, { exact: true }).waitFor();
  }
  await snapshot("contact-trace");

  await button("Component kit").click();
  await page.getByRole("group", { name: "Component family" }).getByRole("button", { name: /Deck map/ }).click();
  await markerFor("Starboard lift").click();
  await page.locator(".kit-live").getByRole("status").getByText("Starboard lift", { exact: true }).waitFor();
  await mobile.goto("https://asteria.test/");
  await mobile.getByRole("button", { name: "Open watch log" }).click();
  await mobile.getByRole("dialog", { name: "Watch log" }).waitFor();
  await mobile.keyboard.press("Escape");
  for (const width of [320, 390, 768]) {
    await mobile.setViewportSize({ width, height: 844 });
    await markerFor("Starboard lift", mobile).click();
    const hit = await markerFor("Tactical rail", mobile).boundingBox();
    assert.ok(hit.width >= 44 && hit.height >= 44);
    await markerFor("Tactical rail", mobile).click();
    assert.equal(await mobile.locator(".atlas-detail strong").textContent(), "Tactical rail");
    assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), width);
  }
}

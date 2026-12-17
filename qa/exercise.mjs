import { mkdir, readFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { checkAccessibility } from "./accessibility.mjs";
import { exerciseForm } from "./forms.mjs";
import { exerciseKit } from "./controls.mjs";
import { exerciseMaps } from "./maps.mjs";
import assert from "node:assert/strict";

export async function exercise(browser, build, output) {
  await mkdir(output, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 934 }, deviceScaleFactor: 1.5 });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const mimeTypes = { ".css": "text/css", ".webp": "image/webp", ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".woff2": "font/woff2", ".woff": "font/woff" };

  async function serve(target) {
    await target.route("https://asteria.test/**", async route => {
      const pathname = new URL(route.request().url()).pathname;
      const file = resolve(build, "." + (pathname === "/" ? "/index.html" : pathname));
      try {
        await route.fulfill({ body: await readFile(file), contentType: mimeTypes[extname(file)] });
      } catch {
        await route.fulfill({ status: 404, body: "Not found" });
      }
    });
  }

  await serve(page);
  async function render(station) {
    await page.goto("https://asteria.test/" + (station === "systems" ? "" : "?station=" + station));
    await page.locator("canvas").first().waitFor();
    await page.evaluate(async () => { await Promise.all([...document.images].map(image => image.decode())); });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => new Promise(resolveFrame => requestAnimationFrame(() => requestAnimationFrame(resolveFrame))));
    await page.screenshot({ path: resolve(output, station + ".png"), fullPage: true, scale: "css" });
  }


  for (const name of ["systems", "engineering", "astrometrics"]) await render(name);

  await page.getByRole("tab", { name: "Gravity" }).click();
  await page.getByRole("img", { name: /gravity layer/ }).waitFor();
  await page.getByRole("button", { name: "Lock course" }).click();
  await page.getByText("Course locked", { exact: true }).waitFor();
  await page.getByRole("button", { name: "Release course" }).click();

  await page.getByRole("button", { name: "Engineering", exact: true }).click();
  await page.getByRole("button", { name: "Divert auxiliary" }).click();
  await page.getByText("1,418", { exact: false }).waitFor();
  await page.getByRole("button", { name: "Restore primary" }).click();
  await page.getByText("1,284", { exact: false }).waitFor();

  await page.getByRole("button", { name: "Ship systems" }).click();
  await page.getByRole("tab", { name: "Deck plan", exact: true }).click();
  await page.getByRole("img", { name: /Starboard and forward/ }).waitFor();
  await page.screenshot({ path: resolve(output, "cutaway.png"), fullPage: true, scale: "css" });
  await page.getByRole("tab", { name: "Exterior" }).click();
  await page.locator(".lcars-classic-imaging img").waitFor();
  await page.getByRole("button", { name: /Life support/ }).click();
  await page.getByText("Atmosphere regulation").waitFor();
  await page.getByRole("tab", { name: "Deck register" }).click();
  await page.getByText("Habitation and support").waitFor();
  await page.getByRole("tab", { name: "Events" }).click();
  await page.getByRole("button", { name: /All systems/ }).click();
  await page.getByRole("button", { name: "Alert drill" }).click();
  await page.getByRole("cell", {name:"Condition red drill initiated", exact:true}).waitFor();
  await page.getByRole("img", { name: /highlighting defense/ }).waitFor();
  await page.screenshot({ path: resolve(output, "alert-drill.png"), fullPage: true, scale: "css" });
  await page.getByRole("button", { name: "End drill" }).click();
  await page.getByText("Condition green", { exact: true }).waitFor();

  await page.getByRole("button", { name: "Component kit" }).click();
  await page.screenshot({ path: resolve(output, "kit.png"), fullPage: true, scale: "css" });
  await page.getByRole("button", { name: /controls/i }).click();
  await page.getByRole("button", { name: "Open dialog" }).click();
  await page.getByRole("dialog", { name: "Bridge confirmation" }).waitFor();
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  const item = await page.evaluate(async () => (await fetch("./r/lcars-classic.json")).json());
  assert.equal(item.name, "lcars-classic");
  assert.ok(item.files.some(file => file.content.includes("function PulseMatrix")));

  await page.getByRole("button", { name: "Engineering", exact: true }).click();
  await page.getByRole("button", { name: "Divert auxiliary" }).click();
  await page.getByRole("button", { name: "Astrometrics", exact: true }).click();
  await page.getByRole("button", { name: "Lock course" }).click();
  await page.getByRole("button", { name: "Ship systems" }).click();
  await page.getByRole("cell", { name: "Delos IV transfer course locked" }).first().waitFor();
  await page.getByRole("cell", { name: "Auxiliary power diverted to warp core" }).first().waitFor();
  assert.match(await page.locator(".lcars-classic-readout-grid").innerText(), /342/);
  await page.goBack();
  await page.getByRole("button", { name: "Release course" }).waitFor();
  await page.goBack();
  await page.getByRole("button", { name: "Restore primary" }).waitFor();
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  mobile.on("pageerror", error => errors.push(error.message));
  await serve(mobile);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await mobile.setViewportSize({ width, height: 844 });
    for (const station of ["systems", "engineering", "astrometrics", "kit"]) {
      await mobile.goto("https://asteria.test/?station=" + station);
      await mobile.locator("h1").waitFor();
      assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), width, width + "px " + station + " should fit viewport");
    }
  }
  await mobile.setViewportSize({ width: 390, height: 844 });
  await mobile.goto("https://asteria.test/");
  await mobile.locator("canvas").first().waitFor();
  await mobile.evaluate(async () => { await document.fonts.ready; });
  await mobile.screenshot({ path: resolve(output, "mobile.png") });
  await page.goto("https://asteria.test/?station=kit");
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"], { origin: "https://asteria.test" });
  await page.getByRole("tab", { name: "npm", selected: true }).waitFor();
  await page.getByRole("button", { name: "Copy command" }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), "npm install asteria-lcars-classic");
  const packageLink = page.getByRole("link", { name: "View package on npm" });
  assert.equal(await packageLink.getAttribute("href"), "https://www.npmjs.com/package/asteria-lcars-classic");
  await page.getByRole("tab", { name: "shadcn" }).click();
  await page.getByRole("button", { name: "Copy command" }).click();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /shadcn@latest add .*lcars-classic\.json$/);
  await page.getByRole("tab", { name: "Design system" }).click();
  await page.getByRole("button", { name: "Copy command" }).click();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /shadcn@latest init .*asteria\.json$/);
  for (const family of ["Site components", "Control panel", "Deck map", "Frame & strip", "Telemetry", "Controls", "Station form", "Instrument"]) {
    await page.getByRole("button", { name: new RegExp(family) }).click();
    await page.getByRole("button", { name: "Copy JSX" }).click();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    assert.ok(/from "asteria-lcars-classic(?:\/ui)?"/.test(copied) && copied.includes("export default function"));
    assert.ok(!copied.includes("../"));
  }
  await page.getByRole("img", { name: "Dorsal plan highlighting propulsion" }).waitFor();
  await page.getByRole("button", { name: /Telemetry/ }).click();
  const slider = page.getByRole("slider", { name: "Power allocation" });
  await slider.focus();
  await page.keyboard.press("End");
  assert.equal(await page.getByRole("progressbar", { name: "Bus load" }).getAttribute("aria-valuenow"), "100");
  await page.getByRole("button", { name: /Controls/ }).click();
  const trigger = page.getByRole("button", { name: "Open dialog" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Confirm", exact: true }).click();
  await page.getByText("Handoff acknowledged.", { exact: true }).waitFor();
  await page.waitForFunction(() => document.activeElement?.textContent === "Open dialog");
  await page.getByRole("button", { name: "Ship systems" }).click();
  const tab = page.getByRole("tab", { name: "Dorsal" });
  await tab.focus();
  await page.keyboard.press("ArrowRight");
  await page.getByRole("tab", { name: "Deck plan", selected: true }).waitFor();
  const inspector = page.getByRole("button", { name: "Inspect Deck plan" });
  await inspector.click();
  const viewport = page.getByRole("region", { name: "Instrument viewport" });
  await viewport.waitFor();
  await page.getByRole("button", { name: "Magnify 2×" }).click();
  assert.equal(await viewport.evaluate(el => el.scrollWidth > el.clientWidth * 1.9), true);
  await page.getByRole("button", { name: "Fit to view" }).click();
  assert.equal(await viewport.evaluate(el => el.scrollWidth === el.clientWidth), true);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.activeElement?.getAttribute("aria-label") === "Inspect Deck plan");
  await mobile.getByRole("tab", { name: "Dorsal" }).click();
  await mobile.getByRole("button", { name: "Inspect Dorsal projection" }).click();
  await mobile.getByRole("button", { name: "Magnify 2×" }).click();
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 390);
  await mobile.getByRole("button", { name: "Close dialog" }).click();
  await exerciseMaps(page, mobile, output);
  await exerciseKit(page, mobile, output);
  await exerciseForm(page, output);
  await checkAccessibility(page);
  assert.deepEqual(errors, []);
  console.log("Passed station commands, cross-station state and history, eight live specimens and interactive deck, power and contact maps, clipboard contents, keyboard dialogs, instrument magnification and all four layouts at five viewport widths.");
}

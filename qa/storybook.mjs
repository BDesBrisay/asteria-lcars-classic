import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { preview } from "vite";
import * as library from "../lib/package.js";

export async function checkStorybook(browser) {
  const server = await preview({ root: fileURLToPath(new URL("..", import.meta.url)), preview: { host: "127.0.0.1", port: 0, open: false } });
  const origin = "http://127.0.0.1:" + server.httpServer.address().port;
  const page = await browser.newPage({ viewport: { width: 1280, height: 860 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    const index = await (await page.request.get(origin + "/storybook/index.json")).json();
    const entries = Object.values(index.entries);
    for (const name of Object.keys(library)) {
      const group = entries.filter(entry => entry.title.endsWith("/" + name));
      assert.ok(group.some(entry => entry.type === "docs"), name + " needs API documentation");
      assert.ok(group.some(entry => entry.type === "story"), name + " needs a specimen");
    }
    for (const entry of entries) {
      const mode = entry.type === "docs" ? "docs" : "story";
      await page.goto(origin + "/storybook/iframe.html?id=" + entry.id + "&viewMode=" + mode);
      if (mode === "docs") {
        await page.locator("#storybook-docs h1").first().waitFor();
      } else {
        await page.locator("#storybook-root .asteria-specimen > *").first().waitFor();
        assert.equal(await page.locator(".asteria-specimen").first().evaluate(el =>
          getComputedStyle(el).getPropertyValue("--lc-amber").trim()), "#ffb878", entry.id + " needs the package stylesheet");
      }
      assert.equal(await page.locator(".sb-show-errordisplay").count(), 0, entry.id);
    }
    await page.goto(origin + "/storybook/?path=/docs/guide-start-here--docs");
    await page.frameLocator("#storybook-preview-iframe").getByRole("heading", { name: /Asteria LCARS Classic$/ }).waitFor();
    await page.goto(origin + "/storybook/iframe.html?id=navigation-stationrail--default&viewMode=story");
    await page.getByRole("button", { name: "Operations" }).click();
    await page.getByRole("button", { name: "Operations", current: "page" }).waitFor();
    await page.goto(origin + "/storybook/iframe.html?id=controls-consoledialog--default&viewMode=story");
    await page.getByRole("button", { name: "Transfer command" }).click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({ state: "hidden" });
    for (const width of [831, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(origin + "/?station=kit");
      await page.evaluate(() => document.fonts.ready);
      const geometry = await page.locator(".lcars-classic-elbow").evaluate(el => {
        const elbow = el.getBoundingClientRect();
        const key = document.querySelector(".lcars-classic-rail-button").getBoundingClientRect();
        const left = parseFloat(getComputedStyle(el, "::after").left);
        const bottom = document.querySelector(".classic-bottom-elbow");
        return { topEdge: elbow.left + left - key.right,
          lowerEdge: bottom.getBoundingClientRect().left + parseFloat(getComputedStyle(bottom, "::after").left) - key.right,
          separator: key.top - elbow.bottom };
      });
      assert.ok(Math.abs(geometry.topEdge) < 1 && Math.abs(geometry.lowerEdge) < 1, JSON.stringify(geometry));
      assert.equal(geometry.separator, 5);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(origin + "/storybook/iframe.html?id=blocks-stationform--default&viewMode=story");
    await page.getByRole("button", { name: "Apply profile" }).click();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
    assert.deepEqual(errors, []);
    console.log("Rendered " + entries.length + " Storybook entries and verified both menu joins at three desktop widths.");
  } finally {
    await page.close();
    await new Promise(resolve => server.httpServer.close(resolve));
  }
}

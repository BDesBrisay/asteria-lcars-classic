import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { preview } from "vite";
import { checkUI } from "./ui.mjs";
import * as library from "../lib/package.js";

export async function checkStorybook(browser) {
  const server = await preview({ root: fileURLToPath(new URL("..", import.meta.url)), preview: { host: "127.0.0.1", port: 0, open: false } });
  const origin = "http://127.0.0.1:" + server.httpServer.address().port;
  const page = await browser.newPage({ viewport: { width: 1280, height: 860 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.goto(origin + "/?station=systems");
    const corners = await page.evaluate(() => {
      const probe = document.createElement("span");
      probe.className = "lcars-classic-corner";
      probe.style.cssText = "width:120px;height:64px;--lc-corner-stem:29px";
      document.body.append(probe);
      const sizes = [8, 12].map(band => {
        probe.style.setProperty("--lc-corner-band", band + "px");
        probe.dataset.corner = "bottom-right";
        const cs = getComputedStyle(probe);
        const [x,y] = cs.borderTopLeftRadius.split(" ").map(parseFloat);
        return [x - parseFloat(cs.borderLeftWidth), y - parseFloat(cs.borderTopWidth), cs.transform];
      });
      probe.remove();
      return sizes;
    });
    assert.deepEqual(corners, [[14,14,"matrix(-1, 0, 0, -1, 0, 0)"],[21,21,"matrix(-1, 0, 0, -1, 0, 0)"]]);
    const index = await (await page.request.get(origin + "/storybook/index.json")).json();
    const entries = Object.values(index.entries);
    for (const name of Object.keys(library)) {
      const group = entries.filter(entry => (entry.title.endsWith("/" + name) || entry.tags?.includes("api:" + name)));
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
        const header = document.querySelector(".lcars-classic-register-elbow");
        const corner = getComputedStyle(header, "::after");
        const curveStart = header.getBoundingClientRect().left + parseFloat(corner.left);
        const curveEnd = curveStart + parseFloat(corner.width);
        const ship = document.querySelector(".lcars-classic-register-data > strong").getBoundingClientRect();
        const band = document.querySelector(".lcars-classic-register-line").getBoundingClientRect();
        return { titleEdge: curveStart - key.right, titleStart: ship.left - curveEnd,
          titleBandStart: band.left - curveEnd, titleBandHeight: band.height - parseFloat(corner.bottom),
          topEdge: elbow.left + left - key.right,
          lowerEdge: bottom.getBoundingClientRect().left + parseFloat(getComputedStyle(bottom, "::after").left) - key.right,
          separator: key.top - elbow.bottom };
      });
      assert.ok(Math.abs(geometry.topEdge) < 1 && Math.abs(geometry.lowerEdge) < 1, JSON.stringify(geometry));
      for (const edge of ["titleEdge", "titleStart", "titleBandStart", "titleBandHeight"]) {
        assert.ok(Math.abs(geometry[edge]) < 1, width + "px " + edge + ": " + geometry[edge]);
      }
      assert.equal(geometry.separator, 5);
    }
    for (const width of [320, 390, 510]) {
      await page.setViewportSize({ width, height: 844 });
      for (const station of ["systems", "engineering", "astrometrics", "kit"]) {
        await page.goto(origin + "/?station=" + station);
        await page.evaluate(() => document.fonts.ready);
        const spaceBelowTitle = await page.locator("h1").evaluate(title => {
          const heading = title.parentElement;
          return heading.getBoundingClientRect().bottom - parseFloat(getComputedStyle(heading).paddingBottom)
            - title.getBoundingClientRect().bottom;
        });
        assert.ok(Math.abs(spaceBelowTitle) < 1, station + " title cap wrapped at " + width + "px");
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(origin + "/storybook/iframe.html?id=blocks-stationform--default&viewMode=story");
    await page.getByRole("button", { name: "Apply profile" }).click();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
    await checkUI(page, origin, entries);
    assert.deepEqual(errors, []);
    console.log("Rendered " + entries.length + " Storybook entries and verified the desktop frame and mobile station titles.");
  } finally {
    await page.close();
    await new Promise(resolve => server.httpServer.close(resolve));
  }
}

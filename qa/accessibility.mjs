import { createRequire } from "node:module";
import assert from "node:assert/strict";

const require = createRequire(import.meta.url);

export async function checkAccessibility(page) {
  const failures = [];
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const station of ["systems", "engineering", "astrometrics", "kit"]) {
      await page.goto("https://asteria.test/?station=" + station);
      await page.locator("h1").waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
      async function scan(view) {
        const issues = await page.evaluate(async () => {
          const { violations } = await window.axe.run(document, {
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
          });
          return violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }));
        });
        if (issues.length) failures.push({ width, view, issues });
      }
      if (station === "kit") {
        const families = page.getByRole("group", { name: "Component family" }).getByRole("button");
        for (const family of await families.all()) {
          await family.click();
          await scan(await family.innerText());
        }
      } else {
        await scan(station);
      }
    }
  }
  assert.deepEqual(failures, [], "Accessibility findings: " + JSON.stringify(failures));
}

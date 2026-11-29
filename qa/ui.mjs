import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);

export async function checkUI(page, origin, entries) {
  const iframe = (id, mode = "story") =>
    origin + "/storybook/iframe.html?id=" + id + "&viewMode=" + mode;
  const open = (group, name) => page.goto(iframe("library-" + group + "-" + name + "--default"));
  await page.goto(iframe("library-component-catalog--docs", "docs"));
  await page.getByRole("searchbox").waitFor();
  const docs = entries.filter(
    (entry) => entry.type === "docs" && entry.tags?.some((tag) => tag.startsWith("api:")),
  );
  assert.equal(await page.locator(".catalog-sample").count(), docs.length);
  await page.getByRole("searchbox").fill("textarea");
  await page.getByRole("link", { name: /Textarea/ }).waitFor();
  assert.equal(await page.locator(".catalog-sample").count(), 1);
  await page.getByRole("searchbox").fill("");
  await page.getByRole("button", { name: "Overlays", exact: true }).click();
  assert.equal(await page.locator(".catalog-sample").count(), 4);
  await page.getByRole("link", { name: /DropdownMenu/ }).waitFor();

  await open("overlays", "dropdownmenu");
  const trigger = page.getByRole("button", { name: "Actions", exact: true });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await page.getByRole("menuitem", { name: "Duplicate" }).waitFor();
  await page.keyboard.press("Enter");
  await page.getByRole("status").getByText("Duplicate created").waitFor();
  assert.ok(await trigger.evaluate((el) => el === document.activeElement));
  await trigger.click();
  await page.getByRole("menuitemcheckbox", { name: "Pinned" }).click();
  await trigger.click();
  await page.getByRole("menuitemcheckbox", { name: "Pinned", checked: true }).waitFor();
  await page.keyboard.press("Escape");

  await open("overlays", "dialog");
  const edit = page.getByRole("button", { name: "Edit project" });
  await edit.click();
  await page.getByRole("dialog", { name: "Edit project" }).waitFor();
  await page.getByLabel("Project name").fill("Archive");
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  assert.ok(await edit.evaluate((el) => el === document.activeElement));
  await open("overlays", "popover");
  await page.getByRole("button", { name: "Filters" }).click();
  await page.getByLabel("Include archived").uncheck();
  await page.getByRole("button", { name: "Done" }).click();
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  await open("overlays", "tooltip");
  await page.getByRole("button", { name: "Keyboard shortcuts" }).focus();
  await page.getByRole("tooltip").waitFor();
  await page.keyboard.press("Escape");

  await open("layout", "accordion");
  await page.getByRole("button", { name: "How does billing work?" }).click();
  await page.getByText("Usage is billed monthly.").waitFor();
  await open("feedback", "toast");
  await page.getByRole("button", { name: "Save draft" }).click();
  await page.getByRole("button", { name: "Dismiss" }).click();
  await page.getByRole("button", { name: "Dismiss" }).waitFor({ state: "hidden" });

  await page.goto(iframe("library-examples-workspace-settings--default"));
  await page.getByLabel("Workspace name").fill("Atlas");
  await page.getByRole("button", { name: "Save profile" }).click();
  await page.getByRole("status").getByText("Atlas profile saved").waitFor();
  await page.getByRole("tab", { name: "Profile" }).focus();
  await page.keyboard.press("ArrowRight");
  await page.getByRole("tab", { name: "Notifications", selected: true }).waitFor();
  await page.getByRole("switch").uncheck();
  await page.getByRole("button", { name: "Save notifications" }).click();
  await page.getByText("Weekly digest disabled").waitFor();
  await page.getByRole("tab", { name: "Profile" }).click();
  assert.equal(await page.getByLabel("Workspace name").inputValue(), "Atlas");

  await page.setViewportSize({ width: 320, height: 800 });
  for (const doc of docs) {
    await page.goto(iframe(doc.id.replace(/--docs$/, "--default")));
    await page.locator("#storybook-root .asteria-specimen > *").first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, doc.title);
    await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    const issues = await page.evaluate(async () => {
      const result = await window.axe.run("#storybook-root", {
        runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      });
      return result.violations.map((issue) => [issue.id, issue.nodes.map((node) => node.target)]);
    });
    assert.deepEqual(issues, [], doc.title + ": " + JSON.stringify(issues));
  }
  console.log(
    "Verified the searchable catalog, overlay focus, native form submission, keyboard tabs and " +
      docs.length +
      " component families at 320px.",
  );
}

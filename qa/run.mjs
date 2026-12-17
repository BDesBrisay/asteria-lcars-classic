import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import { checkStorybook } from "./storybook.mjs";
import { exercise } from "./exercise.mjs";

const projectPath = name => fileURLToPath(new URL("../" + name, import.meta.url));
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
try {
  await exercise(browser, projectPath("dist"), projectPath("qa/artifacts"));
  await checkStorybook(browser);
} finally {
  await browser.close();
}

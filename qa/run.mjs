import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { exercise } from "./exercise.mjs";

const projectPath = name => fileURLToPath(new URL("../" + name, import.meta.url));
const { version } = JSON.parse(await readFile(projectPath("package.json"), "utf8"));
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
try {
  await exercise(browser, projectPath("dist"), projectPath("qa/artifacts"), version);
} finally {
  await browser.close();
}

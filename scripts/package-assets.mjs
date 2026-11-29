import { copyFile, readFile, writeFile } from "node:fs/promises";

await copyFile("src/components/ui/ui.css", "lib/ui.css");
const consoleStyles = await readFile("src/components/lcars-classic/lcars.css", "utf8");
await writeFile("lib/styles.css", '@import "./ui.css";\n' + consoleStyles);
await writeFile("lib/styles.d.ts", "export {};\n");
await copyFile("src/assets/asteria.webp", "lib/asteria.webp");

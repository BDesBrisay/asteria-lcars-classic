import { copyFile, readFile, writeFile } from "node:fs/promises";

const sharedFields = '@import "../asteria-fields.css";';
const uiStyles = await readFile("src/components/ui/ui.css", "utf8");
const consoleStyles = await readFile("src/components/lcars-classic/lcars.css", "utf8");
await copyFile("src/components/asteria-fields.css", "lib/asteria-fields.css");
await writeFile("lib/ui.css", uiStyles.replace(sharedFields, '@import "./asteria-fields.css";'));
await writeFile("lib/styles.css", '@import "./ui.css";\n' + consoleStyles.replace(sharedFields, ""));
await writeFile("lib/styles.d.ts", "export {};\n");
await copyFile("src/assets/asteria.webp", "lib/asteria.webp");

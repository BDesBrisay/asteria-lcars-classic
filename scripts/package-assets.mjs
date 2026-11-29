import { copyFile, writeFile } from "node:fs/promises";

await copyFile("src/components/lcars-classic/lcars.css", "lib/styles.css");
await writeFile("lib/styles.d.ts", "export {};\n");
await copyFile("src/assets/asteria.webp", "lib/asteria.webp");

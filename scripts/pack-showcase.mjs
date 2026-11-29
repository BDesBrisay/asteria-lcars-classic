import { execFileSync } from "node:child_process";
import { mkdir } from "node:fs/promises";

await mkdir("public/downloads", { recursive: true });
execFileSync(process.execPath, [process.env.npm_execpath, "pack", "--ignore-scripts", "--pack-destination", "public/downloads"], { stdio: "inherit" });

import { mkdir, readFile, writeFile } from "node:fs/promises";

const registry = JSON.parse(await readFile("registry.json", "utf8"));
const dir = "public/r";
const indent = value => JSON.stringify(value, null, 2) + "\n";

await mkdir(dir, { recursive: true });
await writeFile(`${dir}/registry.json`, indent(registry));

for (const item of registry.items) {
  const files = await Promise.all((item.files ?? []).map(async file => ({
    ...file,
    content: await readFile(file.path, "utf8"),
  })));
  await writeFile(`${dir}/${item.name}.json`, indent({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    ...item,
    ...(files.length ? { files } : {}),
  }));
}

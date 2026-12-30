// npm run project -- my-app: copies capstone/ next to this repository, to start your own project from it.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const from = path.join(root, "capstone");
const name = process.argv[2] ?? "document-assistant";
if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) {
  console.error("The name may have only small letters, digits and dashes, for example my-app");
  process.exit(1);
}
const to = path.join(root, "..", name);
if (fs.existsSync(to)) {
  console.error(`${to} already exists. Nothing was changed. Another name: npm run project -- my-app`);
  process.exit(1);
}

const skip = new Set(["node_modules", ".env", ".data", "dist", "generated"]);
fs.cpSync(from, to, { recursive: true, filter: (file) => !skip.has(path.basename(file)) });
for (const file of ["package.json", "package-lock.json"]) {
  const json = JSON.parse(fs.readFileSync(path.join(to, file), "utf8"));
  json.name = name;
  if (json.packages) json.packages[""].name = name;
  fs.writeFileSync(path.join(to, file), JSON.stringify(json, null, 2) + "\n");
}
console.log(`Your project: ${to}\n\nNext:\n  cd "${to}"\n  npm install\n  npm run dev\n\nThen open PLAN.md, step 0.`);

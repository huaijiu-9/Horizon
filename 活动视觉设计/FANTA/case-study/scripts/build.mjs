import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const source = join(process.cwd(), "public");
const output = join(process.cwd(), "dist");
await rm(output, { recursive: true, force: true });
await mkdir(join(output, "client"), { recursive: true });
await mkdir(join(output, "server"), { recursive: true });
await cp(source, join(output, "client"), { recursive: true });
await writeFile(
  join(output, "server", "index.js"),
  `export default {\n  async fetch(request, env) {\n    const response = await env.ASSETS.fetch(request);\n    if (response.status !== 404) return response;\n    return env.ASSETS.fetch(new Request(new URL('/index.html', request.url), request));\n  }\n};\n`,
);
console.log("Built static portfolio and Worker entry to dist/");

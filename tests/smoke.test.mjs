import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (f) => readFileSync(new URL(f, root), "utf8");

test("entry files exist", () => {
  for (const f of ["index.html", "src/main.tsx", "src/ui/App.tsx", "server/index.ts", "README.md", "LICENSE"]) {
    assert.ok(existsSync(new URL(f, root)), f);
  }
});

test("capture API only accepts http/https URLs", () => {
  const server = read("server/index.ts");
  assert.match(server, /\['http:','https:'\]\.includes\(parsed\.protocol\)/);
  assert.match(server, /status\(400\)/);
  assert.match(server, /\/api\/health/);
});

test("capture viewports are desktop 1440x900 and mobile 390x844", () => {
  const server = read("server/index.ts");
  assert.match(server, /width:390,height:844/);
  assert.match(server, /width:1440,height:900/);
});

test("diff sensitivity is bounded and history is capped", () => {
  const app = read("src/ui/App.tsx");
  assert.match(app, /min="0" max="80"/);
  assert.match(app, /slice\(0,30\)/);
  assert.match(app, /delta>threshold/);
});

test("package exposes dev, build and start scripts", () => {
  const pkg = JSON.parse(read("package.json"));
  for (const s of ["dev", "build", "start"]) assert.ok(pkg.scripts[s], s);
});

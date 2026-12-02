const test = require("node:test");
const assert = require("node:assert/strict");
const { mkdtempSync, writeFileSync, readFileSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const path = require("node:path");
test("app configuration updates native, desktop, and npm identities together", async () => {
  const { configureApp } = await import("../configure-app.mjs");
  const root = mkdtempSync(path.join(tmpdir(), "starter-identity-"));
  try {
    writeFileSync(path.join(root, "package.json"), JSON.stringify({ name: "starter", version: "0.1.0" }));
    writeFileSync(path.join(root, "package-lock.json"), JSON.stringify({ name: "starter", packages: { "": { name: "starter", version: "0.1.0" } } }));
    const identity = configureApp(root, { name: "My Notes", slug: "my-notes", packageId: "com.example.mynotes" });
    assert.equal(identity.androidPackage, "com.example.mynotes");
    assert.equal(identity.iosBundleIdentifier, identity.androidPackage);
    assert.equal(identity.desktopAppId, "com.example.mynotes.desktop");
    assert.deepEqual(JSON.parse(readFileSync(path.join(root, "app.identity.json"))), identity);
    assert.equal(JSON.parse(readFileSync(path.join(root, "package-lock.json"))).packages[""].name, "my-notes");
    assert.equal(JSON.parse(readFileSync(path.join(root, "package.json"))).version, "0.1.0");
    assert.throws(() => configureApp(root, { name: "Bad", slug: "Bad Slug", packageId: "com.example.bad" }));
    assert.deepEqual(JSON.parse(readFileSync(path.join(root, "app.identity.json"))), identity);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
test("invalid identities are rejected before writing", async () => {
  const { validateIdentity } = await import("../configure-app.mjs");
  for (const value of ["", "../escape", "com.Example.bad", "one", "com.example.my-app"]) assert.throws(() => validateIdentity({ name: "App", slug: "app", packageId: value }));
});
test("desktop exports cannot request files outside their asset directory", () => {
  const { resolveExportFile } = require("../../electron/paths.cjs");
  const root = path.resolve("dist");
  assert.equal(resolveExportFile(root, "app://bundle/"), path.join(root, "index.html"));
  assert.equal(resolveExportFile(root, "app://bundle/assets/icon.png"), path.join(root, "assets/icon.png"));
  for (const url of ["https://example.com/", "app://other/index.html", "app://bundle/..%2Fsecret", "app://bundle/%2e%2e%5Csecret", "app://bundle/%00", "app://bundle/%invalid"]) assert.equal(resolveExportFile(root, url), null, url);
});

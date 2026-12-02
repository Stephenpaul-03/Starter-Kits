/* global __dirname */
const { app, BrowserWindow, net, protocol } = require("electron");
const path = require("node:path");
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");
const identity = require("../app.identity.json");
const { resolveExportFile } = require("./paths.cjs");
protocol.registerSchemesAsPrivileged([{ scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } }]);
app.setName(identity.name);

function createWindow() {
  const window = new BrowserWindow({ width: 1280, height: 850, minWidth: 360, minHeight: 600,
    backgroundColor: "#EAF1ED", title: identity.name,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true } });
  const local = app.isPackaged || process.env.APP_LOAD_LOCAL === "1";
  const developmentUrl = new URL(process.env.APP_DEV_URL || "http://localhost:8090");
  if (!local && (!['localhost', '127.0.0.1', '[::1]'].includes(developmentUrl.hostname) || developmentUrl.protocol !== 'http:')) {
    throw new Error("The development server must use local HTTP.");
  }
  const allowedOrigin = local ? "app://bundle" : developmentUrl.origin;
  window.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith(allowedOrigin + "/")) event.preventDefault();
  });
  window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  if (local) void window.loadURL("app://bundle/index.html");
  else {
    developmentUrl.searchParams.set("platform", "web");
    void window.loadURL(developmentUrl.toString());
    if (process.env.APP_DEVTOOLS === "1") window.webContents.openDevTools({ mode: "detach" });
  }
}
app.whenReady().then(() => {
  const root = path.join(__dirname, "..", "dist");
  protocol.handle("app", request => {
    const file = resolveExportFile(root, request.url);
    if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) return new Response("Not found", { status: 404 });
    return net.fetch(pathToFileURL(file).toString());
  });
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
}).catch(error => { console.error("Could not open the desktop app:", error); app.quit(); });
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });

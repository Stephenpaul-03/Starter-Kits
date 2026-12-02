const identity = require("./app.identity.json");
module.exports = {
  appId: identity.desktopAppId,
  productName: identity.name,
  directories: { output: "release" },
  files: ["electron/main.cjs", "electron/paths.cjs", "dist/**/*", "app.identity.json", "package.json", "!node_modules/**/*"],
  npmRebuild: false,
  extraMetadata: { main: "electron/main.cjs" },
  win: { target: "nsis" }, mac: { target: "dmg" }, linux: { target: "AppImage" },
};

# Desktop development

```sh
npm ci
npm run electron
```

The launcher starts Expo web on localhost:8090 and opens a sandboxed Electron window. Closing Electron or pressing Ctrl+C stops both processes. Use `APP_PORT` to choose a different local port and `APP_DEVTOOLS=1` to open developer tools.

`npm run electron:preview` exports the app and opens the export under `app://bundle`. This tests the same asset origin as the packaged app. `npm run build:desktop` creates an installer using `electron-builder.cjs`.

There is no renderer-to-Node API, preload script, SQL IPC, or desktop database. Ordinary interface preferences use AsyncStorage's web implementation. New app features can introduce persistence explicitly when needed.

The static export handler only serves files inside `dist/`. New windows and navigation outside the app origin are blocked. Development URLs are restricted to local HTTP servers.

In PowerShell:

```powershell
$env:APP_PORT = "8091"
npm run electron
```

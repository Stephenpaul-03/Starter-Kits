const path = require("node:path");
/** Serve exported assets under a stable origin without granting filesystem access. */
function resolveExportFile(root, address) {
  try {
    const url = new URL(address);
    if (url.protocol !== "app:" || url.hostname !== "bundle") return null;
    const pathname = decodeURIComponent(url.pathname);
    if (pathname.includes("\\") || pathname.includes("\0")) return null;
    const target = path.resolve(root, "." + (pathname === "/" ? "/index.html" : pathname));
    const relative = path.relative(root, target);
    return relative.startsWith("..") || path.isAbsolute(relative) ? null : target;
  } catch { return null; }
}
module.exports = { resolveExportFile };

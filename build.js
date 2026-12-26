// Cloudflare runs this file. It unpacks the website from site.pack, then builds it.
// Nothing here needs editing. Change text and photos in the website's Admin area.
const fs = require("fs"), path = require("path"), zlib = require("zlib");
const dir = path.join(__dirname, "_build");
const files = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(__dirname, "site.pack"))));
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir);
for (const [name, data] of Object.entries(files)) fs.writeFileSync(path.join(dir, path.basename(name)), Buffer.from(data, "base64"));
require(path.join(dir, "build.js"));

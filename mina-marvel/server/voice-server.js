/* سيرفر صغير من غير أي مكتبات: بيعرض الموقع ويستقبل فويس الرد.  node server/voice-server.js */
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.join(__dirname, ".."), STORE = path.join(__dirname, "uploads");
const PORT = process.env.PORT || 8080, MAX = 10 * 1024 * 1024, MAX_FILES = 50;
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".jpg": "image/jpeg",
  ".png": "image/png", ".webp": "image/webp", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".ogg": "audio/ogg", ".woff2": "font/woff2" };
const EXT = { "audio/webm": "webm", "audio/mp4": "m4a", "audio/ogg": "ogg" };

function send(res, code, body) { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(body)); }

const server = http.createServer((req, res) => {
  let url;
  try { url = decodeURIComponent(req.url.split("?")[0]); } catch (e) { return send(res, 400, { ok: false }); }
  /* استقبال التسجيلات مقفول افتراضيًا: الموقع بيرد على واتساب، ومسار مفتوح على النت يقدر أي حد يملاه */
  if (url === "/api/voice" && req.method === "POST") {
    if (process.env.ENABLE_VOICE_UPLOAD !== "1") return send(res, 404, { ok: false });
    const ext = EXT[(req.headers["content-type"] || "").split(";")[0]];
    if (!ext) return send(res, 415, { ok: false, error: "audio only" });
    fs.mkdirSync(STORE, { recursive: true });
    if (fs.readdirSync(STORE).length >= MAX_FILES) return send(res, 507, { ok: false, error: "full" });
    const chunks = []; let size = 0;
    req.on("data", d => { size += d.length; if (size > MAX) { send(res, 413, { ok: false }); req.destroy(); } else chunks.push(d); });
    req.on("end", () => {
      if (!size || size > MAX) return res.headersSent || send(res, 400, { ok: false });
      const id = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
      fs.writeFile(path.join(STORE, id), Buffer.concat(chunks), err => send(res, err ? 500 : 201, { ok: !err, id }));
    });
    return;
  }
  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, { ok: false });
  const file = path.normalize(path.join(ROOT, url === "/" ? "index.html" : url));
  const rel = path.relative(ROOT, file);
  if (!/^(index\.html$|(css|js|assets)[\\/])/.test(rel)) return send(res, 404, { ok: false });
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, { ok: false });
    const head = { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Accept-Ranges": "bytes" };
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
    let start = 0, end = st.size - 1, code = 200;
    if (m && (m[1] || m[2])) {
      if (m[1]) { start = +m[1]; if (m[2]) end = Math.min(+m[2], end); } else start = Math.max(0, st.size - +m[2]);
      if (start > end) { res.writeHead(416, { "Content-Range": `bytes */${st.size}` }); return res.end(); }
      code = 206; head["Content-Range"] = `bytes ${start}-${end}/${st.size}`;
    }
    head["Content-Length"] = end - start + 1;
    res.writeHead(code, head);
    if (req.method === "HEAD" || !st.size) return res.end();
    fs.createReadStream(file, { start, end }).pipe(res);
  });
});
server.listen(PORT, () => console.log(`http://localhost:${PORT}`));

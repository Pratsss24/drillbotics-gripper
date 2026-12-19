// Static server for the local viewer. The viewer fetches gripper.json with a
// relative URL, which a file:// page cannot do, so it needs to be served.
//
//   node preview/serve.mjs     ->  http://localhost:4173
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Serves the project root, not just this folder, so the drawing in ../drawing
// is reachable from the same server.
const DIR = fileURLToPath(new URL('../', import.meta.url));
const TYPES = {
  '.html': 'text/html', '.json': 'application/json',
  '.js': 'text/javascript', '.svg': 'image/svg+xml', '.md': 'text/plain',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.pdf': 'application/pdf',
};

http.createServer((req, res) => {
  const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'preview/viewer.html';
  const file = path.join(DIR, rel);
  if (!file.startsWith(DIR) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404).end('not found');
    return;
  }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(4173, () => console.log('viewer on http://localhost:4173'));

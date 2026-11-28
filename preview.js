// preview.js - local preview server for Carotene (TrackRecord).
//
// Why this exists: the Track Record app is built with ES modules, and
// browsers refuse to load those from file:// (double-clicking index.html
// opens an empty app: no trainees, no icons). Serve the folder over HTTP
// instead and everything works, exactly like GitHub Pages.
//
// Usage (Windows): double-click preview.bat, or run `node preview.js`.
// Then open http://localhost:8000 in a browser. Ctrl+C stops the server.
//
// Node built-ins only, no dependencies, nothing installed, nothing uploaded.
// This file is a dev convenience: the deploy workflow never ships it.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { exec } = require('node:child_process');

const ROOT = __dirname;
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8',
};

function serve(port) {
  const server = http.createServer((req, res) => {
    try {
      const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      let filePath = path.normalize(path.join(ROOT, urlPath));
      if (!filePath.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) { res.writeHead(404); return res.end('Not found: ' + urlPath); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    } catch (err) {
      res.writeHead(500); res.end('Server error');
    }
  });
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && port < 8010) return serve(port + 1);
    console.error('Could not start the preview server:', err.message);
    process.exit(1);
  });
  server.listen(port, '127.0.0.1', () => {
    const url = 'http://localhost:' + port + '/';
    console.log('Carotene preview running at ' + url);
    console.log('Hub: ' + url + '  |  Track Record: ' + url + 'trackrecord/');
    console.log('Press Ctrl+C to stop.');
    const opener = process.platform === 'win32' ? 'start ""'
      : process.platform === 'darwin' ? 'open'
      : 'xdg-open';
    exec(opener + ' "' + url + '"');
  });
}

serve(8000);

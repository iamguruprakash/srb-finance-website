// Small local preview server. Needs only Node.js, nothing to install.
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

http.createServer((req, res) => {
  let file;
  try {
    const url = decodeURIComponent(req.url.split('?')[0]);
    file = path.join(root, url === '/' ? 'index.html' : url);
  } catch { file = ''; }
  if (!file.startsWith(root + path.sep)) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(3000, '127.0.0.1', () => console.log('Website running at http://localhost:3000  (Ctrl+C to stop)'));

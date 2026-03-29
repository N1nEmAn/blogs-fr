const http = require('http');
const fs = require('fs');
const path = require('path');
const DIST = '/tmp/n1neman-blogs/dist';
const MIME = {'.html':'text/html;charset=utf-8','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.png':'image/png','.gif':'image/gif','.svg':'image/svg+xml','.ico':'image/x-icon'};
const server = http.createServer((req, res) => {
  let url = decodeURIComponent(req.url.split('?')[0]);
  if (url.endsWith('/')) url += 'index.html';
  else if (!path.extname(url)) {
    const d = path.join(DIST, url, 'index.html');
    if (fs.existsSync(d)) url += '/index.html';
  }
  const fp = path.join(DIST, url);
  if (!fp.startsWith(DIST) || !fs.existsSync(fp)) { res.writeHead(404); res.end('404'); return; }
  const ext = path.extname(fp);
  res.writeHead(200, {'Content-Type': MIME[ext] || 'application/octet-stream'});
  fs.createReadStream(fp).pipe(res);
});
server.listen(8123, '0.0.0.0', () => { console.log('blog server on :8123'); });
process.on('SIGTERM', () => process.exit(0));
process.on('SIGINT', () => process.exit(0));

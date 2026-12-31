const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const publicFiles = [
  'admin-agents.html', 'admin-command-center.html', 'agent.html', 'app.html',
  'energy-admin.html', 'exchange-admin.html', 'exchange.html',
  'golden-squirrel.html', 'index.html', 'lottery.html', 'offline.html',
  'privacy.html', 'public-admin.html', 'responsible-play.html', 'terms.html',
  'app-desktop.png', 'app-mobile.png', 'apple-touch-icon.png', 'favicon.svg',
  'icon-192.png', 'icon-512.png', 'icon-96.png', 'icon-maskable-512.png',
  'install-app.js', 'service-worker.js', 'manifest.webmanifest',
  'robots.txt', 'sitemap.xml', 'version.json', '_headers'
];

// Validate the public asset allowlist used by Wrangler.
for (const file of publicFiles) {
  if (!fs.statSync(path.join(root, file)).isFile()) throw new Error('Missing asset: ' + file);
}
const expected = '*\n' + publicFiles.map(file => '!/' + file).join('\n') + '\n';
if (fs.readFileSync(path.join(root, '.assetsignore'), 'utf8').replace(/\r\n/g, '\n') !== expected) {
  throw new Error('Cloudflare asset allowlist differs from the public file list.');
}
console.log('Validated ' + publicFiles.length + ' public assets for Cloudflare.');

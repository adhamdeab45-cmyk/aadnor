const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, '.cloudflare-assets');
const publicFiles = [
  'admin-agents.html', 'admin-command-center.html', 'agent.html', 'app.html',
  'energy-admin.html', 'exchange-admin.html', 'exchange.html',
  'golden-squirrel.html', 'index.html', 'lottery.html', 'offline.html',
  'privacy.html', 'public-admin.html', 'responsible-play.html', 'terms.html',
  'app-desktop.png', 'app-mobile.png', 'apple-touch-icon.png', 'favicon.svg',
  'icon-192.png', 'icon-512.png', 'icon-96.png', 'icon-maskable-512.png',
  'install-app.js', 'service-worker.js', 'manifest.webmanifest',
  'robots.txt', 'sitemap.xml', 'version.json'
];

// Validate the complete list before replacing the generated directory.
for (const file of publicFiles) {
  if (!fs.statSync(path.join(root, file)).isFile()) throw new Error('Missing asset: ' + file);
}
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output);
for (const file of publicFiles) fs.copyFileSync(path.join(root, file), path.join(output, file));
console.log('Prepared ' + publicFiles.length + ' public assets for Cloudflare.');

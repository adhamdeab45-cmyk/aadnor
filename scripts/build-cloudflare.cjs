const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const publicFiles = require('./public-files.cjs');

// Validate the public asset allowlist used by Wrangler.
for (const file of publicFiles) {
  if (!fs.statSync(path.join(root, file)).isFile()) throw new Error('Missing asset: ' + file);
}
const expected = '*\n' + publicFiles.map(file => '!/' + file).join('\n') + '\n';
if (fs.readFileSync(path.join(root, '.assetsignore'), 'utf8').replace(/\r\n/g, '\n') !== expected) {
  throw new Error('Cloudflare asset allowlist differs from the public file list.');
}
console.log('Validated ' + publicFiles.length + ' public assets for Cloudflare.');

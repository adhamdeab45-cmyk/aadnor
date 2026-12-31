const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const files = require('./public-files.cjs').filter(file => file !== '_headers');

for (const file of files) {
  if (path.basename(file) !== file || !fs.statSync(path.join(root, file)).isFile()) {
    throw new Error('Invalid public asset: ' + file);
  }
}
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output);
for (const file of files) fs.copyFileSync(path.join(root, file), path.join(output, file));
// Replace old publicly served paths with empty responses during CDN transition.
for (const file of require('./retired-assets.cjs')) {
  if (path.basename(file) !== file || files.includes(file)) throw new Error('Invalid retired path');
  const body = file.endsWith('.json') ? '{}\n' : file.endsWith('.js') || file.endsWith('.cjs') ? '/* Unavailable */\n' : 'Unavailable\n';
  fs.writeFileSync(path.join(output, file), body);
}
console.log('Prepared ' + files.length + ' public files for Render.');

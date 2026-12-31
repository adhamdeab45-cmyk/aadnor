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
console.log('Prepared ' + files.length + ' public files for Render.');

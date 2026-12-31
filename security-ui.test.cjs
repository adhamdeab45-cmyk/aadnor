const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
test('logout has one visible menu entry and no settings reinsertion', () => {
  const html = read('app.html');
  assert.equal((html.match(/id="drawerLogoutBtn"/g) || []).length, 1);
  assert.doesNotMatch(html, /id="(?:v158SettingsLogoutBtn|logoutAccountBtn)"/);
  assert.doesNotMatch(html, /function ensureSettingsLogout\(/);
});

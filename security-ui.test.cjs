const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
test('email-based Firebase privileges require a verified email', () => {
  const rules = JSON.parse(read('database.rules.json'));
  let count = 0;
  function visit(value) {
    if (typeof value === 'string') {
      const matches = value.match(/auth\.token\.email === /g) || [];
      count += matches.length;
      assert.equal((value.match(/auth\.token\.email_verified === true && auth\.token\.email === /g) || []).length, matches.length);
    } else if (value && typeof value === 'object') Object.values(value).forEach(visit);
  }
  visit(rules);
  assert.ok(count > 0);
});
test('logout has one visible menu entry and no settings reinsertion', () => {
  const html = read('app.html');
  assert.equal((html.match(/id="drawerLogoutBtn"/g) || []).length, 1);
  assert.doesNotMatch(html, /id="(?:v158SettingsLogoutBtn|logoutAccountBtn)"/);
  assert.doesNotMatch(html, /function ensureSettingsLogout\(/);
});

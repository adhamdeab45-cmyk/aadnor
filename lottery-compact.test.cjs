const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('lottery navigation reveals the purchase panel and scrolls without buying', () => {
  const html = fs.readFileSync(require('node:path').join(__dirname, 'app.html'), 'utf8');
  const script = html.match(/<script id="lottery-purchase-disclosure">([\s\S]*?)<\/script>/)[1];
  const handlers = {};
  let scrolls = 0;
  const toggle = { setAttribute: (key, value) => { toggle[key] = value; }, addEventListener: (key, fn) => { handlers.toggle = fn; } };
  const panel = { hidden: true, scrollIntoView: () => { scrolls++; } };
  const page = { classList: { contains: () => true } };
  const document = { readyState: 'complete', getElementById: id => ({ lotteryPurchaseToggle: toggle, lotteryPurchasePanel: panel, 'page-lottery': page })[id], addEventListener: (key, fn) => { handlers[key] = fn; } };
  vm.runInNewContext(script, { document, requestAnimationFrame: fn => fn(), setTimeout: fn => fn(), matchMedia: () => ({ matches: false }) });
  handlers.click({ target: { closest: () => true } });
  assert.equal(panel.hidden, false);
  assert.equal(toggle['aria-expanded'], 'true');
  assert.equal(scrolls, 1);
  handlers.toggle();
  assert.equal(panel.hidden, true);
  assert.equal(toggle['aria-expanded'], 'false');
});

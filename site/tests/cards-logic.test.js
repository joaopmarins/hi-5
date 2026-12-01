const assert = require('node:assert');
const { nextIndex } = require('../cards-logic.js');
assert.strictEqual(nextIndex(0, 5, 1), 1);
assert.strictEqual(nextIndex(4, 5, 1), 0);
assert.strictEqual(nextIndex(0, 5, -1), 4);
assert.strictEqual(nextIndex(0, 1, 1), 0);
assert.strictEqual(nextIndex(0, 1, -1), 0);
console.log('cards-logic: ok');

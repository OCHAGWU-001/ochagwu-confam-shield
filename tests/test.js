const assert=require('assert');const C=require('../core.js');
assert.ok(C.riskCheck('URGENT send gift card now, dont tell anyone').score>=50);assert.strictEqual(C.riskCheck('hello good morning').score,0);assert.strictEqual(C.hashId('123'),C.hashId('123'));
// Edge cases (24 Dec 2026): substrings inside ordinary words must not trigger signals.
assert.strictEqual(C.riskCheck('The person gave an opinion about shipping').score,0);
assert.ok(C.riskCheck('send me your PIN and OTP now').score>=35);
assert.ok(C.riskCheck('my son is in hospital, urgent, keep it secret').score>=50);
assert.strictEqual(C.riskCheck('').score,0);
assert.strictEqual(C.riskCheck(null).score,0);
const max=C.riskCheck('urgent secret gift card bit.ly new account mama hospital double your money 100% profit');
assert.strictEqual(max.score,100); // score is capped
assert.ok(/STOP/.test(max.verdict));
assert.ok(/SLOW DOWN/.test(C.riskCheck('this is urgent').verdict));
assert.notStrictEqual(C.hashId('123'),C.hashId('124'));
assert.ok(/^[0-9a-f]+$/.test(C.hashId('')));
console.log('ALL TESTS PASS (13 assertions)');

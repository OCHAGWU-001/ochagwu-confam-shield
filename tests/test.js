const assert=require('assert');const C=require('../core.js');
assert.ok(C.riskCheck('URGENT send gift card now, dont tell anyone').score>=50);assert.strictEqual(C.riskCheck('hello good morning').score,0);assert.strictEqual(C.hashId('123'),C.hashId('123'));
console.log('ALL TESTS PASS');

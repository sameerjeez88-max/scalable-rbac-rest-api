const test=require('node:test'); const assert=require('node:assert/strict');
const { wipExceeded }=require('./index.js');
test('wipExceeded worked example',()=>{ assert.equal(wipExceeded(6,5),true); });

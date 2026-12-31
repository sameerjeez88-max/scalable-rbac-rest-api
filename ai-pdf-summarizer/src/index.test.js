const test=require('node:test'); const assert=require('node:assert/strict');
const { summaryWords }=require('./index.js');
test('summaryWords worked example',()=>{ assert.equal(summaryWords(5000),400); });

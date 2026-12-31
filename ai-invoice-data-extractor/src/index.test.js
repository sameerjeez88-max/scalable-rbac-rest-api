const test=require('node:test'); const assert=require('node:assert/strict');
const { invoiceOk }=require('./index.js');
test('invoiceOk worked example',()=>{ assert.equal(invoiceOk(100,17,117),true); });

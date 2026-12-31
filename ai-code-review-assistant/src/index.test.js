const test=require('node:test'); const assert=require('node:assert/strict');
const { prRisk }=require('./index.js');
test('prRisk worked example',()=>{ assert.equal(prRisk(120),'low'); });

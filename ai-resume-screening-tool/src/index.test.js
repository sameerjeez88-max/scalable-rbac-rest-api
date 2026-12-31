const test=require('node:test'); const assert=require('node:assert/strict');
const { matchScore }=require('./index.js');
test('matchScore worked example',()=>{ assert.equal(matchScore(['react','node','sql'],['react','node','php']),67); });

const test=require('node:test'); const assert=require('node:assert/strict');
const { paginate }=require('./index.js');
test('paginate worked example',()=>{ assert.equal(paginate([1,2,3,4,5],2,2).join(','),'3,4'); });

// Run with Node.js. This checks state transitions, not a browser layout.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const read=name=>fs.readFileSync(__dirname+'/../demo/'+name,'utf8');
const html=read('start.html');
const elements=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(([,id])=>[id,{setAttribute(k,v){this[k]=v}}]));
vm.runInNewContext(read('start.js'),{document:{getElementById:id=>elements[id]}});
const click=id=>elements[id].onclick();
for(const [i,id] of ['learn','try','solve'].entries()){
  click(id);
  assert.equal(elements.example.hidden,i!==0);
  assert.equal(elements.answer.textContent,'');
  assert.equal(elements.feedback.hidden,true);
  assert.equal(elements.guide.hidden,true);
  click('check');
  assert.equal(elements.feedback.hidden,false);
  assert(elements.answer.textContent.includes(['5.06','8.65','7.59'][i]));
  click('done');
  assert.equal(elements.next.textContent.includes('带帮助'),i===0);
  click(id);assert(elements.status.textContent.includes('重练'));click('hint');assert.equal(elements.guide.hidden,false);
  click('check');click('done');assert(elements.next.textContent.includes('带帮助'));
  click('stuck');assert(elements.next.textContent.length>0);
  click('miss');assert(elements.next.textContent.includes('第一个'));
}
console.log('All three paths and feedback branches passed.');

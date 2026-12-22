const byId = id => document.getElementById(id);
const modes = ['learn','try','solve'];
const samples = [
  [8,3,3,1,'跟着例题补一步','仿照示范写出最后一步：8 × (1 − e⁻¹) ≈ ____。','一个时间常数后达到终值约 63.2%。'],
  [10,2,4,1,'先写第一步','先写你打算用的第一个式子并说出理由，再尝试算完。','先比较经过的时间和时间常数。'],
  [6,2,2,2,'独立完成','在纸上写出判断、计算和结果。需要时可以请求提示。','先判断输出最终稳定在哪个值。']
];
let current, helped;
const seen = new Set();
function choose(i) {
  current = i;
  helped = i === 0 || seen.has(i);
  const [a,T,t,k,name,action] = samples[i];
  modes.forEach((id,j)=>byId(id).setAttribute('aria-pressed',String(i===j)));
  byId('name').textContent=name;
  byId('task').textContent='零初值一阶惯性环节，增益 '+k+'，阶跃幅值 '+a+'，时间常数 '+T+' 秒。求第 '+t+' 秒的输出。';
  byId('example').hidden=i!==0;
  byId('example').textContent=i===0?'相似例题：增益为 1，幅值 10，时间常数 2 秒。终值是输出最终趋近的值，为 1 × 10。第 2 秒时 t/T = 1，输出为 10 × (1 − e⁻¹) ≈ 6.32。':'';
  byId('action').textContent=action;
  for (const id of ['hint','check']) byId(id).hidden=false;
  for (const id of ['feedback','guide']) byId(id).hidden=true;
  for (const id of ['next','answer','guide']) byId(id).textContent='';
  byId('status').textContent=seen.has(i)?'本次已看过提示或答案 · 重练不计为首次独立作答':helped?'已看示范 · 本题记录为辅助练习':'本轮尚未请求提示';
}
modes.forEach((id,i)=>byId(id).onclick=()=>choose(i));
byId('hint').onclick=()=>{
  seen.add(current);
  helped=true;
  byId('guide').hidden=false;
  byId('guide').textContent=samples[current][6];
  byId('status').textContent='已使用提示 · 本题记录为辅助练习';
  byId('hint').hidden=true;
};
byId('check').onclick=()=>{
  seen.add(current);
  const [a,T,t,k] = samples[current];
  byId('answer').textContent='终值 '+k*a+'，时间比 '+t/T+'，输出 '+k*a+' × (1 − exp(−'+t/T+')) ≈ '+(k*a*(1-Math.exp(-t/T))).toFixed(2);
  byId('hint').hidden=byId('check').hidden=true;
  byId('feedback').hidden=false;
};
byId('stuck').onclick=()=>byId('next').textContent=current===0?'先辨认题目要你求的量。仍不清楚时，请同伴画出输入与输出。':'建议切到“先看示范”，只补一步。';
byId('miss').onclick=()=>byId('next').textContent='只圈出第一个不同的量。合上答案，换一题先检查这一步。';
byId('done').onclick=()=>byId('next').textContent=helped?'带帮助完成或已看过本题。请换一道未见题，撤掉提示再试。':'自评已完成。换一道未见题再测，检查条件改变时能否独立判断。';
choose(0);

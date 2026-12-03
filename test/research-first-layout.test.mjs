import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const order=(selector)=>Number(html.match(new RegExp('body\\.crusher-embedded '+selector.replace('.','\\.')+'\\{order:(\\d+)\\}'))?.[1]);
test('embedded word bank precedes the reels and evidence immediately follows',()=>{
 assert.equal(order('.research-entry'),1);
 assert.equal(order('.spinner-panel'),2);
 assert.equal(order('#researchPanel'),3);
 assert.ok(order('.hotstepper-panel')>order('#researchPanel'));
});
test('standalone reading order keeps word bank, reels and results together before soundtrack',()=>{
 const positions=['class="oracle-panel research-entry"','class="oracle-panel spinner-panel"','id="researchPanel"','class="oracle-panel hotstepper-panel"'].map(x=>html.indexOf(x));
 assert.ok(positions.every(x=>x>=0));
 assert.ok(positions.every((x,i)=>i===0||x>positions[i-1]));
});

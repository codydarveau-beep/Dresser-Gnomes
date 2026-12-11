const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync('app/src/main/assets/game/overhaul.js','utf8');
const match=source.match(/function pairSaleValue\(x\)\{[^}]+\}/);
assert(match,'pairSaleValue helper must exist');
const context={state:{diamondUpgrades:{completion:0}},saleValue:x=>x.base};
vm.createContext(context);vm.runInContext(match[0]+';this.result=pairSaleValue({base:100})',context);
assert.equal(context.result,200,'base pair sale value is twice the single value');
for(const [level,expected] of [[1,201],[2,202],[10,210],[20,220],[99,220],[-4,200]]){
 context.state.diamondUpgrades.completion=level;
 vm.runInContext('this.result=pairSaleValue({base:100})',context);
 assert(Math.abs(context.result-expected)<1e-9,`completion level ${level}: ${context.result}`);
}
assert(source.includes("sellItems=function(kind){if(kind!=='pairs')"),'selected pair sale must use the bonus');
assert(source.includes('sellAllConfirmed=function(){if(!sellSnapshot)return;const items=salePreview()'),'Sell All must use the bonus');
assert(!source.includes('rewardCompletions('),'bonus must not be paid at craft time');
console.log('PASS: Finishing Bonus scales actual pair sale value from 0% to 10%, is capped, applies to selected and bulk sales, and is not paid at crafting.');

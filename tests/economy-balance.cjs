const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..', 'app', 'src', 'main', 'assets', 'game');

const expansion = fs.readFileSync(path.join(root, 'expansion.js'), 'utf8');
const diamondSource = fs.readFileSync(path.join(root, 'diamonds.js'), 'utf8');
const prices = expansion.match(/DRAWER_PRICES=\[([^\]]+)\]/);
assert.ok(prices, 'drawer prices are declared');
assert.deepEqual(prices[1].split(',').map(Number), [0, 350, 6000, 45000, 250000]);

const curves = diamondSource.match(/const DIAMOND_UPGRADES=\{([^;]+)\};/);
assert.ok(curves, 'diamond upgrade curves are declared');
const sandbox = {};
vm.runInNewContext(`const DIAMOND_UPGRADES={${curves[1]}}; this.costs=Object.fromEntries(Object.entries(DIAMOND_UPGRADES).map(([k,u])=>[k,Array.from({length:u.max},(_,i)=>Math.ceil(u.base*Math.pow(u.growth,i))).reduce((a,b)=>a+b,0)]));`, sandbox);
assert.equal(Object.values(sandbox.costs).reduce((a,b)=>a+b,0), 7014);
assert.ok(sandbox.costs.coins < 16724, 'coin upgrade total is materially cheaper than the previous curve');

const helper = expansion.match(/function matchingPlanePrize\(\)\{[^\n]*\}/);
assert.ok(helper, 'matching plane prize helper exists');
const context = { state: { stage: 3, singles: [
  { stage: 3, tier: 2, color: 1, pattern: 0 },
  { stage: 3, tier: 4, color: 3, pattern: 0 }
] }, Math: Object.assign(Object.create(Math), { random: () => 0.1 }) };
vm.runInNewContext(helper[0] + '; this.result=matchingPlanePrize();', context);
assert.deepEqual(JSON.parse(JSON.stringify(context.result)), { stage: 3, tier: 2, color: 1, pattern: 0 });
context.state.singles = [];
vm.runInNewContext(helper[0] + '; this.result=matchingPlanePrize();', context);
assert.equal(context.result, null, 'no loose inventory means no unusable clothing prize');


const capacityFunctions = ['gnomeCapacityLevel', 'gnomeReserveCapacity', 'gnomeCapacityPrice', 'buyGnomeCapacity'].map(name => {
  const match = expansion.match(new RegExp(`function ${name}\\(\\)\\{[^\\n]*\\}`));
  assert.ok(match, `${name} exists`);
  return match[0];
}).join('\n');
const capacityContext = { state: { meta: {}, coins: 1000000 }, cost: x => x, save() {}, sound() {}, render() {} };
vm.runInNewContext(capacityFunctions + '; this.before=gnomeReserveCapacity(); this.price=gnomeCapacityPrice(); this.bought=buyGnomeCapacity(); this.after=gnomeReserveCapacity();', capacityContext);
assert.equal(capacityContext.before, 10);
assert.equal(capacityContext.price, 2500);
assert.equal(capacityContext.bought, true);
assert.equal(capacityContext.after, 12);
assert.equal(capacityContext.state.coins, 997500);
capacityContext.state.meta.gnomeCapacityLevel = 10;
vm.runInNewContext(capacityFunctions + '; this.maxed=buyGnomeCapacity(); this.capacity=gnomeReserveCapacity();', capacityContext);
assert.equal(capacityContext.maxed, false);
assert.equal(capacityContext.capacity, 30);

console.log('Economy balance tests passed.');

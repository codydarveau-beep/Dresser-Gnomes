const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync(require('path').join(__dirname,'../app/src/main/assets/game/game.js'),'utf8');
const declaration=source.match(/function awardPairDiamonds\(x\)\{[^}]+\}/)?.[0];
assert(declaration,'awardPairDiamonds must exist');
const context={state:{diamonds:0},Number,Math};
vm.createContext(context);vm.runInContext(declaration,context);
for(let tier=0;tier<=6;tier++){
  const before=context.state.diamonds;
  context.awardPairDiamonds({tier});
  assert.equal(context.state.diamonds-before,tier+1,`tier ${tier} should award ${tier+1}`);
}
const before=context.state.diamonds;
for(const tier of [-1,7,NaN,'2',null])context.awardPairDiamonds({tier});
assert.equal(context.state.diamonds,before,'invalid tiers must not award diamonds');
console.log('PASS: Common through Ultra Supreme award 1–7 diamonds; invalid tiers award none.');

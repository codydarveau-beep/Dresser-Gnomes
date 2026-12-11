const {JSDOM}=require('jsdom'),fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.join(__dirname,'../app/src/main/assets/game'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const dom=new JSDOM(html.replace(/<script[^>]*src="[^"]+"[^>]*><\/script>/g,''),{url:'https://game.test',runScripts:'dangerously',pretendToBeVisual:true});
const w=dom.window,doc=w.document,errors=[];w.addEventListener('error',e=>errors.push(e.error));w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};w.scrollTo=()=>{};
for(const m of html.matchAll(/<script src="([^"]+)"/g))vm.runInContext(fs.readFileSync(path.join(root,m[1]),'utf8'),dom.getInternalVMContext(),{filename:m[1]});
const run=s=>vm.runInContext(s,dom.getInternalVMContext());
run('ProfessorTour.stop()');
assert(doc.querySelector('#merge-all-button'),'single master Merge All control is installed');
const mergeStyles=doc.querySelector('#release-046-style').textContent;
assert(mergeStyles.includes('position:absolute;right:10px;bottom:8px'),'Merge All is anchored at the bottom right');
assert(mergeStyles.includes('width:64px;height:64px;min-height:64px')&&mergeStyles.includes('border-radius:50%'),'Merge All is a round floating control');
assert(mergeStyles.includes('body.destination-open>header,body.destination-open>nav,body.destination-open>main>.hero{display:none!important}'),'full-screen destinations hide the persistent workshop shell');
assert(mergeStyles.includes('body.destination-open>main{width:100%;max-width:none;height:100dvh!important'),'full-screen destinations take over the viewport');
assert(mergeStyles.includes('body.destination-open>main>.page.show:not(#workshop){display:flex;flex:1 1 0;height:0;min-height:0'),'Orders and Gnome pages fill the dedicated viewport');
assert(mergeStyles.includes('body.destination-open>main>#workshop{display:none!important}'),'the ID-specific workshop display rule cannot keep the workshop visible over a destination');
assert(mergeStyles.includes('body.destination-open>main>.page.show:not(#workshop){display:flex;flex:1 1 0'),'only a non-workshop destination fills the viewport');
assert.equal(doc.querySelectorAll('.bulk-merge').length,2,'category-specific Merge All controls remain alongside the universal control');
for(const [kind,primaryId,sellId] of [['singles','pairbtn','sellbtn'],['pairs','fusebtn','sellpairbtn']]){
 const actions=doc.querySelector('#'+kind).parentElement.querySelector('.actions');
 assert(actions.querySelector('.merge-actions')?.contains(doc.getElementById(primaryId)),'primary merge action is grouped separately');
 assert(actions.querySelector('.merge-actions')?.contains(actions.querySelector('.bulk-merge')),'category Merge All is grouped with its matching merge action');
 assert(actions.querySelector('.sell-actions')?.contains(doc.getElementById(sellId)),'selected sale/throw-away action is grouped separately');
 assert(actions.querySelector('.sell-actions')?.contains(actions.querySelector('.bulk-sell')),'Sell All is grouped with the selected sale action');
}
assert(mergeStyles.includes('body.destination-open>header,body.destination-open>nav,body.destination-open>main>.hero{display:none!important}'),'full-screen destinations hide the workshop shell');
assert(mergeStyles.includes('body.destination-open>main>.page.show:not(#workshop){display:flex;flex:1 1 0;height:0;min-height:0'),'Orders and Gnome pages fill the dedicated viewport');
run(`state=fresh();ensureWorld();state.singleCap=45;state.pairCap=20;state.singles=[{id:'cat-a',stage:0,tier:0,color:0,pattern:0},{id:'cat-b',stage:0,tier:0,color:0,pattern:0}];state.pairs=[];render();`);
doc.querySelector('#singles').parentElement.querySelector('.bulk-merge').click();assert.equal(run('state.singles.length'),0,'loose-item Merge All only pairs loose items');assert.equal(run('state.pairs.length'),1);
run(`state.pairs=[{id:'cat-p1',stage:0,tier:1,color:1,pattern:0},{id:'cat-p2',stage:0,tier:1,color:1,pattern:0}];state.singles=[];render();`);
doc.querySelector('#pairs').parentElement.querySelector('.bulk-merge').click();assert.equal(run('state.pairs.length'),0,'pair Merge All only upgrades finished pairs');assert.equal(run('state.singles.length'),1);
run(`state=fresh();ensureWorld();state.singleCap=45;state.pairCap=20;
state.singles=[{id:'loose-a',stage:0,tier:0,color:0,pattern:0},{id:'loose-b',stage:0,tier:0,color:0,pattern:0}];
state.pairs=[{id:'pair-a',stage:0,tier:1,color:1,pattern:0},{id:'pair-b',stage:0,tier:1,color:1,pattern:0}];render();`);
assert(!doc.querySelector('#merge-all-button').disabled);
doc.querySelector('#merge-all-button').click();
assert.equal(run('state.pairs.length'),1,'loose items were paired');
assert.equal(run('state.pairs[0].tier'),0);
assert.equal(run('state.singles.length'),1,'matching stored pairs were upgraded');
assert.equal(run('state.singles[0].tier'),2);

run(`state.singles=[{id:'drag-a',stage:0,tier:1,color:0,pattern:0},{id:'drag-b',stage:0,tier:1,color:1,pattern:0}];state.pairs=[];selected={singles:[],pairs:[]};render();`);
const first=doc.querySelector('#singles .slot.filled'),second=doc.querySelectorAll('#singles .slot')[1];
doc.elementFromPoint=()=>second;
function pointer(type,target,x,y){const e=new w.Event(type,{bubbles:true,cancelable:true});Object.defineProperties(e,{isPrimary:{value:true},button:{value:0},pointerId:{value:1},pointerType:{value:'mouse'},clientX:{value:x},clientY:{value:y}});target.dispatchEvent(e);}
pointer('pointerdown',first,10,10);pointer('pointermove',first,35,10);pointer('pointerup',first,35,10);
assert.equal(run('state.singles[0].id'),'drag-b','dragging onto a slot reorders the array');
assert.equal(run('state.singles[1].id'),'drag-a');

run(`const savedRandom1=Math.random;Math.random=()=>0.999;const purple=item(1);const purpleOrder=(state.drawers[0].quality=35,newOrder());state.meta.order=purpleOrder;Math.random=savedRandom1;window.__purpleCheck={item:purple,order:purpleOrder};`);
assert.equal(run('window.__purpleCheck.item.color'),4,'purple can be generated');
assert.equal(run('window.__purpleCheck.order.color'),4,'purple orders can be generated');
assert.equal(run("orderColour.call(null)"),'purple');
run(`const savedRandom2=Math.random;Math.random=()=>0.999;window.__mythical=item(5);Math.random=savedRandom2;`);
assert.equal(run('window.__mythical.pattern'),4);
assert.equal(run("same({stage:0,tier:5,color:0,pattern:0},{stage:0,tier:5,color:0,pattern:1})"),false);
assert(run("art({id:'myth-a',stage:0,tier:5,color:0,pattern:0})!==art({id:'myth-b',stage:0,tier:5,color:0,pattern:1})"));
assert.deepEqual(Array.from(run('qualityOdds(35)')).map(x=>Math.round(x*100)),[5,5,5,10,10,65]);

run(`state=fresh();ensureWorld();state.singles=[];state.pairs=[];state.meta.order.packed=[];state.rebirthPacked=[];
for(let p=0;p<5;p++){state.pairs.push({id:'myth-pair-'+p,stage:0,tier:5,color:0,pattern:p});for(let n=0;n<3;n++)state.singles.push({id:'myth-single-'+p+'-'+n,stage:0,tier:5,color:0,pattern:p});}
`);
assert.deepEqual(Array.from(run('mythicalCopyCounts()')),[5,5,5,5,5]);
assert.equal(run('mythicalRebirthReady()'),true);
run('state.singles.pop()');
assert.equal(run('mythicalRebirthReady()'),false,'rebirth requires five copies of every design');

run(`state=fresh();ensureWorld();state.singles=[];const offer={id:'departing-offer',stage:0,tier:1,color:4,pattern:0};state.drawers[0].offer=offer;state.drawers[0].gnomeId=0;state.drawers[0].offerExpiresAt=Date.now()-1;state.drawers[0].due=Date.now()-1000;const did=expireGnomeOffers(Date.now());render();window.__departureId=state.meta.departures[0]?.uid;`);
assert.equal(run('state.drawers[0].offer'),null,'expired visitor frees the drawer');
assert.equal(run('state.meta.departures.length'),1,'expired visitor waits in the five-second departure line');
assert(doc.querySelector('#departure-line .departing-visitor'));
assert.equal(run("collectDeparting(window.__departureId)"),true);
assert.equal(run('state.meta.departures.length'),0);
assert.equal(run('state.singles.length'),1);

run("page('orders');");assert.equal(run('tab'),'orders');assert(doc.body.classList.contains('destination-open'),'Orders navigation activates its dedicated full-screen mode');assert(!doc.querySelector('#workshop').classList.contains('show'),'the workshop is hidden while Orders is open');run("page('orders');");assert.equal(run('tab'),'workshop');assert(!doc.body.classList.contains('destination-open'),'returning to the workshop restores the normal app shell');
run("page('scrapbook');");assert.equal(run('tab'),'scrapbook');assert(doc.body.classList.contains('destination-open'),'Gnomedex also opens in full-screen mode');run("page('scrapbook');");assert.equal(run('tab'),'workshop');
run("page('playground');");assert.equal(run('tab'),'playground');assert(doc.body.classList.contains('destination-open'),'Gnome Playground opens in full-screen mode');run("page('playground');");assert.equal(run('tab'),'workshop');
run("openGameSheet('rebirth');");assert.equal(run('activeSheet'),'rebirth');run("openGameSheet('rebirth');");assert.equal(run('activeSheet'),null);
assert.equal(errors.length,0,errors.map(e=>e?.stack).join('\\n'));
console.log('PASS: master merge across both inventories, drag reorder, purple items/orders, five Mythical designs and rebirth threshold, five-second gnome departure queue, and repeat-to-close navigation.');
dom.window.close();

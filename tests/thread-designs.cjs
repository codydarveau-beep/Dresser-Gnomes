const fs=require('fs'),vm=require('vm'),assert=require('assert');
const path=require('path'),assets=path.join(__dirname,'../app/src/main/assets/game');let random=0,now=1000000;const math=Object.create(Math);math.random=()=>random;
const el={close(){},style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},setAttribute(){},querySelector(){return el},querySelectorAll(){return []}};
const c={console,Math:math,Date:class extends Date{static now(){return now}},crypto:require('crypto').webcrypto,localStorage:{getItem:()=>null,setItem(){}},document:{addEventListener(){},getElementById:()=>el,querySelector:()=>el,querySelectorAll:()=>[]},setTimeout(){},clearTimeout(){},WorkshopStore:{ids:{},has:()=>false},receiveWorkshopStore(){},window:null};c.window=c;vm.createContext(c);const run=s=>vm.runInContext(s,c),read=n=>fs.readFileSync(path.join(assets,n),'utf8');
const game=read('game.js');run(game.split("fabricText(document.querySelector('h1'),true);")[0]);run(game.slice(game.indexOf('function promotePair(')));run('render=()=>{};sound=()=>{};notify=()=>{};validArchived=()=>true;ensureWorld=()=>{state.meta??={};};protectFinalDesign=()=>{};settingsSheet=()=>"";let activeSheet=null;');
const co=read('commerce.js');run(co.slice(co.indexOf('function mergeAll(kind)'),co.indexOf('let sellSnapshot')));const ex=read('expansion.js');run(ex.slice(0,ex.indexOf('// Build the fixed screen once.')));run('render=()=>{};state=fresh();migrateRules();');

let saved=null;const nodes={modal:{open:false,html:'',addEventListener(){},close(){this.open=false;}},'reset-confirm-phrase':{value:''},'reset-final-button':{disabled:true},'reset-error':{hidden:true,textContent:''}};
c.document.getElementById=id=>nodes[id]||el;
c.localStorage.setItem=(k,v)=>{saved=v;};
run(`const CUSTOMER_NAMES=['Ada'];let scrapbookFilter='met',wardrobeFilter='all';ensureWorld=()=>{state.meta??={};state.meta.seen??={};state.meta.catalogue??={};state.meta.outfit??={};state.meta.ordersCompleted??=0;state.meta.order??=newOrder();};settingsSheet=()=>'';clearOrderDrag=()=>{};page=()=>{};closeGameSheet=()=>{};openModal=html=>{$('modal').html=html;$('modal').open=true;};`);

let thread=false;c.WorkshopStore.has=k=>k==='thread'&&thread;
run('state=fresh();state.boostUntil=0;');
for(let t=0;t<6;t++)for(let j=0;j<20;j++){random=j/20;const x=run(`item(${t})`);assert.equal(x.pattern,0);}
for(const t of [3,4]){assert(run(`same({tier:${t},color:2,pattern:0},{tier:${t},color:2,pattern:1})`));assert(!run(`same({tier:${t},color:2,pattern:0},{tier:${t},color:1,pattern:0})`));assert.equal(run(`art({id:'test',tier:${t},color:1,pattern:0})`).replace(/cloth-\d+/g,'cloth'),run(`art({id:'test',tier:${t},color:1,pattern:1})`).replace(/cloth-\d+/g,'cloth').replace('design-'+t+'-1','design-'+t+'-0'));}
thread=true;assert.equal(run('rarityBonus()'),0);assert.equal(run('JSON.stringify(effectiveQualityOdds({quality:0}))'),'[1,0,0,0,0,0]');
let promoted=0;for(let j=0;j<1000;j++){random=j/1000;const x=run("threadPickup({id:'x',stage:0,tier:2,color:3,pattern:0})");if(x.tier===3){promoted++;assert.equal(x.color,3);assert.equal(x.id,'x');}}
assert.equal(promoted,50);random=0;assert.equal(run("threadPickup({id:'x',tier:5,color:1,pattern:0}).tier"),5);
thread=false;assert.equal(run("threadPickup({id:'x',tier:2,color:1,pattern:0}).tier"),2);
thread=true;run("state=fresh();state.singleCap=5;state.singles=Array.from({length:5},(_,i)=>({id:''+i,tier:0,color:0,pattern:0}));state.drawers[0].offer={id:'off',stage:0,tier:2,color:1,pattern:0};state.drawers[0].offerExpiresAt=Date.now()+15000;");assert.equal(run('collectOne(0,true)'),false);assert.equal(run('state.drawers[0].offer.tier'),2);run('state.singles=[];collectOne(0,true)');assert.equal(run('state.singles[0].tier'),3);
// Robot waits exactly one second, excludes bobbins, and manual collection is immediate.
run("collectOne=(i)=>{state.drawers[i].offer=null;return true;};state.drawers=[{offer:{tier:0},offeredAt:Date.now()-999}];collectAll(true)");assert(run('!!state.drawers[0].offer'));now++;run('collectAll(true)');assert(!run('state.drawers[0].offer'));
run("state.drawers=[{offer:{kind:'sewing'},offeredAt:Date.now()-5000}];collectAll(true)");assert(run('!!state.drawers[0].offer'));run('collectAll(false)');assert(!run('state.drawers[0].offer'));
console.log('PASS: single colour designs and legacy matching, exact 5% pickup promotion, unchanged drawer odds, full inventory, Mythical cap, one-second robot collection.');

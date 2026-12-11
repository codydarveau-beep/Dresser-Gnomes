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

let policy='keep';c.document.querySelector=()=>({value:policy});
run("state.singles=[{id:'common',tier:0},{id:'ultra',tier:6}];selected.singles=[];");
const initial=run('JSON.stringify(state.singles)');run("confirmSellAll('singles')");assert(nodes.modal.html.includes('Are you sure?!'));assert(nodes.modal.html.includes('Keep Ultra Supremes'));assert.equal(run('JSON.stringify(state.singles)'),initial);
run("discardSnapshot=null;$('modal').close()");assert.equal(run('JSON.stringify(state.singles)'),initial);
run("confirmSellAll('singles');state.singles.push({id:'new',tier:0});discardAllConfirmed()");assert.equal(run('state.singles.map(x=>x.id).join()'),'ultra,new');
policy='all';run("confirmSellAll('singles');discardAllConfirmed()");assert.equal(run('state.singles.length'),0);run('discardAllConfirmed()');assert.equal(run('state.singles.length'),0);
policy='keep';run("state.singles=[{id:'ultra',tier:6}];confirmSellAll('singles')");assert(el.disabled);run('discardAllConfirmed()');assert.equal(run('state.singles.length'),1);
console.log('PASS: Throw All confirmation, cancellation, default Ultra Supreme protection, include-all, new arrivals and repeated confirmation.');

/* Dresser Gnomes 0.4.6 feature batch. Loaded after the legacy modules so the new rules are authoritative. */
const MYTHICAL_DESIGNS=['Cats','Fried eggs','Flames','90s jazz','Moustaches'];
const CLOTHING_COLOURS=['red','blue','green','yellow','purple'];
const CLOTHING_COLOUR_HEX=['#d5574e','#4a83c4','#559366','#e4bd43','#9862c8'];

item=function(t){
  return {id:crypto.randomUUID(),stage:state.stage,tier:t,color:t===0?Math.floor(Math.random()*2):Math.floor(Math.random()*5),pattern:t>=5?Math.floor(Math.random()*5):0};
};
same=function(a,b){
  if(!a||!b||(a.stage??state.stage)!==(b.stage??state.stage)||a.tier!==b.tier)return false;
  if(a.tier===6)return a.pattern===b.pattern;
  if(a.tier===5)return a.color===b.color&&a.pattern===b.pattern;
  return a.color===b.color;
};
label=function(x){
  if(x.tier===6)return themes[x.pattern]+' ultra supreme';
  const colour=x.tier===0?['black','white'][x.color]:CLOTHING_COLOURS[x.color];
  const design=x.tier===5?' '+MYTHICAL_DESIGNS[x.pattern]:'';
  return tiers[x.tier]+design+' '+colour+' '+stages[x.stage??state.stage].toLowerCase()+(x.tier===3?' with diagonals':x.tier===4?' with stars':'');
};
const artBefore046=art;
art=function(x){
  let svg=artBefore046(x);
  const stage=x.stage??state.stage;
  let detail='';
  if(x.tier===5){
    const motifs=[
      '<path d="M23 31L24 23L31 27Q37 23 43 27L50 23L51 32Q51 49 37 51Q23 49 23 31Z" fill="#f8d9a6" stroke="#60465a" stroke-width="2"/><circle cx="32" cy="36" r="2" fill="#43384a"/><circle cx="42" cy="36" r="2" fill="#43384a"/><path d="M34 42Q37 45 40 42" stroke="#8e5962" stroke-width="1.7" fill="none"/>',
      '<ellipse cx="37" cy="39" rx="15" ry="12" fill="#fff9e8" stroke="#b18c65" stroke-width="2"/><ellipse cx="37" cy="39" rx="7" ry="6" fill="#f5bd42" stroke="#d99a2d" stroke-width="1.4"/>',
      '<path d="M37 18Q24 32 31 39Q22 49 37 55Q54 49 44 36Q43 30 49 25Q40 28 37 18Z" fill="#f06b3c" stroke="#9e4c42" stroke-width="1.5"/><path d="M37 34Q31 42 37 49Q45 43 40 36Z" fill="#ffd65a"/>',
      '<path d="M27 31V45Q27 50 22 50Q16 50 18 45Q20 41 25 43V28L42 24V41Q42 46 37 46Q31 46 33 41Q35 37 40 39V28Z" fill="#f7e8a0" stroke="#58466c" stroke-width="1.5"/><path d="M23 54H51" stroke="#58466c" stroke-width="2" stroke-linecap="round"/>',
      '<path d="M37 39Q29 28 23 35Q17 43 12 38Q17 53 32 46Q37 43 42 46Q57 53 62 38Q55 43 51 35Q45 28 37 39Z" fill="#493b35" stroke="#f0d59a" stroke-width="1.2"/>'
    ][Math.max(0,Math.min(4,x.pattern||0))];
    detail='<g class="mythical-motif">'+motifs+'</g>';
  }
  if(stage===5){
    detail+='<g class="garment-detail sweat-detail" fill="none" stroke="#fff3d8" stroke-width="1.8" stroke-linecap="round"><path d="M24 14H51M31 14V20M44 14V20M21 61Q37 66 54 61"/><path d="M32 17L30 24M42 17L44 24" stroke="#5a4a55"/></g>';
  }else if(stage===6){
    detail+='<g class="garment-detail denim-detail" fill="none" stroke="#f5d9a5" stroke-width="1.5"><path d="M20 15H55M27 12V19M35 12V19M43 12V19M51 12V19M37 18V31M37 31L33 35"/><path d="M22 26L31 29L29 39L19 36ZM52 26L43 29L45 39L55 36Z"/><circle cx="37" cy="22" r="1.5" fill="#e5b66b" stroke="none"/></g>';
  }
  if(detail)svg=svg.replace('</g></svg>',detail+'</g></svg>');
  return svg;
};
appearanceKey=function(x){return [x.stage??state.stage,x.tier,x.tier===6?0:x.color,x.tier>=5?x.pattern:0].join('-');};
validArchived=function(x){return !!x&&Number.isInteger(x.stage)&&x.stage>=0&&x.stage<18&&Number.isInteger(x.tier)&&x.tier>=0&&x.tier<7&&Number.isInteger(x.color)&&x.color>=0&&x.color<(x.tier===0?2:5)&&Number.isInteger(x.pattern)&&x.pattern>=0&&x.pattern<(x.tier>=5?5:2);};
newOrder=function(){
  const maxQuality=Math.max(0,...state.drawers.map(d=>d.quality)),maxTier=Math.min(5,Math.floor(maxQuality/5)),tier=Math.floor(Math.random()*(maxTier+1)),palette=tier===0?0:1,count=Math.min(4,2+Math.floor(state.stage/6));
  return {stage:state.stage,tier,palette,color:Math.floor(Math.random()*(palette?5:2)),count,customer:Math.floor(Math.random()*CUSTOMER_NAMES.length),id:crypto.randomUUID()};
};
orderColour=function(){const o=state.meta.order;return (o.tier===0||o.palette===0?['black','white']:CLOTHING_COLOURS)[o.color];};
const ensureWorldBefore046=ensureWorld;
ensureWorld=function(){
  ensureWorldBefore046();
  if(!Array.isArray(state.meta.departures))state.meta.departures=[];
  state.meta.departures=state.meta.departures.filter(x=>x&&typeof x.uid==='string'&&x.offer&&validArchived(x.offer)&&Number.isInteger(x.gnomeId)&&x.gnomeId>=0&&x.gnomeId<405&&Number.isFinite(x.expiresAt)).slice(-12);
  for(const x of [...state.singles,...state.pairs,...(state.meta.order?.packed||[]).filter(Boolean),...(state.meta.prizes||[])])if(x&&x.tier===5){x.pattern=Number.isInteger(x.pattern)&&x.pattern>=0&&x.pattern<5?x.pattern:stableDesign(x.id);archiveItem(x);}
};
function stableDesign(id){let h=0;for(const ch of String(id||''))h=(h*31+ch.charCodeAt(0))>>>0;return h%5;}
const qualityOddsBefore046=qualityOdds;
qualityOdds=function(level){
  const odds=qualityOddsBefore046(level);
  if(Math.floor(Number(level)||0)>=35)return [.05,.05,.05,.10,.10,.65];
  return odds;
};

/* The rebirth collection now counts five copies of each of the five Mythical designs. */
function mythicalCopyCounts(){
  const counts=[0,0,0,0,0];
  const add=(x,quantity)=>{if(!x||!Number.isInteger(x.pattern))return;if(x.tier===5&&x.pattern>=0&&x.pattern<5)counts[x.pattern]+=quantity;else if(x.tier===6&&x.pattern>=0&&x.pattern<5)counts[x.pattern]+=quantity*4;};
  state.singles.forEach(x=>add(x,1));
  state.pairs.forEach(x=>add(x,2));
  (state.meta?.order?.packed||[]).filter(Boolean).forEach(x=>add(x,2));
  (state.rebirthPacked||[]).filter(Boolean).forEach(x=>add(x,2));
  return counts;
}
function mythicalRebirthReady(){return mythicalCopyCounts().every(n=>n>=5);}
rebirthSheet=function(){
  ensureWorld();
  const counts=mythicalCopyCounts(),total=counts.reduce((a,b)=>a+Math.min(5,b),0);
  return '<p class="tiny-note">Collect five copies of every Mythical design. A finished pair counts as two copies; a legacy Ultra Supreme counts as four.</p><div class="rebirth-deposits">'+MYTHICAL_DESIGNS.map((name,i)=>'<section class="rebirth-deposit '+(counts[i]>=5?'packed':'')+'"><b>'+name+'</b><small>'+Math.min(5,counts[i])+'/5 copies</small><div class="mythical-progress"><i style="width:'+Math.min(100,counts[i]*20)+'%"></i></div></section>').join('')+'</div><p class="tiny-note">'+total+'/25 Mythical copies collected · '+counts.filter(n=>n>=5).length+'/5 designs complete</p><button class="rebirth-go" '+(mythicalRebirthReady()?'':'disabled')+' onclick="rebirthMenu()"> '+(state.stage===17?'Super Rebirth':'Rebirth to '+stages[state.stage+1])+' </button><p class="tiny-note">Coins, clothing, diamonds and drawer upgrades reset. Your gnomes, jars, discoveries and permanent purchases stay.</p>';
};
rebirthMenu=function(){
  if(!mythicalRebirthReady())return;
  const next=state.stage===17?'Super Rebirth':'Rebirth to '+stages[state.stage+1];
  openModal('<h2>A wardrobe worth remembering.</h2><p>You have collected five copies of all five Mythical designs. Rebirth will reset your coins, clothing, diamonds and drawer upgrades while preserving your gnomes, jars and permanent purchases.</p><button onclick="doRebirth()">'+next+'</button>');
};
doRebirth=function(){
  if(!mythicalRebirthReady())return;
  const meta=state.meta,was=boosted(),next=(state.stage+1)%18,mega=state.mega+(state.stage===17?1:0);
  meta.departures=[];
  meta.jars=(Number.isSafeInteger(meta.jars)?meta.jars:0)+5;
  state={...fresh(),stage:next,mega,meta,tutorialStatus:state.tutorialStatus||'done',tutorialStep:state.tutorialStep};
  state.drawers.forEach(d=>{d.productionDuration=interval(d);d.due=Date.now()+d.productionDuration;});
  if(!was&&Math.random()<.01)toolOffer(state.drawers[0]);
  selected={singles:[],pairs:[]};jarArmed=false;plane=null;if(planeNode)planeNode.remove();
  meta.nextPlaneAt=Date.now()+180000+Math.random()*120000;
  $('modal').close();closeGameSheet();sound('rebirth');render();notify('A fresh chapter, and five jars for new friends.');
};

/* One master control alternates between loose-item pairing and pair promotion until no legal move remains. */
function findMergePair(list,allowUltra=false){
  const ordered=[...list].filter(x=>allowUltra||x.tier<6).sort((a,b)=>b.tier-a.tier||value(b)-value(a));
  for(let i=0;i<ordered.length;i++)for(let j=i+1;j<ordered.length;j++)if(same(ordered[i],ordered[j]))return [ordered[i],ordered[j]];
  return null;
}
function canMergeAnything(){
  return (state.pairs.length<state.pairCap&&!!findMergePair(state.singles,true))||
    (state.singles.length<state.singleCap&&!!findMergePair(state.pairs,false));
}
const categoryMergeAll=mergeAll;
mergeAll=function(){
  let paired=0,upgraded=0,guard=0;
  const before=new Set(state.singles.map(x=>x.id));
  while(guard++<500){
    const loose=findMergePair(state.singles,true),finished=findMergePair(state.pairs,false);
    const canPair=!!loose&&state.pairs.length<state.pairCap;
    const canUpgrade=!!finished&&state.singles.length<state.singleCap;
    if(!canPair&&!canUpgrade)break;
    const promoteFirst=canUpgrade&&(!canPair||state.singles.length>=state.singleCap||state.pairs.length>=state.pairCap||(finished[0].tier>=loose[0].tier));
    if(promoteFirst){
      const ids=new Set(finished.map(x=>x.id));
      state.pairs=state.pairs.filter(x=>!ids.has(x.id));
      state.singles.push(promotePair(finished[0]));upgraded++;
    }else{
      const ids=new Set(loose.map(x=>x.id));
      state.singles=state.singles.filter(x=>!ids.has(x.id));
      const made={...loose[0],id:crypto.randomUUID()};
      state.pairs.push(made);awardPairDiamonds(made);paired++;
    }
  }
  selected={singles:[],pairs:[]};
  if(upgraded)protectFinalDesign(before);
  if(paired||upgraded){sound('fuse');notify('Merge All completed '+paired+' pairs and '+upgraded+' upgrades.');}
  else notify('No merges are ready, or storage is full.');
  render();
};
function masterMergeMarkup(){
  const host=$('workshop');if(!host)return;
  let bar=$('merge-all-bar');
  if(!bar){bar=document.createElement('div');bar.id='merge-all-bar';bar.className='merge-all-bar';bar.innerHTML='<button id="merge-all-button" type="button"><span aria-hidden="true">✦</span> Merge All <small>Pair loose items and upgrade matching pairs</small></button>';host.appendChild(bar);$('merge-all-button').addEventListener('click',()=>mergeAll());}
  const button=$('merge-all-button');if(button)button.disabled=!canMergeAnything();
}
const installBulkButtonsBefore046=installBulkButtons;
installBulkButtons=function(){
  installBulkButtonsBefore046();
  for(const kind of ['singles','pairs']){
    const actions=$(kind).parentElement.querySelector('.actions');
    if(!actions.querySelector('.bulk-merge')){const button=document.createElement('button');button.className='bulk-merge';button.textContent='Merge all';button.setAttribute('aria-label','Merge all '+(kind==='singles'?'loose items':'pairs or finished pieces'));actions.appendChild(button);}
    if(!actions.querySelector('.bulk-sell')){const button=document.createElement('button');button.className='bulk-sell sell';button.textContent='Sell all';button.setAttribute('aria-label','Sell all '+(kind==='singles'?'loose items':'pairs or finished pieces'));actions.appendChild(button);}
    const mergeButton=actions.querySelector('.bulk-merge'),sellButton=actions.querySelector('.bulk-sell');
    mergeButton.onclick=()=>categoryMergeAll(kind);sellButton.onclick=()=>confirmSellAll(kind);sellButton.textContent=kind==='singles'?'Throw all':'Sell all';sellButton.setAttribute('aria-label',kind==='singles'?'Throw away all loose items':'Sell all pairs or finished pieces');sellButton.disabled=!state[kind].length;
    const primary=actions.querySelector(kind==='singles'?'#pairbtn':'#fusebtn'),selectedSell=actions.querySelector(kind==='singles'?'#sellbtn':'#sellpairbtn');
    if(primary&&selectedSell){let mergeGroup=actions.querySelector('.merge-actions'),sellGroup=actions.querySelector('.sell-actions');if(!mergeGroup){mergeGroup=document.createElement('div');mergeGroup.className='action-group merge-actions';sellGroup=document.createElement('div');sellGroup.className='action-group sell-actions';actions.append(mergeGroup,sellGroup);}mergeGroup.append(primary,mergeButton);sellGroup.append(selectedSell,sellButton);}
  }
  masterMergeMarkup();
};
function tagInventorySlots(){
  for(const kind of ['singles','pairs']){
    const host=$(kind);if(!host)continue;
    [...host.children].forEach((node,index)=>{if(!node.classList.contains('slot'))return;node.dataset.inventoryKind=kind;node.dataset.inventoryIndex=String(index);node.title='Drag to rearrange';});
  }
}
let inventoryDrag=null,inventoryGhost=null,inventorySuppressClickUntil=0;
document.addEventListener('pointerdown',e=>{
  const node=e.target.closest('#singles .slot,#pairs .slot');
  if(!node||!node.dataset.inventoryKind||!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0))return;
  inventoryDrag={kind:node.dataset.inventoryKind,index:Number(node.dataset.inventoryIndex),id:state[node.dataset.inventoryKind][Number(node.dataset.inventoryIndex)]?.id||null,x:e.clientX,y:e.clientY,pointer:e.pointerId};
});
document.addEventListener('pointermove',e=>{
  const d=inventoryDrag;if(!d||d.pointer!==e.pointerId||Math.hypot(e.clientX-d.x,e.clientY-d.y)<8)return;
  const source=state[d.kind].find(x=>x.id===d.id);if(!source)return;
  if(!inventoryGhost){inventoryGhost=document.createElement('div');inventoryGhost.className='inventory-drag-ghost';inventoryGhost.innerHTML=d.kind==='pairs'?pairArt(source):art(source);document.body.appendChild(inventoryGhost);}
  e.preventDefault();inventoryGhost.style.left=e.clientX+'px';inventoryGhost.style.top=e.clientY+'px';
  document.querySelectorAll('.inventory-drop-target').forEach(x=>x.classList.remove('inventory-drop-target'));
  const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('#'+d.kind+' .slot');
  if(target)target.classList.add('inventory-drop-target');
});
function clearInventoryDrag(){inventoryGhost?.remove();inventoryGhost=null;document.querySelectorAll('.inventory-drop-target').forEach(x=>x.classList.remove('inventory-drop-target'));}
document.addEventListener('pointerup',e=>{
  const d=inventoryDrag;if(!d||d.pointer!==e.pointerId)return;
  inventoryDrag=null;
  const moved=Math.hypot(e.clientX-d.x,e.clientY-d.y)>=8;
  const target=moved?document.elementFromPoint(e.clientX,e.clientY)?.closest('#'+d.kind+' .slot'):null;
  clearInventoryDrag();
  if(!moved)return;
  inventorySuppressClickUntil=Date.now()+500;
  if(!target)return;
  const list=state[d.kind],from=list.findIndex(x=>x.id===d.id),to=Math.min(Number(target.dataset.inventoryIndex),Math.max(0,list.length-1));
  if(from<0||to<0||from===to)return;
  const [itemMoved]=list.splice(from,1);list.splice(to,0,itemMoved);selected[d.kind]=[];save();render();sound('click');
});
document.addEventListener('pointercancel',()=>{inventoryDrag=null;clearInventoryDrag();});
document.addEventListener('click',e=>{
  if(Date.now()>inventorySuppressClickUntil)return;
  if(e.target.closest('#singles .slot,#pairs .slot')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();}
},true);

/* Offers expire normally after 15 seconds. The visitor then steps out, freeing the drawer
   immediately; the loose item remains available in a five-second departure queue. */
function ensureDepartureHost(){
  let host=$('departure-line');if(host)return host;
  const room=document.querySelector('.room'),dresser=$('dresser');if(!room||!dresser)return null;
  host=document.createElement('div');host.id='departure-line';host.className='departure-line';host.hidden=true;
  dresser.insertAdjacentElement('afterend',host);return host;
}
function renderDepartures(){
  ensureWorld();const host=ensureDepartureHost();if(!host)return;
  const list=state.meta.departures||[];host.hidden=!list.length;
  host.innerHTML=list.map(x=>'<button class="departing-visitor" data-departure-id="'+x.uid+'" onclick="collectDeparting(\''+x.uid+'\')" aria-label="Collect '+label(x.offer)+' before '+Math.max(1,Math.ceil((x.expiresAt-Date.now())/1000))+' seconds"><span class="departing-art">'+gnomeArt(x.offer,x.gnomeId)+'</span><span class="departing-time" data-departure-time="'+x.uid+'">Leaving · '+Math.max(1,Math.ceil((x.expiresAt-Date.now())/1000))+'s</span></button>').join('');
}
function updateDepartureCountdown(){
  for(const node of document.querySelectorAll('[data-departure-time]')){
    const x=state.meta.departures?.find(v=>v.uid===node.dataset.departureTime);
    if(x)node.textContent='Leaving · '+Math.max(1,Math.ceil((x.expiresAt-Date.now())/1000))+'s';
  }
}
function expireGnomeOffers(now=Date.now()){
  ensureWorld();const before=state.meta.departures.length;
  state.meta.departures=state.meta.departures.filter(x=>x.expiresAt>now);let changed=state.meta.departures.length!==before;
  for(const d of state.drawers){
    if(!d.offer||d.offer.kind==='sewing'||heldDrawer(d)||now<d.offerExpiresAt)continue;
    state.meta.departures.push({uid:d.offer.id,offer:{...d.offer},gnomeId:d.gnomeId,expiresAt:now+5000});
    d.offer=null;d.gnomeId=null;d.offerExpiresAt=null;delete d.choiceMatch;
    d.productionDuration=interval(d);d.due=now+d.productionDuration;changed=true;
  }
  return changed;
}
function collectDeparting(uid){
  ensureWorld();const i=state.meta.departures.findIndex(x=>x.uid===uid);if(i<0)return false;
  const visitor=state.meta.departures[i];if(visitor.expiresAt<=Date.now()){state.meta.departures.splice(i,1);render();return false;}
  if(jarArmed){notify('A departing visitor is already leaving. Use a jar on a visitor still in a drawer.');return false;}
  if(state.singles.length>=state.singleCap){notify('Loose ends are full. Make some room before collecting.');return false;}
  state.meta.departures.splice(i,1);state.singles.push(threadPickup({...visitor.offer,id:crypto.randomUUID()}));
  sound('collect');notify('Caught the departing find just in time.');render();return true;
}
const renderBefore046=render;
render=function(){renderBefore046();tagInventorySlots();renderDepartures();masterMergeMarkup();};
const progressBefore046=progress;
progress=function(){progressBefore046();updateDepartureCountdown();masterMergeMarkup();};
const tickBefore046=tick;
tick=function(){const moved=expireGnomeOffers();tickBefore046();if(moved)render();};
const pageBefore046=page;
page=function(id,button){
  if(['orders','scrapbook','playground'].includes(id)&&tab===id)id='workshop';
  pageBefore046(id,button);
  document.body.classList.toggle('destination-open',['orders','playground','scrapbook'].includes(id));
};
function install046Styles(){
  if($('release-046-style'))return;
  const style=document.createElement('style');style.id='release-046-style';style.textContent=`
/* Orders is a separate full-screen destination, not a panel over the workshop shell. */
body.destination-open>header,body.destination-open>nav,body.destination-open>main>.hero{display:none!important}
body.destination-open>main{width:100%;max-width:none;height:100dvh!important;max-height:100dvh;margin:0;padding:max(8px,env(safe-area-inset-top)) 10px max(8px,env(safe-area-inset-bottom));overflow:hidden;display:flex;flex-direction:column}
body.destination-open>main>#workshop{display:none!important}\nbody.destination-open>main>.page:not(#workshop):not(.show){display:none!important}\nbody.destination-open>main>.page.show:not(#workshop){display:flex;flex:1 1 0;height:0;min-height:0;max-height:none;min-width:0;width:100%;max-width:none;margin:0;padding:10px 4px 18px;box-sizing:border-box;flex-direction:column;overflow-x:hidden;overflow-y:auto}
#workshop{position:relative;display:flex;flex-direction:column;gap:5px;min-height:0}
#workshop>.layout{flex:1;min-height:0;height:auto!important}
.merge-all-bar{position:absolute;right:10px;bottom:8px;z-index:30;display:flex;align-items:center;justify-content:center;padding:0}
#merge-all-button{width:64px;height:64px;min-height:64px;padding:4px;border-radius:50%;background:linear-gradient(145deg,#68439a,#a34d9b 65%,#c46d91);box-shadow:0 3px 0 #47285f,0 5px 12px #39234b55;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;font-size:11px;line-height:1.05}
#merge-all-button>span{font-size:23px;line-height:25px}
#merge-all-button small{display:none}
#merge-all-button:disabled{filter:grayscale(.65);opacity:.55}
.quest .relics{padding-right:68px}
@media(max-width:380px){#merge-all-button{width:58px;height:58px;min-height:58px;font-size:10px}.merge-all-bar{right:7px;bottom:6px}.quest .relics{padding-right:62px}}
.inventory .slot{touch-action:none;cursor:grab}
.inventory .slot:active{cursor:grabbing}
.inventory-drop-target{outline:3px solid #f3b94c!important;outline-offset:1px;transform:scale(1.04);z-index:3}
.inventory-drag-ghost{position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-50%) scale(1.2);padding:6px;background:#fff9e9;border:2px solid #a879cb;border-radius:12px;box-shadow:0 8px 25px #20152d55}
.departure-line{display:flex;align-items:center;gap:5px;min-height:38px;max-height:42px;overflow-x:auto;padding:2px 0;flex:0 0 auto}
.departure-line[hidden]{display:none}
.departing-visitor{display:flex;align-items:center;gap:4px;min-width:84px;max-width:120px;height:34px;padding:2px 5px;border-radius:9px;background:#fff0d5;color:#68445f;border:1px dashed #c78d70;box-shadow:none;flex:0 0 auto}
.departing-art{width:40px;height:29px;overflow:hidden;display:flex;align-items:center;justify-content:center}
.departing-art svg{width:46px;height:38px}
.departing-time{font-size:8px;white-space:nowrap;color:#8c4d52}
.mythical-progress{width:100%;height:5px;border-radius:8px;background:#d6c9dc;overflow:hidden;margin-top:5px}
.mythical-progress i{display:block;height:100%;background:linear-gradient(90deg,#c26ab4,#efbf58)}
.rebirth-deposits .rebirth-deposit{min-height:62px;justify-content:center;gap:4px}
.rebirth-deposit b{font-size:9px}
.rebirth-deposit small{font-size:9px}
@media(max-width:720px){#merge-all-button{min-height:36px;font-size:13px;padding:5px 8px}#merge-all-button small{font-size:8px}.departure-line{min-height:34px;max-height:36px}.departing-visitor{height:31px;min-width:78px}.departing-art{width:34px}.departing-art svg{width:41px}}
`;
  document.head.appendChild(style);
}
install046Styles();
ensureWorld();
for(const x of [...state.singles,...state.pairs,...(state.meta.order?.packed||[]).filter(Boolean),...(state.meta.prizes||[])])if(x?.tier===5){x.pattern=stableDesign(x.id);archiveItem(x);}
render();
installBulkButtons();

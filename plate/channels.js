'use strict';
// 寶寶餐盤 · 依通路整理範例食材
const supermarkets=['全聯','愛買','聖德科斯'];
function preferredShop(){return supermarkets[0]}
function shopSite(item){
 return item?new URL(item[6]).hostname.replace(/^www\./,''):'';
}
function purchaseGroups(plan){
 const groups=new Map();
 for(const line of cart(plan)){
  const item=storeItems[line.product];
  const site=shopSite(item);
  const market=item?item[2]:preferredShop(line.k);
  const online=market==='網購';
  const name=online?item[0]:market;
  const id=online?'site-'+site:'market-'+supermarkets.indexOf(name);
  if(!groups.has(id))groups.set(id,{id,name,type:online?'online':'market',sections:[],total:0,priced:0});
  const group=groups.get(id);
  // Keep separate checkouts together even inside a chain, e.g. 全聯小時達 vs 全聯全電商.
  let section=group.sections.find(s=>s.site===site);
  if(!section){
   section={site,title:!item?'一般食材':online?site:item[0],lines:[]};
   group.sections.push(section);
  }
  section.lines.push(line);
  const cost=item?line.boxes*item[5]:0;
  group.total+=cost;
  if(item)group.priced++;
 }
 for(const g of groups.values()){
  g.sections.sort((a,b)=>Number(!a.site)-Number(!b.site));
  g.lines=g.sections.flatMap(s=>s.lines);
 }
 const rank=g=>g.type==='online'?-1:supermarkets.indexOf(g.name);
 return [...groups.values()].sort((a,b)=>rank(a)-rank(b));
}
function weekChannels(){
 return purchaseGroups(w);
}
function printChannels(){
 return weekChannels().map(g=>`<div class="paperStore"><b>${g.name}</b><div>${g.sections.map(s=>{
  const caption=g.type==='market'&&s.title!==g.name?s.title+'　':'';
  return '<div>'+caption+s.lines.map(l=>'<span>'+l.name+' '+l.qty+'</span>').join('、')+'</div>';
 }).join('')}</div></div>`).join('');
}
const money=n=>'NT$ '+n.toLocaleString('en-US');
function shoppingLine(l){
 const p=storeItems[l.product];
 return `<div class="buyRow">
 <div class="purchaseItem"><span><b>${l.name}</b>${l.tip?`<small>${l.tip}</small>`:''}</span><strong>${l.qty}</strong></div>
 ${p?`<div class="shopOffer">${external(p[6],p[1]+icon('open',15))}<span>${p[4]} · ${l.boxes} × $${p[5]}</span></div>`:''}</div>`;
}
function channelCard(g){
 const online=g.type==='online';
 const caption=online?g.sections[0].site:'';
 return `<section class="card channelCard" id="${g.id}" aria-label="${g.name}採買清單" tabindex="-1">
 <div class="channelHead"><span class="channelSymbol ${g.type}">${icon(online?'bag':'shop',22)}</span>
  <div><h3>${g.name}</h3><small>${caption?caption+' · ':''}${g.lines.length} 項</small></div></div>
 <div class="channelBody">${g.sections.map(s=>{
  const heading=!online&&s.title!==g.name;
  return `<div class="channelPart">${heading?`<h4>${s.title}</h4>`:''}${s.lines.map(shoppingLine).join('')}</div>`;
 }).join('')}</div></section>`;
}
function shopDirectory(groups){
 const jump=g=>`<button type="button" data-act="jumpShop" data-k="${g.id}" aria-label="查看${g.name}，共 ${g.lines.length} 項">${g.name}<span>${g.lines.length}</span></button>`;
 const section=(type,title)=>{
  const subset=groups.filter(g=>g.type===type);
  return subset.length?`<div><b>${title}</b><div>${subset.map(jump).join('')}</div></div>`:'';
 };
 return `<div class="channelDirectory">${section('online','網購')}${section('market','超市')}</div>`;
}
function shopping(){
 const groups=weekChannels(),count=groups.reduce((sum,g)=>sum+g.lines.length,0);
 const total=groups.reduce((sum,g)=>sum+g.total,0);
 const priced=groups.reduce((sum,g)=>sum+g.priced,0);
 const boxes=boxedDays(w).length;
 return `<div class="dash shoppingDash"><div class="feature">
  <section class="card padded shopStart">
   <div class="innerHead">${sec('bag','依通路採買')}<span class="tally">共 ${count} 項</span></div>
   ${shopDirectory(groups)}
   <div class="shopHint"><span>點選通路，跳到對應的食材清單。</span></div>
   ${boxes?'<div class="boxInfo">'+icon('micro',20)+'<span>預先分裝可準備 '+boxes+' 個可冷凍、可微波的分格淺盒。</span></div>':''}
  </section>${groups.map(channelCard).join('')}</div>
  <div class="side">
   <section class="card box green channelBudget">${sec('shop','商品參考價')}
    <div class="sum">${priced?money(total):'依現場價格'}</div>
    <p class="small">依整包計價，不含運費${count>priced?'及 '+(count-priced)+' 項未標價食材':''}。</p>
    ${groups.map(g=>`<div class="shopCost"><span>${g.name}</span><strong>${g.priced?money(g.total):'未標價'}</strong></div>`).join('')}
   </section>
   <section class="card box channelAdvice">${sec('leaf','採買提醒')}
    <p>一般食材以全聯為例。蔬果和肉類只列幼兒份量，以可食重量計。</p>
    <p>商品依通路分列，線上價格和門市庫存可能不同。</p>
    <p>絞肉可請店家去筋、細絞兩次。共食時，先分出幼兒份再調味。</p>
    <button type="button" class="outline" data-act="tab" data-i="3">查看食材與通路</button>
   </section></div></div>`;
}

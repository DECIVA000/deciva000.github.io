'use strict';
// 寶寶餐盤 · 食材來源、參考價及示範做法
const sourceStyles={'自製':'home','網購':'online','超市':'market','多來源':'mixed'};
const sourcePhotos=new Set(['burger','porkbag','am','sun','silk','px','pxgreen','ban','pap','bread']);
const photoCredits={pap:['食材示意','https://www.ieatfruit.com.tw/ecommerce/%E6%9C%A8%E7%93%9C.html'],px:['食材示意','https://www.momoshop.com.tw/product/7905218']};
const sourceTag=kind=>'<span class="origin '+sourceStyles[kind]+'">'+kind+'</span>';
const productStore=k=>storeItems[k][0];
function foodSource(plan,d,index,r=meal(plan,d)){
 const products=[],parts=[];
 function product(k,amount){
  if(!products.includes(k))products.push(k);
  parts.push({k,amount});
 }
 function homemade(text){parts.push({text})}
 function marketOrHome(key,grams){
  const item=raw[key][2];
  const store=share[key]?.flexible||!item?preferredShop(key):null;
  if(item&&(!store||store==='全聯'))product(item,grams+' g');
  else homemade(raw[key][0]+' '+grams+' g'+(store?' · '+store:''));
 }
 if(index===0){
  if(r.grain){
   const g=r.grain;
   if(g.rice)homemade('白米約 '+g.rice+' g，煮成軟飯 '+g.rice*2+' g');
   marketOrHome(g.key,g.grams);
  }else if(d.b===2)product('bread','60 g');
  else homemade(d.b===1?'白飯 80 g、胡蘿蔔末 10 g':'白米約 40 g，煮成軟飯 80 g');
 }else if(index===1){
  if(d.m==='a')homemade(sauces[plan.sauce].name+'燴料 · 肉 35 g、蔬菜 30 g');
  else if(r.mainExtra){
   product(d.m,r.mainExtra.grams+' g');
   if(r.mainExtra.tofu)product('silk','50 g');
   if(r.mainExtra.egg)homemade('嫩炒蛋 1 顆');
  }else if(raw[d.m][2])product(raw[d.m][2],r.vol[1][2]);
  else homemade(raw[d.m][0]+' · '+r.vol[1][2]);
 }else if(index===2){
  for(const [key,g] of Object.entries(r.mix)){
   marketOrHome(key,g);
  }
 }else if(index===3&&r.vol[3])product(r.fruit,'果肉 40 g');
 const kind=!products.length?'自製':parts.length>1?'多來源':storeItems[products[0]][2]==='網購'?'網購':'超市';
 const summary=parts.map(part=>part.k?productStore(part.k)+' · '+storeItems[part.k][1]:part.text).join(' ＋ ');
 return {kind,products,parts,summary};
}
function portionButton(plan,d,r,i){
 const [category,name,qty,note]=r.vol[i],src=foodSource(plan,d,i,r);
 const extra=src.products.length?'查看通路、價格與食材說明':'查看食材與做法';
 return `<button type="button" class="portion sourceRow" data-act="source" data-i="${i}" aria-haspopup="dialog" aria-describedby="originHint${i}">
  <span class="category c${i}">${category}</span><span class="itemName">${name}</span>${sourceTag(src.kind)}
  <strong>${qty}</strong><span class="note">${note}</span>${icon('next',16)}
  <span class="originHint" id="originHint${i}" role="tooltip"><b>${src.kind} · ${src.summary}</b><span>${extra}</span></span></button>`;
}
function sourcePhoto(k){
 if(!sourcePhotos.has(k))return '';
 const credit=photoCredits[k];
 return `<figure class="foodPic"><a href="${credit?.[1]||storeItems[k][6]}" target="_blank" rel="noopener noreferrer" aria-label="${credit?'食材示意圖來源':storeItems[k][1]+' 商品頁'}"><img src="foods/${k}.png" alt="${credit?'食材示意':storeItems[k][1]}" width="96" height="96"></a>${credit?'<figcaption>'+credit[0]+'</figcaption>':''}</figure>`;
}
function referenceServingPrice(k,amount){
 const grams=parseFloat(amount);
 const price=storeItems[k][5];
 if(k==='burger')return '每片平均約 '+Math.round(price/6)+' 元';
 if(k==='porkbag')return '半包約 '+Math.round(price/4)+' 元';
 if(k==='qfish'||k==='qchick')return '兩小包約 '+Math.round(price*2/5)+' 元';
 if(k==='bok')return '每小包約 '+Math.round(price/5)+' 元';
 if(isPouch(k))return '本餐需 '+Math.ceil(grams/20)+' 小包，約 '+Math.round(price*Math.ceil(grams/20)/5)+' 元';
 if(k==='sauce')return '每餐開一包，約 '+Math.round(price/4)+' 元';
 if(share[k])return '價錢按整份計，寶寶用量另秤可食部分';
 const size=packs[k]||frozenVeg[k]||({silk:380,bread:850})[k];
 return size&&grams?'本餐用量約 '+Math.round(price*grams/size)+' 元':'';
}
function sourceProduct({k,amount}){
 const [seller,name,store,,spec,price,url,desc]=storeItems[k];
 const unitPrice=referenceServingPrice(k,amount);
 // Product facts stay in the offer, serving steps appear once below.
 const about=share[k]||['spin','froz','pumpkin'].includes(k)?'':isPouch(k)?'適用 1 歲以上，開封後請在當餐用完。':
   extraMains[k]?.na?desc.split('每 ')[0]:desc.replace(steamBread,'');
 const shop=store==='網購'?'網購':store==='愛買'?'愛買 · 線上直營':k==='px'?'全聯 · 廠商宅配':store+' · 線上商品';
 return `<section class="sourceProduct">
  <div class="itemFlex">${sourcePhoto(k)}<div><small>${shop}　·　本餐 ${amount}</small><h3>${name}</h3><span>${seller}</span></div></div>
  <div class="sourcePrice"><span>${spec}</span><strong>參考價 NT$ ${price}</strong></div>
  ${unitPrice?'<div class="unitPrice">'+unitPrice+'</div>':''}${about?'<p>'+about+'</p>':''}<a class="productLink" href="${url}" target="_blank" rel="noopener noreferrer">${icon('shop',18)}前往${seller}${icon('open',17)}</a>
 </section>`;
}
function homeDetails(plan,d,index,r){
 let lines=[];
 const info=foodSource(plan,d,index,r);
 const special=index===0?r.grain:index===1?r.mainExtra:index===2?r.veg:null;
 if(special){
  const how=index===0?r.steps[0]:index===1?special.step:r.components+'。'+special.baby;
  const heading=d.busy?'裝盒前處理':'寶寶這一份';
  return '<section class="homeSteps"><h3>'+heading+'</h3><p>'+how+'</p>'+
    (special.adult?'<p>先分出幼兒份再調味。其他份量可做'+special.adult+'。</p>':'')+
    (special.na?'<p>主菜這一份約含蛋白質 '+mains[d.m][3]+' g、鈉 '+special.na+' mg，含配料及外皮。</p>':'')+
    (r.kcal===null&&index===1?'<p>商品完整營養值待核對，標示重量包含配料，不能直接當成肉重。</p>':'')+'</section>';
 }
 if(!info.parts.some(part=>!part.k))return '';
 if(index===0)lines=[
  ['食材',d.b===1?'熟白飯 80 g、胡蘿蔔末 10 g。'+r.oilText+'。':'約用白米 40 g，煮成軟飯後取 80 g。'],
  ['整週備料','本週熟飯分裝 '+riceBreakdown(plan)+'。煮好後 1 小時內速冷分裝冷凍。'],
  ['上桌',d.busy?'備料時直接裝進當天的分格熟食盒。':r.steps[0]]];
 if(index===1){
  if(d.m==='a'){
   const sauce=sauces[plan.sauce],{amount,inWeek}=sauceQty(plan);
   lines=[['一盒用量',Object.entries(sauceParts(plan,1)).map(([k,n])=>raw[k][0]+' '+n+' g').join('、')+'，水約 15 mL。'],
    ['批次做法',sauce.detail+' 肉加水拌散，煮到肉全熟、菜軟，再用匙背壓碎。'],
    ['分裝','整鍋拌勻後秤熟重，平分 '+amount+' 盒，這週吃 '+inWeek+' 盒。'+(d.busy?'這一份直接放進熟食盒。':'燴料和主食分格盛。')]];
  }else if(d.m==='egg')lines=[['當餐現做','雞蛋 1 顆，'+r.oilText+'。'+mains.egg[5]],['保存','當餐打蛋、炒熟後上桌，吃剩的丟棄。']];
  else {
   const fish=d.m==='salmon',weight=fish?35:30;
   lines=[['一餐用量',raw[d.m][0]+' '+weight+' g（生重）。'],
    ['整週備料','本週共 '+totals(plan)[d.m]/weight+' 份。'+(fish?'魚去皮蒸熟，逐片查刺，壓成細碎魚鬆。':'細雞絞肉加少量水拌散，蒸至中心 74°C，壓成濕軟細末。')]];
  }
 }
 if(index===2){
  const hasCabbage=!!r.mix.cab;
  lines=[['自製部分',info.parts.filter(x=>!x.k).map(x=>x.text).join('、')+'。'],
    ['批次做法',(hasCabbage?'高麗菜取嫩葉去硬梗、切細。':'胡蘿蔔磨碎。')+'按當晚用量分裝，蒸至輕壓即散。']];
 }
 if(!(index===1&&d.m==='egg')&&index!==0)lines.push(['保存',d.busy?'備料時煮熟、切細後分格裝盒，和飯一起在 1 小時內速冷冷凍。':'熟食分小份，1–2 小時內速冷冷凍。前晚移冷藏解凍，24 小時內用完，復熱一次至中心 74°C。']);
 return '<section class="homeSteps">'+lines.map(([label,detail])=>'<div><b>'+label+'</b><p>'+detail+'</p></div>').join('')+'</section>';
}
function sourceInfo(plan,d,index,r,src){
 const parts=src.parts.filter(x=>x.k);
 const isShop=parts.some(p=>storeItems[p.k][2]!=='網購');
 const warning=parts.length?'<p class="sourceNotice">'+(isShop?'只查到線上商品，各門市庫存可能不同。':'')+'價格以商品頁為準，成分、過敏原及加熱方式請核對實際包裝。</p>':'';
 return (d.busy?'<div class="boxInfo">'+icon('micro',21)+'<span>分格熟食盒可先備好，當餐再充分加熱。</span></div>':'')
  +parts.map(sourceProduct).join('')+homeDetails(plan,d,index,r)+warning;
}
function showSource(index){
 const d=w.menu[day];
 if(!d)return;
 const r=meal(w,d);
 if(!Number.isInteger(index)||index<0||!r.vol[index])return;
 const [category,name,qty]=r.vol[index],src=foodSource(w,d,index,r);
 const body=`<div class="sourceHeadline">${sourceTag(src.kind)}<span>週${days[day]}晚餐 · ${category}</span><strong>${qty}</strong></div>
  ${sourceInfo(w,d,index,r,src)}`;
 sheet(name,body);
}
function sheet(title,body){
 show(title,'<div class="sourceSheet">'+body+'</div>');
 const modal=$('#modal');
 modal.querySelector('.dialogTitle').insertAdjacentHTML('afterbegin','<span class="sheetGrip" aria-hidden="true"></span>');
 modal.querySelector('.dialogTitle button').focus({preventScroll:true});
 modal.scrollTop=0;
}

// Use the native dialog focus trap and Escape behavior. Only the source sheet
// accepts a downward drag. Its scrollable contents retain normal touch scrolling.
const sourceModal=document.querySelector('#modal');
let sourceDrag=null,backdropPress=false;
function beyondSheet(e){
 const rect=sourceModal.getBoundingClientRect();
 return e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom;
}
sourceModal.addEventListener('pointerdown',e=>{
 if(!sourceModal.querySelector('.sourceSheet'))return;
 backdropPress=e.target===sourceModal&&beyondSheet(e);
 const handle=e.target.closest('.dialogTitle');
 if(!handle||e.target.closest('button')||!e.isPrimary||e.button!==0||!window.matchMedia('(max-width:760px)').matches)return;
 handle.setPointerCapture(e.pointerId);
 sourceDrag={start:e.clientY,id:e.pointerId};
});
sourceModal.addEventListener('pointermove',e=>{
 if(sourceDrag?.id!==e.pointerId)return;
 sourceModal.style.transform='translateY('+Math.max(0,e.clientY-sourceDrag.start)+'px)';
});
function endSourceDrag(e){
 if(sourceDrag?.id!==e.pointerId)return;
 const close=e.type==='pointerup'&&e.clientY-sourceDrag.start>65;
 sourceModal.style.transform='';
 sourceDrag=null;
 if(close)sourceModal.close();
}
sourceModal.addEventListener('pointerup',endSourceDrag);
sourceModal.addEventListener('pointercancel',endSourceDrag);
sourceModal.addEventListener('click',e=>{
 if(backdropPress&&sourceModal.querySelector('.sourceSheet')&&e.target===sourceModal&&beyondSheet(e))sourceModal.close();
 backdropPress=false;
});
sourceModal.addEventListener('close',()=>{
 sourceDrag=null;backdropPress=false;sourceModal.style.transform='';
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!sourceModal.open)document.querySelectorAll('.sourceRow:hover,.sourceRow:focus-visible').forEach(b=>b.classList.add('quiet'));
});
document.addEventListener('pointerover',e=>{
 const row=e.target.closest('.sourceRow');
 if(row&&!row.contains(e.relatedTarget))row.classList.remove('quiet');
});
document.addEventListener('focusin',e=>e.target.closest('.sourceRow')?.classList.remove('quiet'));

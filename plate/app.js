'use strict';
const $=s=>document.querySelector(s);
const paths={
open:'<path d="M14 3h7v7m0-7L10 14M10 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-5"/>',
micro:'<rect x="2" y="4" width="20" height="15" rx="2.5"/><path d="M5 20v1m14-1v1M16 5v13m3-10v.5m0 3v.5M5.5 10q2-2 4 0t4 0m-8 3.5q2-2 4 0t4 0"/>',
week:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 11h18M8 15h1M13 15h2M8 18h1"/>',
pot:'<path d="M4 10h16v7q0 3-3 3H7q-3 0-3-3zm-3 2h3m16 0h3M3 7h18m-11-3h4v3"/>',
bag:'<path d="M4 8h16l1 11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm4 1V6a4 4 0 0 1 8 0v3"/>',
shop:'<path d="M3 9l2-6h14l2 6M4 12v9h16v-9M2 9q1 6 7 2 3 4 6 0 6 4 7-2ZM9 21v-6h6v6"/>',
book:'<path d="M12 6q-4-3-10-1v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14"/>',
refresh:'<path d="M21 4v6h-6M3 20v-6h6M4 9a8.5 8.5 0 0 1 15-3l2 4M3 14l2 4a8.5 8.5 0 0 0 15-3"/>',
swap:'<path d="M3 6h4c5 0 5 12 10 12h4m-4-4 4 4-4 4M3 18h4q2 0 3-2.5M14 8q1-2 3-2h4m-4-4 4 4-4 4"/>',
check:'<path d="m5 12 5 5L20 6"/>',prev:'<path d="m14 6-6 6 6 6"/>',next:'<path d="m10 6 6 6-6 6"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
flame:'<path d="M12 2q-1 6-5 9l-1-4c-7 11 2 15 6 15s14-5 0-20Z"/><path d="M12 13q-7 8 0 9 6-1 0-9Z"/>',
bowl:'<path d="M2 11h20q-1 10-10 10T2 11Z M4 11Q4 7 8 7q2-6 7-2 4-1 5 6"/>',
leaf:'<path d="M5 19C-2 6 14 6 21 3c0 12-3 19-16 16Zm-2 3q4-7 12-11"/>',
moon:'<path d="M20 16A9 9 0 0 1 8 4a9.4 9.4 0 1 0 12 12Z"/><path d="M17 3v6m-3-3h6"/>',
close:'<path d="M6 6l12 12M6 18 18 6"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
edit:'<path d="M4 4h8M4 12h16M4 20h4M18 4h2M4 12h2M14 20h6"/><circle cx="15" cy="4" r="3"/><circle cx="8" cy="12" r="3" fill="white"/><circle cx="11" cy="20" r="3"/>',
box:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10v10m9-15-9 5-9-5m5-2.5 9 5"/>',
star:'<path d="M10 3q0 9 8 9-8 0-8 9 0-9-8-9 8 0 8-9M19 2v6m-3-3h6"/>',
snow:'<path d="M12 2v20m-8-5L20 7M4 7l16 10M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>'
};
const icon=(name,size=20)=>`<svg viewBox="0 0 24 24" height="${size}" width="${size}" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const sec=(ic,t)=>`<h2>${icon(ic,23)}${t}</h2>`;
const external=(url,t)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${t}</a>`;
const thumb=(p)=>`<img src="plate-${p}.webp" alt="" width="56" height="56">`;
const groupNames=['晚餐菜單','批次備料','採買清單','現成好物'];
const icons=['week','pot','bag','shop'];
const dayMS=86400000,base=Date.UTC(2026,11,28);
function taipei(){
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',day:'2-digit',month:'2-digit',year:'numeric'}).formatToParts(new Date());
 const pick=t=>Number(parts.find(p=>p.type===t).value);
 return Date.UTC(pick('year'),pick('month')-1,pick('day'));
}
const today=taipei(), start=today-mod(new Date(today).getUTCDay()-1,7)*dayMS;
let monday=start,day=0,tab=0,market='全部',w;
const id=()=>new Date(monday).toISOString().slice(0,10);
const dateAt=i=>new Date(monday+i*dayMS);
const dateStr=i=>`${dateAt(i).getUTCMonth()+1}/${dateAt(i).getUTCDate()}`;
const dateLong=i=>`${dateAt(i).getUTCMonth()+1} 月 ${dateAt(i).getUTCDate()} 日`;
const weekRange=()=>`${dateStr(0)} – ${dateStr(6)}`;

function read(){
 const index = mod(Math.round((monday-base)/(7*dayMS)),weeklyMenu.length);
 w = {...weeklyMenu[index],mode:0,batch:0,fruit:true,done:[],buy:{},prep:{}};
 day = monday===start ? Math.floor((today-monday)/dayMS) : 0;
}
function show(title,html){
 $('#modal').innerHTML=`<div class="dialogTitle"><h2 id="modalTitle">${title}</h2><button class="circle" data-act="close" aria-label="關閉">${icon('close')}</button></div><div class="dialogBody">${html}</div>`;
 if(!$('#modal').open)$('#modal').showModal();
 $('#modal').scrollTop=0;
}
function heading(){
 $('#nav').innerHTML=groupNames.map((t,i)=>`<button class="${tab===i?'active':''}" data-act="tab" data-i="${i}" ${tab===i?'aria-current="page"':''}><span class="navIcon">${icon(icons[i])}</span>${t}</button>`).join('');
 $('#guide').innerHTML=icon('book')+'份量指南';
 const yr=dateAt(0).getUTCFullYear();
 const heading=['一週晚餐','批次備料','採買清單','現成好物'][tab];
 $('#heading').innerHTML=`<div class="topline${tab===0?' weekly':''}"><div class="page-title"><h1>${heading}</h1><span class="age">公開範例</span></div>
 ${tab!==3?`<div class="dater"><button class="circle" data-act="prev" aria-label="上一週">${icon('prev',18)}</button><button class="period" data-act="calendar" aria-label="選擇週次">${weekRange()}</button><button class="circle" data-act="next" aria-label="下一週">${icon('next',18)}</button></div>`:''}
 ${tab===0?dayStrip():''}</div>
 ${tab!==3?`<div class="sub">${yr}${dateAt(6).getUTCFullYear()!==yr?' – '+dateAt(6).getUTCFullYear():''} 年　·　1 位幼兒　·　${modes[w.mode]} ${monday!==start?'<button class="textBtn" data-act="home">回到本週</button>':''}</div>`:'<p class="sub">依品項或通路查詢食材、包裝與參考價格。</p>'}`;
}
function dayStrip(){
 return `<div class="rail" role="group" aria-label="選擇晚餐日期">${days.map((x,i)=>`<button data-act="day" data-i="${i}" aria-label="週${x} ${dateLong(i)}${w.menu[i].busy?'，'+busyText[w.menu[i].busy]+'忙碌日，只需微波':''}" aria-pressed="${i===day}"><span>週${x}</span><b>${dateAt(i).getUTCDate()}</b>${w.menu[i].busy?'<em class="'+w.menu[i].busy+'">微波</em>':''}</button>`).join('')}</div>`;
}
function weekList(){
 return `<aside class="card overview"><div class="innerHead">${sec('week','七日晚餐')}<span class="tally">${weekRange()}</span></div><div class="dayList">${w.menu.map((d,i)=>{
 const r=meal(w,d);
 return `<button class="weekRow" data-act="day" data-i="${i}" aria-pressed="${day===i}"><span class="when"><b>${today===monday+i*dayMS?'今天':'週'+days[i]}</b><small>${dateStr(i)}</small></span>${thumb(r.pic)}<span class="desc"><b>${r.title}</b>${d.busy?'':'<small>'+r.sideName+' · '+(w.fruit?raw[r.fruit][0]:r.label)+'</small>'}</span><span class="endIcon">${icon('next',17)}</span></button>`;
 }).join('')}</div></aside>`;
}
function thaw(d){
 if(d.busy)return '免前晚退冰。當晚取出已備好的熟食盒，微波解凍後立刻接續加熱。';
 let needs=[grainItems(d.b).rice?'飯':'',d.m==='a'?sauces[w.sauce].name+'燴料':d.m==='salmon'?'熟鮭魚':d.m==='chicken'?'熟雞末':'',d.v===1?'熟高麗菜末':'',d.v===2||d.b===1?'熟胡蘿蔔末':''].filter(Boolean);
 return needs.length?`把${needs.join('、')}各一份移到冷藏，解凍後 24 小時內吃完。`:'不必退冰自製餐盒，市售品依包裝保存。';
}
function current(){
 const d=w.menu[day],r=meal(w,d),sq=sauceQty(w);
 const pic=r.pic;
 const servingTip=d.busy?'拿出整盒熟食，免切、免開火，前晚不用退冰。':d.m==='sauce'?'牛肉拌醬去筋壓碎，全熟蛋另盛一格。':r.mainExtra?'先把肉餡壓散，外皮剪細，確認沒有硬塊或整粒玉米。':r.grain?.key==='corn'?'甜玉米刮下壓碎過篩，不留整粒，跟白飯分格盛。':r.grain&&!r.grain.rice?'撕成小薄片，確認柔軟不黏口，再一片片給。':d.m==='a'?(d.b===2?'燴料和吐司分開，讓孩子自己沾著吃。':'燴料另盛一格，米飯保持粒粒分明。'):d.m==='egg'?'蛋炒到全熟，保持軟嫩，再剪成小碎片。':d.m==='salmon'||d.m==='qfish'?'魚肉撥散再查一次細刺，與蔬菜分開盛。':d.m==='tofu'?'豆腐蒸熱壓散，蔬菜和主食各放一格。':'肉切成濕潤細末，和主食、蔬菜分開盛。';
 return `<div class="dash"><div class="feature"><section class="card mealCard">
 <div class="hero bg${pic}"><div class="heroText"><div class="today">${icon('moon',17)}週${days[day]}晚餐<span class="fullDate"> · ${dateLong(day)}</span></div>
 <h2>${r.title.replace(/^(.+?)([配佐].+|燴飯)$/,'<span>$1</span><span>$2</span>')}</h2>
 ${d.busy?'<div class="heroBusy">'+''+'</div>':'<div class="badges"><span>'+icon('clock',17)+r.min+' 分鐘</span><span>'+icon(r.isPack?'bag':d.m==='a'?'pot':'bowl',17)+r.label+'</span></div>'}
 <p class="heroTip">${servingTip}</p>
</div>
 <div class="art"><small class="plateCaption">擺盤示意</small>${icon('star',28)}<img src="plate-${pic}.webp" alt="分格擺盤示意，食材與份量依下表"><svg class="twigs" width="38" height="34" viewBox="0 0 44 38" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" aria-hidden="true"><path d="M7 18 3 4M19 21l7-15M25 31l14-6"/></svg></div></div>
 <div class="padded">
 <div class="innerHead">${sec(d.busy?'box':'bowl',d.busy?'熟食盒內容':'這餐怎麼盛')}<button class="textBtn" data-act="guide">份量怎麼算</button></div>
 <div class="portions">${r.vol.map((_,j)=>portionButton(w,d,r,j)).join('')}</div>
 <div class="mobileNotes"><p>${servingTip}</p>
 <details><summary>份量與口感細節</summary>${r.vol.map(([cat,,,desc])=>`<p><b>${cat}</b>${desc}</p>`).join('')}</details></div>
 <div class="mealSummary"><span>用油　${r.oilText}</span><span>${mealEstimate(r)}</span></div>
 ${d.busy&&w.fruit?'<p class="tiny">原本的水果 40 g 移到白天，晚餐熱量與採買量已扣除。</p>':''}
 ${r.allergen||r.isPack?`<p class="tiny">${r.allergen?'含'+r.allergen+'。':''}${r.isPack?'另查外盒共線過敏原。':''}</p>`:''}
 <div class="innerHead stepHead">${sec(d.busy?'micro':'pot',d.busy?'當晚只用微波爐':'下班後上桌')}${r.prod?`<button class="textBtn" data-act="viewProduct" data-k="${r.prod}">看商品</button>`:`<button class="textBtn" data-act="tab" data-i="1">看備料做法</button>`}</div>
 <ol class="steps">${r.steps.map(x=>`<li>${x}</li>`).join('')}</ol>
 ${familyNote(d,r)}
 <div class="safety">${icon('leaf',19)}<span>${d.busy?'請用可冷凍、可微波的分格淺盒，勿密封加熱。肉和菜要在備料時就切細煮軟。':'自製熟食先完全解凍，只復熱一次至中心 74°C，攪散放涼再吃。先少盛，吃完還想要再添。'}</span></div>
</div></section>
 </div><div class="side">${weekList()}
 <section class="card prepLink"><div class="innerHead">${sec('snow',d.busy?'當天從冷凍庫取用':'週'+days[(day+6)%7]+'晚提醒')}</div>
 <p>${thaw(d)}</p><button class="textBtn" data-act="tab" data-i="1">查看整週備料</button></section>
 </div></div>`;
}
function listOfDays(indexes){return indexes.map(i=>'週'+days[i]).join('、')}
function currentPlan(){return w}
function prepData(w=currentPlan()){
 const {amount,inWeek}=sauceQty(w),t=totals(w),s=sauces[w.sauce];
 const tasks=[];
 const boxes=boxedDays(w);
 const boxedVeg={};
 for(const i of boxes){
   const items=meal(w,w.menu[i]).items;
   for(const k of Object.keys(frozenVeg))if(items[k])add(boxedVeg,k,items[k]);
 }
 if(boxes.length)tasks.push(['忙碌日分格熟食盒',boxes.length+' 盒','以下用量已算在整週食材內。先標日期，把下方做好的飯、主菜、熟菜直接分格，不用重做。',boxes.map(i=>boxDescription(w,i)).join(' ｜ '),'菜先徹底煮軟切碎，魚逐片去刺，肉末壓細，拌好當份用油。用可冷凍、可微波的淺盒，飯煮好 1 小時內速冷入凍。前晚不用退冰。']);
 if(amount){
 const p=sauceParts(w,amount);
 tasks.push([s.name+'燴料',amount+' 盒',Object.entries(p).map(([k,n])=>raw[k][0]+' '+n+' g').join('、')+'，另備水約 '+amount*15+' mL。',s.detail+' 肉先加水拌散，下鍋邊煮邊用匙背壓碎。小火煮至肉末全熟、菜軟且留有水分，不加鹽或高湯塊。',`整鍋拌勻，秤熟重平分 ${amount} 盒，每盒都有一餐的肉。${listOfDays(w.menu.flatMap((d,i)=>d.m==='a'?[i]:[]))}各用一盒。${amount>inWeek?'另 '+(amount-inWeek)+' 盒標日期冷凍備用。':''}`]);
 }
 if(t.rice)tasks.push(['軟粒白飯',w.menu.filter(d=>grainItems(d.b).rice).length+' 盒',`生米約 ${t.rice} g，目標熟飯 ${t.rice*2} g，分裝 ${riceBreakdown(w)}。`,'和全家一起煮，煮軟又保留飯粒。先秤出幼兒的熟飯，分盒攤薄，實際出飯量依米種與水量而異。','煮好 1 小時內速冷入凍。炒飯那天用已解凍的冷飯直接炒熱一次，不先微波復熱。']);
 if(t.salmon||t.chicken)tasks.push(['蒸熟主菜', ((t.salmon||0)/35+(t.chicken||0)/30)+' 盒',[t.salmon?`無鹽鮭魚 ${t.salmon} g`:'',t.chicken?`雞胸細絞肉 ${t.chicken} g`:''].filter(Boolean).join('、')+'。',[t.salmon?'魚去皮、每 35 g 分一份，蒸熟後逐片查刺，壓成細碎魚鬆。':'',t.chicken?'雞末每 30 g 加少量水拌散，蒸至中心 74°C，用匙背壓成細末。':''].join(''),'每種分碗，留一點蒸汁保濕。忙碌日直接放進當天餐盒的主菜格，其餘分裝冷凍。']);
 const pairedCab=w.menu.reduce((sum,d)=>sum+(d.v===vegetableIndex.mush?meal(w,d).mix.cab:0),0);
 const veg=['car','cab'].map(k=>[k,(t[k]||0)-(k===s.veg?amount*20:0)-(k==='cab'?pairedCab:0)]).filter(([,n])=>n);
 if(veg.length)tasks.push(['一次做好碎菜','依日期分裝',veg.map(([k,n])=>`${raw[k][0]} ${n} g`).join('、')+'。以上已扣除燴料和秀珍菇配菜的用量。',`${veg.some(x=>x[0]==='cab')?'高麗菜去梗取嫩葉切末。':''}${veg.some(x=>x[0]==='car')?'胡蘿蔔磨碎。':''}秤生重分成每晚的小份，分碗蒸到一壓就散。`,w.menu.map((d,i)=>{let a=meal(w,d).items;let desc=veg.map(([k])=>[k,(d.v===vegetableIndex.mush&&k==='cab'?0:a[k]||0)-(d.m==='a'&&k===s.veg?20:0)]).filter(([,q])=>q).map(([k,q])=>raw[k][0]+q+' g').join('、');return desc?`週${days[i]} ${desc}`:''}).filter(Boolean).join(' ｜ ')]);
 for(const [k,n] of Object.entries(boxedVeg))tasks.push(['熟食盒用'+raw[k][0],n+' g','這是'+raw[k][0]+'總用量中的忙碌日部分。','備料時取這些冷凍'+(k==='am'||k==='sun'?'花穗':'碎菜')+'，直接充分煮熟至軟，去硬梗並壓細，按上方日期分格拌油。','煮好立即分裝速冷入凍，勿把生凍蔬菜直接放入熟食盒。']);
 tasks.push(...familyPrep(w));
 const bags=cart(w).filter(x=>x.group==='冷凍主菜'||x.k==='bok'||(frozenVeg[x.k]&&t[x.k]>(boxedVeg[x.k]||0)))
 .map(x=>frozenVeg[x.k]?{...x,qty:(t[x.k]-(boxedVeg[x.k]||0))+' g'}:x);
 if(bags.length)tasks.push(['一般日冷凍品','不必預煮',bags.map(x=>x.name+' '+x.qty).join('、')+'。','照原包裝冷凍，當餐取用，按標示加熱。冷凍蔬菜秤出需要的量煮軟，花穗去粗梗再剪細。','市售品的解凍、加熱與保存期限以包裝為準。已加熱的剩餘份量給大人同餐分食。']);
 const rest=cart(w).filter(x=>['tofu','bread','egg','ban','pap'].includes(x.k));
 if(rest.length)tasks.push(['留到當天處理','現做現吃',rest.map(x=>x.name+' '+x.qty).join('、')+'。','依各品項保存，按當天菜單準備，用餐前再切水果。','指尖能輕壓碎，沒有整粒玉米、長纖維或硬塊再上桌。']);
 return tasks;
}
function prep(){
 const {amount,inWeek}=sauceQty(w),tasks=prepData();
 return `<div class="dash"><div class="feature">
 ${amount?`<div class="card box green"><div class="innerHead">${sec('pot',sauces[w.sauce].name+'一次煮幾盒')}</div>
 <p>菜單要用 ${inWeek} 盒，${amount-inWeek?'另有 '+(amount-inWeek)+' 盒冷凍備用':'目前剛好用完'}。多煮的食材會計入採買量。</p></div>`:''}
 <div class="card padded"><div class="innerHead">${sec('box','週末一次準備')}<span class="tally">${tasks.length} 項</span></div>
 ${tasks.map(([title,vol,x,y,z],i)=>`<article class="task"><div class="taskLine"><b>${title}</b><strong>${vol}</strong></div><p>${x}</p><p>${y}</p><p class="small">${z}</p></article>`).join('')}</div>
 </div><div class="side">
 <div class="card box yellow">${sec('snow','冷凍與復熱')}<ol class="steps">
 <li>生熟分開。飯煮好 1 小時內、其他熟食 1–2 小時內，用淺盒或冷水浴速冷並冷凍。標日期、品名、週幾吃。</li>
 <li>若短暫冷藏，飯 24 小時內、其他熟食 2 天內用完。整週份量用冷凍保存。</li>
 <li>忙碌日直接微波解凍後立即加熱。一般日可前晚移冷藏，解凍後 24 小時內吃。趕時間用微波解凍後立刻加熱，勿放室溫退冰。</li>
 <li>每次只拿一份，熱到中心 74°C，只復熱一次。攪散、放涼、試溫，吃剩的丟掉。</li></ol></div>
 <div class="card box">${sec('moon','前一晚提醒')}${w.menu.map((d,i)=>`<div class="night"><b>週${days[(i+6)%7]}晚</b><span>${thaw(d)}</span></div>`).join('')}</div>
 </div></div>`;
}
function productCard(k,selected){
 const [brand,name,store,cat,spec,price,url,desc,cost]=storeItems[k],picked=selected.has(k);
 return `<article class="card product"><div class="innerHead"><span>${brand}</span><span class="tally">${picked?'本週選用':cat}</span></div><h3>${name}</h3><div class="priceLine"><b>NT$ ${price}</b><small>${spec}</small></div><p>${desc}</p><div class="productFoot"><span>${cost}</span>${external(url,'查看商品')}</div>
 </article>`;
}
function marketPage(){
 const selected=new Set(cart(w).map(l=>l.product));
 const picks=['roomy','siu','zuc','plainBun','pearl','loof','qleaf','lion','corn','napa','dumpling','pumpBun','yamBun','nugget','riceBread','wonton'];
 const snacks=['roomy','plainBun','pumpBun','yamBun','siu','pearl','lion','nugget','dumpling','wonton'];
 const list=[...new Set([...picks,...Object.keys(storeItems)])].filter(k=>market==='全部'||(market==='共買分煮'&&familyKeys.has(k))||(market==='蒸點與餃類'&&snacks.includes(k))||(market==='蔬菜'&&storeItems[k][3]==='免切菜')||storeItems[k][2]===market||storeItems[k][3]===market);
 return `${ingredientList()}<div class="chips filters">${['全部','蒸點與餃類','共買分煮','免切菜','蔬菜','主食','主菜','燴料','水果','網購','全聯','愛買','聖德科斯'].map(x=>`<button data-act="filter" data-k="${x}" aria-pressed="${market===x}">${x}</button>`).join('')}</div>
 <div class="marketHint"><b>${list.length} 項</b><span>${market==='共買分煮'?'先留寶寶份量，再料理大人那份。玉米與南瓜搭飯算主食，玉米筍算配菜。':market==='蒸點與餃類'?'蒸透或煮熟，饅頭撕薄片，肉餡壓細。需要蒸煮的商品只排一般日。':'點「查看商品」可前往通路，核對成分和售價。'}</span></div>
 <p class="small">2026/12/27 查閱線上標價，門市庫存未確認。成分、過敏原及加熱方式以包裝為準。開封後的餘量給大人當餐吃。</p>
 <div class="products">${list.map(k=>productCard(k,selected)).join('')}</div>`;
}
function render(){
 heading();$('#workspace').innerHTML=[current,prep,shopping,marketPage][tab]();
}
function guide(){
 show('幼兒份量指南',`<div class="guideText">
 <h3>先盛一部分，想吃再添</h3>
 <p>以一位生長穩定、已吃過菜單食材的幼兒規劃。三餐、兩次點心和奶一起看。晚餐重量是備料起點，可依白天吃了多少、食慾和成長調整。</p>
 <div class="guideGrid"><b>主食</b><span>熟軟飯 80 g，或吐司、饅頭約 60 g。若搭配地瓜、玉米、南瓜或馬鈴薯，會減少飯量，兩樣分格放。飯要有粒感，鬆軟不結硬團。</span>
 <b>主菜</b><span>去筋瘦牛、豬或鮭魚生重 35 g，或雞胸 30 g，或蛋 1 顆。燴料裡的肉算一次。市售排包含蔬菜與澱粉，單片約 4 g 蛋白質。燒賣、丸子及餃類以含皮餡的總重計，其他餐再安排豆魚蛋肉。</span>
 <b>蔬菜</b><span>約 60 g，含燴料與炒飯中的菜，生菜按可食生重，冷凍商品按包裝重量估。青花菜米算蔬菜。</span>
 <b>油和水果</b><span>另用植物油合計 5 g，約 1 茶匙。軟水果 40 g 可移到點心，白天已吃夠可省略。</span></div>
 <h3>一起買，分開煮</h3><p>生鮮先秤寶寶的可食部分，分碗蒸軟，切碎後再餵。玉米筍是蔬菜，甜玉米是主食。玉米煮透刮下、壓碎過篩，不留整粒。饅頭撕成小薄片，若黏牙就換飯。丸子、燒賣、餃類剪開壓成濕碎末，不要整顆給。</p>
 <h3>看全日，也看全週</h3>
 <p>台灣 1–3 歲全日參考量依活動量約為全穀雜糧 1.5–2 碗、豆魚蛋肉 2–3 份、蔬菜及水果各 2 份、乳品 2 杯、油脂與堅果種子類 4 份。已喝的奶一起考量，2 歲前乳品選全脂。其他餐可安排軟熟的未精製穀物。</p>
 <p>全日參考為蛋白質 20 g、鐵 10 mg、鈣 500 mg。瘦紅肉配青花菜或木瓜，其他餐也要有含鐵食物。1–3 歲每週魚類建議至少 70 g 可食生重，晚餐沒排到的可在午餐補。少鹽，不另加醬油或高湯塊。</p>
 <h3>進食安全</h3>
 <p>坐直、清醒，全程由大人陪看。肉去筋再剁成濕軟細末或短細絲，魚剔刺，菜蒸到指尖能壓碎。避免整塊肉排、整粒玉米、堅果、硬果丁與黏成球的白麵包。第一次吃的食材留到能觀察的白天，已知過敏請逐項核對外盒並換餐。</p>
 <h3>估算方式</h3>
 <p>晚餐份量依全日建議和同齡餐例分配。用國健署食物代換表，熟飯 40 g、饅頭或吐司 30 g、地瓜 55 g、玉米或南瓜 85 g、馬鈴薯 90 g，各算 1 份。飯搭玉米時用半份玉米。主食以代換份量概估，不同品牌和過篩後實際吃到的量會有差異。加上蔬果、油、主菜或市售品營養標示，熱量取約 5 大卡的倍數。品種、吸水量與品牌會有差異。時間以食材已備好、冷藏解凍後的操作時間估算，另留蒸煮等待及放涼時間。</p>
 <h3>查核資料</h3><div class="references">
 ${[
 ['https://fae.moa.gov.tw/files/topics/4145/A02_1.pdf','國健署｜幼兒一日飲食建議量'],
 ['https://www.hpa.gov.tw/Pages/ashx/GetFile.ashx?lang=c&sid=a309f81456b9416ea458a6e9025546a4&type=2','國健署｜膳食營養素參考攝取量第八版'],
 ['https://mlunch.nat.gov.tw/manasystem/files/news/092903%E9%99%84%E4%BB%B6%E9%A3%9F%E7%89%A9%E4%BB%A3%E6%8F%9B%E8%A1%A82019.pdf','國健署｜食物代換表'],
 ['https://www.fda.gov.tw/tc/includes/GetFile.ashx?id=f636749568343054807#page=4','食藥署｜幼兒魚類攝食指南'],
 ['https://www.fhs.gov.hk/tc_chi/health_info/child/14732.html','香港衛生署｜6–24 個月嬰幼兒七日餐例'],
 ['https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/choking-hazards.html','CDC｜幼兒食物噎食風險'],
 ['https://www.nhs.uk/best-start-in-life/baby/weaning/safe-weaning/preparing-food-safely/','NHS｜食物切法與防噎'],
 ['https://www.nhs.uk/best-start-in-life/baby/weaning/safe-weaning/storing-and-reheating-food/','NHS｜嬰幼兒食品保存與復熱'],
 ['https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures','FoodSafety.gov｜食物中心溫度']
 ].map(x=>external(...x)).join('')}</div></div>`);
}
function switchWeek(value){monday=value;read();render();window.scrollTo(0,0)}
document.addEventListener('click',event=>{
 const el=event.target.closest('[data-act]');if(!el)return;
 const {act,k}=el.dataset,i=Number(el.dataset.i),modal=$('#modal');
 switch(act){
  case 'home':tab=0;switchWeek(start);break;
  case 'guide':guide();break;
  case 'calendar':show('選擇一週',`<label class="field">選週內任何一天<input type="date" id="pickDate" value="${id()}"></label><button class="primary wide" data-act="pickDate">看這一週</button>`);break;
  case 'pickDate':{const ts=$('#pickDate').valueAsNumber;if(!Number.isFinite(ts))return;modal.close();switchWeek(ts-mod(new Date(ts).getUTCDay()-1,7)*dayMS);break}
  case 'prev':case 'next':switchWeek(monday+dayMS*(act==='next'?7:-7));break;
  case 'tab':tab=i;market='全部';render();window.scrollTo(0,0);break;
  case 'day':day=i;render();if(window.scrollY>180)$('#heading').scrollIntoView({block:'start'});break;

  case 'source':showSource(i);break;
  case 'filter':market=k;render();break;
  case 'viewProduct':showSource(1);break;
  case 'jumpShop':{
   const section=document.getElementById(k);
   section.focus({preventScroll:true});section.scrollIntoView({block:'start'});break;
  }
  case 'close':modal.close();break;
 }
});
function ingredientList(){
 const sections=[['主食',bases],['主菜',[...sauces.map(s=>s.name+'燴料'),...Object.entries(mains).filter(([k])=>k!=='a').map(([,v])=>v[0])]],['配菜',vegetables]];
 return '<div class="foodsIndex">'+sections.map(([name,items])=>
   '<details><summary>'+name+' · '+items.length+' 種</summary><ul>'+
   items.map(item=>'<li>'+item+'</li>').join('')+'</ul></details>').join('')+'</div>';
}
read();render();

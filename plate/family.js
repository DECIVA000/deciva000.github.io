'use strict';
const packs={"roomy":270,"plainBun":420,"pumpBun":420,"yamBun":420,"riceBread":130,"corn":200,"pumpkin":280,"siu":80,"pearl":100,"lion":96,"nugget":100,"dumpling":180,"wonton":130,"sauce":480,"zuc":200,"loof":450,"winter":500,"napa":200,"pak":200,"kom":250,"ama":250,"pep":300,"bby":100,"mush":150,"qleaf":100,"qspin":100,"qkom":100,"qpak":100,"qcar":100,"qcuc":100,"spin":280,"froz":280};
const share={"corn":{"baby":"甜玉米煮軟刮下，壓碎過篩去皮，確認無整粒，另盛在飯旁。只劃刀仍可能掉出整粒，先不直接拿玉米棒啃。","adult":"玉米排骨湯","flexible":true},"zuc":{"baby":"去硬皮、挖掉粗籽，切薄片蒸軟後壓碎。","adult":"蒜煎櫛瓜","flexible":true},"loof":{"baby":"去皮去硬籽，切細末，加一匙水燜到軟爛，剪斷粗絲。","adult":"薑絲蛤蜊絲瓜","flexible":true},"winter":{"baby":"削皮去籽，薄切燜軟，用匙背壓散。","adult":"大黃瓜排骨湯","flexible":true},"napa":{"baby":"取嫩葉去厚梗，汆燙至軟，逆著葉脈剪細。","adult":"蒜炒娃娃菜","flexible":true},"pak":{"baby":"取嫩葉，煮軟後橫切成細末，去掉長纖維。","adult":"蒜炒青江菜","flexible":true},"kom":{"baby":"切去粗梗，嫩葉燙軟後瀝乾剪細。","adult":"小松菜炒蛋","flexible":true},"ama":{"baby":"只取嫩葉煮至柔軟，瀝水、剪細。","adult":"蒜香莧菜","flexible":true},"pep":{"baby":"去籽去白膜，蒸透撕去外皮，剁成細末。","adult":"彩椒炒肉絲","flexible":true},"bby":{"baby":"切掉硬根，只取嫩段蒸透，逆纖維剁碎壓軟，粗硬部分留給大人。","adult":"清炒玉米筍","flexible":true},"mush":{"baby":"只取嫩菇傘剁極細，和嫩高麗菜末一起燜透。挑掉有韌性的碎菇。","adult":"香煎秀珍菇","flexible":true}};
const extraSides={"8":{"key":"zuc","baby":"去硬皮、挖掉粗籽，切薄片蒸軟後壓碎。","adult":"蒜煎櫛瓜","method":"電鍋蒸","box":true},"9":{"key":"loof","baby":"去皮去硬籽，切細末，加一匙水燜到軟爛，剪斷粗絲。","adult":"薑絲蛤蜊絲瓜","method":"加水燜","box":true},"10":{"key":"winter","baby":"削皮去籽，薄切燜軟，用匙背壓散。","adult":"大黃瓜排骨湯","method":"加水燜","box":true},"11":{"key":"napa","baby":"取嫩葉去厚梗，汆燙至軟，逆著葉脈剪細。","adult":"蒜炒娃娃菜","method":"汆燙","box":true},"12":{"key":"pak","baby":"取嫩葉，煮軟後橫切成細末，去掉長纖維。","adult":"蒜炒青江菜","method":"汆燙","box":true},"13":{"key":"kom","baby":"切去粗梗，嫩葉燙軟後瀝乾剪細。","adult":"小松菜炒蛋","method":"汆燙","box":true},"14":{"key":"ama","baby":"只取嫩葉煮至柔軟，瀝水、剪細。","adult":"蒜香莧菜","method":"汆燙","box":true},"15":{"key":"pep","baby":"去籽去白膜，蒸透撕去外皮，剁成細末。","adult":"彩椒炒肉絲","method":"電鍋蒸","box":true},"16":{"key":"bby","baby":"切掉硬根，只取嫩段蒸透，逆纖維剁碎壓軟，粗硬部分留給大人。","adult":"清炒玉米筍","method":"電鍋蒸","box":true},"17":{"key":"mush","baby":"只取嫩菇傘剁極細，和嫩高麗菜末一起燜透。挑掉有韌性的碎菇。","adult":"香煎秀珍菇","method":"加水燜","box":true},"18":{"key":"qleaf","baby":"按包裝取出內袋，沖冷開水方便脫模。拆袋倒碗，蒸或微波熱透，拌勻後剪斷纖維，用匙背壓細。餘量由大人同餐吃。","adult":"","method":"免切小包","box":false},"19":{"key":"qspin","baby":"按包裝取出內袋，沖冷開水方便脫模。拆袋倒碗，蒸或微波熱透，拌勻後剪細葉梗，用匙背壓細。餘量由大人同餐吃。","adult":"","method":"免切小包","box":false},"20":{"key":"qkom","baby":"按包裝取出內袋，沖冷開水方便脫模。拆袋倒碗，蒸或微波熱透，拌勻後剪斷長纖維，用匙背壓細。餘量由大人同餐吃。","adult":"","method":"免切小包","box":false},"21":{"key":"qpak","baby":"按包裝取出內袋，沖冷開水方便脫模。拆袋倒碗，蒸或微波熱透，拌勻後剪細菜梗，用匙背壓細。餘量由大人同餐吃。","adult":"","method":"免切小包","box":false},"22":{"key":"qcar","baby":"按包裝取出內袋，沖冷開水方便脫模。拆袋倒碗，蒸或微波熱透，拌勻後壓散硬角，用匙背壓細。餘量由大人同餐吃。","adult":"","method":"免切小包","box":false},"23":{"key":"qcuc","baby":"按包裝取出內袋，沖冷開水方便脫模。拆袋倒碗，蒸或微波熱透，拌勻後確認瓜皮柔軟，用匙背壓細。餘量由大人同餐吃。","adult":"","method":"免切小包","box":false},"24":{"key":"spin","baby":"免退冰煮透，去掉硬梗，橫剪成濕軟細末。","adult":"菠菜炒蛋","method":"冷凍免切","box":true},"25":{"key":"froz","baby":"免退冰蒸透，去粗皮，用匙背壓碎。","adult":"香煎櫛瓜","method":"冷凍免切","box":true}};
const extraGrains={"3":{"key":"roomy","grams":60,"rice":0,"step":"選吃過的無硬粒口味，約 4 顆共 60 g。免退冰，依包裝用電鍋蒸透，趁柔軟撕成小薄片，放到不燙再逐片給。不要整顆餵或捏成球，黏口就換軟飯。","allergy":"小麥，部分含芝麻、大豆","adult":""},"4":{"key":"plainBun","grams":60,"rice":0,"step":"按原重分裝，每份 60 g。免退冰，依包裝用電鍋蒸透，趁柔軟撕成小薄片，放到不燙再逐片給。不要整顆餵或捏成球，黏口就換軟飯。","allergy":"小麥","adult":""},"5":{"key":"pumpBun","grams":60,"rice":0,"step":"按原重分裝，每份 60 g。免退冰，依包裝用電鍋蒸透，趁柔軟撕成小薄片，放到不燙再逐片給。不要整顆餵或捏成球，黏口就換軟飯。","allergy":"小麥","adult":""},"6":{"key":"yamBun","grams":60,"rice":0,"step":"按原重分裝，每份 60 g。免退冰，依包裝用電鍋蒸透，趁柔軟撕成小薄片，放到不燙再逐片給。不要整顆餵或捏成球，黏口就換軟飯。","allergy":"小麥","adult":""},"7":{"key":"riceBread","grams":60,"rice":0,"step":"依包裝解凍，去硬皮，撕成小薄片。偏 Q，若黏口或咬不斷就改用白飯。","allergy":"小麥、奶","adult":""},"8":{"key":"corn","grams":42,"rice":30,"step":"甜玉米煮軟刮下，壓碎過篩去皮，確認無整粒，另盛在飯旁。只劃刀仍可能掉出整粒，先不直接拿玉米棒啃。","allergy":"","adult":"玉米排骨湯"},"9":{"key":"pumpkin","grams":85,"rice":20,"step":"南瓜丁免退冰，蒸到軟透，去硬皮壓散，和飯分開放。","allergy":"","adult":"南瓜濃湯"},"10":{"key":"yam","grams":55,"rice":20,"step":"地瓜去皮蒸透，去粗絲，壓散加少量溫水潤口。","allergy":"","adult":"烤地瓜","raw":"地瓜"},"11":{"key":"potato","grams":90,"rice":20,"step":"馬鈴薯去皮蒸透，壓成鬆散小碎塊，拌少量水，避免乾黏。","allergy":"","adult":"馬鈴薯燉肉","raw":"馬鈴薯"}};
const extraMains={"siu":{"grams":40,"step":"免退冰，電鍋蒸約 10 分鐘，剖開確認中心全熟。剪短餛飩皮，把肉餡、香菇和洋蔥壓成濕軟細末。切勿整顆餵。","minutes":10,"unit":10,"na":76},"pearl":{"grams":40,"step":"免退冰，電鍋蒸約 12 分鐘，剖開確認中心全熟。把外層白米、藜麥和豬肉全部壓散，再拌少許蒸汁。切勿整顆餵。","minutes":12,"unit":20,"na":26},"lion":{"grams":48,"step":"免退冰，電鍋蒸約 12 分鐘，剖開確認中心全熟。剪斷蘋果絲和洋蔥，肉丸加少量溫開水徹底壓成細末。切勿整顆餵。","minutes":12,"unit":24,"na":24},"nugget":{"grams":40,"step":"取 2 顆，免退冰，依包裝電鍋蒸至中心 74°C。去韌皮，雞肉剁細，玉米逐粒壓碎，拌水潤口。咬不動就換雞肉泥。","minutes":12,"unit":20},"dumpling":{"grams":30,"step":"免退冰，滾水煮約 5–8 分鐘，切開確認肉餡全熟。皮和纖維剪短，餡壓細，別整顆餵。另蒸嫩豆腐 50 g 壓散。","minutes":10,"tofu":50},"wonton":{"grams":32,"step":"免退冰，滾水煮約 5 分鐘，切開確認肉餡全熟。皮和纖維剪短，餡壓細，別整顆餵。另蒸嫩豆腐 50 g 壓散。","minutes":10,"tofu":50},"sauce":{"grams":30,"step":"雞蛋 1 顆打散炒至全熟嫩碎。拌醬倒入碗內依包裝熱透，取 30 g 去筋壓細，和蛋分開盛。餘醬大人同餐用。","minutes":10,"egg":1}};
const vegetableIndex={"zuc":8,"loof":9,"winter":10,"napa":11,"pak":12,"kom":13,"ama":14,"pep":15,"bby":16,"mush":17,"qleaf":18,"qspin":19,"qkom":20,"qpak":21,"qcar":22,"qcuc":23,"spin":24,"froz":25};
const familyKeys=new Set(["corn","zuc","loof","winter","napa","pak","kom","ama","pep","bby","mush","spin","froz","pumpkin","yam","potato"]);
const allVegKeys=["bro","cab","car","tom","onion","bok","px","am","sun","pxgreen","zuc","loof","winter","napa","pak","kom","ama","pep","bby","mush","qleaf","qspin","qkom","qpak","qcar","qcuc","spin","froz"];
const steamBread="免退冰，依包裝用電鍋蒸透，趁柔軟撕成小薄片，放到不燙再逐片給。不要整顆餵或捏成球，黏口就換軟飯。";
const boxSide=v=>extraSides[v]?extraSides[v].box:v!==3;
const isPouch=k=>extraSides[vegetableIndex[k]]?.method==='免切小包';
function grainItems(b){
 const g=extraGrains[b];
 if(g)return {...(g.rice?{rice:g.rice}:{}),[g.key]:g.grams};
 return b===2?{bread:60}:{rice:40};
}
function riceBreakdown(w){
 const counts={};
 for(const d of w.menu){
  const grams=grainItems(d.b).rice;
  if(grams)add(counts,grams*2,1);
 }
 return Object.entries(counts).map(([g,n])=>g+' g × '+n+' 盒').join('、');
}
function sideItems(v,grams){
 if(extraSides[v]){
  const k=extraSides[v].key;
  return k==='mush'?{mush:10,cab:grams-10}:{[k]:grams};
 }
 if(marketVeg[v])return {[marketVeg[v]]:grams};
 if(v===0)return {bro:grams};
 if(v===1)return {cab:grams};
 if(v===2)return {bro:grams-10,car:10};
 return {bok:20,...(grams>20?{bro:grams-20}:{})};
}
function packLine(w,k,n){
 const size=packs[k],m=extraMains[k];
 const boxes=Math.ceil(n/size);
 if(isPouch(k)){

  const units=w.menu.reduce((sum,d)=>sum+Math.ceil((meal(w,d).items[k]||0)/20),0);
  return {boxes:Math.ceil(units/5),tip:'按每餐拆袋計，共 '+units+' 小包。開袋餘量大人同餐吃'};
 }
 if(share[k])return {boxes,tip:'寶寶可食量，整份價格供參考，留意去皮去芯耗損。大人可做'+share[k].adult};
 if(k==='sauce')return {boxes:Math.ceil(n/30/4),tip:'每晚開 1 包，寶寶取 30 g，餘量大人當餐分食'};
 if(m)return {boxes,tip:(m.unit?'共 '+n/m.unit+' 份，每份 '+m.unit+' g。':'連皮餡按重量分。')+'按包裝充分煮熟，剪碎壓散'};
 if(k==='riceBread')return {boxes,tip:'偏 Q，確認能輕易撕碎、不黏口再用'};
 if(k==='pumpkin'||k==='spin'||k==='froz')return {boxes,tip:'冷凍免切，分取後充分煮軟再壓碎'};
 return {boxes,tip:'按原重分裝，電鍋蒸透再撕小薄片'};
}
function mealEstimate(r,compact=false){
 if(r.kcal===null)return '市售品營養未完整標示，請核對外盒';
 return (r.grain?'依主食代換估算 ':'約 ')+r.kcal+' kcal'+(compact?'':'　·　蛋白質 '+r.prot+' g');
}
function familyPrep(w){
 const tasks=[],byKey=new Map();
 for(const [i,d] of w.menu.entries()){
  const g=extraGrains[d.b],veg=extraSides[d.v];
  for(const item of [g,veg].filter(Boolean)){
   const k=item.key;
   if(!byKey.has(k))byKey.set(k,{item,days:[],sum:0,boxed:0});
   const entry=byKey.get(k),qty=meal(w,d).items[k];
   entry.days.push('週'+days[i]+' '+qty+' g'+(k==='mush'?' 配高麗菜 '+meal(w,d).mix.cab+' g':'')+(d.busy?' 裝盒':''));
   entry.sum+=qty;
   if(d.busy)entry.boxed+=qty;
  }
 }
 for(const [k,{item,days:dates,sum,boxed}] of byKey){
  const label=item.adult?'共買分煮':'分次取用';
  const allocation=boxed?'其中 '+boxed+' g 在備料日煮熟切碎，分格速冷冷凍。':'';
  const rest=sum>boxed?(item.adult?'一般日用量留到當餐另煮。':k==='riceBread'?'依包裝保存，食用前解凍。':'依包裝保存，當餐再加熱。'):'';
  tasks.push([raw[k][0],sum+' g',label+'　'+dates.join('、')+'。',item.baby||item.step,
  allocation+rest+(item.adult?'成人份另留，可做'+item.adult+'。':'')]);
 }
 if(w.menu.some(d=>d.m==='sauce'))tasks.push(['茄汁高湯燉牛肉拌醬','每晚 1 包','搭配全熟蛋，開封前依標示常溫保存。',extraMains.sauce.step,'幼兒份只有 30 g，剩下的給大人。']);
 return tasks;
}
function familyNote(d,r){
 const entries=[r.grain,r.veg].filter(x=>x?.adult);
 if(!entries.length)return '';
 return '<div class="familyNote"><h3>'+(typeof icon==='function'?icon('leaf',18):'')+'全家共買，分開煮</h3>'+entries.map(x=>{
  const weight=r.items[x.key];
  return '<p><b>'+raw[x.key][0]+'</b>　先留 '+weight+' g 給寶寶'+(d.busy?'，備料時就煮好裝盒':'')+'。大人可做'+x.adult+'。</p>';
 }).join('')+'</div>';
}

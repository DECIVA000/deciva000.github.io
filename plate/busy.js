'use strict';
const busyText={"fixed":"固定","extra":"臨時"};
const boxSteps=["取出當天的熟食盒。打開透氣孔或鬆蓋，用微波解凍功能，確認每格都沒有冰芯。","立刻接著微波加熱，中途逐格攪散。依微波爐說明靜置後，在各格多處確認中心達 74°C。","每格分別拌勻，放涼試溫後再餵。只復熱一次，吃剩的丟棄。"];
function boxedDays(week){
 return week.menu.flatMap((d,i)=>d.busy?[i]:[]);
}
function boxMeal(w,d){
 const r=meal({...w,fruit:false},{...d,busy:''});
 const sauced=d.m==='a';
 r.vol[0][3]='已煮熟，分格裝盒';
 r.vol[1][3]=sauced?'含生肉 35 g、蔬菜 30 g':d.m==='salmon'?'備料時已去刺壓碎':'備料時已蒸熟壓細';
 r.vol[2][3]=r.components+'，已煮軟';
 r.oilText='備料時已加 5 g';
 r.label=busyText[d.busy]+'忙碌日';
 r.steps=boxSteps;
 r.min=null;
 return r;
}
function boxDescription(w,i){
 const d=w.menu[i],r=meal(w,d);
 return `週${days[i]}　熟飯 80 g ＋ ${r.main}${d.m==='a'?' 1 份':d.m==='chicken'?'（生重 30 g）':'（生重 35 g）'} ＋ ${r.components}，菜拌油 ${d.m==='a'?2:5} g。`;
}

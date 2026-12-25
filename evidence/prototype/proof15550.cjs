const assert=require("node:assert/strict");
const clues=[
 {kind:'locked',from:18*60+20,until:18*60+35},
 {kind:'water',at:18*60+30,cm:20},
 {kind:'lift',floors:[3]},
 {kind:'cross',at:18*60+34,identified:true},
 {kind:'standing',until:18*60+45},
 {kind:'path',dryRoutes:0}];
function conflicts(cards){
 const m=Object.fromEntries(cards.map(e=>[e.kind,e]));
 return !!(m.cross?.identified && m.water?.cm>0 && m.path?.dryRoutes===0 &&
    m.water.at<=m.cross.at && m.cross.at<m.standing?.until);
}
function minimal(cards){
 return conflicts(cards)&&cards.every((_,i)=>!conflicts(cards.filter((v,j)=>i!==j)));
}
const answers=[];
for(let mask=0;mask<64;mask++){
 const active=clues.filter((_,i)=>mask>>i&1);
 if(minimal(active))answers.push(active.map(e=>e.kind));
}
assert.deepEqual(answers,[["water","cross","standing","path"]]);
for(const [key,value] of [['at',18*60+29],['at',18*60+45],['identified',false]]){
 const changed=structuredClone(clues);changed[3][key]=value;assert(!conflicts(changed));
}
const dry=structuredClone(clues);dry[5].dryRoutes=1;assert.equal(conflicts(dry),false);
console.log(JSON.stringify({subsets:64,answers,controls:4}));

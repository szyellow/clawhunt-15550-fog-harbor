'use strict';
const W=1280,H=800,letters='ABCDEF',starter=location.pathname.includes('starter');
const ink='#112f3b',paper='#f5efe1',teal='#087770',gold='#f6c26b',light='#a9c8c7';
const surface=document.createElement('canvas');surface.width=W;surface.height=H;
const g=surface.getContext('2d');
function box(x,y,w,h,fill,r=0){
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();
}
function path(points,c,width=2,solid=false){
  g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
  if(solid){g.fillStyle=c;g.closePath();g.fill()}else{g.strokeStyle=c;g.lineWidth=width;g.stroke()}
}
function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
function text(s,x,y,n,c,weight=500,align='left',max=1200){
  g.fillStyle=c;g.font=weight+' '+n+'px "Microsoft YaHei","PingFang SC",sans-serif';
  g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y,max);
}
function drawHarbor(){
  g.save();g.beginPath();g.roundRect(36,112,530,178,14);g.clip();g.translate(36,112);
  const grad=g.createLinearGradient(0,0,0,142);grad.addColorStop(0,index?'#353a68':'#37596a');grad.addColorStop(1,index?'#b4a4c9':'#edb87b');
  box(0,0,530,180,grad);dot(387,index?42:61,index?24:32,index?'#f9efdd':'#ffe2a1');
  for(let i=0;i<2;i++){
    let off=i*15;path([[0,72+off],[66,46+off],[142,84+off],[201,64+off],[300,90+off],[362,69+off],[458,83+off],[520,49+off],[540,70],[540,135],[0,135]],i?'#49686c':'#748584',1,true)
  }
  box(0,113,530,90,'#326679');
  for(let i=0;i<80;i++)box((i*127)%530,116+i*41%62,4+i*19%42,1.4,i%4?'#719295':'#bbafa0');
  for(let i=0;i<13;i++)box(376+Math.sin(i*6.7)*25,116+4*i,10+i%5*4,2,'#f1c887');
  const navy='#173848';
  for(let i=0;i<4;i++){
    let x=i*48;path([[x,124],[x,92],[x+24,80],[x+48,92],[x+48,124]],navy,1,true);
    for(let k=0;k<4;k++)box(x+5+k*10,97,6,8,(i+k)%3?'#41626a':gold);
  }
  path([[69,96],[91,21],[99,21],[118,94]],navy,5);path([[46,38],[97,18],[229,44],[46,44],[46,38]],navy,4);
  for(let i=0;i<7;i++)path([[50+21*i,43],[71+21*i,29+i*2],[71+21*i,43]],navy,1);
  path([[201,42],[201,73],[206,75],[209,71]],navy,2);
  box(0,118,250,10,navy);for(let i=0;i<10;i++)box(12+i*23,128,6,15,navy);
  path([[249,111],[348,111],[334,123],[265,123]],navy,1,true);box(278,96,41,16,navy);
  box(285,99,23,5,gold);box(299,81,3,16,navy);
  path([[443,121],[455,40],[472,40],[485,121]],'#f5e1bc',1,true);
  for(const y of [58,87])box(456-(y-38)*.135,y,16+(y-38)*.27,13,'#b75637');
  box(450,36,27,6,navy);box(454,20,19,16,navy);box(458,24,11,8,'#ffe99a');
  path([[448,21],[464,10],[479,21]],navy,1,true);
  path([[409,127],[424,112],[497,106],[530,94],[530,140],[470,132]],navy,1,true);
  box(0,146,530,32,'#112f3bda');text(current().location,18,162,14,paper,600);text('剖面  /  0'+(index+1),510,162,13,light,500,'right');
  g.restore()
}
let index=0,choice=[],result=null,checks=0,sprite,layer,cleared=false;
function current(){return CASES[index]}
function selected(){return choice.map(i=>current().cards[i])}
function state(){return {index,selected:choice.map(i=>letters[i]).join(''),result,checks,cleared}}
function timeline(){
  const lookup=k=>selected().find(c=>c.kind===k),w=lookup('water'),d=lookup('drain'),cross=lookup('cross'),p=lookup('path'),badge=lookup('badge');
  box(36,424,530,203,'#163c49',14);text('时间轴与通道剖面',55,449,17,paper,700);
  text('仅绘入已选记录',545,449,13,light,500,'right');
  const x=t=>70+(t-1100)*15.4;
  if(w&&d)box(x(w.at),488,x(d.until)-x(w.at),17,'#339f9e',2);
  for(let i=0;i<=30;i++){
    const left=x(1100+i);box(left,505,1,i%5?4:8,'#87a3a7');
    if(!(i%5))text(clock(1100+i),left,526,12,light,500,'center')
  }
  if(w)dot(x(w.at),496,5,'#6de5d3');
  if(d){dot(x(d.until),496,6,'#6de5d3');dot(x(d.until),496,3,'#163c49')}
  for(const a of [cross,badge])if(a){
    const cx=x(a.at);const c=a.identified?gold:'#cfb3f0';
    box(cx-1,483,2,23,c);text((a.identified?'本人 ':'卡 ')+clock(a.at),cx,475,13,c,700,'center')
  }
  const shade='#88aaaa';
  path([[58,557],[75,557],[92,597],[234,597],[251,557],[268,557]],shade,4);
  if(w){box(92,579,142,16,'#3ba3a3');text(w.cm+' cm',161,568,14,paper,600,'center')}
  if(p)path([[67,548],[105,589],[222,589],[259,548]],gold,2);
  text(p?'步行 · 全段无旁路':'未选路线勘验',287,560,15,p?gold:light,600);
  text(w&&d?clock(w.at)+' 起积水，'+clock(d.until)+' 排干':'待补齐水尺和排水记录',287,588,15,paper);
}
function paint(){
  const data=current();box(0,0,W,H,'#0c2835');box(0,0,W,6,gold);
  for(let x=35;x<1250;x+=10)box(x,89,1,4+(x%50===35?4:0),'#30505b');
  dot(58,48,21,gold);path([[44,50],[71,50],[65,59],[51,59]],ink,1,true);path([[56,47],[56,33],[68,47]],ink,1,true);
  text('雾港档案',94,45,30,paper,800);text('潮 汐 时 刻',244,47,17,gold,600);
  text((starter?'起始工程  /  ':'')+'案卷  0'+(index+1)+'  /  02     '+data.title,1242,47,20,paper,600,'right');
  drawHarbor();timeline();
  box(36,305,530,105,paper,13);text(data.person+'  /  '+data.job,55,331,16,teal,700);
  text('当事人陈述',545,331,14,'#65787b',500,'right');
  text(data.claim,54,371,20,ink,700,'left',493);
  text('取证板',601,133,23,paper,700);text('选取最少证据，判断陈述是否被推翻',700,133,16,light);
  text(choice.length+' / 6',1240,133,18,gold,700,'right');
  data.cards.forEach((c,i)=>{
    const y=162+i*79,on=choice.includes(i);
    box(600,y,644,70,on?'#c5efe2':'#f0ede3',10);
    if(on)box(600,y+8,5,54,'#40ccb8',2);
    box(616,y+13,44,44,on?teal:'#dbe0d8',8);
    text(letters[i],638,y+35,21,on?'white':ink,800,'center');
    text(c.title,677,y+21,17,on?teal:ink,700);
    text(detail(c,data.person),677,y+47,16,'#324d56',500,'left',504);
    dot(1214,y+35,12,on?teal:'#b3c5c1');
    if(on)path([[1208,y+35],[1212,y+39],[1220,y+30]],'#fff',2.4);
    else dot(1214,y+35,10,'#f0ede3')
  });
  const good=result?.type==='solved';
  box(36,648,1208,86,good?'#11594f':'#1c4350',13);
  text(result?({solved:cleared?'两案归档 · 复盘完成':'证据链成立 · 陈述矛盾',insufficient:'证据不足 · 继续调查',redundant:'仍有冗余 · 尝试撤销',todo:'起始工程 · 待实现'})[result.type]:'调查提示',56,672,17,gold,700);
  text(result?.reason||'点选线索或按 A–F，再次选择可撤销。只认本人通行，刷卡不等于本人到场。',56,706,17,paper,500,'left',815);
  box(901,665,110,52,'#315764',9);text('重置  R',956,691,16,paper,600,'center');
  box(1025,665,201,52,gold,9);text(good?(index===0?'下一案   ↵':'回到首案   ↵'):'核对证据   ↵',1125,691,19,ink,700,'center');
  text('A – F   选取 / 撤销      ENTER   核对 / 继续      R   重置本案',38,766,15,light);
  text('●  积水起点     ○  排干时刻     │  通行记录',1241,766,14,light,500,'right');
  if(sprite)layer.removeChild(sprite,true);
  sprite=new cc.Sprite(surface);sprite.setPosition(W/2,H/2);layer.addChild(sprite)
}
function reset(){choice=[];result=null;checks=0;cleared=false}
function act(key){
  if(key==='R')reset();
  else if(key==='Enter'){
    if(result?.type==='solved'){index=1-index;reset()}
    else {checks++;result=evaluate(selected());cleared=index===1&&result.type==='solved'}
  }else if(letters.includes(key)&&key.length===1){
    const i=letters.indexOf(key);choice=choice.includes(i)?choice.filter(j=>j!==i):choice.concat(i);
    result=null;cleared=false
  }else return;
  paint()
}
function clickAt(x,y){
  const row=Math.floor((y-162)/79);
  if(x>=600&&x<=1244&&row>=0&&row<6&&y-162-row*79<=70)act(letters[row]);
  if(y>=665&&y<=717){
    if(x>=901&&x<=1011)act('R');
    if(x>=1025&&x<=1226)act('Enter')
  }
}
cc.game.onStart=function(){
  cc.view.setDesignResolutionSize(W,H,cc.ResolutionPolicy.SHOW_ALL);
  cc.view.resizeWithBrowserSize(true);
  const Harbor=cc.Scene.extend({onEnter:function(){
    this._super();
    layer=new cc.Layer();this.addChild(layer);paint();
    cc.eventManager.addListener({event:cc.EventListener.MOUSE,onMouseUp:function(e){
      const p=e.getLocation();if(e.getButton()===0)clickAt(p.x,H-p.y)
    }},layer);
    cc.eventManager.addListener({event:cc.EventListener.KEYBOARD,onKeyReleased:function(k){
      if(k===13)act('Enter');else if(k===82||(k>=65&&k<=70))act(String.fromCharCode(k))
    }},layer);
    cc.game.canvas.setAttribute('tabindex','0');cc.game.canvas.focus();
    window.harbor={state,engine:cc.ENGINE_VERSION}
  }});
  cc.director.runScene(new Harbor())
};
cc.game.run();





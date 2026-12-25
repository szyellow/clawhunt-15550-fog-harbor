/* Original evidence-grid prototype for ClawHunt #15550. */
var clues=[
  {id:'a',name:'闸门日志',text:'18:20—18:35 维修锁定；管理员钥匙未离开值班台。'},
  {id:'b',name:'水尺记录',text:'18:30 起低位通道地面水深 20 厘米。'},
  {id:'c',name:'电梯传感器',text:'18:32—18:36 轿厢停在三层；载重变化为零。'},
  {id:'d',name:'门禁卡记录',text:'本人卡片 18:34 在低位通道出口刷出。'},
  {id:'e',name:'排水检修单',text:'排水泵检修，通道积水未退至 18:45。'},
  {id:'f',name:'通道勘验图',text:'全程无高台或干燥旁路；步行必须涉水。'}
];
var witness={name:'林禾（夜班修复员）',claim:'“我今晚始终穿着这双没沾水的鞋步行，没进积水区。”'};
var gameState={selected:[],result:'',checks:0};
function verifyChoice(ids){var s=ids.slice().sort().join('');return s==='bdef';}
window.__caseTest={verify:verifyChoice,state:gameState};
function resetCase(){gameState.selected=[];gameState.result='';}
function textNode(text,size,color,width){var n=new cc.LabelTTF(text,'Arial',size,cc.size(width||820,0),cc.TEXT_ALIGNMENT_LEFT);n.setColor(cc.color(color));n.setAnchorPoint(0,1);return n;}
cc.game.onStart=function(){
var CaseLayer=cc.Layer.extend({
 onEnter:function(){this._super();this.drawCase();},
 drawCase:function(){
  this.removeAllChildren(true);var w=cc.director.getWinSize().width,h=cc.director.getWinSize().height;
  var bg=new cc.LayerColor(cc.color(7,18,27,255),w,h);this.addChild(bg);
  var title=textNode('雾港档案  /  04',29,'#8ee0d0',w-60);title.setPosition(30,h-28);this.addChild(title);
  var sub=textNode('潮汐时刻 · 推理档案',17,'#91a9b6',w-60);sub.setPosition(30,h-66);this.addChild(sub);
  var left=textNode('案件陈述',18,'#e8f0ef',w-60);left.setPosition(30,h-108);this.addChild(left);
  var story=textNode('18:36，港口档案室封存图遗失。林禾称自己全程穿干鞋步行，未进积水区。\n判断这句话能否成立，并选择完整且直接证明矛盾的证据链。',15,'#c3d3d8',w-60);story.setPosition(30,h-139);this.addChild(story);
  var witnessText=textNode(witness.name+'  '+witness.claim,15,'#f5d18c',w-60);witnessText.setPosition(30,h-214);this.addChild(witnessText);
  var gridY=h-268;
  clues.forEach((c,i)=>{var col=i%2,row=Math.floor(i/2),x=30+col*(w/2),y=gridY-row*69;var selected=gameState.selected.indexOf(c.id)>=0;
   var card=new cc.LayerColor(selected?cc.color(21,75,75,255):cc.color(18,36,48,255),w/2-42,57);card.setPosition(x,y-57);this.addChild(card);
   var label=textNode(c.id.toUpperCase()+'  '+(selected?'✓ ':'＋ ')+c.name+'\n'+c.text,13,selected?'#a5f2dc':'#d0dce0',w/2-58);label.setPosition(x+12,y-9);this.addChild(label);
   var hit=new cc.MenuItemFont('',function(){var k=gameState.selected.indexOf(c.id);if(k>=0)gameState.selected.splice(k,1);else gameState.selected.push(c.id);gameState.result='';this.drawCase();}.bind(this));hit.setContentSize(w/2-42,57);hit.setPosition(x+(w/2-42)/2,y-28.5);this.addChild(new cc.Menu(hit));
  });
  var buttonY=82,check=new cc.MenuItemFont('核对证据',function(){gameState.checks++;gameState.result=verifyChoice(gameState.selected)?'推断成立：18:34 刷卡通过时通道有 20 厘米积水，且没有干燥步行路线。':'证据链还不完整或含有干扰项：需证明积水深度、本人通行时间、积水持续状态和无干燥旁路。';this.drawCase();});check.setFontName('Arial');check.setFontSize(18);check.setColor(cc.color(7,24,30));var plate=new cc.LayerColor(cc.color(102,220,196,255),180,42);plate.setPosition(30,buttonY-18);this.addChild(plate);check.setPosition(120,buttonY);this.addChild(new cc.Menu(check));var buttonText=textNode('核对证据',16,'#07181e',150);buttonText.setPosition(58,buttonY+8);this.addChild(buttonText);
  var clear=new cc.MenuItemFont('清空重选',function(){resetCase();this.drawCase();}.bind(this));clear.setFontName('Arial');clear.setFontSize(16);clear.setColor(cc.color(142,224,208));clear.setPosition(250,buttonY);this.addChild(new cc.Menu(clear));
  var status=textNode(gameState.result||'选择线索后核对。水深 + 刷卡时间 + 排水状态 + 无干燥旁路，缺一不可。',14,gameState.result.indexOf('成立')>=0?'#8ee0d0':'#b2c4ca',w-60);status.setPosition(30,48);this.addChild(status);
  var footer=textNode('按 A–F 选择线索 · Enter 核对 · R 重开   /   原型 · 单案可复现 · 原创线索',11,'#8297a0',w-60);footer.setPosition(30,20);this.addChild(footer);
 }
});
var CaseScene=cc.Scene.extend({onEnter:function(){this._super();this.addChild(new CaseLayer());}});
cc.view.setDesignResolutionSize(900,650,cc.ResolutionPolicy.SHOW_ALL);cc.director.runScene(new CaseScene());
document.addEventListener('keydown',function(ev){
 var k=ev.key.toLowerCase();
 if(k.length===1&&k>='a'&&k<='f'){var i=gameState.selected.indexOf(k);if(i>=0)gameState.selected.splice(i,1);else gameState.selected.push(k);gameState.result='';}
 else if(k==='enter'){gameState.checks++;gameState.result=verifyChoice(gameState.selected)?'推断成立：18:34 刷卡通过时通道有 20 厘米积水，且没有干燥步行路线。':'证据链还不完整或含有干扰项：需证明积水深度、本人通行时间、积水持续状态和无干燥旁路。';}
 else if(k==='r'){resetCase();}
 else{return;}
 var scene=cc.director.getRunningScene();if(scene&&scene.getChildren()[0])scene.getChildren()[0].drawCase();
});
};
cc.game.run();

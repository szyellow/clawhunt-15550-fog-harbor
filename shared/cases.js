// Minutes since midnight on the same local calendar day.
const CASES = [
  {title:'西堤离港记录', location:'西堤 · 低位通道', person:'林禾', job:'夜班修复员', claim:'“我全程穿着这双鞋步行离港，鞋底没碰过水。”',
   cards:[
     {kind:'gate',title:'闸门日志',note:'18:20 至 18:35，北仓库门锁定，钥匙留在值班台。'},
     {kind:'water',title:'西堤水尺',at:1110,cm:20},
     {kind:'lift',title:'电梯传感器',note:'18:32 至 18:36，货梯停在三层，载重未变。'},
     {kind:'cross',title:'通道影像',at:1114,identified:true},
     {kind:'drain',title:'排水检修单',until:1125},
     {kind:'path',title:'步行路线勘验',dryRoutes:0}
   ]},
  {title:'东栈桥的两条记录',location:'东栈桥 · 检修廊',person:'于澄',job:'渡船调度员',claim:'“我离开栈桥时一路步行，脚下始终是干的。”',
   cards:[
     {kind:'path',title:'栈桥截面图',dryRoutes:0},
     {kind:'badge',title:'出入口读卡器',at:1110,identified:false},
     {kind:'drain',title:'泵房交接记录',until:1120},
     {kind:'water',title:'栈桥水尺',at:1104,cm:12},
     {kind:'cross',title:'巡检员随身录像',at:1119,identified:true},
     {kind:'light',title:'灯标日志',note:'18:27，防波堤灯标自动切换至夜间模式。'}
   ]}
];
function clock(t){return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')}
function detail(c,person){
  if(c.kind==='water')return clock(c.at)+' 起，行走面出现积水，实测水深 '+c.cm+' 厘米。';
  if(c.kind==='drain')return '本轮积水连续未退，直至 '+clock(c.until)+' 排干。';
  if(c.kind==='cross')return clock(c.at)+(c.identified?'，影像核实'+person+'本人在通道内步行。':'，通道内有人步行，影像无法辨认身份。');
  if(c.kind==='badge')return clock(c.at)+'，'+person+'的卡被刷过，未核验持卡人。';
  if(c.kind==='path')return c.dryRoutes?'有可绕行的干燥踏板。':'积水覆盖整段路面，无高台、踏板或干燥旁路。';
  return c.note;
}



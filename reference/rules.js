// This pure predicate consumes facts only. It knows neither key labels nor case numbers.
function infer(facts){
  const get=k=>facts.find(f=>f.kind===k);
  const water=get('water'), drain=get('drain'), cross=get('cross'), path=get('path');
  const missing=[];
  if(!water || !(water.cm>0))missing.push('积水起点与深度');
  if(!drain)missing.push('连续积水的终点');
  if(!cross || cross.identified!==true)missing.push('可辨认本人的通行时间');
  if(!path || path.dryRoutes!==0)missing.push('排除干燥旁路');
  if(missing.length)return {ok:false,reason:'还需核实：'+missing.join('、')+'。'};
  if(!(water.at <= cross.at && cross.at < drain.until)){
    return {ok:false,reason:'本人通行时间不在积水区间内。排干时刻起已无积水。'};
  }
  return {ok:true,reason:clock(water.at)+' ≤ '+clock(cross.at)+' < '+clock(drain.until)+'。本人步行时全路积水，鞋底必然接触水。'};
}
function evaluate(facts){
  const verdict=infer(facts);
  if(!verdict.ok)return {type:'insufficient',reason:verdict.reason};
  const extra=facts.filter((_,i)=>infer(facts.filter((_,j)=>i!==j)).ok);
  if(extra.length)return {type:'redundant',reason:'证据充分，但去掉「'+extra[0].title+'」后依然成立。请精简。'};
  return {type:'solved',reason:verdict.reason};
}


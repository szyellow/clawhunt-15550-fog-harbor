// Independent fixture oracle and in-memory mutation. No evaluation of external input.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const load=name=>fs.readFileSync(__dirname+'/../'+name,'utf8');
function logic(mutant=false){
  const ctx=vm.createContext({});
  const source=load('reference/rules.js'), op='cross.at < drain.until';
  assert.ok(source.includes(op));
  vm.runInContext(load('shared/cases.js')+'\n'+(mutant?source.replace(op,'cross.at <= drain.until'):source),ctx);
  const cases=vm.runInContext('CASES',ctx), evaluate=ctx.evaluate;
  const controls=[];
  function check(name,rows,expected){
    const actual=evaluate(rows).type;
    assert.equal(actual,expected,JSON.stringify({name,rows,expected,actual}));
    controls.push({name,expected,actual})
  }
  const rows=cases[0].cards.filter(x=>['water','cross','drain','path'].includes(x.kind));
  const change=(kind,patch)=>rows.map(x=>x.kind===kind?{...x,...patch}:x);
  check('18:29',change('cross',{at:1109}),'insufficient');
  check('18:30',change('cross',{at:1110}),'solved');
  check('18:44',change('cross',{at:1124}),'solved');
  check('18:45',change('cross',{at:1125}),'insufficient');
  check('anonymous',change('cross',{identified:false}),'insufficient');
  check('detour',change('path',{dryRoutes:1}),'insufficient');
  check('dry',change('water',{cm:0}),'insufficient');
  check('earlier drain',change('drain',{until:1113}),'insufficient');
  check('card only',[...rows.filter(x=>x.kind!=='cross'),{kind:'badge',at:1114,identified:false}],'insufficient');
  // Expected sets are declared by an independently transcribed story key, not by the game.
  const keys=['BDEF','ACDE'],subsets=[];
  for(const [i,c] of cases.entries()){
    const all=c.cards.map((x,j)=>({x,key:'ABCDEF'[j]}));
    for(let mask=0;mask<64;mask++){
      const selected=all.filter((_,j)=>(mask>>j)&1);
      const input=selected.map(s=>s.key).join('');
      const sufficient=[...keys[i]].every(k=>input.includes(k));
      const expected=sufficient?(input.length===4?'solved':'redundant'):'insufficient';
      for(const order of [selected,selected.slice().reverse(),selected.slice(1).concat(selected.slice(0,1))]){
        const actual=evaluate(order.map(s=>s.x)).type;
        assert.equal(actual,expected,JSON.stringify({i,input,mask,expected,actual,order:order.map(s=>s.key)}));
      }
      subsets.push({i,mask,input,expected});
    }
  }
  return {subsets,controls}
}
if(require.main===module){
 const {subsets,controls}=logic(process.argv.includes('--mutant'));
 console.log('PASS',subsets.length,'subsets × 3 orders,',controls.length,'controls');
}
module.exports=logic;


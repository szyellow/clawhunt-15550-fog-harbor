const {chromium}=require('playwright');
const assert=require('node:assert/strict'),cp=require('node:child_process'),fs=require('node:fs'),path=require('node:path');
const {once}=require('node:events');
const root=path.join(__dirname,'..'),out=path.resolve(process.env.RESULTS_DIR||path.join(root,'artifacts'));
fs.mkdirSync(out,{recursive:true});
function save(name,obj){fs.writeFileSync(path.join(out,name),JSON.stringify(obj,null,2)+'\n')}
const {subsets,controls}=require('./logic.cjs')();
const bad=cp.spawnSync(process.execPath,[path.join(__dirname,'logic.cjs'),'--mutant'],{encoding:'utf8'});
assert.equal(bad.status,1);assert.match(bad.stderr,/18:45/);assert.match(bad.stderr,/insufficient/);assert.match(bad.stderr,/solved/);
const failure=bad.stderr.split('\n').find(s=>s.includes('18:45')).trim();
fs.writeFileSync(path.join(out,'mutation.txt'),'node tests/logic.cjs --mutant\nexit 1\n'+failure+'\n');
async function replay(){
 const server=cp.spawn(process.env.PYTHON||'python',['-u','serve.py','--port','0'],{cwd:root,stdio:['ignore','pipe','ignore']});
 let browser;
 try{
   const [data]=await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('serve.py exited before startup')})]);
   const url=String(data).trim();assert.match(url,/^http:\/\/127\.0\.0\.1:\d+\/$/);
   browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'})});
   const p=await browser.newPage({viewport:{width:1280,height:800}}),errors=[],external=[],steps=[];
   p.setDefaultTimeout(12000);
   p.on('pageerror',e=>errors.push(e.message));
   p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   p.on('request',r=>{if(!r.url().startsWith(url)&&!r.url().startsWith('data:'))external.push(r.url())});
   const get=()=>p.evaluate(()=>window.harbor.state());
   const press=async keys=>{for(const k of keys.split(' '))await p.keyboard.press(k.length===1?k.toLowerCase():k)};
   const shot=async name=>{
     await p.evaluate(()=>new Promise(ok=>setTimeout(ok,125)));
     const s=await get();steps.push({name,...s});
     await p.screenshot({path:path.join(out,name+'.png')});return s
   };
   async function open(target){
     await p.goto(url+target+'/');
     await p.waitForFunction(()=>window.harbor&&cc.director.getRunningScene() instanceof cc.Scene);
     assert.match(await p.evaluate(()=>cc.ENGINE_VERSION),/3\.12/);
   }
   await open('starter');await press('a b Enter');assert.equal((await shot('starter')).result.type,'todo');
   await open('reference');await shot('start');
   await press('a c Enter');assert.equal((await shot('noise')).result.type,'insufficient');
   await press('r b d e Enter');assert.equal((await shot('missing')).result.type,'insufficient');
   await press('a f Enter');assert.equal((await shot('extra')).result.type,'redundant');
   await press('a Enter');assert.equal((await shot('west')).result.type,'solved');
   await press('Enter');assert.deepEqual(await get(),{index:1,selected:'',checks:0,result:null,cleared:false});
   await press('b d e f Enter');assert.equal((await get()).result.type,'insufficient');
   await press('r a b c d Enter');const badge=await shot('badge');assert.equal(badge.result.type,'insufficient');assert.match(badge.result.reason,/本人/);
   await press('b e Enter');assert.ok((await shot('east')).cleared);
   await press('Enter');assert.equal((await get()).index,0);
   // Exercise every subset through actual key events. Re-enter case two after solving case one.
   for(const item of subsets){
     if(item.i===1&&item.mask===0)await press('r b d e f Enter Enter');
     await press(['r',...item.input,'Enter'].join(' '));
     const s=await get();item.actual=s.result?.type;
     assert.ok(s.index===item.i&&s.selected===item.input&&item.actual===item.expected,JSON.stringify({item,s}));
   }
   await press('r e d c a Enter');assert.equal((await get()).result.type,'solved');
   await press('Enter');
   await p.setViewportSize({width:1024,height:720});await p.waitForTimeout(350);
   const cv=await p.locator('canvas#gameCanvas').boundingBox();
   const click=(x,y)=>p.mouse.click(cv.x+cv.width*x/1280,cv.y+cv.height*y/800);
   await click(660,195);assert.equal((await get()).selected,'A');
   await click(940,684);assert.equal((await get()).selected,'');
   for(const i of [5,4,3,1])await click(700,195+i*79);
   await click(1111,685);assert.equal((await shot('mouse')).result.type,'solved');
   await click(1111,685);assert.equal((await get()).index,1);
   await p.evaluate(()=>{const cards=CASES[1].cards;cards.push(cards.shift());act('R')});
   await press('f b c d Enter');assert.equal((await get()).result.type,'solved');
   assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
   const summary={browser:browser.version(),node:process.version,engine:await p.evaluate(()=>cc.ENGINE_VERSION),subsets:subsets.length,permutations:subsets.length*3,controls:controls.length,mutationExit:bad.status,scenes:['starter','reference'],mouse:true,rotatedDeck:true,external,errors,passed:true};
   save('results.json',{summary,steps,controls,subsets});console.log(JSON.stringify(summary))
 }finally{if(browser)await browser.close();server.kill()}
}
replay().catch(e=>{console.error(e);process.exitCode=1});


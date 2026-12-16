/* CONTINUANCE / Node smoke tests. Run: node tests/continuity-smoke.cjs */
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
const html=fs.readFileSync(require('node:path').join(__dirname,'../www/index.html'),'utf8');
const script=html.split('<script>')[1]?.split('</script>')[0];
assert(script,'Main game script missing');
new Function(script);
const vals={},store=new Map(),clearedIntervals=[],intervalCallbacks=new Map();let intervalSequence=0;const app={innerHTML:'',scrollTop:0,querySelector(){return null},querySelectorAll(){return []}};
const dummy={style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},appendChild(){},remove(){},setAttribute(){},getBoundingClientRect(){return {width:300,height:500}}};
const document={body:{dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},style:{},appendChild(){}},getElementById(id){return id==='app'?app:{...dummy,value:vals[id]||''}},querySelector(){return null},querySelectorAll(){return []},addEventListener(){},createElement(){return {...dummy}},createTextNode(){return dummy}};
const window={addEventListener(){},location:{},matchMedia(){return {matches:false}},scrollTo(){}};
const localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
const sandbox={Audio:class {play(){return Promise.resolve()} pause(){} addEventListener(){}},document,window,localStorage,crypto:webcrypto,navigator:{vibrate(){}},setTimeout:()=>0,clearTimeout(){},setInterval:fn=>{const id=++intervalSequence;intervalCallbacks.set(id,fn);return id},clearInterval:id=>{clearedIntervals.push(id);intervalCallbacks.delete(id)},console,confirm:()=>true};
const injected=script.replace(/\brender\(\);\s*\}\)\(\);(?=\s*\/\* When the software keyboard)/,'window.__qa={getState:()=>S,setState:x=>{S=x},DEFAULT,Game:window.Game,trial,renderers:[t1,t2,w3Render,lxRender,crossRender,p6render,p7render,p8render,eqRender,bridgeRender,domRender,ascRender],startHighWater,setScreen:x=>{screen=x},getWaterTimer:()=>window.__waterTimer};\n})();');
assert.notEqual(injected,script,'Could not install smoke test hook');
vm.runInNewContext(injected,sandbox,{timeout:5000});
const q=window.__qa;
assert(q && q.Game);
for(let n=1;n<=12;n++){
 q.setState(JSON.parse(JSON.stringify(q.DEFAULT)));
 const state=q.getState();state.started=true;state.trial=n;state.flags['trialBriefed'+n]=true;
 const out=q.trial(n);
 assert.equal(typeof out,'string');
 assert(out.length>100,'Trial '+n+' rendered');
 console.log('PASS current trial renderer',n);
}
// Trial II countdown must release its polling interval when the player leaves the chamber.
q.setState({...JSON.parse(JSON.stringify(q.DEFAULT)),flags:{t2started:Date.now()},completed:[]});
q.setScreen('trial2');
q.startHighWater();
const waterTimer=q.getWaterTimer();
assert.notEqual(waterTimer,null,'Trial II timer did not start');
q.setScreen('corridor');
intervalCallbacks.get(waterTimer)();
assert(clearedIntervals.includes(waterTimer),'Trial II countdown interval leaked after leaving the chamber');
assert.equal(q.getWaterTimer(),null,'Trial II timer handle was not cleared');
console.log('PASS Trial II countdown cleans up after leaving the chamber');
console.log('Current renderer smoke suite complete');

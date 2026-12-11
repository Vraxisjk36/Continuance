const fs = require('node:fs');
function regression(c){
const assert=(v,m)=>{if(!v)throw Error(m)}, extract=(a,b,n)=>new Function(c.slice(c.indexOf(a),c.indexOf(b,c.indexOf(a)))+";return {"+n+"}")();
for(const m of c.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi))new Function(m[1]);
let result={syntax:true,mazes:0,bridgeRows:0,prison:0,balance:0,paradox:0,escape:0,auction:0,wager:0};
let m=extract("function p6maze","function p6budget","p6maze,p6distance");
let b=extract("function bridgeRowLegacy","function bridgeRender","bridgeRow");
let a=extract("function prisonAdjacent","const ASC_DIALOG","ascPrison,prisonSlide,prisonSolved,ascBalance,balanceCheck,paradoxRules,paradoxCheck,escapeMap,escapeNew,escapeStep,auctionNew,auctionLot,auctionPlay,wagerNew,wagerPlay");
for(let seed=0;seed<100;seed++)for(let stage=0;stage<3;stage++){
let n=[9,13,17][stage];assert(m.p6distance(m.p6maze(seed,n),n)>0,"maze");result.mazes++;
let w={version:4,seed,n:15+5*stage,width:3+stage,row:0,history:[]};for(;w.row<w.n;w.row++){let q=b.bridgeRow(w);assert(q.values.length===w.width&&q.values.filter(v=>v===q.answer).length===1,"bridge");w.history.push(q.answer);result.bridgeRows++}
let p=a.ascPrison(seed,stage);if(stage===2){p.unlocked=true;p.moves=4}for(let j of p.path)assert(a.prisonSlide(p,j),"slide");assert(a.prisonSolved(p),"prison");result.prison++;
let z=a.ascBalance(seed,stage);assert(a.balanceCheck({a:z.answer},z),"balance");result.balance++;
let t=a.paradoxRules(seed,stage);assert(a.paradoxCheck({stage,answers:Object.fromEntries(t.ans.map((v,i)=>[i,v?"T":"F"]))},seed),"paradox");result.paradox++;
let d=a.auctionNew(stage);while(d.round<8+stage){let l=a.auctionLot(d),bid=Math.min(d.cash,l.reserve+12);assert(a.auctionPlay(d,bid<l.reserve?0:bid,seed),"auction");assert(d.cash>=0&&d.rivalCash>=0,"cash")}result.auction++;
let h=a.wagerNew(stage);while(h.hand.length)assert(a.wagerPlay(h,h.hand[0],h.focus[0]?"boost":"plain",seed),"wager");assert(!h.enemy.length,"deck");result.wager++;
}
for(let stage=0;stage<3;stage++){let d=a.escapeNew(stage),m=a.escapeMap(stage),n=m.n;let path=[];for(let x=1;x<n;x++)path.push(x);for(let y=1;y<n;y++)path.push(y*n+n-1);for(let x=n-2;x>=0;x--)path.push((n-1)*n+x);for(let x=1;x<n;x++)path.push((n-1)*n+x);let v;for(let p of path){v=a.escapeStep(d,p);assert(v==="ok"||v==="win","escape")}assert(v==="win","exit");result.escape++}
return result;
}
console.log(regression(fs.readFileSync(require('node:path').join(__dirname,'../www/index.html'),'utf8')));

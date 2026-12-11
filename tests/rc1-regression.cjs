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
for(let stage=0;stage<3;stage++){let m=a.escapeMap(stage),q=[a.escapeNew(stage)],seen=new Set(),win=null;for(let i=0;i<q.length&&!win;i++){let d=q[i];for(let p of [d.pos,d.pos-1,d.pos+1,d.pos-m.n,d.pos+m.n])for(let jam of [false,true]){let z={...d,keys:[...d.keys],history:[...d.history]},v=a.escapeStep(z,p,jam);if(v==="win"){win=z;break}if(v!=="ok")continue;let k=[z.pos,z.turn%12,z.jam,z.keys.slice().sort().join(",")].join("|");if(!seen.has(k)){seen.add(k);q.push(z)}}}assert(win&&win.jam<2+stage,"escape surveillance");result.escape++}
let circuit=extract("function p7buildLegacy","function p7modules","p7build,p7valid");result.circuits=0;for(let n of [6,8,10])for(let seed=0;seed<300;seed++){let w={version:6,n,seed,turns:Object.fromEntries(Array.from({length:n*n},(_,i)=>[i,0])),exchange:true};assert(circuit.p7valid(w,circuit.p7build(w)),"circuit");result.circuits++}
let eq=extract("function eqRound","function eqRender","eqRound");result.eqMatches=0;result.eqRounds=0;for(let level of ["EASY","MEDIUM","HARD"])for(let seed=0;seed<100;seed++){let w={version:3,level,seed,points:[10,10,10,10,10],history:[],round:0};while(w.points[0]>0&&w.points.filter(p=>p>0).length>1&&w.round<500){let z=eq.eqRound(w,(seed+w.round*17)%101);w.history.push(z);w.round++;result.eqRounds++}assert(w.round<500,"equilibrium stall");result.eqMatches++}
return result;
}
console.log(regression(fs.readFileSync(require('node:path').join(__dirname,'../www/index.html'),'utf8')));

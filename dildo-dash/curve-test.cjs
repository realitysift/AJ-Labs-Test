'use strict';
// Extra validation. Compare matched level cohorts, retain losses and report retries.
const {greedy}=require('./balance-test.cjs'),{obvious,plan}=require('./profiles-test.cjs');
const assert=require('node:assert/strict'),E=DashEngine;
const offset=Number(process.env.OFFSET||490000);
const N=Number(process.env.ATTEMPTS||100);
assert(Number.isSafeInteger(offset)&&offset>=0&&Number.isInteger(N)&&N>0);
function trial(l,policy,override={}){
  const stats={games:N,within1:0,within5:0,wins:0,shortGoalOnly:0,shortCraftOnly:0,shortBoth:0,median:null};
  const turns=[];
  for(let n=offset;n<offset+N;n++){
    const s=E.create(l,n),r=E.rng(0xcd921^Math.imul(l,65167)^Math.imul(n,1297));
    Object.assign(s.cfg,override);s.movesLeft=s.cfg.moves;
    while(!s.ended){
      const ms=E.moves(s.board,s.blockers),seed=r();
      const m=policy==='random'?ms[Math.floor(seed*ms.length)]:policy==='beginner'?obvious(s,ms):
        policy==='greedy'?greedy(s,ms):policy==='hint'?E.hint(s)[0]:plan(s,ms,Math.floor(seed*4294967296),policy==='planner');
      assert(E.play(s,...m).valid);
    }
    turns.push(s.turn);
    if(E.status(s).won){stats.wins++;stats.within1+=Number(s.turn===1);stats.within5+=Number(s.turn<=5)}
    else if(s.made>=s.cfg.required)stats.shortGoalOnly++;
    else if(s.progress>=s.cfg.target)stats.shortCraftOnly++;
    else stats.shortBoth++;
  }
  turns.sort((a,b)=>a-b);
  stats.median=(turns[Math.floor((N-1)/2)]+turns[Math.floor(N/2)])/2;
  return stats;
}
const checks={};
for(const l of [91,146,186,197])checks[l]=trial(l,'hint');
const arms={};
for(const p of (process.env.QUICK?['random','hint']:['random','beginner','greedy','casual','planner','hint'])){
  arms[p]={};
  for(const l of [1,2,3]){
    arms[p]['live'+l]=trial(l,p);
    arms[p]['study'+l]=trial(l,p,{mode:'sign',target:[40,48,56][l-1],required:l===1?1:2,moves:[18,18,17][l-1]});
  }
  arms[p].oneCraft2=trial(2,p,{required:1});
  arms[p].twoCraft2=trial(2,p,{required:2});
}
console.log(JSON.stringify({offset,checks,arms},null,2));

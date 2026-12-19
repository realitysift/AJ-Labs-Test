'use strict';
// Run on the current HTML or pass the path to the parent for a paired control.
const assert=require('node:assert/strict');
require('./balance-test.cjs');
const E=DashEngine,offset=Number(process.env.OFFSET||120),attempts=Number(process.env.ATTEMPTS||5);
assert(Number.isInteger(offset)&&offset>=0&&Number.isInteger(attempts)&&attempts>0);
const craft={games:0,won:0,missedGoal:0,missedCraft:0,missedBoth:0},watch={};
const worlds=Array(10).fill(0),duets={},byMode={},zeroWins=[];
let turns=0,setups=0,landed=0;
for(let l=1;l<=200;l++){
  let wins=0;
  for(let n=offset;n<offset+attempts;n++){
    const s=E.create(l,n),r=E.rng(0xcd921^Math.imul(l,65167)^Math.imul(n,1297));
    while(!s.ended){
      const rng=s.random;s.random=()=>{throw Error('hint read the live refill stream')};
      const before=JSON.stringify(s);
      const options=E.hint(s);
      assert.equal(JSON.stringify(s),before);
      s.random=rng;assert(options.length);
      const m=options[Math.floor(r()*options.length)];
      const setup=s.cfg.mode==='duet'&&E.advice?.(s)?.reason==='setup';
      const result=E.play(s,...m);assert(result.valid);turns++;
      if(setup){
        setups++;
        if(E.moves(s.board).some(([a,b])=>s.board[a].s&&s.board[b].s))landed++;
      }
    }
    const won=Number(E.status(s).won);
    if(s.cfg.required){
      craft.games++;
      if(won)craft.won++;
      else if(s.made>=s.cfg.required)craft.missedGoal++;
      else if(s.progress>=s.cfg.target)craft.missedCraft++;
      else craft.missedBoth++;
    }
    wins+=won;worlds[s.cfg.world]+=won;
    const mode=byMode[s.cfg.mode]??=[0,0];mode[0]+=won;mode[1]++;
    if(s.cfg.mode==='duet')duets[l]=(duets[l]||0)+won;
  }
  if([142,146,178].includes(l))watch[l]=wins;
  if(!wins)zeroWins.push(l);
}
console.log(JSON.stringify({offset,attempts,worldGames:attempts*20,worlds,wins:worlds.reduce((x,y)=>x+y),byMode,duets,craft,watch,zeroWins,turns,setups,landed},null,2));

'use strict';
// Counterfactual study only. No change to a player's access to Little nudge.
const assert=require('node:assert/strict');
const {greedy}=require('./balance-test.cjs'),E=globalThis.DashEngine;
const attempts=Number(process.env.ATTEMPTS||5),offset=Number(process.env.OFFSET||900);
assert(Number.isInteger(offset)&&offset>=0&&Number.isInteger(attempts)&&attempts>0);
const trials={};
for(const policy of ['opening3','spaced3','spaced5']){
  const worlds=Array(10).fill(0),zeroWins=[];
  let nudges=0;
  for(let l=1;l<=200;l++){
    let wins=0;
    for(let n=offset;n<offset+attempts;n++){
      const s=E.create(l,n),budget=policy==='spaced5'?5:3;
      let used=0;
      while(!s.ended){
        const free=l<=40||l===61||l===81;
        const ask=free||(used<budget&&(policy==='opening3'||s.turn>=Math.floor(used*s.cfg.moves/budget)));
        const move=ask?E.hint(s)[0]:greedy(s,E.moves(s.board,s.blockers));
        if(ask){used++;nudges++}
        assert(E.play(s,...move).valid);
      }
      if(E.status(s).won){wins++;worlds[s.cfg.world]++}
    }
    if(!wins)zeroWins.push(l);
  }
  trials[policy]={wins:worlds.reduce((x,y)=>x+y),worlds,nudges,zeroWins};
}
// Contrast following the two live Duet tutorials with playing for match length alone.
const lessons={};
for(const l of [61,81]){
  let wins=0,steps=0;
  for(let n=offset;n<offset+attempts;n++){
    const s=E.create(l,n);
    while(!s.ended){assert(E.play(s,...E.hint(s)[0]).valid);steps++}
    if(E.status(s).won)wins++;
  }
  lessons[l]={wins,steps};
}
console.log(JSON.stringify({attempts,offset,trials,lessons},null,2));

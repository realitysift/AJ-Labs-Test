'use strict';
// Run with optional path to another checkpoint to compare exactly the same policies.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||__dirname+'/Dildo-Dash.html','utf8');
vm.runInThisContext(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);
const E=DashEngine, attempts=Number(process.env.ATTEMPTS||5);
assert(Number.isInteger(attempts)&&attempts>=1);
function greedy(s,options){
  // Visible first clear only. No RNG, refill prediction or boosters.
  let best=-Infinity,choice;
  for(const [a,b] of options){
    const board=s.board.slice();
    [board[a],board[b]]=[board[b],board[a]];
    const x=board[a],y=board[b],pair=x.s&&y.s;
    const plan=pair||x.s==='rainbow'||y.s==='rainbow'?E.comboPlan(board,a,b):null;
    const groups=plan?[]:E.groups(E.runs(board));
    const hits=new Set(plan?plan.start:groups.flatMap(g=>[...g.set]));
    for(const i of hits)if(board[i].s){
      for(const j of E.effect(board,i,i===a||i===b?plan?.target:undefined))hits.add(j);
    }
    let score=hits.size;
    for(const g of groups)if(g.set.size>=4)score+=s.cfg.mode==='combo'||s.made<s.cfg.required?34:g.set.size>=5?12:5;
    for(const i of hits){
      if(s.cfg.mode==='collect'&&board[i].c===s.cfg.goalColor)score+=8;
      if(s.blockers[i])score+=s.cfg.mode==='unwrap'?10:1;
    }
    if(s.cfg.mode==='duet'&&pair)score+=100;
    if(score>best){best=score;choice=[a,b]}
  }
  return choice;
}
const row=()=>({games:0,wins:0,turns:0});
function sweep(policy){
  const worlds=Array.from({length:10},row),modes={},total=row(),noWins=[];
  for(let l=1;l<=200;l++){
    let wins=0;
    for(let n=0;n<attempts;n++){
      const attempt=n+Number(process.env.OFFSET||0);const s=E.create(l,attempt),r=E.rng(0xcd921^Math.imul(l,65167)^Math.imul(attempt,1297));
      while(!s.ended){
        const ms=E.moves(s.board,s.blockers);
        assert(ms.length,'deadlock at '+l+'/'+n);
        const m=policy==='random'?ms[Math.floor(r()*ms.length)]:greedy(s,ms);
        assert(E.play(s,...m).valid);assert(s.turn<=s.cfg.moves);
      }
      const win=Number(E.status(s).won);wins+=win;
      for(const group of [total,worlds[s.cfg.world],modes[s.cfg.mode]??=row()]){
        group.games++;group.wins+=win;group.turns+=s.turn;
      }
    }
    if(process.env.DETAIL)console.error(policy,l,E.levelConfig(l).mode,wins);if(!wins)noWins.push(l);
  }
  return {total,worlds,modes,noWins};
}
module.exports={greedy};
if(require.main===module){
const effects={};
for(const other of ['row','bomb']){
  let sum=0;
  for(let n=0;n<80;n++){
    const s=E.create(n%2?5:50,Math.floor(n/2));
    s.board[27]=E.tile(-1,'rainbow');s.board[28].s=other;
    const outcome=E.play(s,27,28);assert(outcome.valid);
    sum+=outcome.frames.find(f=>f.type==='clear').affected.length;
  }
  effects[other]=sum/80;
}
console.log(JSON.stringify({offset:Number(process.env.OFFSET||0),attempts,effects,random:sweep('random'),greedy:sweep('greedy')},null,2));
}

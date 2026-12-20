'use strict';
// Supply a reference HTML as argv[2] for a same-policy comparison.
const assert=require('node:assert/strict');
const {greedy}=require('./balance-test.cjs'),E=globalThis.DashEngine;
const attempts=Number(process.env.ATTEMPTS||3),offset=Number(process.env.OFFSET||40);
assert(Number.isInteger(attempts)&&attempts>0&&Number.isInteger(offset)&&offset>=0);
function obvious(s,ms){
  let high=-1,best;
  for(const m of ms){
    const [a,b]=m,board=s.board.slice();
    [board[a],board[b]]=[board[b],board[a]];
    const count=E.runs(board).reduce((n,r)=>n+r.ids.length,0);
    if(count>high){best=m;high=count}
  }
  return best;
}
// Independent hypothetical refill stream, never sample the actual player's next drops.
function tryMove(s,m,seed){
  const copy={...s,board:E.clone(s.board),blockers:s.blockers.slice(),random:E.rng(seed)};
  const result=E.play(copy,...m);assert(result.valid);
  return copy;
}
function utility(s,t){
  const c=s.cfg;
  const gain=(Math.min(t.progress,c.target)-Math.min(s.progress,c.target))/c.target;
  const craft=c.required?(Math.min(t.made,c.required)-Math.min(s.made,c.required))/c.required:0;
  let specials=0,pairs=0;
  for(let i=0;i<64;i++)if(t.board[i].s){
    specials+=t.board[i].s==='rainbow'?2:1;
    if(i%8<7&&t.board[i+1].s)pairs++;
    if(i<56&&t.board[i+8].s)pairs++;
  }
  return (t.ended&&t.progress>=c.target&&t.made>=c.required?10:0)+gain+craft*.45+
    specials*(c.mode==='duet'?.026:.012)+pairs*(c.mode==='duet'?.26:.014);
}
function plan(s,ms,seed,deep){
  const candidates=ms.map((m,i)=>{
    const t=tryMove(s,m,seed^Math.imul(i+1,0x27055));
    return {m,t,value:utility(s,t)}
  }).sort((a,b)=>b.value-a.value);
  if(!deep)return candidates[0].m;
  const shortlist=candidates.slice(0,4);
  for(const option of shortlist){
    const {t}=option;if(t.ended)continue;
    const next=greedy(t,E.moves(t.board,t.blockers));
    const future=tryMove(t,next,seed^0x51983);
    option.value+=.72*utility(t,future);
  }
  return shortlist.sort((a,b)=>b.value-a.value)[0].m;
}
module.exports={obvious,plan};
if(require.main===module){
const configs=new Set(),duets=[];
for(let l=1;l<=200;l++){
  const s=E.create(l),c=s.cfg;
  const special=s.board.flatMap((t,i)=>t.s?[[i,t.s]]:[]);
  configs.add(JSON.stringify([c.mode,c.moves,c.target,c.required,c.colors,c.mode==='collect'?c.goalColor:null,s.blockers,special]));
  if(c.mode==='duet')duets.push(l);
}
const profiles={};
for(const name of ['random','beginner','greedy','casual','planner']){
  const worlds=Array(10).fill(0),modeWins={},zeroWins=[];let turns=0;
  for(let l=1;l<=200;l++){
    let wins=0;
    for(let n=offset;n<offset+attempts;n++){
      const s=E.create(l,n),r=E.rng(0xcd921^Math.imul(l,65167)^Math.imul(n,1297));
      while(!s.ended){
        const ms=E.moves(s.board,s.blockers);assert(ms.length);
        const seed=Math.floor(r()*4294967296);
        const m=name==='random'?ms[Math.floor(seed*ms.length/4294967296)]:
          name==='beginner'?obvious(s,ms):name==='greedy'?greedy(s,ms):plan(s,ms,seed,name==='planner');
        assert(E.play(s,...m).valid);turns++;
      }
      const win=Number(E.status(s).won);
      worlds[s.cfg.world]+=win;wins+=win;
      const stats=modeWins[s.cfg.mode]??=[0,0];stats[0]+=win;stats[1]++;
    }
    if(!wins)zeroWins.push(l);
  }
  profiles[name]={wins:worlds.reduce((x,y)=>x+y),worlds,modeWins,turns,zeroWins};
  if(process.env.DETAIL)console.error(name,worlds.join(','));
}
console.log(JSON.stringify({attempts,offset,worldGames:20*attempts,configs:configs.size,duets,profiles},null,2));
}

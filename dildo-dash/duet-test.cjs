'use strict';
// Match the original beginner exactly. No radar, boosts, or preferential swaps.
const {obvious}=require('./profiles-test.cjs'),E=DashEngine,assert=require('node:assert/strict');
const offset=+(process.env.OFFSET||760000),N=+(process.env.ATTEMPTS||100);
const stats={offset,N,levels:{}};
for(const l of [61,81,101,121,141,161,181,91,191,199]){
  const row=stats.levels[l]={};
  for(const mode of l%20===1?['hint','beginner']:['hint']){
    let short=0,wins=0,links=0;
    for(let n=offset;n<offset+N;n++){
      const s=E.create(l,n);
      while(!s.ended){
        const m=mode==='hint'?E.hint(s)[0]:obvious(s,E.moves(s.board,s.blockers));
        const p=E.preview(s,m),before=s.progress,craft=s.made;
        const r=E.play(s,...m);assert(r.valid);
        if(s.cfg.mode==='duet'){
          assert.equal(p.progress,s.progress);assert.equal(p.made,s.made);
          if(s.progress>before&&!r.combo){
            assert(s.made>craft);links++;
            const f=r.frames[1],b=f.board;
            assert(f.affected.some(i=>b[i]?.s&&[i-8,i-1,i+1,i+8].some(j=>E.adjacent(i,j)&&b[j]?.s)));
          }
        }
      }
      if(E.status(s).won){wins++;if(s.turn<=5)short++}
    }
    row[mode]={short,wins,links};
  }
}
console.log(JSON.stringify(stats));

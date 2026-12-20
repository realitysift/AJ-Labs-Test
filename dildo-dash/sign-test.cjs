'use strict';
const assert=require('node:assert/strict');
require('./balance-test.cjs');
const E=DashEngine,offset=Number(process.env.SIGN_OFFSET||420100);
const counts={},details={turns:0,chains:0,crafted:0,specialCombos:0,signOpenings:0};
for(let l=1;l<=200;l++){
  const cfg=E.levelConfig(l);
  counts[cfg.mode]=(counts[cfg.mode]||0)+1;
  if(cfg.mode!=='sign')continue;
  assert(cfg.required>0&&cfg.target>0);
  for(let n=offset;n<offset+6;n++){
    const s=E.create(l,n);details.signOpenings++;
    assert.deepEqual(cfg,s.cfg);
    for(const move of E.moves(s.board)){
      const forecast=E.preview(s,move);
      assert(forecast.progress<cfg.target||forecast.made<cfg.required);
    }
    while(!s.ended){
      const m=E.hint(s)[0],before=E.snapshot(s),forecast=E.preview(s,m);
      const out=E.play(s,...m);assert(out.valid);
      const waves=out.frames.filter(f=>f.type==='clear');
      const first=waves[0],hits=new Set(first.affected);
      assert.equal(first.chain,1);assert.equal(hits.size,first.affected.length);
      assert([...hits].every(i=>cfg.shape.open[i]));
      assert.equal(s.progress,before.progress+hits.size);
      assert.equal(s.progress,forecast.progress);assert.equal(s.made,forecast.made);
      const created=[...hits].filter(i=>first.board[i]?.s).length;
      assert.equal(s.made,before.made+created);
      for(const f of waves){assert.equal(f.made,s.made);assert.equal(f.progress,s.progress)}
      if(waves.length>1){assert(s.score>first.score);details.chains++}
      details.turns++;details.crafted+=created;
      if(out.combo)details.specialCombos++;
      assert.equal(out.won,s.made>=cfg.required&&s.progress>=cfg.target);
    }
  }
}
assert.deepEqual(Object.keys(counts).sort(),['collect','combo','duet','score','sign','unwrap']);
const original=E.create(1),out=E.play(original,26,34);
assert.deepEqual(out.frames.filter(f=>f.type==='clear').map(f=>f.score),[1010,2570,3650,4370]);
assert.deepEqual([original.progress,original.made,out.won],[7,1,false]);
for(const l of [1,2,3]){
  const s=E.create(l);
  s.score=9999999;s.progress=s.cfg.target;
  assert(!E.status(s).won);
  s.made=s.cfg.required;s.progress--;assert(!E.status(s).won);
  s.movesLeft=0;s.progress++;assert.equal(E.status(s).stars,1);
  const a=E.create(l);const [i,j]=a.cfg.shape.slots;
  a.board[i]=E.tile(-1,'rainbow');a.board[j]=E.tile(-1,'rainbow');
  const disco=E.play(a,i,j);assert.equal(disco.combo,'disco-all');
  assert.equal(a.progress,a.cfg.shape.slots.length);assert.equal(a.made,0);assert(!disco.won);
  const b=E.create(l);assert(E.wiggle(b).valid);assert.equal(b.progress,0);
  assert(!E.play(b,i,63).valid);assert.equal(b.progress,0);
  b.board[i]=E.tile(1,'row');const hit=E.bonk(b,i);
  assert.equal(b.progress,hit.frames[0].affected.length);assert.equal(b.made,0);
}
console.log(JSON.stringify({offset,counts,details,oldOpening:[original.score,original.progress,original.made]}));

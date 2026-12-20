'use strict';
// Board Study reproduction plus geometry invariants on the real campaign.
const assert=require('node:assert/strict');
require('./balance-test.cjs');
const E=DashEngine,results={};
const specs=[[1,[8,8,8,8,8,8,8,8]],[2,[3,5,7,7,7,7,5]],[3,[7,7,5,3,5,7,7]],[4,[7,7,7,5,5,3,3]],[6,[4,6,6,6,6,4]]];
const offset=Number(process.env.SHAPE_OFFSET||150000);
const samples=Number(process.env.SHAPE_SAMPLES||10000);
function valid(s,frame=s){
  const {open}=s.cfg.shape;
  for(let i=0;i<64;i++){
    const t=frame.board[i];
    if(!open[i]){
      assert.deepEqual(t,E.tile(-2));assert.equal(frame.blockers[i],0);
    }else if(!t)assert.equal(frame.type,'clear');
    else assert(t.c>=0&&t.c<s.cfg.colors||t.c===-1&&t.s==='rainbow');
  }
  if(frame.affected)assert(frame.affected.every(i=>open[i]));
  if(frame===s){assert(!E.runs(s.board).length);assert(E.moves(s.board,s.blockers).length)}
}
for(const [l,widths] of specs){
  const {shape}=E.levelConfig(l),{open,slots}=shape;
  assert.equal(shape.side,widths.length);
  for(let i=0;i<64;i++){
    const w=widths[i>>3]||0,margin=(shape.side-w)/2;
    assert.equal(open[i],(i%8)>=margin&&(i%8)<margin+w);
  }
  // Accept zero options here only, before the live minimum-three policy.
  const r=E.rng(0x24f25^offset);let total=0,dead=0,thin=0;
  for(let n=0;n<samples;n++){
    const b=E.generate(r,5,null,shape,0),m=E.moves(b);
    assert.equal(E.runs(b).length,0);
    total+=m.length;dead+=Number(!m.length);thin+=Number(m.length<3);
  }
  results[shape.name]={size:slots.length,mean:total/samples,dead,thin,levels:0};
  const deadlock=()=>{
    const s=E.create(l);
    for(const i of slots)s.board[i]=E.tile(((i>>3)*2+i%8)%5);
    assert(!E.moves(s.board).length);assert(!E.runs(s.board).length);
    const frames=[];E.ensure(s,frames);assert.equal(frames[0].type,'shuffle');valid(s);
    return E.snapshot(s);
  };
  assert.deepEqual(deadlock(),deadlock());
  for(const a of ['row','col','bomb','rainbow'])for(const b of ['row','col','bomb','rainbow']){
    const s=E.create(l),[i,j]=slots;
    s.board[i]=E.tile(a==='rainbow'?-1:0,a);s.board[j]=E.tile(b==='rainbow'?-1:1,b);
    const plan=E.comboPlan(s.board,i,j);assert(plan.start.every(k=>open[k]));
    const out=E.play(s,i,j);assert(out.valid);
    if(a==='rainbow'&&b==='rainbow'){
      const clear=out.frames[1];assert.equal(clear.affected.length,slots.length);
      assert.equal(clear.score,slots.length*60);
    }
    for(const f of out.frames)valid(s,f);valid(s);
  }
}
let starts=0,min=Infinity,voidEdges=0,voidBonks=0,realTurns=0;
for(let l=1;l<=200;l++){
  const shape=E.levelConfig(l).shape;
  results[shape.name].levels++;
  for(let n=0;n<50;n++){
    const s=E.create(l,offset+n),m=E.moves(s.board);starts++;
    min=Math.min(min,m.length);assert(m.length>=3);valid(s);
    if(n>0)continue;
    const before=E.snapshot(s);
    for(let i=0;i<64;i++)if(!shape.open[i]){
      assert(!E.bonk(s,i).valid);voidBonks++;
      for(const j of [i-1,i+1,i+8,i-8])if(shape.open[j]&&E.adjacent(i,j)){
        assert(!E.play(s,i,j).valid);assert(!E.play(s,j,i).valid);voidEdges++;
        const t=s.board[j];s.board[j]=E.tile(-1,'rainbow');
        assert(!E.play(s,j,i).valid);s.board[j]=t;
      }
    }
    assert.deepEqual(E.snapshot(s),before);
    const twin=E.create(l,offset);
    assert(E.wiggle(s).valid&&E.wiggle(twin).valid);assert(!E.wiggle(s).valid);
    assert.deepEqual(E.snapshot(s),E.snapshot(twin));valid(s);
    const hit=E.bonk(s,shape.slots[0]);assert(hit.valid);valid(s);
    for(const f of hit.frames)valid(s,f);
    while(!s.ended){
      const out=E.play(s,...E.hint(s)[0]);assert(out.valid);realTurns++;
      for(const f of out.frames)valid(s,f);valid(s);
    }
  }
}
// Column zero in Waist has two two-cell shafts. No gravity or matches across the gap.
const s=E.create(3);
s.board[0]=s.board[8]=s.board[40]=s.board[48]=E.tile(2);
assert(!E.runs(s.board).some(r=>r.dir==='v'&&r.ids.includes(0)));
s.board[0]=E.tile(0,'col');assert.deepEqual(E.effect(s.board,0),[0,8,40,48]);
const rocket=s.board[0],below=s.board[40];
s.board[8]=s.board[40]=s.board[48]=null;E.settle(s,false);
assert.equal(s.board[8],rocket);assert.equal(s.board[0],null);
assert.equal(s.board[40],null);assert.equal(s.board[48],null);
s.board[40]=below;E.settle(s);assert.equal(s.board[48],below);assert.equal(s.board[8],rocket);
assert(s.board[40]&&s.board[0]);
console.log(JSON.stringify({offset,samples,results,starts,min,voidEdges,voidBonks,realTurns,orderedPairs:80,deadlocks:5}));

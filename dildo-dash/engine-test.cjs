const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/Dildo-Dash.html','utf8');
vm.runInThisContext(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);const E=DashEngine;
function stable(s){assert.equal(s.board.length,64);assert(s.board.every((t,i)=>!s.cfg.shape.open[i]?t.c===-2&&!t.s&&!s.blockers[i]:t&&Number.isInteger(t.c)&&t.c>=-1&&t.c<s.cfg.colors));assert.equal(E.runs(s.board).length,0);assert(E.moves(s.board).length>0)}
let seen=new Set(),legal=0,invalid=0,turns=0,wins=0,cascades=0,modeStats={},maxCascade=0;
function choose(s){const ms=E.moves(s.board);let best=ms[0],value=-Infinity;for(const m of ms){const b=E.clone(s.board),[a,c]=m;[b[a],b[c]]=[b[c],b[a]];let rs=E.runs(b),ids=new Set(rs.flatMap(r=>r.ids));let v=ids.size;let special=rs.some(r=>r.ids.length>=4)||E.groups(rs).some(g=>g.runs.length>=2);if(special)v+=s.cfg.mode==='combo'?30:5;
if(s.cfg.mode==='collect')for(const i of ids)if(b[i].c===s.cfg.goalColor)v+=6;if(s.cfg.mode==='unwrap')for(const i of ids)if(s.blockers[i])v+=9;
if(b[a].s==='rainbow'||b[c].s==='rainbow'||b[a].s&&b[c].s)v+=18;for(const i of ids)if(b[i].s)v+=7;
if(v>value){best=m;value=v}}return best}
for(let l=1;l<=200;l++){const a=E.create(l),b=E.create(l);assert.deepEqual(a.board,b.board);assert.deepEqual(a.cfg,b.cfg);let signature=JSON.stringify(a.board);assert(!seen.has(signature));seen.add(signature);stable(a);legal++;
// Compare the fast local move detector against a full match scan at all 22,400 opening edges.
const legalSet=new Set(E.moves(a.board).map(m=>m.join(',')));
for(let i=0;i<64;i++)for(const j of [i+1,i+8]){
  if(!E.adjacent(i,j))continue;
  const board=a.board.slice();[board[i],board[j]]=[board[j],board[i]];
  const permitted=Boolean(a.cfg.shape.open[i]&&a.cfg.shape.open[j]&&!a.blockers[i]&&!a.blockers[j]&&
    ((board[i].s&&board[j].s)||E.runs(board).length));
  assert.equal(legalSet.has([i,j].join(',')),permitted,'edge '+l+' '+i+' '+j);
}
const before=JSON.stringify(E.snapshot(a));assert.equal(E.play(a,0,63).valid,false);assert.equal(JSON.stringify(E.snapshot(a)),before);invalid++;
let m=modeStats[a.cfg.mode]??={levels:0,wins:0};m.levels++;
while(!a.ended){const chosen=choose(a),mv=a.movesLeft,res=E.play(a,...chosen);assert(res.valid);assert.equal(a.movesLeft,mv-1);assert(res.frames.length>=3);stable(a);turns++;if(res.chain>1)cascades++;maxCascade=Math.max(maxCascade,res.chain);if(res.won){wins++;m.wins++}}
}
const stripe=E.create(1);stripe.board[0]=E.tile(0,'row');stripe.board[1]=E.tile(1,'col');let res=E.play(stripe,0,1);assert(res.valid);assert(res.frames.find(f=>f.type==='clear').affected.length>=14);stable(stripe);
const rain=E.create(1);rain.board[0]=E.tile(-1,'rainbow');let col=rain.board[1].c,total=rain.board.filter(t=>t.c===col).length;res=E.play(rain,0,1);assert(res.valid);assert(res.frames.find(f=>f.type==='clear').affected.length>=total+1);stable(rain);
const double=E.create(1);double.board[0]=E.tile(-1,'rainbow');double.board[1]=E.tile(-1,'rainbow');res=E.play(double,0,1);assert.equal(res.frames.find(f=>f.type==='clear').affected.length,64);stable(double);
const bomb=E.create(1);bomb.board[27]=E.tile(1,'bomb');res=E.bonk(bomb,27);assert.equal(res.frames[0].affected.length,9);assert.equal(bomb.hammer,0);assert.equal(E.bonk(bomb,1).valid,false);stable(bomb);
const shuffle=E.create(4);res=E.wiggle(shuffle);assert(res.valid);assert.equal(shuffle.shuffle,0);stable(shuffle);assert(!E.wiggle(shuffle).valid);
const dead=E.create(1);dead.board=Array.from({length:64},(_,i)=>E.tile((Math.floor(i/8)*2+i%8)%5));assert.equal(E.runs(dead.board).length,0);assert.equal(E.moves(dead.board).length,0);let frames=[];E.ensure(dead,frames);assert.equal(frames[0].type,'shuffle');stable(dead);
// Isolated deterministic fixture: no background matches, then construct four/five/cross runs.
function fixture(){const s=E.create(1);s.board=Array.from({length:64},(_,i)=>E.tile((Math.floor(i/8)*2+i%8)%5));return s}
for(const [kind,ids] of [['row',[24,25,26,27]],['rainbow',[24,25,26,27,28]],['bomb',[26,27,28,19,35]]]){const s=fixture();for(const i of ids)s.board[i]=E.tile(4);const frames=[];E.resolve(s,frames,[27]);assert(frames.some(f=>f.type==='clear'&&f.board.some(t=>t?.s===kind)),kind+' not created');stable(s)}
// Claude round 1 regressions: deterministic target selection and genuine compound effects.
let disco=fixture();disco.board[27]=E.tile(-1,'rainbow');let target=E.dominantColor(disco.board),expected=disco.board.flatMap((t,i)=>t.c===target?[i]:[]);res=E.bonk(disco,27);let hit=new Set(res.frames.find(f=>f.type==='clear').affected);assert(hit.has(27));for(const i of expected)assert(hit.has(i),'bonked disco erases dominant colour');assert.equal(hit.size,expected.length+1);stable(disco);
const chained=fixture();for(let i=0;i<3;i++)chained.board[i]=E.tile(4,i===0?'row':'');chained.board[6]=E.tile(-1,'rainbow');const dominant=E.dominantColor(chained.board),dominantIds=chained.board.flatMap((t,i)=>t.c===dominant?[i]:[]);let chainFrames=[];E.resolve(chained,chainFrames,[],[],(dominant+1)%5);hit=new Set(chainFrames.find(f=>f.type==='clear').affected);for(const i of dominantIds)assert(hit.has(i),'cascade rainbow must ignore stale explicit target');stable(chained);
function compound(aType,bType,a=27,b=28){const s=fixture();s.board[a]=E.tile(aType==='rainbow'?-1:2,aType);s.board[b]=E.tile(bType==='rainbow'?-1:3,bType);const temp=E.clone(s.board);[temp[a],temp[b]]=[temp[b],temp[a]];const plan=E.comboPlan(temp,a,b);const reverse=E.comboPlan(temp,b,a);assert.deepEqual([...plan.start].sort((a,b)=>a-b),[...reverse.start].sort((a,b)=>a-b),'order-independent combo');const r=E.play(s,a,b);assert(r.valid&&r.combo===plan.kind);const h=new Set(r.frames.find(f=>f.type==='clear').affected);for(const i of plan.start)assert(h.has(i));stable(s);return h.size}
assert(compound('row','row')>=22);assert(compound('col','col')>=22);assert(compound('row','col')>=22);assert(compound('bomb','bomb')>=30);assert(compound('bomb','row')>=24);assert(compound('bomb','col')>=24);assert(compound('rainbow','row')>20);assert(compound('rainbow','bomb')>20);
assert.equal(compound('rainbow','rainbow'),64);assert(compound('bomb','bomb',0,1)<30);
// D2b: swapped disco takes colour 4. A second disco hit by the row must choose afresh.
const secondary=fixture();secondary.board[0]=E.tile(-1,'rainbow');secondary.board[1]=E.tile(4,'row');
secondary.board[7]=E.tile(-1,'rainbow');assert.equal(E.dominantColor(secondary.board),4);const dom=E.dominantColor(secondary.board,4);assert.notEqual(dom,4);
const opening=E.clone(secondary.board);[opening[0],opening[1]]=[opening[1],opening[0]];
const primary=E.comboPlan(opening,0,1).start;
const outside=opening.flatMap((t,i)=>t.c===dom&&i>7&&!primary.includes(i)?[i]:[]);
assert(outside.length);const sweep=E.play(secondary,0,1).frames.find(f=>f.type==='clear').affected;
assert(outside.every(i=>sweep.includes(i)));stable(secondary);
for(const kind of ['row','bomb']){
  for(let n=0;n<40;n++){
    const s=E.create(5,n);s.board[27]=E.tile(-1,'rainbow');s.board[28].s=kind;
    const colour=s.board[28].c;
    const originals=s.board.flatMap((t,i)=>t.c===colour?[i]:[]);
    const hit=E.play(s,27,28).frames.find(f=>f.type==='clear').affected;
    assert(originals.every(i=>hit.includes(i)));assert(hit.length<=originals.length+1+5*(kind==='row'?7:8));
    stable(s);
  }
}
const sealed=E.create(24),[left,right]=E.moves(sealed.board)[0];
sealed.blockers[left]=1;
const beforeLock=JSON.stringify(E.snapshot(sealed));
assert(!E.legalMove(sealed.board,left,right));assert(!E.play(sealed,left,right).valid);
assert.equal(JSON.stringify(E.snapshot(sealed)),beforeLock);
assert(E.bonk(sealed,left).valid);assert.equal(sealed.blockers[left],0);stable(sealed);
const starts=new Set();let freebies=0;
for(let l=61;l<=181;l+=20){
  const s=E.create(l);
  const coords=s.board.flatMap((t,i)=>t.s?[i]:[]);
  starts.add(coords.join(','));
  const pairs=E.moves(s.board).filter(([a,b])=>s.board[a].s&&s.board[b].s);
  assert(E.hint(s).length);
  if(l===61||l===81){
    for(let n=0;n<50;n++){
      const board=E.create(l,n),hint=E.advice(board);
      assert.equal(hint.reason,'pair');
      assert(E.play(board,...hint.move).valid);assert.equal(board.progress,1);
      const next=E.advice(board);assert(next&&E.legalMove(board.board,...next.move,board.blockers));
    }
  }
  if(pairs.length){
    freebies++;assert.deepEqual(E.hint(s),pairs);assert.equal(pairs.length,1);
    const [a,b]=pairs[0];
    const hit=E.play(s,a,b).frames.find(f=>f.type==='clear').affected;
    assert(coords.every(i=>i===a||i===b||!hit.includes(i)),'reserve in opening crossfire');
  }
}
assert.equal(starts.size,7);assert.equal(freebies,3);
const duet=E.create(61);assert.equal(duet.cfg.mode,'duet');
assert(E.play(duet,...E.hint(duet)[0]).valid);assert.equal(duet.progress,1);assert(!duet.ended);
assert.equal(duet.cfg.required,3);duet.board[0].s='bomb';duet.board[1].s='row';assert(!E.play(duet,0,1).won);assert.equal(duet.progress,2);assert(!duet.ended);assert(!E.radar(duet));
while(!duet.ended)assert(E.play(duet,...E.hint(duet)[0]).valid);assert(E.status(duet).won&&duet.made>=3);
assert(!E.play(duet,0,1).valid&&!E.bonk(duet,0).valid&&!E.wiggle(duet).valid);
const craft=E.create(42);assert.equal(craft.cfg.required,2);craft.progress=craft.cfg.target;
assert(!E.status(craft).won);craft.made=2;assert(E.status(craft).won);
const manual=fixture();for(const i of [24,25,26,27])manual.board[i]=E.tile(4);
const manualFrames=[];E.resolve(manual,manualFrames,[27]);assert.equal(manual.made,1);
const delayed=fixture();for(const i of [24,25,26,27])delayed.board[i]=E.tile(4);
const delayedFrames=[];E.resolve(delayed,delayedFrames,[],[0]);
assert(delayedFrames.some(f=>f.type==='clear'&&f.chain>1&&f.board.some(t=>t?.s==='row')));
assert.equal(delayed.made,0);
// The public forecast must match the first clear and the visible survivors exactly.
let forecasts=0,unpaired=0;
for(let l=1;l<=200;l++){
  const s=E.create(l),tip=E.advice(s);
  assert.deepEqual(E.hint(s),[tip.move]);assert(E.legalMove(s.board,...tip.move));
  if(s.cfg.mode==='duet'&&tip.reason!=='pair'){if(l===141){assert.equal(tip.reason,'link');assert.equal(E.preview(s,tip.move).progress,1)}else assert.equal(tip.reason,'setup');unpaired++}
  const real=E.preview(s,tip.move),result=E.play(s,...tip.move);
  const clear=result.frames.find(f=>f.type==='clear'),fall=result.frames.find(f=>f.type==='fall');
  for(const key of ['score','progress','made','blockers'])assert.deepEqual(real[key],clear[key]);
  real.board.forEach((v,i)=>{if(v)assert.deepEqual(v,fall.board[i])});
  forecasts++;
}
assert.equal(unpaired,4);
for(const l of [42,43,44]){
  let tested=0;
  for(let n=0;n<40;n++){
    const s=E.create(l,n);s.progress=s.cfg.target;
    if(E.moves(s.board).some(m=>E.preview(s,m).made>0)){
      assert(E.preview(s,E.hint(s)[0]).made>0);tested++;
    }
  }
  assert(tested>0);
}
// Same Craft board, two time budgets. Advice must leave the live state and refill stream alone.
{
  const s=E.create(43,1),twin=E.create(43,1);
  const a=E.hint(s)[0],p=E.preview(s,a);
  assert.equal(p.made,0);assert(p.progress>0);
  s.movesLeft=2;const b=E.hint(s)[0];assert(E.preview(s,b).made>0);
  s.movesLeft=twin.movesLeft;assert.deepEqual(E.snapshot(s),E.snapshot(twin));
  E.play(s,...a);E.play(twin,...a);assert.deepEqual(E.snapshot(s),E.snapshot(twin));
}
assert.throws(()=>E.levelConfig(0));assert.throws(()=>E.levelConfig(201));
console.log(JSON.stringify({teachingOpenings:100,craftUrgency:true,firstClearForecasts:forecasts,duetSetupOpenings:unpaired-1,duetCraftLinkOpenings:1,duetLayouts:starts.size,openingDuetPairs:freebies,openingEdgesChecked:22400,openingBoards:legal,uniqueBoards:seen.size,reproducible:200,invalidRollback:invalid,simulatedTurns:turns,boardsStableAfterEveryMove:true,greedyWins:wins,modeStats,cascades,maxCascade,specialTests:['row+column','rainbow+color','double rainbow','bomb via bonk','one-use shuffle','forced deadlock recovery','four -> row','five -> rainbow','cross -> bomb','disco bonk dominant colour','cascade rainbow ignores stale target','symmetric compound plan','line crossfire','double bomb union','bomb + line wide sweep','rainbow + line laser','rainbow + bomb burst','edge-clipped compound','D2b secondary rainbow','80 bounded disco effects','sealed rollback and bonk','duet objective and terminal guards','craft excludes cascades']},null,2));

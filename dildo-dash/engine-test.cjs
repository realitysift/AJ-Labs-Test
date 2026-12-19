const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/Dildo-Dash.html','utf8');
vm.runInThisContext(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);const E=DashEngine;
function stable(s){assert.equal(s.board.length,64);assert(s.board.every(t=>t&&Number.isInteger(t.c)&&t.c>=-1&&t.c<s.cfg.colors));assert.equal(E.runs(s.board).length,0);assert(E.moves(s.board).length>0)}
let seen=new Set(),legal=0,invalid=0,turns=0,wins=0,cascades=0,modeStats={},maxCascade=0;
function choose(s){const ms=E.moves(s.board);let best=ms[0],value=-Infinity;for(const m of ms){const b=E.clone(s.board),[a,c]=m;[b[a],b[c]]=[b[c],b[a]];let rs=E.runs(b),ids=new Set(rs.flatMap(r=>r.ids));let v=ids.size;let special=rs.some(r=>r.ids.length>=4)||E.groups(rs).some(g=>g.runs.length>=2);if(special)v+=s.cfg.mode==='combo'?30:5;
if(s.cfg.mode==='collect')for(const i of ids)if(b[i].c===s.cfg.goalColor)v+=6;if(s.cfg.mode==='unwrap')for(const i of ids)if(s.blockers[i])v+=9;
if(b[a].s==='rainbow'||b[c].s==='rainbow'||b[a].s&&b[c].s)v+=18;for(const i of ids)if(b[i].s)v+=7;
if(v>value){best=m;value=v}}return best}
for(let l=1;l<=200;l++){const a=E.create(l),b=E.create(l);assert.deepEqual(a.board,b.board);assert.deepEqual(a.cfg,b.cfg);let signature=JSON.stringify(a.board);assert(!seen.has(signature));seen.add(signature);stable(a);legal++;
const before=JSON.stringify(E.snapshot(a));assert.equal(E.play(a,0,63).valid,false);assert.equal(JSON.stringify(E.snapshot(a)),before);invalid++;
let m=modeStats[a.cfg.mode]??={levels:0,wins:0};m.levels++;
while(!a.ended){const chosen=choose(a),mv=a.movesLeft,res=E.play(a,...chosen);assert(res.valid);assert.equal(a.movesLeft,mv-1);assert(res.frames.length>=3);stable(a);turns++;if(res.chain>1)cascades++;maxCascade=Math.max(maxCascade,res.chain);if(res.won){wins++;m.wins++}}
}
const stripe=E.create(1);stripe.board[0]=E.tile(0,'row');stripe.board[1]=E.tile(1,'col');let res=E.play(stripe,0,1);assert(res.valid);assert(res.frames.find(f=>f.type==='clear').affected.length>=14);stable(stripe);
const rain=E.create(2);rain.board[0]=E.tile(-1,'rainbow');let col=rain.board[1].c,total=rain.board.filter(t=>t.c===col).length;res=E.play(rain,0,1);assert(res.valid);assert(res.frames.find(f=>f.type==='clear').affected.length>=total+1);stable(rain);
const double=E.create(2);double.board[0]=E.tile(-1,'rainbow');double.board[1]=E.tile(-1,'rainbow');res=E.play(double,0,1);assert.equal(res.frames.find(f=>f.type==='clear').affected.length,64);stable(double);
const bomb=E.create(2);bomb.board[27]=E.tile(1,'bomb');res=E.bonk(bomb,27);assert.equal(res.frames[0].affected.length,9);assert.equal(bomb.hammer,0);assert.equal(E.bonk(bomb,1).valid,false);stable(bomb);
const shuffle=E.create(4);res=E.wiggle(shuffle);assert(res.valid);assert.equal(shuffle.shuffle,0);stable(shuffle);assert(!E.wiggle(shuffle).valid);
const dead=E.create(2);dead.board=Array.from({length:64},(_,i)=>E.tile((Math.floor(i/8)*2+i%8)%5));assert.equal(E.runs(dead.board).length,0);assert.equal(E.moves(dead.board).length,0);let frames=[];E.ensure(dead,frames);assert.equal(frames[0].type,'shuffle');stable(dead);
// Isolated deterministic fixture: no background matches, then construct four/five/cross runs.
function fixture(){const s=E.create(1);s.board=Array.from({length:64},(_,i)=>E.tile((Math.floor(i/8)*2+i%8)%5));return s}
for(const [kind,ids] of [['row',[24,25,26,27]],['rainbow',[24,25,26,27,28]],['bomb',[26,27,28,19,35]]]){const s=fixture();for(const i of ids)s.board[i]=E.tile(4);const frames=[];E.resolve(s,frames,[27]);assert(frames.some(f=>f.type==='clear'&&f.board.some(t=>t?.s===kind)),kind+' not created');stable(s)}
assert.throws(()=>E.levelConfig(0));assert.throws(()=>E.levelConfig(201));
console.log(JSON.stringify({openingBoards:legal,uniqueBoards:seen.size,reproducible:200,invalidRollback:invalid,simulatedTurns:turns,boardsStableAfterEveryMove:true,greedyWins:wins,modeStats,cascades,maxCascade,specialTests:['row+column','rainbow+color','double rainbow','bomb via bonk','one-use shuffle','forced deadlock recovery','four -> row','five -> rainbow','cross -> bomb']},null,2));

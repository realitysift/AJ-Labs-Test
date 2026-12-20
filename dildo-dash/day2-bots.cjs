'use strict';
// Pass a reference HTML as argv[2]. Same profiles and policy seeds on both versions.
const assert=require('node:assert/strict');
const {greedy}=require('./balance-test.cjs'),{obvious,plan}=require('./profiles-test.cjs'),E=DashEngine;
const attempts=Number(process.env.ATTEMPTS||1),offset=Number(process.env.OFFSET||15157);
assert(Number.isInteger(attempts)&&attempts>0&&Number.isInteger(offset)&&offset>=0);
function median(xs){
  if(!xs.length)return null;
  xs.sort((a,b)=>a-b);
  return (xs[Math.floor(xs.length/2)]+xs[Math.floor((xs.length-1)/2)])/2;
}
// Group R14 by the later level assignments for a matched comparison.
const labels=new Map();
if(!E.levelConfig(1).shape){
  const context={};
  const source=require('fs').readFileSync(__dirname+'/Dildo-Dash.html','utf8');
  require('vm').runInNewContext(source.split('<script id="engine">')[1].split('</script>')[0],context);
  for(let l=1;l<=200;l++)labels.set(l,context.DashEngine.levelConfig(l).shape.name);
}
// Optional focused replays, e.g. LEVELS=5,8,21 POLICIES=beginner,hint.
const subset=process.env.LEVELS?.split(',').map(Number);
const policies=['random','beginner','greedy','casual','planner','hint'];
const selected=process.env.POLICIES?.split(',')||policies;
assert(selected.every(p=>policies.includes(p)));
if(subset)assert(subset.every(l=>Number.isInteger(l)&&l>=1&&l<=200));
function sweep(name){
  const shapes={},levels=[],traces=[];
  function group(){return {turns:[],winning:[],losses:[],streak:0,unresolved:0}}
  const samples={};
  const worlds=Array(10).fill(0),winTurns=[],allTurns=[],zero=[],opening=[];
  for(let l=1;l<=200;l++){
    if(subset&&!subset.includes(l))continue;
    let wins=0;const local=group();
    const label=labels.get(l)||E.levelConfig(l).shape.name;
    const shape=samples[label]??=group();const g=shapes[label]??={games:0,within1:0,within5:0,wins:0,stars:[0,0,0],retryLosses:0,unbeaten:0};
    for(let n=offset;n<offset+attempts;n++){
      const s=E.create(l,n),r=E.rng(0xcd921^Math.imul(l,65167)^Math.imul(n,1297));
      const history=[];while(!s.ended){
        const ms=E.moves(s.board,s.blockers);assert(ms.length);
        const seed=Math.floor(r()*4294967296);
        const m=name==='random'?ms[Math.floor(seed*ms.length/4294967296)]:
          name==='beginner'?obvious(s,ms):name==='greedy'?greedy(s,ms):
          name==='hint'?E.hint(s)[0]:plan(s,ms,seed,name==='planner');
        const out=E.play(s,...m);assert(out.valid);
        if(s.turn<=5){
          const first=out.frames.find(f=>f.type==='clear');
          history.push([m,first.progress,s.progress,first.made,out.chain,out.combo]);
        }assert(s.turn<=s.cfg.moves);
      }
      allTurns.push(s.turn);g.games++;
      const status=E.status(s);
      for(const sample of [local,shape]){
        sample.turns.push(s.turn);
        if(status.won){sample.winning.push(s.turn);sample.losses.push(sample.streak);sample.streak=0}
        else sample.streak++;
      }
      if(status.won&&s.turn<=5&&traces.filter(t=>t.l===l).length<2)traces.push({l,n,history});
      if(status.won){
        g.wins++;g.within1+=Number(s.turn===1);g.within5+=Number(s.turn<=5);
        g.stars[status.stars-1]++;
      }else if(!wins)g.retryLosses++;
      if(E.status(s).won){winTurns.push(s.turn);worlds[s.cfg.world]++;wins++}
      if(l<=3)opening.push([l,n,s.turn,E.status(s).won]);
    }
    levels.push({l,label,mode:E.levelConfig(l).mode,...summary(local)});
    shape.unresolved+=shape.streak;shape.streak=0;
    if(!wins){zero.push(l);g.unbeaten++}
  }
  function summary(v){
    const freq={};for(const k of v.losses)freq[k]=(freq[k]||0)+1;
    return {games:v.turns.length,one:v.winning.filter(k=>k===1).length,five:v.winning.filter(k=>k<=5).length,wins:v.winning.length,median:median(v.turns),winMedian:median(v.winning),lossesBeforeWin:freq,unresolved:v.streak+v.unresolved}
  }
  return {levels,traces,breakdown:Object.fromEntries(Object.entries(samples).map(([k,v])=>[k,summary(v)])),games:allTurns.length,within1:winTurns.filter(t=>t===1).length,
    within5:winTurns.filter(t=>t<=5).length,wins:winTurns.length,median:median(allTurns),
    winMedian:median(winTurns),worlds,shapes,zero,opening};
}
function study(){
  const s=E.create(1),choices=E.moves(s.board,s.blockers);
  const instant=choices.filter(m=>E.play(E.create(1),...m).won).length;
  const first=E.play(s,...E.hint(s)[0]).frames.filter(f=>f.type==='clear').map(f=>f.score);
  const arms={};
  for(const arm of ['live','scoreOnly','sign','oneCraft']){
    arms[arm]=[1,2,3].map(l=>{
      let within1=0,within5=0,wins=0;
      for(let n=1000;n<1100;n++){
        const s=E.create(l,n),sign=arm==='sign'||arm==='oneCraft';
        if(arm==='scoreOnly'){s.cfg.mode='score';s.cfg.required=0;s.cfg.target=7000+l*2000;s.movesLeft=s.cfg.moves=24}
        if(sign){s.movesLeft=s.cfg.moves=24;s.cfg.mode='score';s.cfg.target=1e9;s.cfg.required=l===1||arm==='oneCraft'&&l===2?1:2}
        let lit=0;
        const max=sign?[18,18,17][l-1]:s.movesLeft;
        for(let turn=1;turn<=max;turn++){
          const res=E.play(s,...E.hint(s)[0]);assert(res.valid);
          lit+=res.frames.find(f=>f.type==='clear').affected.length;
          if(sign?lit>=32+l*8&&s.made>=s.cfg.required:res.won){
            wins++;if(turn===1)within1++;if(turn<=5)within5++;break;
          }
        }
      }
      return {within1,within5,wins};
    });
  }
  return {instant,choices:choices.length,first,arms};
}
if(process.env.STUDY==='1')console.log(JSON.stringify(study()));
else console.log(JSON.stringify({attempts,offset,profiles:Object.fromEntries(
  selected.map(name=>[name,sweep(name)]))}));

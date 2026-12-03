// 6B world oracle regression; no storage, network writes or real game state.
// Original authorized source: https://bach-the-phu-sinh.violettt5504.workers.dev/
// inline-8 worldQuarter L8227-8250, audited in PARITY.md (2026-12-03).
// Reference body copied from source; Math.random replaced only by injected rng.
// REBUILD harness normalizes log metadata (text only); compares all world effects.
import {worldQuarter} from './engine.js?v=round6a';
import {WORLD_PHASES} from './data.js?v=round3-final';
function reference(state,rng){
 const expClamp=n=>Math.max(0,Math.min(100,Number.isFinite(n)?n:0));
 const underAge=n=>state.age<n;
 const formatMoney=van=>van.toLocaleString('vi-VN')+' Văn';
 const addLog=t=>state.log.unshift({text:t});
 const worldCurrent=()=>WORLD_PHASES.find(x=>x.id===state.world.phase)||WORLD_PHASES[0];
  function worldQuarter(){
    if(!state||underAge(15))return;
    const w=state.world;
    if(state.lifetimeTurns>=w.nextChange){
      const total=WORLD_PHASES.reduce((v,x)=>v+x.weight,0);let roll=rng()*total;
      const next=WORLD_PHASES.find(p=>(roll-=p.weight)<0)||WORLD_PHASES[0];
      w.phase=next.id;w.lastChange=state.lifetimeTurns;w.nextChange=state.lifetimeTurns+6+Math.floor(rng()*7);
      w.history.push(next.name+' vào năm '+state.age+' tuổi');w.history=w.history.slice(-15);
      state.realm.stability=expClamp(state.realm.stability+(next.id==='mất mùa'||next.id==='tăng thuế'?-7:next.id==='hưng thịnh'?5:-2));
      addLog(next.icon+' Thiên hạ chuyển vận: '+next.name+'. '+next.desc,next.id==='hưng thịnh'?'lucky':'normal');
    }
    const phase=w.phase;
    const tax={ 'mất mùa':95,'dịch bệnh':80,'biên chiến':115,'lũ lụt':90 }[phase]||0;
    if(tax){const loss=Math.min(state.money,tax);state.money-=loss;
      if(loss<tax)state.hap=expClamp(state.hap-.4);
      if(state.lifetimeTurns%4===0)addLog('🌏 '+worldCurrent().name+': chi phí sinh kế tăng '+formatMoney(tax)+' mỗi quý.','risk');}
    else if(phase==='hưng thịnh'){const gain=state.career?170:60;state.money+=gain;
      if(state.lifetimeTurns%4===0)addLog('🌏 Thương lộ hanh thông, thêm '+formatMoney(gain)+' thu nhập thời phồn thịnh.','lucky');}
    if(phase==='dịch bệnh'&&rng()<.25)state.hp=expClamp(state.hp-1.5);
    if(phase==='lũ lụt'&&state.career==='nong'&&rng()<.25)state.farm.soil=Math.max(0,state.farm.soil-1);
  }

 worldQuarter();return state;
}
export function runWorldQuarterTests(){
 let tested=0;const failures=[];
 const normalized=s=>JSON.stringify([s.world,s.realm,s.farm,s.money,s.hap,s.hp,s.log.map(x=>x.text)]);
 for(const age of [14,15,22])for(const phase of WORLD_PHASES.map(p=>p.id))
 for(const career of [null,'nong','merchant'])for(const money of [0,50,1000])
 for(const turn of [60,61,64])for(const roll of [0,.249,.25,.999]){
  const a={age,lifetimeTurns:turn,world:{phase,lastChange:50,nextChange:turn+(roll<.5?0:10),history:[]},realm:{stability:72},farm:{soil:76},money,hap:50,hp:50,career,log:[]};
  const b=structuredClone(a);b.career=career==='merchant'?'thuong':career;
  worldQuarter(a,()=>roll);reference(b,()=>roll);
  if(normalized(a)!==normalized(b))failures.push({age,phase,career,money,turn,roll,a,b});tested++;
 }
 return {tested,failed:failures.length,failures};
}

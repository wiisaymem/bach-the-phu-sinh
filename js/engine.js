import {initProfessions,professionBusy,professionsQuarter} from './professions-quarter.js?v=6b9-c1';
import {initPolitics,politicsQuarter,realmQuarter,politicsAfterTurn} from './politics-quarter.js?v=6b8-b2';
import {siTuQuarter,officeFollowupsQuarter,officeJailQuarter} from './office-manual.js?v=6b9-c1';
import {initFamily,familyYear,familyQuarter,mortalityQuarter,maternityStatus,maternityQuarter} from './family-quarter.js?v=6b5-office';
import {merchantQuarter,merchantBusy} from './merchant-quarter.js?v=6b3-merchant';
import {careerIncomeQuarter,budgetQuarter} from './economy-quarter.js?v=6b9-c1';
import {initClock,tickClock} from './clock.js?v=round6a';
import {initSystems,annualSystems,endLife} from './systems.js?v=6b9-c1';
import {BACKGROUNDS,TALENTS,HOMETOWNS,LIFE_EVENTS,WORLD_PHASES,EVENT_ACTIONS} from './data.js?v=round3-final';
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=n=>Math.round(Math.max(0,Math.min(100,n))*10)/10;
export const labels={hp:'Sinh mệnh',int:'Trí tuệ',vir:'Đức hạnh',hap:'Hạnh phúc',fam:'Danh vọng',money:'Tiền'};
export function weighted(rows,key='weight'){let n=Math.random()*rows.reduce((a,b)=>a+b[key],0);return rows.find(x=>(n-=x[key])<0)||rows.at(-1);}
export function rollBirthData(name){const tiers=['Mồ côi','Bần hèn','Bình dân','Trung lưu','Thượng lưu','Quý tộc'];const tier=weighted(tiers.map((name,i)=>({name,weight:[27,28,28,8,6,3][i]}))).name;const bg=pick(BACKGROUNDS.filter(x=>x.tier===tier)),home=pick(HOMETOWNS),talent=Math.random()<.15?pick(TALENTS):null;const s={version:1,name:pick(['Trần','Lê','Nguyễn','Lý','Phạm','Hoàng','Đặng','Bùi','Đỗ','Vũ','Trịnh','Ngô'])+' '+name,gender:pick(['Nam','Nữ']),age:0,year:1,bg,home,talent,art:Math.random()<.10?pick(['Cầm','Kỳ','Thi','Họa','Võ']):null,phase:WORLD_PHASES[0],seen:[],pending:null,dead:false,log:[],hp:bg.hp,int:bg.int,vir:bg.vir,hap:bg.hap,fam:bg.fam,money:bg.money};s.portrait=1+Math.floor(Math.random()*(s.gender==='Nam'?9:19));apply(s,home.perk);if(talent)apply(s,talent.bonus);record(s,'Chào đời tại '+home.name+'. '+bg.desc);initSystems(s);return initProfessions(initPolitics(initFamily(initWorld(initClock(s)))));}
export function apply(s,e){for(const k of Object.keys(labels)){if(Number.isFinite(e[k]))s[k]=k==='money'?Math.max(0,Math.round(s[k]+e[k])):clamp(s[k]+e[k]);}}
export function record(s,text){s.log.unshift({age:s.age,text});s.log=s.log.slice(0,200);}
export function choices(s){return s.pending?(EVENT_ACTIONS[s.pending.event[2]]||EVENT_ACTIONS.reflect):[];}
export function advance(s,hooks={}){
 if(s.dead||professionBusy(s)||s.office?.practice||s.office?.event||s.kin?.pending?.length||merchantBusy(s)||s.pending||s.family?.event||s.politics?.event||s.rebellion?.event!=null)return;
 const quarters=tickClock(s,(_s,newYear)=>{
  // 6B-2: original nextTurn L12539/12547/12647 ordering for migrated systems.
  // 6B-4: family ages at calendar-year boundary; settlement/birth/mortality every quarter.
  // Remaining farm/court/politics and total priority order are systems 4-7.
  officeFollowupsQuarter(s,record);
  politicsQuarter(s,newYear,record);
  worldQuarter(s);
  realmQuarter(s,newYear,record);
  siTuQuarter(s,record);
  if(newYear)familyYear(s,record);
  const leave=maternityStatus(s);
  careerIncomeQuarter(s,record,Math.random,leave);
  maternityQuarter(s,record);
  if(newYear)annualSystems(s,true);
  // Original nextTurn L12605-12624: delegation, farm, art, then merchant.
  professionsQuarter(s,record,Math.random,leave);
  merchantQuarter(s,record);
  familyQuarter(s,record);
  budgetQuarter(s,record);
  mortalityQuarter(s,record);
  // Verbatim original quarterly growth and aging, with rebuild's common clamp.
  if(Math.random()>=.65){apply(s,{int:Number((.1+Math.random()*.9).toFixed(1)),vir:.5,hp:.3,hap:.5});}
  if(s.age>=55)s.hp=Math.max(0,Math.round((s.hp-(s.age>=70?3.5:1.5))*10)/10);
  officeJailQuarter(s,record);
 });
 if(s.thatNgheJailQuarters>0)s.ap=0;
 record(s,'Qua '+quarters+' quý nội bộ · '+(s.stepInYear<2?'Đầu năm':'Giữa năm')+'.');
 if(s.age>=95||s.hp<=0){endLife(s);return;}
 // One general draw after the whole click, never one draw per internal quarter.
 // Full original priority queues are still a documented 6B/8C gap.
 if(s.office?.event||s.kin?.pending?.length||merchantBusy(s)||s.family?.event||s.politics?.event||s.rebellion?.event!=null)return;
 if(politicsAfterTurn(s,record))return;
 if(hooks.siTu?.(s,record))return;
 const roll=Math.random();
 if(roll<.08){const risks=[['Gặp trận dịch bệnh giao mùa, cơ thể suy nhược (-6 Sinh Mệnh).',{hp:-6}],['Bị kẻ gian trộm mất túi tiền trên đường (-500 Văn).',{money:-500}],['Bị tiểu nhân đồn thổi lời ra tiếng vào (-3 Danh Vọng, -4 Hạnh Phúc).',{fam:-3,hap:-4}]];const [text,effect]=pick(risks);apply(s,effect);record(s,text);}
 else if(roll<.20){let used=false;rollEncounter(s,()=>used?Math.random():(used=true,roll));}
 else if(roll<.68){const group=LIFE_EVENTS.find(g=>s.age>=g.min&&s.age<=g.max);if(group){const all=group.events.map((event,i)=>({id:group.min+':'+i,event})),unseen=all.filter(e=>!s.seen.includes(e.id));s.pending=pick(unseen.length?unseen:all);}}
 else record(s,'Một khoảng nhân sinh bình lặng.');
 if(s.hp<=0)endLife(s);
}
export function choose(s,i){if(!s.pending||s.dead)return false;const action=choices(s)[i];if(!action||s.money+(action.money||0)<0)return false;apply(s,action);record(s,s.pending.event[0]+' — '+action.label+'. '+effectText(action));s.seen.push(s.pending.id);s.pending=null;if(s.hp<=0){endLife(s);}return true;}
export function effectText(a){return Object.entries(labels).filter(([k])=>a[k]).map(([k,v])=>v+' '+(a[k]>0?'+':'')+a[k]).join(' · ');}

// Round 5. Source: original inline nextTurn/lucks, read 2026-12-03.
// Text/effects verbatim; quarter clock added in 6A; archive/panel are REBUILD.
export const ENCOUNTERS=Object.freeze([
 {id:'elder',title:'Cứu giúp lão giả',text:'Tình cờ cứu giúp một vị lão giả, được tặng 1.500 Văn tạ ơn!',effect:{money:1500,vir:2},icon:'🏮'},
 {id:'book',title:'Cổ thư thất truyền',text:'Nhặt được cuốn cổ thư thất truyền, ngộ ra nhiều đạo lý (+2.5 Trí Tuệ)!',effect:{int:2.5},icon:'📖'},
 {id:'patron',title:'Quý nhân tiến cử',text:'Được quý nhân tiến cử, tiếng tăm lan xa (+4 Danh Vọng)!',effect:{fam:4},icon:'✨'}
]);
export function encounterState(s){
 const q=s.encounters;
 if(!q||q.version!==1||!Array.isArray(q.history)||!q.counts||typeof q.counts!=='object')s.encounters={version:1,lastRollPeriod:null,history:[],counts:{elder:0,book:0,patron:0}};
 return s.encounters;
}
export function rollEncounter(s,rng=Math.random){
 if(!s||s.dead||s.hp<=0||s.pending||s.family?.event||s.politics?.event||s.rebellion?.event!=null)return false;
 const q=encounterState(s);if(q.lastRollPeriod===s.periodIndex)return false;q.lastRollPeriod=s.periodIndex;
 const roll=rng();if(roll<.08||roll>=.20)return false;
 const e=ENCOUNTERS[Math.min(2,Math.floor(rng()*3))];if(!e)return false;
 const before=Object.fromEntries(Object.keys(e.effect).map(k=>[k,s[k]]));apply(s,e.effect);
 const actual=Object.fromEntries(Object.keys(e.effect).map(k=>[k,Math.round((s[k]-before[k])*10)/10]));
 q.counts[e.id]=(Number(q.counts[e.id])||0)+1;
 q.history.unshift({id:e.id,age:s.age,year:s.year,text:e.text,actual});q.history=q.history.slice(0,100);
 record(s,'✨ Kỳ ngộ · '+e.text+' Thực nhận: '+(effectText(actual)||'Chỉ số đã đạt giới hạn')+'.');return true;
}
export function renderEncounters(s){
 let p=document.getElementById('encounters');
 if(!p){p=document.createElement('section');p.id='encounters';p.className='panel';p.style.cssText='margin:16px 0;padding:18px;border:1px solid #F5D061;border-radius:18px;background:#7C141B;color:#F5D061;min-width:0;overflow-wrap:anywhere';document.getElementById('story').after(p);}
 const q=encounterState(s),heading=document.createElement('h2');heading.textContent='✨ Kỳ ngộ';
 const intro=document.createElement('p');intro.className='fine';intro.textContent='Ba cơ duyên từ bản gốc · Không tốn hành động. Nhịp gốc: một lần rút sau mỗi kỳ 4/2 quý, khi không có biến cố ưu tiên. Các hàng đợi ưu tiên còn thiếu được ghi trong PARITY. Xác suất 12%, ba kết quả đồng đều; không bảo đảm sẽ gặp.';
 const note=document.createElement('p');note.className='fine';note.textContent='Giữ nguyên lời kể gốc: Văn tương ứng quỹ tiền (đồng) đang dùng. Không thêm vật phẩm, NPC hay thiên phú. Chỉ số tối đa 100; thực nhận được ghi dưới đây.';
 p.replaceChildren(heading,intro,note);
 const totals=document.createElement('p');totals.textContent=ENCOUNTERS.map(e=>e.icon+' '+e.title+': '+(q.counts[e.id]||0)).join(' · ');p.append(totals);
 const d=document.createElement('details'),sum=document.createElement('summary');sum.textContent='Sổ kỳ ngộ · '+q.history.length+' lần trong kiếp này';d.append(sum);
 if(!q.history.length){const t=document.createElement('p');t.textContent='Chưa gặp kỳ ngộ. Tiếp tục nhân sinh, cơ duyên tự đến.';d.append(t);}
 for(const h of q.history){const t=document.createElement('p');t.className='fine';t.textContent=h.age+' tuổi · '+h.text+' Thực nhận: '+(effectText(h.actual||{})||'Chỉ số đã đạt giới hạn')+'.';d.append(t);}p.append(d);
}
// 6B / PARITY 108. Original inline-8, audited 2026-12-03:
// WORLD_PHASES L7893 (data.js, unchanged); createWorldState L8175;
// sanitizeWorldState L8185; worldCurrent L8226; worldQuarter L8227-8250;
// expClamp/createRealmState L8173-8174; formatMoney L2070.
// VERBATIM constants, formulae, conditions and log text. REBUILD adapters:
// explicit state/rng, career merchant=>thuong, phase mirror, log sink;
// add missing realm stability / farm soil (original initial soil 76).
// No realmQuarter, estate, merchant settlement or expanded tax implementation here.
const expClamp=n=>Math.max(0,Math.min(100,Number.isFinite(n)?n:0));
export function createWorldState(){return {phase:'thái bình',lastChange:0,nextChange:8,history:[]};}
export function sanitizeWorldState(raw){const d=createWorldState(),r=raw&&typeof raw==='object'?raw:{};
 return {phase:WORLD_PHASES.some(x=>x.id===r.phase)?r.phase:d.phase,
 lastChange:Number.isFinite(r.lastChange)?r.lastChange:0,
 nextChange:Number.isFinite(r.nextChange)?Math.max(1,r.nextChange):8,
 history:Array.isArray(r.history)?r.history.filter(x=>typeof x==='string').slice(-15):[]};}
function initWorld(s){
 s.world=sanitizeWorldState(s.world);
 if(!s.realm)s.realm={emperorAge:47,dynasty:1,stability:72,influence:0,suspicion:0,faction:null,trust:50,lastSuccession:-999};
 if(!Number.isFinite(s.realm.stability))s.realm.stability=72;
 if(!Number.isFinite(s.farm.soil))s.farm.soil=76;
 s.phase=WORLD_PHASES.find(x=>x.id===s.world.phase)||WORLD_PHASES[0];return s;
}
function worldMoney(van){
 van=Math.floor(van);
 if(van>=1000000)return (van/1000000).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng';
 if(van>=1000)return (van/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc';
 return van.toLocaleString('vi-VN')+' Văn';
}
export function worldQuarter(s,rng=Math.random){
 if(!s||s.age<15)return;
 initWorld(s);const w=s.world;
 if(s.lifetimeTurns>=w.nextChange){
  const total=WORLD_PHASES.reduce((v,x)=>v+x.weight,0);let roll=rng()*total;
  const next=WORLD_PHASES.find(p=>(roll-=p.weight)<0)||WORLD_PHASES[0];
  w.phase=next.id;w.lastChange=s.lifetimeTurns;w.nextChange=s.lifetimeTurns+6+Math.floor(rng()*7);
  w.history.push(next.name+' vào năm '+s.age+' tuổi');w.history=w.history.slice(-15);
  s.realm.stability=expClamp(s.realm.stability+(next.id==='mất mùa'||next.id==='tăng thuế'?-7:next.id==='hưng thịnh'?5:-2));
  record(s,next.icon+' Thiên hạ chuyển vận: '+next.name+'. '+next.desc);
 }
 s.phase=WORLD_PHASES.find(x=>x.id===w.phase)||WORLD_PHASES[0];
 const phase=w.phase,career=s.career==='merchant'?'thuong':s.career;
 const tax={'mất mùa':95,'dịch bệnh':80,'biên chiến':115,'lũ lụt':90}[phase]||0;
 if(tax){const loss=Math.min(s.money,tax);s.money-=loss;
  if(loss<tax)s.hap=expClamp(s.hap-.4);
  if(s.lifetimeTurns%4===0)record(s,'🌏 '+s.phase.name+': chi phí sinh kế tăng '+worldMoney(tax)+' mỗi quý.');}
 else if(phase==='hưng thịnh'){const gain=career?170:60;s.money+=gain;
  if(s.lifetimeTurns%4===0)record(s,'🌏 Thương lộ hanh thông, thêm '+worldMoney(gain)+' thu nhập thời phồn thịnh.');}
 if(phase==='dịch bệnh'&&rng()<.25)s.hp=expClamp(s.hp-1.5);
 if(phase==='lũ lụt'&&career==='nong'&&rng()<.25)s.farm.soil=Math.max(0,s.farm.soil-1);
}

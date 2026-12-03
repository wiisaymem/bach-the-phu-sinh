// 6B-8 B differential source snapshots + REBUILD schema/dialog fixtures. Never auto-imported by game.
import * as candidate from './politics-quarter.js?v=6b8-b2';
import {OFFICE_TRACKS,COURT_FACTIONS} from './dynasty-data.js?v=round3-final';
import {rollBirthData} from './engine.js?v=6b8-b2';
const REBELLION_FATES=candidate.REBELLION_FATES;
function baseline(state,rng){const Math=Object.create(globalThis.Math);Math.random=rng;const logs=[],addLog=(t)=>logs.push(t),underAge=n=>state.age<n,expClamp=n=>globalThis.Math.max(0,globalThis.Math.min(100,n)),rbClamp=expClamp,royalEffect=()=>{};  function rebelReport(message,type='normal'){
    state.rebellion.history.unshift({title:message,age:state.age});
    state.rebellion.history=state.rebellion.history.slice(0,75);
    addLog('⚔️ '+message,type);
  }

  function realmQuarter(enteredNewYear){
    const r=state.realm;
    if(enteredNewYear){r.emperorAge++;if(r.emperorAge>69&&Math.random()<Math.min(.55,(r.emperorAge-65)*.025)){
      r.dynasty++;r.emperorAge=22+Math.floor(Math.random()*31);r.stability=expClamp(r.stability-19);
      r.lastSuccession=state.lifetimeTurns;r.suspicion=expClamp(r.suspicion+6);
      if(r.faction)r.trust=expClamp(r.trust-8);
      addLog('👑 Quốc tang: hoàng đế băng hà, người kế vị lên ngôi. Triều cục đổi phe, liên minh cũ bị xét lại.','risk');
      if(state.family.primary?.royalTitle)royalEffect({favor:-7,scrutiny:5});
    }}
    if(!underAge(18)){r.suspicion=expClamp(r.suspicion-.65);r.stability=expClamp(r.stability+.17);
      if(r.faction&&r.trust>75&&state.lifetimeTurns%8===0)r.influence=expClamp(r.influence+2);}
  }
  function rebellionQuarter(){
    const b=state?.rebellion;if(!b)return;
    if(['aftermath','resolved'].includes(b.phase)&&b.ending){
      const fate=REBELLION_FATES.find(x=>x.name===b.ending);
      if(fate?.group==='win'&&['Khai Triều Tân Đế','Đăng Cơ Giữa Loạn Thế',
        'Nhiếp Chính Lâm Triều','Lập Vua Bù Nhìn'].includes(b.ending)){
        state.money+=Math.floor(7000+Math.max(0,b.politics-50)*180);
        b.unrest=rbClamp(b.unrest+Math.max(0,45-b.popular)*.04);
      }
    }
    if(b.phase==='plot'){
      b.suspicion=rbClamp(b.suspicion+Math.max(0,b.allies-3)*.4);
      if(b.suspicion>=95){b.suspicion=65;b.politics=Math.max(0,b.politics-8);
        rebelReport('Quan phủ dò ra dấu vết, một số mối liên kết phải tạm ngừng.','risk');}
    }
    if(b.phase==='war'){
      b.warTurns++;b.supplyDays=Math.max(0,b.supplyDays-7);
      b.warProgress=rbClamp(b.warProgress+Math.max(1,Math.floor(b.troops/550)+b.commanders*2));
      if(b.supplyDays===0){b.loyalty=rbClamp(b.loyalty-5);b.troops=Math.max(0,b.troops-65);
        rebelReport('Quân lương cạn: quân sĩ đào ngũ và lòng trung thành giảm.','risk');}
      if(b.warTurns>=12&&b.phase==='war')b.warProgress=Math.max(b.warProgress,40);
    }
    if(b.phase==='aftermath'){
      b.warTurns++;
      if(b.warTurns>=16){b.phase='resolved';rebelReport('Triều cục dần ổn định, hậu vận chính biến tạm khép lại.','promo');}
    }
  }

return {realmQuarter,rebellionQuarter,logs};}
export function runPoliticsQuarterTests(){let tested=0,failures=[];const assert=(ok,name)=>{tested++;if(!ok&&failures.length<30)failures.push(name);};const eq=(a,b,n)=>assert(JSON.stringify(a)===JSON.stringify(b),n);
 const fresh=()=>{let s=rollBirthData('Fixture B');s.age=24;s.bg={...s.bg,tier:'Bình dân'};s.career='merchant';s.ap=2;s.money=9000000;s.int=90;s.fam=75;candidate.initPolitics(s);return s;};
 for(const phase of ['idle','plot','war','aftermath','resolved'])for(const age of [14,18,55])for(const emperorAge of [47,69,85])for(const rng of [0,.1,.54,.999])for(const year of [false,true])for(const turn of [60,64]){
 let s=fresh();s.age=age;s.lifetimeTurns=turn;Object.assign(s.realm,{emperorAge,faction:'thanhluu',trust:80,suspicion:20});Object.assign(s.rebellion,{phase,route:'dan',allies:10,suspicion:94.9,politics:72,warTurns:15,troops:2100,supplyDays:7,ending:'Khai Triều Tân Đế',popular:30});let old=JSON.parse(JSON.stringify(s)),a=[],b=baseline(old,()=>rng);b.rebellionQuarter();b.realmQuarter(year);candidate.politicsQuarter(s,year,(_,t)=>a.push(t),()=>rng);candidate.realmQuarter(s,year,(_,t)=>a.push(t),()=>rng);for(const key of ['realm','rebellion','money'])eq(s[key],old[key],phase+age+emperorAge+rng+year+turn+key);eq(a,b.logs,'log');assert(candidate.validPolitics(s),'valid quarter');}
 for(const career of ['si','merchant','nong'])for(const rank of [0,1,2,5])for(const age of [17,18])for(const gap of [7,8]){
 let s=fresh();s.career=career;s.age=age;s.office.path='van';s.office.rank=rank;s.merchant.rank=rank;s.lifetimeTurns=100;s.eliteIntrigue.lastTurn=100-gap;const yes=candidate.politicsRuntime(s,undefined,()=>0).triggerEliteIntrigueEvent();assert(yes===(age>=18&&gap>=8&&rank>=1&&career!=='nong'),'elite gate');if(yes){let d=candidate.politicsDialog(s);assert(d.choices.length===4,'four elite choices');assert(candidate.politicsResolve(s,0),'elite resolve');eq(s.eliteIntrigue.lastTurn,100,'cooldown set');assert(candidate.validPolitics(JSON.parse(JSON.stringify(s))),'elite JSON');assert(candidate.politicsResolve(s,0),'notice ack');}}
 for(const route of ['van','vo','thuong','dan'])for(const phase of ['plot','war','aftermath'])for(const option of [0,1,2,3])for(const random of [0,.4,.99]){let s=fresh();Object.assign(s.rebellion,{route,phase});const rng=()=>random;assert(candidate.politicsRuntime(s,undefined,rng).rebelPresentEvent(false),'open rebel');let json=JSON.parse(JSON.stringify(s)),d=candidate.politicsDialog(json);assert(d.choices.length===4,'four rebel choices');assert(candidate.politicsResolve(json,option,undefined,rng),'rebel choice');assert(!!json.rebellion.followup,'immediate dueTurn');eq(json.rebellion.followup.dueTurn,json.lifetimeTurns,'due quarter');assert(candidate.validPolitics(json),'valid followup');assert(candidate.politicsResolve(json,option,undefined,rng),'followup choice');eq(json.rebellion.completed,1,'completed once');assert(!json.politics.event,'unlocked');assert(candidate.validPolitics(json),'valid resolved');}
 {let s=fresh();s.career='nong';assert(candidate.politicsAct(s,'plot'),'begin');eq(s.rebellion.loyalty,55,'source loyalty');s.ap=2;candidate.politicsAct(s,'rebel','recruit');eq(s.rebellion.troops,120,'recruit source 120');eq(s.rebellion.loyalty,57,'recruit source 2');}
 {let s=fresh();s.politics.slot={kind:'elite',id:'bad',scale:1};s.politics.event='@6b8';assert(!candidate.validPolitics(s),'reject unknown elite');}

 for(const route of ['van','vo','thuong','dan'])for(const strategy of [0,1,2,3])for(const random of [0,.4,.99]){let s=fresh();Object.assign(s.rebellion,{phase:'war',route,warTurns:12,troops:3000,loyalty:80,politics:80,allies:4,commanders:2,funds:3000000,supplyDays:30,warProgress:40});candidate.politicsAfterTurn(s,undefined,()=>.99);assert(s.politics.slot?.kind==='final','final no AP gate');let copy=JSON.parse(JSON.stringify(s));assert(candidate.politicsResolve(copy,strategy,undefined,()=>random),'final resolve');eq(copy.rebellion.warTurns,0,'aftermath reset');assert(candidate.validPolitics(copy),'final valid');assert(candidate.politicsResolve(copy,0),'ack ending');}
 {let s=fresh();s.career='nong';candidate.politicsAct(s,'plot');s.ap=1;Object.assign(s.rebellion,{unrest:85,supporters:300,popular:70,funds:300000,supplyDays:30});assert(candidate.politicsAct(s,'march'),'march dialog');let copy=JSON.parse(JSON.stringify(s));assert(candidate.politicsResolve(copy,0),'confirm after JSON');eq(copy.rebellion.phase,'war','war phase');eq(copy.rebellion.warProgress,10,'initial progress');eq(copy.ap,0,'march consumes AP once');}
 {let s=fresh();Object.assign(s.rebellion,{phase:'plot',route:'thuong'});let ap=s.ap;assert(candidate.politicsAct(s,'rebel','event',undefined,()=>.1),'manual event opens');eq(s.ap,ap-1,'manual event one AP');eq(s.politics.slot,null,'manual event not notice');let copy=JSON.parse(JSON.stringify(s));eq(candidate.politicsDialog(copy).choices.length,4,'manual event JSON four source choices');eq(copy.ap,ap-1,'render no double AP');assert(candidate.politicsResolve(copy,0,undefined,()=>.1),'manual decision');assert(!!copy.rebellion.followup,'manual immediate followup');assert(candidate.validPolitics(copy),'manual valid');}
 eq(candidate.REBELLION_EVENTS.length,60,'60 rebel events');eq(candidate.ELITE_INTRIGUE_EVENTS.length,80,'80 elite events');return {tested,failed:failures.length,failures};}

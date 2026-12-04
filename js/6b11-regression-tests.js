// 6B-11 routing-only snapshot of all nine original suites; no assertions modified.
// Isolated fixtures; never imported by gameplay.
import {clock as M0,professionsQuarter as M1,politicsQuarter as M2,dynasty as M3,systems as M4,eventQueue as M5,engine as M6,storage as M7,officeUi as M8,dynastyUi as M9,systemsUi as M10} from './6b11-core.js?v=6b11-d1';
import * as X0 from './dynasty-data.js?v=round3-final';
import * as X1 from './family-quarter.js?v=6b5-office';
import * as X2 from './office-manual.js?v=6b9-c1';
import * as X3 from './endings-data.js?v=round3-final';
import * as X4 from './portraits-pack-dynasty.js?v=round3-final';
import * as X5 from './merchant-quarter.js?v=6b3-merchant';
import * as X6 from './economy-quarter.js?v=6b9-c1';
import * as X7 from './courtesans-data.js?v=round3-final';
import * as X8 from './merchant-data.js?v=round3-final';
import * as X9 from './data.js?v=round3-final';
import * as X10 from './portraits.js?v=round3-final';
import * as X11 from './economy-quarter.js?v=6b2';
import * as X12 from './merchant-quarter.js?v=6b2-merchant';
import * as X13 from './economy-quarter.js?v=6b3-merchant';
import * as X14 from './family-quarter.js?v=6b4-family';
import * as X15 from './economy-quarter.js?v=6b4-family';
import * as X16 from './office-quarter.js?v=6b5-office';
import * as X17 from './economy-quarter.js?v=6b5-office';
import * as X18 from './office-manual.js?v=6b7-a';
export async function runAll6BTests(){const results=[];
{const suite=(()=>{// 6B world oracle regression; no storage, network writes or real game state.
// Original authorized source: https://bach-the-phu-sinh.violettt5504.workers.dev/
// inline-8 worldQuarter L8227-8250, audited in PARITY.md (2026-12-03).
// Reference body copied from source; Math.random replaced only by injected rng.
// REBUILD harness normalizes log metadata (text only); compares all world effects.
const worldQuarter=M6.worldQuarter;
const WORLD_PHASES=X9.WORLD_PHASES;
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
function runWorldQuarterTests(){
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

return {runWorldQuarterTests};})();results.push({suite:"world-quarter",result:await suite.runWorldQuarterTests()});}
{const suite=(()=>{const api=X11;
const OFFICE_TRACKS=X0.OFFICE_TRACKS;
const CAREER_TRACKS=X0.CAREER_TRACKS;
// Manual differential oracle; original inline-8 snapshot 2026-12-03.
// No imports from gameplay entrypoint; no persistence, cloud or UI writes.
function runEconomyQuarterTests(){
const reference=Function('OFFICE_TRACKS',"  const ECONOMY_TIERS={\n    'Mồ côi':{living:45,head:0,funeral:.5},\n    'Bần hèn':{living:65,head:12,funeral:.7},\n    'Bình dân':{living:95,head:22,funeral:1},\n    'Trung lưu':{living:150,head:35,funeral:1.5},\n    'Thượng lưu':{living:270,head:65,funeral:2.2},\n    'Quý tộc':{living:450,head:95,funeral:3.5}\n  };\n  const ECONOMY_SHOP_LICENSE=[0,35,90,210,500];\n  const FUNERAL_BASE={father:320,mother:320,spouse:400,companion:250,child:220,player:500};\n  function createEconomy(){\n    return {taxDebt:0,funeralDebt:0,livingMisses:0,last:null,\n      history:[],paidTaxes:0,paidLiving:0,paidFunerals:0};\n  }\n  function sanitizeEconomy(raw){\n    const e=createEconomy(),r=raw&&typeof raw==='object'?raw:{};\n    const money=v=>Math.min(1e9,Math.max(0,Math.floor(Number(v)||0)));\n    e.taxDebt=money(r.taxDebt);e.funeralDebt=money(r.funeralDebt);\n    e.livingMisses=Math.min(999,Math.max(0,Math.floor(Number(r.livingMisses)||0)));\n    e.paidTaxes=money(r.paidTaxes);e.paidLiving=money(r.paidLiving);\n    e.paidFunerals=money(r.paidFunerals);\n    e.history=Array.isArray(r.history)?r.history.filter(x=>typeof x==='string').slice(-30):[];\n    if(r.last&&typeof r.last==='object'){\n      e.last={turn:money(r.last.turn),living:money(r.last.living),head:money(r.last.head),\n        property:money(r.last.property),fields:money(r.last.fields),business:money(r.last.business),\n        taxPaid:money(r.last.taxPaid),livingPaid:money(r.last.livingPaid),\n        unpaid:money(r.last.unpaid)};\n    }\n    return e;\n  }\nfunction formatMoney(van){\n van=Math.floor(van);\n if(van>=1000000)return (van/1000000).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng';\n if(van>=1000)return (van/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc';\n return van.toLocaleString('vi-VN')+' Văn';\n}\n\n return function(state){const expClamp=n=>Math.max(0,Math.min(100,Number.isFinite(n)?n:0)),addLog=(text,type)=>state.testLogs.push(text),estatePortfolioValue=()=>0,propertyMarketValue=()=>0,merchantLicenseTax=()=>0;\n  function householdLivingTier(){\n    return ECONOMY_TIERS[state.bg?.tier]||ECONOMY_TIERS['Bình dân'];\n  }\n  function economyPhaseMultiplier(){\n    return ({'thái bình':1,'hưng thịnh':1.10,'mất mùa':1.65,\n      'dịch bệnh':1.28,'biên chiến':1.37,'tăng thuế':1.08,\n      'lũ lụt':1.33})[state.world.phase]||1;\n  }\n  function adultTaxHeads(){\n    const adult=n=>Number.isFinite(n)&&n>=18&&n<60;\n    let count=adult(state.age)?1:0;\n    if(state.family.primary&&adult(state.family.primary.age))count++;\n    for(const p of state.family.companions)if(adult(p.age))count++;\n    for(const c of state.children)if(c.custody!=='former'&&adult(c.age)&&!c.sonInLaw)count++;\n    return count; // Người làm nhận lương và tự khai thuế, không trừ thuế thân lần hai ở gia chủ.\n  }\n  function householdTaxRelief(){\n    const tier=state.bg?.tier||'Bình dân';\n    let factor=tier==='Quý tộc'?.65:1;\n    if(state.career==='si'&&state.officePath&&!state.office.retired){\n      const grade=OFFICE_TRACKS[state.officePath]?.ranks[state.rankIdx]?.grade??10;\n      if(grade<=4)factor*=.3;\n      else if(grade<=6)factor*=.6;\n      else factor*=.85;\n    }\n    if(state.money<1500&&estatePortfolioValue()<5000)factor*=.5;\n    if(state.world.phase==='mất mùa'||state.world.phase==='lũ lụt')factor*=.65;\n    if(state.world.phase==='tăng thuế')factor*=1.5;\n    if(state.world.phase==='biên chiến')factor*=1.25;\n    return factor;\n  }\n  function householdQuarterEstimate(){\n    const tier=householdLivingTier(),age=state.age;\n    const living=age<15?0:Math.max(1,Math.round(tier.living*(age<18?.55:1)*economyPhaseMultiplier()));\n    const head=Math.round(tier.head*adultTaxHeads()*householdTaxRelief());\n    const homes=state.estatePortfolio.units;\n    const phase=state.world.phase;\n    const propertyFactor=phase==='tăng thuế'?1.3:phase==='biên chiến'?1.12:\n      phase==='mất mùa'?.85:1;\n    const property=Math.round(homes.reduce((sum,u)=>{\n      const worth=propertyMarketValue(u),ownerOccupied=u.status==='home';\n      const relief=ownerOccupied&&worth<=15000?.5:1;\n      return sum+worth*.0015*relief;\n    },0)*propertyFactor);\n    const fields=state.farm?.land?Math.round(state.farm.land*18*\n      (phase==='mất mùa'?.5:phase==='tăng thuế'?1.3:1)):0;\n    const businessBase=(state.career==='thuong'?merchantLicenseTax():0)+\n      (state.workshop?.workers||0)*20;\n    const business=Math.round(businessBase*\n      (phase==='tăng thuế'?1.3:phase==='mất mùa'?.8:1));\n    return {living,head,property,fields,business,\n      total:living+head+property+fields+business,\n      tax:head+property+fields+business};\n  }\n  function budgetWrite(msg){\n    state.economy.history.unshift(msg);\n    state.economy.history=state.economy.history.slice(0,30);\n  }\n  function budgetQuarter(){\n    if(!state||state.age<15)return;\n    const e=state.economy,c=householdQuarterEstimate();\n    const livingPaid=Math.min(state.money,c.living);\n    state.money-=livingPaid;\n    if(livingPaid<c.living){\n      e.livingMisses++;\n      state.hp=expClamp(state.hp-1.2);\n      state.hap=expClamp(state.hap-2.5);\n      state.family.harmony=expClamp(state.family.harmony-1);\n      addLog('🍚 Không đủ nhu yếu phẩm sinh hoạt, sinh mệnh và hạnh phúc suy giảm.','risk');\n    }else if(e.livingMisses)e.livingMisses=Math.max(0,e.livingMisses-1);\n    const taxPaid=Math.min(state.money,c.tax);\n    state.money-=taxPaid;\n    const unpaid=c.tax-taxPaid;\n    if(unpaid){\n      e.taxDebt=Math.min(1e9,e.taxDebt+unpaid);\n      state.fam=expClamp(state.fam-.35);\n      addLog('⚠️ Chưa đủ nộp thuế kỳ này: '+formatMoney(unpaid)+\n        '. Ghi nợ thuế gia nghiệp và có thể bị truy thu.','risk');\n    }\n    if(e.taxDebt){\n      e.taxDebt=Math.min(1e9,e.taxDebt+Math.ceil(e.taxDebt*.01));\n      const repay=Math.min(e.taxDebt,Math.floor(state.money*.08));\n      e.taxDebt-=repay;state.money-=repay;\n    }\n    if(e.funeralDebt){\n      e.funeralDebt=Math.min(1e9,e.funeralDebt+Math.ceil(e.funeralDebt*.008));\n      const repay=Math.min(e.funeralDebt,Math.floor(state.money*.08));\n      e.funeralDebt-=repay;state.money-=repay;\n    }\n    e.paidLiving+=livingPaid;e.paidTaxes+=taxPaid;\n    e.last={turn:state.lifetimeTurns,living:c.living,head:c.head,\n      property:c.property,fields:c.fields,business:c.business,taxPaid,livingPaid,unpaid};\n    if(state.lifetimeTurns%4===0||unpaid)\n      budgetWrite('📒 Thuế & sinh hoạt: nhu yếu phẩm '+formatMoney(c.living)+\n        ', thuế thân '+formatMoney(c.head)+', nhà '+formatMoney(c.property)+\n        ', ruộng '+formatMoney(c.fields)+', môn bài '+formatMoney(c.business)+\n        '; thiếu '+formatMoney(unpaid)+'.');\n  }\n  function funeralCost(role){\n    return Math.max(60,Math.round((FUNERAL_BASE[role]||220)*householdLivingTier().funeral));\n  }\n  function funeralCharge(amount){\n    const paid=Math.min(state.money,amount);\n    state.money-=paid;\n    const owed=amount-paid;\n    if(owed)state.economy.funeralDebt=Math.min(1e9,state.economy.funeralDebt+owed);\n    state.economy.paidFunerals+=paid;\n    return {paid,owed};\n  }\nreturn {householdQuarterEstimate,budgetQuarter,funeralCost,funeralCharge};}")(OFFICE_TRACKS);let tested=0,failed=0,failures=[];
for(const tier of ['Mồ côi','Bần hèn','Bình dân','Trung lưu','Thượng lưu','Quý tộc'])for(const phase of ['thái bình','hưng thịnh','mất mùa','dịch bệnh','biên chiến','tăng thuế','lũ lụt'])for(const age of [14,15,17,18,59,60])for(const money of [0,1,50,1499,1500,50000])for(const debt of [0,1000])for(const land of [0,2])for(const dependants of [false,true]){
let base={age,money,bg:{tier},world:{phase},career:null,office:{path:null,rank:0,retired:false},family:{primary:dependants?{age:30}:null,companions:dependants?[{age:19}]:[],children:dependants?[{age:18},{age:60},{age:20,sonInLaw:{}},{age:24,custody:'former'}]:[],harmony:60},farm:{land},hp:70,hap:65,fam:20,lifetimeTurns:64,economy:{taxDebt:debt,funeralDebt:debt,livingMisses:1,history:[],paidTaxes:0,paidLiving:0,paidFunerals:0,last:null},testLogs:[]};
let a=structuredClone(base),b=structuredClone(base);b.children=b.family.children;b.estatePortfolio={units:[]};b.officePath=null;b.rankIdx=0;
let ref=reference(b);let ea=api.estimateQuarter(a),eb=ref.householdQuarterEstimate();api.budgetQuarter(a,(s,t)=>s.testLogs.push(t));ref.budgetQuarter();
const summary=s=>({money:s.money,hp:s.hp,hap:s.hap,fam:s.fam,harmony:s.family.harmony,economy:s.economy,logs:s.testLogs});
tested++;if(JSON.stringify(ea)!==JSON.stringify(eb)||JSON.stringify(summary(a))!==JSON.stringify(summary(b))){failed++;if(failures.length<5)failures.push({tier,phase,age,money,debt,land,dependants,a:summary(a),b:summary(b)});}
for(const role of ['father','mother','spouse','companion','child','player']){tested++;if(api.funeralCost(a,role)!==ref.funeralCost(role)){failed++;failures.push({role,tier});}}
}

const fixture=()=>({name:'Fixture',age:18,lifetimeTurns:72,money:10000,hp:70,hap:65,fam:20,bg:{tier:'Bình dân'},world:{phase:'thái bình'},talent:null,office:{path:null,rank:0,retired:false,suspended:0,tenure:0,scandals:0,trust:50},family:{primary:null,companions:[],children:[],harmony:60,generation:1},farm:{land:0},medical:{rank:0,clinic:0},nghe:{rank:0,branch:'giangho'},testLogs:[]});
const assert=(ok,label)=>{tested++;if(!ok){failed++;if(failures.length<10)failures.push({label});}};
for(const career of ['merchant','nong','si','y','nghe'])for(const age of [14,15,18])for(const talent of [null,{name:'Thiên Tài Kinh Doanh'}]){
 const a=fixture();Object.assign(a,{career,age,talent});let pay={merchant:175,nong:125,si:150,y:125,nghe:50}[career];if(talent&&['merchant','nong'].includes(career))pay=Math.floor(pay*1.3);if(age<15)pay=0;
 for(let q=0;q<4;q++)api.careerIncomeQuarter(a,(s,t)=>s.testLogs.push(t),()=>.999);
 assert(a.money===10000+pay*4,'4 quarterly incomes '+career+'/'+age+'/'+!!talent);
}
for(const path of ['van','vo'])for(let rank=0;rank<9;rank++)for(const suspended of [0,1,2])for(const retired of [false,true]){
 const a=fixture();a.career='si';Object.assign(a.office,{path,rank,suspended,retired});api.careerIncomeQuarter(a,(s,t)=>s.testLogs.push(t),()=>.999);
 const pay=OFFICE_TRACKS[path].ranks[rank].pay;
 assert(a.money===10000+(retired?Math.floor(pay*.2):suspended?0:pay),'office pay '+[path,rank,suspended,retired]);assert(a.office.suspended===Math.max(0,suspended-1),'quarter suspension');assert(a.office.tenure===(!retired&&!suspended?1:0),'quarter tenure');
}
for(let rank=0;rank<6;rank++)for(let clinic=0;clinic<4;clinic++){
 const a=fixture();a.career='y';Object.assign(a.medical,{rank,clinic});api.careerIncomeQuarter(a,(s,t)=>s.testLogs.push(t));assert(a.money===10000+CAREER_TRACKS.y.ranks[rank].pay+[0,300,1000,2800][clinic],'medical base and clinic');
}
for(const branch of ['giangho','giaophuong'])for(let rank=0;rank<7;rank++){
 const a=fixture();a.career='nghe';a.nghe={branch,rank};api.careerIncomeQuarter(a,()=>{});assert(a.money===10000+({giangho:[50,150,400,900,1900,3250,6500],giaophuong:[50,150,400,900,1900,2750,5500]})[branch][rank],'nghe pay '+branch+'/'+rank);
}
for(const money of [0,1,499,500,1000]){
 const a=fixture();a.money=money;api.playerFuneral(a,(s,t)=>s.testLogs.push(t));const balance=a.money;api.playerFuneral(a,(s,t)=>s.testLogs.push(t));assert(a.money===Math.max(0,money-500)&&a.economy.funeralDebt===Math.max(0,500-money)&&a.economy.paidFunerals===Math.min(money,500),'funeral debt');assert(balance===a.money&&a.kin.funeralHistory.length===1,'funeral idempotent');
}

return {tested,failed,failures};
}

return {runEconomyQuarterTests};})();results.push({suite:"economy-quarter",result:await suite.runEconomyQuarterTests()});}
{const suite=(()=>{// Frozen original inline-8 oracle. Manual, no game/cloud writes.
const ensureMerchant=X12.ensureMerchant;
const merchantRuntime=X12.merchantRuntime;
const merchantQuarter=X12.merchantQuarter;
const stockTrade=X12.stockTrade;
const startMarket=X12.startMarket;
const marketAction=X12.marketAction;
const marketPrice=X12.marketPrice;
const finishMarket=X12.finishMarket;
const autoMarket=X12.autoMarket;
const MERCHANT_GOODS=[{id:'gao',name:'Gạo',buy:20,unit:10},{id:'tra',name:'Trà',buy:60,unit:10},{id:'lua',name:'Lụa',buy:120,unit:10}],MERCHANT_ROUTES=[],MERCHANT_BUSINESSES=[];
function frozen(state,rng){
 const Math=Object.create(globalThis.Math);Math.random=rng;
 const formatMoney=n=>String(n),addLog=()=>{},renderUI=()=>{},merchantActive=()=>state.career==='thuong',merchantClamp=n=>Math.max(0,Math.min(100,n));
  function merchantLedger(message,type='normal'){
    if(!merchantActive())return;
    state.merchant.history.unshift(state.age+' tuổi · '+message);
    state.merchant.history=state.merchant.history.slice(0,35);
    addLog('💰 '+message,type);
  }
  function merchantWorldFactor(){
    return ({'hưng thịnh':1.12,'mất mùa':.75,'dịch bệnh':.82,
      'biên chiến':.78,'tăng thuế':.9,'lũ lụt':.8})[state.world?.phase]||1;
  }
  function merchantGoodsFactor(id){
    const phase=state.world?.phase;
    if(phase==='mất mùa')return ['gao','ngo','khoai'].includes(id)?1.38:1.05;
    if(phase==='dịch bệnh')return id==='tra'?1.22:1.06;
    if(phase==='biên chiến')return id==='lua'?.83:1.25;
    if(phase==='lũ lụt')return ['gao','ngo','khoai'].includes(id)?1.20:1.12;
    if(phase==='hưng thịnh')return id==='lua'?1.18:1.04;
    if(phase==='tăng thuế')return 1.08;
    return 1;
  }
  function merchantTaxRate(profit){
    return profit>=50000?.05:profit>=5000?.03:.02;
  }
  // Thuế đánh trên LÃI thực nhận, không đánh hai lần trên doanh thu.
  function merchantSettleProfit(profit,source,trade=false,capital=0,pct=0){
    if(!merchantActive())return 0;
    const m=state.merchant,amount=Math.round(profit);
    if(amount<=0){
      state.money=Math.max(0,state.money+amount);
      if(source?.startsWith('Bán kho'))
        m.tradingProfit=Math.max(-1e10,m.tradingProfit+amount);
      return amount;
    }
    const tax=Math.round(amount*merchantTaxRate(amount)),net=amount-tax;
    state.money+=net;m.paidProfitTax+=tax;state.economy.paidTaxes+=tax;
    if(trade){
      m.trips++;
      if(pct>=5&&capital>=100){m.successfulTrips++;m.trust=merchantClamp(m.trust+.5);}
      m.tradingProfit+=net;
    }else if(source)m.contractProfit+=net;
    if(tax>0&&source&&m.trips%4===0)
      merchantLedger(source+': thuế lợi nhuận '+formatMoney(tax)+'.');
    return net;
  }
  function merchantSettleMarket(delta,pct,capital){
    if(!merchantActive())return {net:delta,tax:0};
    const m=state.merchant,oldTax=m.paidProfitTax;
    // Phiên lỗ vẫn được ghi nhận, nhưng không tính vào thành tích lãi.
    if(delta<=0){
      m.trips++;m.tradingProfit+=delta;m.trust=merchantClamp(m.trust-.2);
      state.money=Math.max(0,state.money+delta);
      return {net:delta,tax:0};
    }
    const net=merchantSettleProfit(delta,'Phiên Chợ Ba Miền',true,capital,pct);
    return {net,tax:m.paidProfitTax-oldTax};
  }
  function merchantStockSpace(){
    const m=state.merchant;
    return 40+m.businesses.length*60-
      MERCHANT_GOODS.reduce((sum,g)=>sum+m.stock[g.id],0);
  }
  const merchantStockAction=function(kind,id){
    if(!merchantActive()||state.ap<1)return;
    const g=MERCHANT_GOODS.find(x=>x.id===id),m=state.merchant;
    if(!g)return;
    const price=m.quotes[id]||g.buy;
    if(kind==='buy'){
      const n=g.unit,cost=n*price;
      if(state.money<cost||merchantStockSpace()<n)return;
      state.ap--;state.money-=cost;m.stock[id]+=n;m.stockCost[id]+=cost;
      m.stockBought[id]=state.lifetimeTurns;m.stockAges[id]=0;
      merchantLedger('Nhập kho '+n+' '+g.name+' với giá '+formatMoney(cost)+'.');
    }else if(kind==='sell'){
      const n=m.stock[id];if(n<1||m.stockBought[id]>=state.lifetimeTurns)return;
      state.ap--;const cost=m.stockCost[id];
      const revenue=Math.round(n*price*(.92+Math.random()*.16)),gain=revenue-cost;
      m.stock[id]=0;m.stockCost[id]=0;m.stockAges[id]=0;
      // Thu toàn bộ doanh số về quỹ; không thể né lỗ khi trước đó đã hết tiền mặt.
      const tax=gain>0?Math.round(gain*merchantTaxRate(gain)):0;
      state.money+=Math.max(0,revenue-tax);
      m.paidProfitTax+=tax;state.economy.paidTaxes+=tax;
      const net=gain-tax;m.tradingProfit+=net;
      merchantLedger('Xuất kho '+n+' '+g.name+': thu '+formatMoney(revenue)+
        ', '+(gain>=0?'lãi ':'lỗ ')+formatMoney(Math.abs(net))+
        (gain>0?' sau thuế':'')+'.',gain>=0?'lucky':'risk');
    }else return;
    renderUI();
  };
  function merchantQuarter(){
    if(!merchantActive())return;
    const m=state.merchant,phase=merchantWorldFactor();
    for(const g of MERCHANT_GOODS){
      const drift=.91+Math.random()*.18;
      m.quotes[g.id]=Math.max(1,Math.round(g.buy*merchantGoodsFactor(g.id)*drift));
      if(!m.stock[g.id])continue;
      m.stockAges[g.id]++;
      if(g.id==='gao'&&m.stockAges[g.id]>=4){
        const spoiled=Math.max(1,Math.floor(m.stock[g.id]*.06));
        const old=m.stock[g.id];m.stock[g.id]=Math.max(0,old-spoiled);
        m.stockCost[g.id]=Math.round(m.stockCost[g.id]*(m.stock[g.id]/old));
        if(spoiled)merchantLedger('Kho gạo ẩm hỏng '+spoiled+' phần vì để lâu.','risk');
      }
    }
    const routeBonus=m.routes.reduce((sum,id)=>sum+
      (MERCHANT_ROUTES.find(r=>r.id===id)?.bonus||0),0);
    const gross=m.businesses.reduce((sum,id)=>{
      const b=MERCHANT_BUSINESSES.find(x=>x.id===id);
      return sum+(b?Math.round(b.income*phase*(.87+Math.random()*.26)*
        (1+routeBonus)*(m.trust<30?.75:1)):0);
    },0);
    const expense=m.businesses.reduce((sum,id)=>sum+
      (MERCHANT_BUSINESSES.find(x=>x.id===id)?.upkeep||0),0);
    const earned=Math.max(0,gross-expense);
    if(gross>=expense){
      merchantSettleProfit(earned,null);
      m.badQuarters=Math.max(0,m.badQuarters-1);
    }else{
      const deficit=expense-gross,paid=Math.min(state.money,deficit);
      state.money-=paid;
      if(deficit>paid)m.debt+=deficit-paid;
      m.badQuarters++;
      m.trust=merchantClamp(m.trust-2);
    }
    m.lastQuarterGross=gross;m.lastQuarterExpense=expense;
    m.lastQuarterNet=gross-expense;
    if(m.debt>0)m.debt+=Math.ceil(m.debt*.025);
    if(m.businesses.length&&m.badQuarters>=4&&state.lifetimeTurns-m.lastCrisis>=8)
      m.crisis=true;
    if(state.lifetimeTurns%4===0&&m.businesses.length)
      merchantLedger('Cơ sở kỳ này: thu '+formatMoney(gross)+
        ', vận hành '+formatMoney(expense)+
        ', thuế môn bài hạch toán tại Gia Sản.');
  }
return {merchantQuarter,merchantStockAction,merchantSettleMarket,merchantTaxRate};
}
const seed=()=>({age:20,lifetimeTurns:80,ap:2,money:10000,hp:70,int:50,fam:20,hap:60,career:'merchant',world:{phase:'thái bình'},economy:{paidTaxes:0,taxDebt:0},merchant:{stock:{gao:0,tra:0,lua:0},cost:{gao:0,tra:0,lua:0},bought:{gao:-1,tra:-1,lua:-1},held:{gao:0,tra:0,lua:0},profit:0,tax:0,trips:0,routes:[],plan:null}});
function runMerchantQuarterTests(){let tested=0,failures=[];const eq=(a,b,label)=>{tested++;if(JSON.stringify(a)!==JSON.stringify(b)&&failures.length<20)failures.push({label,a,b});};const snap=s=>({money:s.money,ap:s.ap,stock:s.merchant.stock,cost:s.merchant.stockCost,ages:s.merchant.stockAges,bought:s.merchant.stockBought,quotes:s.merchant.quotes,profit:s.merchant.tradingProfit,tax:s.merchant.paidProfitTax,trips:s.merchant.trips,trust:s.merchant.trust,taxes:s.economy.paidTaxes});
 for(const phase of ['thái bình','hưng thịnh','mất mùa','dịch bệnh','biên chiến','tăng thuế','lũ lụt'])for(const rng of [0,.249,.5,.999])for(const age of [0,3,4,9])for(const n of [0,1,10,40]){
 let a=seed();ensureMerchant(a);a.world.phase=phase;a.merchant.stock.gao=n;a.merchant.stockCost.gao=n*23;a.merchant.stockAges.gao=age;let b=structuredClone(a);b.career='thuong';merchantQuarter(a,()=>{},()=>rng);frozen(b,()=>rng).merchantQuarter();eq(snap(a),snap(b),'quarter '+phase+'/'+rng+'/'+age+'/'+n);let old=snap(a);merchantQuarter(a,()=>{},()=>rng);eq(snap(a),old,'quarter idempotent');
 }
 for(const id of ['gao','tra','lua'])for(const r of [0,.5,.999])for(const price of [10,20,60,120,10000])for(const cost of [0,100,1000,50000,100000]){
 let a=seed();ensureMerchant(a);a.merchant.quotes[id]=price;a.merchant.stock[id]=10;a.merchant.stockCost[id]=cost;a.merchant.stockBought[id]=79;let b=structuredClone(a);b.career='thuong';stockTrade(a,id,'sell',()=>{},()=>r);frozen(b,()=>r).merchantStockAction('sell',id);eq(snap(a),snap(b),'stock sell');
 }
 for(const id of ['gao','tra','lua']){let a=seed();ensureMerchant(a);let b=structuredClone(a);b.career='thuong';stockTrade(a,id,'buy',()=>{});frozen(b,()=>.5).merchantStockAction('buy',id);eq(snap(a),snap(b),'buy');eq(stockTrade(a,id,'sell',()=>{}),false,'samequarter sell denied');a.lifetimeTurns++;eq(stockTrade(a,id,'sell',()=>{},()=>.5),true,'nextquarter sell allowed');}
 for(const delta of [-10000,-1,0,1,4999,5000,49999,50000,100000])for(const pct of [-10,0,4,5,40])for(const capital of [99,100,263]){let a=seed();ensureMerchant(a);let b=structuredClone(a);b.career='thuong';let x=merchantRuntime(a,()=>{}).merchantSettleMarket(delta,pct,capital),y=frozen(b,()=>.5).merchantSettleMarket(delta,pct,capital);eq(x,y,'settle return');eq(snap(a),snap(b),'settle state');eq(a.merchant.successfulTrips,b.merchant.successfulTrips,'success threshold');}
 let a=seed();startMarket(a,()=>{},()=>.5);eq(a.ap,1,'one AP per session');eq(a.merchant.market.cap,15,'capacity');eq(a.merchant.market.capital,263,'capital');eq(startMarket(a,()=>{}),false,'no double start');let first=structuredClone(a);eq(marketAction(a,'buy',0,()=>{}),true,'buy rice index0');eq(a.merchant.market.inv[0],1,'held rice');let reload=JSON.parse(JSON.stringify(a));eq(reload.merchant.market,a.merchant.market,'saved market');marketAction(a,'go',2,()=>{});eq(a.merchant.market.day,1,'travel day');marketAction(a,'sellall',0,()=>{});marketAction(a,'go',2,()=>{});marketAction(a,'end',0,()=>{});eq(a.merchant.market,null,'finished');eq(a.ap,1,'subactions no extra AP');eq(a.merchant.trips,1,'one trip');eq(marketAction(a,'end',0,()=>{}),false,'no double settlement');
 a=seed();a.merchant.plan={capital:500};let before=a.money;ensureMerchant(a);ensureMerchant(a);eq(a.money,before+500,'legacy refund once');

 for(const capital of [0,1,99,100,263])for(const intel of [0,39,40,69,70,100])for(const r of [0,.5,.999])for(const genius of [false,true]){let a=seed();a.money=capital;a.int=intel;if(genius)a.talent={name:'Thiên Tài Kinh Doanh'};let before=a.money,pct=Math.round(-14+r*30+intel*.32),delta=Math.round(Math.min(capital,263)*pct/100);if(delta>0&&genius)delta=Math.round(delta*1.3);let tax=delta>0?Math.round(delta*(delta>=50000?.05:delta>=5000?.03:.02)):0;let ok=autoMarket(a,()=>{},()=>r);eq(ok,capital>0,'auto availability');eq(a.money,capital>0?Math.max(0,before+delta-tax):before,'auto original formula');eq(a.ap,capital>0?1:2,'auto AP');}
 return {tested,failed:failures.length,failures};}

return {runMerchantQuarterTests};})();results.push({suite:"merchant-quarter",result:await suite.runMerchantQuarterTests()});}
{const suite=(()=>{const merchantState=X5.merchantState;
const merchantQuarter=X5.merchantQuarter;
const merchantAction=X5.merchantAction;
const merchantLicense=X5.merchantLicense;
const merchantRuntime=X5.merchantRuntime;
const estimateQuarter=X13.estimateQuarter;
const careerIncomeQuarter=X13.careerIncomeQuarter;
// Synthetic regression only; no game/localStorage/cloud writes.
// Frozen original inline-8 L2085-2126 and L6256-6568, read 2026-12-03.
function oracle(state,rng){const actions={},renderUI=()=>{},showModal=()=>{},addLog=text=>state.log.unshift({age:state.age,text});
function formatMoney(van){
 van=Math.floor(van);
 if(van>=1000000)return (van/1000000).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng';
 if(van>=1000)return (van/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc';
 return van.toLocaleString('vi-VN')+' Văn';
}


  const MERCHANT_BUSINESSES = [
    {id:'stall',name:'Sạp Chợ',icon:'🧺',cost:2000,income:230,upkeep:90,license:30,rank:0},
    {id:'shop',name:'Cửa Hiệu Phố Huyện',icon:'🏮',cost:12000,income:900,upkeep:250,license:100,rank:1},
    {id:'inn',name:'Thương Quán',icon:'🏘️',cost:60000,income:3000,upkeep:700,license:350,rank:2},
    {id:'caravan',name:'Thương Đoàn Liên Châu',icon:'🐎',cost:150000,income:7000,upkeep:1500,license:800,rank:3},
    {id:'bank',name:'Tiền Trang Đế Đô',icon:'🏦',cost:500000,income:18000,upkeep:4200,license:1800,rank:4},
    {id:'guild',name:'Tổng Thương Hội',icon:'🏯',cost:2000000,income:45000,upkeep:10000,license:4000,rank:5}
  ];
  const MERCHANT_ROUTES = [
    {id:'river',name:'Thủy Lộ Thương Cảng',cost:1800,rank:1,bonus:0.05},
    {id:'capital',name:'Quan Đạo Kinh Thành',cost:6000,rank:2,bonus:0.07},
    {id:'frontier',name:'Biên Trấn Trà Mã',cost:16000,rank:3,bonus:0.10}
  ];
  // Chỉ tăng tiền khai trương/khai tuyến; không thay đổi giá trị thanh lý,
  // doanh thu, tiền bảo trì, thuế và giá trị tài sản của cơ sở đã sở hữu.
  const merchantBusinessOpeningCost=b=>b.cost*10;
  const merchantRouteOpeningCost=r=>r.cost*15;
  // Các chỉ tiêu cộng dồn; không yêu cầu làm lại số chuyến khi lên bậc.
  const MERCHANT_PROMOTION = [
    null,
    {wealth:3000,trips:2,businesses:0,routes:0},
    {wealth:20000,trips:5,businesses:1,routes:0},
    {wealth:80000,trips:8,businesses:1,routes:2},
    {wealth:300000,trips:12,businesses:2,routes:2},
    {wealth:1000000,trips:16,businesses:3,routes:2,caravan:true,clearTaxes:true}
  ];
  const MERCHANT_GOODS = [
    {id:'gao',name:'Gạo',buy:20,unit:10},
    {id:'tra',name:'Trà',buy:60,unit:10},
    {id:'lua',name:'Lụa',buy:120,unit:10}
  ];
  function createMerchant() {
    return {businesses:[],routes:[],stock:{gao:0,tra:0,lua:0},
      stockBought:{gao:-999,tra:-999,lua:-999},stockAges:{gao:0,tra:0,lua:0},
      stockCost:{gao:0,tra:0,lua:0},
      quotes:{gao:20,tra:60,lua:120},trips:0,successfulTrips:0,
      tradingProfit:0,contracts:0,contractProfit:0,trust:60,debt:0,
      badQuarters:0,bankruptcies:0,lastCrisis:-100,crisis:false,
      unpaidProfitTax:0,paidProfitTax:0,paidLicenseTax:0,
      lastQuarterGross:0,lastQuarterNet:0,lastQuarterExpense:0,
      history:[]};
  }
  const merchantActive=()=>!!(state&&state.career==='thuong'&&state.merchant);
  const merchantClamp=(v)=>Math.max(0,Math.min(100,v));
  function merchantLedger(message,type='normal'){
    if(!merchantActive())return;
    state.merchant.history.unshift(state.age+' tuổi · '+message);
    state.merchant.history=state.merchant.history.slice(0,35);
    addLog('💰 '+message,type);
  }
  function merchantBusinessWorth(){
    return merchantActive()?state.merchant.businesses.reduce((sum,id)=>
      sum+(MERCHANT_BUSINESSES.find(b=>b.id===id)?.cost||0),0):0;
  }
  function merchantTradeWorth(){
    if(!merchantActive())return 0;
    const m=state.merchant,stocks=MERCHANT_GOODS.reduce((sum,g)=>
      sum+m.stock[g.id]*(m.quotes[g.id]||g.buy),0);
    return Math.max(0,Math.floor(state.money+merchantBusinessWorth()+stocks-
      m.debt-(state.economy?.taxDebt||0)-(state.estate?.debt||0)));
  }
  function merchantGate(index){
    const r=MERCHANT_PROMOTION[index],m=state?.merchant;
    if(!merchantActive()||!r)return null;
    return {worth:merchantTradeWorth(),trips:m.successfulTrips,
      businesses:m.businesses.length,routes:m.routes.length,
      caravan:m.businesses.includes('caravan'),
      taxDebt:state.economy?.taxDebt||0,required:r};
  }
  function merchantMeetsGate(index){
    const g=merchantGate(index);
    return !!g&&g.worth>=g.required.wealth&&g.trips>=g.required.trips&&
      g.businesses>=g.required.businesses&&g.routes>=g.required.routes&&
      (!g.required.caravan||g.caravan)&&(!g.required.clearTaxes||g.taxDebt===0)&&
      state.merchant.debt===0;
  }
  function merchantGateText(index){
    const g=merchantGate(index);if(!g)return '';
    const r=g.required;
    return 'Tài sản ròng '+formatMoney(g.worth)+' / '+formatMoney(r.wealth)+
      ' · Phiên lãi ≥5% '+g.trips+'/'+r.trips+
      ' · Cơ sở '+g.businesses+'/'+r.businesses+
      ' · Tuyến buôn '+g.routes+'/'+r.routes+
      (r.caravan?' · Phải có Thương Đoàn Liên Châu':'')+
      (r.clearTaxes?' · Không có nợ thuế':'')+
      ' · Nợ kinh doanh phải được tất toán';
  }
  function merchantWorldFactor(){
    return ({'hưng thịnh':1.12,'mất mùa':.75,'dịch bệnh':.82,
      'biên chiến':.78,'tăng thuế':.9,'lũ lụt':.8})[state.world?.phase]||1;
  }
  function merchantGoodsFactor(id){
    const phase=state.world?.phase;
    if(phase==='mất mùa')return ['gao','ngo','khoai'].includes(id)?1.38:1.05;
    if(phase==='dịch bệnh')return id==='tra'?1.22:1.06;
    if(phase==='biên chiến')return id==='lua'?.83:1.25;
    if(phase==='lũ lụt')return ['gao','ngo','khoai'].includes(id)?1.20:1.12;
    if(phase==='hưng thịnh')return id==='lua'?1.18:1.04;
    if(phase==='tăng thuế')return 1.08;
    return 1;
  }
  function merchantLicenseTax(){
    return merchantActive()?state.merchant.businesses.reduce((sum,id)=>
      sum+(MERCHANT_BUSINESSES.find(b=>b.id===id)?.license||0),0):0;
  }
  function merchantTaxRate(profit){
    return profit>=50000?.05:profit>=5000?.03:.02;
  }
  // Thuế đánh trên LÃI thực nhận, không đánh hai lần trên doanh thu.
  function merchantSettleProfit(profit,source,trade=false,capital=0,pct=0){
    if(!merchantActive())return 0;
    const m=state.merchant,amount=Math.round(profit);
    if(amount<=0){
      state.money=Math.max(0,state.money+amount);
      if(source?.startsWith('Bán kho'))
        m.tradingProfit=Math.max(-1e10,m.tradingProfit+amount);
      return amount;
    }
    const tax=Math.round(amount*merchantTaxRate(amount)),net=amount-tax;
    state.money+=net;m.paidProfitTax+=tax;state.economy.paidTaxes+=tax;
    if(trade){
      m.trips++;
      if(pct>=5&&capital>=100){m.successfulTrips++;m.trust=merchantClamp(m.trust+.5);}
      m.tradingProfit+=net;
    }else if(source)m.contractProfit+=net;
    if(tax>0&&source&&m.trips%4===0)
      merchantLedger(source+': thuế lợi nhuận '+formatMoney(tax)+'.');
    return net;
  }
  function merchantSettleMarket(delta,pct,capital){
    if(!merchantActive())return {net:delta,tax:0};
    const m=state.merchant,oldTax=m.paidProfitTax;
    // Phiên lỗ vẫn được ghi nhận, nhưng không tính vào thành tích lãi.
    if(delta<=0){
      m.trips++;m.tradingProfit+=delta;m.trust=merchantClamp(m.trust-.2);
      state.money=Math.max(0,state.money+delta);
      return {net:delta,tax:0};
    }
    const net=merchantSettleProfit(delta,'Phiên Chợ Ba Miền',true,capital,pct);
    return {net,tax:m.paidProfitTax-oldTax};
  }
  function merchantStockSpace(){
    const m=state.merchant;
    return 40+m.businesses.length*60-
      MERCHANT_GOODS.reduce((sum,g)=>sum+m.stock[g.id],0);
  }
  actions.merchantBuyBusiness=function(id){
    if(!merchantActive()||state.ap<1||state.merchant.crisis)return;
    const b=MERCHANT_BUSINESSES.find(x=>x.id===id);
    if(!b||state.rankIdx<b.rank||state.merchant.businesses.includes(id)||state.money<merchantBusinessOpeningCost(b))return;
    const openingCost=merchantBusinessOpeningCost(b);
    state.ap--;state.money-=openingCost;state.merchant.businesses.push(id);
    state.merchant.trust=merchantClamp(state.merchant.trust+2);
    merchantLedger('Mở '+b.name+' với vốn '+formatMoney(openingCost)+
      '; từ quý sau tính thu, chi và thuế riêng.','promo');
    renderUI();
  };
  actions.merchantSellBusiness=function(id){
    if(!merchantActive()||state.ap<1)return;
    const b=MERCHANT_BUSINESSES.find(x=>x.id===id),m=state.merchant;
    if(!b||!m.businesses.includes(id))return;
    state.ap--;m.businesses=m.businesses.filter(x=>x!==id);
    const recovered=Math.floor(b.cost*.65);
    state.money+=recovered;m.trust=merchantClamp(m.trust-2);
    merchantLedger('Nhượng '+b.name+', thu hồi '+formatMoney(recovered)+'.','normal');
    renderUI();
  };
  actions.merchantOpenRoute=function(id){
    if(!merchantActive()||state.ap<1)return;
    const r=MERCHANT_ROUTES.find(x=>x.id===id),m=state.merchant;
    if(!r||state.rankIdx<r.rank||m.routes.includes(id)||state.money<merchantRouteOpeningCost(r))return;
    const openingCost=merchantRouteOpeningCost(r);
    state.ap--;state.money-=openingCost;m.routes.push(id);
    merchantLedger('Mở tuyến '+r.name+', phí lập khế '+formatMoney(openingCost)+
      '. Thương đoàn được thêm nguồn hàng và khách mới.','promo');
    renderUI();
  };
  actions.merchantStockAction=function(kind,id){
    if(!merchantActive()||state.ap<1)return;
    const g=MERCHANT_GOODS.find(x=>x.id===id),m=state.merchant;
    if(!g)return;
    const price=m.quotes[id]||g.buy;
    if(kind==='buy'){
      const n=g.unit,cost=n*price;
      if(state.money<cost||merchantStockSpace()<n)return;
      state.ap--;state.money-=cost;m.stock[id]+=n;m.stockCost[id]+=cost;
      m.stockBought[id]=state.lifetimeTurns;m.stockAges[id]=0;
      merchantLedger('Nhập kho '+n+' '+g.name+' với giá '+formatMoney(cost)+'.');
    }else if(kind==='sell'){
      const n=m.stock[id];if(n<1||m.stockBought[id]>=state.lifetimeTurns)return;
      state.ap--;const cost=m.stockCost[id];
      const revenue=Math.round(n*price*(.92+rng()*.16)),gain=revenue-cost;
      m.stock[id]=0;m.stockCost[id]=0;m.stockAges[id]=0;
      // Thu toàn bộ doanh số về quỹ; không thể né lỗ khi trước đó đã hết tiền mặt.
      const tax=gain>0?Math.round(gain*merchantTaxRate(gain)):0;
      state.money+=Math.max(0,revenue-tax);
      m.paidProfitTax+=tax;state.economy.paidTaxes+=tax;
      const net=gain-tax;m.tradingProfit+=net;
      merchantLedger('Xuất kho '+n+' '+g.name+': thu '+formatMoney(revenue)+
        ', '+(gain>=0?'lãi ':'lỗ ')+formatMoney(Math.abs(net))+
        (gain>0?' sau thuế':'')+'.',gain>=0?'lucky':'risk');
    }else return;
    renderUI();
  };
  actions.merchantOddJob=function(kind){
    if(!merchantActive()||state.ap<1)return;
    const jobs={carry:{pay:160,label:'Khuân hàng thuê'},
      books:{pay:190,label:'Chép sổ cửa hiệu'},
      consign:{pay:130,label:'Nhận hàng ký gửi'}};
    const job=jobs[kind];if(!job)return;
    state.ap--;
    const gain=job.pay+(kind==='consign'?Math.floor(state.int*.8):0);
    state.money+=gain;state.int=Math.min(100,state.int+(kind==='books'?.4:.1));
    if(kind==='consign')state.fam=Math.min(100,state.fam+.3);
    merchantLedger(job.label+', nhận công '+formatMoney(gain)+'.','lucky');
    renderUI();
  };
  actions.merchantBorrow=function(){
    if(!merchantActive()||state.ap<1||state.merchant.debt>=200000)return;
    state.ap--;state.money+=5000;state.merchant.debt+=5000;
    merchantLedger('Vay 5.000 Văn từ thương hội; tính lãi 2,5% mỗi quý.','risk');renderUI();
  };
  actions.merchantRepay=function(){
    if(!merchantActive()||state.ap<1||state.merchant.debt<=0||state.money<=0)return;
    const paid=Math.min(5000,state.money,state.merchant.debt);
    state.ap--;state.money-=paid;state.merchant.debt-=paid;
    merchantLedger('Trả nợ thương hội '+formatMoney(paid)+'.','promo');renderUI();
  };
  function merchantQuarter(){
    if(!merchantActive())return;
    const m=state.merchant,phase=merchantWorldFactor();
    for(const g of MERCHANT_GOODS){
      const drift=.91+rng()*.18;
      m.quotes[g.id]=Math.max(1,Math.round(g.buy*merchantGoodsFactor(g.id)*drift));
      if(!m.stock[g.id])continue;
      m.stockAges[g.id]++;
      if(g.id==='gao'&&m.stockAges[g.id]>=4){
        const spoiled=Math.max(1,Math.floor(m.stock[g.id]*.06));
        const old=m.stock[g.id];m.stock[g.id]=Math.max(0,old-spoiled);
        m.stockCost[g.id]=Math.round(m.stockCost[g.id]*(m.stock[g.id]/old));
        if(spoiled)merchantLedger('Kho gạo ẩm hỏng '+spoiled+' phần vì để lâu.','risk');
      }
    }
    const routeBonus=m.routes.reduce((sum,id)=>sum+
      (MERCHANT_ROUTES.find(r=>r.id===id)?.bonus||0),0);
    const gross=m.businesses.reduce((sum,id)=>{
      const b=MERCHANT_BUSINESSES.find(x=>x.id===id);
      return sum+(b?Math.round(b.income*phase*(.87+rng()*.26)*
        (1+routeBonus)*(m.trust<30?.75:1)):0);
    },0);
    const expense=m.businesses.reduce((sum,id)=>sum+
      (MERCHANT_BUSINESSES.find(x=>x.id===id)?.upkeep||0),0);
    const earned=Math.max(0,gross-expense);
    if(gross>=expense){
      merchantSettleProfit(earned,null);
      m.badQuarters=Math.max(0,m.badQuarters-1);
    }else{
      const deficit=expense-gross,paid=Math.min(state.money,deficit);
      state.money-=paid;
      if(deficit>paid)m.debt+=deficit-paid;
      m.badQuarters++;
      m.trust=merchantClamp(m.trust-2);
    }
    m.lastQuarterGross=gross;m.lastQuarterExpense=expense;
    m.lastQuarterNet=gross-expense;
    if(m.debt>0)m.debt+=Math.ceil(m.debt*.025);
    if(m.businesses.length&&m.badQuarters>=4&&state.lifetimeTurns-m.lastCrisis>=8)
      m.crisis=true;
    if(state.lifetimeTurns%4===0&&m.businesses.length)
      merchantLedger('Cơ sở kỳ này: thu '+formatMoney(gross)+
        ', vận hành '+formatMoney(expense)+
        ', thuế môn bài hạch toán tại Gia Sản.');
  }
  const MERCHANT_CONTRACTS=[
    {id:'guild',name:'Đơn Hàng Thương Hội',cost:900,reward:2400,rank:1,
      desc:'Thương hội cần một lô trà, lụa giao đúng hẹn. Nhận hợp đồng phải ứng vốn thật.'},
    {id:'province',name:'Khế Ước Liên Châu',cost:4000,reward:11000,rank:2,
      desc:'Các cửa hiệu liên châu cần thương nhân đứng ra thu mua và điều phối hàng hóa.'},
    {id:'court',name:'Quân Lương Triều Đình',cost:12000,reward:35000,rank:3,
      desc:'Triều đình tuyển thương gia cung ứng quân lương; thiếu hàng có thể mất tín nhiệm.'}
  ];
  actions.merchantContract=function(id){
    if(!merchantActive()||state.ap<1)return;
    const c=MERCHANT_CONTRACTS.find(x=>x.id===id),m=state.merchant;
    if(!c||state.rankIdx<c.rank||state.money<c.cost||m.crisis)return;
    state.ap--;
    const options=[
      {text:'Thận trọng kiểm kê, nhận lợi ít nhưng chắc',mult:.65,rate:.83},
      {text:'Huy động hàng đủ khế ước, theo kế hoạch',mult:1,rate:.68},
      {text:'Đầu tư vận tải nhanh để thu lợi lớn',mult:1.4,rate:.48}
    ].map((o,i)=>({
      text:o.text+' · ứng '+formatMoney(Math.round(c.cost*o.mult)),
      disabled:state.money<Math.round(c.cost*o.mult),
      fn:()=>{
        const stake=Math.round(c.cost*o.mult);
        state.money-=stake;
        const good=rng()<Math.min(.95,o.rate+m.trust/1000+state.int/800+
          m.routes.length*.025);
        let outcome;
        if(good){
          const profit=Math.round((c.reward-c.cost)*o.mult);
          state.money+=stake;
          const net=merchantSettleProfit(profit,null);
          m.contracts++;m.trust=merchantClamp(m.trust+3);
          state.fam=Math.min(100,state.fam+1);
          outcome='Giao hàng đủ số, được thanh toán. Lãi ròng sau thuế '+
            formatMoney(net)+', Tín Nhiệm +3.';
          merchantLedger(c.name+' hoàn thành: '+outcome,'promo');
        }else{
          m.trust=merchantClamp(m.trust-5);
          outcome='Khế ước thất bại, mất vốn ứng '+formatMoney(stake)+
            ', Tín Nhiệm −5. Không phát sinh hệ quả đợi nhiều năm.';
          merchantLedger(c.name+' thất bại: '+outcome,'risk');
        }
        renderUI();
        showModal('Kết quả · '+c.name,outcome,[{text:'Đã rõ',fn:()=>renderUI()}],
          null);
      }
    }));
    showModal('Khế ước · '+c.name,c.desc,options,'job-thuong-doan');
    renderUI();
  };
  function merchantCrisis(){
    if(!merchantActive()||!state.merchant.crisis)return false;
    const m=state.merchant;
    m.crisis=false;m.lastCrisis=state.lifetimeTurns;
    const oldest=m.businesses[0],business=MERCHANT_BUSINESSES.find(b=>b.id===oldest);
    showModal('Khủng Hoảng Thương Nghiệp',
      'Bốn quý kinh doanh thiếu hụt. Nợ hiện có '+formatMoney(m.debt)+
      ', Tín Nhiệm '+Math.round(m.trust)+'/100. Phải quyết định ngay, không chuyển thời gian.',[
      {text:'Bán một cơ sở, trả nợ bằng tài sản',
        disabled:!business,fn:()=>{
          m.businesses.shift();const recovered=Math.round(business.cost*.55);
          const paid=Math.min(m.debt,recovered);m.debt-=paid;state.money+=recovered-paid;
          m.badQuarters=0;m.trust=merchantClamp(m.trust-3);
          merchantLedger('Bán '+business.name+' cứu cơ nghiệp, trả '+formatMoney(paid)+'.','risk');
          renderUI();
        }},
      {text:'Thương lượng khoanh nợ, giãn kỳ trả',
        fn:()=>{m.debt=Math.ceil(m.debt*1.08);m.badQuarters=0;
          m.trust=merchantClamp(m.trust-8);
          merchantLedger('Xin giãn nợ, tổng nợ tăng 8%, Tín Nhiệm giảm.','risk');renderUI();}},
      {text:'Đóng các cơ sở thua lỗ, quay về buôn bán nhỏ',
        fn:()=>{
          const recovered=Math.round(merchantBusinessWorth()*.5);
          const paid=Math.min(m.debt,recovered);
          m.businesses=[];state.money+=recovered-paid;m.debt-=paid;
          m.badQuarters=0;m.bankruptcies++;m.trust=merchantClamp(m.trust-15);
          merchantLedger('Tạm đóng thương nghiệp, bán tài sản trả '+formatMoney(paid)+
            '. Có thể tiếp tục làm thuê, gây dựng lại mà không mất bậc nghề.','risk');
          renderUI();
        }}
    ],'job-thuong-doan');
    return true;
  }
return {quarter:merchantQuarter,actions};}
function runMerchantQuarterTests(){
 let tested=0;const failures=[],clone=x=>JSON.parse(JSON.stringify(x));
 const take=s=>JSON.stringify({money:s.money,taxes:s.economy.paidTaxes,log:s.log,merchant:Object.fromEntries(['stock','stockBought','stockAges','stockCost','quotes','trips','successfulTrips','tradingProfit','contractProfit','trust','debt','badQuarters','crisis','lastCrisis','paidProfitTax','lastQuarterGross','lastQuarterNet','lastQuarterExpense'].map(k=>[k,s.merchant[k]]))});
 const eq=(a,b,label)=>{tested++;if(a!==b&&failures.length<20)failures.push({label,a,b});};
 const fixture=()=>{const s={age:20,lifetimeTurns:80,career:'merchant',ap:2,money:100000,int:80,fam:90,hap:70,log:[],world:{phase:'thái bình'}};merchantState(s);return s;};
 for(const phase of ['thái bình','hưng thịnh','mất mùa','dịch bệnh','biên chiến','tăng thuế','lũ lụt'])for(const r of [0,.249,.5,.999])for(const stock of [0,10,100])for(const age of [0,3,4])for(const cash of [0,50,100000])for(const businesses of [[],['stall'],['stall','shop','inn','caravan','bank','guild']])for(const trust of [20,60])for(const debt of [0,5000]){
  const s=fixture();s.money=cash;s.world.phase=phase;Object.assign(s.merchant,{businesses,trust,debt,badQuarters:4,routes:['river','capital'],stock:{gao:stock,tra:stock,lua:stock},stockAges:{gao:age,tra:age,lua:age},stockCost:{gao:stock*20,tra:stock*60,lua:stock*120}});merchantState(s);
  const o=clone(s);o.career='thuong';o.rankIdx=o.merchant.rank;merchantQuarter(s,()=>r);oracle(o,()=>r).quarter();eq(take(s),take(o),'quarter '+[phase,r,stock,age,cash,businesses.length,trust,debt]);
 }
 for(const gain of [0,.249,.5,.999])for(const good of ['gao','tra','lua'])for(const money of [0,100,100000]){
  const s=fixture();s.money=money;const o=clone(s);o.career='thuong';o.rankIdx=0;
  merchantAction(s,'buy',good,null,()=>gain);oracle(o,()=>gain).actions.merchantStockAction('buy',good);eq(take(s),take(o),'buy');
  merchantAction(s,'sell',good,null,()=>gain);oracle(o,()=>gain).actions.merchantStockAction('sell',good);eq(take(s),take(o),'same-quarter sell blocked');
  s.lifetimeTurns++;o.lifetimeTurns++;s.ap=2;o.ap=2;
  merchantAction(s,'sell',good,null,()=>gain);oracle(o,()=>gain).actions.merchantStockAction('sell',good);eq(take(s),take(o),'sell next quarter');
 }
 for(const kind of ['business','sellbusiness','route','borrow','repay'])for(const rank of [0,1,2,3,4,5]){
  const s=fixture();s.merchant.rank=rank;s.merchant.debt=5000;if(kind==='sellbusiness')s.merchant.businesses=['stall'];const o=clone(s);o.career='thuong';o.rankIdx=rank;
  const names={business:'merchantBuyBusiness',sellbusiness:'merchantSellBusiness',route:'merchantOpenRoute',borrow:'merchantBorrow',repay:'merchantRepay'},id=kind==='route'?'river':'stall';merchantAction(s,kind,id,null,()=>.5);oracle(o,()=>.5).actions[names[kind]](id);eq(take(s),take(o),kind+rank);
 }
 for(const rng of [0,.5,.999]){const s=fixture();const before=s.money;merchantAction(s,'auto','',null,()=>rng);const pct=Math.round(-14+rng*30+80*.32),cap=263,delta=Math.round(cap*pct/100),tax=Math.round(Math.max(0,delta)*.02);eq(s.money,before+delta-tax,'auto capital/tax');eq(s.merchant.trips,1,'trip counted');eq(s.merchant.successfulTrips,pct>=5?1:0,'successful trip');}
 {const s=fixture();merchantAction(s,'market','',null,()=>.5);merchantAction(s,'mbuy','0',null,()=>.5);merchantAction(s,'go','1',null,()=>.5);const saved=clone(s);merchantAction(saved,'go','2',null,()=>.5);merchantAction(saved,'end','0',null,()=>.5);eq(saved.merchant.trips,1,'manual market saved/resumed');eq(saved.lifetimeTurns,80,'minigame no life time');eq(saved.merchant.market,null,'market closes');}
 {const s=fixture();s.merchant.businesses=['stall','shop'];eq(merchantLicense(s),130,'business license');}

 for(const phase of ['thái bình','hưng thịnh','mất mùa','dịch bệnh','biên chiến','tăng thuế','lũ lụt'])for(const ids of [[],['stall'],['stall','shop','inn','caravan','bank','guild']]){
  const s=fixture();Object.assign(s,{family:{primary:null,companions:[],children:[],harmony:70},office:{path:null},medical:{rank:0,clinic:0},nghe:{rank:0},farm:{land:0}});s.world.phase=phase;s.merchant.businesses=ids;
  const table={stall:30,shop:100,inn:350,caravan:800,bank:1800,guild:4000};
  eq(estimateQuarter(s).business,Math.round(ids.reduce((n,id)=>n+table[id],0)*(phase==='tăng thuế'?1.3:phase==='mất mùa'?.8:1)),'integrated business license '+phase);
 }
 for(let rank=0;rank<6;rank++){
  const s=fixture();Object.assign(s,{office:{path:null},medical:{rank:0,clinic:0},nghe:{rank:0}});s.merchant.rank=rank;const money=s.money;careerIncomeQuarter(s,()=>{});eq(s.money-money,[175,750,2500,7500,19000,47500][rank],'promoted quarterly pay '+rank);
 }
 const requirements=[null,{wealth:3000,trips:2,businesses:0,routes:0},{wealth:20000,trips:5,businesses:1,routes:0},{wealth:80000,trips:8,businesses:1,routes:2},{wealth:300000,trips:12,businesses:2,routes:2},{wealth:1000000,trips:16,businesses:3,routes:2,caravan:true,clearTaxes:true}];
 for(let rank=1;rank<=5;rank++){
  const s=fixture(),r=requirements[rank],m=s.merchant;Object.assign(m,{rank:rank-1,successfulTrips:r.trips,businesses:rank===5?['stall','shop','caravan']:['stall','shop'].slice(0,r.businesses),routes:['river','capital'].slice(0,r.routes)});const worth=m.businesses.reduce((n,id)=>n+({stall:2000,shop:12000,caravan:150000}[id]),0);s.money=r.wealth-worth+100;s.int=100;s.fam=100;
  eq(merchantRuntime(s).merchantMeetsGate(rank),true,'gate fulfilled '+rank);
  m.successfulTrips--;eq(merchantRuntime(s).merchantMeetsGate(rank),false,'gate trips '+rank);m.successfulTrips++;
  m.debt=1;eq(merchantRuntime(s).merchantMeetsGate(rank),false,'gate debt '+rank);m.debt=0;
  if(r.routes){m.routes.pop();eq(merchantRuntime(s).merchantMeetsGate(rank),false,'gate routes '+rank);m.routes.push('capital');}
  if(r.businesses){const id=m.businesses.pop();eq(merchantRuntime(s).merchantMeetsGate(rank),false,'gate business '+rank);m.businesses.push(id);}
  if(r.clearTaxes){s.economy.taxDebt=1;eq(merchantRuntime(s).merchantMeetsGate(rank),false,'gate tax debt');s.economy.taxDebt=0;}
  const cash=s.money;s.money=r.wealth-worth-1;eq(merchantRuntime(s).merchantMeetsGate(rank),false,'gate wealth boundary '+rank);s.money=cash;
  merchantAction(s,'promote');eq(m.rank,rank,'promotion '+rank);eq(s.ap,1,'promotion AP '+rank);
 }
 {const s=fixture();s.merchant.rank=1;const cash=s.money;merchantAction(s,'contract','guild',null,()=>0);eq(s.ap,1,'contract open AP');const saved=clone(s);merchantAction(saved,'resolve','',0,()=>0);eq(saved.ap,1,'contract resume no second AP');eq(saved.money,cash+955,'contract conservative net');eq(saved.merchant.contracts,1,'contract completed');eq(saved.merchant.dialog,null,'contract clears');eq(merchantAction(saved,'resolve','',0,()=>0),false,'no double contract');}
 for(const choice of [0,1,2]){const s=fixture();Object.assign(s.merchant,{businesses:['stall'],debt:5000,crisis:true,dialog:{kind:'crisis'}});const cash=s.money;merchantAction(s,'resolve','',choice,()=>0);eq(s.merchant.debt,[3900,5400,4000][choice],'crisis debt '+choice);eq(s.money,cash,'crisis cash '+choice);eq(s.lifetimeTurns,80,'crisis no time '+choice);eq(s.merchant.crisis,false,'crisis clears '+choice);}

 return {tested,failed:failures.length,failures};
}

return {runMerchantQuarterTests};})();results.push({suite:"merchant-extended",result:await suite.runMerchantQuarterTests()});}
{const suite=(()=>{const initFamily=X14.initFamily;
const conceive=X14.conceive;
const familyYear=X14.familyYear;
const familyQuarter=X14.familyQuarter;
const mortalityQuarter=X14.mortalityQuarter;
const maternityStatus=X14.maternityStatus;
const maternityQuarter=X14.maternityQuarter;
const resolveFuneral=X14.resolveFuneral;
const validFamily=X14.validFamily;
const careerIncomeQuarter=X15.careerIncomeQuarter;
const funeralCost=X15.funeralCost;
const OFFICE_TRACKS=X0.OFFICE_TRACKS;
const CAREER_TRACKS=X0.CAREER_TRACKS;
// 6B-4 isolated fixtures. No persistence, network writes, or live character mutation.
// Expected thresholds and costs frozen from inline-8 L7399,7517,7562,7593,9506,12570.
function runFamilyQuarterTests(){
 let tested=0,failed=0,failures=[];
 const eq=(a,b,label)=>{tested++;if(JSON.stringify(a)!==JSON.stringify(b)){failed++;if(failures.length<20)failures.push({label,a,b});}};
 const record=(s,text)=>s.log.push(text);
 const seed=(gender='Nữ',career='nong')=>({name:'Trần Fixture',gender,career,age:24,year:21,stepInYear:0,lifetimeTurns:96,money:100000,hp:70,int:60,vir:60,hap:60,fam:40,bg:{tier:'Bình dân'},world:{phase:'thái bình'},family:{primary:{name:'Lê An',age:26,affection:78},companions:[],children:[],harmony:60,trust:60,unpaid:0,generation:1,pregnancy:null},farm:{land:2},medical:{rank:0,clinic:0},nghe:{rank:0,branch:'giangho'},office:{path:null,rank:0,retired:false,suspended:0,tenure:0,scandals:0,trust:50},log:[],ap:2});
 const fresh=(g,c)=>{let s=seed(g,c);initFamily(s,()=>.5);return s;};
 for(const g of ['Nam','Nữ'])for(const age of [17,18,24,25,29,30,34,35,39,40,44,45])for(const hp of [0,35,70,100])for(const kind of ['normal','low','blocked'])for(const roll of [0,.01,.025,.07,.115,.15,.17,.5,.999]){
  const s=fresh(g);s.hp=hp;if(g==='Nữ')s.age=age;else s.family.primary.age=age;s.fertility.kind=kind;s.family.primary.fertility={kind:'normal',attempts:0,failed:0};
  const eligible=age>=18&&age<45;const base=age<25?.17:age<30?.15:age<35?.115:age<40?.07:.025;
  const chance=base*(g==='Nữ'?Math.max(.45,Math.min(1.15,hp/70)):1)*(kind==='normal'?1:kind==='low'?.35:0);
  eq(conceive(s,-1,record,()=>roll),eligible,'AP eligibility');eq(s.ap,eligible?1:2,'AP one');eq(s.family.pregnancies.length,eligible&&roll<chance?1:0,'quarter conception threshold');
 }
 for(const g of ['Nam','Nữ'])for(const career of ['nong','si','y','nghe','merchant',null]){
  const s=fresh(g,career);eq(validFamily(s),true,'fresh valid');conceive(s,-1,record,()=>0);eq(s.family.pregnancies[0].dueTurn,99,'due +3');eq(conceive(s,-1,record,()=>0),false,'already pregnant');
  for(let t=97;t<=103;t++){s.lifetimeTurns=t;familyQuarter(s,record,()=>.5);eq(s.family.children.length,t<99?0:1,'birth timing');eq(!!maternityStatus(s),g==='Nữ'&&!!career&&career!=='merchant'&&t>=98&&t<102,'4quarter leave');let snap=JSON.stringify(s);familyQuarter(s,record,()=>.5);eq(JSON.stringify(s),snap,'settlement once');}
  eq(s.family.children[0].age,0,'age unchanged in quarters');familyYear(s);eq(s.family.children[0].age,1,'child year');eq(s.family.primary.age,27,'partner year');eq(s.kin.parents[0].age,56,'parent year');
  const reload=JSON.parse(JSON.stringify(s));eq(validFamily(reload),true,'JSON roundtrip');let before=JSON.stringify(reload);familyQuarter(reload,record,()=>.5);eq(JSON.stringify(reload),before,'load not resettle');
  s.ap=2;conceive(s,-1,record,()=>0);s.lifetimeTurns=106;familyQuarter(s,record,()=>.5);eq(s.family.children.length,2,'another child');
 }
 for(const tier of ['Mồ côi','Bần hèn','Bình dân','Trung lưu','Thượng lưu','Quý tộc'])for(const money of [0,100,100000])for(const choice of [0,1,2]){
  const s=fresh();s.bg.tier=tier;s.money=money;s.family.children=[{id:'c',name:'Trần Bé',gender:'Nam',age:1,stats:{hp:70,int:20,vir:20,hap:70,fam:10}}];let expected=['father','mother','spouse','child'].reduce((n,r)=>n+funeralCost(s,r),0);s.lifetimeTurns++;
  mortalityQuarter(s,record,()=>0);eq(s.family.primary,null,'spouse removed');eq(s.family.children.length,0,'child removed');eq(s.kin.pending.length,4,'4funerals');eq(s.economy.paidFunerals,Math.min(money,expected),'paid funeral');eq(s.economy.funeralDebt,Math.max(0,expected-money),'funeral debt');
  let snapshot=JSON.stringify(s);mortalityQuarter(s,record,()=>0);eq(JSON.stringify(s),snapshot,'mortality once');s.money=100000;let f=s.kin.pending[0],base=f.base;eq(resolveFuneral(s,f.id,choice,record),true,'ceremony');eq(s.money,100000-(choice===0?0:choice===1?base:base*3),'ceremony cost');eq(resolveFuneral(s,f.id,choice,record),false,'ceremony once');
 }
 for(const career of ['nong','si','y','nghe','merchant'])for(const clinic of [0,1,3]){
  const s=fresh('Nữ',career);s.medical.clinic=clinic;if(career==='si')s.office.path='van';s.lifetimeTurns=98;s.family.pregnancies=[{mother:s.name,father:'Lê An',dueTurn:99}];
  const base=career==='nong'?125:career==='merchant'?175:career==='si'?OFFICE_TRACKS.van.ranks[0].pay:career==='nghe'?50:CAREER_TRACKS[career].ranks[0].pay;
  const pay=career==='merchant'?base:Math.floor(base*({nong:.6,si:.6,y:0,nghe:0}[career]));let before=s.money;careerIncomeQuarter(s,record,()=>.5,maternityStatus(s));eq(s.money-before,pay+(career==='y'?[0,300,1000,2800][clinic]:0),'leave salary '+career);eq(s.office.tenure,0,'no maternity tenure');
 }
 for(const cash of [0,100,1000]){let s=fresh();s.money=cash;s.lifetimeTurns=98;s.family.pregnancies=[{mother:s.name,father:'Lê An',dueTurn:99}];maternityQuarter(s,record);eq(s.money,Math.max(0,cash-156),'delegate wage');eq(s.farm.debt||0,Math.max(0,156-cash),'delegate debt');}
 let s=fresh();s.money=10000;s.lifetimeTurns++;familyQuarter(s,record,()=>.5);eq(s.money,9870,'spouse130 quarterly');s.family.matrilocal=true;s.lifetimeTurns++;familyQuarter(s,record,()=>.5);eq(s.money,9766,'matrilocal80pct');
 s=fresh();s.money=30;s.lifetimeTurns++;familyQuarter(s,record,()=>.5);eq(s.money,0,'shortfall cash');eq(s.family.arrears,100,'shortfall arrears');eq(s.family.unpaidQuarters,1,'shortfall quarter');eq(s.family.harmony,55,'shortfall harmony');
 eq(validFamily({...fresh(),family:{}}),false,'old save rejected');
 return {tested,failed,failures};
}

return {runFamilyQuarterTests};})();results.push({suite:"family-quarter",result:await suite.runFamilyQuarterTests()});}
{const suite=(()=>{const q=X16;
const rollBirthData=M6.rollBirthData;
const careerIncomeQuarter=X17.careerIncomeQuarter;
const OFFICE_TRACKS=X0.OFFICE_TRACKS;
  const OFFICE_GRADE_CONTEXTS = [
    ['thôn huyện hẻo lánh','đồn nhỏ ven đường','huyện lỵ vừa lập','dân làng và quân sĩ địa phương'],
    ['ba huyện giáp ranh','trại binh cửa ải','phủ đường địa phương','hào trưởng và viên lại cấp dưới'],
    ['huyện đông dân','thành huyện ven sông','huyện đường trung tâm','phú hộ và hàng nghìn thường dân'],
    ['châu phủ ven sông','doanh trại vùng sơn cước','nha môn châu','thương đoàn và các quan phụ tá'],
    ['các phủ lân cận','cửa ải trọng yếu','công đường bộ nha','quan lại và thương nhân liên châu'],
    ['đại phủ trấn miền Đông','thành lũy biên viễn','phủ trấn lớn','hàng vạn hộ dân và nhiều quân doanh'],
    ['nhiều châu phủ','mặt trận phương Bắc','triều đình và các phủ','đại thần và tướng lĩnh khắp vùng'],
    ['toàn quốc','đại bản doanh ba quân','lục bộ trong kinh thành','triều thần và các thế gia quyền quý'],
    ['thiên hạ dưới triều đình','biên cương cả nước','điện nghị sự hoàng thành','hoàng đế, bá quan và muôn dân']
  ];

  const OFFICE_TOPICS = {
    van: [
      ['law','Hai bên đưa ra lời khai trái ngược trong vụ tranh đoạt ruộng đất. Một quyết định bất công có thể gây oán hận nhiều năm.'],
      ['law','Một vụ án gây xôn xao, nhân chứng không đồng nhất. Có người muốn bạn xử nhanh để giữ yên địa phương.'],
      ['tax','Sổ thuế và đời sống dân chúng không khớp. Thu đủ cho ngân khố có thể đẩy nhiều hộ vào cảnh thiếu đói.'],
      ['audit','Quan kho báo sổ sách thiếu rõ ràng, một cấp trên muốn khép lại vụ việc trước kỳ kiểm kê.'],
      ['disaster','Mưa lũ phá hủy đường sá và nhà cửa. Phải quyết định dùng công quỹ, huy động dân hay chờ chỉ lệnh.'],
      ['disaster','Hạn hán kéo dài làm người dân di cư, kho lương vẫn có người cố tình giữ giá cao.'],
      ['school','Kinh phí học đường eo hẹp nhưng nhiều trẻ không có nơi học chữ. Việc cấp ngân quỹ bị phản đối.'],
      ['appointment','Một người tài và một người có thân thế cùng tranh vị trí. Bạn được yêu cầu ghi ý kiến bổ nhiệm.'],
      ['policy','Triều đình ban chính sách mới gây tranh cãi. Dân địa phương và quan trên đều chờ bản tấu của bạn.'],
      ['faction','Một viên quan đề nghị hỗ trợ phe mình và hứa giúp bạn thăng phẩm trong kỳ xét công sắp tới.']
    ],
    vo: [
      ['drill','Quân sĩ tập luyện uể oải trong lúc có tin địch động binh. Cách luyện quân quyết định kỷ luật lẫn sĩ khí.'],
      ['discipline','Một binh sĩ phạm quân luật nhưng lập nhiều công trước đó. Các đơn vị chờ bạn định đoạt.'],
      ['supply','Quân lương bị thiếu và thương nhân đòi tăng giá. Binh sĩ cần ăn trước khi nhận mệnh lệnh mới.'],
      ['supply','Vũ khí và áo giáp hư hao, thợ quân khí xin ngân khoản sửa chữa. Có người đề nghị dùng hàng rẻ kém chất lượng.'],
      ['patrol','Đường vận lương có tin cướp bóc, thương dân mong quân đội hộ tống nhưng biên phòng thiếu người.'],
      ['patrol','Một toán cướp đóng trại gần làng. Dân làng sợ giao chiến khiến nhà cửa bị đốt phá.'],
      ['scout','Thám báo gửi hai nguồn tin trái ngược về quân địch. Chọn sai hướng có thể làm tổn thất đội tiên phong.'],
      ['battle','Quân địch xuất hiện trước trận tuyến. Bạn phải chọn đánh nhanh, thủ chắc hay dùng nghi binh.'],
      ['defense','Thành lũy xuống cấp trước mùa mưa. Sửa gấp tốn nhiều quân lương và có thể làm chậm chiến dịch.'],
      ['border','Sứ giả từ bên kia biên giới đề nghị thương lượng. Một số tướng lĩnh cho rằng đó là bẫy.']
    ],
    chung: [
      ['decree','Một chiếu chỉ từ kinh thành đưa ra yêu cầu khó thực hiện. Phương thức tâu đối sẽ ảnh hưởng sự tin cậy của triều đình.'],
      ['faction','Lời gièm pha về bạn xuất hiện trong bản tấu của người khác. Quan lại đồng liêu chờ xem bạn ứng xử.'],
      ['appointment','Một quý nhân muốn tiến cử bạn nhưng đòi hỏi sự ủng hộ trong một việc còn nhiều tranh cãi.'],
      ['decree','Triều đình bàn điều chuyển và xét giáng thưởng quan viên. Hồ sơ cũ của bạn có thể được mở lại.']
    ]
  };

  const OFFICE_ACTIONS = {
    law: ['Điều tra kỹ, xử công minh','Nghiêm trị thật nhanh để răn đe','Nhận quà để xử theo phe có quyền','Mời nhân chứng mới và trì hoãn phán quyết'],
    tax: ['Giảm gánh thuế cho dân nghèo','Thu đủ và giữ sổ sách minh bạch','Thu vượt mức để lấy phần riêng','Đề xuất cải cách cách thu thuế'],
    audit: ['Mở cuộc kiểm toán công khai','Tự bù khoản thiếu trước hạn','Đổ tội cho thuộc hạ để giữ chức','Trình chứng cứ lên cấp trên'],
    disaster: ['Mở kho cứu tế ngay','Kêu gọi phú hộ góp lương','Chờ viện trợ, giữ ngân khố','Che giấu mức thiệt hại để giữ tiếng'],
    school: ['Cấp tiền mở trường','Mời người dân góp sức','Ưu tiên học trò thế gia','Dâng tấu xin học bổng triều đình'],
    appointment: ['Chọn người có thực tài','Giữ nguyên người cũ cho an toàn','Ưu ái người có thế lực','Thử việc công khai trước khi bổ nhiệm'],
    policy: ['Dâng tấu sửa đổi vì dân','Thi hành đúng chiếu chỉ','Lách lệnh để lấy lợi riêng','Đàm phán phương án dung hòa'],
    faction: ['Từ chối, giữ thanh liêm','Giao hảo để tạo thế lực','Ngầm bán tin lấy bạc','Thu thập bằng chứng về phe nhóm'],
    drill: ['Luyện binh nghiêm nhưng có nghỉ','Gia tăng thao luyện khắc nghiệt','Cho binh sĩ nghỉ để lấy lòng','Thi tài võ nghệ, chọn người giỏi'],
    discipline: ['Xét công tội công bằng','Trừng phạt nghiêm khắc trước quân','Bỏ qua vì quan hệ riêng','Điều tra kỹ trước khi định tội'],
    supply: ['Mua đủ lương và trang bị tốt','Tiết kiệm bằng nguồn cung địa phương','Ăn bớt quân nhu để tư lợi','Kiểm tra kho, truy kẻ gian'],
    patrol: ['Hộ tống dân và thương đoàn','Đánh thẳng vào ổ cướp','Giữ quân trong thành tránh tổn thất','Đặt mật thám theo dõi rồi bắt gọn'],
    scout: ['Cho trinh sát kiểm chứng','Tin nguồn tin nhanh nhất','Giấu tin xấu để giữ sĩ khí','Cử thêm đội thăm dò hai hướng'],
    battle: ['Tiến quân chủ động','Cố thủ bảo toàn lực lượng','Lui quân để tránh tổn thất','Dùng nghi binh và thám báo'],
    defense: ['Sửa thành với vật liệu tốt','Huy động quân dân cùng xây','Báo thành đã vững để giữ ngân quỹ','Kiểm tra công sự và ưu tiên chỗ yếu'],
    border: ['Thương lượng giữ hòa khí','Lập phòng tuyến đề phòng bất trắc','Đánh phủ đầu để lập quân công','Cử sứ giả thăm dò điều kiện'],
    decree: ['Thi hành, công khai trách nhiệm','Dâng sớ xin điều chỉnh','Nịnh bợ để lấy lòng cấp trên','Xin hội nghị quan viên đánh giá'],
  };

  const OFFICE_TITLES = {
    "van": [
      [
        "Mảnh ruộng bên bờ tre",
        "Túi bạc mất ở chợ huyện",
        "Sổ thuế bị tẩy xóa",
        "Công quỹ thiếu ba quan",
        "Cầu tre gãy mùa mưa",
        "Giếng làng khô cạn",
        "Lớp học bên đình",
        "Lý trưởng xin người nhà",
        "Lệnh cấm bán muối",
        "Bữa rượu của viên lại"
      ],
      [
        "Ruộng công bị lấn chiếm",
        "Tên trộm ẩn trong đoàn hát",
        "Thuế chợ phiên tăng vọt",
        "Hòm bạc niêm phong vỡ",
        "Đường đá trôi sau mưa",
        "Năm đói ở bốn thôn",
        "Lớp học thiếu thầy",
        "Đề bạt con trưởng làng",
        "Lệnh đóng bến chợ",
        "Món quà dưới đèn lồng"
      ],
      [
        "Bản đồ ruộng đất bị sửa",
        "Án mạng bên bến nước",
        "Thuế muối huyện lỵ",
        "Sổ kho lương giả",
        "Lũ cuốn cầu huyện",
        "Thương lúa cháy đồng",
        "Học đường đổ mái",
        "Lý trưởng bị tố tham",
        "Lệnh thu mua lúa khẩn",
        "Bữa tiệc của cường hào"
      ],
      [
        "Trang điền của hai họ lớn",
        "Kẻ vượt ngục châu thành",
        "Thuế vận tải đường sông",
        "Kho phủ thất thoát bạc",
        "Đê tả ngạn sạt lở",
        "Dân di cư vì hạn",
        "Khoa thi châu thất lạc",
        "Đề cử huyện quan mới",
        "Tranh cãi cấm muối",
        "Phong thư của đồng liêu"
      ],
      [
        "Vụ kiện ruộng ở ba châu",
        "Án oan kinh động phủ",
        "Thuế quan cửa ải",
        "Quỹ công bộ không khớp",
        "Dòng sông đổi dòng",
        "Mười kho lương trống",
        "Bảng thi bị đánh tráo",
        "Viên lại bán chức",
        "Bản tấu cải cách thuế",
        "Lời rủ rê của quan trên"
      ],
      [
        "Đại tranh chấp đất châu phủ",
        "Tử tù kêu oan trước phủ",
        "Thuế lụa toàn phủ",
        "Ngân khoản cứu tế bị rút",
        "Đê lớn vỡ trong đêm",
        "Hạn hán ba huyện",
        "Thí sinh vượt quyền",
        "Danh sách bổ nhiệm bí mật",
        "Cải cách điền tô",
        "Thư mật gửi triều"
      ],
      [
        "Đại án điền trang quan quý",
        "Vụ án làm chấn động kinh kỳ",
        "Thuế đường vận quốc gia",
        "Ngân khố châu phủ thất thoát",
        "Trận lụt sáu châu",
        "Đói kém vùng ven biển",
        "Khoa thi đình có nghi án",
        "Bổ nhiệm tuần phủ mới",
        "Sớ sửa luật điền địa",
        "Phe phái giữa triều"
      ],
      [
        "Án ruộng đất của thế gia",
        "Vụ xử oan hoàng thân",
        "Thuế muối cả nước",
        "Bạc công quỹ mất dấu",
        "Đại công trình trị thủy",
        "Nạn đói phương Bắc",
        "Đổi phép khoa cử",
        "Tranh ghế thượng thư",
        "Đề án biến pháp",
        "Bàn tay của quyền thần"
      ],
      [
        "Đại án hoàng điền",
        "Án phản loạn chấn động triều",
        "Thuế khóa khắp thiên hạ",
        "Ngân khố quốc gia thất thoát",
        "Đại hồng thủy ba miền",
        "Đại hạn ba vùng",
        "Khoa cử trong triều đình",
        "Đề cử tể tướng kế nhiệm",
        "Biến pháp chấn hưng",
        "Tấu chương tố quyền thần"
      ]
    ],
    "vo": [
      [
        "Buổi luyện binh đầu mùa",
        "Binh sĩ bỏ trực đêm",
        "Mười bao gạo thất lạc",
        "Giáo mác gãy trong kho",
        "Con đường buôn ngựa bị cướp",
        "Ổ sơn tặc sau đồi",
        "Dấu chân lạ ngoài trại",
        "Đụng độ ở bìa rừng",
        "Tường gỗ mục đầu đông",
        "Sứ giả qua cổng đồn"
      ],
      [
        "Thao trường mưa bụi",
        "Kẻ phá kỷ luật trại cửa ải",
        "Xe lương chưa tới",
        "Giáp sắt bị rỉ sét",
        "Thương đoàn cần hộ tống",
        "Tụ điểm giặc cỏ",
        "Hai thám mã mất tích",
        "Phục kích bên khe đá",
        "Trạm gác ven núi lở",
        "Lời hẹn đình chiến biên thùy"
      ],
      [
        "Cuộc duyệt binh huyện lỵ",
        "Binh lính đánh nhau trong trại",
        "Lương thảo huyện thiếu hụt",
        "Cung nỏ sai quy cách",
        "Tuần tra đường sông",
        "Sơn tặc chiếm cầu gỗ",
        "Mật báo trống đồng",
        "Đánh đồn hoang trong đêm",
        "Thành huyện cần gia cố",
        "Sứ thần dừng ở cửa thành"
      ],
      [
        "Luyện quân nơi châu phủ",
        "Quân luật sau trận thua",
        "Kho lương châu mất niêm phong",
        "Xưởng chế tạo binh khí gian lận",
        "Đoàn xe triều đình gặp nạn",
        "Giặc cỏ trên đèo mây",
        "Bản đồ đường hành quân sai",
        "Giao tranh ở bến sông",
        "Thành châu nứt tường",
        "Nghi án xâm nhập biên ải"
      ],
      [
        "Đại thao luyện năm mới",
        "Hiệu úy trái quân lệnh",
        "Lương khô mốc trong kho",
        "Kiếm giáo không đủ phát quân",
        "Hộ tống thuế muối",
        "Cướp biển vào cửa sông",
        "Tin địch qua đèo cát",
        "Trận đánh ở cửa ải",
        "Công sự sau lũ quét",
        "Đề nghị trao đổi tù binh"
      ],
      [
        "Duyệt quân trấn miền Đông",
        "Quân sĩ bất phục tướng mới",
        "Nguồn lương ba doanh",
        "Giáp trụ mua giá gấp ba",
        "Đường tiếp vận qua rừng",
        "Đàn ngựa bị sơn tặc cướp",
        "Thám báo bị bắt ở biên",
        "Trận vây thành bốn ngày",
        "Cửa thành phía Bắc suy yếu",
        "Hòa đàm trước mùa đông"
      ],
      [
        "Hội thao binh sáu châu",
        "Quan quân làm nhục dân",
        "Quân lương vùng biên bị chặn",
        "Hỏa khí thí nghiệm gặp sự cố",
        "Đường quân qua núi cao",
        "Đại quân tiễu phỉ",
        "Mật báo phản tướng",
        "Chiến dịch đồng bằng phía Bắc",
        "Pháo đài hai trăm năm",
        "Sứ bộ ngoại bang mang mật thư"
      ],
      [
        "Lệnh tổng duyệt tam quân",
        "Tướng lĩnh tranh quân công",
        "Ba kho quân nhu bị đốt",
        "Cấp phát chiến giáp cho đại quân",
        "Bảo vệ đoàn vận lương nghìn dặm",
        "Sơn tặc liên kết phản quân",
        "Tin mật trong điện quân cơ",
        "Đại chiến bên sông lớn",
        "Thành lũy biên giới khẩn cấp",
        "Lời mời đình chiến của địch quốc"
      ],
      [
        "Duyệt binh trước hoàng đế",
        "Đại tướng bất tuân chỉ",
        "Quân lương mười vạn quân",
        "Đổi mới trang bị toàn quân",
        "Hành lang tiếp viện đế quốc",
        "Khởi nghĩa tại ba trấn",
        "Mật báo đảo chính",
        "Quyết chiến định quốc vận",
        "Phòng tuyến biên cương nghìn dặm",
        "Hòa ước dưới điện vàng"
      ]
    ],
    "chung": [
      [
        "Thư triệu vào phủ huyện",
        "Lời gièm sau buổi chầu",
        "Quý nhân bên trà quán",
        "Lệnh đổi nơi nhậm chức"
      ],
      [
        "Chiếu chỉ duyệt sổ hộ",
        "Đồng liêu tố cáo nặc danh",
        "Cầu nối của thân vương",
        "Danh sách điều chuyển quan lại"
      ],
      [
        "Thư khen giữa huyện đường",
        "Quan trên bị tố tham nhũng",
        "Lời hứa từ một đại thần",
        "Quyết định chuyển sang huyện xa"
      ],
      [
        "Sắc phong từ châu phủ",
        "Vụ vu oan trong thư lại",
        "Thư tiến cử của học sĩ",
        "Lệnh luân chuyển giữa hai châu"
      ],
      [
        "Chiếu lệnh dâng công trạng",
        "Quyền thần muốn kết minh",
        "Khúc mắc chuyện tiến cử",
        "Vụ xét giáng phẩm đầu xuân"
      ],
      [
        "Sớ mật về dân sinh",
        "Đại thần gọi vào phủ",
        "Lời hứa nơi hành lang triều",
        "Điều chuyển đến phủ khó trị"
      ],
      [
        "Hoàng đế hỏi về chính tích",
        "Thư tố của phe đối địch",
        "Đề nghị đứng về một phe",
        "Lệnh trấn nhậm phương xa"
      ],
      [
        "Mật chỉ trong đêm",
        "Cuộc điều tra phe phái",
        "Bàn định nhân sự triều đình",
        "Án cũ trước kỳ xét phẩm"
      ],
      [
        "Chiếu chỉ chấn chỉnh bách quan",
        "Đối thủ dâng sớ hạch tội",
        "Người kế vị muốn tạo thế lực",
        "Đại nghị việc giáng thưởng"
      ]
    ]
  };
  const OFFICE_RANK_STAKES = [
    'Ở cấp thấp, một quyết định nhỏ vẫn có thể đổi vận mệnh cả gia đình.',
    'Quan trên đang để ý đến biểu hiện của bạn trước kỳ xét công.',
    'Người dân bắt đầu biết đến danh tiếng của vị quan mới nhậm chức.',
    'Các châu huyện liên quan khiến hậu quả không còn giới hạn một nơi.',
    'Một quyết định sẽ lan tới nhiều phủ và ảnh hưởng tiền đồ chính trị.',
    'Quân dân nhiều địa phương cùng chờ mệnh lệnh của bạn.',
    'Triều thần bắt đầu chia phe xoay quanh bản tấu này.',
    'Mỗi cách xử lý có thể gây biến động đến nhiều lộ, nhiều châu.',
    'Hoàng đế quan tâm trực tiếp, sai lầm có thể lưu trong sử sách.'
  ];
  const OFFICE_EVENTS = [];
  for (let rankIndex = 0; rankIndex < 9; rankIndex++) {
    for (const path of ['van','vo','chung']) {
      OFFICE_TITLES[path][rankIndex].forEach((title, topicIndex) => {
        const [kind, premise] = OFFICE_TOPICS[path][topicIndex];
        const context = OFFICE_GRADE_CONTEXTS[rankIndex];
        const place = context[path === 'van' ? 0 : path === 'vo' ? 1 : 2];
        OFFICE_EVENTS.push({
          id: 'oq-' + path + '-' + (9-rankIndex) + '-' + (topicIndex + 1),
          path, grade: 9 - rankIndex, rankIndex, kind, title,
          severity: Math.min(5, 1 + Math.floor(rankIndex / 2)),
          desc: 'Tại ' + place + ', xảy ra chuyện “' + title + '”. ' + premise +
            ' Những người chịu ảnh hưởng gồm ' + context[3] + '. ' + OFFICE_RANK_STAKES[rankIndex]
        });
      });
    }
  }
  if (OFFICE_EVENTS.length !== 216) throw new Error('Dữ liệu quan trường không đủ 216 sự kiện');
  const OFFICE_STYLES = {
    law:['humane','strict','corrupt','investigate'],
    tax:['humane','strict','corrupt','reform'],
    audit:['investigate','funded','corrupt','loyal'],
    disaster:['humane','funded','passive','corrupt'],
    school:['funded','humane','corrupt','reform'],
    appointment:['humane','loyal','corrupt','investigate'],
    policy:['reform','loyal','corrupt','diplomatic'],
    faction:['humane','diplomatic','corrupt','investigate'],
    drill:['funded','strict','passive','investigate'],
    discipline:['humane','strict','corrupt','investigate'],
    supply:['funded','humane','corrupt','investigate'],
    patrol:['humane','aggressive','defensive','scout'],
    scout:['scout','aggressive','corrupt','investigate'],
    battle:['aggressive','defensive','passive','scout'],
    defense:['funded','humane','corrupt','investigate'],
    border:['diplomatic','defensive','aggressive','scout'],
    decree:['loyal','reform','corrupt','diplomatic']
  };
  const OFFICE_STYLE_EFFECTS = {
    humane:{money:-180,merit:3,glory:2,integrity:2.5,trust:0.4,morale:2,vir:1.0,fam:0.5},
    strict:{money:0,merit:1.7,glory:2,integrity:-0.5,trust:1,morale:-1,fam:0.2},
    corrupt:{money:550,merit:-2,glory:-1,integrity:-5,trust:-3,morale:-2,vir:-2,scandals:1},
    investigate:{money:-100,merit:2,glory:1.8,integrity:1.2,trust:1,martial:0.3,int:0.5},
    passive:{money:0,merit:-1.8,glory:-1.8,trust:-1.5,morale:-1.5},
    funded:{money:-260,merit:2.5,glory:2.5,integrity:1,trust:0.5,morale:2,supplies:3},
    diplomatic:{money:-80,merit:1.8,glory:1.5,integrity:1,trust:2,morale:1},
    aggressive:{money:-180,glory:4,merit:0.5,trust:0.8,morale:1.5,supplies:-4,martial:0.4},
    defensive:{money:-110,glory:1.8,merit:1,integrity:0.5,morale:1.2,supplies:-2},
    scout:{money:-120,glory:2.5,merit:1.5,trust:0.8,martial:0.6,supplies:-1,int:0.3},
    reform:{money:-160,merit:3.5,integrity:1.8,trust:0.6,int:0.6},
    loyal:{money:0,merit:1,glory:1,integrity:0.2,trust:2.2}
  };
function frozenOffice(state,rng,write){const Math=Object.create(globalThis.Math);Math.random=rng;const addLog=(text)=>write(state,text);const officeDutyPeriodTag=()=>"@office-half-"+Math.floor(state.lifetimeTurns/2);
  function formatMoney(van) {
    van = Math.floor(van);
    // Chỉ hiển thị một đơn vị, không kèm quy đổi Văn trong ngoặc.
    // Giữ đủ chữ số lẻ để giá trị tính bằng Văn không bị làm tròn sai.
    if (van >= 1000000) {
      return (van / 1000000).toLocaleString('vi-VN', {maximumFractionDigits: 6}) + ' Lượng vàng';
    }
    if (van >= 1000) {
      return (van / 1000).toLocaleString('vi-VN', {maximumFractionDigits: 3}) + ' Lượng bạc';
    }
    return van.toLocaleString('vi-VN') + ' Văn';
  }
  const officeClamp = (n, lo=0, hi=100) => Math.max(lo,Math.min(hi,n));
  function officeApplyStats(effect, moneyScale = 1) {
    const off = state.office;
    const fields = ['merit','integrity','trust','martial','glory','morale','supplies'];
    for (const key of fields) if (effect[key])
      off[key] = Math.round(officeClamp(off[key] + effect[key]) * 10) / 10;
    for (const key of ['hp','int','vir','hap','fam']) if (effect[key])
      state[key] = Math.round(officeClamp(state[key] + effect[key]) * 10) / 10;
    if (effect.money) state.money = Math.max(0,state.money + Math.round(effect.money * moneyScale));
    if (effect.scandals) off.scandals = Math.max(0,Math.min(99,off.scandals + effect.scandals));
  }

  function officeCost(event, optionIndex) {
    const style = OFFICE_STYLES[event.kind][optionIndex];
    const money = OFFICE_STYLE_EFFECTS[style].money || 0;
    return Math.round(money * (1 + event.rankIndex * 0.35));
  }

  function officeSuccessRate(event, optionIndex) {
    const off = state.office, style = OFFICE_STYLES[event.kind][optionIndex];
    const skill = state.officePath === 'van'
      ? state.int * 0.002 + off.merit * 0.0015
      : off.martial * 0.002 + off.morale * 0.001 + off.supplies * 0.0007;
    const modifier = {
      humane:0.02, strict:0, corrupt:-0.10, investigate:0.11,
      passive:-0.14, funded:0.08, diplomatic:0.10,
      aggressive:-0.07, defensive:0.04, scout:0.12,
      reform:0.03, loyal:0.05
    }[style] || 0;
    return officeClamp(0.41 + skill + off.trust*0.0009 + modifier -
      event.severity*0.055,0.10,0.95);
  }
  function officeCaseOutcome(event, optionIndex) {
    if (!state || state.career !== 'si' || !state.officePath || state.office.retired) return;
    const off = state.office;
    const choiceLabel = OFFICE_ACTIONS[event.kind][optionIndex];
    const style = OFFICE_STYLES[event.kind][optionIndex];
    const cost = officeCost(event, optionIndex);
    if (cost < 0 && state.money < -cost) return;
    const before = {merit:off.merit,integrity:off.integrity,glory:off.glory,
      martial:off.martial,trust:off.trust,money:state.money};
    const success = Math.random() < officeSuccessRate(event, optionIndex);
    officeApplyStats(OFFICE_STYLE_EFFECTS[style],1 + event.rankIndex * 0.35);
    if (success) {
      officeApplyStats(state.officePath === 'van'
        ? {merit:2.2,integrity:style==='corrupt'?-1:0.8,trust:0.8,fam:0.9}
        : {glory:2.5,trust:0.8,fam:0.9,morale:0.8});
    } else {
      officeApplyStats(state.officePath === 'van'
        ? {merit:-1.5,integrity:style==='corrupt'?-1.5:-1.2,trust:-1.5,fam:-0.8} :
        {glory:-1.5,trust:-1.5,fam:-0.8,morale:-2,supplies:-2});
      if (style === 'corrupt') officeApplyStats({scandals:1,trust:-2});
      if (style === 'aggressive') officeApplyStats({hp:-2,glory:-2});
    }
    if (!off.seen.includes(event.id)) off.seen.push(event.id);
    off.examined++;
    const delta = key => Math.round((off[key]-before[key])*10)/10;
    off.history.push({
      id:event.id+officeDutyPeriodTag(),title:event.title,age:state.age,
      option:choiceLabel,success,path:state.officePath,
      meritDelta:delta('merit'),integrityDelta:delta('integrity')
    });
    if (off.history.length > 100) off.history.shift();
    const result = success ? 'Công vụ đã được giải quyết ổn thỏa.' :
      'Việc xử lý gây biến động, có người bất bình hoặc thiệt hại.';
    const showDelta = v => (v>0?'+':'')+v.toLocaleString('vi-VN',{maximumFractionDigits:1});
    const statLines=state.officePath==='van'
      ? ['Chính Tích '+showDelta(delta('merit')),'Thanh Liêm '+showDelta(delta('integrity'))]
      : ['Quân Công '+showDelta(delta('glory')),'Võ Nghệ '+showDelta(delta('martial'))];
    statLines.push('Triều Tín '+showDelta(delta('trust')));
    const cashDelta=Math.round(state.money-before.money);
    if(cashDelta)statLines.push('Ngân bạc '+(cashDelta>0?'+':'−')+formatMoney(Math.abs(cashDelta)));
    addLog('🏛️ ' + event.title + ' — ' + choiceLabel + '. ' + result +
      ' '+statLines.join(' · ')+'.',success ? 'lucky' : 'risk');
return true;}return {officeCaseOutcome,officeCost};}

// Frozen expected thresholds from original inline-8; synthetic only, no persistence.
function runOfficeQuarterTests(){let tested=0,failures=[];const eq=(a,b,label)=>{tested++;if(JSON.stringify(a)!==JSON.stringify(b)&&failures.length<30)failures.push({label,a,b});},clone=x=>JSON.parse(JSON.stringify(x)),write=(s,t)=>s.log.push({age:s.age,text:t});let base=rollBirthData('Fixture Quan Lo');Object.assign(base,{age:20,year:17,stepInYear:0,lifetimeTurns:80,ap:2,money:100000,int:80,fam:80,hp:100,hap:80,vir:80,pending:null});base.family.event=null;base.politics.event=null;base.rebellion.event=null;base.kin.pending=[];base.family.pregnancies=[];const fresh=()=>clone(base);
eq(q.OFFICE_EVENTS.length,216,'original cases');
for(const level of [2,3])for(const at of [180,183,186,189,192])for(const elapsed of [0,3,6,9,12,15]){let s=fresh();s.edu.level=level;s.edu[level===2?'cuAt':'hoiAt']=at;s.age=Math.floor((at+elapsed)/12);s.stepInYear=((at+elapsed)%12)/3;eq(q.examQuarterWhy(s).includes('còn '+(12-elapsed)+' tháng'),elapsed<12,'12monthwait');}
for(const dist of ['kinh','huyen','xa'])for(const level of [0,1,2,3]){let s=fresh();s.home.dist=dist;s.edu.level=level;let c=[[200,20,0],[500,300,400],[2000,1000,1500],[0,0,500]][level];eq(q.examQuarterCost(s),c[0]+Math.round(c[1]*(dist==='kinh'?[1,.5,0,0][level]:dist==='xa'?1.5:1))+(dist==='kinh'&&level>=2?0:Math.round(c[2]*(dist==='xa'?1.2:1))),'cost');}
for(const level of [0,1,2,3]){let s=fresh();s.edu.level=level;s.edu.cuAt=0;s.edu.hoiAt=0;eq(q.takeQuarterExam(s,null,write,()=>0),true,'exam');eq(s.ap,1,'oneAP');eq(s.edu.level,level+1,'pass');}
{let s=fresh();eq(q.takeQuarterExam(s,null,write,()=>.999),true,'failedavailable');eq(s.edu.level,0,'failedkhao');s.ap=1;eq(q.examQuarterWhy(s),'','sameyearretry');q.takeQuarterExam(s,null,write,()=>0);eq(s.siTu.hb,4,'scholarship4');let cash=s.money;for(let i=0;i<5;i++)q.siTuQuarter(s,write);eq(s.money,cash+1200,'scholarshipquarter');}
for(const path of ['van','vo'])for(let rank=0;rank<9;rank++)for(const suspended of [0,1,2])for(const retired of [false,true])for(const scandal of [0,4])for(const rng of [0,.089,.09,.999]){let s=fresh();s.career='si';Object.assign(s.office,{path,rank,suspended,retired,scandals:scandal,tenure:3,trust:50});let cash=s.money,pay=OFFICE_TRACKS[path].ranks[rank].pay;careerIncomeQuarter(s,write,()=>rng);eq(s.money-cash,retired?Math.floor(pay*.2):suspended?0:pay,'salary');eq(s.office.tenure,3+(!retired&&!suspended?1:0),'tenure');eq(s.office.suspended,!retired&&scandal>=4&&rng<.09?Math.max(Math.max(0,suspended-1),2):Math.max(0,suspended-1),'scrutiny');eq(s.office.trust,!retired&&scandal>=4&&rng<.09?44:50,'scrutinytrust');}
for(const path of ['van','vo'])for(let rank=0;rank<9;rank++)for(const turn of [80,81,82,83]){let s=fresh();s.career='si';Object.assign(s.office,{path,rank});s.lifetimeTurns=turn;s.ap=0;for(let i=0;i<3;i++){eq(q.courtAction(s,'duty','',write,()=>0),true,'freeduty');eq(q.courtAction(s,'resolve-office','0',write,()=>0),true,'resolve');}eq(s.ap,0,'noAP');eq(q.dutyRemaining(s),0,'quota');eq(q.courtAction(s,'duty','',write,()=>0),false,'fourthblocked');s=clone(s);eq(q.dutyRemaining(s),0,'JSON');s.lifetimeTurns=(Math.floor(turn/2)+1)*2;eq(q.dutyRemaining(s),3,'nexthalf');}
for(const path of ['van','vo'])for(let rank=0;rank<8;rank++)for(const rng of [0,.999]){let s=fresh();s.career='si';s.fam=100;s.int=100;Object.assign(s.office,{path,rank,tenure:100,merit:100,integrity:100,trust:100,martial:100,glory:100,morale:100,supplies:100});eq(q.courtAction(s,'promote','',write,()=>rng),true,'attempt');eq(s.office.rank,rank+(rng===0?1:0),'approval');eq(s.ap,1,'promoteAP');eq(s.office.tenure,rng===0?0:100,'reset');}
for(const path of ['van','vo']){let s=fresh();s.edu.level=2;s.edu.voLevel=1;eq(q.courtAction(s,'appoint',path,write),true,'appointment');eq(s.office.rank,0,'cuuPham');eq(s.ap,2,'appointnoAP');}
{let s=fresh();s.edu.level=4;s.edu.appoint=3;s.edu.cuAt=180;s.edu.hoiAt=192;s.edu.score={huong:9,hoi:5};q.courtAction(s,'appoint','van',write);eq(s.office.rank,4,'nguPham');eq(q.validOfficeQuarter(s),true,'newvalid');delete s.office.quarterVersion;eq(q.validOfficeQuarter(s),false,'oldrejected');}

// Differential bodies frozen separately from original inline-8, including original logs.
for(const ev of OFFICE_EVENTS)for(const path of ev.path==='chung'?['van','vo']:[ev.path])for(const choice of [0,1,2,3])for(const cash of [0,100000])for(const rng of [0,.999]){let a=fresh();a.career='si';a.money=cash;Object.assign(a.office,{path,rank:ev.rankIndex,event:ev.id});let b=clone(a);b.officePath=path;b.rankIdx=ev.rankIndex;let ref=frozenOffice(b,()=>rng,write),cost=ref.officeCost(ev,choice),ok=cost>=0||cash>=-cost;if(ok){ref.officeCaseOutcome(ev,choice);b.office.event=null;}eq(q.courtAction(a,'resolve-office',String(choice),write,()=>rng),ok,'affordablecase');for(const k of ['money','hp','int','vir','hap','fam','office','log'])eq(a[k],b[k],'original differential '+ev.id+'/'+choice+'/'+cash+'/'+rng+'/'+k);}
eq(q.OFFICE_EVENTS,OFFICE_EVENTS,'all216 data verbatim');


for(const bad of [null,{}, {id:'bad'}, {id:'x',age:NaN}]){let s=fresh();s.office.history=[bad];eq(q.validOfficeQuarter(s),false,'reject malformed history');}
{let s=fresh();s.edu.level=2;eq(q.validOfficeQuarter(s),false,'reject missing pass date and score');}
{let s=fresh();s.career='si';s.office.path='van';q.courtAction(s,'duty','',write,()=>0);let saved=clone(s);eq(saved.office.event,s.office.event,'pending JSON');eq(q.validOfficeQuarter(saved),true,'pending valid');let before=clone(saved);eq(q.courtAction(saved,'promote','',write,()=>0),false,'no promote pending');eq(saved.office.rank,before.office.rank,'pending rank stable');eq(q.courtAction(saved,'resolve-office','0',write,()=>0),true,'resume pending');eq(q.courtAction(saved,'resolve-office','0',write,()=>0),false,'no double resolve');}
{let s=fresh();s.career='si';s.office.path='van';eq(q.courtAction(s,'retire','',write),true,'retire');let before=s.money;careerIncomeQuarter(s,write,()=>0);eq(s.money-before,Math.floor(OFFICE_TRACKS.van.ranks[0].pay*.2),'retired20pct');eq(q.courtAction(s,'duty','',write),false,'no retired duty');eq(q.courtAction(s,'promote','',write),false,'no retired promotion');}

return {tested,failed:failures.length,failures};}

return {runOfficeQuarterTests};})();results.push({suite:"office-quarter",result:await suite.runOfficeQuarterTests()});}
{const suite=(()=>{// 6B-7 A deterministic regression oracle. Transport/guards are REBUILD; expected reward formulas copied from inline-8 L3370-3462.
const q=X18;
const baseline=X16;
const rollBirthData=M6.rollBirthData;
const advance=M6.advance;
async function runOfficeManualTests({dom=false}={}){
 let tested=0,failures=[];const eq=(a,b,label)=>{tested++;if(JSON.stringify(a)!==JSON.stringify(b)&&failures.length<40)failures.push({label,a,b});},clone=x=>JSON.parse(JSON.stringify(x)),write=(s,t)=>s.log.unshift({age:s.age,text:t});
 let b=rollBirthData('Fixture 6B7 A');Object.assign(b,{age:24,year:21,stepInYear:0,lifetimeTurns:96,ap:2,money:1e6,int:85,hp:100,hap:70,vir:70,fam:70,career:null,pending:null,dead:false});b.home.dist='kinh';b.family.event=null;b.politics.event=null;b.rebellion.event=null;b.kin.pending=[];b.family.pregnancies=[];b.log=[];
 const fresh=()=>clone(b),fields=s=>({ap:s.ap,money:s.money,int:s.int,hp:s.hp,hap:s.hap,vir:s.vir,fam:s.fam,edu:s.edu,office:s.office,log:s.log});
 for(const kind of ['khao','huong','hoi','dinh','vohuong','vohoi'])for(const ability of [0,25,50,75,85,100])for(const seed of [1,7,29,101]){
 let s=fresh();s.edu.level=({khao:0,huong:1,hoi:2,dinh:3,vohuong:0,vohoi:0})[kind];s.edu.cuAt=0;s.edu.hoiAt=0;s.edu.score={huong:8,hoi:4};s.edu.voLevel=kind==='vohoi'?1:0;s.int=ability;s.hp=ability||1;let t=clone(s),rng=n=>()=>{n=(n*1664525+1013904223)>>>0;return n/4294967296;};let ui={save:()=>{},outcome:()=>{},mg:{raf:null,key:null}};eq(q.beginManualExam(s,kind,true,ui,write,rng(seed)),baseline.takeQuarterExam(t,kind,write,rng(seed)),'auto-start:'+kind);eq(fields(s),fields(t),'auto-equivalence:'+kind+':'+ability+':'+seed);
 }
 const mk=(career='van',rank=0)=>{let s=fresh();s.career='si';s.office.path=career;s.office.rank=rank;s.office.practice={id:'fixture',lifeId:s.lifeId,period:48,careerId:career,rank};return s;},active=s=>({session:'fixture-session',identity:{careerId:s.office.path,rank:s.office.rank},pendingId:'fixture',run:0,appliedRun:0});const source={},origin='https://test.invalid',event=(data,o=origin,src=source)=>({origin:o,source:src,data}),start=(s,a)=>q.acceptPractice(s,a,event({type:'btps-thatnghe-start',session:a.session}),origin,source,write),payload=(s,score=85)=>({type:'btps-thatnghe-result',session:'fixture-session',run:1,result:{careerId:s.office.path,rankIndex:s.office.rank,score,stageScores:Array(5).fill(score),passed:score>=60,chapterTitle:'Fixture công vụ',proposedFundingSilver:0,eventIds:['fixture'],delayed:{quarters:3}}});
 for(const career of ['van','vo'])for(const rank of [0,4,8])for(const score of [0,25,50,59,60,69,70,84,85,100])for(const years of [0,1,2]){
 let s=mk(career,rank),a=active(s),ap=s.ap;eq(start(s,a)?.allowed,true,'start-allowed');eq(s.ap,ap,'free-practice');eq(start(s,a)?.allowed,false,'one-start');let p=payload(s,score);if(years)p.result.prison={years,eventTitle:'Fixture án ngục'};let before=clone(s),r=q.acceptPractice(s,a,event(p),origin,source,write);eq(r?.type,'result','accept-valid');let ex=clone(before);ex.office.practice=null;let st=(k,v)=>ex[k]=Math.round(Math.max(0,Math.min(100,ex[k]+v))*10)/10;
 if(years){ex.thatNgheJailQuarters=years*4;ex.office.suspended=years*4;if(career==='van'){ex.office.merit=Math.max(0,ex.office.merit-8);ex.office.integrity=Math.max(0,ex.office.integrity-6);}ex.ap=0;st('fam',-8);st('hap',-6);st('hp',-3);}else if(score>=60){st('fam',Math.max(1,Math.round(score/25)));st('vir',1);st('hap',1);st('int',.6);ex.office.trust=Math.min(100,ex.office.trust+2);if(career==='van'){ex.office.merit=Math.min(100,ex.office.merit+(score>=85?5:score>=70?4:3));ex.office.integrity=Math.min(100,Math.round((ex.office.integrity+(score>=85?1.2:score>=70?.8:.5))*10)/10);}else{ex.office.glory=Math.min(100,ex.office.glory+4);ex.office.martial=Math.min(100,ex.office.martial+1.2);ex.office.morale=Math.min(100,ex.office.morale+1);}}else{st('fam',-1);st('hap',-1);ex.office.trust=Math.max(0,ex.office.trust-1);if(career==='van'){ex.office.merit=Math.max(0,ex.office.merit-2);ex.office.integrity=Math.max(0,Math.round((ex.office.integrity-1.5)*10)/10);}}
 const stats=x=>({ap:x.ap,hp:x.hp,int:x.int,fam:x.fam,vir:x.vir,hap:x.hap,money:x.money,office:x.office,jail:x.thatNgheJailQuarters});eq(stats(s),stats(ex),'source-reward:'+career+':'+score+':'+years);let after=clone(s);eq(q.acceptPractice(s,a,event(p),origin,source,write),null,'no-replay');eq(s,after,'replay-no-effect');eq(q.validOfficeExtension(s),true,'reward-save-valid');if(!years){eq(s.thatNghePending[0].dueTurn,99,'dueTurn');q.officeFollowupsQuarter(s,write);eq(s.thatNghePending.length,1,'not-early');s.lifetimeTurns=99;q.officeFollowupsQuarter(s,write);eq(s.thatNghePending.length,0,'due-settled');let log=s.log.length;q.officeFollowupsQuarter(s,write);eq(s.log.length,log,'due-once');}
 }
 const invalid=[p=>p.run=0,p=>p.run=2,p=>p.session='wrong',p=>p.result.careerId='y',p=>p.result.rankIndex=1,p=>p.result.stageScores.pop(),p=>p.result.stageScores[0]=-1,p=>p.result.stageScores[0]=101,p=>p.result.score=Infinity,p=>p.result.stageScores[0]=NaN,p=>p.result.score=84,p=>p.result.passed='true',p=>p.result.proposedFundingSilver=Infinity,p=>p.result.eventIds={},p=>p.result.prison={years:9}];
 for(const change of invalid){let s=mk(),a=active(s);start(s,a);let p=payload(s),before=clone(s);change(p);eq(q.acceptPractice(s,a,event(p),origin,source,write),null,'invalid-payload');eq(s,before,'invalid-no-mutation');}
 for(const [o,src] of [['https://other.invalid',source],[origin,{}]]){let s=mk(),a=active(s),before=clone(s);eq(q.acceptPractice(s,a,event({type:'btps-thatnghe-start',session:a.session},o,src),origin,source,write),null,'channel-origin-source');eq(s,before,'channel-no-mutation');}
 {let s=mk(),a=active(s),p=payload(s),before=clone(s);eq(q.acceptPractice(s,a,event(p),origin,source,write),null,'result-before-start');eq(s,before,'before-start-no-mutation');}
 for(const funding of [0,20,2000]){let s=mk(),a=active(s);s.money=5000;start(s,a);let p=payload(s);p.result.proposedFundingSilver=funding;eq(q.acceptPractice(s,a,event(p),origin,source,write)?.paidVan,Math.min(5000,funding*1000),'funding-paid');eq(s.money,Math.max(0,5000-funding*1000),'funding-budget');}
 {let s=mk();eq(q.validOfficeExtension(s),true,'pending-save');let t=clone(s);t.office.practice.lifeId='other';eq(q.validOfficeExtension(t),false,'foreign-life');t=clone(s);t.office.practice.rank=9;eq(q.validOfficeExtension(t),false,'bad-rank');let turns=s.lifetimeTurns;advance(s);eq(s.lifetimeTurns,turns,'pending-blocks-clock');}
 for(const due of [0,1,12,13]){let s=fresh();s.thatNghePending=[{dueTurn:96+due,career:'van',passed:true,chapter:'test'}];eq(q.validOfficeExtension(s),due>=1&&due<=12,'due-validation');}

 // Original extended scholar event pool L5354-5420. Enumerate every choice and both random outcomes.
 for(let index=0;index<7;index++)for(let option=0;option<([2,2,2,3,3,2,2][index]);option++)for(const chance of [.1,.9]){
  let s=fresh();s.edu.level=1;s.edu.school=true;s.edu.top.khao=true;s.siTu={loan:0,hb:0,banUntil:0,pen:0,bully:0,evYear:-99};let dialog=null,n=0,ui={save:()=>{},changed:()=>{},showModal:(title,body,options)=>dialog={title,body,options}},rng=()=>[.1,(index+.1)/7,chance,chance,chance][Math.min(n++,4)],c=q.manualContext(s,write,rng,ui);eq(c.triggerSiTuEvent(),true,'scholar-trigger:'+index);eq(s.siTu.evYear,24,'scholar-year');eq(dialog.options.length,[2,2,2,3,3,2,2][index],'scholar-options');let before=clone(s);dialog.options[option].fn();let ex=clone(before),st=(k,v)=>ex[k]=Math.round(Math.max(0,Math.min(100,ex[k]+v))*10)/10;
  if(index===0){if(option===0)ex.siTu.sponsorFree=true;else st('vir',2);}
  if(index===1){if(option===0){if(chance<.3){ex.siTu.banUntil=312;st('fam',-10);}else ex.money+=3000;}else st('vir',3);}
  if(index===2&&option===0)ex.money+=chance<.5?500:-500;
  if(index===3){if(option===0)st('hap',-1);else if(option===1){st('fam',1);st('hap',-1);}else{st('vir',2);if(chance<.4)st('hap',3);}}
  if(index===4){if(option===1){st('fam',2);if(chance<.3)st('hp',-1);}else if(option===2)ex.money-=200+Math.floor(chance*301);}
  if(index===5)st('fam',option===0?3:-3);
  if(index===6){if(option===0)st('vir',1);else{ex.money-=300;st('int',1);}}
  eq({...fields(s),log:[]},{...fields(ex),log:[]},'scholar-choice:'+index+':'+option+':'+chance);eq(s.siTu,ex.siTu,'scholar-state');eq(c.triggerSiTuEvent(),false,'scholar-year-gate');
 }
 for(const option of [0,1]){let s=fresh();s.career='si';s.office.path='van';s.siTu={sponsorOwed:true,evYear:-99};let dialog;let c=q.manualContext(s,write,()=>.1,{showModal:(t,b,o)=>dialog=o,changed:()=>{}});eq(c.triggerSiTuEvent(),true,'sponsor-owed');dialog[option].fn();eq(s.siTu.sponsorOwed,false,'sponsor-cleared');eq(s.fam,option?62:71,'owed-fame');eq(s.vir,option?70:68,'owed-virtue');}
 {let s=fresh();s.edu.level=1;s.edu.top.khao=true;s.siTu={bully:2,evYear:-99};let n=0,c=q.manualContext(s,write,()=>[.1,.5,.1][Math.min(n++,2)],{showModal:()=>{}});eq(c.triggerSiTuEvent(),true,'bully-ach-trigger');eq(s.siTu.bullyAch,true,'bully-ach');eq(s.siTu.bully,3,'bully-count');eq(s.fam,75,'bully-ach-fame');}

 if(dom){
 let root=document.createElement('section');root.id='office-test-sandbox';root.style.cssText='position:fixed;left:-10000px;width:390px';root.innerHTML='<div id="mg-body"></div>';document.body.append(root);
 try{
 for(const kind of ['khao','huong']){let s=fresh();s.edu.level=kind==='huong'?1:0;let ui={save:()=>{},changed:()=>{},outcome:()=>{},mg:{raf:null,key:null}},c=q.manualContext(s,write,()=>.4,ui);c.runExam(kind,false);for(let i=0;i<(kind==='khao'?5:3);i++){let opts=[...root.querySelectorAll('#mg-opts button')],correct=kind==='khao'?c.EXAMS.khao.pool().find(x=>x.q===root.querySelector('.mg-vera span').textContent).ok:null;let btn=kind==='khao'?opts.find(x=>x.textContent===correct):opts.find(x=>+x.dataset.v===3);btn.click();root.querySelector('#mg-next').click();}eq(ui.applied,true,'manual-'+kind);eq(s.edu.level,kind==='khao'?1:2,'manual-pass-'+kind);}
 {let s=fresh();s.edu.level=2;s.edu.score.huong=9;let ui={save:()=>{},outcome:()=>{},mg:{raf:null,key:null}},c=q.manualContext(s,write,()=>.4,ui);c.runExam('hoi',false);let cells=[...root.querySelectorAll('.pz-tile')],pos=()=>cells.map(d=>{let [x,y]=d.style.backgroundPosition.split(' ').map(parseFloat);return Math.round(y*3/100)*4+Math.round(x*3/100);});for(let i=0;i<16;i++){let arr=pos();if(arr[i]!==i){cells[i].click();cells[arr.indexOf(i)].click();}}await new Promise(r=>setTimeout(r,1000));eq(ui.applied,true,'manual-puzzle');eq(s.edu.score.hoi,5,'puzzle-score');}
 {let s=fresh();s.edu.level=3;s.edu.score={huong:9,hoi:5};let ui={save:()=>{},outcome:()=>{},mg:{raf:null,key:null}},c=q.manualContext(s,write,()=>.4,ui);c.runExam('dinh',false);eq(!!root.querySelector('#nt-form'),true,'manual-noitu');root.querySelector('#nt-stop').click();eq(ui.applied,true,'noitu-submission');eq(s.edu.level,4,'noitu-graduation');}
 for(const dist of ['kinh','huyen','xa'])for(const ride of [false,true])for(const r of [.01,.07,.13,.21]){let s=fresh();s.home.dist=dist;if(ride)s.vehicles={owned:['horse']};let c=q.manualContext(s,write,()=>r,{save:()=>{}}),done=0;c.siTuRoad('huong',()=>done++);eq(!!root.querySelector('#rob-pay'),dist!=='kinh'&&r<(dist==='xa'?.2:.12)/(ride?2:1),'road-probability');if(root.querySelector('#rob-pay')){let money=s.money;root.querySelector('#rob-pay').click();eq(s.money,money-Math.round(money*(.3+r*.2)),'road-loss');eq(s.siTu.pen,1,'road-penalty');root.querySelector('#rob-go').click();}eq(done,1,'road-continuation');root.querySelector('#mg-body').innerHTML='';}
 }finally{root.remove();}
 }
 return {tested,failed:failures.length,failures};
}

return {runOfficeManualTests};})();results.push({suite:"office-manual",result:await suite.runOfficeManualTests({dom:true})});}
{const suite=(()=>{// 6B-8 B differential source snapshots + REBUILD schema/dialog fixtures. Never auto-imported by game.
const candidate=M2;
const OFFICE_TRACKS=X0.OFFICE_TRACKS;
const COURT_FACTIONS=X0.COURT_FACTIONS;
const rollBirthData=M6.rollBirthData;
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
function runPoliticsQuarterTests(){let tested=0,failures=[];const assert=(ok,name)=>{tested++;if(!ok&&failures.length<30)failures.push(name);};const eq=(a,b,n)=>assert(JSON.stringify(a)===JSON.stringify(b),n);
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

return {runPoliticsQuarterTests};})();results.push({suite:"politics-quarter",result:await suite.runPoliticsQuarterTests()});}
{const suite=(()=>{// 6B-9 C frozen source differential oracle; no persistence/cloud writes.
// Original inline-8 L10163-10208,10738-10793,11825-11859,11925-11943.
// REBUILD seeded harness + enum-dialog, practice security and gate fixtures.
const candidate=M1;
const rollBirthData=M6.rollBirthData;
function reference(state,rng){const Math=Object.create(globalThis.Math);Math.random=rng;const CAREER_TRACKS={};const window={},renderUI=()=>{},saveGame=()=>{},groupArt=()=>null,showModal=()=>{},halfYearDutyTag=k=>'@'+k+'-half-'+Math.floor(state.lifetimeTurns/2);let medicalMiniPending=null,artMiniPending=null;const addLog=t=>state.log.unshift({age:state.age,text:t}),formatMoney=van=>{van=Math.floor(van);return van>=1000000?(van/1000000).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng':van>=1000?(van/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc':van.toLocaleString('vi-VN')+' Văn';};
  const MEDICAL_EVENTS = [
    ['yd01','Cơn sốt trong đêm','Một người nông dân sốt cao được đưa tới y quán giữa đêm mưa. Cả nhà chỉ còn ít tiền.',2,'poor',0],
    ['yd02','Người thợ gãy tay','Một thợ rèn bị thương khi làm việc, người chủ xưởng xin chữa nhanh để giữ tiến độ giao hàng.',2,'injury',0],
    ['yd03','Tiếng ho bên cửa sổ','Một gia đình bế con tới khám, tiếng ho kéo dài khiến cả nhà mất ngủ nhiều đêm.',2,'poor',0],
    ['yd04','Người mẹ nghèo','Một phụ nữ kiệt sức sau chuyến đường dài, túi tiền trống rỗng và không người thân thích.',3,'poor',0],
    ['yd05','Thương gia ngã bệnh','Chủ hiệu lụa đột ngột đau ốm, gia nhân sẵn sàng trả hậu hĩnh nếu người bệnh bình phục.',2,'rich',0],
    ['yd06','Khách từ núi sâu','Một khách lữ hành có triệu chứng lạ, mang theo túi lá thuốc không rõ nguồn gốc.',3,'mystery',0],
    ['yd07','Thuốc bị đánh tráo','Bệnh nhân dùng thang thuốc vừa mua ở chợ và trở nên yếu đi. Mọi người nghi ngờ y quán.',3,'fraud',0],
    ['yd08','Mầm bệnh đầu mùa','Nhiều gia đình trong một xóm cùng phát bệnh. Trưởng thôn mong được chỉ dẫn.',3,'outbreak',0],
    ['yd09','Tờ y thư rách','Một người bệnh đưa mảnh y thư của vị thầy quá cố, xin bạn nhận ra phương pháp ghi trong đó.',2,'mentor',0],
    ['yd10','Dược liệu gửi từ kinh thành','Một thương nhân đưa thuốc quý tới y quán nhưng nguồn gốc và cách bảo quản có nhiều điều đáng ngờ.',3,'trade',0],
    ['yd11','Cơn đau của bà lão','Một bà lão neo đơn chịu bệnh lâu ngày, hàng xóm góp tiền mời thầy thuốc.',1,'poor',0],
    ['yd12','Lời đồn độc dược','Dân chợ truyền tai rằng có người ngã bệnh vì vị thuốc từ một hiệu buôn lớn.',3,'fraud',0],
    ['yd13','Giếng nước thôn Đông','Mười hai người dân lần lượt phát sốt sau những ngày mưa. Ai cũng nghi nguồn nước chung.',4,'outbreak',1],
    ['yd14','Người ăn xin gục ngã','Một người lang thang ngã quỵ trước cửa y quán. Đám đông đứng nhìn mà không ai dám lại gần.',2,'poor',0],
    ['yd15','Tai nạn ở bến thuyền','Một chuyến đò gặp nạn, người bị thương được chuyển đến liên tiếp trong lúc thuốc sắp cạn.',4,'injury',1],
    ['yd16','Đêm dài y quán','Ba bệnh nhân nặng đến cùng một lúc. Bạn phải ưu tiên người cần chăm sóc nhất.',3,'outbreak',1],
    ['yd17','Lời khuyên của học đồ','Một học đồ đề nghị dùng phương thuốc chưa được kiểm chứng cho người bệnh.',3,'mentor',1],
    ['yd18','Tiệc mời phú hộ','Phú hộ mời chữa bệnh cho trưởng bối, nhưng muốn được ưu tiên hơn những bệnh nhân thường.',3,'rich',1],
    ['yd19','Bức thư sư phụ','Sư phụ gửi thư hỏi ý kiến về một ca bệnh khó và nhắc lại lời thề hành y năm xưa.',3,'mentor',1],
    ['yd20','Thư tố cáo nặc danh','Có người tố y quán dùng thuốc sai. Một bệnh nhân cũ lại xuất hiện với chứng bệnh chưa dứt.',4,'court',1],
    ['yd21','Tiểu thư quan huyện','Người nhà quan huyện đến nhờ chữa bệnh, kín đáo hứa một ân tình nếu bạn thành công.',3,'court',2],
    ['yd22','Thôn chài trong sương','Một làng chài mắc bệnh sau chuyến đánh cá dài ngày, đường tới thôn lại hiểm trở.',4,'outbreak',2],
    ['yd23','Con buôn thuốc giả','Một kẻ buôn thuốc rao bán thuốc thần khiến nhiều người bệnh bỏ điều trị thường lệ.',4,'fraud',2],
    ['yd24','Mùa khan dược liệu','Giá các vị thuốc tăng vọt. Một người bệnh nặng không thể chờ thương lái vận chuyển.',4,'trade',2],
    ['yd25','Người lính trở về','Một binh sĩ mang vết thương cũ cùng cơn đau dai dẳng, ngại kể việc xảy ra ngoài biên ải.',3,'injury',2],
    ['yd26','Tiếng khóc giữa chợ','Bệnh nhân nghèo bị từ chối ở nhiều nơi, người nhà tìm đến bạn khi trời đã tối.',2,'poor',2],
    ['yd27','Vụ kiện thuốc thang','Một gia tộc quyền thế quy trách nhiệm cho các thầy thuốc sau khi người nhà không khỏi bệnh.',4,'court',2],
    ['yd28','Lời hứa trước mộ','Con cháu một vị danh y quá cố nhờ bạn cứu người bệnh từng được ông ấy chăm sóc.',3,'mentor',2],
    ['yd29','Lễ cầu mưa đầu hạ','Dân làng tin bệnh lạ là điềm trời giáng, một số người phản đối việc mở nơi chữa trị.',4,'outbreak',3],
    ['yd30','Ngự y thử tài','Thái y viện sai người mang một ca bệnh khó đến thử tay nghề và y đức của bạn.',4,'court',3],
    ['yd31','Hương thảo ngàn dặm','Một vị thuốc quý có nguy cơ bị mua vét; bệnh nhân trước mắt cần được chăm sóc kịp thời.',3,'trade',3],
    ['yd32','Độc chứng trong dinh','Một người có vai vế cao trong triều nghi bị hạ độc, còn bạn bị yêu cầu giữ kín mọi chuyện.',5,'court',4],
    ['yd33','Lệnh giấu dịch','Quan phủ muốn báo rằng không có dịch để giữ yên lòng dân, nhưng người bệnh tiếp tục tăng.',5,'outbreak',4],
    ['yd34','Mật phương Thái y viện','Một phương thuốc cổ được đưa ra trước hội đồng thái y, kèm lời yêu cầu chữa thử trên bệnh nhân.',5,'mentor',4],
    ['yd35','Dịch bệnh trở lại','Vùng đất từng thoát dịch nay có người phát bệnh lần nữa. Một số lời hứa cũ bị nhắc lại.',5,'outbreak',4],
    ['yd36','Ngày truyền y bát','Một người học trò xin nhận lại y thư và kế tục cách chữa bệnh của bạn khi một ca khó xuất hiện.',2,'mentor',4]
  ].map(([id,title,desc,severity,kind,minRank]) => ({id,title,desc,severity,kind,minRank}));

  const MEDICAL_OPTIONS = {
    poor: ['Chữa miễn phí cho người khốn khó','Thu phí vừa đủ mua thuốc','Khám kỹ và tìm căn nguyên','Mời thầy thuốc khác cùng hội chẩn'],
    injury: ['Cứu chữa ngay không lấy công','Thu phí điều trị và chăm sóc','Khám kỹ, ưu tiên xử lý nguy cơ','Xin thêm người hỗ trợ cứu chữa'],
    rich: ['Đối xử như mọi người bệnh, không thu phí','Nhận khoản thù lao được đề nghị','Tìm hiểu kỹ nguyên nhân trước khi chữa','Mời danh y cùng đánh giá bệnh trạng'],
    mystery: ['Chữa theo kiến thức đã học, không thu tiền','Thu phí khám và chữa trị','Điều tra dấu vết để xác định nguyên nhân','Viết thư xin ý kiến thầy thuốc giỏi'],
    fraud: ['Cứu người bệnh miễn phí trước','Nhận thù lao khám bệnh','Kiểm tra nguồn dược liệu khả nghi','Trình sự việc với quan phủ và y hội'],
    outbreak: ['Mở cửa y quán cứu giúp miễn phí','Thu phí hợp lý để duy trì thuốc men','Khảo sát nguồn nước và điều kiện sống','Báo quan phủ xin trợ giúp dược liệu'],
    mentor: ['Giữ y đức, trực tiếp chữa miễn phí','Nhận công chữa trị hợp lý','Đọc y thư và kiểm tra bệnh trạng kỹ','Mời bậc tiền bối cùng luận phương'],
    trade: ['Dùng thuốc dự trữ cứu người miễn phí','Thu phí mua nguồn thuốc mới','Kiểm tra chất lượng và xuất xứ thuốc','Nhờ thương hội tìm nguồn cung khác'],
    court: ['Giữ y đức, ưu tiên cứu người','Nhận phí chữa trị từ gia quyến','Chẩn xét thận trọng và lưu hồ sơ','Mời hội đồng y gia cùng làm chứng']
  };

  const FARM_EVENT_GROUPS = {
    cultivation: [
      ['Mạ non vàng lá','Lúa vừa bén rễ đã ngả vàng. Người già cho rằng đất thiếu dưỡng chất.'],
      ['Giống lúa lạ','Một lão nông giới thiệu giống lúa năng suất cao nhưng chưa được thử trong vùng.'],
      ['Bờ ruộng sụt lở','Sau trận mưa lớn, bờ giữ nước nứt toác ngay trước vụ cấy.'],
      ['Ruộng bạc màu','Ruộng trồng liên tục nhiều năm cho sản lượng thấp hơn trước.'],
      ['Mùa gặt thiếu người','Đến kỳ thu hoạch, người làm đồng loạt xin nghỉ vì hội làng.'],
      ['Trâu cày phát bệnh','Con trâu khỏe nhất điền trang bỗng bỏ ăn trước ngày xuống giống.'],
      ['Cánh đồng lúa nếp','Một người quen gợi ý chuyển một phần ruộng sang lúa nếp giá cao.'],
      ['Nước mương đục ngầu','Nguồn nước tưới từ thượng nguồn bị bùn lấp, lúa non có nguy cơ chết.'],
      ['Lúa chín sớm','Nắng ấm bất thường khiến ruộng lúa chín trước ngày dự tính.'],
      ['Hạt giống bị tráo','Bao giống mới mua có lẫn hạt lép, người bán khẳng định mình vô can.'],
      ['Cánh đồng bị ngập úng','Mưa dầm kéo dài khiến đất không thoát nước, cây bắt đầu thối rễ.'],
      ['Học cách luân canh','Một người từng đi xa truyền lại cách trồng đậu để dưỡng đất.']
    ],
    disaster: [
      ['Năm đại hạn','Hạn hán nhiều tháng khiến dân làng đến xin thóc từ kho điền trang.'],
      ['Lũ cuốn đồng sâu','Nước sông dâng nhanh, những thửa ruộng thấp có nguy cơ mất trắng.'],
      ['Châu chấu kéo đến','Đàn châu chấu đen trời đang tràn qua những cánh đồng sát làng.'],
      ['Dịch sâu thân lúa','Sâu bệnh xuất hiện trên diện rộng và đang lây sang ruộng bên cạnh.'],
      ['Cơn bão cuối thu','Một cơn bão lớn ập đến khi thóc vẫn còn chất ngoài sân phơi.'],
      ['Chuột khoét vách kho','Dấu răng chuột xuất hiện trên các bao thóc vừa nhập kho.'],
      ['Rét hại đầu xuân','Không khí lạnh kéo dài khiến nhiều cây mới trồng không thể lớn.'],
      ['Mưa đá bất thường','Mưa đá khiến mái kho bị thủng, mạ non bị dập nát.'],
      ['Nắng cháy trên đồi','Vườn dược liệu gần đồi thiếu nước, lá cây cháy mép.'],
      ['Nguồn nước cạn','Giếng làng hạ thấp, dân và chủ ruộng tranh nhau lấy nước.'],
      ['Đập đất sắp vỡ','Mạch nước rò qua thân đập, người canh gác báo nguy giữa đêm.'],
      ['Hậu họa sau bão','Thóc ướt, nấm mốc và bệnh đường ruột đe dọa cả làng.']
    ],
    land: [
      ['Tranh chấp bờ ruộng','Hai nhà đưa ra giấy tờ trái ngược về một dải đất sát mương.'],
      ['Giấy bán đất thất lạc','Khế ước mua ruộng biến mất khi người bán qua đời.'],
      ['Đất hoang ven rừng','Một khoảng đất mới lộ ra có thể khai khẩn nhưng xa nguồn nước.'],
      ['Địa chủ muốn mua gấp','Chủ điền trang bên cạnh ngỏ ý mua lại thửa đất tốt của bạn.'],
      ['Con đường xuyên đồng','Làng muốn mở đường đi qua mảnh đất đang canh tác.'],
      ['Mồ mả trên đất mới','Trong lúc khai hoang, người làm phát hiện ngôi mộ cũ.'],
      ['Ruộng thế chấp','Một nông hộ có nguy cơ mất đất vì khoản nợ quá hạn.'],
      ['Bản đồ địa bạ mới','Phủ huyện cử người đo đạc lại toàn bộ ruộng trong vùng.'],
      ['Mương nước qua đất người','Muốn dẫn nước đến ruộng bạn phải đi qua đất của hàng xóm.'],
      ['Đất bãi sông màu mỡ','Phù sa bồi thêm bãi đất, quyền khai thác vẫn còn tranh cãi.'],
      ['Lời mời lập trang trại','Một nhóm nông hộ muốn góp ruộng làm chung một điền trang.'],
      ['Kẻ giả mạo khế ước','Có người đưa ra khế ước lạ đòi quyền sở hữu một thửa ruộng.']
    ],
    tenant: [
      ['Tá điền xin giảm tô','Nhiều hộ liên tiếp thất mùa, xin được nộp ít thóc hơn.'],
      ['Người làm bỏ ruộng','Một gia đình tá điền âm thầm chuyển đến vùng khác tìm kế sinh nhai.'],
      ['Quản gia biển thủ','Sổ sách kho thóc có con số không khớp với số đã thu.'],
      ['Tranh cãi tiền công','Nhóm thợ gặt khẳng định tiền công đã hứa cao hơn ghi trong sổ.'],
      ['Tá điền cưới vợ','Một người làm xin ứng trước lương để lo hôn sự.'],
      ['Con tá điền hiếu học','Một đứa trẻ trong điền trang muốn xin học chữ thay vì đi gặt.'],
      ['Người làm gặp tai nạn','Một tá điền bị thương chân ngay giữa mùa vụ bận rộn.'],
      ['Tá điền bị vu oan','Có người tố một tá điền trộm thóc mà không đưa ra chứng cứ.'],
      ['Bếp ăn ngày mùa','Nhân công đề nghị mở bếp ăn chung trong những ngày gặt.'],
      ['Họp làng bàn thuế','Hương chức yêu cầu mọi chủ ruộng góp ý về sưu thuế mới.'],
      ['Kẻ kích động ngoài đồng','Tin đồn về thu tô bất công khiến các tá điền xôn xao.'],
      ['Người cũ quay về','Một tá điền từng rời đi xin quay lại làm việc trong trang trại.']
    ],
    market: [
      ['Thương nhân ép giá thóc','Một đoàn lái buôn đề nghị mua cả kho với giá thấp.'],
      ['Thóc tăng giá đột ngột','Tin thất mùa ở huyện bên khiến giá lương thực tăng nhanh.'],
      ['Quan phủ trưng lương','Huyện lệnh ra thông báo cần thóc để nuôi quân và cứu tế.'],
      ['Hợp đồng cung lương','Một thương hội muốn đặt mua lương thực đều đặn suốt ba năm.'],
      ['Kho thóc bị ẩm','Mái ngói dột làm vài bao thóc có dấu hiệu lên mốc.'],
      ['Đò chở thóc mắc cạn','Chuyến thóc bán cho huyện bên bị kẹt giữa dòng nước cạn.'],
      ['Đồng tiền mất giá','Giá vật tư và nhân công cùng tăng khiến lợi nhuận vụ tới giảm.'],
      ['Vay vốn mở rộng','Một chủ hiệu bạc đề nghị cho bạn vay để mở thêm ruộng.'],
      ['Người mua không trả tiền','Khách mua chịu đã quá hạn mà vẫn chưa thanh toán.'],
      ['Chợ lúa mới mở','Quan phủ vừa cho phép mở chợ nông sản ở cửa huyện.'],
      ['Thương đoàn vượt biên','Một thương đoàn muốn mua nông sản với giá rất cao nhưng rủi ro lớn.'],
      ['Sổ thuế bị ghi sai','Viên lại tính thuế cao hơn diện tích bạn đang sở hữu.']
    ],
    medicine: [
      ['Vườn đương quy đầu tiên','Một lang y gợi ý trồng dược liệu cần chăm sóc kỹ nhưng giá cao.'],
      ['Hạt thuốc quý','Người đi rừng mang về giống cây thuốc chưa ai trồng trong vùng.'],
      ['Y quán thiếu thuốc','Y quán trong huyện cần gấp dược liệu cho bệnh nhân.'],
      ['Thu hái sai mùa','Người làm hái dược liệu quá sớm, dược tính chưa đủ.'],
      ['Thảo dược bị lẫn','Một lô cây thuốc bị trộn lẫn với loài có hình dáng tương tự.'],
      ['Lang y muốn hợp tác','Một danh y đề nghị hướng dẫn trồng thuốc đổi lấy quyền mua ưu tiên.'],
      ['Vườn thuốc gặp sương muối','Mầm thuốc mới lên bị hỏng do thời tiết lạnh bất thường.'],
      ['Giá thuốc tăng vọt','Tin dịch bệnh ở vùng khác làm thương nhân tranh mua thuốc.'],
      ['Kho thuốc có mọt','Các túi dược liệu cất lâu bắt đầu có mọt và ẩm mốc.'],
      ['Người học hái thuốc','Một thanh niên xin vào vườn thuốc học nghề.'],
      ['Thuốc quý cần bóng râm','Một giống cây thuốc không chịu được ánh nắng trực tiếp.'],
      ['Dược điền được tiến cử','Y quan địa phương muốn khảo sát vườn thuốc để ký hợp đồng.']
    ]
  };
  const FARM_EVENTS = Object.entries(FARM_EVENT_GROUPS).flatMap(([kind, rows], group) =>
    rows.map(([title, desc], index) => ({ id:'n'+String(group*12+index+1).padStart(2,'0'), kind, title, desc })));
  const FARM_CHOICES = {
    cultivation:['Nhờ người giàu kinh nghiệm hướng dẫn','Tự xử lý thận trọng','Huy động nhân công giải quyết gấp','Thử kỹ thuật hoặc giống mới','Bàn bạc với các hộ ruộng lân cận','Đánh cược làm thật lớn'],
    disaster:['Mở kho và giúp dân gặp nạn','Giữ lương bảo toàn gia đình','Thu tiền cao khi cứu trợ','Huy động đào mương, sửa đập','Xin quan phủ cùng ứng cứu','Liều giữ nguyên sản lượng'],
    land:['Giải quyết công bằng theo khế ước','Hoãn quyết định để tra xét','Dùng tiền và thế lực giành phần hơn','Đo đạc, cải tạo và khảo sát lại','Thương lượng chia lợi với láng giềng','Mạo hiểm nhận toàn bộ quyền lợi'],
    tenant:['Thông cảm, giảm gánh cho người làm','Đối chiếu sổ sách trước khi quyết','Áp kỷ luật nghiêm khắc','Cải thiện công cụ và điều kiện làm việc','Mời các bên hòa giải','Đổi quản gia và tổ chức lại nhân sự'],
    market:['Giữ giá phải chăng, hỗ trợ người nghèo','Tích trữ chờ thị trường ổn định','Đẩy giá để kiếm lời nhanh','Đầu tư kho và phương tiện vận chuyển','Ký thỏa thuận dài hạn','Đầu cơ tất tay theo tin đồn'],
    medicine:['Cung cấp thuốc giá phải chăng cho y quán','Thử nghiệm, kiểm nghiệm cẩn thận','Bán hết cho người trả giá cao','Đầu tư giống và vườn dược liệu','Hợp tác cùng y sĩ, lang y','Đánh cược vào giống thuốc quý']
  };
  const FARM_CROP = {
    rice:{name:'Lúa',seed:75,yield:22,quarters:2,soil:5},
    corn:{name:'Ngô',seed:55,yield:17,quarters:2,soil:4},
    bean:{name:'Đậu',seed:65,yield:13,quarters:1,soil:-3},
    vegetable:{name:'Rau',seed:55,yield:10,quarters:1,soil:3},
    herb:{name:'Dược liệu',seed:120,yield:9,quarters:3,soil:6}
  };
  function createDefaultFarm() {
    return { land:0, rented:0, leased:0, grain:8, herbs:0, soil:76, irrigation:0,
      storage:80, workers:0, loyalty:55, tenancy:35, technique:0, debt:0,
      market:32, weather:'Ôn hòa', fields:[], seen:[], pending:[], completed:0,
      examined:0, history:[], lastEventTurn:-1, freshLand:0 };
  }
  function sanitizeFarm(raw) {
    const result=createDefaultFarm();
    if (!raw || typeof raw !== 'object') return result;
    const bounds={land:999,rented:999,leased:999,grain:1000000,herbs:1000000,
      soil:100,irrigation:8,storage:1000000,workers:999,loyalty:100,
      tenancy:50,technique:10,debt:100000000,market:10000,completed:10000,
      examined:10000,freshLand:999};
    for (const [key,max] of Object.entries(bounds)) if (Number.isFinite(raw[key]))
      result[key]=Math.max(0,Math.min(max,raw[key]));
    result.land=Math.floor(result.land);result.rented=Math.floor(result.rented);
    result.leased=Math.min(result.land,Math.floor(result.leased));
    result.workers=Math.floor(result.workers);result.storage=Math.max(80,Math.floor(result.storage));
    result.irrigation=Math.floor(result.irrigation);result.technique=Math.floor(result.technique);
    result.tenancy=[20,35,50].includes(raw.tenancy)?raw.tenancy:35;
    result.weather=['Ôn hòa','Hạn hán','Mưa lớn','Được mùa'].includes(raw.weather)?raw.weather:'Ôn hòa';
    result.lastEventTurn=Number.isInteger(raw.lastEventTurn)?raw.lastEventTurn:-1;
    result.fields=Array.isArray(raw.fields)?raw.fields.filter(f=>f&&FARM_CROP[f.crop]
      &&Number.isFinite(f.area)&&f.area>0&&f.area<=999&&Number.isFinite(f.dueTurn)).slice(0,300):[];
    result.seen=Array.isArray(raw.seen)?[...new Set(raw.seen.filter(id=>FARM_EVENTS.some(e=>e.id===id)))].slice(0,72):[];
    result.pending=Array.isArray(raw.pending)?raw.pending.filter(p=>p&&FARM_EVENTS.some(e=>e.id===p.id)
      &&[1,2].includes(p.stage)&&Number.isFinite(p.dueTurn)&&Number.isInteger(p.choice)&&p.choice>=0&&p.choice<6).slice(0,200):[];
    result.history=Array.isArray(raw.history)?raw.history.filter(h=>h&&typeof h==='object').slice(-100):[];
    return result;
  }
  const farmClamp=(v,lo=0,hi=100)=>Math.max(lo,Math.min(hi,v));
  const farmFree=()=>Math.max(0,state.farm.land+state.farm.rented-state.farm.leased-
    state.farm.fields.reduce((sum,p)=>sum+p.area,0));
  const farmLandPrice=()=>1800+state.farm.land*170;
  function farmApply(effect) {
    const f=state.farm;
    for(const k of ['grain','herbs','soil','loyalty','debt'])
      if(Number.isFinite(effect[k]))f[k]=Math.max(0,f[k]+effect[k]);
    f.soil=farmClamp(f.soil);f.loyalty=farmClamp(f.loyalty);
    for(const k of ['int','vir','fam','hap','hp'])
      if(Number.isFinite(effect[k]))state[k]=farmClamp(state[k]+effect[k]);
    if(Number.isFinite(effect.money))state.money=Math.max(0,Math.round(state.money+effect.money));
    if(Number.isFinite(effect.technique))f.technique=farmClamp(f.technique+effect.technique,0,10);
  }
  function farmQuarter() {
    if(!state||state.career!=='nong')return;
    const f=state.farm,r=Math.random();
    f.weather=r<.11?'Hạn hán':r<.22?'Mưa lớn':r<.38?'Được mùa':'Ôn hòa';
    f.market=Math.max(20,Math.min(75,Math.round(32+(Math.random()-.5)*18+
      (f.weather==='Hạn hán'?14:f.weather==='Được mùa'?-6:0))));
    const expense=f.workers*110+f.rented*65+(state.stepInYear===0?f.land*70:0);
    if(state.money>=expense)state.money-=expense;
    else {f.debt+=expense-state.money;state.money=0;
      addLog('⚠️ Thiếu tiền trả công, tô và thuế; điền trang ghi thêm nợ.','risk');}
    if(f.leased){state.money+=Math.round(f.leased*85*f.tenancy/35);
      f.loyalty=farmClamp(f.loyalty+(f.tenancy===50?-1.5:f.tenancy===20?.8:0));}
    if(f.debt>0)f.debt=Math.round(f.debt*1.015);
    const spoiled=Math.floor(f.grain*(.006+Math.random()*.012));
    if(spoiled>0){f.grain-=spoiled;addLog('🐭 Kho lương hao hụt '+spoiled+' thạch.','risk');}
    f.soil=farmClamp(f.soil+1.2);
    const ripe=f.fields.filter(x=>x.dueTurn<=state.lifetimeTurns);
    f.fields=f.fields.filter(x=>x.dueTurn>state.lifetimeTurns);
    for(const p of ripe){
      const crop=FARM_CROP[p.crop];
      const weather=f.weather==='Hạn hán'?.52:f.weather==='Mưa lớn'?.72:f.weather==='Được mùa'?1.20:1;
      const produced=Math.max(1,Math.floor(p.area*crop.yield*f.soil/100*weather*
        (1+f.irrigation*.075+Math.min(f.workers,12)*.035)*(1+f.technique*.065)));
      const tax=Math.floor(produced*(f.rented?.09:.06)),received=produced-tax;
      if(p.crop==='herb')f.herbs+=received;
      else {const saved=Math.min(received,Math.max(0,f.storage-f.grain));
        f.grain+=saved;if(received>saved)state.money+=Math.round((received-saved)*f.market*.7);}
      f.soil=farmClamp(f.soil-crop.soil*p.area/Math.max(1,f.land+f.rented));
      addLog('🌾 Thu hoạch '+crop.name+': '+produced+' đơn vị, nộp tô/thuế '+tax+
        ', thu ròng '+received+'.','lucky');
    }
  }
  const medicalClamp = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x));
  const MEDICAL_CLINIC_COSTS = [2500, 9000, 35000];
  const MEDICAL_CLINIC_INCOME = [0, 300, 1000, 2800];
  function medicalSuccessRate(event, strategy) {
    const approachBonus = [0.02, 0, 0.13, 0.17][strategy];
    const clinicBonus = 0.025 * state.medical.clinic;
    return medicalClamp(0.50 + state.medical.skill * 0.0035 +
      state.int * 0.0015 + approachBonus + clinicBonus -
      event.severity * 0.08, 0.10, 0.95);
  }

  function medicalApproachCost(event, strategy) {
    const severity = event.severity;
    return [80 * severity, 0, 65 * severity, 110 * severity][strategy];
  }

  function medicalCaseOutcome(event, strategy) {
    const med = state.medical;
    const cost = medicalApproachCost(event, strategy);
    if (state.money < cost) return;
    const successRate = medicalSuccessRate(event, strategy);
    state.money -= cost;
    const success = Math.random() < successRate;
    const fee = Math.round(event.severity * 150 * (success ? 1 : 0.25));
    if (strategy === 1) state.money += fee;
    if (strategy === 0) med.free++;
    if (success) {
      med.saved++;
      state.fam = medicalClamp(state.fam + 1.2 + (event.severity >= 4 ? 0.8 : 0));
      state.vir = medicalClamp(state.vir + (strategy === 0 ? 3 : strategy === 1 ? 0.2 : 1.3));
      state.hap = medicalClamp(state.hap + 0.8);
    } else {
      med.failed++;
      state.fam = medicalClamp(state.fam - (strategy === 1 ? 2.6 : 1.3));
      state.hap = medicalClamp(state.hap - 1.5);
      if (strategy === 1) state.vir = medicalClamp(state.vir - 0.5);
    }
    med.skill = medicalClamp(med.skill + (success ? 1.3 : 0.65) + (strategy === 2 ? 0.8 : 0));
    if (strategy === 2) state.int = medicalClamp(state.int + 0.6);
    if (!med.seen.includes(event.id)) med.seen.push(event.id);
    med.examined++;
    med.history.push({
      id:event.id+halfYearDutyTag('medical'), title:event.title, age:state.age,
      choice:strategy, choiceLabel:MEDICAL_OPTIONS[event.kind][strategy], success
    });
    if (med.history.length > 60) med.history.shift();
    medicalMiniPending={lifeId:state.lifeRecordId,period:halfYearDutyTag('medical'),
      careerId:'y',rank:state.rankIdx,eventId:event.id};
    addLog('🩺 ' + event.title + ' — ' + MEDICAL_OPTIONS[event.kind][strategy] + '. ' +
      (success ? 'Cứu chữa thành công' : 'Kết quả không như mong đợi') +
      ' · Y Thuật ' + med.skill.toFixed(1) + ' · Đã cứu ' + med.saved + '/' + med.examined + ' người.',
      success ? 'lucky' : 'risk');
    renderUI();
    showModal(success ? '🩺 Cứu Chữa Thành Công' : '🩺 Điều Trị Chưa Thành Công',
      (success ? 'Bệnh nhân đã qua cơn nguy kịch.' : 'Nỗ lực điều trị chưa mang lại kết quả mong muốn.') +
      '\n\nNgười được cứu: ' + med.saved + '/' + med.examined +
      '\nY Thuật: ' + med.skill.toFixed(1) + '/100',
      [{text:'Tiếp tục Kỳ Y Án',fn:()=>window.openThatNghe('medical-case')}],null);
  }
  const NGHE_SPECS = [
    {id:'ca',name:'Ca nghệ',emoji:'🎤',desc:'Giọng hát, hơi thở, ca từ và lối hát dân gian.'},
    {id:'vu',name:'Vũ nghệ',emoji:'💃',desc:'Vũ khúc, nhịp bước, quạt lụa và biểu cảm.'},
    {id:'nhac',name:'Nhạc nghệ',emoji:'🎻',desc:'Cầm, sáo, đàn, hòa âm và sáng tác.'},
    {id:'dien',name:'Diễn nghệ',emoji:'🎭',desc:'Tuồng tích, kể chuyện, hóa trang và sân khấu.'}
  ];
  const NGHE_BRANCHES = {
    giangho:{name:'Danh Nghệ Giang Hồ',titles:['Danh Nghệ Thiên Hạ','Thiên Hạ Đệ Nhất Nghệ'],pay:[3250,6500],desc:'Tự do lưu diễn, nhận bảo trợ và truyền dạy, nhưng thu nhập thất thường.'},
    giaophuong:{name:'Giáo Phường',titles:['Giáo Phường Phó','Giáo Phường Chủ'],pay:[2750,5500],desc:'Mở đoàn, tuyển nghệ nhân, trả công và ký hợp đồng biểu diễn.'}
  };
  const NGHE_BASE_RANKS = [
    {title:'Học Đồ Nghệ Phường',pay:50,age:15,skill:0,renown:0,shows:0,grade:10},
    {title:'Nghệ Công',pay:150,age:16,skill:18,renown:5,shows:6,grade:10},
    {title:'Nghệ Nhân',pay:400,age:18,skill:35,renown:15,shows:16,grade:10},
    {title:'Trụ Cột Đoàn Hát',pay:900,age:20,skill:52,renown:30,shows:30,grade:10},
    {title:'Danh Nghệ Châu Phủ',pay:1900,age:23,skill:68,renown:48,shows:50,grade:10},
    {title:'Danh Nghệ Chờ Phân Nhánh',pay:0,age:26,skill:80,renown:65,shows:75,grade:10},
    {title:'Đại Nghệ Sư',pay:0,age:30,skill:92,renown:82,shows:110,grade:10}
  ];
  CAREER_TRACKS.nghe={name:'Nghệ Đạo',ranks:NGHE_BASE_RANKS};
  function getNgheTrack() {
    const branch=NGHE_BRANCHES[state?.nghe?.branch];
    const ranks=NGHE_BASE_RANKS.map((r,i)=>i>=5&&branch
      ?{...r,title:branch.titles[i-5],pay:branch.pay[i-5]}:r);
    return {name:'Nghệ Đạo · '+(branch?.name||'Bốn Môn Nghệ'),ranks};
  }
  const NGHE_EVENT_GROUPS = [
    {kind:'stage',label:'Sân khấu',items:[
      ['Tiếng Hát Giữa Chợ Xuân','Một lão hát xẩm nhường chỗ diễn, đám đông chờ xem tài nghệ của bạn.','khúc hát chợ xuân',0,1],
      ['Đêm Trăng Trên Bến Nước','Ngư dân muốn bạn diễn để tiễn đoàn thuyền ra khơi giữa trời nổi gió.','buổi diễn bến nước',0,2],
      ['Tấm Phông Sân Khấu Rách','Mưa tạt làm rách màn diễn ngay trước khi khách vào cửa.','tấm phông rách',0,2],
      ['Màn Mở Đầu Hội Đình','Quan viên hội đình yêu cầu tiết mục mở màn giữ đúng lễ nghi.','lễ hội đình',1,2],
      ['Màn Diễn Thay Người Ốm','Trụ cột đoàn hát bỗng lên cơn sốt; bạn được đề nghị nhận vai chính.','vai diễn thay người ốm',2,3],
      ['Buổi Diễn Không Bán Được Vé','Đoàn hát đối diện dãy ghế trống dù đã chuẩn bị công phu.','đêm diễn vắng khách',3,3]
    ]},
    {kind:'mentor',label:'Sư môn',items:[
      ['Người Thầy Bên Cây Đàn Cũ','Một nghệ sư về già chỉ cách sửa nhịp nhưng đòi bạn kiên nhẫn học lại từ đầu.','lời dạy sư phụ',0,2],
      ['Bản Nhạc Chưa Trọn','Bạn tìm được trang nhạc thất lạc của một tác phẩm đang dở dang.','bản nhạc dở dang',0,2],
      ['Học Trò Giấu Sổ Luyện','Học trò cùng phường giấu lỗi trước buổi khảo nghệ, xin bạn đừng nói ra.','sổ tập giấu kín',1,2],
      ['Đệ Tử Muốn Đổi Môn','Một tài năng trẻ muốn bỏ lối cũ để theo một phương pháp sáng tạo mới.','ước nguyện đổi môn',2,3],
      ['Lời Hẹn Trước Bàn Thờ Tổ','Lão nghệ sư trao chiếc trâm biểu diễn và dặn giữ đạo nghề.','lời thề trước tổ nghề',3,4],
      ['Tranh Luận Về Lối Hát Xưa','Hai phái tranh cãi nên giữ đúng giai điệu cổ hay chỉnh cho người trẻ.','cuộc tranh luận cổ kim',4,4]
    ]},
    {kind:'patron',label:'Quý nhân',items:[
      ['Đồng Tiền Của Người Bán Rau','Người bán rau nghèo mang cả túi tiền nhỏ tới xin nghe một bài hát.','lời hẹn với người nghèo',0,1],
      ['Thương Gia Mời Diễn Kín','Chủ hiệu lụa hứa trả hậu nếu chỉ diễn riêng cho khách quý.','hợp đồng với thương gia',1,2],
      ['Bức Thư Từ Phủ Huyện','Một phủ quan gửi thiếp mời, yêu cầu chương trình biểu diễn mang tiếng tốt cho địa phương.','thiếp mời phủ huyện',2,3],
      ['Đại Tiệc Nhà Phú Hộ','Giữa bữa yến, khách quyền quý bất ngờ đề nghị đổi tiết mục đã tập.','đại tiệc phú hộ',3,3],
      ['Lời Hứa Của Phu Nhân','Phu nhân gia đình danh giá ngỏ ý bảo trợ bạn lâu dài nếu tuân nội quy nghiêm ngặt.','lời bảo trợ của phu nhân',4,4],
      ['Người Đặt Hàng Giấu Tên','Một khách lạ trả trước tiền thuê đoàn, không chịu tiết lộ danh tính.','khách giấu tên',4,5]
    ]},
    {kind:'rival',label:'Danh tiếng',items:[
      ['Nghệ Công Cướp Màn Diễn','Một nghệ công chen ngang đúng đoạn cao trào khiến khán giả chia phe.','màn tranh tài',0,2],
      ['Lời Chê Trên Tờ Bích Báo','Một người am hiểu nhạc lý viết lời phê bình gay gắt trước cổng phường.','bài bích báo',1,2],
      ['Điệu Múa Bị Nhận Vơ','Đối thủ tuyên bố điệu múa do chính họ nghĩ ra và mời công chứng.','điệu múa bị nhận vơ',2,3],
      ['Cuộc Tỉ Thí Dưới Mưa','Hai đoàn tranh suất diễn trong hội lớn khi sân khấu còn ướt.','cuộc tỉ thí dưới mưa',3,4],
      ['Danh Nghệ Đòi Song Diễn','Một danh nghệ nổi tiếng đề nghị so tài công khai, kẻ thua phải lui khỏi hội.','cuộc song diễn',4,5],
      ['Tờ Đơn Tố Đạo Nhạc','Một tác phẩm của bạn bị cáo buộc giống điệu nhạc của phường khác.','lá đơn đạo nhạc',4,5]
    ]},
    {kind:'troupe',label:'Đoàn hát',items:[
      ['Tay Trống Xin Tiền Thuốc','Người giữ nhịp chính cần tiền chăm mẹ bệnh đúng mùa diễn.','tiền thuốc cho tay trống',0,2],
      ['Đèn Lồng Cháy Giữa Buổi Diễn','Ngọn đèn rơi gần màn vải, cả đoàn đứng trước nguy cơ hỏa hoạn.','ngọn đèn cháy',1,3],
      ['Người May Y Phục Đòi Công','Thợ may bảo rằng trang phục mới tốn nhiều ngày công hơn thỏa thuận.','tiền công thợ may',2,3],
      ['Chuyến Diễn Thiếu Nhạc Công','Hai nhạc công bỏ đi giữa đường vì bất đồng tiền thưởng.','chuyến diễn thiếu người',3,3],
      ['Quản Đoàn Giấu Tiền Vé','Sổ thu buổi diễn có khoản bị xóa, quản đoàn đưa lời giải thích mập mờ.','sổ tiền vé',4,4],
      ['Đại Hội Phường Hát','Nhiều đoàn hội họp quyết định giá vé, chia suất và cứu trợ nghệ nhân già.','đại hội phường hát',4,4]
    ]},
    {kind:'journey',label:'Lưu diễn',items:[
      ['Gánh Hát Qua Đèo Sương','Đường núi bị lở, hòm nhạc cụ không thể đi theo lối cũ.','chuyến qua đèo',0,2],
      ['Khán Giả Miền Biên Viễn','Một trấn xa mời biểu diễn nhưng phong tục khác với nơi bạn sinh trưởng.','khách miền biên',1,3],
      ['Thuyền Chở Đàn Gặp Bão','Đoàn diễn phải lựa chọn giữa cứu đàn quý và giữ an toàn cho người.','chuyến đò gặp bão',2,4],
      ['Đêm Hát Trong Mùa Đói','Dân làng đói kém chỉ xin một đêm vui, chẳng đủ tiền trả công.','đêm diễn mùa đói',3,4],
      ['Lời Mời Từ Vùng Loạn','Người đứng đầu vùng binh biến muốn thuê đoàn để an dân.','lời mời vùng loạn',4,5],
      ['Tiếng Đàn Vượt Ba Châu','Tin về tài nghệ của bạn đến ba châu, cùng lúc nhiều chủ hội gửi thư mời.','chuyến lưu diễn ba châu',5,5]
    ]},
    {kind:'heart',label:'Tình người',items:[
      ['Khán Giả Nhí Ngồi Cuối Sân','Một đứa trẻ nghèo lén nghe nhạc ngoài hàng rào, ánh mắt đầy mong mỏi.','đứa trẻ nghe nhạc',0,1],
      ['Người Cũ Giữa Đám Đông','Bạn bắt gặp người quen thời thơ ấu đến nghe nhưng chưa dám nhận mặt.','cuộc gặp người xưa',1,2],
      ['Khúc Ca Tặng Người Viễn Xứ','Người lữ khách xin bạn hát bài gợi nhớ quê nhà trước lúc đi xa.','khúc ca viễn xứ',2,2],
      ['Nghệ Nhân Mù Nghe Đàn','Một nghệ nhân không nhìn thấy ánh đèn góp ý chính xác từng nhịp khó.','nghệ nhân khiếm thị',3,3],
      ['Thư Cảm Tạ Của Người Bệnh','Một người từng nghe bạn diễn lúc đau yếu đã khỏi và gửi thư tri ân.','bức thư cảm tạ',4,3],
      ['Bản Diễn Cho Người Qua Đời','Gia đình nghệ sư quá cố mời bạn biểu diễn tưởng nhớ trước môn đồ.','khúc tưởng niệm',5,4]
    ]}
  ];
  // Giữ nguyên mã sự kiện cũ khi bỏ nhóm cung đình, để lịch sử trong bản lưu không bị lệch.
  const NGHE_EVENT_ORDER=['stage','mentor','patron','rival','troupe','court','journey','heart'];
  const NGHE_EVENTS = NGHE_EVENT_GROUPS.flatMap(group=>group.items.map((row,index)=>({
    id:'ng'+String(NGHE_EVENT_ORDER.indexOf(group.kind)*6+index+1).padStart(2,'0'),
    title:row[0],desc:row[1],kind:group.kind,focus:row[2],minRank:row[3],difficulty:row[4],theme:group.label
      })),null);
  const NGHE_SCENE_ART = {
    stage:'nghe-san-khau',mentor:'nghe-thay-day',patron:'nghe-bao-tro',rival:'nghe-doi-thu',
    troupe:'nghe-ganh-hat',journey:'nghe-luu-dien',heart:'nghe-tinh-duyen'
  };
  if(NGHE_EVENTS.length!==42||new Set(NGHE_EVENTS.map(x=>x.id)).size!==42)throw Error('Nghệ Đạo phải có đủ 42 biến cố không thuộc cung đình');

  const NGHE_EVENT_CHOICES = [
    {name:'Giữ đúng bản gốc, tận tâm biểu diễn',rate:.08,vir:1.0,renown:1.0,skill:.9},
    {name:'Cách tân táo bạo để gây tiếng vang',rate:-.07,vir:-.3,renown:2.0,skill:1.5},
    {name:'Tập kỹ và bàn bạc công bằng cùng mọi người',rate:.17,vir:1.1,renown:.6,skill:1.8},
    {name:'Giảm quy mô, ưu tiên giữ an toàn và chữ tín',rate:.12,vir:1.5,renown:.2,skill:.6}
  ];
  function createNgheState(){return {spec:null,skill:0,renown:0,shows:0,failed:0,branch:null,
    seen:[],history:[],examined:0,injury:0,troupeFounded:false,crew:0,
    troupeFame:15,troupeLoyalty:65,quarterIncome:0};}
const ngheClamp=v=>Math.max(0,Math.min(100,v));
  function nghePerformanceChance(e,strategy,venue){
    const n=state.nghe;
    const bonus={main:.05,spontaneous:.03}[venue]||0;
    return Math.max(.12,Math.min(.95,.51+n.skill*.004+n.renown*.0009+
      NGHE_EVENT_CHOICES[strategy].rate+bonus-e.difficulty*.075-(n.injury?.25:0)));
  }
  function nghePlayEvent(e,venue,choice){
    const n=state.nghe,opt=NGHE_EVENT_CHOICES[choice];
    if(n.injury)return;
    const regularShow=venue==='main';
    n.examined++;
    const success=Math.random()<nghePerformanceChance(e,choice,venue);
    const payScale={main:1,spontaneous:1.3}[venue]||1;
    const reward=success?Math.round((120+state.rankIdx*120+e.difficulty*100)*payScale):Math.round(25*payScale);
    state.money+=reward;
    n.skill=ngheClamp(n.skill+opt.skill+(success?1.1:.4));
    n.renown=ngheClamp(n.renown+opt.renown+(success?1.8:-2.2));
    if(success){n.shows++;state.hap=ngheClamp(state.hap+1.1);if(n.troupeFounded)n.troupeFame=ngheClamp(n.troupeFame+2);}
    else{n.failed++;if(n.troupeFounded)n.troupeFame=ngheClamp(n.troupeFame-1);state.hap=ngheClamp(state.hap-1.1);if(choice===1&&Math.random()<.16){n.injury=2;state.hp=ngheClamp(state.hp-3);}}
    state.vir=ngheClamp(state.vir+opt.vir*(success?1:.6));
    if(state.bg.tier==='Quý tộc'&&Math.random()<.055){state.hap=ngheClamp(state.hap-1);addLog('📜 Trưởng bối trong gia tộc không ủng hộ đường nghệ, khiến lòng nặng trĩu.','risk');}
    if(!n.seen.includes(e.id))n.seen.push(e.id);
    n.history.push({id:e.id+(regularShow?halfYearDutyTag('art'):''),title:e.title,
      age:state.age,choice,success,venue,reward});n.history=n.history.slice(-100);
    if(regularShow)artMiniPending={lifeId:state.lifeRecordId,period:halfYearDutyTag('art'),
      careerId:'nghe',rank:state.rankIdx,eventId:e.id};
    addLog('🎭 '+e.title+' — '+opt.name+'. '+(success?'Buổi diễn thành công':'Buổi diễn chưa như ý')+
      ', nhận '+formatMoney(reward)+'.',success?'lucky':'risk');
    renderUI();showModal(success?'🎉 Tiếng Vỗ Tay':'🕯️ Phía Sau Sân Khấu',
      (success?'Khán giả ghi nhận công sức của bạn.':'Buổi diễn khó khăn hơn dự tính, đoàn cần rút kinh nghiệm.')+
      '\n\nTài Nghệ '+n.skill.toFixed(1)+' · Nghệ Danh '+n.renown.toFixed(1),[
        {text:regularShow?'Tiếp tục kỳ biểu diễn':'Ghi vào sổ Nghệ Danh',
          fn:()=>regularShow?window.openThatNghe('art-performance'):renderUI()}
      ],success?'nghe-tieng-vo-tay':'nghe-phia-sau-san-khau');
  }
  function ngheQuarter(){
    if(!state||state.career!=='nghe')return;
    const n=state.nghe;if(n.injury){n.injury--;if(!n.injury)addLog('🌿 Đã dưỡng thương xong, có thể trở lại sân khấu.','normal');}
    if(!n.troupeFounded)return;
    const payroll=130*n.crew;
    const audience=({
      'thái bình':1.05,'hưng thịnh':1.4,'mất mùa':.48,
      'dịch bệnh':.35,'biên chiến':.55,'tăng thuế':.75,'lũ lụt':.4
    })[state.world?.phase]||.8;
    const sales=Math.round(n.crew*(110+n.troupeFame*2)*audience);
    const paid=Math.min(state.money+sales,payroll);
    state.money=Math.max(0,state.money+sales-paid);
    n.quarterIncome=sales-paid;
    if(paid<payroll){n.troupeLoyalty=ngheClamp(n.troupeLoyalty-15);n.troupeFame=ngheClamp(n.troupeFame-3);
      addLog('⚠️ Giáo phường thiếu '+formatMoney(payroll-paid)+' lương, nghệ nhân bất bình.','risk');}
    else{n.troupeLoyalty=ngheClamp(n.troupeLoyalty+.5);if(n.crew>=3)n.troupeFame=ngheClamp(n.troupeFame+1);}
    if(n.crew&&n.troupeLoyalty<25&&Math.random()<.18){n.crew--;addLog('⚠️ Một nghệ nhân rời giáo phường vì lương bổng và tình nghĩa.','risk');}
    if(n.crew)addLog('🏮 Giáo phường thu '+formatMoney(sales)+' tiền vé, trả '+formatMoney(paid)+' tiền lương.','normal');
  }
return {farmQuarter,ngheQuarter,medicalCaseOutcome,MEDICAL_EVENTS,NGHE_EVENTS,nghePlayEvent};}
function runProfessionsQuarterTests(){
let tested=0,failures=[];const eq=(a,b,label)=>{tested++;if(JSON.stringify(a)!==JSON.stringify(b)&&failures.length<30)failures.push({label,a,b});},clone=x=>JSON.parse(JSON.stringify(x)),write=(s,t)=>s.log.unshift({age:s.age,text:t}),seed=n=>()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296;};
const fresh=()=>{let s=rollBirthData('C fixture');s.age=30;s.lifetimeTurns=100;s.stepInYear=0;s.money=100000;s.ap=2;s.log=[];candidate.initProfessions(s);return s;};
for(let n=1;n<=360;n++){let s=fresh();s.career='nong';Object.assign(s.farm,{land:n%21,rented:n%4,leased:0,soil:n%101,workers:n%15,irrigation:n%9,technique:n%11,debt:n%3?0:100,grain:n%2?10:1000,storage:80,tenancy:[20,35,50][n%3]});s.farm.leased=Math.min(s.farm.land,n%3);s.farm.fields=Object.keys(candidate.professionContext(s).data.FARM_CROP).map((crop,i)=>({crop,area:1+i,dueTurn:100+(n%2&&i%2?1:0)}));s.money=n%3?100000:0;s.stepInYear=n%4;let a=clone(s),b=clone(s);candidate.professionContext(a,write,seed(n)).farmQuarter();reference(b,seed(n)).farmQuarter();eq(a.farm,b.farm,'farm '+n);eq(a.money,b.money,'farm money '+n);eq(a.log,b.log,'farm log '+n);}
for(const phase of ['thái bình','hưng thịnh','mất mùa','dịch bệnh','biên chiến','tăng thuế','lũ lụt','unknown'])for(const crew of [0,1,3,6,20])for(const money of [0,10,10000])for(const loyalty of [0,24,25,100])for(const injury of [0,1,2]){let s=fresh();s.career='nghe';s.world.phase=phase;s.money=money;Object.assign(s.nghe,{crew,troupeFounded:true,troupeLoyalty:loyalty,injury,troupeFame:loyalty});let a=clone(s),b=clone(s);candidate.professionContext(a,write,()=>.01).ngheQuarter();reference(b,()=>.01).ngheQuarter();eq(a.nghe,b.nghe,'nghe '+[phase,crew,money,loyalty,injury]);eq(a.money,b.money,'nghe money');eq(a.log,b.log,'nghe log');}
{let sample=fresh(),data=candidate.professionContext(sample).data;for(const e of data.MEDICAL_EVENTS)for(let strategy=0;strategy<4;strategy++)for(const random of [.001,.999])for(const skill of [0,50,100]){let s=fresh();s.career='y';s.medical.rank=5;s.medical.skill=skill;s.int=skill;s.rankIdx=5;s.lifeRecordId=s.lifeId;let a=clone(s),b=clone(s);candidate.professionContext(a,write,()=>random).medicalCaseOutcome(e,strategy);reference(b,()=>random).medicalCaseOutcome(e,strategy);eq(a.medical,b.medical,'medical '+[e.id,strategy,random,skill]);for(const k of ['money','fam','vir','hap','int','log'])eq(a[k],b[k],'medical '+k);}
 for(const e of data.NGHE_EVENTS)for(let strategy=0;strategy<4;strategy++)for(const random of [.001,.999]){let s=fresh();s.career='nghe';s.nghe.rank=4;s.nghe.spec='ca';s.nghe.skill=60;s.nghe.renown=40;s.rankIdx=4;s.lifeRecordId=s.lifeId;let a=clone(s),b=clone(s);candidate.professionContext(a,write,()=>random).nghePlayEvent(e,'main',strategy);reference(b,()=>random).nghePlayEvent(e,'main',strategy);eq(a.nghe,b.nghe,'show '+[e.id,strategy,random]);for(const k of ['money','vir','hap','hp','log'])eq(a[k],b[k],'show '+k);}}

for(const career of ['y','nong','nghe']){let s=fresh();s.career=career;s.age=30;s.int=100;s.fam=100;s.money=10000000;s.nghe.branch=null;const q=candidate.professionContext(s,write);if(career==='nong'){candidate.professionAct(s,'farmAction',['rent'],write);s.ap=2;candidate.professionAct(s,'tryPromote',[],write);eq(s.farm.rank,1,'farm first promotion');eq(candidate.validProfessions(clone(s)),true,'farm JSON');}
 if(career==='y'){for(let n=0;n<9;n++){s.ap=0;candidate.professionAct(s,'medicalPractice',[],write,()=>.01);eq(!!s.professions.dialog,true,'medical dialog AP0');let cp=clone(s);eq(candidate.validProfessions(cp),true,'medical dialog JSON');candidate.professionResolve(cp,2,write,()=>.01);eq(!!cp.professions.practice,true,'medical practice resumes');let active={session:'fixture',run:0,appliedRun:0},source={};let start=candidate.acceptProfessionPractice(cp,active,{origin:'fixture',source,data:{type:'btps-thatnghe-start',session:'fixture'}},'fixture',source,write);eq(start?.allowed,true,'practice start');let message={type:'btps-thatnghe-result',session:'fixture',run:1,result:{careerId:career,rankIndex:0,stageScores:[100,100,100,100,100],score:100,passed:true,chapterTitle:'fixture',eventIds:[]}};eq(candidate.acceptProfessionPractice(cp,active,{origin:'wrong',source,data:message},'fixture',source,write),null,'bad origin');let result=candidate.acceptProfessionPractice(cp,active,{origin:'fixture',source,data:message},'fixture',source,write);eq(result?.score,100,'practice result');eq(candidate.acceptProfessionPractice(cp,active,{origin:'fixture',source,data:message},'fixture',source,write),null,'no replay');eq(cp.medical.saved,n+1,'one patient only');s=cp;if(n%3===2){candidate.professionAct(s,'medicalPractice',[],write,()=>.01);eq(s.professions.dialog,null,'three cases cap');s.lifetimeTurns+=2;}}s.ap=2;candidate.professionAct(s,'tryPromote',[],write);eq(s.medical.rank,1,'medical first promotion');}
 if(career==='nghe'){candidate.professionAct(s,'ngheChooseSpec',['nhac'],write);for(let n=0;n<6;n++){s.ap=0;candidate.professionAct(s,'ngheActivity',['main'],write,()=>.01);eq(!!s.professions.dialog,true,'art dialog AP0');let cp=clone(s);candidate.professionResolve(cp,2,write,()=>.01);eq(cp.nghe.shows,n+1,'one show only');eq(candidate.validProfessions(cp),true,'art JSON');s=cp;s.professions.practice=null;if(n%3===2){candidate.professionAct(s,'ngheActivity',['main'],write,()=>.01);eq(s.professions.dialog,null,'three shows cap');s.lifetimeTurns+=2;}}s.ap=2;candidate.professionAct(s,'tryPromote',[],write);eq(s.nghe.rank,1,'art first promotion');}
}
{let s=fresh();s.career='nghe';s.nghe.rank=4;s.nghe.spec='ca';Object.assign(s.nghe,{skill:100,renown:100,shows:200,branch:null});eq(candidate.professionContext(s).ngheCanPromote(5),false,'branch required');candidate.professionAct(s,'ngheChooseBranch',['giaophuong']);candidate.professionAct(s,'ngheActivity',['found']);s.ap=2;for(let i=0;i<3;i++){candidate.professionAct(s,'ngheActivity',['hire']);s.ap=2;}eq(candidate.professionContext(s).ngheCanPromote(5),true,'troupe3 gate');candidate.professionAct(s,'tryPromote');eq(s.nghe.rank,5,'troupe promoted');eq(candidate.professionContext(s).ngheCanPromote(6),false,'troupe6 fame gate');}

return {tested,failed:failures.length,failures};}

return {runProfessionsQuarterTests};})();results.push({suite:"professions-quarter",result:await suite.runProfessionsQuarterTests()});}
return results;}

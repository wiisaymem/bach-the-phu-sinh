import {siTuPayDeduct as scholarPayDeduct} from './office-quarter.js?v=6b5-office';
import {merchantLicense} from './merchant-quarter.js?v=6b3-merchant';
import {OFFICE_TRACKS,CAREER_TRACKS} from './dynasty-data.js?v=round3-final';
// 6B-2 / system 1. Source: original inline-8 read 2026-12-03.
// VERBATIM bodies: economy L9282-9311, household/budget/funeral L9378-9486,
// nextTurn career income L12547-12583; clinic L10703; nghe L11624-11636.
// REBUILD integration: explicit state/log/RNG; merchant=>thuong; per-career rank.
// 6B-3: merchant licenses are live; estate/workshop bases remain zero.
// Only approved merchant businesses added; no estate/shop-items or new professions.
// Those lifecycle integrations remain systems 2/3/4/6; see PARITY.
function formatMoney(van){
 van=Math.floor(van);
 if(van>=1000000)return (van/1000000).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng';
 if(van>=1000)return (van/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc';
 return van.toLocaleString('vi-VN')+' Văn';
}

  const ECONOMY_TIERS={
    'Mồ côi':{living:45,head:0,funeral:.5},
    'Bần hèn':{living:65,head:12,funeral:.7},
    'Bình dân':{living:95,head:22,funeral:1},
    'Trung lưu':{living:150,head:35,funeral:1.5},
    'Thượng lưu':{living:270,head:65,funeral:2.2},
    'Quý tộc':{living:450,head:95,funeral:3.5}
  };
  const ECONOMY_SHOP_LICENSE=[0,35,90,210,500];
  const FUNERAL_BASE={father:320,mother:320,spouse:400,companion:250,child:220,player:500};
  function createEconomy(){
    return {taxDebt:0,funeralDebt:0,livingMisses:0,last:null,
      history:[],paidTaxes:0,paidLiving:0,paidFunerals:0};
  }
  function sanitizeEconomy(raw){
    const e=createEconomy(),r=raw&&typeof raw==='object'?raw:{};
    const money=v=>Math.min(1e9,Math.max(0,Math.floor(Number(v)||0)));
    e.taxDebt=money(r.taxDebt);e.funeralDebt=money(r.funeralDebt);
    e.livingMisses=Math.min(999,Math.max(0,Math.floor(Number(r.livingMisses)||0)));
    e.paidTaxes=money(r.paidTaxes);e.paidLiving=money(r.paidLiving);
    e.paidFunerals=money(r.paidFunerals);
    e.history=Array.isArray(r.history)?r.history.filter(x=>typeof x==='string').slice(-30):[];
    if(r.last&&typeof r.last==='object'){
      e.last={turn:money(r.last.turn),living:money(r.last.living),head:money(r.last.head),
        property:money(r.last.property),fields:money(r.last.fields),business:money(r.last.business),
        taxPaid:money(r.last.taxPaid),livingPaid:money(r.last.livingPaid),
        unpaid:money(r.last.unpaid)};
    }
    return e;
  }
const NGHE_PAY={giangho:[50,150,400,900,1900,3250,6500],giaophuong:[50,150,400,900,1900,2750,5500]};
export function initEconomy(s){s.economy=sanitizeEconomy(s.economy);return s;}
function context(s,write=()=>{},rng=Math.random,maternity=null){
 const state=s;
 if(!state.economy)state.economy=createEconomy();
 const expClamp=n=>Math.max(0,Math.min(100,Number.isFinite(n)?n:0));
 const officeClamp=expClamp,addLog=(text,type)=>write(s,text,type);
 // REBUILD: assets absent from existing schema, not a claim about original taxes.
 const estatePortfolioValue=()=>0,propertyMarketValue=()=>0,merchantLicenseTax=()=>merchantLicense(state);
   function householdLivingTier(){
    return ECONOMY_TIERS[state.bg?.tier]||ECONOMY_TIERS['Bình dân'];
  }
  function economyPhaseMultiplier(){
    return ({'thái bình':1,'hưng thịnh':1.10,'mất mùa':1.65,
      'dịch bệnh':1.28,'biên chiến':1.37,'tăng thuế':1.08,
      'lũ lụt':1.33})[state.world.phase]||1;
  }
  function adultTaxHeads(){
    const adult=n=>Number.isFinite(n)&&n>=18&&n<60;
    let count=adult(state.age)?1:0;
    if(state.family.primary&&adult(state.family.primary.age))count++;
    for(const p of state.family.companions)if(adult(p.age))count++;
    for(const c of state.family.children)if(c.custody!=='former'&&adult(c.age)&&!c.sonInLaw)count++;
    return count; // Người làm nhận lương và tự khai thuế, không trừ thuế thân lần hai ở gia chủ.
  }
  function householdTaxRelief(){
    const tier=state.bg?.tier||'Bình dân';
    let factor=tier==='Quý tộc'?.65:1;
    if(state.career==='si'&&state.office.path&&!state.office.retired){
      const grade=OFFICE_TRACKS[state.office.path]?.ranks[state.office.rank]?.grade??10;
      if(grade<=4)factor*=.3;
      else if(grade<=6)factor*=.6;
      else factor*=.85;
    }
    if(state.money<1500&&estatePortfolioValue()<5000)factor*=.5;
    if(state.world.phase==='mất mùa'||state.world.phase==='lũ lụt')factor*=.65;
    if(state.world.phase==='tăng thuế')factor*=1.5;
    if(state.world.phase==='biên chiến')factor*=1.25;
    return factor;
  }
  function householdQuarterEstimate(){
    const tier=householdLivingTier(),age=state.age;
    const living=age<15?0:Math.max(1,Math.round(tier.living*(age<18?.55:1)*economyPhaseMultiplier()));
    const head=Math.round(tier.head*adultTaxHeads()*householdTaxRelief());
    const homes=[]; // REBUILD: no owned estate units in this schema.
    const phase=state.world.phase;
    const propertyFactor=phase==='tăng thuế'?1.3:phase==='biên chiến'?1.12:
      phase==='mất mùa'?.85:1;
    const property=Math.round(homes.reduce((sum,u)=>{
      const worth=propertyMarketValue(u),ownerOccupied=u.status==='home';
      const relief=ownerOccupied&&worth<=15000?.5:1;
      return sum+worth*.0015*relief;
    },0)*propertyFactor);
    const fields=state.farm?.land?Math.round(state.farm.land*18*
      (phase==='mất mùa'?.5:phase==='tăng thuế'?1.3:1)):0;
    const businessBase=((state.career==='thuong'||state.career==='merchant')?merchantLicenseTax():0)+
      (state.workshop?.workers||0)*20;
    const business=Math.round(businessBase*
      (phase==='tăng thuế'?1.3:phase==='mất mùa'?.8:1));
    return {living,head,property,fields,business,
      total:living+head+property+fields+business,
      tax:head+property+fields+business};
  }
  function budgetWrite(msg){
    state.economy.history.unshift(msg);
    state.economy.history=state.economy.history.slice(0,30);
  }
  function budgetQuarter(){
    if(!state||state.age<15)return;
    const e=state.economy,c=householdQuarterEstimate();
    const livingPaid=Math.min(state.money,c.living);
    state.money-=livingPaid;
    if(livingPaid<c.living){
      e.livingMisses++;
      state.hp=expClamp(state.hp-1.2);
      state.hap=expClamp(state.hap-2.5);
      state.family.harmony=expClamp(state.family.harmony-1);
      addLog('🍚 Không đủ nhu yếu phẩm sinh hoạt, sinh mệnh và hạnh phúc suy giảm.','risk');
    }else if(e.livingMisses)e.livingMisses=Math.max(0,e.livingMisses-1);
    const taxPaid=Math.min(state.money,c.tax);
    state.money-=taxPaid;
    const unpaid=c.tax-taxPaid;
    if(unpaid){
      e.taxDebt=Math.min(1e9,e.taxDebt+unpaid);
      state.fam=expClamp(state.fam-.35);
      addLog('⚠️ Chưa đủ nộp thuế kỳ này: '+formatMoney(unpaid)+
        '. Ghi nợ thuế gia nghiệp và có thể bị truy thu.','risk');
    }
    if(e.taxDebt){
      e.taxDebt=Math.min(1e9,e.taxDebt+Math.ceil(e.taxDebt*.01));
      const repay=Math.min(e.taxDebt,Math.floor(state.money*.08));
      e.taxDebt-=repay;state.money-=repay;
    }
    if(e.funeralDebt){
      e.funeralDebt=Math.min(1e9,e.funeralDebt+Math.ceil(e.funeralDebt*.008));
      const repay=Math.min(e.funeralDebt,Math.floor(state.money*.08));
      e.funeralDebt-=repay;state.money-=repay;
    }
    e.paidLiving+=livingPaid;e.paidTaxes+=taxPaid;
    e.last={turn:state.lifetimeTurns,living:c.living,head:c.head,
      property:c.property,fields:c.fields,business:c.business,taxPaid,livingPaid,unpaid};
    if(state.lifetimeTurns%4===0||unpaid)
      budgetWrite('📒 Thuế & sinh hoạt: nhu yếu phẩm '+formatMoney(c.living)+
        ', thuế thân '+formatMoney(c.head)+', nhà '+formatMoney(c.property)+
        ', ruộng '+formatMoney(c.fields)+', môn bài '+formatMoney(c.business)+
        '; thiếu '+formatMoney(unpaid)+'.');
  }
  function funeralCost(role){
    return Math.max(60,Math.round((FUNERAL_BASE[role]||220)*householdLivingTier().funeral));
  }
  function funeralCharge(amount){
    const paid=Math.min(state.money,amount);
    state.money-=paid;
    const owed=amount-paid;
    if(owed)state.economy.funeralDebt=Math.min(1e9,state.economy.funeralDebt+owed);
    state.economy.paidFunerals+=paid;
    return {paid,owed};
  }
 function careerIncomeQuarter(){
  const savedCareer=state.career;
  const rankIdx=state.office.path?state.office.rank:state.career==='y'?state.medical.rank:state.career==='nghe'?state.nghe.rank:state.career==='merchant'?(state.merchant?.rank||0):state.career==='nong'?(state.farm?.rank||0):0;
  const getCareerTrack=()=>state.office.path?OFFICE_TRACKS[state.office.path]:state.career==='nghe'?{ranks:NGHE_PAY[state.nghe.branch||'giangho'].map(pay=>({pay}))}:CAREER_TRACKS[state.career];
  const imprisonedThisQuarter=(state.thatNgheJailQuarters||0)>0; // Source nextTurn jail suppression.
  // 6B-4: maternity supplied by the lifecycle engine; fixture default remains null.
  const siTuPayDeduct=pay=>scholarPayDeduct(state,pay,write); // 6B-5 scholarship/loan context; no second office pay.
  const MEDICAL_CLINIC_INCOME=[0,300,1000,2800];
  if(state.career==='merchant')state.career='thuong';
  try {
      if (state.career && state.age > 14) {
      let pay = getCareerTrack().ranks[rankIdx].pay;
      if (imprisonedThisQuarter) pay = 0;
      if (state.career === 'si' && state.office.path) {
        const off = state.office;
        if (off.retired) pay = Math.floor(pay * 0.2);
        else if (off.suspended > 0) pay = 0;
        else if(!maternity) off.tenure++;
        if (off.suspended > 0) {
          off.suspended--;
          if (off.suspended === 0) addLog('⚖️ Hết hạn đình chức, được trở lại quan trường.', 'promo');
        }
        // Quan trường có giám sát: tích tụ tai tiếng có thể dẫn đến tra xét ngay cả
        // khi nhân quả cũ chưa tới hạn.
        if (!off.retired && off.scandals >= 4 && rng() < .09) {
          off.trust = officeClamp(off.trust - 6);
          off.suspended = Math.max(off.suspended,2);
          addLog('⚠️ Ngự sử điều tra tai tiếng, đình chức hai quý và trừ Triều Tín.', 'risk');
        }
      }
      if (state.talent && state.talent.name === 'Thiên Tài Kinh Doanh' && (state.career === 'thuong' || state.career === 'nong')) {
        pay = Math.floor(pay * 1.3);
      }
      if (maternity) {
        // Giảm phần thu nhập phải trực tiếp làm việc; cơ sở vẫn vận hành riêng.
        const rate={si:.6,nong:.6,cong:.6,y:0,nghe:0}[state.career];
        pay=Math.floor(pay*(rate??1));
      }
      pay = siTuPayDeduct(pay);
      state.money += pay;
      if (state.career === 'y' && state.medical.clinic > 0) {
        const clinicIncome = MEDICAL_CLINIC_INCOME[state.medical.clinic] || 0;
        state.money += clinicIncome;
        addLog('🏥 Y quán mang lại ' + formatMoney(clinicIncome) +
          ' thu nhập ròng trong quý (cấp ' + state.medical.clinic + ').', 'normal');
      }
    }
  } finally {state.career=savedCareer;}
 }
  function relativeDeath(role,name,age){
    const k=state.kin;
    const id='tang-'+state.family.generation+'-'+state.lifetimeTurns+'-'+(++k.seq);
    if(k.funeralHistory.some(x=>x.id===id))return;
    const base=funeralCost(role),money=funeralCharge(base);
    const record={id,name,role,age,paid:money.paid,owed:money.owed,
      style:'Lễ tối thiểu',turn:state.lifetimeTurns};
    k.funeralHistory.push(record);
    k.funeralHistory=k.funeralHistory.slice(-70);
    if(role!=='player')k.pending.push({id,name,role,age,base});
    const rel=({father:'cha',mother:'mẹ',spouse:'chính thất/chính phu',
      companion:'tiểu phòng',child:'con',player:'gia chủ'})[role]||'người thân';
    state.hap=expClamp(state.hap-(role==='child'?8:role==='spouse'?7:5));
    if(role==='spouse'||role==='child')state.family.harmony=expClamp(state.family.harmony-3);
    addLog('🕯️ '+name+' ('+rel+') qua đời ở tuổi '+age+
      '. Tang phí tối thiểu '+formatMoney(base)+
      (money.owed?' (thiếu '+formatMoney(money.owed)+', đã ghi nợ).':'.'),'risk');
    return record;
  }
 return {householdQuarterEstimate,budgetQuarter,funeralCost,funeralCharge,careerIncomeQuarter,relativeDeath};
}
export function estimateQuarter(s){return context(s).householdQuarterEstimate();}
export function budgetQuarter(s,write){return context(s,write).budgetQuarter();}
export function careerIncomeQuarter(s,write,rng,maternity=null){return context(s,write,rng,maternity).careerIncomeQuarter();}
export function funeralCost(s,role){return context(s).funeralCost(role);}
export function funeralCharge(s,amount){return context(s).funeralCharge(amount);}
export function playerFuneral(s,write){
 if(!s.kin)s.kin={seq:0,parents:[],pending:[],funeralHistory:[]};
 if(s.kin.funeralHistory.some(x=>x.role==='player'&&x.name===s.name))return;
 return context(s,write).relativeDeath('player',s.name,s.age);
}

export function relativeDeath(s,role,name,age,write){return context(s,write).relativeDeath(role,name,age);}

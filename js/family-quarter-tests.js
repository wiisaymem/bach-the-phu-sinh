import {initFamily,conceive,familyYear,familyQuarter,mortalityQuarter,maternityStatus,maternityQuarter,resolveFuneral,validFamily} from './family-quarter.js?v=6b4-family';
import {careerIncomeQuarter,funeralCost} from './economy-quarter.js?v=6b4-family';
import {OFFICE_TRACKS,CAREER_TRACKS} from './dynasty-data.js?v=round3-final';
// 6B-4 isolated fixtures. No persistence, network writes, or live character mutation.
// Expected thresholds and costs frozen from inline-8 L7399,7517,7562,7593,9506,12570.
export function runFamilyQuarterTests(){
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

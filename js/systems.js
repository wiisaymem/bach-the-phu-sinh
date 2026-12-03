import {ensureMerchant,stockTrade,merchantQuarter,startMarket} from './merchant-quarter.js?v=6b2-merchant';
import {playerFuneral} from './economy-quarter.js?v=6b2';
import {initDynasty,annualDynasty,dynastyEnding} from './dynasty.js?v=6b2-economy';
import {COURTESANS,ACTIVITIES,RANK_PRICES} from './courtesans-data.js?v=round3-final';
import {MERCHANT_GOODS,MERCHANT_ROUTES,MARKETS} from './merchant-data.js?v=round3-final';
import {ENDINGS} from './endings-data.js?v=round3-final';
export {COURTESANS,ACTIVITIES,MERCHANT_GOODS,MERCHANT_ROUTES,MARKETS,ENDINGS};
const cap=n=>Math.max(0,Math.min(100,Math.round(n*10)/10));
export function initSystems(s){Object.assign(s,{version:2,lifeId:globalThis.crypto?.randomUUID?.()||String(Date.now())+Math.random(),ap:6,location:'home',career:null,roster:COURTESANS.map(p=>({...p,uid:'first-'+p.id,bond:0,rankBase:(p.id*7+3)%5})),friends:[],serial:35,visits:0,merchant:{stock:{gao:0,tra:0,lua:0},cost:{gao:0,tra:0,lua:0},bought:{gao:-1,tra:-1,lua:-1},held:{gao:0,tra:0,lua:0},routes:[],trips:0,profit:0,plan:null,tax:0},ending:null});return initDynasty(s);}
export function journal(s,text){s.log.unshift({age:s.age,text});s.log=s.log.slice(0,200);}
export function canAct(s,age=18){return !s.dead&&!s.pending&&!s.family?.event&&!s.politics?.event&&s.rebellion?.event==null&&s.age>=age&&s.ap>0&&!s.merchant?.market;}
export function price(p,k){let penalty=[23,28,32,36].filter(a=>p.age>=a).length;let rank=Math.max(0,p.rankBase-penalty);let base=Math.max(100,Math.round(RANK_PRICES[rank]*Math.max(.65,1-(p.age-18)*.018)));return Math.max(80,Math.round(base*ACTIVITIES[k].factor/10)*10);}
export function visit(s,id,kind){let p=s.roster.find(p=>p.uid===id),a=ACTIVITIES[kind];if(!p||!a||!canAct(s)||s.money<price(p,kind))return false;let cost=price(p,kind),gain=Math.min(20,a.gain+Math.floor(cost/600));s.money-=cost;s.ap--;s.hap=cap(s.hap+a.hap);s.int=cap(s.int+(a.int||0));if(!p.bond)s.fam=cap(s.fam+.3);p.bond=cap(p.bond+gain);s.visits++;journal(s,a.label+' cùng '+p.name+': -'+cost+' đồng, thân mật '+p.bond+'/100.');return true;}
export function redeemCost(p){let base=price(p,'performance');return Math.max(2000,Math.round((1800+base*9)*(1-Math.max(0,p.bond-75)*.007)/100)*100);}
function replacement(s,p){s.serial++;let sample=COURTESANS[(s.serial*7)%35];return {...sample,id:p.id,uid:'artist-'+s.serial,name:sample.name+' ('+s.serial+')',age:18+s.serial%5,bond:0,rankBase:(s.serial*17+2)%5};}
export function redeem(s,uid){let p=s.roster.find(p=>p.uid===uid);if(!p||!canAct(s)||p.bond<75||s.money<redeemCost(p))return false;s.money-=redeemCost(p);s.ap--;s.friends.push({...p});s.roster[s.roster.indexOf(p)]=replacement(s,p);journal(s,'Giúp '+p.name+' tất toán khế ước. Nàng tự do, được ghi vào Tri âm; không phải hôn nhân.');return true;}
export function quote(s,g){return ensureMerchant(s).quotes[g.id]||g.buy;}
export function joinMerchant(s){if(!canAct(s,15)||s.career)return false;s.career='merchant';s.ap--;journal(s,'Theo nghề thương nhân, nhận thu nhập nghề theo quý.');return true;}
export function trade(s,id,kind){if(s.career!=='merchant'||!canAct(s,15))return false;return stockTrade(s,id,kind,journal);}
export function travel(s,to){if(!canAct(s,15)||s.career!=='merchant'||to===s.location||!MARKETS.some(m=>m.id===to)||s.money<20)return false;s.money-=20;s.ap--;s.location=to;s.merchant.trips++;journal(s,'Đi tới '+MARKETS.find(m=>m.id===to).name+', phí đường 20 đồng (1 hành động).');return true;}
export function plan(s){if(!canAct(s,15)||s.career!=='merchant')return false;return startMarket(s,journal);}
export function openRoute(s,id){let r=MERCHANT_ROUTES.find(r=>r.id===id),m=s.merchant;if(!r||!canAct(s,15)||s.career!=='merchant'||m.routes.includes(id)||s.money<r.cost*15)return false;s.money-=r.cost*15;s.ap--;m.routes.push(id);journal(s,'Khai tuyến '+r.name+': '+r.cost*15+' đồng.');return true;}
export function annualSystems(s,quarterIncome=false){s.ap=6;annualDynasty(s,quarterIncome);for(let i=0;i<s.roster.length;i++){s.roster[i].age++;if(s.roster[i].age>36)s.roster[i]=replacement(s,s.roster[i]);}s.friends.forEach(p=>p.age++);if(s.career==='merchant'&&!quarterIncome){s.money+=400;journal(s,'Nghề thương: thu nhập năm +400 đồng.');}}

export function endingFor(s){let de=dynastyEnding(s);if(de)return de;let stats={...s,trips:s.merchant.trips,profit:s.merchant.profit,bond:Math.max(0,...s.roster.map(p=>p.bond),...s.friends.map(p=>p.bond))};return [...ENDINGS].filter(e=>!e.unavailable&&e.priority!=null).sort((a,b)=>a.priority-b.priority).find(e=>(e.maxAge==null||s.age<=e.maxAge)&&Object.entries(e.min||{}).every(([k,v])=>stats[k]>=v));}
export function endLife(s){if(s.ending)return;s.dead=true;s.pending=null;if(s.economy)playerFuneral(s,journal);let e=endingFor(s);s.ending={id:e.id,title:e.title,rule:e.rule};journal(s,'Khép đời: '+e.title+'.');}
export function rest(s){if(!canAct(s,0)||s.money<80)return false;s.ap--;s.money-=80;s.hp=cap(s.hp+8);s.hap=cap(s.hap+1);journal(s,'Dưỡng sinh: -80 đồng, +8 sinh mệnh.');return true;}

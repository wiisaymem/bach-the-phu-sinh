// Frozen original inline-8 oracle. Manual, no game/cloud writes.
import {ensureMerchant,merchantRuntime,merchantQuarter,stockTrade,startMarket,marketAction,marketPrice,finishMarket,autoMarket} from './merchant-quarter.js?v=6b2-merchant';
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
export function runMerchantQuarterTests(){let tested=0,failures=[];const eq=(a,b,label)=>{tested++;if(JSON.stringify(a)!==JSON.stringify(b)&&failures.length<20)failures.push({label,a,b});};const snap=s=>({money:s.money,ap:s.ap,stock:s.merchant.stock,cost:s.merchant.stockCost,ages:s.merchant.stockAges,bought:s.merchant.stockBought,quotes:s.merchant.quotes,profit:s.merchant.tradingProfit,tax:s.merchant.paidProfitTax,trips:s.merchant.trips,trust:s.merchant.trust,taxes:s.economy.paidTaxes});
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

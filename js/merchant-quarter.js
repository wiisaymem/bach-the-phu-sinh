// 6B-2 system2. Original inline-8 L2070-2081,2111-2126,6258-6263,
// L6305-6314,6319-6359,6391-6417,6442-6486; market L6053-6147.
// VERBATIM bodies/data where copied. REBUILD: explicit state/log/RNG,
// persisted three-day market, UI adapter and legacy plan refund.
// No new businesses/contracts/debt products: expansion group(c) remains out of scope.
import {MERCHANT_GOODS,MERCHANT_ROUTES} from './merchant-data.js?v=round3-final';
const MERCHANT_BUSINESSES=[];
export function formatMoney(van) {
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
export function ensureMerchant(s){
 const m=s.merchant;if(!m)return null;
 if(m.quarterVersion!==2){
  m.stockCost={...m.cost};m.stockAges={...m.held};
  m.stockBought=Object.fromEntries(MERCHANT_GOODS.map(g=>[g.id,m.stock[g.id]>0?s.lifetimeTurns:-999]));
  Object.assign(m,{quotes:{gao:20,tra:60,lua:120},businesses:[],successfulTrips:0,tradingProfit:m.profit||0,paidProfitTax:m.tax||0,contractProfit:0,trust:60,debt:0,badQuarters:0,lastCrisis:-100,history:[],market:null,lastSettledTurn:-1,quarterVersion:2});
  if(m.plan){s.money+=m.plan.capital;m.plan=null;m.history.push('REBUILD: hoàn vốn kế hoạch năm cũ khi nâng merchant theo quý.');}
 }
 // Legacy read-only UI/ending aliases; re-link after JSON save/load.
 m.cost=m.stockCost;m.held=m.stockAges;m.bought=m.stockBought;m.profit=m.tradingProfit;m.tax=m.paidProfitTax;
 return m;
}
export function merchantRuntime(state,log=()=>{},rng=Math.random){
 ensureMerchant(state);
 const Math={...globalThis.Math,random:rng};
 // Math properties are non-enumerable; preserve all standard operations.
 Object.getOwnPropertyNames(globalThis.Math).forEach(k=>{if(k!=='random')Math[k]=globalThis.Math[k];});
 const merchantActive=()=>!!(state&&state.career==='merchant'&&state.merchant);
 const addLog=text=>log(state,text),merchantClamp=n=>Math.max(0,Math.min(100,n));
 const renderUI=()=>{};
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
 return {merchantGoodsFactor,merchantTaxRate,merchantStockSpace,merchantStockAction,merchantQuarter,merchantSettleMarket,merchantLedger};
}
export function merchantQuarter(s,log,rng=Math.random){
 const m=ensureMerchant(s);if(!m||s.career!=='merchant'||s.age<=14||m.lastSettledTurn===s.lifetimeTurns)return;
 // In the scoped port businesses are absent; gross/upkeep/debt stay zero.
 const run=merchantRuntime(s,log,rng);run.merchantQuarter();m.lastSettledTurn=s.lifetimeTurns;ensureMerchant(s);
}
export function stockTrade(s,id,kind,log,rng=Math.random){const m=ensureMerchant(s),g=MERCHANT_GOODS.find(g=>g.id===id),r=merchantRuntime(s,log,rng);if(!g||!['buy','sell'].includes(kind)||s.ap<1)return false;
 if(kind==='buy'&&(s.money<(m.quotes[id]||g.buy)*g.unit||r.merchantStockSpace()<g.unit))return false;
 if(kind==='sell'&&(!m.stock[id]||m.stockBought[id]>=s.lifetimeTurns))return false;
 r.merchantStockAction(kind,id);ensureMerchant(s);return true;
}
  // ---------- Phiên chợ cho nhánh Thương ----------
export const MK_GOODS = [
    { name: 'Gạo', unit: 'thúng', base: 20, k: 'gao' },
    { name: 'Ngô', unit: 'thúng', base: 16, k: 'ngo' },
    { name: 'Khoai', unit: 'rổ', base: 12, k: 'khoai' },
    { name: 'Trà', unit: 'cân', base: 60, k: 'tra' },
    { name: 'Lụa', unit: 'súc', base: 120, k: 'lua' }
  ];
export const MK_MARKETS = [
    { name: 'Chợ huyện', f: { gao: .8, ngo: .82, khoai: .72, tra: 1.0, lua: 1.25 } },
    { name: 'Bến sông', f: { gao: 1.0, ngo: 1.06, khoai: .95, tra: .78, lua: 1.05 } },
    { name: 'Kinh thành', f: { gao: 1.3, ngo: 1.28, khoai: 1.42, tra: 1.32, lua: .82 } }
  ];
export function marketPrice(s,d,at,g){const m=s.merchant.market;return Math.max(1,Math.round(MK_GOODS[g].base*MK_MARKETS[at].f[MK_GOODS[g].k]*m.noise[d][at][g]*merchantRuntime(s).merchantGoodsFactor(MK_GOODS[g].k)));}
export function startMarket(s,log,rng=Math.random){
 const m=ensureMerchant(s);if(s.career!=='merchant'||s.ap<1||m.market)return false;
 // rank progression connected in system6; current rank0 pay175.
 const capital=Math.min(Math.floor(s.money),Math.round(175*1.5));if(capital<=0)return false;
 const mgRnd=(a,b)=>a+rng()*(b-a),mgShuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const noise=[0,1,2].map(()=>MK_MARKETS.map(()=>MK_GOODS.map(()=>mgRnd(.8,1.2))));
 const nH=s.int>=70?2:s.int>=40?1:0;
 const rumors=[0,1].map(()=>mgShuffle(MK_MARKETS.flatMap((_,mi)=>MK_GOODS.map((_,gi)=>[mi,gi]))).slice(0,nH));
 m.market={day:0,at:0,cash:1000,inv:MK_GOODS.map(()=>0),cap:8+Math.floor(s.hp/10),noise,rumors,capital};s.ap--;return true;
}
export function marketAction(s,kind,index,log){
 const m=ensureMerchant(s).market;if(!m||s.dead)return false;const g=Number(index),d=m.day,load=()=>m.inv.reduce((a,b)=>a+b,0);
 if(kind==='buy'&&MK_GOODS[g]){const p=marketPrice(s,d,m.at,g);if(m.cash<p||load()>=m.cap)return false;m.cash-=p;m.inv[g]++;}
 else if(kind==='sell'&&MK_GOODS[g]&&m.inv[g]){m.inv[g]--;m.cash+=marketPrice(s,d,m.at,g);}
 else if(kind==='sellall'&&MK_GOODS[g]){m.cash+=m.inv[g]*marketPrice(s,d,m.at,g);m.inv[g]=0;}
 else if(kind==='go'&&d<2&&MK_MARKETS[g]){m.at=g;m.day++;}
 else if(kind==='end'&&d===2){MK_GOODS.forEach((_,g)=>{m.cash+=Math.round(m.inv[g]*marketPrice(s,d,m.at,g)*.7);m.inv[g]=0;});finishMarket(s,m.capital,m.cash,log);s.merchant.market=null;}
 else return false;return true;
}
export function finishMarket(s,capital,cash,log){
 const pct=Math.round((cash-1000)/10);let delta=Math.round(capital*pct/100);
 if(delta>0&&s.talent&&s.talent.name==='Thiên Tài Kinh Doanh')delta=Math.round(delta*1.3);
 const settled=merchantRuntime(s,log).merchantSettleMarket(delta,pct,capital);delta=settled.net;
 const add=(k,n)=>s[k]=Math.max(0,Math.min(100,Math.round((s[k]+n)*10)/10));
 if(pct>=40){add('fam',2);add('int',1);log(s,'Phiên chợ đại thắng, lời '+pct+'% ('+formatMoney(delta)+').');}
 else if(pct>=15){add('fam',1);log(s,'Phiên chợ có lời '+pct+'% ('+formatMoney(delta)+').');}
 else if(pct>=0){add('int',.5);log(s,'Phiên chợ hòa vốn ('+(pct>=0?'+':'')+pct+'%).');}
 else {add('hap',-1);log(s,'Phiên chợ thua lỗ '+Math.abs(pct)+'% (mất '+formatMoney(Math.abs(delta))+').');}
 ensureMerchant(s);return {...settled,pct,capital,cash};
}

export function renderMarket(s,button){
 const m=s.merchant.market;if(!m)return '';
 const load=m.inv.reduce((a,b)=>a+b,0),d=m.day;
 return '<h3>💰 Phiên Chợ Ba Miền</h3><p>Ngày '+(d+1)+'/3 · '+MK_MARKETS[m.at].name+' · Tiền mẫu '+m.cash+' · Xe hàng '+load+'/'+m.cap+'</p><p>Vốn thật '+m.capital+' Văn. Chỉ lời/lỗ theo tỷ lệ phiên mẫu được hạch toán; vốn không bị trừ hai lần. Hoàn tất phiên trước khi qua kỳ.</p><div class="goods-grid">'+MK_GOODS.map((g,i)=>'<article class="ending-card"><h4>'+g.name+' · chở '+m.inv[i]+'</h4><p>'+MK_MARKETS.map((mk,at)=>mk.name+': '+marketPrice(s,d,at,i)).join(' · ')+'</p>'+button('Mua 1','marketbuy:'+i,m.cash<marketPrice(s,d,m.at,i)||load>=m.cap)+button('Bán 1','marketsell:'+i,!m.inv[i])+button('Bán hết','marketsellall:'+i,!m.inv[i])+'</article>').join('')+'</div>'+(d<2?'<p>'+m.rumors[d].map(([at,g])=>'Ngày mai '+MK_GOODS[g].name+' ở '+MK_MARKETS[at].name+': '+marketPrice(s,d+1,at,g)).join(' · ')+'</p><div class="sys-actions">'+MK_MARKETS.map((mk,i)=>button((i===m.at?'Ở lại ':'Đi ')+mk.name,'marketgo:'+i)).join('')+'</div>':'<p>📢 Ngày cuối phiên chợ: hàng còn trên xe sẽ bị bán tháo tại chợ đang đứng.</p>'+button('Đóng sạp, tính sổ','marketend:0'));
}

// openMarket L6067-6081 automated path, REBUILD explicit-state wrapper.
export function autoMarket(s,log,rng=Math.random){
 ensureMerchant(s);if(s.dead||s.career!=='merchant'||s.ap<1||s.merchant.market)return false;
 const cap=Math.min(Math.floor(s.money),Math.round(175*1.5));if(cap<=0)return false;
 s.ap--;const pct=Math.round((-14+rng()*(16-(-14)))+s.int*.32);
 finishMarket(s,cap,Math.round(1000*(1+pct/100)),log);return true;
}

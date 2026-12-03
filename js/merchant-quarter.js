import {CAREER_TRACKS} from './dynasty-data.js?v=round3-final';
// 6B-2 system2. Original inline-8 L2070-2081,2111-2126,6258-6263,
// L6305-6314,6319-6359,6391-6417,6442-6486; market L6053-6147.
// VERBATIM bodies/data where copied. REBUILD: explicit state/log/RNG,
// persisted three-day market, UI adapter and legacy plan refund.
// 6B-3: owner approved six merchant businesses and gate dependencies (scope A).
// Added original L2085-2110,6264-6300,6360-6390,6418-6441,6487-6568,6631-6641.
// Rebuild: persisted decisions, rank on merchant, UI. Estate/shop-items remain excluded.
import {MERCHANT_GOODS} from './merchant-data.js?v=round3-final';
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
export const MERCHANT_CONTRACTS=[
    {id:'guild',name:'Đơn Hàng Thương Hội',cost:900,reward:2400,rank:1,
      desc:'Thương hội cần một lô trà, lụa giao đúng hẹn. Nhận hợp đồng phải ứng vốn thật.'},
    {id:'province',name:'Khế Ước Liên Châu',cost:4000,reward:11000,rank:2,
      desc:'Các cửa hiệu liên châu cần thương nhân đứng ra thu mua và điều phối hàng hóa.'},
    {id:'court',name:'Quân Lương Triều Đình',cost:12000,reward:35000,rank:3,
      desc:'Triều đình tuyển thương gia cung ứng quân lương; thiếu hàng có thể mất tín nhiệm.'}
  ];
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
 s.merchant??={stock:{gao:0,tra:0,lua:0},cost:{gao:0,tra:0,lua:0},held:{gao:0,tra:0,lua:0},bought:{gao:-999,tra:-999,lua:-999},routes:[],trips:0,profit:0,tax:0};
 s.economy??={taxDebt:0,funeralDebt:0,livingMisses:0,last:null,history:[],paidTaxes:0,paidLiving:0,paidFunerals:0};
 const m=s.merchant;
 if(m.quarterVersion!==2){
  m.stockCost={...m.cost};m.stockAges={...m.held};
  m.stockBought=Object.fromEntries(MERCHANT_GOODS.map(g=>[g.id,m.stock[g.id]>0?s.lifetimeTurns:-999]));
  Object.assign(m,{quotes:{gao:20,tra:60,lua:120},businesses:[],successfulTrips:0,tradingProfit:m.profit||0,paidProfitTax:m.tax||0,contractProfit:0,trust:60,debt:0,badQuarters:0,lastCrisis:-100,history:[],market:null,lastSettledTurn:-1,quarterVersion:2});
  if(m.plan){s.money+=m.plan.capital;m.plan=null;m.history.push('REBUILD: hoàn vốn kế hoạch năm cũ khi nâng merchant theo quý.');}
 }
 m.rank=Number.isInteger(m.rank)?Math.max(0,Math.min(5,m.rank)):0;
 for(const k of ['contracts','bankruptcies','unpaidProfitTax','paidLicenseTax'])if(!Number.isFinite(m[k]))m[k]=0;
 // Legacy read-only UI/ending aliases; re-link after JSON save/load.
 m.cost=m.stockCost;m.held=m.stockAges;m.bought=m.stockBought;m.profit=m.tradingProfit;m.tax=m.paidProfitTax;
 return m;
}
export function merchantRuntime(state,log=()=>{},rng=Math.random,showModal=()=>{}){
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
  const merchantBuyBusiness=function(id){
    if(!merchantActive()||state.ap<1||state.merchant.crisis)return;
    const b=MERCHANT_BUSINESSES.find(x=>x.id===id);
    if(!b||state.merchant.rank<b.rank||state.merchant.businesses.includes(id)||state.money<merchantBusinessOpeningCost(b))return;
    const openingCost=merchantBusinessOpeningCost(b);
    state.ap--;state.money-=openingCost;state.merchant.businesses.push(id);
    state.merchant.trust=merchantClamp(state.merchant.trust+2);
    merchantLedger('Mở '+b.name+' với vốn '+formatMoney(openingCost)+
      '; từ quý sau tính thu, chi và thuế riêng.','promo');
    renderUI();
  };
  const merchantSellBusiness=function(id){
    if(!merchantActive()||state.ap<1)return;
    const b=MERCHANT_BUSINESSES.find(x=>x.id===id),m=state.merchant;
    if(!b||!m.businesses.includes(id))return;
    state.ap--;m.businesses=m.businesses.filter(x=>x!==id);
    const recovered=Math.floor(b.cost*.65);
    state.money+=recovered;m.trust=merchantClamp(m.trust-2);
    merchantLedger('Nhượng '+b.name+', thu hồi '+formatMoney(recovered)+'.','normal');
    renderUI();
  };
  const merchantOpenRoute=function(id){
    if(!merchantActive()||state.ap<1)return;
    const r=MERCHANT_ROUTES.find(x=>x.id===id),m=state.merchant;
    if(!r||state.merchant.rank<r.rank||m.routes.includes(id)||state.money<merchantRouteOpeningCost(r))return;
    const openingCost=merchantRouteOpeningCost(r);
    state.ap--;state.money-=openingCost;m.routes.push(id);
    merchantLedger('Mở tuyến '+r.name+', phí lập khế '+formatMoney(openingCost)+
      '. Thương đoàn được thêm nguồn hàng và khách mới.','promo');
    renderUI();
  };
  const merchantOddJob=function(kind){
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
  const merchantBorrow=function(){
    if(!merchantActive()||state.ap<1||state.merchant.debt>=200000)return;
    state.ap--;state.money+=5000;state.merchant.debt+=5000;
    merchantLedger('Vay 5.000 Văn từ thương hội; tính lãi 2,5% mỗi quý.','risk');renderUI();
  };
  const merchantRepay=function(){
    if(!merchantActive()||state.ap<1||state.merchant.debt<=0||state.money<=0)return;
    const paid=Math.min(5000,state.money,state.merchant.debt);
    state.ap--;state.money-=paid;state.merchant.debt-=paid;
    merchantLedger('Trả nợ thương hội '+formatMoney(paid)+'.','promo');renderUI();
  };
  const MERCHANT_CONTRACTS=[
    {id:'guild',name:'Đơn Hàng Thương Hội',cost:900,reward:2400,rank:1,
      desc:'Thương hội cần một lô trà, lụa giao đúng hẹn. Nhận hợp đồng phải ứng vốn thật.'},
    {id:'province',name:'Khế Ước Liên Châu',cost:4000,reward:11000,rank:2,
      desc:'Các cửa hiệu liên châu cần thương nhân đứng ra thu mua và điều phối hàng hóa.'},
    {id:'court',name:'Quân Lương Triều Đình',cost:12000,reward:35000,rank:3,
      desc:'Triều đình tuyển thương gia cung ứng quân lương; thiếu hàng có thể mất tín nhiệm.'}
  ];
  const merchantContract=function(id){
    if(!merchantActive()||state.ap<1)return;
    const c=MERCHANT_CONTRACTS.find(x=>x.id===id),m=state.merchant;
    if(!c||state.merchant.rank<c.rank||state.money<c.cost||m.crisis)return;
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
        const good=Math.random()<Math.min(.95,o.rate+m.trust/1000+state.int/800+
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
function promote(){if(!merchantActive()||state.ap<1)return;
      const nextIdx=state.merchant.rank+1,next=CAREER_TRACKS.thuong.ranks[nextIdx];
      if(!next)return;
      state.ap--;
      if(state.int>=next.reqInt&&state.fam>=next.reqFam&&merchantMeetsGate(nextIdx)){
        state.merchant.rank++;state.hap=Math.min(100,state.hap+7);
        merchantLedger('Được thương hội công nhận bậc '+next.title+
          ' sau khi xét tài sản, tuyến buôn, cơ sở và khế ước đã hoàn thành.','promo');
      }else{
        merchantLedger('Chưa đủ điều kiện lên '+next.title+': Trí Tuệ ≥ '+next.reqInt+
          ', Danh Vọng ≥ '+next.reqFam+'; '+merchantGateText(nextIdx)+'.','risk');
      }
}
 return {merchantGoodsFactor,merchantTaxRate,merchantStockSpace,merchantStockAction,merchantQuarter,merchantSettleMarket,merchantLedger,merchantBuyBusiness,merchantSellBusiness,merchantOpenRoute,merchantOddJob,merchantBorrow,merchantRepay,merchantContract,merchantCrisis,promote,merchantGateText,merchantMeetsGate,merchantTradeWorth};
}
export function merchantQuarter(s,log,rng=Math.random){
 if(typeof log==='function'&&log.length===0&&arguments.length===2){rng=log;log=write;}
 const m=ensureMerchant(s);if(!m||s.career!=='merchant'||s.age<=14||m.lastSettledTurn===s.lifetimeTurns)return;
 // 6B-3: original business gross/upkeep/debt enabled by approved scope A.
 const run=merchantRuntime(s,log||write,rng);run.merchantQuarter();m.lastSettledTurn=s.lifetimeTurns;ensureMerchant(s);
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
 // 6B-3: capital follows the actual promoted merchant rank.
 const capital=Math.min(Math.floor(s.money),Math.round(CAREER_TRACKS.thuong.ranks[ensureMerchant(s).rank].pay*1.5));if(capital<=0)return false;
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
 s.merchant.lastMarket={...settled,pct,capital,cash,turn:s.lifetimeTurns};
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

function write(s,text){s.log??=[];s.log.unshift({age:s.age,text});s.log=s.log.slice(0,200);}
const blocked=s=>!s||s.dead||s.pending||s.family?.event||s.politics?.event||s.rebellion?.event!=null;
export const merchantState=ensureMerchant;
function context(s,rng=Math.random){let modal=null;const r=merchantRuntime(s,write,rng,(title,text,options)=>modal={title,text,options});return {...r,actions:r,crisis:r.merchantCrisis,gateText:r.merchantGateText,gate:r.merchantMeetsGate,worth:r.merchantTradeWorth,goodsFactor:r.merchantGoodsFactor,get modal(){return modal;}};}
export function merchantLicense(s){const m=s.merchant;return s.career==='merchant'&&Array.isArray(m?.businesses)?m.businesses.reduce((sum,id)=>sum+(MERCHANT_BUSINESSES.find(b=>b.id===id)?.license||0),0):0;}
function dialog(s,rng=Math.random){
 const m=merchantState(s);if(!m.dialog&&m.crisis)m.dialog={kind:'crisis'};
 if(!m.dialog)return null;
 const d=m.dialog,c=context(s,rng),ap=s.ap,last=m.lastCrisis,crisis=m.crisis;
 if(d.kind==='contract'){s.ap=Math.max(1,s.ap);c.actions.merchantContract(d.id);}
 else {m.crisis=true;c.crisis();}
 s.ap=ap;m.lastCrisis=last;m.crisis=crisis;
 return c.modal;
}
export function merchantAction(s,kind,id,choice,rng=Math.random){
 if(blocked(s)||s.age<15||s.career!=='merchant')return false;
 const m=merchantState(s);
 if(kind==='resolve'){
  const d=dialog(s,rng),o=d?.options[Number(choice)];if(!o||o.disabled)return false;
  const old=m.dialog;m.dialog=null;if(old.kind==='crisis'){m.crisis=false;m.lastCrisis=s.lifetimeTurns;}
  o.fn();merchantState(s);return true;
 }
 if(m.market){const k={mbuy:'buy',msell:'sell',mall:'sellall',go:'go',end:'end'}[kind];return k?marketAction(s,k,id,write):false;}
 if(m.dialog||m.crisis||s.ap<1)return false;
 const c=context(s,rng),before=JSON.stringify(m),ap=s.ap;
 if(kind==='auto'||kind==='market')return kind==='auto'?autoMarket(s,write,rng):startMarket(s,write,rng);
 if(kind==='promote')c.promote();
 const names={buy:'merchantStockAction',sell:'merchantStockAction',business:'merchantBuyBusiness',sellbusiness:'merchantSellBusiness',route:'merchantOpenRoute',borrow:'merchantBorrow',repay:'merchantRepay',carry:'merchantOddJob',books:'merchantOddJob',consign:'merchantOddJob',contract:'merchantContract'};
 const f=c.actions[names[kind]];
 if(f){if(kind==='buy'||kind==='sell')f(kind,id);else if(['carry','books','consign'].includes(kind))f(kind);else f(id);}
 if(kind==='contract'&&c.modal)m.dialog={kind:'contract',id};
 merchantState(s);return ap!==s.ap||before!==JSON.stringify(m);
}
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(text,kind,id='',disabled=false,choice='')=>'<button type="button" data-merchant="'+kind+'|'+id+'|'+choice+'" '+(disabled?'disabled':'')+'>'+esc(text)+'</button>';
export function merchantBusy(s){return !!(s.merchant?.market||s.merchant?.dialog||s.merchant?.crisis);}
export function merchantHTML(s){
 const m=merchantState(s),lock=blocked(s)||s.ap<1||s.age<15,c=context(s),d=dialog(s);
 const intro='<style>.mq-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:8px}.mq-grid article{border:1px solid #997d4844;padding:10px;min-width:0}.mq-grid button{margin:3px;max-width:100%}.mq-scroll{overflow-x:auto;max-width:100%}.mq-scroll table{width:100%;font-size:12px}.mq-scroll td,.mq-scroll th{padding:5px}.mq-wrap{overflow-wrap:anywhere}</style><div class="mq-wrap"><h2>Thương nghiệp · Kết toán theo quý</h2><p>'+esc(CAREER_TRACKS.thuong.ranks[m.rank].title)+' · '+m.trips+' phiên · '+m.successfulTrips+' phiên lãi ≥5% · lợi nhuận '+formatMoney(m.tradingProfit)+' · thuế lãi '+formatMoney(m.paidProfitTax)+'</p><p>Tín nhiệm '+m.trust+'/100 · Nợ '+formatMoney(m.debt)+'</p>';
 if(d)return intro+'<h3>'+esc(d.title)+'</h3><p>'+esc(d.text)+'</p>'+d.options.map((o,i)=>btn(o.text,'resolve','',blocked(s)||o.disabled,String(i))).join('')+'</div>';
 if(m.market){const a=m.market;return intro+'<h3>Phiên Chợ Ba Miền · ngày '+(a.day+1)+'/3</h3><p>Vốn thật '+formatMoney(a.capital)+' · Tiền phiên mẫu '+a.cash+' · Xe '+a.inv.reduce((x,y)=>x+y,0)+'/'+a.cap+'</p><div class="mq-scroll"><table><thead><tr><th>Giá</th>'+MK_MARKETS.map(x=>'<th>'+esc(x.name)+'</th>').join('')+'<th>Kho</th></tr></thead><tbody>'+MK_GOODS.map((g,i)=>'<tr><td>'+g.name+'</td>'+MK_MARKETS.map((_,j)=>'<td>'+marketPrice(s,a.day,j,i)+'</td>').join('')+'<td>'+a.inv[i]+'</td></tr>').join('')+'</tbody></table></div><p>Đang ở '+MK_MARKETS[a.at].name+'</p><div class="mq-grid">'+MK_GOODS.map((g,i)=>'<article><h4>'+g.name+'</h4>'+btn('Mua 1','mbuy',i,blocked(s)||a.cash<marketPrice(s,a.day,a.at,i)||a.inv.reduce((x,y)=>x+y,0)>=a.cap)+btn('Bán 1','msell',i,blocked(s)||!a.inv[i])+btn('Bán hết','mall',i,blocked(s)||!a.inv[i])+'</article>').join('')+'</div>'+(a.day<2?'<p>'+a.rumors[a.day].map(([mi,gi])=>'Ngày mai '+MK_GOODS[gi].name+' ở '+MK_MARKETS[mi].name+': '+marketPrice(s,a.day+1,mi,gi)).join(' · ')+'</p>'+MK_MARKETS.map((x,i)=>btn('Ngày sau: '+x.name,'go',i,blocked(s))).join(''):'<p>Hàng còn lại bán tháo 70% giá tại chợ đang đứng.</p>'+btn('Đóng sạp, tính sổ','end',0,blocked(s)))+'</div>';}
 const space=40+m.businesses.length*60-MERCHANT_GOODS.reduce((n,g)=>n+m.stock[g.id],0);
 const last=m.lastMarket?'<p>Phiên gần nhất · quý '+m.lastMarket.turn+': mẫu '+m.lastMarket.cash+'; '+m.lastMarket.pct+'%; lãi/lỗ ròng '+formatMoney(m.lastMarket.net)+'; thuế '+formatMoney(m.lastMarket.tax)+'.</p>':'';
 return intro+'<p>Giá đổi mỗi quý theo thế sự và drift 0,91–1,09; không còn hệ số chợ rebuild. Hàng mua chỉ bán từ quý tiếp theo. Gạo giữ từ 4 quý hao 6%/quý, giảm giá vốn cùng tỷ lệ. Kho còn '+space+' phần.</p><div class="mq-grid">'+MERCHANT_GOODS.map(g=>'<article><h3>'+g.name+'</h3><p>'+m.quotes[g.id]+' Văn/phần · kho '+m.stock[g.id]+' · giữ '+m.stockAges[g.id]+' quý · vốn '+formatMoney(m.stockCost[g.id])+'</p>'+btn('Mua '+g.unit,'buy',g.id,lock||s.money<g.unit*m.quotes[g.id]||space<g.unit)+btn('Bán cả kho','sell',g.id,lock||!m.stock[g.id]||m.stockBought[g.id]>=s.lifetimeTurns)+'</article>').join('')+'</div><h3>Chuyến buôn · Phiên Chợ Ba Miền</h3><p>Ba ngày nội bộ, không tăng đồng hồ đời. Một hành động; vốn mẫu 1.000 Văn, lời/lỗ áp vào vốn thật min(tiền, 1,5 quý lương). Vốn không bị trừ hai lần. Thuế trên lãi dương 2% / 3% từ 5.000 / 5% từ 50.000. Có thể tự chơi hoặc dùng công thức tự động gốc theo Trí Tuệ.</p>'+btn('Lên đường buôn bán','market','',lock||s.money<100)+btn('Để số phận định đoạt','auto','',lock||s.money<100)+last+'<h3>Thăng bậc</h3><p>'+esc(c.gateText(m.rank+1)||'Đã đạt bậc cao nhất.')+'</p>'+btn('Xin thương hội xét bậc','promote','',lock||m.rank>=CAREER_TRACKS.thuong.ranks.length-1)+'<h3>Công phụ</h3>'+btn('Khuân hàng thuê · 160 Văn','carry','',lock)+btn('Chép sổ cửa hiệu · 190 Văn','books','',lock)+btn('Nhận hàng ký gửi','consign','',lock)+'<h3>Cơ sở thương nghiệp</h3><p>Khai trương giá bảng ×10; thanh lý chỉ 65% giá bảng gốc, không phải vốn khai trương. Thu/chi mỗi quý; môn bài ở ngân sách hộ.</p><div class="mq-grid">'+MERCHANT_BUSINESSES.map(b=>'<article><h4>'+b.name+'</h4><p>Mở '+formatMoney(b.cost*10)+' · thu nền '+b.income+' · vận hành '+b.upkeep+' · môn bài '+b.license+'/quý.</p>'+(m.businesses.includes(b.id)?btn('Nhượng cơ sở','sellbusiness',b.id,lock):btn('Mở cơ sở','business',b.id,lock||m.rank<b.rank||s.money<b.cost*10))+'</article>').join('')+'</div><h3>Tuyến buôn</h3>'+MERCHANT_ROUTES.map(r=>'<p>'+r.name+' · '+formatMoney(r.cost*15)+' '+btn(m.routes.includes(r.id)?'Đã khai':'Mở tuyến','route',r.id,lock||m.rank<r.rank||m.routes.includes(r.id)||s.money<r.cost*15)+'</p>').join('')+'<h3>Khế ước</h3>'+MERCHANT_CONTRACTS.map(x=>'<p>'+x.name+' '+btn('Xem ba phương án','contract',x.id,lock||m.rank<x.rank||s.money<x.cost)+'</p>').join('')+'<h3>Nợ thương hội</h3><p>Lãi 2,5%/quý; tối đa 200.000 Văn trước khi vay thêm.</p>'+btn('Vay 5.000 Văn','borrow','',lock||m.debt>=200000)+btn('Trả tối đa 5.000 Văn','repay','',lock||m.debt<=0||s.money<=0)+'<details><summary>Sổ thương nghiệp</summary>'+m.history.map(t=>'<p>'+esc(t)+'</p>').join('')+'</details></div>';
}
export function bindMerchant(s,body,changed){body.querySelectorAll('[data-merchant]').forEach(b=>b.onclick=()=>{const [k,id,ch]=b.dataset.merchant.split('|');if(merchantAction(s,k,id,ch))changed();});}

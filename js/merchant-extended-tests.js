import {merchantState,merchantQuarter,merchantAction,merchantLicense,merchantRuntime} from './merchant-quarter.js?v=6b3-merchant';
import {estimateQuarter,careerIncomeQuarter} from './economy-quarter.js?v=6b3-merchant';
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
export function runMerchantQuarterTests(){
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

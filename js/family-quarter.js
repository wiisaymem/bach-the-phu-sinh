import {relativeDeath as death,funeralCharge as charge} from './economy-quarter.js?v=6b5-office';
// 6B-4 system 3. Original inline-8 snapshot 2026-12-03.
// VERBATIM blocks: L7389-7392,7399-7439,7448-7463,7517-7578,
// L7593-7656,9313-9317,9326-9342,9506-9550,9757-9778,9791-9794,9801.
// REBUILD adapters: explicit state/RNG/log sink, Nam/Nữ<=>M/F, children root alias,
// primary/spouse, id/birthYear metadata, standalone funeral controls. No extra assets.
const formatMoney=n=>n>=1000000?(n/1000000).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng':n>=1000?(n/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc':Math.floor(n).toLocaleString('vi-VN')+' Văn';
function runtime(s,write=()=>{},rng=Math.random){
 const Math=Object.create(globalThis.Math);Math.random=rng;
 const state=new Proxy(s,{get(t,k){if(k==='gender')return t.gender==='Nữ'?'F':'M';if(k==='career')return t.career==='merchant'?'thuong':t.career;if(k==='spouse')return t.family.primary?.name||null;if(k==='children')return t.family.children;return t[k];},set(t,k,v){if(k==='spouse'){if(v===null)t.family.primary=null;return true;}if(k==='children'){t.family.children=v;return true;}t[k]=v;return true;}});
 const renderUI=()=>{},addLog=(text,type)=>write(s,text,type),expClamp=n=>Math.max(0,Math.min(100,n));
 const window={}; const relativeDeath=(role,name,age)=>death(s,role,name,age,write);
 const funeralCharge=amount=>charge(s,amount);
 
   function familyQuarterlySupport() {
    return state.children.filter(c=>c.age<18&&c.custody==='former')
      .reduce((sum,c)=>sum+90+Math.min(14,c.age||0)*4,0);
  }
   function familyQuarterlyUpkeep(extra=null) {
    const f=state.family;
    const companionCost=f.companions.reduce((sum,p)=>sum+(p.upkeep||140),0);
    const childCost=state.children.filter(c=>c.age<18&&c.custody!=='former').reduce((sum,c)=>sum+85+Math.min(14,c.age||0)*6,0);
    const cost=(state.spouse?(f.primary?.royalTitle?f.primary.upkeep:130):0)+
      companionCost+(extra?extra.upkeep||140:0)+childCost;
    return Math.floor(cost*(f.matrilocal ? 0.8 : 1));
  }
  function familyChildTitle(child) {
    if(child.adopted||child.legitimacy==='nghia')return 'Nghĩa'+(child.gender==='F'?' nữ':' tử');
    const prefix=child.legitimacy==='thu'?'Thứ':'Đích';
    return prefix+(child.gender==='F'?' nữ':' tử');
  }
  const CHILD_STAT_FIELDS=[['hp','Sinh Mệnh'],['int','Trí Tuệ'],['vir','Đức Hạnh'],['hap','Hạnh Phúc'],['fam','Danh Vọng']];
  const childStatClamp=n=>Math.max(0,Math.min(100,Math.round(n*10)/10));
  function childDefaultStats(child){
    // Dữ liệu cũ chưa có chỉ số: khởi tạo ổn định từ tên, không xáo lại mỗi lần tải save.
    let hash=2166136261;
    for(const char of String(child.name||'')+'|'+String(child.gender||'M')){
      hash=Math.imul(hash^char.charCodeAt(0),16777619)>>>0;
    }
    const roll=max=>{hash=(Math.imul(hash,1664525)+1013904223)>>>0;return hash%max;};
    const age=Math.max(0,Math.min(25,Number(child.age)||0));
    return {hp:childStatClamp(54+roll(24)),int:childStatClamp(12+age*1.7+roll(16)),
      vir:childStatClamp(18+age*1.1+roll(18)),hap:childStatClamp(48+roll(28)),
      fam:childStatClamp(3+age*.6+roll(12))};
  }
  function sanitizeChildStats(raw,child){
    const fallback=childDefaultStats(child);
    return Object.fromEntries(CHILD_STAT_FIELDS.map(([key])=>[key,
      childStatClamp(Number.isFinite(raw?.[key])?raw[key]:fallback[key])]));
  }
  function newChildStats(child){
    const s=childDefaultStats(child);
    if(state){
      s.hp=childStatClamp(s.hp+(state.hp-50)*.12);
      s.int=childStatClamp(s.int+(state.int-50)*.14);
      s.vir=childStatClamp(s.vir+(state.vir-50)*.12);
      s.hap=childStatClamp(s.hap+(state.family.harmony-60)*.12);
      s.fam=childStatClamp(s.fam+state.fam*.20);
    }
    return s;
  }
   function childAdvanceYear(child){
    const s=child.stats=sanitizeChildStats(child.stats,child);
    const cared=child.custody!=='former'&&state.family.unpaidQuarters===0;
    if(child.age<=18){
      s.hp=childStatClamp(s.hp+(cared?0.7:-1.1));
      s.int=childStatClamp(s.int+(child.age>=5?(cared?1.8:.7):.5));
      s.vir=childStatClamp(s.vir+(cared?.9:.2));
      s.hap=childStatClamp(s.hap+(cared?1.1:-2));
      s.fam=childStatClamp(s.fam+(cared?.6:.1));
    }else{
      s.int=childStatClamp(s.int+.35);
      s.vir=childStatClamp(s.vir+.25);
      s.fam=childStatClamp(s.fam+.35);
      if(child.age>=55)s.hp=childStatClamp(s.hp-.6);
    }
  }
  
   function familyConceptionChance(age) {
    if(age<18||age>=45)return 0;
    if(age<25)return .17;
    if(age<30)return .15;
    if(age<35)return .115;
    if(age<40)return .07;
    return .025;
  }
  window.haveChild=function(companionIndex=-1) {
    if((!state.spouse&&companionIndex<0)||state.ap<=0)return;
    const f=state.family,person=companionIndex>=0?f.companions[companionIndex]:f.primary;
    if(!person)return;
    const female=state.gender==='F';
    const mother=female?state.name:person.name;
    const father=female?person.name:state.name;
    const motherAge=female?state.age:person.age;
    if(motherAge<18||motherAge>=45){addLog(`Không thể cầu tự: tuổi mang thai của ${mother} cần trong khoảng 18–44.`, 'risk');renderUI();return;}
    if(f.pregnancies.some(p=>p.mother===mother)){addLog(`🤰 ${mother} đang mang thai, cần chờ sinh nở.`, 'normal');renderUI();return;}
    state.ap--;
    const healthFactor=female?Math.max(.45,Math.min(1.15,state.hp/70)):1;
    const selfProfile=state.fertility,partnerProfile=fertilityFor(person);
    selfProfile.attempts++;partnerProfile.attempts++;
    const chance=familyConceptionChance(motherAge)*healthFactor*
      fertilityFactor(selfProfile)*fertilityFactor(partnerProfile);
    if(Math.random()<chance){
      f.pregnancies.push({mother,father,dueTurn:state.lifetimeTurns+3,
        royalBlood:!!person.royalTitle||!!state.royalLineage,
        legitimacy:companionIndex>=0?'thu':'dich',
        surname:f.matrilocal&&state.gender==='M'&&f.primary
          ?f.primary.name.split(' ')[0]:state.name.split(' ')[0]});
      state.hap=Math.min(100,state.hap+3);
      addLog(`🪷 Tin vui: ${mother} mang thai với ${father}; dự sinh sau 3 quý.`, 'promo');
    }else{
      selfProfile.failed++;partnerProfile.failed++;
      addLog(`🍃 ${mother} và ${father} cầu tự, duyên con cái chưa đến trong quý này.`);
      if(partnerProfile.failed>=8&&partnerProfile.failed%8===0)
        addLog('🩺 Sau nhiều lần cầu tự chưa thành, đôi bên có thể cùng đến y quán để tìm hiểu; không thể kết luận vô sinh chỉ từ việc chưa có con.','normal');
    }
    renderUI();
  };

  // Thai sản chỉ áp dụng cho nhân vật nữ thuộc Văn/Võ/Nông/Công/Y/Nghệ.
  // Dùng lịch thai trong family.pregnancies và lịch hồi phục trong family.pending:
  // không phát sinh trường lưu mới, tương thích dữ liệu và Firestore bản trước.
  const MATERNITY_RETURN='🪷 Kết thúc một năm nghỉ thai sản, có thể trở lại công việc bình thường.';
  function maternityStatus(turn=state?.lifetimeTurns) {
    if(!state||state.gender!=='F'||!state.career||state.career==='thuong'||
      !Number.isFinite(turn)||!state.family)return null;
    const dates=[];
    for(const p of state.family.pregnancies||[]) {
      // Với nhân vật nữ, mọi thai kỳ ở gia môn đều là của chính nhân vật,
      // kể cả khi đã đổi tông họ sau lúc thụ thai.
      if(Number.isFinite(p.dueTurn))
        dates.push({startTurn:p.dueTurn-1,endTurn:p.dueTurn+3});
    }
    for(const p of state.family.pending||[]) {
      if(p.message===MATERNITY_RETURN&&Number.isFinite(p.dueTurn))
        dates.push({startTurn:p.dueTurn-4,endTurn:p.dueTurn});
    }
    return dates.filter(p=>turn>=p.startTurn&&turn<p.endTurn)
      .sort((a,b)=>b.endTurn-a.endTurn)[0]||null;
  }
   function familyAdvanceQuarter() {
    const f=state.family,cost=familyQuarterlyUpkeep();
    if(cost>0&&state.money>=cost){
      state.money-=cost;
      f.unpaidQuarters=0;
      if(f.arrears>0){const paid=Math.min(f.arrears,Math.floor(state.money*.15));state.money-=paid;f.arrears-=paid;}
      state.children.filter(c=>c.age<18&&c.custody!=='former').forEach(c=>c.bond=Math.min(100,(c.bond??72)+1));
    }else if(cost>0){
      f.arrears+=cost-state.money;state.money=0;f.unpaidQuarters++;
      f.harmony=Math.max(0,f.harmony-5);f.trust=Math.max(0,f.trust-3);
      if(f.primary)f.primary.affection=Math.max(0,f.primary.affection-6);
      state.children.filter(c=>c.age<18&&c.custody!=='former').forEach(c=>c.bond=Math.max(0,(c.bond??72)-2));
      state.hap=Math.max(0,state.hap-4);
      addLog(`⚠️ Gia đình thiếu ${formatMoney(f.arrears)} tiền sinh hoạt; gia hòa giảm.`, 'risk');
    }
    // Con ở cùng người phối ngẫu cũ vẫn được chu cấp và giữ tình thân.
    const remote=state.children.filter(c=>c.age<18&&c.custody==='former');
    const support=familyQuarterlySupport();
    if(support>0){
      if(state.money>=support){
        state.money-=support;
        remote.forEach(c=>c.bond=Math.min(100,(c.bond??72)+1));
        addLog(`👶 Gửi ${formatMoney(support)} cấp dưỡng cho ${remote.length} người con sống với phụ mẫu cũ.`);
      }else{
        f.arrears+=support-state.money;state.money=0;
        remote.forEach(c=>c.bond=Math.max(0,(c.bond??72)-3));
        addLog(`⚠️ Thiếu tiền cấp dưỡng cho con ở xa, Tình thân giảm. Tổng khoản thiếu ${formatMoney(f.arrears)}.`, 'risk');
      }
    }
    const born=f.pregnancies.filter(p=>p.dueTurn<=state.lifetimeTurns);
    f.pregnancies=f.pregnancies.filter(p=>p.dueTurn>state.lifetimeTurns);
    for(const pregnancy of born){
      if(state.gender==='F'&&state.career&&state.career!=='thuong'&&
         !f.pending.some(p=>p.message===MATERNITY_RETURN&&p.dueTurn===pregnancy.dueTurn+3)){
        f.pending.push({dueTurn:pregnancy.dueTurn+3,message:MATERNITY_RETURN,risk:false});
      }
      const count=Math.random()<.02?2:1;
      for(let i=0;i<count;i++){
        // Nhà trai ở rể thì con theo họ nhà gái; các gia đình khác theo họ nhân vật.
        const childSurname=pregnancy.surname||(f.matrilocal&&state.gender==='M'&&f.primary
          ?f.primary.name.split(' ')[0]:state.name.split(' ')[0]);
        const gender=Math.random()<.5?'F':'M';
        let name=childSurname+' '+childGivenName(gender);
        if(state.children.some(c=>c.name===name))name+=' '+(state.children.length+1);
        const former=f.formerSpouses.slice().reverse().find(p=>
          p.name===pregnancy.mother||p.name===pregnancy.father);
        const custody=former?.futureCustody==='former'?'former':'player';
        const child={name,age:0,gender,mother:pregnancy.mother,father:pregnancy.father,
          legitimacy:pregnancy.legitimacy,royalBlood:!!pregnancy.royalBlood,
          fertility:createFertilityProfile(),
          portraitSeed:Math.floor(Math.random()*1000000),
          bond:78,custody,guardian:custody==='former'?former.name:null,needsName:true};
        child.stats=newChildStats(child);
        state.children.push(child);
        addLog(`👶 ${pregnancy.mother} sinh ${gender==='M'?'con trai':'con gái'} ${familyChildTitle(child)}. Tạm gọi ${name}, chờ phụ mẫu đặt tên.`, 'promo');
      }
      state.hap=Math.min(100,state.hap+8);
      f.harmony=Math.min(100,f.harmony+3);
    }
    const pending=f.pending.filter(p=>p.dueTurn<=state.lifetimeTurns);
    f.pending=f.pending.filter(p=>p.dueTurn>state.lifetimeTurns);
    pending.forEach(p=>addLog(p.message===MATERNITY_RETURN?p.message:'📜 Gia môn nhân quả: '+p.message,p.risk?'risk':'promo'));
  }

   const KIN_GIVEN={
    M:['Minh Triết','Tử Hiên','Thanh Phong','Hoài Nam','Kinh Luân','Thiên Ân','Bá Đạt','Tử Kỳ','Văn Khải','Đức Huy','Trọng Nghĩa','Quang Vinh','Hữu Phước','Chí Thanh'],
    F:['Vân Du','Ngọc Khuê','Tĩnh Nhi','Minh Nguyệt','Thu Hà','Bích Ngọc','Uyển Nhi','Lan Chi','Diệu Linh','Thanh Tâm','Hải Đường','Tuệ Mẫn','Thục Đoan','Xuân Hương']
  };
  const kinGiven=g=>KIN_GIVEN[g][Math.floor(Math.random()*KIN_GIVEN[g].length)];
   function createKin(parentSurnames,playerAge=0,background=null){
    const s=parentSurnames||{};
    const fatherName=(s.fatherSurname||'Nguyễn')+' '+kinGiven('M');
    const motherName=(s.motherSurname||'Trần')+' '+kinGiven('F');
    const fAge=Math.max(22,playerAge+25+Math.floor(Math.random()*12));
    const mAge=Math.max(20,playerAge+22+Math.floor(Math.random()*12));
    const orphan=background?.tier==='Mồ côi';
    // "Mồ côi" gồm cả trẻ bị bỏ rơi, thất lạc và trường hợp cha mẹ đã qua đời.
    // Không tự tạo hai cha mẹ còn sống và có tên cho người chưa biết gốc gác.
    const deceased=orphan&&background?.name==='Con tội thần lưu đày';
    return {parents:[
      {role:'father',name:orphan?'Không rõ':fatherName,age:fAge,alive:!orphan&&fAge<96,
        status:orphan?(deceased?'deceased':'unknown'):'living'},
      {role:'mother',name:orphan?'Không rõ':motherName,age:mAge,alive:!orphan&&mAge<96,
        status:orphan?(deceased?'deceased':'unknown'):'living'}],
      clanKnown:!orphan,pending:[],funeralHistory:[],seq:0};
  }
   function mortalityChance(age,kind){
    let rate=age<5?.002:age<18?.00045:age<35?.0004:age<50?.001:
      age<65?.004:age<75?.012:age<85?.035:.09;
    if(kind==='parent'&&age<50)rate*=.75;
    if(state.world.phase==='dịch bệnh')rate*=2.2;
    if(state.world.phase==='biên chiến')rate*=1.4;
    if(state.family.unpaidQuarters>=2)rate+=.001;
    return Math.min(.28,rate);
  }
  function familyKinYear(){
    if(!state?.kin)return;
    for(const p of state.kin.parents)if(p.alive)p.age=Math.min(120,p.age+1);
  }
  function familyMortalityQuarter(){
    if(!state||!state.kin)return;
    const k=state.kin;
    for(const parent of k.parents){
      if(parent.alive&&Math.random()<mortalityChance(parent.age,'parent')){
        parent.alive=false;relativeDeath(parent.role,parent.name,parent.age);
      }
    }
    const primary=state.family.primary;
    if(primary&&Math.random()<mortalityChance(primary.age,'spouse')){
      relativeDeath('spouse',primary.name,primary.age);
      state.family.primary=null;state.spouse=null;
      state.family.pregnancies=state.family.pregnancies.filter(x=>x.mother!==primary.name);
      // REBUILD: royalCourt release flag absent; royal marriage remains outside this slice.
    }
    const surviving=[];
    for(const person of state.family.companions){
      if(Math.random()<mortalityChance(person.age,'companion')){
        relativeDeath('companion',person.name,person.age);
        state.family.pregnancies=state.family.pregnancies.filter(x=>x.mother!==person.name);
      }else surviving.push(person);
    }
    state.family.companions=surviving;
    const livingChildren=[];
    for(const child of state.children){
      const rate=mortalityChance(child.age,'child')*(child.custody==='former'?.65:1);
      if(Math.random()<rate){
        relativeDeath('child',child.name,child.age);
      }else livingChildren.push(child);
    }
    state.children=livingChildren;
  }
   const CHILD_NAMES={
    M:['Minh Triết','Tử Hiên','Thanh Phong','Hoài Nam','Kinh Luân','Thiên Ân','Bá Đạt','Tử Kỳ','Văn Khải','Đức Huy','Gia Bảo','Trọng Nghĩa'],
    F:['Vân Du','Ngọc Khuê','Tĩnh Nhi','Minh Nguyệt','Thu Hà','Bích Ngọc','Uyển Nhi','Lan Chi','Diệu Linh','Thanh Tâm','Hải Đường','Tuệ Mẫn']
  };
  function childGivenName(gender){const a=CHILD_NAMES[gender==='M'?'M':'F'];return a[Math.floor(Math.random()*a.length)];}
   function createFertilityProfile(legacy=false){
    const roll=legacy?0:Math.random();
    return {kind:roll<.92?'normal':roll<.99?'low':'blocked',
      treatable:roll<.998,known:false,attempts:0,failed:0,examinedAt:null,
      history:[],treatment:null,affected:false};
  }
  function sanitizeFertilityProfile(raw,legacy=false){
    const base=createFertilityProfile(true),r=raw&&typeof raw==='object'?raw:null;
    if(!r)return legacy?base:createFertilityProfile();
    const kind=['normal','low','blocked'].includes(r.kind)?r.kind:'normal';
    return {kind,treatable:kind!=='blocked'||r.treatable===true,known:!!r.known,
      attempts:Math.max(0,Math.min(10000,Math.floor(Number(r.attempts)||0))),
      failed:Math.max(0,Math.min(10000,Math.floor(Number(r.failed)||0))),
      examinedAt:Number.isFinite(r.examinedAt)?r.examinedAt:null,
      history:Array.isArray(r.history)?r.history.filter(x=>typeof x==='string').slice(-30):[],
      treatment:r.treatment&&typeof r.treatment==='object'&&
        ['rest','deep','master'].includes(r.treatment.kind)&&Number.isFinite(r.treatment.dueTurn)?{
          kind:r.treatment.kind,dueTurn:r.treatment.dueTurn,
          chance:Math.max(0,Math.min(1,Number(r.treatment.chance)||0))}:null,
      affected:!!r.affected};
  }
  function createFertilityChronicle(){return {seen:[],pending:[],completed:0,history:[],lastTurn:-999,vowNoSecondary:false,adoptions:0,adoptPermit:false};}
   function fertilityFor(partner){
    if(!partner.fertility)partner.fertility=createFertilityProfile();
    return partner.fertility;
  }
   function fertilityFactor(f){return !f||f.kind==='normal'?1:f.kind==='low'?.35:0;}
 return {MATERNITY_RETURN,familyAdvanceQuarter,familyMortalityQuarter,familyKinYear,childAdvanceYear,maternityStatus,createKin,createFertilityProfile,haveChild:window.haveChild,familyQuarterlyUpkeep};
}

// REBUILD entry points: old saves are rejected by validFamily; no invented migration dates.
export function initFamily(s,rng=Math.random){
 const f=s.family,r=runtime(s,undefined,rng);
 Object.assign(f,{quarterVersion:1,pregnancies:[],pending:[],formerSpouses:[],arrears:0,unpaidQuarters:0,lastSettledTurn:s.lifetimeTurns,lastMortalityTurn:s.lifetimeTurns});
 f.pregnancy=null;s.fertility=r.createFertilityProfile();if(f.primary)f.primary.fertility=r.createFertilityProfile();f.companions.forEach(p=>p.fertility=r.createFertilityProfile());
 s.kin=r.createKin({fatherSurname:s.name.split(' ')[0]},s.age,s.bg);return s;
}
function use(s,write,rng,fn){
 const f=s.family;f.children.forEach(c=>{c.gender=c.gender==='Nữ'?'F':c.gender==='Nam'?'M':c.gender;});
 try{return fn(runtime(s,write,rng));}finally{
 f.children.forEach(c=>{c.gender=c.gender==='F'?'Nữ':c.gender==='M'?'Nam':c.gender;c.id ||= crypto.randomUUID();c.birthYear ??= s.year-c.age;});f.unpaid=f.unpaidQuarters;
 }
}
export function maternityStatus(s,turn=s.lifetimeTurns){return runtime(s).maternityStatus(turn);}
export function newPartnerFertility(s,p,rng){p.fertility=runtime(s,undefined,rng).createFertilityProfile();}
export function familyYear(s,write,rng){return use(s,write,rng,r=>{for(const c of s.family.children){c.age++;r.childAdvanceYear(c);}if(s.family.primary)s.family.primary.age++;s.family.companions.forEach(p=>p.age++);r.familyKinYear();});}
export function familyQuarter(s,write,rng){if(s.family.lastSettledTurn===s.lifetimeTurns)return;return use(s,write,rng,r=>{r.familyAdvanceQuarter();s.family.lastSettledTurn=s.lifetimeTurns;});}
export function mortalityQuarter(s,write,rng){if(s.family.lastMortalityTurn===s.lifetimeTurns)return;return use(s,write,rng,r=>{r.familyMortalityQuarter();s.family.lastMortalityTurn=s.lifetimeTurns;});}
export function conceive(s,index,write,rng){if(!Number.isInteger(index)||index < -1||index>=s.family.companions.length||s.age<18)return false;return use(s,write,rng,r=>{let ap=s.ap;r.haveChild(index);return s.ap<ap;});}
export function maternityQuarter(s,write=()=>{}){
 const leave=maternityStatus(s);if(!leave)return;
 if(s.lifetimeTurns===leave.startTurn)write(s,'🤰 Bắt đầu kỳ nghỉ thai sản một năm. Công việc được điều chỉnh theo nghề; Thương đạo không áp dụng.');
 if(s.career==='nong'){
 const f=s.farm;
 // REBUILD: existing farm has land, not rented/fields; do not add new land assets.
 const wage=Math.max(120,Math.ceil(120+(f.land+(f.rented||0))*18+(f.fields||[]).length*25));
 const paid=Math.min(s.money,wage);s.money-=paid;if(paid<wage)f.debt=(f.debt||0)+wage-paid;
 write(s,'🌾 Thuê người chăm điền trang kỳ thai sản: '+formatMoney(wage)+'/quý'+(paid<wage?' (thiếu '+formatMoney(wage-paid)+' chuyển thành nợ điền trang)':'')+'.');
 }
}
export function resolveFuneral(s,id,choice,write=()=>{}){
 if(!s||!s.kin)return false;
 const k=s.kin,index=k.pending.findIndex(x=>x.id===id);
 if(index<0||!Number.isInteger(choice)||choice<0||choice>2)return false;
 const f=k.pending[index],extra=choice===0?0:choice===1?f.base:f.base*3;
 if(extra>s.money)return false;if(extra)charge(s,extra);
 const record=k.funeralHistory.find(x=>x.id===id);
 if(record){record.paid+=extra;record.style=['Giản dị','Chu toàn','Trọng thể'][choice];}
 const cap=n=>Math.max(0,Math.min(100,n));
 if(choice===0)s.vir=cap(s.vir+.5);
 if(choice===1){s.vir=cap(s.vir+1.5);s.hap=cap(s.hap+1);}
 if(choice===2){s.vir=cap(s.vir+2);s.fam=cap(s.fam+2);}
 k.pending.splice(index,1);write(s,'🕯️ Lo tang lễ '+record?.style+' cho '+f.name+', chi thêm '+formatMoney(extra)+'.');return true;
}
export function validFamily(s){try{
 const f=s.family,k=s.kin,num=v=>Number.isFinite(v)&&v>=0&&v<=1e12,int=v=>num(v)&&Number.isInteger(v),text=v=>typeof v==='string'&&v.length<=200,role=v=>['father','mother','spouse','companion','child','player'].includes(v),profile=p=>p&&['normal','low','blocked'].includes(p.kind)&&int(p.attempts)&&int(p.failed),arr=(a,n,fn)=>Array.isArray(a)&&a.length<=n&&a.every(fn);
 return f.quarterVersion===1&&!f.pregnancy&&arr(f.pregnancies,5,p=>p&&int(p.dueTurn)&&text(p.mother)&&text(p.father))&&arr(f.pending,200,p=>p&&int(p.dueTurn)&&text(p.message))&&arr(f.formerSpouses,200,p=>p&&text(p.name))&&num(f.arrears)&&int(f.unpaidQuarters)&&int(f.lastSettledTurn)&&f.lastSettledTurn<=s.lifetimeTurns&&int(f.lastMortalityTurn)&&f.lastMortalityTurn<=s.lifetimeTurns&&profile(s.fertility)&&(!f.primary||profile(f.primary.fertility))&&f.companions.every(p=>profile(p.fertility))&&k&&int(k.seq)&&Array.isArray(k.parents)&&k.parents.length===2&&k.parents.every(p=>p&&num(p.age)&&p.age<=150&&text(p.name)&&['father','mother'].includes(p.role)&&typeof p.alive==='boolean')&&arr(k.pending,70,p=>p&&text(p.id)&&text(p.name)&&role(p.role)&&num(p.age)&&num(p.base))&&arr(k.funeralHistory,70,p=>p&&text(p.id)&&text(p.name)&&role(p.role)&&num(p.age)&&num(p.paid)&&num(p.owed)&&int(p.turn));
 }catch{return false;}}

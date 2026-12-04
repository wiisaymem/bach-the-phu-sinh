// 6B-11 D acceptance fixtures. Source tables/effect reference inline-8 L7659-7732;
// source causal ID membership L676-696; priority L10967/L10423/L12699;
// guard L12672, ancestral L12412/12432, immediate L13417. Read 2026-12-04.
// REBUILD test harness/adapter; isolated objects only; no persistence/network writes.
import {engine as E,eventQueue as Q,dynasty as D,systems as S} from './6b11-core.js?v=6b11-d1';
const {rollBirthData,advance,choose,record}=E,{annualDynasty,inheritDynasty,validDynasty}=D,{journal}=S;
const FAMILY_ORACLE=[
 {
  "id": "female_husband",
  "title": "Chính Phu Xin Quyền Quản Gia",
  "story": "Chính phu mong được đứng ra quản lý một phần sổ thu chi gia đình. Người nhà nhắc rằng quyền quyết định vẫn thuộc nữ chủ.",
  "choices": [
   [
    "Giao chàng một phần sổ thu chi",
    {
     "harmony": 8,
     "trust": 6,
     "money": 120
    }
   ],
   [
    "Cùng chàng ghi sổ quản gia",
    {
     "harmony": 10,
     "int": 1,
     "money": -120
    }
   ],
   [
    "Giữ quyền quản gia cho mình",
    {
     "trust": -7,
     "harmony": -4,
     "fam": 1
    }
   ],
   [
    "Mời người thân đứng ra phân xử",
    {
     "harmony": -5,
     "fam": 2,
     "money": -180
    }
   ]
  ],
  "followups": [
   "Chính phu cân đối thu chi tốt, tiền dành dụm tăng lên.",
   "Đôi người cùng giữ sổ, tín nhiệm ngày càng sâu.",
   "Phát hiện thất thoát nhỏ và kịp thời chấn chỉnh.",
   "Một người thân không phục quyền nữ chủ, gây dị nghị.",
   "Việc chia quyền khiến vợ chồng tranh lời.",
   "Chi tiêu bất ngờ khiến ngân quỹ gia đình hao hụt."
  ]
 },
 {
  "id": "female_junior",
  "title": "Tiểu Phu Tranh Sủng",
  "story": "Một tiểu phu cho rằng chính phu được ưu ái quá mức, xin được dự phần việc trong nhà.",
  "choices": [
   [
    "An ủi, đối xử công bằng",
    {
     "harmony": 10,
     "money": -160
    }
   ],
   [
    "Giao tiểu phu quản sổ thu chi",
    {
     "trust": 3,
     "money": 130
    }
   ],
   [
    "Giữ nguyên tôn ti trong phủ",
    {
     "harmony": -8,
     "trust": -2
    }
   ],
   [
    "Mở gia yến hòa giải",
    {
     "harmony": 12,
     "money": -300
    }
   ]
  ],
  "followups": [
   "Tiểu phu chăm lo gia nghiệp, được mọi người ghi nhận.",
   "Chính phu và tiểu phu hòa giải trước tộc đường.",
   "Hai bên cùng san sẻ việc nhà, gia hòa tăng.",
   "Lời dị nghị từ người quen lan ra ngoài phố.",
   "Một tiểu phu ôm hờn, việc quản gia bị chậm.",
   "Gia yến bất thành, người thân xin ở riêng."
  ]
 },
 {
  "id": "matrilocal",
  "title": "Lời Gièm Pha Chuyện Ở Rể",
  "story": "Trong buổi họp tộc, có người chê bạn nghèo sính lễ nên phải ở rể. Phụ mẫu nhà vợ chờ xem cách bạn ứng xử.",
  "choices": [
   [
    "Nhẫn nhịn, lấy tài năng chứng minh",
    {
     "int": 1,
     "harmony": 6,
     "fam": 2
    }
   ],
   [
    "Cùng vợ đứng ra giải thích",
    {
     "trust": 7,
     "harmony": 8
    }
   ],
   [
    "Đáp trả trước tộc lão",
    {
     "fam": -3,
     "harmony": -8
    }
   ],
   [
    "Góp tiền tu sửa từ đường",
    {
     "money": -500,
     "fam": 5
    }
   ]
  ],
  "followups": [
   "Tộc trưởng cảm phục, giao bạn giúp trông coi sản nghiệp.",
   "Vợ đứng ra bảo vệ danh dự của bạn.",
   "Một món nợ nhà ngoại được xóa nhờ công lao.",
   "Người trong tộc tiếp tục coi nhẹ tiếng nói của bạn.",
   "Lời qua tiếng lại làm vợ chồng bất hòa.",
   "Gia đình yêu cầu bạn chứng minh năng lực bằng một việc khó."
  ]
 },
 {
  "id": "male_consortrift",
  "title": "Chính Thất Và Thiếp Bất Hòa",
  "story": "Chính thất trách bạn quá thiên vị một người thiếp. Nội viện chia thành hai phe, ảnh hưởng cả chuyện chi tiêu.",
  "choices": [
   [
    "Công khai chia đều sinh hoạt phí",
    {
     "harmony": 11,
     "money": -140
    }
   ],
   [
    "An ủi và tôn trọng chính thất",
    {
     "trust": 9,
     "harmony": 5
    }
   ],
   [
    "Bênh vực người thiếp được sủng ái",
    {
     "harmony": -17,
     "trust": -11
    }
   ],
   [
    "Mời trưởng bối hòa giải",
    {
     "harmony": 6,
     "fam": -1,
     "money": -200
    }
   ]
  ],
  "followups": [
   "Hai bên cùng lo việc nhà, hòa khí phục hồi.",
   "Chính thất bớt lo lắng, hai người thêm tin tưởng nhau.",
   "Người thiếp chủ động xin giảm chi phí.",
   "Một bên bỏ về nhà mẹ đẻ nhiều tháng.",
   "Tranh chấp lan đến chuyện phân chia trách nhiệm trong nhà.",
   "Gia đình bị người ngoài đem chuyện nội viện ra đàm tiếu."
  ]
 },
 {
  "id": "secondary_child",
  "title": "Con Thứ Muốn Theo Học",
  "story": "Một người con thứ xin theo học cùng các anh chị đích xuất. Gia nhân lo rằng chuyện học hành sẽ gây tranh địa vị.",
  "choices": [
   [
    "Cho tất cả con cùng học",
    {
     "money": -350,
     "harmony": 8,
     "int": 1
    }
   ],
   [
    "Mời thầy riêng cho con thứ",
    {
     "money": -500,
     "harmony": 4
    }
   ],
   [
    "Chỉ cho con thứ học nghề gia đình",
    {
     "money": 80,
     "trust": -4
    }
   ],
   [
    "Hỏi nguyện vọng từng người con",
    {
     "harmony": 11,
     "int": 1
    }
   ]
  ],
  "followups": [
   "Con thứ bộc lộ tài năng, được thầy đồ khen ngợi.",
   "Bạn học trong lớp giúp đỡ nhau cùng tiến bộ.",
   "Một người con tiến bộ rõ rệt sau kỳ khảo hạch.",
   "Con thứ tủi thân, giảm lòng hiếu kính.",
   "Lời so sánh từ người thân khiến con trẻ buồn lòng.",
   "Người trong nhà bàn việc cho con học theo sở trường."
  ]
 },
 {
  "id": "household_shortage",
  "title": "Gia Phủ Thiếu Tiền Nuôi Dưỡng",
  "story": "Chi phí nuôi dưỡng người phối ngẫu, tiểu phòng hoặc con cái đã thiếu một quý. Người trong nhà chờ bạn định liệu.",
  "choices": [
   [
    "Bán bớt hàng dự trữ",
    {
     "money": 550,
     "harmony": 5
    }
   ],
   [
    "Cắt khoản xa xỉ trong phủ",
    {
     "money": 220,
     "harmony": -2
    }
   ],
   [
    "Đi làm thêm để bù chi phí",
    {
     "money": 380,
     "hp": -2
    }
   ],
   [
    "Vay người thân tạm trang trải",
    {
     "money": 700,
     "fam": -3
    }
   ]
  ],
  "followups": [
   "Sổ chi tiêu được sắp xếp lại, gia đạo dần ổn định.",
   "Người thân cùng tìm thêm cách kiếm sống.",
   "Người phối ngẫu tìm cách góp tiền giúp vượt khó.",
   "Khoản vay đến hạn, họ hàng thúc giục trả nợ.",
   "Thiếu thốn khiến người nhà nảy sinh tranh cãi.",
   "Danh vọng giảm khi gia đình bị đồn nợ nần."
  ]
 },
 {
  "id": "daughter_estate",
  "title": "Trưởng Nữ Xin Chăm Điền Sản",
  "story": "Người con gái trưởng thành xin tham gia việc quản gia. Một số họ hàng vẫn muốn dành quyền này cho con trai.",
  "choices": [
   [
    "Giao nàng quản một phần gia nghiệp",
    {
     "money": 240,
     "harmony": 6
    }
   ],
   [
    "Cho học sổ sách trước khi giao quyền",
    {
     "money": -180,
     "int": 1,
     "trust": 5
    }
   ],
   [
    "Để cả con trai lẫn con gái cùng thử",
    {
     "harmony": 9,
     "trust": 4
    }
   ],
   [
    "Từ chối theo lời người trong tộc",
    {
     "harmony": -6,
     "fam": 1
    }
   ]
  ],
  "followups": [
   "Trưởng nữ quản tiền giỏi, gia sản tăng trưởng.",
   "Anh chị em hợp sức mở cửa hàng mới.",
   "Nàng được nhà quyền quý ngỏ ý hôn phối.",
   "Người trong tộc bất mãn vì thay đổi phép cũ.",
   "Trưởng nữ rời nhà tìm cơ nghiệp riêng.",
   "Sổ điền sản có thiếu sót, gia tộc phải cùng sửa chữa."
  ]
 },
 {
  "id": "heir_duty",
  "title": "Bàn Chuyện Người Nối Dõi",
  "story": "Trưởng tộc muốn biết ai sẽ gánh vác gia nghiệp. Đích thứ, nam nữ và tài năng của mỗi người đều được đưa ra bàn luận.",
  "choices": [
   [
    "Lấy tài năng và đức hạnh làm đầu",
    {
     "trust": 7,
     "harmony": 4
    }
   ],
   [
    "Giữ thứ tự đích trưởng truyền thống",
    {
     "fam": 3,
     "harmony": -3
    }
   ],
   [
    "Chia của công bằng theo khế ước",
    {
     "money": -300,
     "harmony": 11
    }
   ],
   [
    "Hoãn định kế vị, tiếp tục quan sát",
    {
     "trust": -3,
     "harmony": 1
    }
   ]
  ],
  "followups": [
   "Người con được chọn chăm lo tốt gia nghiệp.",
   "Con cái cùng bàn bạc và tôn trọng quyết định trong nhà.",
   "Người thân khen nhà bạn giữ phép công bằng.",
   "Một người con bất mãn, muốn lập nghiệp riêng.",
   "Họ hàng cãi vã chuyện chúc thư kéo dài.",
   "Việc phân chia tài sản gây hao hụt gia nghiệp và danh vọng."
  ]
 }
];
const CAUSAL_IDS=["0:46","extra:0:18","0:34","0:24","0:40","0:16","0:6","extra:0:6","extra:0:16","0:32","0:43","0:9","0:3","0:13","0:47","0:5","extra:0:17","0:37","0:14","0:11","0:36","0:45","0:19","0:48","0:41","extra:0:10","0:12","0:7","extra:0:4","extra:0:1","extra:0:15","0:20","extra:0:9","0:15","extra:0:7","0:35","0:4","0:39","0:33","0:27","0:44","extra:0:20","extra:0:8","extra:0:0","0:10","0:18","extra:0:21","extra:8:21","8:16","8:23","extra:8:17","8:34","extra:8:5","extra:8:1","8:19","8:1","extra:8:9","extra:8:12","8:5","8:30","8:21","extra:8:13","8:32","extra:8:10","extra:8:8","8:4","8:35","extra:8:2","extra:8:19","8:3","8:13","8:47","8:22","extra:8:7","8:8","8:26","8:48","8:14","8:6","8:44","extra:8:11","extra:8:0","8:45","8:15","8:0","8:37","extra:8:4","8:46","8:36","8:49","8:20","8:9","extra:8:18","8:28","15:35","15:8","15:18","15:13","15:4","15:5","15:24","15:6","extra:15:6","extra:15:19","15:40","15:11","15:44","15:48","extra:15:15","extra:15:1","15:26","extra:15:14","extra:15:11","15:30","extra:15:5","15:36","15:1","extra:15:12","15:34","15:43","15:0","15:45","extra:15:16","15:9","15:10","15:22","15:12","15:47","15:33","15:49","15:17","15:25","15:14","extra:15:8","extra:15:10","extra:15:2","15:32","15:21","extra:15:0","15:46","15:28","extra:25:17","25:11","25:2","extra:25:21","25:30","25:26","extra:25:2","25:49","25:12","25:34","25:36","25:39","25:40","25:45","extra:25:19","25:3","25:48","25:46","25:1","25:21","25:13","25:43","25:32","extra:25:9","25:42","25:14","25:41","25:5","extra:25:11","25:7","extra:25:13","25:15","25:16","25:19","extra:25:18","extra:25:15","25:6","extra:25:4","extra:25:8","extra:25:20","25:24","extra:25:7","25:33","extra:25:6","25:9","25:31","25:17","40:36","40:30","extra:40:14","extra:40:9","40:22","40:23","40:20","extra:40:8","40:25","40:27","40:33","40:35","40:34","extra:40:6","extra:40:10","40:8","40:38","extra:40:16","40:44","40:46","extra:40:3","40:6","40:21","40:32","40:10","40:7","40:19","40:12","extra:40:1","40:9","40:39","extra:40:2","extra:40:5","extra:40:12","40:15","extra:40:20","extra:40:4","40:5","40:48","extra:40:13","40:42","40:31","40:45","40:16","40:1","40:29","60:44","60:24","60:49","60:26","60:4","60:34","60:38","extra:60:4","extra:60:10","extra:60:6","60:15","60:20","60:29","60:40","extra:60:2","60:5","60:1","60:48","extra:60:1","extra:60:0","60:30","60:32","60:27","extra:60:19","60:19","60:17","60:18","60:6","60:0","extra:60:12","60:23","extra:60:11","60:42","extra:60:20","60:3","60:10","60:8","extra:60:18","60:39","extra:60:17","extra:60:13","60:35","60:47","60:12","60:46","extra:60:15"];
const copy=x=>JSON.parse(JSON.stringify(x));
function randomWith(rng,fn){const old=Math.random;Math.random=rng;try{return fn();}finally{Math.random=old;}}
function seed(age=24,step=0){return randomWith(()=>.5,()=>{
 const s=rollBirthData('D fixture');Object.assign(s,{age,stepInYear:step,lifetimeTurns:age*4+step,periodIndex:0,year:age-3,ap:age>14?2:1,hp:95,int:60,vir:60,hap:60,fam:60,money:1000000,pending:null,dead:false,career:null,log:[]});
 s.bg={...s.bg,tier:'Bình dân'};s.world.phase='thái bình';s.world.nextChange=1e9;
 s.realm.emperorAge=25;s.realm.faction=null;s.family.primary=null;
 s.family.companions=[];s.family.children=[];s.family.seen={};s.family.event=null;
 s.family.harmony=60;s.family.trust=60;s.family.unpaid=0;s.family.unpaidQuarters=0;
 s.kin.pending=[];s.kin.parents=s.kin.parents.map(p=>({...p,alive:false,status:'unknown'}));s.pendingConsequences=[];s.causalSeeds=[];
 s.completedConsequences=0;s.storyFlags={};s.storyPending=[];s.sonInLawLoans=[];
 return s;
});}
function partner(s){s.gender='Nữ';s.family.primary={name:'Lê Fixture',age:25,affection:60,enteredAt:0,fertility:{kind:'blocked',attempts:0,failed:0}};return s;}
function child(s,extra={}){const c={id:'d-child',name:'Trần Con',gender:'Nam',age:10,legitimacy:'dich',custody:'current',bond:72,stats:{hp:80,int:50,vir:50,hap:50,fam:20},...extra};s.family.children.push(c);return c;}
function effectReference(s,eff){
 const state=new Proxy(s,{get(t,k){return k==='children'?t.family.children:t[k];}});
   function applyFamilyEventEffect(eff) {
    const f=state.family;
    for(const [key,value] of Object.entries(eff)){
      if(key==='harmony'||key==='trust')f[key]=Math.max(0,Math.min(100,f[key]+value));
      else if(['int','fam','hap','hp','vir'].includes(key))state[key]=Math.max(0,Math.min(100,state[key]+value));
      else if(key==='money')state.money=Math.max(0,state.money+value);
    }
    if(f.primary && Number.isFinite(eff.harmony))
      f.primary.affection=Math.max(0,Math.min(100,f.primary.affection+Math.round(eff.harmony*.55)));
    if(state.children.length && Number.isFinite(eff.harmony))
      state.children.filter(c=>c.age<18&&c.custody!=='former').forEach(c=>
        c.bond=Math.max(0,Math.min(100,(c.bond??72)+Math.round(eff.harmony*.2))));
  }
 applyFamilyEventEffect(eff);
}
const view=s=>({money:s.money,int:s.int,fam:s.fam,hp:s.hp,hap:s.hap,vir:s.vir,harmony:s.family.harmony,trust:s.family.trust,affection:s.family.primary?.affection,bonds:s.family.children.map(c=>c.bond)});

function forceFamily(s,id){const c=Q.eventRuntime(s).data.FAMILY_EVENTS.filter(e=>e.when()),i=c.findIndex(e=>e.id===id);if(i<0)throw Error('Fixture not eligible: '+id);let n=0;return Q.openQueue(s,'family',null,()=>n++===0?.1:(i+.1)/c.length);}
function household(id){const s=partner(seed(38));s.family.primary.fertility={kind:'blocked',attempts:0,failed:0};s.family.companions=[{name:'Fixture Tiểu',age:25,affection:60,fertility:{kind:'blocked',attempts:0,failed:0}}];s.family.matrilocal=true;s.family.unpaidQuarters=1;child(s,{legitimacy:'thu',gender:'Nữ',age:16});child(s,{id:'former',custody:'former'});child(s,{id:'adult',age:18});if(id==='male_consortrift')s.gender='Nam';return s;}
const selected=s=>s.eventQueues.modal?.recipe||s.eventQueues.external;
export function runEventQueueTests(){let tested=0,failed=0,group='',failures=[],groups={};
 const eq=(a,b,label)=>{tested++;groups[group]??={tested:0,failed:0};groups[group].tested++;if(JSON.stringify(a)!==JSON.stringify(b)){failed++;groups[group].failed++;if(failures.filter(x=>x.group===group).length<12)failures.push({group,label,actual:a,expected:b});}};
 const run=(n,fn)=>{group=n;try{fn();}catch(e){eq(String(e.message||e),'no exception','fixture exception');}};
 run('log120-all-shared-sinks',()=>{for(const [name,write] of [['record',record],['journal',journal],['queue',Q.queueLog]])for(const count of [0,1,119,120,121,200]){const s=seed();for(let i=0;i<count;i++)write(s,'L'+i,'risk');eq(s.log.length,Math.min(120,count),name+' cap '+count);if(count){eq(s.log[0],{age:24,period:'Nửa Đầu Năm (Xuân – Hạ)',text:'L'+(count-1),type:'risk'},name+' schema');eq(s.log.at(-1).text,'L'+Math.max(0,count-120),name+' oldest');}}});
 run('eight-family-verbatim-effect-and-JSON',()=>{for(const e of FAMILY_ORACLE)for(let i=0;i<4;i++)for(let b=0;b<6;b++){
  let s=household(e.id),expected=copy(s);effectReference(expected,e.choices[i][1]);eq(forceFamily(s,e.id),true,e.id+' open');eq(s.family.seen[e.id],s.lifetimeTurns,'seen on open');eq(validDynasty(copy(s)),true,'dialog validates before choice');
  s=copy(s);let n=0;const result=Q.resolveQueue(s,i,undefined,()=>n++===0?(b>=3?0:.999):((b%3)+.1)/3);eq(result.ok,true,'choice resolves');eq(view(s),view(expected),e.id+' choice '+i+' branch '+b);eq(s.log[0].text,'🏮 '+e.title+': '+e.choices[i][0]+'. '+e.followups[b],'verbatim log');
  eq(Q.describeQueue(s)?.body,e.followups[b],'same-click result');eq(validDynasty(copy(s)),true,'result JSON validates');const stats=view(s);s=copy(s);eq(Q.resolveQueue(s,0).ok,true,'ack after reload');eq(view(s),stats,'no replay double effect');eq(s.eventQueues.modal,null,'closed');
 }});
 run('family-gates-cooldown-point',()=>{for(const [age,hasSpouse,roll,want] of [[17,true,.1,false],[24,false,.1,false],[24,true,.129,true],[24,true,.13,false],[24,true,.44,false]]){const s=seed(age);if(hasSpouse)partner(s);eq(Q.openQueue(s,'family',null,()=>roll),want,'spouse/18/.13 '+[age,hasSpouse,roll]);}
  for(const gap of [11,12]){const s=partner(seed());s.family.seen.female_husband=s.lifetimeTurns-gap;eq(Q.openQueue(s,'family',null,()=>.1),gap>=12,'cooldown '+gap);}
  const s=seed(38);s.gender='Nam';s.family.primary={name:'Fixture',age:30,affection:60,fertility:{kind:'blocked',attempts:0,failed:0}};child(s,{age:18});s.family.seen.heir_duty=1;eq(Q.openQueue(s,'family',null,()=>.1),false,'heir once');
  const a=partner(seed(26,2));randomWith(()=>.1,()=>annualDynasty(a,true));eq(a.family.event,null,'no annual family draw');randomWith(()=>.12,()=>advance(a));eq(selected(a),'family','one after-click family event');eq(a.lifetimeTurns,108,'full two quarters');
 });
 run('urgent-stage-dueTurn-order',()=>{const rows=[];for(const urgent of [false,true])for(const stage of [1,2])for(const dueTurn of [99,100,101])rows.push({urgent,stage,dueTurn,id:rows.length});for(const a of rows)for(const b of rows)for(const turn of [98,99,100,101]){const q=[a,b],before=copy(q),expected=q.filter(x=>x.dueTurn<=turn).sort((a,b)=>Number(!!b.urgent)-Number(!!a.urgent)||b.stage-a.stage||a.dueTurn-b.dueTurn)[0]||null;eq(Q.selectDue(q,turn),expected,'source sort');eq(q,before,'does not mutate queue');}});
 run('causal-immediate-two-stages-save',()=>{const data=Q.eventRuntime(seed()).data;for(const g of data.LIFE_EVENTS){const id=CAUSAL_IDS.find(x=>x.startsWith(g.min+':')),i=Number(id.split(':')[1]);let s=seed(Math.max(4,g.min));s.pending={id,event:g.events[i]};const clock=s.lifetimeTurns,ap=s.ap;
  eq(randomWith(()=>.5,()=>choose(s,0)),true,'life choice');eq(s.causalSeeds.includes(id),true,'seed once');eq(s.pendingConsequences[0]?.dueTurn,clock,'same-turn stage1');eq(s.pendingConsequences[0]?.urgent,true,'urgent');E.resumeImmediate(s);eq(selected(s),'causal','immediate stage1');s=copy(s);eq(validDynasty(s),true,'stage1 JSON');eq(Q.resolveQueue(s,0,undefined,()=>.5).ok,true,'respond');E.resumeImmediate(s);eq(s.pendingConsequences[0]?.stage,2,'stage2 due now');eq(s.pendingConsequences[0]?.dueTurn,clock,'no delay');eq(selected(s),'causal','stage2 immediate');s=copy(s);eq(Q.resolveQueue(s,0).ok,true,'finish');E.resumeImmediate(s);eq(s.pendingConsequences.length,0,'drained');eq(s.completedConsequences,1,'completed once');eq([s.lifetimeTurns,s.ap],[clock,ap],'no clock/AP cost');
 }});
 run('collision-global-priority',()=>{const episode={seedId:'0:46',eventTitle:'Fixture',style:'help',choiceLabel:'Fixture',originAge:4,branch:0,stage:1,dueTurn:0,urgent:true};
  for(const first of ['funeral','causal','merchant','farm']){const s=seed(24);s.pendingConsequences=[copy(episode)];s.career='merchant';s.merchant.crisis={};s.farm.pending=[{id:'f01',stage:1,dueTurn:0}];s.kin.pending=[{id:'fixture',name:'Fixture',role:'father',age:60,base:100}];if(first!=='funeral')s.kin.pending=[];if(['merchant','farm'].includes(first))s.pendingConsequences=[];if(first==='farm'){s.career='nong';s.merchant.crisis=null;}let calls=0;Q.queueAfterTurn(s,{rebel:()=>{calls++;return true;}},()=>.9);eq(selected(s),first,first+' wins');eq(calls,0,'lower priorities not called');}
  const s=seed();s.pendingConsequences=[{...episode,eventTitle:'normal',stage:2,urgent:false},{...episode,eventTitle:'urgent'}];Q.openQueue(s,'causal');eq(Q.describeQueue(s).body.includes('urgent'),true,'urgent stage1 before normal stage2');
 });
 run('immediate-order-and-blockers',()=>{const s=seed();Q.queueImmediateOutcome(s,'farm');Q.queueImmediateOutcome(s,'story');Q.queueImmediateOutcome(s,'life');Q.queueImmediateOutcome(s,'rebel');eq(s.eventQueues.immediate,['life','farm','story','rebel'],'life unshift others push');for(const blocker of ['dead','practice','modal']){const a=copy(s);if(blocker==='dead')a.dead=true;if(blocker==='practice')a.professions.practice={};if(blocker==='modal')a.eventQueues.modal={};eq(Q.drainImmediate(a),false,'blocked '+blocker);eq(a.eventQueues.immediate,s.eventQueues.immediate,'not consumed '+blocker);}eq(Q.drainImmediate(s),false,'drain no handler opens');eq(s.eventQueues.immediate,[],'drained unmatched');});
 run('age-name-death-stage-AP',()=>{for(const [age,step] of [[7,0],[14,2],[24,2],[39,2],[59,2]]){const s=seed(age,step);randomWith(()=>.12,()=>advance(s));eq(selected(s),'chapter','stage '+s.age);eq(s.encounters?.history?.length||0,0,'no general roll');}
 const a=seed(18,2);randomWith(()=>.12,()=>advance(a));eq(selected(a),'proposal','age19 proposal');eq(a.dead,false,'proposal before death');const b=partner(seed(94,2));child(b,{age:0,needsName:true});randomWith(()=>.12,()=>advance(b));eq(selected(b),'name','name before95 death');eq(b.dead,false,'name guard');const c=seed(94,2);randomWith(()=>.12,()=>advance(c));eq(c.dead,true,'95 ends');for(const [age,step] of [[13,0],[14,0],[14,2]]){const s=seed(age,step);randomWith(()=>.9,()=>advance(s));eq(s.ap,s.age>14?2:1,'AP '+s.age);}
 });
 run('ancestral-and-transmission',()=>{const s=seed(24);s.ancestralRebellion={origin:'Fixture',ending:'Fixture',generations:2,honor:40,crimes:60,court:20,power:35,seen:[]};eq(Q.openQueue(s,'ancestral',null,()=>.05),true,'.055 gate');eq(s.ancestralRebellion.seen.length,1,'seen');const before=s.money;eq(Q.resolveQueue(s,0).ok,true,'ancestral choice');eq(s.money,before-3000,'exact cost');eq(s.ancestralRebellion.crimes,53,'exact crimes');s.dead=true;s.ending={title:'Fixture'};child(s,{age:20});const fresh=randomWith(()=>.5,()=>inheritDynasty(s,seed()));eq(fresh.ancestralRebellion.generations,3,'legacy survives non-rebel life');eq(fresh.ancestralRebellion.seen,[],'reset episode seen');});
 run('malformed-D-save-rejection',()=>{const s=seed();eq(validDynasty(copy(s)),true,'valid seed');for(const patch of [{pendingConsequences:[{seedId:'fake',stage:1,branch:0,dueTurn:0}]},{pendingConsequences:[{seedId:'0:46',stage:9,branch:0,dueTurn:0}]},{storyPending:[{title:'fake',minAge:4,dueTurn:0}]},{ancestralRebellion:{origin:'Fixture',ending:'Fixture',generations:1,honor:999,crimes:0,court:0,power:0,seen:[]}}])eq(validDynasty(copy({...s,...patch})),false,'bad '+Object.keys(patch)[0]);const a=partner(seed());forceFamily(a,'female_husband');a.eventQueues.modal.tape=[2];eq(validDynasty(a),false,'bad RNG tape');});

 run('story-minAge-appropriate-seen',()=>{const s=seed(14),r=Q.eventRuntime(s),event=r.findLifeEventByTitle('Đêm trước kỳ thi');eq(!!event,true,'source prequel exists');r.scheduleStoryChapter(event.event,{label:'Fixture'},0);eq(s.storyPending[0]?.title,'Bảng khảo và lời hẹn','source sequel');eq(Q.openQueue(s,'story'),false,'below minAge waits');s.age=15;s.lifetimeTurns=60;eq(Q.openQueue(s,'story'),true,'at minAge opens');eq(s.storyPending.length,0,'consumed once');eq(s.seen.includes(Q.eventRuntime(s).findLifeEventByTitle('Bảng khảo và lời hẹn').id),true,'seen on presentation');
  const a=seed(30);a.storyPending=[{title:'Bảng khảo và lời hẹn',minAge:15,dueTurn:0,urgent:true}];eq(Q.openQueue(a,'story'),false,'over-age cleans');eq(a.storyPending,[],'stale removed');
 });
 run('rupture-name-proposal-JSON',()=>{let s=partner(seed(24));s.family.primary.affection=10;eq(Q.openQueue(s,'rupture',null,()=>.1),true,'rupture .12');s=copy(s);eq(Q.resolveQueue(s,0).ok,true,'custody dialog');eq(Q.describeQueue(s).body.includes('150 Văn'),true,'legacy wedding wealth not retroactive');s=copy(s);eq(Q.resolveQueue(s,0).ok,true,'separation');eq(s.family.primary,null,'separated');eq(s.family.formerSpouses.length,1,'former spouse recorded');
  s=seed(19);eq(Q.openQueue(s,'proposal',null,()=>.5),true,'proposal');s=copy(s);const old=s.money;eq(Q.resolveQueue(s,0).ok,true,'marry');eq(!!s.family.primary,true,'spouse');eq(s.money<old,true,'wedding paid');eq(validDynasty(s),true,'marriage schema');
  s=seed(24);child(s,{age:0,needsName:true,name:'Trần Tạm'});eq(Q.openQueue(s,'name',0),true,'naming');const before=copy(s);eq(Q.resolveQueue(s,0,'A').ok,false,'reject short name');eq(s,before,'invalid input no mutation');s=copy(s);eq(Q.resolveQueue(s,0,'Minh An').ok,true,'valid name');eq(s.family.children[0].name,'Trần Minh An','surname preserved');eq(s.family.children[0].needsName,false,'named');
 });

 return {tested,failed,failures,groups};}

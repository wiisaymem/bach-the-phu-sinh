// 6B-11 D REBUILD bundle; source comments retained. Entry is switched only after acceptance.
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
let M0,M1,M2,M3,M4,M5,M6,M7,M8,M9,M10;
M0=(()=>{
// Original client: createDefaultChar L2153, actionPointsForAge L2009,
// getPeriodLabel L2563 and window.nextTurn; audited 2026-12-03 in PARITY.md.
// This is clock parity only. Annual subsystems remain explicitly legacy (6B).
const CLOCK_VERSION=1;
const actionPointsForAge=age=>age>14?2:1;
function getPeriodLabel(age,step){if(age<14)return 'Trọn Năm';return step<2?'Nửa Đầu Năm (Xuân – Hạ)':'Nửa Cuối Năm (Thu – Đông)';}
function initClock(s){s.clockVersion=CLOCK_VERSION;s.age=4;s.year=1;s.stepInYear=0;s.lifetimeTurns=16;s.periodIndex=0;s.ap=actionPointsForAge(s.age);return s;}
function validClock(s){return !!s&&s.clockVersion===CLOCK_VERSION&&Number.isInteger(s.age)&&s.age>=4&&s.age<=110&&[0,2].includes(s.stepInYear)&&Number.isInteger(s.lifetimeTurns)&&s.lifetimeTurns===s.age*4+s.stepInYear&&Number.isInteger(s.periodIndex)&&s.periodIndex>=0;}
function tickClock(s,onQuarter=()=>{},onYear=()=>{}){if(!validClock(s))throw Error('Bản lưu chưa hỗ trợ nhịp quý; chọn Đời mới.');const quartersPerClick=s.age<14?4:2;for(let q=0;q<quartersPerClick;q++){let enteredNewYear=false;s.stepInYear++;if(s.stepInYear>=4){s.age++;s.year++;s.stepInYear=0;enteredNewYear=true;onYear(s);}s.lifetimeTurns++;onQuarter(s,enteredNewYear);}s.periodIndex++;s.ap=actionPointsForAge(s.age);return quartersPerClick;}
function inheritClock(fresh,old){fresh.stepInYear=old.stepInYear;fresh.lifetimeTurns=fresh.age*4+fresh.stepInYear;fresh.periodIndex=0;fresh.ap=actionPointsForAge(fresh.age);return fresh;}

return {CLOCK_VERSION,actionPointsForAge,getPeriodLabel,initClock,validClock,tickClock,inheritClock};
})();
M1=(()=>{
// 6B-9 C. Source: original inline-8, 1,160,740 chars, read 2026-12-04.
// VERBATIM tables/function bodies: medical L622-672, farm L1870-2002,
// farm actions/settlement L10162-10467, medical L10701-10821,
// Nghe L11618-11943; promotion L6627-6721; practice reward L3371-3462.
// REBUILD: explicit context/RNG, rank aliases, serializable dialogs and practice,
// UI adapter and save validation. Global after-turn priority remains D.
const queueLog=(...args)=>M5.queueLog(...args);
const enqueue=(...args)=>M5.queueImmediateOutcome(...args);
const queueBusy=(...args)=>M5.queueBusy(...args);
const CAREER_TRACKS=X0.CAREER_TRACKS;
const leaveStatus=X1.maternityStatus;
function initProfessions(s){
 if(!s.professions){s.professions={version:1,dialog:null,practice:null,notice:null};}
 const f={rank:0,land:0,rented:0,leased:0,grain:8,herbs:0,soil:76,irrigation:0,storage:80,workers:0,loyalty:55,tenancy:35,technique:0,debt:0,market:32,weather:'Ôn hòa',fields:[],seen:[],pending:[],completed:0,examined:0,history:[],lastEventTurn:-1,freshLand:0};
 for(const [k,v] of Object.entries(f))if(s.farm[k]===undefined)s.farm[k]=v;
 for(const [k,v] of Object.entries({free:0,seen:[],history:[],examined:0}))if(s.medical[k]===undefined)s.medical[k]=v;
 for(const [k,v] of Object.entries({spec:null,seen:[],history:[],examined:0,injury:0,troupeFounded:false,crew:0,troupeFame:15,troupeLoyalty:65,quarterIncome:0}))if(s.nghe[k]===undefined)s.nghe[k]=v;
 return s;
}
function professionContext(s,write=()=>{},rng=globalThis.Math.random){
 initProfessions(s); const Math=Object.create(globalThis.Math);Math.random=rng;
 const state=new Proxy(s,{get(o,k){if(k==='rankIdx')return o.career==='y'?o.medical.rank:o.career==='nong'?o.farm.rank:o.nghe.rank;if(k==='lifeRecordId')return o.lifeId;return o[k];},set(o,k,v){if(k==='rankIdx'){(o.career==='y'?o.medical:o.career==='nong'?o.farm:o.nghe).rank=v;}else o[k]=v;return true;}});
 const window={},renderUI=()=>{},saveGame=()=>{},maternityStatus=()=>leaveStatus(s),underAge=n=>s.age<n;
 const addLog=(text,type)=>write(s,text,type),addStat=(k,v)=>s[k]=Math.round(Math.max(0,Math.min(100,s[k]+v))*10)/10;
 const formatMoney=van=>{van=Math.floor(van);return van>=1000000?(van/1000000).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng':van>=1000?(van/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc':van.toLocaleString('vi-VN')+' Văn';};
 let modal=null;const showModal=(title,body,choices)=>{modal={title,body,choices};};
 const groupArt=()=>null,queueImmediateOutcome=kind=>enqueue(s,kind),halfYearDutyTag=kind=>'@'+kind+'-half-'+Math.floor(s.lifetimeTurns/2);
 const halfYearDutyUsed=(history,kind)=>history.filter(h=>typeof h.id==='string'&&h.id.endsWith(halfYearDutyTag(kind))).length;
 const medicalDutyRemaining=()=>Math.max(0,3-halfYearDutyUsed(s.medical.history,'medical')),artDutyRemaining=()=>Math.max(0,3-halfYearDutyUsed(s.nghe.history,'art'));
 const thatNgheDutyTitle=id=>({y:'Kỳ Y Án',nghe:'Kỳ Biểu Diễn'})[id]||'Kỳ Nghề Nghiệp';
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
  // --- NÔNG ĐẠO: CƠ CHẾ THỰC TẾ VÀ HẬU VẬN TRONG MỘT KIẾP ---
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
  function renderFarmCareer() {
    const f=state.farm,track=CAREER_TRACKS.nong,curr=track.ranks[state.rankIdx];
    const next=track.ranks[state.rankIdx+1],free=farmFree(),dis=state.ap<1?'disabled':'';
    const stat=(t,v)=>`<div class="farm-stat"><strong>${v}</strong><span>${t}</span></div>`;
    const button=(title,desc,id,cost=0,off=false)=>`<div class="item-card"><div><h4>${title}</h4><p>${desc}</p></div>
      <button ${dis} ${state.money<cost||off?'disabled':''} onclick="window.farmAction('${id}')">Thực hiện (1 ĐHĐ)</button></div>`;
    let out=`<img class="mg-scene" src="assets/ui/scene-farm.webp" alt="" onerror="this.remove()">
      <div class="item-card" data-annot-card="1"><div><h4>🌾 ${curr.title} · Điền Trang</h4></div></div>
      <div class="farm-note farm-hint">Công nhật: ${formatMoney(curr.pay)}/quý. Ruộng đất cho thu nhập theo mùa, trừ thuế, tô và công thợ. Mỗi việc ở điền trang tốn 1 điểm hành động.</div>
      <details class="med-toggle" ${window.__farmOpen ? 'open' : ''} ontoggle="window.__farmOpen=this.open">
      <summary><span><i data-icon="icon-shared-stats">📊</i> Thông số Điền Trang</span><span class="med-chev"></span></summary>
      <div class="farm-stats">
      ${stat('Ruộng sở hữu',f.land+' mẫu')}${stat('Ruộng thuê',f.rented+' mẫu')}${stat('Đang cho thuê',f.leased+' mẫu')}
      ${stat('Đất trống',free+' mẫu')}${stat('Lương thực',f.grain+' thạch')}${stat('Dược liệu',f.herbs+' đơn vị')}
      ${stat('Màu mỡ đất',Math.round(f.soil)+'/100')}${stat('Lòng tá điền',Math.round(f.loyalty)+'/100')}${stat('Nhân công',f.workers+' người')}
      ${stat('Kho thóc',f.grain+'/'+f.storage)}${stat('Giá 1 thạch',f.market+' Văn')}${stat('Nợ điền trang',formatMoney(f.debt))}
      </div><div class="farm-note">🌤️ ${f.weather} · Đã gieo ${f.fields.length} đợt · Thủy lợi cấp ${f.irrigation}
      · Kỹ thuật cấp ${f.technique} · Thu tô ${f.tenancy}%<br>
      📜 Sự kiện ${f.seen.length}/72 · Hệ quả đang chờ ${f.pending.length} · Đã khép ${f.completed}</div>
      </details>`;
    if(next)out+=`<div class="item-card"><div><h4>⬆️ ${next.title}</h4><p>
      Trí Tuệ ≥ ${next.reqInt} · Danh Vọng ≥ ${next.reqFam}
      ${next.reqRent?' · Thuê ≥ '+next.reqRent+' mẫu':''}
      ${next.reqLand?' · Sở hữu ≥ '+next.reqLand+' mẫu':''}
      ${next.reqWorkers?' · Nhân công ≥ '+next.reqWorkers:''}</p></div>
      <button class="jade" ${dis} onclick="window.tryPromote()">Xét thăng tiến (1 ĐHĐ)</button></div>`;
    else out+='<p class="farm-note">🏡 Đã đạt bậc cao nhất của Điền Trang, có thể tiếp tục mở rộng gia sản.</p>';
    out+='<h4 style="margin:14px 0 8px"><i data-icon="icon-farm-cultivate">🌱</i> Canh tác theo mùa</h4><div class="grid-2">';
    for(const [key,c] of Object.entries(FARM_CROP))out+=`<div class="item-card"><div><h4>${c.name}</h4>
      <p>Giá giống ${formatMoney(c.seed)}/mẫu · Thu hoạch sau ${c.quarters} quý</p></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
      <button ${dis} ${free<1||state.money<c.seed?'disabled':''} onclick="window.farmAction('sow:${key}:one')">Gieo 1 mẫu</button>
      <button ${dis} ${free<1||state.money<c.seed*free?'disabled':''} onclick="window.farmAction('sow:${key}:all')">Gieo tất cả</button></div></div>`;
    out+='</div><h4 style="margin:14px 0 8px"><i data-icon="icon-farm-land-labor">🏡</i> Đất đai và nhân lực</h4><div class="grid-2">';
    out+=button('Mua 1 mẫu ruộng','Tốn '+formatMoney(farmLandPrice()),'buy',farmLandPrice());
    out+=button('Bán 1 mẫu ruộng','Thu lại khoảng 68% giá thị trường.','sellland',0,free<1||f.land<=f.leased);
    out+=button('Thuê 1 mẫu ruộng','Đặt cọc 200 Văn, tô 65 Văn/quý.','rent',200);
    out+=button('Trả ruộng thuê','Ngừng khoản tô 65 Văn/quý.','unrent',0,f.rented<1||free<1);
    out+=button('Khai hoang','Tốn 1.450 Văn, nhận thêm 1 mẫu.','clear',1450);
    out+=button('Cho tá điền thuê đất','Nhận tô mỗi quý, không tự trồng trên mẫu này.','lease',0,free<1||f.land<=f.leased);
    out+=button('Thu hồi đất cho thuê','Lấy lại 1 mẫu, giảm lòng tin tá điền.','unlease',0,f.leased<1);
    out+=button('Thuê một người làm','Tốn 400 Văn, lương 110 Văn/quý.','hire',400);
    out+=button('Cho người làm nghỉ','Trả 80 Văn thôi việc.','fire',80,f.workers<1);
    out+=button('Đào mương thủy lợi','Tốn 800 Văn, tăng sản lượng.','irrigate',800,f.irrigation>=8);
    out+=button('Nâng cấp kho thóc','Tốn 600 Văn, thêm 100 sức chứa.','storage',600);
    out+='</div><h4 style="margin:14px 0 8px"><i data-icon="icon-farm-rent-market">⚖️</i> Thu tô, chợ và dân sinh</h4><div class="grid-2">';
    for(const rate of [20,35,50])out+=button('Định tô '+rate+'%',rate===20?'Ít lời nhưng dân hài lòng.':rate===35?'Cân bằng tiền và lòng người.':'Thu lời cao, tăng bất mãn.','tithe'+rate,0,f.tenancy===rate);
    out+=button('Bán 20 thạch lương thực','Thu '+formatMoney(f.market*20),'sell20',0,f.grain<20);
    out+=button('Bán toàn kho lương','Thu '+formatMoney(f.market*f.grain),'sellall',0,f.grain===0);
    out+=button('Bán 5 đơn vị dược liệu','Thu 550 Văn.','herb5',0,f.herbs<5);
    out+=button('Giao thuốc cho Y quán','8 dược liệu đổi 1.040 Văn và danh vọng.','medcontract',0,f.herbs<8);
    out+=button('Phát chẩn 10 thạch','Tăng đức hạnh và sự gắn bó của dân.','charitygrain',0,f.grain<10);
    out+=button('Trả nợ điền trang','Trả tối đa 500 Văn mỗi lượt.','paydebt',Math.min(500,f.debt),f.debt<=0);
    out+='</div><div class="grid-2" style="margin-top:12px">';
    out+=button('<i data-icon="icon-farm-incident">📜</i> Xử lý biến cố Nông','72 sự kiện, sáu lựa chọn và hậu vận 1–20 năm.','event',0,f.lastEventTurn===state.lifetimeTurns);
    out+='<div class="item-card"><div><h4><i data-icon="icon-farm-journal">📔</i> Điền Trang Ký</h4><p>Ghi chép sự kiện, hậu vận và các quyết định cũ.</p></div><button onclick="window.farmJournal()">Mở sổ</button></div></div>';
    return out;
  }
  window.farmAction=function(type) {
    if(!state||state.career!=='nong'||underAge(15)||state.ap<1)return;
    const f=state.farm;let cost=0,msg='',apply=()=>{};
    if(type.startsWith('sow:')){
      const [,kind,mode]=type.split(':'),c=FARM_CROP[kind];if(!c)return;
      const area=mode==='one'?1:farmFree();if(area<1||area>farmFree())return;
      cost=Math.ceil(area*c.seed);
      apply=()=>{f.fields.push({crop:kind,area,dueTurn:state.lifetimeTurns+c.quarters});
        msg='Gieo '+c.name+' trên '+area+' mẫu, sau '+c.quarters+' quý thu hoạch.';};
    }else if(type==='buy'){cost=farmLandPrice();apply=()=>{f.land++;msg='Mua được thêm 1 mẫu ruộng.';};}
    else if(type==='sellland'){if(farmFree()<1||f.land<=f.leased)return;
      const sale=Math.floor(farmLandPrice()*.68);apply=()=>{f.land--;state.money+=sale;msg='Bán 1 mẫu ruộng.';};}
    else if(type==='rent'){cost=200;apply=()=>{f.rented++;msg='Thuê thêm 1 mẫu ruộng.';};}
    else if(type==='unrent'){if(f.rented<1||farmFree()<1)return;
      apply=()=>{f.rented--;msg='Trả lại 1 mẫu ruộng thuê.';};}
    else if(type==='clear'){cost=1450;apply=()=>{f.land++;f.soil=farmClamp(f.soil-3);msg='Khai hoang 1 mẫu ruộng.';};}
    else if(type==='lease'){if(f.land<=f.leased||farmFree()<1)return;
      apply=()=>{f.leased++;msg='Cho tá điền thuê 1 mẫu ruộng.';};}
    else if(type==='unlease'){if(f.leased<1)return;apply=()=>{f.leased--;f.loyalty=farmClamp(f.loyalty-2);msg='Thu hồi đất đã cho thuê.';};}
    else if(type==='hire'){cost=400;apply=()=>{f.workers++;f.loyalty=farmClamp(f.loyalty+2);msg='Tuyển thêm người làm ruộng.';};}
    else if(type==='fire'){if(f.workers<1)return;cost=80;apply=()=>{f.workers--;f.loyalty=farmClamp(f.loyalty-5);msg='Người làm nghỉ việc.';};}
    else if(type==='irrigate'){if(f.irrigation>=8)return;cost=800;apply=()=>{f.irrigation++;msg='Đào mương, thủy lợi lên cấp '+f.irrigation;};}
    else if(type==='storage'){cost=600;apply=()=>{f.storage+=100;msg='Kho thóc rộng thêm 100 đơn vị.';};}
    else if(type.startsWith('tithe')){const rate=Number(type.slice(5));
      if(![20,35,50].includes(rate)||f.tenancy===rate)return;
      apply=()=>{f.tenancy=rate;f.loyalty=farmClamp(f.loyalty+(rate===20?3:rate===50?-4:0));msg='Đổi mức tô sang '+rate+'%.';};}
    else if(type==='sell20'||type==='sellall'){const n=type==='sell20'?20:f.grain;
      if(n<=0||n>f.grain)return;apply=()=>{f.grain-=n;state.money+=n*f.market;msg='Bán '+n+' thạch thóc.';};}
    else if(type==='herb5'){if(f.herbs<5)return;apply=()=>{f.herbs-=5;state.money+=550;msg='Bán 5 đơn vị dược liệu.';};}
    else if(type==='medcontract'){if(f.herbs<8)return;apply=()=>{f.herbs-=8;state.money+=1040;
      state.fam=farmClamp(state.fam+1.5);msg='Hoàn thành hợp đồng thuốc với Y quán.';};}
    else if(type==='charitygrain'){if(f.grain<10)return;apply=()=>{f.grain-=10;f.loyalty=farmClamp(f.loyalty+6);
      state.vir=farmClamp(state.vir+2);state.fam=farmClamp(state.fam+1);msg='Phát 10 thạch thóc cứu tế.';};}
    else if(type==='paydebt'){if(f.debt<=0)return;cost=Math.min(500,f.debt);
      apply=()=>{f.debt-=cost;msg='Trả bớt '+formatMoney(cost)+' nợ.';};}
    else if(type==='event')return window.farmEvent();
    else return;
    if(state.money<cost)return;
    state.money-=cost;state.ap--;apply();addLog('🌾 '+msg,'normal');renderUI();
  };
  window.farmJournal=function() {
    if(!state||state.career!=='nong')return;
    const f=state.farm;
    const entries=f.history.slice(-9).reverse().map(h=>'['+h.age+' tuổi] '+h.title+' — '+h.choice).join('\n');
    const due=f.pending.slice(0,6).map(x=>'· '+x.title+', còn ~'+
      Math.max(0,Math.ceil((x.dueTurn-state.lifetimeTurns)/4))+' năm').join('\n');
    showModal('📔 Điền Trang Ký','Sự kiện '+f.seen.length+'/72 · Đang chờ '+f.pending.length+
      ' · Đã khép '+f.completed+'\n\nNhân quả đang ủ:\n'+(due||'Chưa có')+
      '\n\nGhi chép gần đây:\n'+(entries||'Chưa có sự kiện.'),
      [{text:'Đóng sổ',fn:()=>renderUI()}]);
  };
  function farmChoiceEffect(index,kind) {
    const base=[{money:-160,grain:-8,loyalty:7,fam:2,vir:1.5},
      {money:-60,soil:2,loyalty:1,int:.7},
      {money:220,loyalty:-6,fam:-1.5,vir:-1},
      {money:-290,soil:3,technique:1,int:.7},
      {money:-120,loyalty:4,fam:1.5},
      {money:Math.sin(state.lifetimeTurns*11.17+kind.length*5)>0?540:-420,loyalty:-2,hap:-1}][index];
    const effect={...base};
    if(kind==='disaster'&&index===0){effect.grain=-Math.min(60,state.farm.grain);effect.loyalty=10;}
    if(kind==='medicine'&&index===0){effect.herbs=-Math.min(8,state.farm.herbs);effect.fam=2.5;}
    if(kind==='tenant'&&index===2)effect.loyalty=-10;
    if(kind==='land'&&index===3)effect.soil=5;
    if(kind==='market'&&index===2)effect.money=380;
    return effect;
  }
  const FARM_FOLLOWUP_KIND={
    cultivation:[
      'Những người từng cùng cứu ruộng tìm đến đáp nghĩa trong một vụ gặt khó.',
      'Thổ nhưỡng thay đổi, lần khảo sát năm trước giúp tránh một vụ mất mùa.',
      'Nhóm thợ cấy bất bình về cách xử lý cũ và yêu cầu bồi thường.',
      'Giống và phương pháp thử nghiệm bắt đầu cho năng suất khác biệt.',
      'Các hộ ruộng lân cận muốn điều chỉnh thỏa thuận chia nước.',
      'Canh bạc mùa vụ năm ấy được nhắc lại khi một vụ mùa tương tự đến.'
    ],
    disaster:[
      'Những hộ từng được phát chẩn dẫn người tới giúp bạn lúc hoạn nạn.',
      'Kho dự trữ năm xưa chứng minh giá trị khi nguy cơ thiên tai lặp lại.',
      'Người mất nhà do biến cố cũ đến phủ tố giác chuyện thu lợi lúc khốn cùng.',
      'Công trình ngăn lũ, dẫn nước đã xây đang gặp kỳ khảo nghiệm lớn.',
      'Quan lại nhắc lại cam kết cứu tế và đòi đối chiếu số thóc đã cấp.',
      'Rủi ro thiên tai tái xuất, người dân đòi bạn chịu trách nhiệm.'
    ],
    land:[
      'Người hàng xóm được xử công bằng trở thành nhân chứng quan trọng.',
      'Giấy tờ và bản đồ giữ lại nhiều năm trước giúp làm sáng tỏ ranh giới.',
      'Người thua tranh chấp quay lại đệ đơn kiện đòi ruộng.',
      'Lối mương và phép cải tạo đất ngày trước nay tạo lợi thế mới.',
      'Thỏa thuận chia ruộng bị thử thách khi một bên đổi ý.',
      'Khoản đầu cơ đất đai bắt đầu lộ ra tranh chấp quyền sử dụng.'
    ],
    tenant:[
      'Một tá điền từng được giúp đỡ tình nguyện trở về gánh vác việc ruộng.',
      'Sổ công và lời khai cũ giúp phân xử chuyện tiền công.',
      'Người bị kỷ luật nghiêm khắc trở lại cùng đơn kiện.',
      'Những cải tiến trong điền trang tạo ra lợi ích nhưng cần người bảo trì.',
      'Lời hòa giải trước kia bị thử thách bởi một vụ bất hòa mới.',
      'Quản gia mới và người cũ tranh quyền trông coi kho thóc.'
    ],
    market:[
      'Những hộ từng được bán thóc giá phải chăng giúp tìm đối tác mới.',
      'Thóc tích trữ và bản hợp đồng năm xưa trở thành bằng chứng giao dịch.',
      'Giá lương thực biến động khiến người mua cũ tố cáo hành vi ép giá.',
      'Kho lương và đường vận chuyển được đầu tư bắt đầu mang lại tiền lời.',
      'Thương hội muốn thương lượng lại giá ghi trong khế ước nhiều năm trước.',
      'Thương vụ mạo hiểm ngày ấy tới hạn thanh toán trong thị trường bất ổn.'
    ],
    medicine:[
      'Một lang y từng nhận thuốc giá rẻ tới cảm tạ vì đã cứu được bệnh nhân.',
      'Kết quả khảo nghiệm cây thuốc năm xưa giúp phân biệt giống thật giả.',
      'Lô thuốc bán vội bị người mua khiếu nại về chất lượng.',
      'Vườn thuốc gây giống lâu năm bắt đầu cho thu hoạch ổn định.',
      'Y quán muốn gia hạn cam kết cung ứng và kiểm tra chất lượng thuốc.',
      'Giống dược liệu quý gặp biến cố, vốn đầu tư lớn đứng trước rủi ro.'
    ]
  };
  window.farmEvent=function() {
    if(!state||state.career!=='nong'||state.ap<1||state.farm.lastEventTurn===state.lifetimeTurns)return false;
    const f=state.farm;
    const eligible=FARM_EVENTS.filter(e=>(e.kind!=='tenant'||state.rankIdx>=2||f.workers+f.leased>0)
      &&(e.kind!=='medicine'||state.rankIdx>=1));
    const fresh=eligible.filter(e=>!f.seen.includes(e.id));
    const pool=fresh.length?fresh:eligible,event=pool[Math.floor(Math.random()*pool.length)];
    if(!event)return false;
    s.professions.dialog={kind:'farm',id:event.id};
    state.ap--;f.lastEventTurn=state.lifetimeTurns;f.examined++;
    if(!f.seen.includes(event.id))f.seen.push(event.id);
    const choices=FARM_CHOICES[event.kind].map((label,i)=>{
      const effect=farmChoiceEffect(i,event.kind),cost=Math.max(0,-(effect.money||0));
      const needGrain=Math.max(0,-(effect.grain||0));
      const needHerbs=Math.max(0,-(effect.herbs||0));
      const blocked=state.money<cost||f.grain<needGrain||f.herbs<needHerbs;
      return {text:(i+1)+'. '+label+(cost?' · Cần '+formatMoney(cost):'')+
        (blocked?' — Thiếu nguồn lực':''),disabled:blocked,
        fn:()=>farmChooseEvent(event,i)};
    });
    renderUI();
    const farmArt=event.kind==='cultivation'?'job-mua-vu':groupArt('farm',event.kind);
    showModal('🌾 '+event.title+' · 6 lựa chọn',event.desc,choices,farmArt);
    return true;
  };
  function farmChooseEvent(event,i) {
    const effect=farmChoiceEffect(i,event.kind);
    if((effect.money<0&&state.money<-effect.money)||
       (effect.grain<0&&state.farm.grain<-effect.grain)||
       (effect.herbs<0&&state.farm.herbs<-effect.herbs))return renderUI();
    farmApply(effect);
    const f=state.farm;
    f.pending.push({id:event.id,title:event.title,kind:event.kind,choice:i,stage:1,
      originAge:state.age,chosen:FARM_CHOICES[event.kind][i],
      dueTurn:state.lifetimeTurns,urgent:true});
    queueImmediateOutcome('farm');
    f.history.push({id:event.id,title:event.title,choice:FARM_CHOICES[event.kind][i],age:state.age});
    f.history=f.history.slice(-100);
    addLog('🌾 '+event.title+': '+FARM_CHOICES[event.kind][i]+'. Hệ quả được giải quyết ngay trong lượt này.','normal');
    renderUI();
  }
  function triggerFarmConsequence() {
    if(!state||state.career!=='nong')return false;
    const f=state.farm;
    const due=f.pending.filter(x=>x.dueTurn<=state.lifetimeTurns)
      .sort((a,b)=>Number(!!b.urgent)-Number(!!a.urgent)||b.stage-a.stage||a.dueTurn-b.dueTurn)[0];
    if(!due)return false;
    const event=FARM_EVENTS.find(e=>e.id===due.id);
    if(!event){f.pending=f.pending.filter(x=>x!==due);return false;}
    if(due.stage===2){
      f.pending=f.pending.filter(x=>x!==due);f.completed++;
      const positive=due.response===0||due.response===1;
      farmApply(positive?{fam:2,loyalty:2,money:110}:{fam:-1,loyalty:-2,money:-80});
      const closings={
        cultivation:['Đất phục hồi và mùa vụ ổn định trở lại.','Sản lượng giảm một thời gian, chuyện mùa vụ cũ được khép sổ.'],
        disaster:['Những hộ được cứu đã có nơi nương tựa, ân nghĩa vẫn còn.','Thiệt hại được quyết toán nhưng lòng người chưa nguôi.'],
        land:['Giấy tờ được công nhận, tranh chấp ruộng đất chính thức khép lại.','Phủ huyện phán quyết, bạn chịu thiệt trong vụ đất đai kéo dài.'],
        tenant:['Tá điền tiếp tục gắn bó, lao động trong điền trang ổn định.','Một số nhân công rời ruộng, mối bất bình cũ dần lắng xuống.'],
        market:['Thương vụ được quyết toán, bạn giữ được uy tín giao dịch.','Khế ước được thanh lý nhưng thương hội không còn tin cậy như trước.'],
        medicine:['Y quán ghi nhận chất lượng dược liệu và tiếp tục giao thương.','Hợp đồng thuốc kết thúc, điền trang phải thay đổi nguồn giống và người mua.']
      };
      const ending=closings[event.kind][positive?0:1];
      addLog('📜 Nhân quả Nông — '+due.title+': '+ending,positive?'promo':'risk');renderUI();
      showModal('📜 Hồi kết · '+due.title,ending,
        [{text:'Khép lại',fn:()=>renderUI()}],null);
      return true;
    }
    const follow=FARM_FOLLOWUP_KIND[event.kind][due.choice];
    const responses=[
      {text:'Giữ lời hứa, nhận phần thiệt',cost:150,effect:{money:-150,loyalty:5,vir:1.5,fam:1}},
      {text:'Bàn bạc và hòa giải công bằng',cost:40,effect:{money:-40,loyalty:2,int:.4,fam:.6}},
      {text:'Dùng tiền dàn xếp',cost:300,effect:{money:-300,loyalty:-2,fam:-.5}},
      {text:'Bỏ mặc chuyện cũ',cost:0,effect:{loyalty:-5,vir:-1,fam:-1.5}}
    ];
    renderUI();
    showModal('🕰️ Hậu vận · '+due.title,follow,
      responses.map((response,index)=>({text:(index+1)+'. '+response.text,
        disabled:state.money<response.cost,fn:()=>{
          if(state.money<response.cost)return renderUI();
          farmApply(response.effect);due.response=index;due.stage=2;
          due.dueTurn=state.lifetimeTurns;
          queueImmediateOutcome('farm');
          addLog('🕰️ '+due.title+': '+response.text+'. Hồi kết được ghi nhận ngay.','normal');renderUI();
        }})));
    return true;
  }
  const medicalClamp = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x));
  const MEDICAL_CLINIC_COSTS = [2500, 9000, 35000];
  const MEDICAL_CLINIC_INCOME = [0, 300, 1000, 2800];

  window.medicalUpgrade = function() {
    if (!state || state.career !== 'y' || state.rankIdx < 1 || state.ap < 1) return;
    const level = state.medical.clinic;
    if (level >= 3 || state.money < MEDICAL_CLINIC_COSTS[level]) return;
    state.ap--; state.money -= MEDICAL_CLINIC_COSTS[level];
    state.medical.clinic++;
    state.fam = medicalClamp(state.fam + 2);
    addLog('Y quán được ' + (level ? 'mở rộng' : 'khai trương') + ' lên cấp ' + (level + 1) +
      '! Nguồn thu định kỳ tăng, có thể chăm sóc thêm bệnh nhân.', 'promo');
    renderUI();
  };

  window.medicalJournal = function() {
    if (!state || state.career !== 'y') return;
    const med = state.medical;
    const entries = med.history.slice(-8).reverse();
    const lines = entries.length ? entries.map(h =>
      '[' + h.age + ' tuổi] ' + h.title + ' — ' + h.choiceLabel + ' — ' +
      (h.success ? 'Cứu chữa thành công' : 'Điều trị chưa thành công')).join('\n')
      : 'Chưa ghi nhận y án nào. Hãy tiếp nhận bệnh nhân đầu tiên.';
    showModal('📜 Sổ Y Án · ' + state.name,
      'Y Thuật: ' + med.skill.toFixed(1) + '/100 · Người được cứu: ' + med.saved + '/' + med.examined +
      '\n\n' + lines,
      [{text:'Đóng sổ y án', fn: () => renderUI()}]);
  };

  function pickMedicalEvent() {
    const events = MEDICAL_EVENTS.filter(e => state.rankIdx >= e.minRank);
    const unused = events.filter(e => !state.medical.seen.includes(e.id));
    const pool = unused.length ? unused : events;
    return pool[Math.floor(Math.random() * pool.length)] || null;
  }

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
    s.professions.practice={lifeId:state.lifeRecordId,period:halfYearDutyTag('medical'),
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

  window.medicalPractice = function() {
    if (!state || state.career !== 'y' || state.hp <= 0 ||
      (state.thatNgheJailQuarters||0) > 0 || medicalDutyRemaining() < 1) return false;
    if(maternityStatus())return false;
    const event = pickMedicalEvent();
    if (!event) return false;
    s.professions.practice=null;
    s.professions.dialog={kind:'medical',id:event.id};
    const options = MEDICAL_OPTIONS[event.kind];
    const choices = options.map((label, strategy) => {
      const cost = medicalApproachCost(event, strategy);
      return {
        text: (strategy + 1) + '. ' + label + ' · ' +
          (cost ? 'Chi ' + formatMoney(cost) : 'Có thể thu phí') +
          (state.money < cost ? ' — Không đủ tiền' : ''),
        disabled: state.money < cost,
        fn: () => medicalCaseOutcome(event, strategy)
      };
    });
    renderUI();
    const medicalArt=event.kind==='trade'
      ?(/đáng ngờ|giả|đánh tráo|không rõ nguồn/i.test(event.desc)?'med-fraud':null)
      :groupArt('med',event.kind);
    showModal('🩺 Y Án ' + (state.medical.seen.length + 1) + '/36 · ' + event.title,
      event.desc + '\n\nMức độ bệnh: ' + event.severity + '/5.', choices,medicalArt);
    return true;
  };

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
  function sanitizeNgheState(raw){
    const d=createNgheState();if(!raw||typeof raw!=='object')return d;
    for(const [k,max] of Object.entries({skill:100,renown:100,shows:20000,failed:20000,
      examined:20000,injury:8,
      crew:20,troupeFame:100,troupeLoyalty:100,quarterIncome:1000000}))
      if(Number.isFinite(raw[k]))d[k]=Math.max(0,Math.min(max,raw[k]));
    d.spec=NGHE_SPECS.some(s=>s.id===raw.spec)?raw.spec:null;
    d.branch=raw.branch==='cungdinh'?'giangho':Object.hasOwn(NGHE_BRANCHES,raw.branch)?raw.branch:null;
    d.troupeFounded=!!raw.troupeFounded;
    const ids=new Set(NGHE_EVENTS.map(e=>e.id));
    d.seen=Array.isArray(raw.seen)?[...new Set(raw.seen.filter(x=>ids.has(x)))].slice(0,42):[];
    // Giữ dấu mốc kỳ 6 tháng trong id của lịch sử biểu diễn để hạn mức vẫn đúng sau khi tải lại save.
    d.history=Array.isArray(raw.history)?raw.history.filter(x=>x&&typeof x.id==='string'&&
      ids.has(x.id.replace(/@art-half-\d+$/,''))).slice(-100):[];
    // Bản cũ tính thêm 5 buổi cho một lần mini game; lịch sử chỉ ghi một buổi thực diễn.
    // Khôi phục số đếm đúng từ lịch sử đã lưu, giữ số đếm cũ nếu phần lịch sử >100 bị cắt.
    if(d.history.length&&d.history.length<100){
      d.shows=d.history.filter(x=>x.success).length;
      d.failed=d.history.filter(x=>!x.success).length;
      d.examined=d.history.length;
    }else d.examined=Math.max(d.examined,d.shows+d.failed);
    return d;
  }
  const ngheClamp=(v)=>Math.max(0,Math.min(100,v));
  const ngheCanAct=(freeShow=false)=>!!(state&&state.career==='nghe'&&state.age>=15&&
    (freeShow||state.ap>0)&&state.nghe.spec);
  function ngheRequirements(index){
    const r=NGHE_BASE_RANKS[index];if(!r)return '';
    return 'Tuổi ≥ '+r.age+' · Tài Nghệ ≥ '+r.skill+' · Nghệ Danh ≥ '+r.renown+
      ' · Buổi diễn thành công ≥ '+r.shows;
  }
  function ngheBranchRequirement(branch,index){
    const n=state.nghe;
    if(!branch)return ' · Chưa chọn hướng Giang Hồ hoặc Giáo Phường';
    if(branch==='giaophuong')return index===5
      ?' · Cần sáng lập giáo phường (15.000 Văn) và 3 nghệ nhân'
      :' · Có ≥ 45.000 Văn, 6 nghệ nhân, uy tín đoàn ≥ 75';
    return ' · Duy trì danh tiếng lưu diễn';
  }
  function ngheCanPromote(nextIndex){
    const n=state.nghe,r=NGHE_BASE_RANKS[nextIndex];
    if(!r||state.age<r.age||n.skill<r.skill||n.renown<r.renown||n.shows<r.shows)return false;
    if(nextIndex<5)return true;
    if(!n.branch)return false;
    if(n.branch==='giaophuong')return nextIndex===5
      ?n.troupeFounded&&n.crew>=3
      :n.crew>=6&&n.troupeFame>=75&&state.money>=45000;
    return true;
  }
  function renderNgheCareer(){
    const n=state.nghe,cur=getNgheTrack().ranks[state.rankIdx],next=NGHE_BASE_RANKS[state.rankIdx+1];
    const dis=state.ap<1?'disabled':'';
    const showsLeft=artDutyRemaining();
    const showDis=maternityStatus()||n.injury||showsLeft<1||state.hp<=0||
      (state.thatNgheJailQuarters||0)>0;
    if(!n.spec)return `<div class="office-hint"><strong>🎭 Nhập Nghệ Phường</strong> — Chọn một nghệ môn. Bạn có thể học biểu diễn từ 15 tuổi; đây là nghề độc lập, không tự động mang quan phẩm hay thân phận kỹ nữ.</div>
      <div class="grid-2">${NGHE_SPECS.map(s=>`<div class="item-card"><div><h4>${s.emoji} ${s.name}</h4><p>${s.desc}</p></div><button class="jade" onclick="window.ngheChooseSpec('${s.id}')">Theo Học</button></div>`).join('')}</div>`;
    const branch=NGHE_BRANCHES[n.branch];
    const branchCards=state.rankIdx>=4?`<div class="office-hint"><strong>🪷 Hai hướng từ bậc Danh Nghệ Châu Phủ</strong> — ${branch?'Đã chọn '+branch.name+', không tự ý đổi nhánh.':'Hãy chọn con đường để phấn đấu lên bậc 6; không thể đổi sau khi đã xác nhận.'}</div>
      <div class="grid-2">${Object.entries(NGHE_BRANCHES).map(([id,b])=>`<div class="item-card"><div><h4>${id==='giangho'?'🗺️':'🏮'} ${b.name}</h4><p>${b.desc} · Bậc 6: ${b.titles[0]} · Bậc 7: ${b.titles[1]}.</p></div><button ${n.branch&&n.branch!==id?'disabled':''} onclick="window.ngheChooseBranch('${id}')">${n.branch===id?'✓ Đang theo':'Chọn hướng'}</button></div>`).join('')}</div>`:'';
    const activities=[
      {id:'teach',title:'🎓 Truyền Dạy Học Trò',desc:'300 Văn · Tài Nghệ ≥ 70 · Có thêm học phí và nhân duyên sư môn.',cost:300,min:0}
    ];
    const activityIcons={
      teach:'icon-art-activity-teach'
    };
    let special='';
    if(state.rankIdx>=4){
      special+=`<div class="item-card"><div><h4><i data-icon="icon-art-troupe-foundation">🏮</i> Thành Lập Giáo Phường</h4><p>Vốn ban đầu 15.000 Văn. Sau đó cần tuyển ít nhất 3 nghệ nhân để lên bậc 6; doanh thu vé và lương trả theo quý.</p></div><button ${dis} ${n.troupeFounded||state.money<15000?'disabled':''} onclick="window.ngheActivity('found')">${n.troupeFounded?'✓ Đã lập đoàn':'Mở Giáo Phường'}</button></div>`;
      if(n.troupeFounded)special+=`<div class="item-card"><div><h4><i data-icon="icon-art-troupe-members">👥</i> Nghệ Nhân Đoàn Hát · ${n.crew}/20</h4><p>Phí tuyển 700 Văn/người; lương 130 Văn/người/quý. Uy tín đoàn ${Math.round(n.troupeFame)}/100, lòng trung thành ${Math.round(n.troupeLoyalty)}/100.<br><small style="opacity:.8">Tăng uy tín: diễn thành công (+2), dạy học trò (+1), trả đủ lương khi đoàn từ 3 người (+1/quý), tuyển nghệ nhân (+0,5). Diễn hỏng −1, nợ lương −3.</small></p></div><button ${dis} ${n.crew>=20||state.money<700?'disabled':''} onclick="window.ngheActivity('hire')">Tuyển Nghệ Nhân</button></div>`;
    }
    return `<div class="office-hint"><strong>🎭 NGHỆ ĐẠO · ${NGHE_SPECS.find(x=>x.id===n.spec).name}</strong> — 7 bậc thăng tiến, 42 sự kiện độc lập; mỗi quyết sách có kết quả ngay. Mỗi kỳ 6 tháng có <b>3 suất diễn miễn điểm hoạt động và không tốn Văn</b>; các việc khác vẫn tính ĐHĐ. Biểu diễn chỉ là hoạt động nghệ thuật, không đồng nghĩa với bán dâm hay mang quan phẩm.</div>
      <div class="item-card"><div><h4>${cur.title} · Thu nhập ${formatMoney(cur.pay)}/quý</h4><p>Hướng: ${branch?.name||'Chưa phân nhánh'} · ${n.injury?'Đang dưỡng thương '+n.injury+' quý':maternityStatus()?'Đang nghỉ biểu diễn thai sản':'Có thể biểu diễn'} · Còn <b>${showsLeft}/3</b> suất diễn kỳ này; thù lao tính riêng với lương cơ bản.</p></div><button ${showDis?'disabled':''} onclick="window.ngheActivity('main')">🎭 Nhận Suất Biểu Diễn · ${showsLeft}/3 lượt (0 ĐHĐ · 0 Văn)</button></div>
      ${next?`<div class="item-card"><div><h4>⬆️ Bậc ${state.rankIdx+2}: ${branch&&state.rankIdx>=4?branch.titles[state.rankIdx-4]:next.title}</h4><p>${ngheRequirements(state.rankIdx+1)}${state.rankIdx>=4?ngheBranchRequirement(n.branch,state.rankIdx+1):''}</p></div><button class="jade" ${dis} ${!ngheCanPromote(state.rankIdx+1)?'disabled':''} onclick="window.tryPromote()">Xin Xét Bậc Nghệ</button></div>`:'<p style="color:var(--jade);font-weight:bold;">🏆 Đã tới đỉnh cao Nghệ Đạo!</p>'}
      <div class="medical-summary">
        <div class="medical-number"><strong>${n.skill.toFixed(1)}/100</strong><span>Tài Nghệ</span></div>
        <div class="medical-number"><strong>${n.renown.toFixed(1)}/100</strong><span>Nghệ Danh</span></div>
        <div class="medical-number"><strong>${n.shows}/${n.examined}</strong><span>Buổi diễn thành công</span></div>
      </div>
      <div class="medical-progress" title="Tài nghệ"><span style="width:${n.skill}%"></span></div>
      <p class="merchant-note">Đã gặp ${n.seen.length}/42 chuyện Nghệ Đạo · Danh Vọng xã hội ${state.fam.toFixed(1)}/100. Nghệ Danh không tự động thay thế Danh Vọng.</p>
      <div class="grid-2">${maternityStatus()?`<div class="item-card"><div><h4>🖌️ Sáng Tác Nhận Nhuận Bút</h4><p>Chi 150 Văn · Viết tích, soạn khúc hoặc biên đạo tại nhà trong kỳ thai sản, bán tác phẩm để nhận nhuận bút.</p></div><button ${dis} ${state.money<150?'disabled':''} onclick="window.ngheActivity('compose')">Nhận Nhuận Bút (1 ĐHĐ)</button></div>`:''}${activities.map(a=>`<div class="item-card"><div><h4><i data-icon="${activityIcons[a.id]}">${a.title.split(' ')[0]}</i> ${a.title.slice(a.title.indexOf(' ')+1)}</h4><p>${a.desc}</p></div><button ${dis} ${state.rankIdx<a.min||state.money<a.cost||(a.id==='teach'&&n.skill<70)?'disabled':''} onclick="window.ngheActivity('${a.id}')">Thực Hiện (1 ĐHĐ)</button></div>`).join('')}
        <div class="item-card"><div><h4><i data-icon="icon-art-journal">📜</i> Sổ Nghệ Danh</h4><p>Ghi chép những buổi diễn và kết quả thành công hoặc chưa đạt.</p></div><button onclick="window.ngheJournal()">Mở Sổ</button></div>
      </div>${branchCards}${special}`;
  }
  window.ngheChooseSpec=function(spec){
    if(!state||state.career!=='nghe'||state.nghe.spec||!NGHE_SPECS.some(x=>x.id===spec))return;
    state.nghe.spec=spec;state.nghe.skill=Math.min(12,Math.max(2,state.int*.18));
    if(state.art?.includes('Cầm')&&spec==='nhac')state.nghe.skill+=3;
    addLog('🎭 Bái sư học '+NGHE_SPECS.find(x=>x.id===spec).name+'; chuyên tâm theo đường Nghệ Đạo.','promo');renderUI();
  };
  window.ngheChooseBranch=function(branch){
    if(!state||state.career!=='nghe'||state.rankIdx<4||state.nghe.branch||!NGHE_BRANCHES[branch])return;
    state.nghe.branch=branch;
    addLog('🪷 Định lộ Nghệ Đạo: '+NGHE_BRANCHES[branch].name+'. Từ nay bậc 6 và 7 theo hướng này.','promo');renderUI();
  };
  function nghePickEvent(){
    const eligible=NGHE_EVENTS.filter(e=>e.minRank<=state.rankIdx);
    const fresh=eligible.filter(e=>!state.nghe.seen.includes(e.id));
    const pool=fresh.length?fresh:eligible;
    return pool[Math.floor(Math.random()*pool.length)]||null;
  }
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
    if(regularShow)s.professions.practice={lifeId:state.lifeRecordId,period:halfYearDutyTag('art'),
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
  function ngheOpenEvent(venue,spontaneous=false){
    if(!state||state.career!=='nghe'||!state.nghe.spec||state.nghe.injury||
      (!spontaneous&&artDutyRemaining()<1)||state.hp<=0||
      (state.thatNgheJailQuarters||0)>0)return false;
    if(maternityStatus())return false;
    const e=nghePickEvent();if(!e)return false;
    s.professions.dialog={kind:'nghe',id:e.id,venue};
    const choices=NGHE_EVENT_CHOICES.map((opt,i)=>({
      text:(i+1)+'. '+opt.name+' · Cơ may khoảng '+Math.round(nghePerformanceChance(e,i,venue)*100)+'%',
      fn:()=>nghePlayEvent(e,venue,i)
    }));
    renderUI();showModal('🎭 Nghệ Đạo · '+e.theme+' · '+e.title,
      e.desc,choices,NGHE_SCENE_ART[e.kind]);
    return true;
  }
  window.ngheActivity=function(kind){
    const regularShow=kind==='main';
    if(!ngheCanAct(regularShow))return;
    if(maternityStatus()&&regularShow)return;
    const n=state.nghe;
    const costs={compose:150,main:0,teach:300,found:15000,hire:700};
    const gates={compose:0,main:0,teach:0,found:4,hire:4};
    if(kind==='compose'&&!maternityStatus())return;
    if(!(kind in costs)||state.rankIdx<gates[kind]||state.money<costs[kind])return;
    if(regularShow){
      if(n.injury)return;
      s.professions.practice=null;
      return ngheOpenEvent(kind);
    }
    if(kind==='teach'&&n.skill<70)return;
    if(kind==='found'&&n.troupeFounded)return;
    if(kind==='hire'&&(!n.troupeFounded||n.crew>=20))return;
    state.ap--;state.money-=costs[kind];
    let message='',positive=true;
    if(kind==='compose'){
      const gain=1.5+Math.floor(Math.random()*3);
      n.skill=ngheClamp(n.skill+gain);
      n.renown=ngheClamp(n.renown+1);
      const royalties=260+state.rankIdx*85+Math.floor(Math.random()*120);
      state.money+=royalties;
      message='Sáng tác tại nhà trong kỳ thai sản, nhận '+formatMoney(royalties)+' nhuận bút; Tài Nghệ +'+gain+', Nghệ Danh +1.';
    }else if(kind==='teach'){
      const fee=420+Math.floor(n.skill*8)+state.rankIdx*190;
      state.money+=fee;n.renown=ngheClamp(n.renown+1.5);n.skill=ngheClamp(n.skill+.5);
      if(n.troupeFounded)n.troupeFame=ngheClamp(n.troupeFame+1);
      message='Dạy học trò, thu '+formatMoney(fee)+' học phí; Nghệ Danh +1,5'+(n.troupeFounded?', uy tín đoàn +1.':'.');
    }else if(kind==='found'){
      n.troupeFounded=true;n.troupeFame=ngheClamp(n.troupeFame+8);
      message='Chính thức thành lập giáo phường với vốn 15.000 Văn; cần lo lương và hợp đồng mỗi quý.';
    }else if(kind==='hire'){
      n.crew++;n.troupeLoyalty=ngheClamp(n.troupeLoyalty+2);n.troupeFame=ngheClamp(n.troupeFame+.5);
      message='Tuyển một nghệ nhân mới. Đoàn có '+n.crew+' người; tiền lương tăng từ quý sau.';
    }
    addLog('🎭 '+message,positive?'promo':'risk');renderUI();
  };
  window.ngheJournal=function(){
    if(!state||state.career!=='nghe')return;
    const n=state.nghe;
    const lines=n.history.slice(-12).reverse().map(h=>'['+h.age+' tuổi] '+h.title+
      ' · '+NGHE_EVENT_CHOICES[h.choice].name+' · '+(h.success?'Thành công':'Thất bại')+
      ' · '+formatMoney(h.reward)).join('\n');
    showModal('📜 Sổ Nghệ Danh · '+state.name,
      'Đã gặp '+n.seen.length+'/42 biến cố · '+n.shows+'/'+n.examined+
      ' buổi biểu diễn thành công.\n\n'+(lines||'Chưa có buổi biểu diễn. Hãy nhận suất biểu diễn.'),
      [{text:'Khép sổ',fn:()=>renderUI()}]);
  };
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
window.tryPromote=function(){
if(state.ap<=0)return;
    if (state.career === 'nghe') {
      const nextIndex=state.rankIdx+1;
      if (!NGHE_BASE_RANKS[nextIndex]) return;
      if (!ngheCanPromote(nextIndex)) {
        addLog('🎭 Chưa đủ điều kiện xét bậc Nghệ Đạo. '+ngheRequirements(nextIndex)+ngheBranchRequirement(state.nghe.branch,nextIndex),'risk');
        renderUI();return;
      }
      state.ap--;state.rankIdx++;state.hap=ngheClamp(state.hap+7);
      addLog('🎭 Vinh thăng '+getNgheTrack().ranks[state.rankIdx].title+' nhờ tay nghề, danh tiếng và công lao thực diễn!','promo');
      renderUI();return;
    }
    if(state.career==='nong'){
      const nextFarm=CAREER_TRACKS.nong.ranks[state.rankIdx+1];
      if(!nextFarm)return;
      state.ap--;
      const qualified=state.int>=nextFarm.reqInt&&state.fam>=nextFarm.reqFam&&
        state.farm.land>=(nextFarm.reqLand||0)&&state.farm.rented>=(nextFarm.reqRent||0)&&
        state.farm.workers>=(nextFarm.reqWorkers||0);
      if(qualified){state.rankIdx++;state.hap=farmClamp(state.hap+8);
        addLog('🌾 Mở rộng cơ nghiệp, được công nhận là '+nextFarm.title+'!','promo');}
      else addLog('Chưa đủ ruộng đất, nhân lực, trí tuệ hoặc danh vọng để đạt '+nextFarm.title+'.','risk');
      renderUI();return;
    }
    const track = CAREER_TRACKS[state.career];
    const next = track.ranks[state.rankIdx + 1];
    if (!next) return;
    state.ap--;
    const medQualified = state.career !== 'y' ||
      (state.medical.skill >= next.reqMed && state.medical.saved >= next.reqSaved);
    if (state.int >= next.reqInt && state.fam >= next.reqFam && medQualified) {
      state.rankIdx++;
      state.hap = Math.min(100, state.hap + 8);
      addLog(`Thăng tiến thành công lên chức vị [${next.title}]!`, 'promo');
    } else {
      const extra = state.career === 'y' ? `, Y Thuật ${next.reqMed}, cứu ${next.reqSaved} người` : '';
      addLog(`Chưa đủ điều kiện thăng tiến lên ${next.title} (Cần Trí Tuệ ${next.reqInt}, Danh Vọng ${next.reqFam}${extra}).`, 'risk');
    }
    renderUI();
  };
function applyPracticeResult(r){const score=Math.round(r.score*10)/10;
      const costVan=Math.max(0,Math.floor(Number(r.proposedFundingSilver)||0))*1000;
      let paidVan=0;
      if(costVan && r.careerId!=='nghe'){
        const paid=Math.min(state.money,costVan);
        paidVan=paid;
        state.money-=paid;
        if(paid<costVan){
          state.fam=Math.max(0,state.fam-3);
          addLog('⚠️ Không đủ công quỹ cho quyết sách: thiếu '+formatMoney(costVan-paid)+'. Danh vọng bị ảnh hưởng.','risk');
        }else addLog('💰 Đã chi '+formatMoney(paid)+' để thực hiện quyết sách trong '+thatNgheDutyTitle(r.careerId)+'.','normal');
      }
      let description='';
      if (r.prison && Number(r.prison.years)>0) {
        const years=Math.max(1,Math.min(2,Math.floor(r.prison.years)));
        state.thatNgheJailQuarters=Math.max(state.thatNgheJailQuarters||0,years*4);
        if(state.career==='si') {
          state.office.suspended=Math.max(state.office.suspended,years*4);
          if(state.officePath==='van') {
            state.office.merit=Math.max(0,state.office.merit-8);
            state.office.integrity=Math.max(0,state.office.integrity-6);
          }
        }
        state.ap=0;
        addStat('fam',-8);addStat('hap',-6);addStat('hp',-3);
        description='Bị xử án '+years+' năm, giảm danh vọng và mất quyền hành nghề trong thời gian thụ án.';
        addLog('⚖️ '+thatNgheDutyTitle(r.careerId)+': '+String(r.prison.eventTitle||'Sai phạm nghề nghiệp').replace(/[<>]/g,'')+' — án ngục '+years+' năm.','risk');
      }else if(r.passed){
        addStat('fam',Math.max(1,Math.round(score/25)));
        addStat('vir',1);addStat('hap',1);addStat('int',0.6);
        if(state.career==='si'){
          const off=state.office;
          off.trust=Math.min(100,off.trust+2);
          if(state.officePath==='van') {
            off.merit=Math.min(100,off.merit+(score>=85?5:score>=70?4:3));
            off.integrity=Math.min(100,Math.round((off.integrity+(score>=85?1.2:score>=70?0.8:0.5))*10)/10);
          }else {
            off.glory=Math.min(100,off.glory+4);
            off.martial=Math.min(100,off.martial+1.2);
            off.morale=Math.min(100,off.morale+1);
          }
        }else if(state.career==='y'){
          state.medical.skill=Math.min(100,state.medical.skill+Math.max(2,Math.round(score/20)));
        }
        else if(state.career==='nghe'){
          state.nghe.skill=Math.min(100,state.nghe.skill+Math.max(2,Math.round(score/22)));
          state.nghe.renown=Math.min(100,state.nghe.renown+Math.max(1,Math.round(score/25)));
          // Một suất diễn chỉ tính một lần ở nghePlayEvent, không cộng theo điểm mini game.
        }else if(state.career==='cong'){
          state.workshop.loyalty=Math.min(100,state.workshop.loyalty+1);
          state.money+=Math.round(60+(state.rankIdx+1)*score);
        }else if(state.career==='nong'){
          state.farm.soil=Math.min(100,state.farm.soil+1);
          state.farm.loyalty=Math.min(100,state.farm.loyalty+2);
          state.money+=Math.round(30+(state.rankIdx+1)*score*.7);
        }else if(state.career==='thuong'){
          const m=state.merchant,profit=Math.round(50+(state.rankIdx+1)*score*1.4);
          m.trips++;m.successfulTrips++;m.tradingProfit+=profit;
          m.trust=Math.min(100,m.trust+1);
          state.money+=profit;
        }
        description='Hoàn thành kỳ nghề nghiệp, tăng danh vọng và kinh nghiệm nghề.';
      }else{
        addStat('fam',-1);addStat('hap',-1);
        if(state.career==='si'){
          state.office.trust=Math.max(0,state.office.trust-1);
          if(state.officePath==='van'){
            state.office.merit=Math.max(0,state.office.merit-2);
            state.office.integrity=Math.max(0,Math.round((state.office.integrity-1.5)*10)/10);
          }
        }
        if(state.career==='thuong')state.merchant.trips++;
        // Không cộng lại số lượt diễn: đã ghi lúc nhận kết quả sân khấu.
        description='Kết quả chưa đạt, danh vọng và tinh thần giảm nhẹ.';
      }
      const scorePayVan=['y','nghe'].includes(r.careerId) &&
        !(r.prison&&Number(r.prison.years)>0)
        ? Math.min(1500,Math.max(0,Math.round(score*15))) : null;
      if(scorePayVan!==null){
        state.money+=scorePayVan;
        addLog('🪙 Thù lao '+(r.careerId==='y'?'Y Đạo':'Nghệ Đạo')+': '+
          score+'/100 điểm, nhận '+formatMoney(scorePayVan)+' (tối đa 1.500 Văn).','promo');
      }
      if (!['y','nghe'].includes(r.careerId) && !r.prison && r.delayed && Number.isFinite(r.delayed.quarters)) {
        const dueTurn=state.lifetimeTurns+Math.max(1,Math.min(12,Math.floor(r.delayed.quarters)));
        state.thatNghePending=Array.isArray(state.thatNghePending)?state.thatNghePending:[];
        state.thatNghePending.push({dueTurn,career:r.careerId,passed:!!r.passed,chapter:String(r.chapterTitle||thatNgheDutyTitle(r.careerId)).slice(0,80)});
        state.thatNghePending=state.thatNghePending.slice(-24);
      }
      state.thatNgheRecord=Array.isArray(state.thatNgheRecord)?state.thatNgheRecord:[];
      state.thatNgheRecord.push({age:state.age,career:r.careerId,rank:r.rankIndex,score,passed:!!r.passed,prisonYears:r.prison?.years||0,paidVan,events:(r.eventIds||[]).slice(0,3)});
      state.thatNgheRecord=state.thatNgheRecord.slice(-40);
      addLog('📜 '+thatNgheDutyTitle(r.careerId)+' · '+r.chapterTitle+': '+score+'/100. '+description,r.passed?'promo':'risk');
 return {score,description,paidVan,scorePayVan};
}

 function farmDelegateQuarter(maternity){
    if(maternity&&state.career==='nong'){
      const f=state.farm;
      const wage=Math.max(120,Math.ceil(120+(f.land+f.rented)*18+f.fields.length*25));
      const paid=Math.min(state.money,wage);
      state.money-=paid;
      if(paid<wage)f.debt+=wage-paid;
      addLog('🌾 Thuê người chăm điền trang kỳ thai sản: '+formatMoney(wage)+
        '/quý'+(paid<wage?' (thiếu '+formatMoney(wage-paid)+' chuyển thành nợ điền trang)':'' )+'.',paid<wage?'risk':'normal');
    }
}
 function describe(){const d=s.professions.dialog;
 if(d?.kind==='medical'){const event=MEDICAL_EVENTS.find(e=>e.id===d.id);if(!event)return null;showModal('🩺 '+event.title,event.desc,MEDICAL_OPTIONS[event.kind].map((label,i)=>({text:label+' · '+formatMoney(medicalApproachCost(event,i)),disabled:s.money<medicalApproachCost(event,i),fn:()=>medicalCaseOutcome(event,i)})));}
 else if(d?.kind==='nghe'){const e=NGHE_EVENTS.find(e=>e.id===d.id);if(!e)return null;showModal('🎭 '+e.title,e.desc,NGHE_EVENT_CHOICES.map((o,i)=>({text:o.name+' · '+Math.round(nghePerformanceChance(e,i,d.venue)*100)+'%',fn:()=>nghePlayEvent(e,d.venue,i)})));}
 else if(d?.kind==='farm'){const event=FARM_EVENTS.find(e=>e.id===d.id);if(!event)return null;showModal('🌾 '+event.title,event.desc,FARM_CHOICES[event.kind].map((label,i)=>{const e=farmChoiceEffect(i,event.kind);return {text:label+' · '+formatMoney(e.money||0),disabled:s.money<-(e.money||0)||s.farm.grain<-(e.grain||0)||s.farm.herbs<-(e.herbs||0),fn:()=>farmChooseEvent(event,i)};}));}
 else if((!s.eventQueues||s.eventQueues.external==='farm')&&s.career==='nong'&&s.farm.pending.some(p=>p.stage===1&&p.dueTurn<=s.lifetimeTurns)){triggerFarmConsequence();}
 return modal;
 }
 const farmActions=type=>window.farmAction(type);
 return {...window,ngheOpenEvent,farmDelegateQuarter,farmQuarter,ngheQuarter,renderFarmCareer,renderNgheCareer,describe,medicalSuccessRate,medicalApproachCost,medicalCaseOutcome,nghePerformanceChance,nghePlayEvent,ngheCanPromote,ngheRequirements,ngheBranchRequirement,medicalDutyRemaining,artDutyRemaining,triggerFarmConsequence,farmChooseEvent,farmChoiceEffect,applyPracticeResult,getNgheTrack,formatMoney,
 data:{FARM_CROP,FARM_EVENTS,FARM_CHOICES,MEDICAL_EVENTS,MEDICAL_OPTIONS,NGHE_BASE_RANKS,NGHE_EVENTS,NGHE_EVENT_CHOICES,NGHE_SPECS,NGHE_BRANCHES},get modal(){return modal;}};
}
function professionBusy(s){return !!(s.professions?.dialog||s.professions?.practice||s.career==='nong'&&s.farm.pending?.some(p=>p.dueTurn<=s.lifetimeTurns));}
function professionsQuarter(s,write,rng=Math.random,maternity=leaveStatus(s)){if(s.age<15||!['y','nong','nghe'].includes(s.career))return;const c=professionContext(s,write,rng);c.farmDelegateQuarter(maternity);c.farmQuarter();c.ngheQuarter();}
function professionAct(s,method,args=[],write,rng=Math.random){if(s.dead||queueBusy(s)||s.hp<=0||s.age<15||s.thatNgheJailQuarters>0||!['y','nong','nghe'].includes(s.career)||professionBusy(s)||s.office?.event||s.pending||s.family.event||s.politics.event||s.rebellion.event!=null||s.kin?.pending?.length||s.merchant?.market||s.merchant?.dialog||s.merchant?.crisis)return false;
 const methods=['farmAction','farmEvent','farmJournal','medicalPractice','medicalUpgrade','medicalJournal','ngheChooseSpec','ngheChooseBranch','ngheActivity','ngheJournal','tryPromote'];
 if(!methods.includes(method))return false;
 if(s.career==='y'&&!['medicalPractice','medicalUpgrade','medicalJournal','tryPromote'].includes(method)||s.career==='nong'&&!['farmAction','farmEvent','farmJournal','tryPromote'].includes(method)||s.career==='nghe'&&!['ngheChooseSpec','ngheChooseBranch','ngheActivity','ngheJournal','tryPromote'].includes(method))return false;
 const c=professionContext(s,write,rng);c[method](...args);if(c.modal&&!s.professions.dialog)s.professions.notice={title:c.modal.title,body:c.modal.body};return true;
}
function professionResolve(s,index,write,rng=Math.random){if(s.dead||s.eventQueues?.modal||s.professions?.practice)return false;const c=professionContext(s,write,rng),d=c.describe(),a=d?.choices?.[index];if(!a||a.disabled)return false;s.professions.dialog=null;s.professions.notice=null;a.fn();if(s.farm.pending.some(p=>p.stage===2&&p.dueTurn<=s.lifetimeTurns))c.triggerFarmConsequence();if(c.modal)s.professions.notice={title:c.modal.title,body:c.modal.body};return true;}
function validProfessions(s){try{
 if(s.professions===undefined)return true;
 const q=s.professions,num=v=>Number.isFinite(v)&&Math.abs(v)<1e12,non=v=>num(v)&&v>=0,integer=v=>Number.isInteger(v)&&v>=0;
 if(q.version!==1||!['y','nong','nghe',null,'merchant','si'].includes(s.career))return false;
 if(!['rank','land','rented','leased','grain','herbs','soil','irrigation','storage','workers','loyalty','tenancy','technique','debt','market','completed','examined','freshLand'].every(k=>non(s.farm[k]))||!integer(s.farm.rank)||s.farm.rank>5||s.farm.soil>100||s.farm.loyalty>100||s.farm.irrigation>8||s.farm.technique>10||s.farm.leased>s.farm.land||![20,35,50].includes(s.farm.tenancy))return false;
 const c=professionContext(s),d=c.data;
 if(!Array.isArray(s.farm.fields)||s.farm.fields.length>300||!s.farm.fields.every(p=>p&&d.FARM_CROP[p.crop]&&non(p.area)&&p.area>0&&p.area<=999&&integer(p.dueTurn)))return false;
 for(const [o,events,max] of [[s.farm,d.FARM_EVENTS,72],[s.medical,d.MEDICAL_EVENTS,36],[s.nghe,d.NGHE_EVENTS,42]]){if(!Array.isArray(o.seen)||o.seen.length>max||!o.seen.every(id=>events.some(e=>e.id===id))||!Array.isArray(o.history)||o.history.length>100||!non(o.examined))return false;}
 if(!Array.isArray(s.farm.pending)||s.farm.pending.length>200||!s.farm.pending.every(p=>p&&d.FARM_EVENTS.some(e=>e.id===p.id)&&[1,2].includes(p.stage)&&integer(p.dueTurn)&&integer(p.choice)&&p.choice<6))return false;
 if(!['free'].every(k=>non(s.medical[k]))||!['injury','crew','troupeFame','troupeLoyalty'].every(k=>non(s.nghe[k]))||!num(s.nghe.quarterIncome)||s.nghe.injury>8||s.nghe.crew>20||s.nghe.troupeFame>100||s.nghe.troupeLoyalty>100||typeof s.nghe.troupeFounded!=='boolean'||s.nghe.spec!==null&&!d.NGHE_SPECS.some(x=>x.id===s.nghe.spec))return false;
 const dialog=q.dialog;if(dialog&&(!(dialog.kind==='medical'&&s.career==='y'&&d.MEDICAL_EVENTS.some(e=>e.id===dialog.id)||dialog.kind==='farm'&&s.career==='nong'&&d.FARM_EVENTS.some(e=>e.id===dialog.id)||dialog.kind==='nghe'&&s.career==='nghe'&&d.NGHE_EVENTS.some(e=>e.id===dialog.id)&&['main','spontaneous'].includes(dialog.venue))))return false;
 const p=q.practice;if(p&&(!['y','nghe'].includes(p.careerId)||p.careerId!==s.career||p.lifeId!==s.lifeId||p.period!=='@'+(s.career==='y'?'medical':'art')+'-half-'+Math.floor(s.lifetimeTurns/2)||p.rank!==(s.career==='y'?s.medical.rank:s.nghe.rank)))return false;
 if(q.notice&&(typeof q.notice.title!=='string'||typeof q.notice.body!=='string'||q.notice.title.length>300||q.notice.body.length>10000))return false;return true;
 }catch{return false;}}

// REBUILD UI only: original career panels and callback adapter; persistent enum dialogs.
const escapeHTML=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function professionPracticeEligible(s){const p=s.professions?.practice;return !!p&&!s.dead&&s.hp>0&&!s.thatNgheJailQuarters&&!leaveStatus(s)&&['y','nghe'].includes(s.career)&&p.careerId===s.career&&p.rank===(s.career==='y'?s.medical.rank:s.nghe.rank)&&p.lifeId===s.lifeId&&p.period==='@'+(s.career==='y'?'medical':'art')+'-half-'+Math.floor(s.lifetimeTurns/2);}
function acceptProfessionPractice(s,active,event,origin,source,write){
 if(!active||event.origin!==origin||event.source!==source||!professionPracticeEligible(s))return null;
 const msg=event.data;if(!msg||msg.session!==active.session)return null;
 if(msg.type==='btps-thatnghe-start'){const allowed=active.run===0;if(allowed)active.run=1;return {type:'start',allowed,run:active.run};}
 if(msg.type!=='btps-thatnghe-result')return null;const r=msg.result;
 if(!r||!Number.isInteger(msg.run)||msg.run<1||msg.run!==active.run||active.appliedRun===msg.run||r.careerId!==s.career||r.rankIndex!==s.professions.practice.rank||!Array.isArray(r.stageScores)||r.stageScores.length!==5||r.stageScores.some(n=>!Number.isFinite(n)||n<0||n>100)||!Number.isFinite(r.score)||r.score<0||r.score>100||Math.abs(r.stageScores.reduce((a,b)=>a+b,0)/5-r.score)>.11||typeof r.passed!=='boolean'||typeof r.chapterTitle!=='string'||r.chapterTitle.length>200||r.proposedFundingSilver!=null&&(!Number.isFinite(r.proposedFundingSilver)||r.proposedFundingSilver<0||r.proposedFundingSilver>1e9)||r.prison&&(!Number.isFinite(r.prison.years)||r.prison.years<1||r.prison.years>2)||r.eventIds!=null&&(!Array.isArray(r.eventIds)||r.eventIds.some(x=>typeof x!=='string')))return null;
 active.appliedRun=msg.run;const out=professionContext(s,write).applyPracticeResult(r);s.professions.practice=null;return {type:'result',...out};
}
let practiceUI=null;
function openProfessionPractice(s,changed,write){
 if(practiceUI||!professionPracticeEligible(s))return;
 const root=document.createElement('section');root.id='profession-practice';root.setAttribute('role','dialog');root.setAttribute('aria-label',s.career==='y'?'Kỳ Y Án':'Kỳ Biểu Diễn');root.setAttribute('aria-modal','true');root.style.cssText='position:fixed;inset:0;z-index:2147482000;background:#f8f1e6;display:flex;flex-direction:column;color:#543b24';
 root.innerHTML='<p aria-live="polite" style="margin:8px">Thực hành nghề · 5 vòng · 0 ĐHĐ</p><iframe style="width:100%;flex:1;min-height:0;border:0" title="Thực hành nghề · 5 vòng"></iframe><button type="button">Tạm đóng · có thể tiếp tục</button>';
 const iframe=root.querySelector('iframe'),session='trial-'+crypto.randomUUID(),a={session,run:0,appliedRun:0};
 iframe.src='/that-nghe/index.html?'+new URLSearchParams({btpsEmbed:'1',career:s.career,rank:String(s.professions.practice.rank),session,budgetVan:String(s.money)});
 const frozen=[...document.querySelectorAll('main,header')].map(el=>[el,el.inert]);frozen.forEach(([el])=>el.inert=true);document.body.append(root);practiceUI=root;
 const listener=e=>{const r=acceptProfessionPractice(s,a,e,location.origin,iframe.contentWindow,write);if(!r)return;if(r.type==='start'){e.source.postMessage({type:'btps-thatnghe-start-reply',session,allowed:r.allowed,run:r.run,budgetVan:Math.max(0,s.money)},e.origin);}else{root.querySelector('p').textContent='Đã ghi nhận '+r.score+'/100. '+r.description;root.querySelector('button').textContent='Hoàn tất kỳ thực hành';}changed();};
 window.addEventListener('message',listener);root.querySelector('button').onclick=()=>{window.removeEventListener('message',listener);root.remove();practiceUI=null;frozen.forEach(([el,v])=>el.inert=v);changed();};
}
function renderProfessions(s,changed){const host=document.querySelector('#profession-host');if(!host||!['y','nong','nghe'].includes(s.career))return;initProfessions(s);const write=(s,text,type='normal')=>queueLog(s,text,type),c=professionContext(s,write),q=s.professions;
 const disabled=s.dead||!!s.eventQueues?.modal||s.hp<=0||s.age<15||s.thatNgheJailQuarters>0||s.pending||s.office?.event||s.family.event||s.politics.event||s.rebellion.event!=null||s.kin?.pending?.length||s.merchant?.market||s.merchant?.dialog||s.merchant?.crisis;
 let html='<h3>Y · Nông · Nghệ · 6B-9 C</h3><p class="fine">Bảng, công thức và lời kể theo nguồn; giao diện/save là rebuild. Trình tự hàng đợi toàn hệ còn chờ D.</p><style>#profession-host{min-width:0;overflow-wrap:anywhere}#profession-host .grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:10px}#profession-host .item-card{border:1px solid #735134;padding:10px;margin:8px 0;border-radius:10px}#profession-host button{max-width:100%;white-space:normal}#profession-host img{max-width:100%}#profession-host .medical-summary{display:flex;gap:12px;flex-wrap:wrap}#profession-host .medical-number>*{display:block}</style>';
 let body=s.career==='nong'?c.renderFarmCareer():s.career==='nghe'?c.renderNgheCareer():'<h4>'+escapeHTML(CAREER_TRACKS.y.ranks[s.medical.rank].title)+'</h4><p>Y Thuật '+s.medical.skill.toFixed(1)+' · Cứu '+s.medical.saved+'/'+s.medical.examined+' · Hỏng '+s.medical.failed+' · Y quán cấp '+s.medical.clinic+'</p><p>Mỗi kỳ 6 tháng: 3 y án miễn ĐHĐ; còn '+c.medicalDutyRemaining()+'/3. Thực hành 5 vòng sau mỗi y án; không cộng thêm bệnh nhân.</p><button onclick="window.medicalPractice()">Tiếp nhận y án · 0 ĐHĐ</button><button onclick="window.tryPromote()">Xét thăng bậc · 1 ĐHĐ</button><p>Bậc tiếp: '+escapeHTML(JSON.stringify(CAREER_TRACKS.y.ranks[s.medical.rank+1]||'Đã cao nhất'))+'</p><button onclick="window.medicalUpgrade()">Mở rộng Y quán · '+([2500,9000,35000][s.medical.clinic]||'Tối đa')+'</button><button onclick="window.medicalJournal()">Sổ Y Án</button>';
 host.innerHTML=html+'<div id="profession-actions">'+body+'</div><div id="profession-dialog"></div>';
 host.querySelector('#profession-actions').inert=!!disabled||professionBusy(s);
 for(const name of ['farmAction','farmEvent','farmJournal','medicalPractice','medicalUpgrade','medicalJournal','ngheChooseSpec','ngheChooseBranch','ngheActivity','ngheJournal','tryPromote'])window[name]=(...args)=>{if(professionAct(s,name,args,write)){changed();}};
 const target=host.querySelector('#profession-dialog');
 if(!disabled){const d=c.describe();if(d){const h=document.createElement('h4');h.textContent=d.title;const p=document.createElement('p');p.style.whiteSpace='pre-wrap';p.textContent=d.body;target.append(h,p);d.choices.forEach((a,i)=>{let b=document.createElement('button');b.textContent=a.text;b.disabled=!!a.disabled;b.onclick=()=>{if(professionResolve(s,i,write))changed();};target.append(b);});}}
 if(q.notice){let p=document.createElement('p');p.style.whiteSpace='pre-wrap';p.textContent=q.notice.title+' — '+q.notice.body;target.append(p);}
 if(q.practice&&!disabled){let b=document.createElement('button');b.textContent='Tiếp tục thực hành '+(s.career==='y'?'Y án':'biểu diễn')+' · 5 vòng · 0 ĐHĐ';b.onclick=()=>openProfessionPractice(s,changed,write);target.append(b);}
 if(professionBusy(s))document.querySelector('#next').disabled=true;
}

return {initProfessions,professionContext,professionBusy,professionsQuarter,professionAct,professionResolve,validProfessions,professionPracticeEligible,acceptProfessionPractice,renderProfessions};
})();
M2=(()=>{
// 6B-8 B. Source: original inline-8 (1,160,740 chars), read 2026-12-04.
// Verbatim source functions/data below; state/schema/modal/queue adapters explicitly REBUILD.
const queueLog=(...args)=>M5.queueLog(...args);
const enqueue=(...args)=>M5.queueImmediateOutcome(...args);
const queueBusy=(...args)=>M5.queueBusy(...args);
const OFFICE_TRACKS=X0.OFFICE_TRACKS;
const COURT_FACTIONS=X0.COURT_FACTIONS;
const eliteWindow={};
/* Bách Thế Phù Sinh — 80 biến cố Sĩ/Thương, mỗi biến cố có bốn quyết sách.
   Không dùng hoặc tích lũy chỉ số Thù Oán. Kết quả xử lý trực tiếp trong game.html. */
(function () {
  const groups = {
    court: [
      // 01–25: triều đình, phe phái và đấu đá quan trường.
      ["Mật Sớ Dưới Đèn Khuya","Một phong mật sớ vu bạn nhận của đút được đặt trên án thư Ngự sử, ngay trước kỳ khảo khóa.","Xin đối chiếu sổ thu chi","Đối chất ngay trước triều","Nhờ bậc trưởng lão hòa giải","Tạm im tiếng qua kỳ khảo khóa"],
      ["Dấu Triện Bị Đánh Tráo","Tờ lệnh phát chẩn mang triện của bạn nhưng chữ ký đã bị sửa, khiến dân chúng kéo đến phủ đòi giải thích.","Khám xét nơi giữ triện","Bắt kẻ chuyển lệnh đối chất","Bồi hoàn gạo cho dân","Cất lệnh, chờ dư luận nguôi"],
      ["Tiệc Rượu Hai Phe","Hai vị đại thần đối địch cùng đặt chén mời, ép bạn công khai đứng về một phía trong yến điện.","Tìm hiểu ý chỉ thật sự","Công khai từ chối ép phe","Dàn xếp lời chúc trung lập","Cáo bệnh rời yến"],
      ["Sổ Thuế Bất Ngờ Thất Lạc","Sổ thuế do nha môn bạn quản bị mất đúng ngày khâm sai đến kiểm kê, còn thủ lại đưa lời khai đáng ngờ.","Đối soát bản sao sổ thuế","Lập tức bắt thủ lại tra hỏi","Tự bỏ tiền bù quỹ tạm","Xin hoãn buổi kiểm kê"],
      ["Bài Thơ Ám Chỉ Triều Chính","Bài thơ vô danh bị gán cho bạn, chứa hai câu bị xem là châm biếm hoàng gia.","Truy tìm nét bút tác giả","Đăng đàn giải bày thẳng thắn","Mời văn sĩ xác nhận nguồn thơ","Tránh giao du thi xã một thời gian"],
      ["Ngự Sử Đòi Xét Án Cũ","Vụ án năm trước do bạn phê bút bị đưa lên đình nghị, người đứng đơn lại là thân tín phe đối lập.","Mở lại toàn bộ hồ sơ","Tranh luận từng điều luật","Bồi thường người chịu oan","Nhường việc tra án cho cấp trên"],
      ["Tiến Cử Người Không Xứng","Một quyền thần gửi thư nhờ nâng đỡ người cháu thiếu tài, kèm lời hứa tiến thân.","Kiểm tra tài học khách quan","Từ chối ngay trước quyền thần","Khuyên người cháu học lại","Trì hoãn lời tiến cử"],
      ["Khâm Sai Đổi Lời Chứng","Người làm chứng quan trọng bất ngờ rút lời khai ngay khi khâm sai đến, dấu vết đe dọa còn rõ.","Bảo vệ và hỏi lại nhân chứng","Đối chất với khâm sai","Đưa người làm chứng về quê an toàn","Đóng hồ sơ còn thiếu chứng cứ"],
      ["Kho Lương Bị Ghi Thiếu","Quan coi kho báo thiếu hàng trăm bao lương, song sổ vận chuyển vẫn ghi đủ dấu tay của bạn.","Kiểm từng kho và phiếu xuất","Bắt viên coi kho chịu trách nhiệm","Tự góp tiền cứu đói trước","Giữ kín số thiếu chờ kiểm lại"],
      ["Thư Nhà Bị Đọc Lén","Thư riêng gửi gia đình bị sao chép trong phủ, các câu tâm sự xuất hiện trên tờ bích báo.","Truy dấu người giữ thư","Công khai tố việc xâm phạm thư tín","Đề nghị trưởng quan xử kín","Lặng lẽ thay người đưa thư"],
      ["Bàn Cờ Trước Ngự Tiền","Một đại thần cố tình đưa bạn vào thế thắng vua trong cuộc cờ biểu diễn để thử lòng trung.","Xem xét dụng ý bàn cờ","Xin nói rõ thế cờ trước ngự tiền","Dâng lời nhận lỗi thay người bày cờ","Chủ động xin hòa cờ"],
      ["Tấu Chương Bị Cắt Một Đoạn","Bản tấu xin giảm sưu của bạn được trình lên với đoạn phản đối tham ô bị cắt mất.","Truy bản tấu gốc","Đòi xét người sao lục trước triều","Thỉnh cầu dâng lại bản đầy đủ","Tạm chấp nhận bản tấu bị sửa"],
      ["Lời Đồn Về Chức Quan Mới","Có người loan tin bạn đã mua chức cao hơn, khiến đồng liêu tẩy chay trước ngày công bố khảo khóa.","Xuất trình hồ sơ thi tuyển","Mời người tung tin đối chất","Nhờ đồng liêu trung lập xác nhận","Không tham gia cuộc nghị luận"],
      ["Tranh Công Sau Trận Lụt","Công việc cứu dân của bạn bị một viên quan nhận hết trong tấu công, dân làng mang biểu ngữ đến đòi công bằng.","Thu thập lời dân làm chứng","Tranh biện trực tiếp với đối thủ","Chia công để giữ việc cứu trợ","Nhường toàn bộ công lao"],
      ["Bản Đồ Biên Trấn Bị Lộ","Mật đồ phòng thủ nằm trong phòng bạn xuất hiện ở chợ đêm, phía biên ải lập tức báo động.","Niêm phong phòng và tra dấu","Tự dẫn đội truy kẻ đánh cắp","Báo gấp và thay tuyến phòng thủ","Lặng lẽ thu hồi bản đồ"],
      ["Đơn Kiện Của Người Gác Cổng","Người gác cổng bị quy tội nhận hối lộ thay cấp trên, gia quyến anh ta quỳ trước nha môn.","Kiểm lại ngày trực và chứng cứ","Triệu cấp trên ra đối chất","Chu cấp gia đình người bị bắt","Chuyển đơn sang nha môn khác"],
      ["Chiếu Chỉ Đến Trái Giờ","Hai bản chiếu có giờ đóng dấu khác nhau cùng yêu cầu bạn xử một vụ án theo hai hướng ngược.","Xin xác minh nội đình","Công khai chất vấn người truyền chỉ","Tạm đình án để bảo toàn phép nước","Làm theo bản chiếu đến trước"],
      ["Quan Đồng Liêu Xin Bao Che","Một đồng liêu thân thiết thú nhận đã giữ tiền cứu tế, xin bạn xóa dấu trong biên bản.","Đối chiếu công quỹ công khai","Buộc bạn cũ trả tiền trước dân","Thuyết phục tự thú và hoàn trả","Giấu việc để giữ tình đồng liêu"],
      ["Kẻ Giả Danh Người Của Bạn","Người mang danh môn sinh bạn thu lệ phí của thương hộ, cả phố gửi đơn tố bạn dung túng.","Tìm danh sách môn sinh thật","Bắt kẻ mạo danh ngay ở chợ","Hoàn tiền cho thương hộ bị lừa","Bỏ qua vì chưa thiệt hại lớn"],
      ["Phái Sứ Đoàn Mang Lễ Lạ","Sứ đoàn mang lễ vật quý kèm lời đề nghị ký văn thư ngoài nghi lễ, người dịch lại cố đổi nghĩa.","Nhờ hai người phiên dịch đối chiếu","Từ chối lễ vật trước sứ đoàn","Đàm phán lại nghi lễ chính thức","Xin rút khỏi cuộc tiếp kiến"],
      ["Đêm Cháy Kho Văn Thư","Một góc tàng thư viện cháy đúng khi hồ sơ tham nhũng được chuyển đến, lính gác nói thấy bóng áo quan.","Khôi phục bản sao và kiểm dấu","Tự chỉ huy cứu hồ sơ","Thuê người sửa kho cứu văn thư","Để quan khác tra vụ cháy"],
      ["Phiếu Bầu Trong Hội Quan","Hội khảo công đột nhiên đề nghị bỏ phiếu kín bãi một chức quan liêm chính, rồi ép bạn bỏ phiếu thuận.","Kiểm nội dung cáo trạng","Bảo vệ đồng liêu công khai","Dàn xếp một phiên khảo lại","Bỏ phiếu thuận để tránh rắc rối"],
      ["Thư Tiến Cử Có Giá","Một trung gian đòi vàng để giữ nguyên lời tiến cử của bạn lên kinh, ngoài cửa có người chờ quyết định.","Ghi lại lời mặc cả làm chứng","Bắt quả tang kẻ đòi vàng","Báo trưởng quan xin thay người chuyển thư","Rút đơn tiến cử"],
      ["Mưu Dời Chức Ra Biên Thùy","Phe đối lập đề nghị điều bạn đến trấn xa với lý do trọng dụng, nhưng chiếu điều chưa ghi rõ nhiệm vụ.","Tra rõ ấn quyền và bổ nhiệm","Đấu tranh tại phiên bộ nghị","Chấp nhận có điều kiện bảo đảm","Xin cáo bệnh tránh cuộc điều chuyển"],
      ["Đại Triều Nghị Định Tội","Trong buổi chầu lớn, một án oan có thể đẩy cả họ người bị buộc tội vào cảnh lưu đày; hoàng đế hỏi thẳng ý bạn.","Dâng đối chứng còn thiếu","Đứng ra phản bác bản án","Thỉnh cầu giảm hình và phúc xét","Im lặng thuận theo số đông"]
    ],
    attack: [
      // 26–40: ám toán, hạ độc và đe dọa quan văn/võ.
      ["Chén Trà Có Mùi Hạnh Đắng","Sau buổi xét án, chén trà riêng của bạn tỏa mùi kỳ lạ; gia nhân vừa rời khỏi phòng.","Giữ chén làm vật chứng","Truy đuổi người pha trà","Đổi nơi ở và mời danh y","Đổ trà rồi bỏ qua"],
      ["Mũi Tên Qua Rèm Kiệu","Trên đường từ nha môn về, một mũi tên xuyên rèm kiệu, hộ vệ phát hiện kẻ lạ trên mái ngói.","Lục soát đường rút lui","Đích thân dẫn người truy bắt","Thuê thêm hộ vệ cho đoàn kiệu","Đổi đường đi ngay"],
      ["Đèn Dầu Trong Thư Phòng","Đèn dầu bị pha chất dễ cháy trước giờ bạn đọc mật thư, gió đêm làm lửa bùng sát án.","Khám hiện trường và cặn dầu","Xông vào bắt bóng người ngoài cửa","Tản gia nhân và gọi thầy thuốc","Bỏ lại văn thư và chạy"],
      ["Kẻ Giả Lính Gác Cửa Bắc","Một lính gác mới không biết mật hiệu nhưng tìm cách đưa bạn vào con ngõ tối cạnh phủ.","Đối chiếu quân phù ngay","Rút kiếm khống chế kẻ giả mạo","Lệnh đổi toàn bộ phiên gác","Giả vờ không thấy rồi đi"],
      ["Thuốc Bổ Bị Đổi Gói","Hộp thuốc bổ từ ngự y viện bị thay niêm phong, vị đắng khác thường khi đun lên.","Giữ thuốc xét dấu tay","Bắt người đưa thuốc hỏi cung","Nhờ y quan chữa trị và kiểm thuốc","Ngừng dùng thuốc nhưng không tra"],
      ["Thuyền Công Vượt Bến Vắng","Thuyền công chở bạn qua sông bất ngờ lái vào khúc nước xiết, trong khoang có người cầm dao.","Quan sát và báo hiệu cứu viện","Tự phản kích ngay trên thuyền","Trả tiền để cập bờ gần nhất","Nhảy xuống nước tìm lối thoát"],
      ["Mật Đạo Dưới Nha Môn","Lính canh phát hiện nắp hầm thông vào phòng ngủ của bạn mở hé, vết bùn còn mới.","Gài nhân chứng quan sát hầm","Dẫn hộ vệ xuống truy kẻ lạ","Lấp mật đạo và canh phòng gia đình","Dời giường ngủ qua phòng khác"],
      ["Yến Tiệc Có Đôi Đũa Bạc","Đũa bạc chuyển màu sau khi chạm món canh trước mặt bạn, chủ tiệc tái mặt và bảo đừng làm lớn chuyện.","Giữ món canh làm vật chứng","Bắt đầu bếp ngay tại bàn tiệc","Mời danh y kiểm tra thực phẩm","Lấy cớ no bụng bỏ tiệc"],
      ["Ngựa Chiến Bị Cắt Dây Cương","Ngay trước cuộc duyệt binh, dây cương con ngựa quen thuộc bị cứa sát đứt, đất sân còn dấu chân lạ.","Tìm kẻ vào chuồng đêm","Lập tức truy người giữ ngựa","Đổi ngựa và kiểm tra đội hộ vệ","Hoãn cuộc duyệt binh"],
      ["Tiếng Sáo Trên Mái Phủ","Ba đêm liền có tiếng sáo lạ ngay trước phòng bạn; đêm nay lính gác nhìn thấy ám khí lóe sáng.","Đặt bẫy quan sát trên mái","Tự lao ra chặn kẻ ném ám khí","Dời phòng và tăng quân tuần","Đóng cửa chờ trời sáng"],
      ["Bưu Kiện Từ Chiến Địa","Hộp gỗ gửi từ tiền tuyến chứa một cây trâm có cơ quan phóng kim, tên người gửi bị tẩy.","Phong tỏa đường phát thư","Mở hộp giả để dụ kẻ theo dõi","Thuê thợ cơ quan tháo hiểm","Bỏ hộp xuống giếng cạn"],
      ["Mưa Đêm Và Người Bán Thuốc","Một người bán thuốc lạ khăng khăng đòi khám bệnh riêng cho bạn, dù không ai trong phủ báo bệnh.","Xem giấy hành nghề và toa thuốc","Cho lính giữ người tra xét","Mời danh y quen kiểm tra trước","Từ chối khéo rồi đóng cổng"],
      ["Bẫy Đá Trên Đường Tuần","Khi đoàn tuần phủ đi qua đèo, một tảng đá lớn bị đẩy xuống từ vách núi, dấu dây thừng còn đó.","Tìm vị trí đặt dây bẫy","Dẫn lính leo vách bắt người","Di chuyển dân phu khỏi đường nguy hiểm","Lập tức quay lại doanh trại"],
      ["Hộ Vệ Mất Tích Trước Canh Ba","Hộ vệ thân tín biến mất, thay vào đó là thư đòi bạn một mình đến miếu bỏ hoang.","Điều tra dấu chân và thư giấy","Dẫn quân áp sát miếu tức khắc","Chuộc người có người làm chứng","Không tới điểm hẹn"],
      ["Khói Độc Từ Giếng Sau","Nước giếng trong phủ bỗng có mùi nồng khiến hai gia nhân ngất xỉu, người gác giếng vừa thôi việc.","Lấy nước xét nghiệm và báo nha môn","Truy bắt người gác giếng cũ","Dời gia quyến, mời y quan cứu người","Niêm giếng rồi để việc lắng xuống"]
    ],
    trade: [
      // 41–60: thương chiến, hãm hại thương hộ và tranh đoạt đường buôn.
      ["Lô Lụa Bị Đánh Dấu Giả","Ngày giao hàng, đối thủ tố lụa của bạn nhuộm phẩm rẻ và dán dấu giả vào kiện trước mặt khách mua.","Mời thợ nhuộm giám định","Bán đấu giá chứng minh chất lượng","Đổi hàng đúng chuẩn cho khách","Thu hồi kiện hàng không giải thích"],
      ["Đoàn Xe Bị Chặn Ở Quan Ải","Quan giữ ải bất ngờ đòi phí gấp ba, một thương hội đối lập đã đi qua mà không mất đồng nào.","Kiểm bảng thuế niêm yết","Tổ chức đoàn thương thuyết cứng rắn","Góp phí chung với thương hộ khác","Quay xe theo đường vòng"],
      ["Tờ Khế Ước Đổi Chữ","Khế ước mua tơ bỗng ghi thêm điều phạt khổng lồ; người giữ bản gốc đã rời phố từ hôm qua.","Tìm bản khế ước đối chiếu","Đưa tranh chấp ra công đường","Đề nghị ký lại giá công bằng","Chịu mất cọc, bỏ giao dịch"],
      ["Kho Muối Có Hạt Cát","Khách hàng phát hiện muối bị trộn cát khi chuyển từ kho phụ, kẻ canh kho bỏ việc đột ngột.","Kiểm từng thúng và sổ kho","Tố cáo người tráo muối","Đổi muối sạch và xin lỗi khách","Đóng kho tạm ngừng bán"],
      ["Lời Đồn Cửa Hiệu Phá Sản","Sáng sớm cả phố kéo đến đòi tiền cọc vì lời đồn hiệu bạn sắp phá sản, nguồn tin đến từ quán trà đối thủ.","Công bố sổ vốn và hàng tồn","Giảm giá lớn giành lại lòng tin","Đứng ra bảo đảm tiền đặt cọc","Tạm đóng cửa tránh đám đông"],
      ["Đầu Mối Trà Bị Mua Chuộc","Người cung ứng trà lâu năm bất ngờ hủy hợp đồng, hàng mới bị chuyển hết cho nhà buôn cạnh tranh.","Tìm chứng từ điều khoản cũ","Đưa giá cao giành lô trà","Hợp tác vùng trà khác lâu dài","Tạm ngưng buôn trà vụ này"],
      ["Bến Sông Bị Chiếm Chỗ","Thương đoàn tới bến thì toàn bộ cầu tàu bị một nhà buôn thuê kín, hàng tươi sắp hỏng dưới nắng.","Tìm quyền cập bến hợp pháp","Thuê người mở bến tạm gấp","Chia sẻ kho lạnh với thương hội","Chờ bến trống thêm một ngày"],
      ["Túi Bạc Trong Rương Thu Ngân","Thu ngân phát hiện túi bạc lạ trong két, bên ngoài có người tố bạn dùng bạc giả để trả công.","Mời người giám bạc công chứng","Đối chất bên vu khống trước chợ","Đổi đủ bạc thật cho người làm","Cất túi bạc, khóa kín két"],
      ["Đêm Cháy Thương Khố","Kho hàng phát lửa từ ba góc cùng lúc, người gác thấy một bóng người trèo tường sang nhà hàng xóm.","Thu dấu vết phóng hỏa","Chỉ huy cứu kho và truy kẻ phá","Đưa thợ và hàng sang kho an toàn","Bỏ kho cũ, cắt lỗ"],
      ["Sổ Nợ Bị Rao Bán","Danh sách khách nợ bị tung ra chợ khiến người vay xấu hổ, một hiệu khác hứa trả tiền để mua hết sổ.","Truy người sao chép sổ nợ","Mua lại mọi bản sao ngay","Thương lượng riêng với người vay","Xóa toàn bộ sổ nợ cũ"],
      ["Hàng Gốm Bị Đập Trên Đường","Xe gốm vỡ hàng chục món trước khi qua cầu; tài xế kể có kẻ lạ cắt chốt bánh.","Xem vết cắt bánh xe","Tìm người phá xe ở bến chợ","Bồi hoàn cho khách đã đặt","Nhận lỗ và thôi nhận đơn"],
      ["Thương Hội Đòi Bỏ Phiếu Trục Xuất","Đối thủ vận động thương hội khai trừ hiệu bạn với lý do phá giá, nhưng không đưa ra bảng giá đối chứng.","Xin minh bạch bảng giá","Tranh biện trực tiếp trước hội","Hứa điều chỉnh giá theo quy ước","Rút khỏi hội để bán độc lập"],
      ["Chuyến Tiêu Bị Tráo Bao","Khách mở bao hồ tiêu thấy bên trong toàn hạt đen kém phẩm, người bốc xếp vừa được thay ca.","Giám định từng bao tại bến","Bắt kẻ đổi bao ngay đêm đó","Đổi toàn bộ hàng cho khách","Dừng giao hàng chờ đủ chứng"],
      ["Giá Gạo Bị Thổi Trước Mùa Đói","Một nhóm đầu cơ rủ bạn găm hàng nâng giá gạo gấp đôi, trong lúc dân nghèo bắt đầu xếp hàng dài.","Kiểm lượng gạo toàn châu","Đấu giá gạo công khai tức khắc","Mở quầy bán đúng giá cho dân","Không tham gia thị trường vụ này"],
      ["Người Môi Giới Mang Lời Hứa Lớn","Môi giới hứa đơn hàng từ tận kinh thành nếu bạn giao trước toàn bộ vốn, nhưng không có thư bảo lãnh.","Xác minh thương nhân đầu cuối","Liều đặt cọc nhận thương vụ lớn","Chỉ gửi lô hàng nhỏ thử nghiệm","Từ chối hợp đồng không bảo đảm"],
      ["Giấy Thông Hành Có Hai Ấn","Giấy qua biên vừa được cấp lại có hai kiểu triện khác nhau, lính ải dọa tịch thu xe hàng.","Mang giấy đến nha môn đối chiếu","Tranh cãi trực tiếp tại trạm","Thuê người làm lại giấy hợp lệ","Để đoàn xe quay về"],
      ["Bản Đồ Thương Lộ Bị Bán","Đối thủ mua được bản đồ đường vận chuyển bí mật, dự định chặn các điểm nghỉ của thương đoàn bạn.","Xác minh người làm lộ bản đồ","Cho đoàn hộ tống đổi tuyến ngay","Đàm phán lịch bến chung","Ngừng chuyến hàng xa"],
      ["Mặt Hàng Mới Mang Dấu Độc Quyền","Nhà giàu trong thành tự nhận độc quyền bán giấy quý và cấm hiệu bạn nhập hàng dù chưa có cáo thị.","Kiểm lại giấy phép thương mại","Thách đấu giá bán tại hội","Xin hợp tác chia nguồn giấy","Bỏ mặt hàng giấy quý"],
      ["Lễ Khai Trương Bị Quấy Phá","Ngày mở chi nhánh, người lạ phát tờ rơi chê hàng giả và kéo khách sang hiệu đối diện.","Đưa hàng thật ra kiểm công khai","Tổ chức bán thử cạnh tranh","Mời chủ hiệu đối diện cùng mở hội","Đóng cổng tránh khẩu chiến"],
      ["Thương Phiếu Không Được Đổi Bạc","Tiền trang từ chối đổi thương phiếu của bạn dù vừa chấp nhận của nhà buôn khác, trong quầy có lệnh kín.","Đối chiếu chữ ký và sổ cái","Đòi xét lệnh từ chủ tiền trang","Thương lượng hạn đổi hợp lý","Chấp nhận phiếu mất giá"]
    ],
    family: [
      // 61–70: đe dọa gia quyến của sĩ và thương.
      ["Thư Đòi Tiền Trước Cổng Phủ","Một lá thư nặc danh nói biết đường đi học của con trẻ trong nhà và đòi tiền chuộc dù chưa ai mất tích.","Kiểm dấu thư và đường đi","Dẫn hộ vệ truy người đưa thư","Thu xếp bảo vệ mọi người trong nhà","Giữ kín thư và chờ thêm"],
      ["Người Hầu Mới Lén Sao Gia Phả","Gia nhân phát hiện người hầu mới chép sơ đồ phòng ngủ và gia phả vào mảnh lụa.","Kiểm người giới thiệu vào phủ","Giữ người hầu tra hỏi ngay","Đổi phòng và bảo vệ người nhà","Đuổi đi mà không tìm hiểu"],
      ["Quà Sinh Thần Không Ghi Tên","Hộp quà gửi đến buổi mừng thọ có mùi thuốc lạ; người giao hàng biến mất sau bức bình phong.","Niêm phong quà nhờ giám định","Truy đuổi người gửi quà","Dời tiệc và kiểm thức ăn","Vứt quà ra ngoài cổng"],
      ["Tiểu Đồng Bị Dụ Rời Nhà","Một đứa trẻ trong gia đình được người lạ hứa cho ngựa đẹp rồi rủ ra bến vắng.","Hỏi trẻ về hình dạng kẻ lạ","Cùng hộ vệ chặn lối ra bến","Dặn gia nhân bảo vệ trẻ mọi lúc","Cấm trẻ ra ngoài nhiều ngày"],
      ["Mối Hôn Sự Bị Tung Lời Bịa","Người mai mối lạ loan chuyện xấu về con cháu gia đình để phá cuộc hôn sự đang bàn.","Truy nguồn lời đồn và chứng cứ","Đối chất người mai mối","Gặp bên thông gia giải bày trực tiếp","Hoãn việc cưới hỏi"],
      ["Đêm Mất Tích Của Gia Nhân","Gia nhân chăm trẻ biến mất cùng chiếc vòng tay quý, cửa sau lại không có dấu phá khóa.","Kiểm dấu chân và người ra vào","Dẫn người tìm kiếm xuyên đêm","Bố trí người chăm thay và bảo vệ nhà","Giữ nguyên hiện trường chờ tin"],
      ["Người Lạ Mạo Danh Họ Hàng","Một người ăn mặc sang tự xưng là chú họ xa, nhất quyết muốn vào khuê phòng thăm người nhà.","Đối chiếu tộc phả và quê quán","Cho lính giữ kẻ giả danh","Mời họ hàng thật xác minh","Khéo từ chối không tiếp"],
      ["Cỗ Xe Đón Người Nhà Đổi Hướng","Xe chở người thân từ chùa về bỗng rẽ vào đường vắng theo lời một phu xe mới.","Điều tra tuyến đường và phu xe","Cưỡi ngựa đuổi theo xe ngay","Gọi hộ vệ bảo đảm lối về","Chờ xe quay lại rồi tính"],
      ["Lời Đe Dọa Trên Tường Đình","Đầu làng xuất hiện dòng chữ bôi nhọ tông tộc và hẹn gây chuyện trong lễ giỗ sắp tới.","Tìm người viết bằng nét chữ","Tới đình làm rõ trước dân","Đổi địa điểm lễ giỗ an toàn","Hoãn lễ giỗ để tránh thị phi"],
      ["Độc Vật Trong Vườn Sau","Thợ vườn thấy những túi vải thả rắn độc gần nơi trẻ nhỏ chơi, cổng phụ vừa bị tháo then.","Kiểm dấu đột nhập quanh vườn","Tổ chức bắt kẻ đặt bẫy","Chuyển trẻ đến nơi được canh giữ","Niêm cổng phụ, tránh nhắc đến"]
    ],
    justice: [
      // 71–80: minh oan, truy xét, khép lại bằng công lý hoặc hòa giải.
      ["Người Cũ Trở Về Xin Đối Chất","Một cựu thuộc hạ từng mất chức đến phủ đưa chứng cứ rằng kẻ hãm hại anh ta vẫn đang làm việc cho bạn.","Đối chiếu nhân chứng mới","Đòi đối chất trước công đường","Bồi thường và xin lỗi người bị oan","Cho người cũ ít tiền rồi thôi"],
      ["Chiếc Nhẫn Của Kẻ Đưa Tin","Chiếc nhẫn khắc gia huy tìm thấy tại một vụ phá hoại, người sở hữu khẳng định đã mất nó từ lâu.","Lần theo hiệu khắc và tiệm vàng","Triệu người mất nhẫn đối chất","Mời hai nhà cùng giám định","Cất nhẫn vào kho vật chứng"],
      ["Bản Cung Có Chữ Viết Khác","Người bị kết tội xin xét lại, vì ba đoạn trong lời khai có nét bút hoàn toàn khác nhau.","Nhờ thầy đồ so nét bút","Trực tiếp chất vấn quan ghi án","Yêu cầu phục hồi quyền lợi nạn nhân","Giữ nguyên án cũ"],
      ["Người Buôn Nhỏ Tố Bị Ép Giá","Một tiểu thương đưa sổ ghi việc bị người dưới quyền bạn ép giá và xin minh oan ngay tại chợ.","Kiểm sổ nhập hàng hai bên","Gọi thuộc hạ ra đối chất","Hoàn lại phần tiền ép giá","Khuyên tiểu thương bỏ đơn"],
      ["Lão Binh Xin Rửa Tiếng Xấu","Lão binh bị nghi bỏ chạy trên chiến trường mang mảnh cờ rách chứng minh đã cứu đồng đội.","Tìm người còn sống làm chứng","Mở cuộc đối chất với chủ tướng cũ","Trả lại danh dự trước dân","Đề nghị lão binh quên chuyện"],
      ["Bức Thư Chưa Kịp Gửi","Một lá thư cuối của nhân chứng đã mất tiết lộ người đứng sau vụ án oan, nhưng có thể làm hai họ lâm cảnh đối đầu.","Kiểm bút tích và niêm phong","Đọc công khai trong đình nghị","Mời hai họ cùng nghe sự thật","Giữ thư trong hòm khóa"],
      ["Cánh Cửa Kho Hàng Cũ","Người coi kho thú nhận đã nghe lệnh làm hỏng hàng nhiều năm trước, nay xin trả lại tiền cho người thiệt hại.","Kiểm hóa đơn năm ấy","Buộc kẻ chủ mưu đối chất","Đưa tiền bồi thường về đúng chủ","Cho người coi kho lặng lẽ nghỉ"],
      ["Phiên Chợ Xin Một Lời Xin Lỗi","Thương hộ từng bị bạn nghi oan trong cuộc kiểm hàng quay lại, yêu cầu công khai phục hồi tên tuổi.","Xét lại hồ sơ kiểm hàng","Xin đối chất trước thương hội","Công khai xin lỗi và bồi thường","Không tiếp người tới kiện"],
      ["Tội Danh Từ Một Dấu Chân","Dấu chân từng kết tội người giữ kho trùng với đôi giày quan dịch đang mang, cả hai đứng trước mặt bạn.","Đo dấu giày và đất hiện trường","Tra hỏi quan dịch tại chỗ","Cho người giữ kho được minh oan","Tạm bỏ qua dấu chân"],
      ["Bản Án Cuối Mùa Thu","Một kẻ từng phá hoại gia đình và cơ nghiệp của nhiều người đã bị bắt; nạn nhân xin bạn định đoạt công bằng.","Xét từng chứng cứ độc lập","Đòi xử nghiêm giữa công đường","Dàn xếp bồi thường và cải quá","Giao việc cho người khác"]
    ]
  };
  eliteWindow.BTPSEliteIntrigueEvents = Object.freeze(Object.entries(groups)
    .flatMap(([kind, rows]) => rows.map((row, index) => Object.freeze({
      id:kind+'-'+String(index+1).padStart(2,'0'),
      kind,title:row[0],description:row[1],choices:Object.freeze(row.slice(2))
    }))));
})();

const ELITE_INTRIGUE_EVENTS=eliteWindow.BTPSEliteIntrigueEvents;
  const ELITE_INTRIGUE_EFFECTS = {
    court: [
      {money:-320,int:1.2,vir:0.5,fam:1,merit:1.6,trust:1.5},
      {money:-120,hp:-1,fam:2.5,trust:2.5,scandals:1},
      {money:-480,vir:1.6,hap:1.5,integrity:2,trust:0.5},
      {money:0,fam:-2,hap:-1.5,trust:-2}
    ],
    attack: [
      {money:-520,hp:-1,int:1,fam:1,trust:1.5},
      {money:-180,hp:-7,fam:3,glory:2,martial:1.5},
      {money:-740,hp:1,hap:1,vir:1,trust:0.5},
      {money:0,hp:-3,hap:-2,fam:-1}
    ],
    trade: [
      {money:-360,int:1.5,fam:1.5,hap:0.3},
      {money:850,hp:-2,fam:2.5,vir:-1},
      {money:-600,vir:1.2,fam:1.8,hap:1.5},
      {money:0,fam:-1.5,hap:-1}
    ],
    family: [
      {money:-440,int:0.8,hap:1,vir:0.8,fam:0.6},
      {money:-130,hp:-4,fam:2,hap:-0.5},
      {money:-750,hap:2.5,vir:1.4,fam:0.4},
      {money:0,hap:-2.5,fam:-1}
    ],
    justice: [
      {money:-360,int:1,vir:1.2,fam:1.4,trust:0.8},
      {money:300,hp:-3,fam:2.2,trust:-0.5},
      {money:-480,vir:2,hap:1.5,fam:1,integrity:0.8},
      {money:0,hap:-1.5,fam:-0.8}
    ]
  };
  const ELITE_INTRIGUE_OUTCOMES = {
    court: [
      'Hồ sơ được đối chiếu ngay tại công đường; những lời buộc tội thiếu căn cứ bị bác bỏ.',
      'Bạn đối đầu công khai trước bá quan. Cục diện đổi chiều ngay trong buổi thiết triều.',
      'Hai phía ký lời cam kết trước nhân chứng; thanh danh giữ được nhưng phải trả giá.',
      'Bạn nhường một bước để tránh bão triều, song ảnh hưởng trong quan trường suy giảm.'
    ],
    attack: [
      'Đội hộ vệ tìm ra đầu mối. Người bị thương được cứu chữa, âm mưu bị chặn ngay.',
      'Cuộc phản kích diễn ra tức khắc; bạn thoát hiểm nhưng phải chịu thương tích.',
      'Người trong phủ được đưa tới nơi an toàn và thầy thuốc kịp thời cứu chữa.',
      'Bạn rút khỏi hiểm địa, bảo toàn tính mạng nhưng chịu tổn thất và bất an.'
    ],
    trade: [
      'Chứng từ được công khai, thương hội chấp nhận lời giải thích của bạn.',
      'Bạn phản công trên thương trường; lãi và danh tiếng đổi lấy một trận đấu đầy rủi ro.',
      'Hai nhà ký giao kèo công bằng, giữ được khách hàng và danh dự làm ăn.',
      'Bạn nhường thị phần cho đối thủ, tránh mất tiền nhưng uy tín bị ảnh hưởng.'
    ],
    family: [
      'Tin mật cùng nhân chứng giúp bạn kịp thời bảo vệ gia quyến.',
      'Bạn trực diện ngăn kẻ gây chuyện; cả phủ vượt qua hiểm nguy sau cuộc xô xát.',
      'Gia nhân được chuyển tới chỗ an toàn và được chu cấp đầy đủ ngay trong ngày.',
      'Bạn tránh đối đầu, nhưng người nhà mất cảm giác an toàn.'
    ],
    justice: [
      'Chứng cứ được làm sáng tỏ tại chỗ; người bị oan nhận lời giải thích công khai.',
      'Bạn đòi một cuộc đối chất quyết liệt, buộc những người liên quan phải trả lời.',
      'Hai bên nhận lời hòa giải và sửa chữa sai lầm trước nhân chứng.',
      'Bạn khép vụ việc mà không làm rõ đúng sai, để lại vết gợn trong lòng người.'
    ]
  };

  const REBELLION_ROUTES = {
    vo: {name:'Quan võ · Binh biến', icon:'⚔️', intro:'Nắm binh quyền, giữ quân tâm và chờ thời điểm phát binh.'},
    van:{name:'Quan văn · Chính biến',icon:'📜',intro:'Dựng liên minh quan trường, nắm mật chiếu và tìm tướng lĩnh ủng hộ.'},
    thuong:{name:'Thương nhân · Tài trợ khởi nghĩa',icon:'💰',intro:'Dùng thương hội, tiền trang và hậu cần để nâng đỡ một lực lượng chính trị.'},
    dan:{name:'Dân thường · Khởi nghĩa',icon:'🌾',intro:'Tập hợp dân tâm, vận động nghĩa sĩ và dự trữ lương thực.'}
  };
  // Mỗi tuyến có năm tình huống mưu đồ, năm tình huống chiến sự, năm tình huống hậu chiến.
  const REBELLION_SCENES = {
    vo:[
      ['Mật thám hai mang','Một thám báo trong quân doanh bán tin cho cả hoàng cung lẫn tướng phủ.'],
      ['Binh phù bị triệu hồi','Chiếu chỉ bất ngờ buộc ngươi giao binh phù trước kỳ duyệt binh.'],
      ['Tướng cũ trở về','Vị phó tướng từng cứu mạng ngươi muốn biết ngươi còn trung với ngai vàng hay không.'],
      ['Kho quân lương thất thoát','Quân lương ở biên trấn bị rút ruột, binh sĩ bắt đầu xì xào.'],
      ['Đêm duyệt binh','Ngọn cờ lạ xuất hiện trong doanh trại ngay trước ngày hoàng đế tuần thú.'],
      ['Cổng thành khóa kín','Nội ứng hứa mở cổng thành nhưng khi đại quân kéo tới, cầu treo vẫn đóng.'],
      ['Quân tiên phong đổi cờ','Một đội tiên phong đột ngột treo cờ của triều đình.'],
      ['Viện binh muộn ba ngày','Quân bạn hẹn hội sư nhưng không thấy đến, trời lại sắp đổ mưa.'],
      ['Đồn lũy sau lưng','Trạm tiếp vận phía hậu phương bị đánh úp và yêu cầu cứu viện.'],
      ['Hoàng đế rời kinh','Quân tiến vào kinh thành nhưng thuyền ngự giá đã xuôi về phía nam.'],
      ['Công thần đòi phong hầu','Các tướng thắng trận đòi chia đất và nắm riêng binh mã.'],
      ['Quân lính đòi thưởng','Lính cũ chịu trận nhiều năm không muốn chờ thêm ngày phát thưởng.'],
      ['Tàn quân tụ họp','Một viên tướng triều cũ gọi quân sĩ tập hợp ở núi phía tây.'],
      ['Sổ binh thất lạc','Danh sách người tham chiến rơi vào tay phe đối lập.'],
      ['Ngày giải giáp','Triều mới yêu cầu cắt bớt quân đội nhưng nhiều bộ tướng không chịu.']
    ],
    van:[
      ['Mật chiếu giữa đêm','Một nội thị trao phong thư có ấn son nhưng không ai dám nhận là người gửi.'],
      ['Bản tấu bị tráo','Tờ sớ tố cáo gian thần bị sửa thành lời quy kết mưu phản.'],
      ['Hoàng tử xin bảo hộ','Một hoàng tử thất sủng xin ngươi đứng ra bảo đảm an nguy.'],
      ['Tiệc của quyền thần','Ba vị trọng thần mời ngươi đến bữa tiệc kín không có người hầu.'],
      ['Ấn tín không rõ nguồn','Dấu triện triều đình xuất hiện trên một lệnh điều binh đáng ngờ.'],
      ['Triều hội đổi chủ','Các quan tranh nhau đọc hai đạo chiếu chỉ trái ngược nhau.'],
      ['Ngự sử đối chất','Một vị ngự sử mang bản cáo trạng đến ngay giữa điện.'],
      ['Cấm quân giữ cửa','Chỉ huy cấm quân không chịu để đồng minh của ngươi vào cung.'],
      ['Thượng thư ngả ý','Một trọng thần trung lập ra điều kiện mới trước giờ quyết định.'],
      ['Hoàng hậu cất tiếng','Hoàng hậu đòi bảo vệ con nhỏ và ngọc tỷ khỏi cả hai phe.'],
      ['Triều thần đòi thanh trừng','Một số đại thần yêu cầu xử hết những người từng chống đối.'],
      ['Ngọc tỷ thất lạc','Ấn truyền quốc biến mất đúng ngày ban chiếu đổi triều.'],
      ['Người được lập muốn tự quyền','Vị tân quân do ngươi đưa lên ngôi bắt đầu bổ nhiệm người thân.'],
      ['Quốc khố trống rỗng','Sổ sách chỉ còn nợ cũ và khoản thuế chưa thu được.'],
      ['Chiếu ân xá bị phản đối','Phe thắng muốn tha dân thường nhưng phe cứng rắn đòi truy cứu.']
    ],
    thuong:[
      ['Thương hội đổi phe','Hai trưởng lão thương hội rút lời hứa cung cấp xe lương.'],
      ['Sổ bạc bí mật','Một quyển sổ ghi các khoản chi cho nghĩa quân bị mất dấu.'],
      ['Khách buôn lạ mặt','Một người mua hàng với giá cao bất thường chỉ để hỏi đường vận tải.'],
      ['Tàu hàng bị khám','Đội tuần quan giữ đoàn thuyền chở vải và lương khô.'],
      ['Tiền trang đóng cửa','Ngân quỹ tài trợ bị phong tỏa trước kỳ hẹn trả quân lương.'],
      ['Chợ đầu mối hoảng loạn','Lời đồn chiến tranh khiến giá lương thực tăng vọt.'],
      ['Chuyến hàng qua biên','Đoàn xe tiếp vận đi qua khu vực có quân triều đình.'],
      ['Tướng lĩnh hỏi thêm tiền','Người cầm quân yêu cầu khoản vàng mới để giữ lời thề.'],
      ['Thương nhân bị bắt làm tin','Một người cộng sự bị giữ để đổi lấy toàn bộ sổ giao dịch.'],
      ['Kho muối cháy rụi','Kho dự trữ lớn nhất bất ngờ phát hỏa giữa chiến sự.'],
      ['Nợ công của triều mới','Chính quyền mới muốn vay thương hội một khoản chưa từng có.'],
      ['Thương lộ bị chia cắt','Các lãnh chúa thu thuế riêng trên cùng một tuyến đường.'],
      ['Công thần muốn độc quyền','Một vị tướng đòi đặc quyền kiểm soát cảng và chợ.'],
      ['Dân buôn đòi bồi hoàn','Các gia đình thương nhân mất hàng trong chiến tranh đến đòi công đạo.'],
      ['Tiền trang nhận triều chỉ','Triều đình mới yêu cầu đổi sổ nợ sang đồng tiền mới.']
    ],
    dan:[
      ['Tiếng trống mùa đói','Dân làng tập họp trước đình vì thuế thóc tăng sau vụ mất mùa.'],
      ['Hương chức báo quan','Một hương chức lén ghi tên người dự cuộc họp tối qua.'],
      ['Thủ lĩnh của xóm bên','Một người nổi tiếng nghĩa hiệp muốn sát nhập hai toán dân binh.'],
      ['Giếng làng cạn nước','Nhiều nhà đòi chia thóc và nước trước khi lên đường.'],
      ['Lời hứa giảm tô','Quan huyện hứa giảm tô nếu dân chúng giao nộp khí giới.'],
      ['Cầu gỗ bị phá','Con đường dẫn đến phủ huyện bị cắt ngay trước giờ xuất quân.'],
      ['Dân binh tản mác','Nhiều người bỏ về chăm sóc gia đình giữa mùa gặt.'],
      ['Quân triều đình kéo đến','Dân làng hoang mang khi thấy cờ quan binh xuất hiện sau núi.'],
      ['Địa chủ xin hòa','Một thế gia giàu có ngỏ ý cấp lương nhưng muốn giữ ruộng đất.'],
      ['Cửa huyện mở hé','Người giữ cổng thành ra hiệu cho nghĩa quân trong đêm.'],
      ['Nghĩa quân tranh ruộng','Các nhóm khởi nghĩa bất đồng về cách chia đất sau chiến thắng.'],
      ['Huyện mới thiếu quan','Không ai biết cách thu thuế và lưu trữ sổ dân sau khi quan cũ bỏ chạy.'],
      ['Thóc cứu đói hết sạch','Kho chung đã trống trong khi mùa màng vẫn thất bát.'],
      ['Một thôn xin tự trị','Dân làng không muốn chịu quyền của bất kỳ thủ lĩnh mới nào.'],
      ['Nghĩa sĩ trở lại ruộng','Những người từng cầm giáo xin được trở về làm ăn.']
    ]
  };
  const REBELLION_EVENTS = Object.entries(REBELLION_SCENES).flatMap(([route,scenes])=>
    scenes.map(([title,story],i)=>({id:`reb-${route}-${String(i+1).padStart(2,'0')}`,
      route,title,story,phase:i<5?'plot':i<10?'war':'aftermath',branches:6,choices:4})));
  // Bốn tuyến xuất thân + ba loại tình huống, không thay đổi bộ 60 biến cố gốc.
  function rebellionSceneArt(event){
    if(event.phase==='war')return 'reb-chien-su';
    if(event.phase==='aftermath')return 'reb-hau-chien';
    if(/mật|bí mật|tráo|nội ứng|thám|lén/i.test(event.title))return 'reb-mat-ke';
    return {vo:'reb-vo',van:'reb-van',thuong:'reb-thuong',dan:'reb-dan'}[event.route]||'reb-mat-ke';
  }
  if(REBELLION_EVENTS.length!==60 || REBELLION_EVENTS.some(e=>e.branches!==6||e.choices!==4))
    throw new Error('Cần chính xác 60 biến cố tạo phản, mỗi biến cố 4 quyết sách / 6 diễn biến');

  const REBELLION_BRANCH_TEXT = {
    plot:[
      'Nội ứng chấp nhận lời hẹn, một con đường bí mật được mở ra.',
      'Tin tức quan trọng đến tay ngươi nhưng nguồn tin vẫn chưa thể kiểm chứng.',
      'Mật thám ngửi thấy dấu vết, triều đình tăng người giám sát.',
      'Một mắt xích bị lộ; những người từng đứng cùng hàng bắt đầu hoài nghi.',
      'Dân chúng và người dưới quyền cảm động, thêm người âm thầm hưởng ứng.',
      'Một đồng minh đổi ý, đòi lợi ích lớn hơn mới chịu góp sức.'
    ],
    war:[
      'Kế hoạch phối hợp diễn ra thuận lợi, sĩ khí tăng lên.',
      'Một toán quân bất ngờ giúp tiếp vận, chiến tuyến được giữ vững.',
      'Địch phát hiện tuyến hành quân và lập phục binh.',
      'Đường vận lương bị cắt, nhiều binh sĩ mệt mỏi.',
      'Dân sở tại mở kho cứu tế và tình nguyện dẫn đường.',
      'Phe đồng minh do dự giữa chiến trận, lòng quân phân tán.'
    ],
    aftermath:[
      'Việc điều đình thành công; một nhóm từng chống đối nhận hòa giải.',
      'Lệnh mới được thi hành nhưng triều thần đòi giải thích thêm.',
      'Tin đồn lan rộng, dư đảng bắt đầu kích động dân chúng.',
      'Kho tiền hao hụt khiến nhiều người nghi ngờ chính quyền mới.',
      'Làng xã hưởng ứng việc an dân, lòng người dần ổn định.',
      'Những công thần cũ bắt đầu tranh giành công lao và chức vị.'
    ]
  };
  const REBELLION_FATES = [
    {name:'Khai Triều Tân Đế',group:'win',role:'Hoàng đế khai triều',legacy:'Đoạt được hoàng quyền, nhưng phải giữ dân tâm và bảo vệ ngôi kế vị.'},
    {name:'Lập Vua Bù Nhìn',group:'win',role:'Quyền thần nhiếp chính',legacy:'Đưa người khác lên ngai, tự nắm thực quyền.'},
    {name:'Nhiếp Chính Lâm Triều',group:'win',role:'Nhiếp chính',legacy:'Giữ triều chính bên một vị vua còn nhỏ tuổi.'},
    {name:'Phế Lập Triều Chính',group:'win',role:'Công thần phế lập',legacy:'Phế vua cũ, lập vua mới nhưng giữ quốc hiệu.'},
    {name:'Thắng Trận Mất Ngôi',group:'win',role:'Công thần thất thế',legacy:'Đồng minh cướp quyền ngay sau ngày chiến thắng.'},
    {name:'Đăng Cơ Giữa Loạn Thế',group:'win',role:'Tân đế loạn thế',legacy:'Mới giành ngai vàng đã phải chống nhiều mũi phản loạn.'},
    {name:'Thiên Hạ Phân Tranh',group:'stalemate',role:'Chủ một phương',legacy:'Hai chính quyền tồn tại song song sau nội chiến.'},
    {name:'Cát Cứ Một Phương',group:'stalemate',role:'Thủ lĩnh cát cứ',legacy:'Giữ được đất riêng nhưng chưa đoạt được kinh thành.'},
    {name:'Đổi Binh Quyền Lấy Đất Phong',group:'stalemate',role:'Phiên hầu được phong',legacy:'Giải giáp đổi lấy đất và lời bảo đảm của triều đình.'},
    {name:'Cải Cách Sau Chính Biến',group:'stalemate',role:'Công thần cải cách',legacy:'Triều đình chịu thương lượng và sửa chính sách hà khắc.'},
    {name:'Nội Chiến Dằng Dai',group:'stalemate',role:'Lãnh tụ nội chiến',legacy:'Không bên nào đủ sức dứt điểm chiến cuộc.'},
    {name:'Chiêu An Có Điều Kiện',group:'stalemate',role:'Quan được chiêu an',legacy:'Bị buộc giao quân và đặt người thân làm tín vật hòa giải.'},
    {name:'Phản Loạn Thất Bại',group:'loss',role:'Tội thần thất thế',legacy:'Bị bắt, gia sản bị tịch thu, thanh danh suy sụp.'},
    {name:'Lưu Vong Chờ Phục Quốc',group:'loss',role:'Người lưu vong',legacy:'Trốn khỏi quê hương và âm thầm tìm đường trở lại.'},
    {name:'Mai Danh Ẩn Tích',group:'loss',role:'Ẩn sĩ vô danh',legacy:'Giả chết, đổi thân phận để tránh mật thám.'},
    {name:'Bị Đồng Minh Phản Bội',group:'loss',role:'Tội thần bị phản bội',legacy:'Đồng minh bán đứng ngươi để đổi một chức tước.'},
    {name:'Quy Thuận Lập Công',group:'loss',role:'Người quy thuận',legacy:'Nộp chứng cứ phản loạn, tìm đường chuộc tội.'},
    {name:'Gia Môn Liên Lụy',group:'loss',role:'Gia tộc mang tội',legacy:'Triều đình xử nặng và truy cứu quan hệ gia tộc.'}
  ];
  if(REBELLION_FATES.length!==18)throw new Error('Thiếu kết cục chính biến');


function createRebellion(){return {phase:'idle',route:null,troops:0,loyalty:55,allies:0,
    commanders:0,politics:15,network:15,popular:25,unrest:40,supporters:0,
    funds:0,supplyDays:0,intel:0,suspicion:0,warProgress:0,warTurns:0,
    started:false,ending:null,seen:[],pending:[],completed:0,history:[]};}

  function createRealmState(){return {emperorAge:47,dynasty:1,stability:72,influence:0,suspicion:0,faction:null,trust:50,lastSuccession:-999};}


const record=(s,text,type='normal')=>queueLog(s,text,type);
function initPolitics(s,log=record){
 if(!s.realm)s.realm=createRealmState();
 if(s.politics.quarterVersion===1){
  // REBUILD hotfix: restore a source manual-event dialog accidentally serialized as a notice.
  if(s.rebellion.event!=null&&s.politics.slot?.kind==='notice')s.politics.slot=null;
  return s;
 }
 // REBUILD migration: preserve progress, never settle past quarters or invent missed events.
 if(s.politics.event||s.rebellion.event!=null)log(s,'6B-8: đóng biến cố chính biến tái dựng cũ; không truy thu hay xét lại quá khứ.');
 s.politics.event=null;s.politics.slot=null;s.politics.quarterVersion=1;
 s.eliteIntrigue={lastTurn:-999,seen:[]};
 s.rebellion={...createRebellion(),...s.rebellion,event:null,seen:[],pending:[],history:[],completed:0,followup:null};
 return s;
}
function politicsRuntime(s,log=record,rng=Math.random){
 initPolitics(s,log);
 // REBUILD aliases to source schema. No royalCourt, shop, property or new asset system.
 const state=new Proxy(s,{get(t,k){if(k==='career')return t.career==='merchant'?'thuong':t.career;if(k==='officePath')return t.office.path;if(k==='rankIdx')return t.career==='merchant'?t.merchant.rank:t.office.rank;if(k==='spouse')return t.family.primary;if(k==='children')return t.family.children;return t[k];},set(t,k,v){t[k]=v;return true;}});
 const Math=Object.create(globalThis.Math);Math.random=rng;
 const window={},expClamp=n=>Math.max(0,Math.min(100,n)),rbClamp=n=>Math.max(0,Math.min(100,n));
 const underAge=n=>s.age<n,addLog=(text,type)=>log(s,text,type),renderUI=()=>{},royalEffect=()=>{},royalRebellionBetrayal=()=>{},queueImmediateOutcome=kind=>enqueue(s,kind),handleDeath=()=>{},ART_ENDINGS={};
 const formatMoney=n=>{n=Math.floor(n);return n>=1e6?(n/1e6).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng':n>=1000?(n/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc':n.toLocaleString('vi-VN')+' Văn';};
 // REBUILD wealth adapter: only cash exists in the permitted legacy asset valuation.
 const merchantNetWorth=()=>Math.floor(s.money||0),familyHouseholdWealth=()=>Math.max(0,s.money-(s.estate?.debt||0)-(s.economy?.taxDebt||0)-(s.economy?.funeralDebt||0));
 const unlockEnding=(name,rule)=>{const i=REBELLION_FATES.findIndex(f=>f.name===name),id='rebellion-'+i;if(!s.achievements.some(a=>a.id===id))s.achievements.push({id,title:name,rule});};
 let modal=null;const showModal=(title,text,choices)=>{modal={title,text,choices};};
  function realmAccess(){
    if(!state||underAge(18))return {allowed:false,reason:'Từ 18 tuổi mới có thể trực tiếp tham dự triều cục.'};
    if(false)return {allowed:true,reason:'Admin đã mở khóa mọi thứ.'};
    if(state.bg.tier==='Quý tộc'){
      if(state.fam>=70)return {allowed:true,reason:'Quý tộc đủ 18 tuổi, Danh vọng ≥ 70.'};
      return {allowed:false,reason:'Quý tộc phải đủ 18 tuổi và Danh vọng ≥ 70 (hiện '+Math.floor(state.fam)+'/70).'};
    }
    if(state.family.primary?.royalTitle)return {allowed:true,reason:'Có chính hôn với hoàng tộc.'};
    const grade=state.career==='si'&&state.officePath&&!state.office.retired?
      OFFICE_TRACKS[state.officePath].ranks[state.rankIdx]?.grade:99;
    if(grade<=6)return {allowed:true,reason:'Quan từ Lục phẩm trở lên.'};
    if(state.career==='thuong'&&familyHouseholdWealth()>=300000)
      return {allowed:true,reason:'Thương gia có gia sản ít nhất 300.000 Văn.'};
    return {allowed:false,reason:'Cần là quan từ Lục phẩm, hoàng thân hôn phối, quý tộc Danh vọng ≥ 70 hoặc thương gia ≥ 300.000 Văn.'};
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

  window.joinCourtFaction=function(id){
    if(!realmAccess().allowed||!state||state.ap<1||state.money<1500||state.realm.faction===id||
      !COURT_FACTIONS.some(x=>x.id===id)||state.rebellion.started)return;
    state.ap--;state.money-=1500;state.realm.faction=id;state.realm.trust=expClamp(state.realm.trust-5);
    state.realm.influence=expClamp(state.realm.influence+4);state.realm.suspicion=expClamp(state.realm.suspicion+4);
    const f=COURT_FACTIONS.find(x=>x.id===id);
    addLog('🏯 Theo phe '+f.name+': mở thêm quan hệ, đồng thời bị đối thủ dò xét.','promo');renderUI();
  };

  window.courtAudience=function(){
    if(!state||!realmAccess().allowed||state.ap<1||state.money<1200||state.rebellion.started)return;
    state.ap--;state.money-=1200;const ok=Math.random()<Math.max(.25,Math.min(.85,.46+state.realm.trust/450-state.realm.suspicion/350));
    if(ok){state.realm.influence=expClamp(state.realm.influence+5);state.realm.trust=expClamp(state.realm.trust+3);
      state.fam=expClamp(state.fam+1);addLog('📜 Buổi nghị triều suôn sẻ, ảnh hưởng +5; triều tín +3.','promo');}
    else{state.realm.suspicion=expClamp(state.realm.suspicion+7);addLog('⚠️ Bản tấu bị bác, quan hệ với triều thần trở nên nhạy cảm.','risk');}
    renderUI();
  };

  function rebellionRoute(){
    if(state.career==='si'&&state.officePath)return state.officePath;
    if(state.career==='thuong')return 'thuong';
    return 'dan';
  }

  function rebellionGrade(){return state.career==='si'&&state.officePath?
    OFFICE_TRACKS[state.officePath].ranks[state.rankIdx]?.grade||9:9;}

  function rebellionRequirements(){
    const b=state.rebellion,route=b.route||rebellionRoute(),req=[];
    const add=(label,cur,goal)=>req.push({label,cur,goal,pass:false||cur>=goal});
    if(route==='vo'){
      add('Phẩm quan từ Tam phẩm',10-rebellionGrade(),7);
      add('Quân trực thuộc',b.troops,2000);add('Lòng trung thành',b.loyalty,70);
      add('Uy danh quân đội',state.office.glory,60);add('Quân phí (Văn)',b.funds,1500000);
    }else if(route==='van'){
      add('Phẩm quan từ Tam phẩm',10-rebellionGrade(),7);
      add('Đồng minh trong triều',b.allies,3);add('Thế lực chính trị',b.politics,70);
      add('Tài lực khả dụng (Văn)',state.money+b.funds,2500000);add('Tướng lĩnh ủng hộ',b.commanders,1);
    }else if(route==='thuong'){
      add('Tổng tài sản (Văn)',merchantNetWorth()+b.funds,6000000);
      add('Quan hệ thương hội',b.network,70);add('Đồng minh',b.allies,2);
      add('Quỹ tài trợ (Văn)',b.funds,2000000);add('Thủ lĩnh hợp tác',b.commanders,1);
    }else{
      add('Bất mãn địa phương',b.unrest,80);add('Người hưởng ứng',b.supporters,300);
      add('Dân vọng',b.popular,65);add('Quỹ khởi nghĩa (Văn)',b.funds,300000);
      add('Lương thực (ngày)',b.supplyDays,30);
    }
    return req;
  }

  function rebelApply(d){const b=state.rebellion;
    for(const [k,v] of Object.entries(d)){
      if(['money'].includes(k))state.money=Math.max(0,state.money+v);
      else if(['fam','vir','hap','hp','int'].includes(k))state[k]=rbClamp(state[k]+v);
      else if(['troops','supporters','funds','supplyDays','allies','commanders','warProgress'].includes(k))b[k]=Math.max(0,b[k]+v);
      else if(k in b)b[k]=rbClamp(b[k]+v);
    }
  }

  function rebelReport(message,type='normal'){
    state.rebellion.history.unshift({title:message,age:state.age});
    state.rebellion.history=state.rebellion.history.slice(0,75);
    addLog('⚔️ '+message,type);
  }

 const REBEL_MIN_INT=85;
  function rebelPrerequisiteFail(){return !state||underAge(18)||state.ap<=0;}

  window.rebellionBegin=function(){
    if(rebelPrerequisiteFail()||state.rebellion.phase!=='idle')return;
    if(state.int<REBEL_MIN_INT&&!false){
      showModal('🧠 Mưu sự cần trí tuệ',
        'Muốn bước vào mưu sự phải có Trí Tuệ đạt ít nhất '+REBEL_MIN_INT+' (hiện '+Math.floor(state.int)+'). Hãy đọc sách, học hành để đủ mưu lược.',
        [{text:'Đã rõ',fn:()=>renderUI()}]);return;
    }
    if(state.bg.tier==='Quý tộc'&&state.fam<70&&!false){
      showModal('🏯 Quý tộc chưa đủ thế lực',
        'Quý tộc tham dự binh biến phải từ 18 tuổi và Danh vọng đạt ít nhất 70. Các tuyến quan Văn/Võ và Thương vẫn theo ngưỡng khởi binh riêng.',
        [{text:'Đã rõ',fn:()=>renderUI()}]);return;
    }
    const b=state.rebellion;b.phase='plot';b.route=rebellionRoute();
    b.troops=b.route==='vo'?180+state.rankIdx*210:0;
    b.loyalty=b.route==='vo'?Math.round(state.office.morale):55;
    b.politics=b.route==='van'?Math.max(25,state.office.merit-20):15;
    b.network=b.route==='thuong'?Math.max(25,state.merchant?.renown??Math.floor(state.fam)):15;
    b.popular=Math.max(25,Math.floor(state.fam*.65));b.supporters=Math.floor(state.fam*1.2);
    b.unrest=state.bg.tier==='Hạ lưu'?58:45;
    state.ap--;rebelReport('Bắt đầu âm thầm gây dựng thế lực theo đường '+REBELLION_ROUTES[b.route].name+'.');renderUI();
  };

  const REBEL_ACTIONS=[
    {id:'allies',name:'Kết giao đồng minh',cost:100000,desc:'Tăng đồng minh, có cơ hội gặp tướng lĩnh'},
    {id:'recruit',name:'Tập hợp quân sĩ',cost:200000,desc:'Chiêu quân và tăng lòng trung thành'},
    {id:'influence',name:'Dựng thế lực chính trị',cost:160000,desc:'Tăng ảnh hưởng trong triều và thương hội'},
    {id:'popular',name:'Vận động dân chúng',cost:80000,desc:'Tăng dân vọng, người hưởng ứng và bất mãn'},
    {id:'supply',name:'Tích trữ lương thảo',cost:240000,desc:'Thêm 6 ngày quân lương; nếu đang là Võ Quan thì Quân Lương +0,5'},
    {id:'spy',name:'Dò xét mật thám',cost:60000,desc:'Tăng tình báo, giảm nguy cơ lộ bí mật'},
    {id:'fund',name:'Góp quỹ khởi binh',cost:0,desc:'Chuyển tiền riêng sang quân phí (tối đa 400.000 Văn)'},
    {id:'event',name:'Đón một mật báo',cost:0,desc:'Mở một trong 60 sự kiện chính biến'}
  ];

  window.rebellionAction=function(kind){
    const b=state?.rebellion,a=REBEL_ACTIONS.find(x=>x.id===kind);
    if(!b||!a||!['plot','war','aftermath'].includes(b.phase)||rebelPrerequisiteFail())return;
    if(kind==='event'){
      if(!rebelPresentEvent(true)){rebelReport('Chưa có mật báo mới trong giai đoạn này.');renderUI();}return;
    }
    const cost=kind==='fund'?Math.min(400000,Math.max(0,Math.floor(state.money))):a.cost;
    if(state.money<cost||cost===0&&kind==='fund')return;
    state.ap--;state.money-=cost;
    if(kind==='allies'){
      rebelApply({allies:1,politics:3,network:3,suspicion:3});
      if(b.allies>=2&&b.commanders<2&&Math.random()<.42)rebelApply({commanders:1});
    }else if(kind==='recruit')rebelApply({troops:120,loyalty:2,supporters:18,suspicion:4});
    else if(kind==='influence')rebelApply({politics:7,network:7,suspicion:2});
    else if(kind==='popular')rebelApply({popular:5,supporters:35,unrest:5,fam:0.2,suspicion:3});
    else if(kind==='supply'){
      rebelApply({supplyDays:6});
      // Nối với quan lộ: Võ Quan đang tại chức được thêm 0,5 Quân Lương mỗi lần tích trữ.
      if(state.career==='si'&&state.officePath==='vo'&&state.office&&!state.office.retired){
        state.office.supplies=Math.round(Math.min(100,(state.office.supplies||0)+.5)*10)/10;
        rebelReport('Một phần lương thảo được đưa vào kho quân doanh: Quân Lương +0,5 (nay '+state.office.supplies.toFixed(1)+').','normal');
      }
    }
    else if(kind==='spy')rebelApply({intel:8,suspicion:-9});
    else if(kind==='fund')rebelApply({funds:cost});
    rebelReport(a.name+' · '+(kind==='fund'?formatMoney(cost):'công việc được tiến hành')+'.','normal');
    renderUI();
  };

  function rebelActionChoices(event){
    if(event.phase==='plot')return [
      {text:'Mua chuộc người trong cuộc',cost:5000,eff:{allies:1,politics:3,suspicion:4}},
      {text:'Âm thầm điều tra',cost:1200,eff:{intel:5,suspicion:-3}},
      {text:'Hỏi ý dân và thuộc hạ',cost:1500,eff:{popular:3,supporters:20}},
      {text:'Giữ kín, tạm thời án binh',cost:0,eff:{suspicion:-4,politics:-1}}];
    if(event.phase==='war')return [
      {text:'Dồn quân giành thế chủ động',cost:7000,eff:{warProgress:8,troops:-45,loyalty:2}},
      {text:'Giữ quân bảo vệ tiếp vận',cost:4500,eff:{supplyDays:3,warProgress:3}},
      {text:'Thương lượng với địa phương',cost:2800,eff:{popular:4,allies:1,warProgress:2}},
      {text:'Thăm dò rồi rút về chốt cũ',cost:0,eff:{intel:4,warProgress:-2}}];
    return [
      {text:'Ban ân xá và cứu tế',cost:5000,eff:{popular:6,unrest:-5,vir:1}},
      {text:'Ban thưởng công thần',cost:7000,eff:{loyalty:5,allies:1,politics:1}},
      {text:'Truy xét kẻ phá hoại',cost:1200,eff:{intel:4,suspicion:3,politics:2}},
      {text:'Thận trọng giữ nguyên hiện trạng',cost:0,eff:{suspicion:-2,unrest:2}}];
  }

  function rebelSelectBranch(option){
    const r=Math.random();
    if(option===0)return r<.37?0:r<.52?1:r<.7?2:r<.85?3:r<.93?4:5;
    if(option===1)return r<.18?0:r<.46?1:r<.62?2:r<.70?3:r<.9?4:5;
    if(option===2)return r<.18?0:r<.32?1:r<.47?2:r<.56?3:r<.85?4:5;
    return r<.12?0:r<.30?1:r<.42?2:r<.50?3:r<.68?4:5;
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

  function rebelPowerScore(){
    const b=state.rebellion;
    return b.troops/55+b.loyalty*.42+b.allies*7+b.commanders*14+
      b.politics*.22+b.network*.16+b.popular*.25+b.intel*.15+
      b.warProgress*.85+Math.min(25,b.funds/90000)+Math.min(15,b.supplyDays*.3)-
      b.suspicion*.12-(b.supplyDays===0?30:0)+
      (state.career==='tuba'?8:0)+(state.career==='dao'&&state.rankIdx>=3?10+(state.dao?.camps||0)*2:0);
  }

  function rebelFinish(strategy){
    const b=state.rebellion;
    if(b.phase!=='war')return;
    const score=rebelPowerScore()+(Math.random()*90-45)+[12,-18,-8,-35][strategy];
    let group=score>=120?'win':score>=68?'stalemate':'loss';
    if(strategy===3&&group==='win')group='stalemate';
    if(strategy===1&&group==='win'&&Math.random()<.5)group='stalemate';
    const pool=REBELLION_FATES.filter(x=>x.group===group);
    let fate=pool[Math.floor(Math.random()*pool.length)];
    if(strategy===2&&group==='stalemate')fate=REBELLION_FATES[7];
    if(strategy===3&&group==='loss')fate=REBELLION_FATES[13+Math.floor(Math.random()*2)];
    if(strategy===1&&group==='stalemate')fate=REBELLION_FATES[8+Math.floor(Math.random()*4)];
    b.ending=fate.name;b.phase='aftermath';b.warTurns=0;
    b.funds=Math.floor(b.funds*(group==='win'?.2:group==='stalemate'?.1:0));
    if(group==='win')rebelApply({fam:12,vir:-4,politics:12,loyalty:8,money:200000});
    else if(group==='stalemate')rebelApply({fam:4,politics:3,money:-30000});
    else rebelApply({fam:-12,vir:-5,loyalty:-15,money:-Math.min(state.money,120000)});
    if(group==='loss'){
      b.troops=Math.floor(b.troops*.3);
      if(state.career==='si'&&state.officePath)state.office.suspended=Math.max(state.office.suspended,16);
    }
    if(fate.name==='Gia Môn Liên Lụy'||fate.name==='Phản Loạn Thất Bại'){
      state.money=Math.floor(state.money*.35);state.hp=Math.max(10,state.hp-25);
    }
    unlockEnding(fate.name,fate.legacy+' '+state.name+' năm '+state.age+' tuổi.');
    rebelReport('Kết cục: '+fate.name+'. '+fate.legacy,group==='loss'?'risk':'promo');
    const execution=s.rebellion.execution=group==='loss'&&['Gia Môn Liên Lụy','Phản Loạn Thất Bại'].includes(fate.name)&&Math.random()<.45;
    showModal('🏯 Kết Cục Chính Biến · '+fate.name,fate.legacy+
      '\n\n'+(group==='win'?'Triều đại đổi chủ.':group==='stalemate'?'Thiên hạ chưa thể yên.':'Thế lực của ngươi tan rã.')+
      (execution?' Triều đình tuyên án tử, hậu duệ có thể phải gánh di họa.':' Từ đây, những lựa chọn ở hậu chiến vẫn có nhân quả kéo dài.'),[
      {text:execution?'Đón nhận phán quyết cuối cùng':'Tiếp tục hậu vận',fn:()=>{
        if(execution){state.hp=0;handleDeath();}else renderUI();}}],ART_ENDINGS[fate.name] || 'reb-hau-chien');
    renderUI();
  }


  function applyEliteIntrigueChoice(event,index,scale) {
    const base=ELITE_INTRIGUE_EFFECTS[event.kind][index];
    const effect={...base};
    const risk=index===1 &&
      Math.random() < (event.kind==='attack' ? .29 : .2) - Math.min(.1,state.int*.0008);
    if(risk) {
      effect.hp=(effect.hp||0)-(event.kind==='attack'?11:3);
      effect.fam=(effect.fam||0)-3;
      effect.hap=(effect.hap||0)-2;
      if(event.kind==='trade')effect.money=-950;
      if(event.kind==='court')effect.scandals=(effect.scandals||0)+1;
    }
    const changes=[];
    const names={hp:'Sinh Mệnh',int:'Trí Tuệ',vir:'Đức Hạnh',hap:'Hạnh Phúc',
      fam:'Danh Vọng',merit:'Chính Tích',trust:'Triều Tín',
      integrity:'Thanh Liêm',glory:'Quân Công',martial:'Võ Nghệ'};
    for(const [key,name] of Object.entries(names)) {
      if(!effect[key])continue;
      const target=['merit','trust','integrity','glory','martial'].includes(key)?state.office:state;
      if(target===state.office && state.career!=='si')continue;
      const old=target[key];
      // Biến cố phục kích gây trọng thương, nhưng không ép chết tức thì vì một cú nhấp.
      const min=key==='hp'?Math.min(old,5):0;
      const now=Math.round(Math.max(min,Math.min(100,old+effect[key]))*10)/10;
      target[key]=now;
      const delta=Math.round((now-old)*10)/10;
      if(delta)changes.push((delta>0?'+':'')+delta+' '+name);
    }
    if(effect.scandals&&state.career==='si'){
      const old=state.office.scandals;
      state.office.scandals=Math.max(0,Math.min(99,old+effect.scandals));
      const delta=state.office.scandals-old;
      if(delta)changes.push('+'+delta+' Tai Tiếng');
    }
    if(effect.money) {
      const before=state.money;
      state.money=Math.max(0,Math.round(before+effect.money*scale));
      const delta=state.money-before;
      if(delta)changes.push((delta>0?'+':'−')+formatMoney(Math.abs(delta)));
    }
    state.eliteIntrigue.lastTurn=state.lifetimeTurns;
    if(!state.eliteIntrigue.seen.includes(event.id))state.eliteIntrigue.seen.push(event.id);
    const narration=ELITE_INTRIGUE_OUTCOMES[event.kind][index]+
      (risk?' Tuy nhiên, nước cờ mạo hiểm đã vấp phản ứng dữ dội.':'');
    const consequence=changes.length?changes.join(' · '):'Các chỉ số không thay đổi';
    addLog('⚖️ '+event.title+' — '+event.choices[index]+'. '+narration+' '+consequence,
      (risk||effect.hp<0||effect.fam<0)?'risk':'promo');
    renderUI(); // Lưu ngay cả trạng thái, nhật ký, tiền và chỉ số lên tài khoản.
    showModal('⚖️ Hệ Quả · '+event.title,narration+'\n\nHệ quả tức thì: '+consequence,
      [{text:'Đã rõ · Tiếp tục cuộc đời',fn:()=>renderUI()}],null);
  }

  function triggerEliteIntrigueEvent() {
    if(!ELITE_INTRIGUE_EVENTS.length||state.age<18||
      !['si','thuong'].includes(state.career)||state.rankIdx<1)return false;
    if(state.career==='si'&&(!state.officePath||state.office?.retired))return false;
    const record=state.eliteIntrigue ||= {lastTurn:-999,seen:[]};
    if(state.lifetimeTurns-record.lastTurn<8)return false; // Tối thiểu hai năm giữa các đại biến cố.
    const prestige=Math.min(.18,.045+state.rankIdx*.021+
      (state.fam>=70?.018:0)+(state.money>=1000000?.02:0));
    if(Math.random()>=prestige)return false;
    const eligible=ELITE_INTRIGUE_EVENTS.filter(event=>
      (event.kind==='court'||event.kind==='attack'?state.career==='si':
       event.kind==='trade'?state.career==='thuong':true) &&
      (event.kind!=='attack'||state.rankIdx>=2) &&
      (event.kind!=='family'||!!state.spouse||state.children.length>0) &&
      (event.kind!=='justice'||state.rankIdx>=2));
    const unseen=eligible.filter(event=>!record.seen.includes(event.id));
    const pool=unseen.length?unseen:eligible;
    if(!pool.length)return false;
    const event=pool[Math.floor(Math.random()*pool.length)];
    const scale=Math.max(1,Math.min(9,1+state.rankIdx*.65+
      Math.sqrt(Math.max(0,state.money)/200000)));
    const choices=event.choices.map((label,index)=>{
      const need=Math.max(0,Math.round(-Math.min(0,ELITE_INTRIGUE_EFFECTS[event.kind][index].money||0)*scale));
      return {text:label+(need>state.money?' · Chưa đủ ngân quỹ':''),
        disabled:need>state.money,
        fn:()=>applyEliteIntrigueChoice(event,index,scale)};
    });
    state.politics.slot={kind:'elite',id:event.id,scale};state.politics.event='@6b8';
    renderUI();
    showModal('⚖️ '+event.title,event.description,choices,null);
    return true;
  }
  // QUÀ DUNG NHAN · 24 câu chuyện độc lập: tình duyên (6), công danh (8),
  // giao tế và du hành (6), kỳ duyên đặc biệt (4). Không dùng lượt hành động.

  function rebelPresentEvent(manual=false){
    const b=state?.rebellion;if(!b||!['plot','war','aftermath'].includes(b.phase))return false;
    const events=REBELLION_EVENTS.filter(e=>e.route===b.route&&e.phase===b.phase&&!b.seen.includes(e.id));
    if(!events.length&&!b.event)return false;
    const event=REBELLION_EVENTS.find(e=>e.id===b.event)||events[Math.floor(Math.random()*events.length)];
    b.event=event.id;state.politics.event='@6b8';
    if(manual){if(state.ap<=0)return false;state.ap--;}
    if(!b.seen.includes(event.id))b.seen.push(event.id);
    const opts=rebelActionChoices(event);
    showModal('⚔️ '+event.title,event.story,opts.map((o,i)=>({
      text:(i+1)+'. '+o.text+(o.cost?' · '+formatMoney(o.cost):''),disabled:state.money<o.cost,
      fn:()=>{
        state.money-=o.cost;rebelApply(o.eff);
        const branch=rebelSelectBranch(i),story=REBELLION_BRANCH_TEXT[event.phase][branch];
        const good=[0,1,4].includes(branch);
        rebelApply(good?{warProgress:event.phase==='war'?3:0,allies:branch===0?1:0,
          popular:branch===4?3:0,intel:branch===1?2:0}:
          {suspicion:branch===2?8:4,loyalty:branch===5?-5:0,
            supplyDays:branch===3?-4:0,warProgress:event.phase==='war'?-3:0});
        b.pending.push({id:event.id,branch,dueTurn:state.lifetimeTurns,
          originAge:state.age,choice:i,urgent:true});
        queueImmediateOutcome('rebel');
        rebelReport(event.title+' — '+story,good?'promo':'risk');renderUI();
      }})),rebellionSceneArt(event));
    renderUI();return true;
  }

  function rebelPendingConsequence(){
    const b=state?.rebellion;if(!b||(!b.pending.length&&!b.followup))return false;
    let i=b.pending.findIndex(p=>p.urgent&&p.dueTurn<=state.lifetimeTurns);
    if(i<0)i=b.pending.findIndex(p=>p.dueTurn<=state.lifetimeTurns);
    if(i<0&&!b.followup)return false;
    const p=b.followup||b.pending.splice(i,1)[0];b.followup=p;state.politics.event='@6b8';const event=REBELLION_EVENTS.find(e=>e.id===p.id);
    if(!event)return false;
    const prose=REBELLION_BRANCH_TEXT[event.phase][p.branch];
    const opts=[
      {text:'Gánh trách nhiệm, bồi hoàn',cost:2500,eff:{popular:4,vir:1,politics:1}},
      {text:'Thương lượng với người liên quan',cost:1000,eff:{allies:1,suspicion:-2}},
      {text:'Cương quyết giữ chủ trương',cost:0,eff:{loyalty:3,suspicion:3,unrest:2}},
      {text:'Bỏ mặc hậu quả',cost:0,eff:{popular:-5,loyalty:-3,vir:-1}}
    ];
    showModal('🕰️ Hậu vận · '+event.title,prose,
      opts.map((o,j)=>({text:(j+1)+'. '+o.text+(o.cost?' · '+formatMoney(o.cost):''),
        disabled:state.money<o.cost,fn:()=>{state.money-=o.cost;rebelApply(o.eff);b.completed++;
          rebelReport('Hậu vận '+event.title+': '+o.text+'.');renderUI();}})),rebellionSceneArt(event));
    return true;
  }

  window.rebellionMarch=function(){
    const b=state?.rebellion;if(!b||b.phase!=='plot'||state.ap<1)return;
    const req=rebellionRequirements();if(req.some(r=>!r.pass))return;
    showModal('⚔️ Khởi Binh — Không Đường Lui',
      'Các điều kiện khởi binh đã đủ. Khi phát lệnh, tội tạo phản được ghi nhận và hậu duệ ở những đời sau có thể phải gánh Di họa gia tộc.',[
      {text:'Phát hịch, chính thức khởi binh (1 ĐHĐ)',fn:()=>{
        if(state.ap<1)return;state.ap--;b.phase='war';b.started=true;b.warTurns=0;b.warProgress=10;
        b.suspicion=100;royalRebellionBetrayal();rebelReport('Đại kỳ khởi binh phất lên. Chiến sự chính thức bắt đầu!','promo');renderUI();}},
      {text:'Chưa phát binh, chờ thêm thời cơ',fn:()=>renderUI()}],'reb-khoi-binh');
  };
  window.rebellionDesperate=function(){
    const b=state?.rebellion;if(!b||b.phase!=='plot'||state.ap<1)return;
    if(b.suspicion<80&&b.unrest<85)return;
    showModal('⚠️ Nổi Dậy Khi Chưa Sẵn Sàng','Ngươi đang bị dồn đến đường cùng. Khởi binh thiếu thế lực sẽ làm khả năng thất bại rất cao.',[
      {text:'Đánh liều khởi sự',fn:()=>{state.ap--;b.phase='war';b.started=true;b.warTurns=0;
        b.warProgress=0;b.loyalty=Math.max(10,b.loyalty-10);
        royalRebellionBetrayal();
        rebelReport('Liều lĩnh phát động khởi nghĩa khi chưa đủ lực.','risk');renderUI();}},
      {text:'Ẩn mình tích lũy thêm',fn:()=>renderUI()}],'reb-khoi-binh');
  };
  window.rebellionAbandon=function(){
    if(!state||state.rebellion.phase!=='plot')return;
    showModal('Thu dọn mật kế','Rút lui khi chưa phát binh sẽ không khiến hậu duệ mang tội tạo phản. Quỹ mật không được hoàn lại.',[
      {text:'Dừng âm mưu',fn:()=>{state.rebellion=createRebellion();addLog('Từ bỏ mưu đồ trước khi khởi binh.');renderUI();}},
      {text:'Tiếp tục chuẩn bị',fn:()=>renderUI()}]);
  };
 return {realmQuarter,rebellionQuarter,rebellionRequirements,rebelPresentEvent,rebelPendingConsequence,triggerEliteIntrigueEvent,rebelFinish,applyEliteIntrigueChoice,...window,getModal:()=>modal};
}

// REBUILD serializable dialogs: callbacks are reconstructed from immutable IDs after JSON/cloud load.
function notice(s,m){s.politics.slot={kind:'notice',title:m.title,text:m.text,execution:!!s.rebellion.execution};s.politics.event='@6b8';}
function politicsQuarter(s,newYear,log=record,rng=Math.random){const r=politicsRuntime(s,log,rng);r.rebellionQuarter();return r;}
function realmQuarter(s,newYear,log=record,rng=Math.random){politicsRuntime(s,log,rng).realmQuarter(newYear);}
function politicsRequirements(s){return politicsRuntime(s).rebellionRequirements();}
function politicsAfterTurn(s,log=record,rng=Math.random){
 const r=politicsRuntime(s,log,rng),b=s.rebellion;
 if(r.rebelPendingConsequence())return true;
 if(b.phase==='war'&&b.warTurns>=12){s.politics.slot={kind:'final'};s.politics.event='@6b8';return true;}
 if(['plot','war','aftermath'].includes(b.phase)&&rng()<.31&&r.rebelPresentEvent(false))return true;
 return r.triggerEliteIntrigueEvent();
}
function politicsAct(s,action,arg='',log=record,rng=Math.random){
 const r=politicsRuntime(s,log,rng);if(s.dead||queueBusy(s)||s.politics.event||s.rebellion.event!=null)return false;
 const before=JSON.stringify(s);
 if(action==='faction')r.joinCourtFaction(arg);
 else if(action==='audience')r.courtAudience();
 else if(action==='plot')r.rebellionBegin();
 else if(action==='rebel')r.rebellionAction(arg);
 else if(['march','desperate','abandon'].includes(action)){
  const name={march:'rebellionMarch',desperate:'rebellionDesperate',abandon:'rebellionAbandon'}[action];r[name]();
  if(r.getModal()){s.politics.slot={kind:'action',name};s.politics.event='@6b8';return true;}
 }
 else if(action==='finish'){if(s.rebellion.phase!=='war'||s.rebellion.warTurns<12||![0,1,2,3].includes(Number(arg)))return false;r.rebelFinish(Number(arg));}
 else return false;
 if(r.getModal()&&s.rebellion.event==null)notice(s,r.getModal());return before!==JSON.stringify(s);
}
function politicsDialog(s,log=record,rng=Math.random){
 const r=politicsRuntime(s,log,rng),slot=s.politics.slot,b=s.rebellion;
 if(slot?.kind==='notice')return {title:slot.title,text:slot.text,choices:[{text:slot.execution?'Đón nhận phán quyết cuối cùng':'Tiếp tục',fn:()=>{if(slot.execution){s.hp=0;b.execution=false;}}}]};
 if(slot?.kind==='elite'){const e=ELITE_INTRIGUE_EVENTS.find(e=>e.id===slot.id);return {title:'⚖️ '+e.title,text:e.description,choices:e.choices.map((text,i)=>{const need=Math.max(0,Math.round(-Math.min(0,ELITE_INTRIGUE_EFFECTS[e.kind][i].money||0)*slot.scale));return {text:text+(need>s.money?' · Chưa đủ ngân quỹ':''),disabled:need>s.money,fn:()=>{r.applyEliteIntrigueChoice(e,i,slot.scale);notice(s,r.getModal());}};})};}
 if(slot?.kind==='final')return {title:'⚖️ Quyết Định Cục Thế',text:'Chiến sự đã đến hồi quyết định. Quân lực, nội ứng, lương thảo, dân tâm và thời điểm đều sẽ ảnh hưởng kết cục. Chọn một chiến lược:',choices:['Dốc quân đánh vào trung tâm quyền lực','Đưa điều kiện đình chiến, tìm hòa ước','Cố thủ vùng chiếm được, cát cứ','Rút quân, tìm cơ hội bảo toàn lực lượng'].map((text,i)=>({text,fn:()=>{r.rebelFinish(i);notice(s,r.getModal());}}))};
 if(slot?.kind==='action'){r[slot.name]();return r.getModal();}
 if(b.followup){r.rebelPendingConsequence();return r.getModal();}
 if(b.event!=null){r.rebelPresentEvent(false);return r.getModal();}
 return null;
}
function politicsResolve(s,index,log=record,rng=Math.random){
 if(s.dead||s.eventQueues?.modal||!Number.isInteger(index))return false;
 const d=politicsDialog(s,log,rng),c=d?.choices[index];if(!c||c.disabled)return false;
 s.politics.slot=null;s.politics.event=null;s.rebellion.event=null;s.rebellion.followup=null;c.fn();
 // Source queueImmediateOutcome('rebel'): drain an urgent same-turn followup before allowing gameplay.
 if(!s.politics.slot&&s.hp>0)politicsRuntime(s,log,rng).rebelPendingConsequence();
 return true;
}
function validPolitics(s){try{
 const p=s.politics,b=s.rebellion;if(p.quarterVersion==null)return true;
 if(p.quarterVersion!==1||!s.eliteIntrigue||!Number.isFinite(s.eliteIntrigue.lastTurn)||!Array.isArray(s.eliteIntrigue.seen)||s.eliteIntrigue.seen.some(id=>!ELITE_INTRIGUE_EVENTS.some(e=>e.id===id)))return false;
 const event=id=>REBELLION_EVENTS.some(e=>e.id===id),pending=x=>x&&event(x.id)&&Number.isFinite(x.dueTurn)&&Number.isInteger(x.branch)&&x.branch>=0&&x.branch<6;
 if(!Array.isArray(b.pending)||b.pending.length>100||!b.pending.every(pending)||b.followup&&!pending(b.followup)||!Array.isArray(b.seen)||b.seen.some(id=>!event(id))||b.event!=null&&!event(b.event)||!Number.isFinite(b.completed)||!Array.isArray(b.history)||b.history.length>75)return false;
 const z=p.slot;if(z){if(!['notice','elite','final','action'].includes(z.kind))return false;if(z.kind==='elite'&&(!ELITE_INTRIGUE_EVENTS.some(e=>e.id===z.id)||!Number.isFinite(z.scale)||z.scale<1||z.scale>9))return false;if(z.kind==='notice'&&(typeof z.title!=='string'||typeof z.text!=='string'||z.text.length>10000))return false;if(z.kind==='action'&&!['rebellionMarch','rebellionDesperate','rebellionAbandon'].includes(z.name))return false;}
 return (p.event==='@6b8')===!!(z||b.event!=null||b.followup);
 }catch{return false;}}

return {ELITE_INTRIGUE_EVENTS,createRebellion,REBELLION_EVENTS,REBELLION_FATES,REBELLION_ROUTES,initPolitics,politicsRuntime,politicsQuarter,realmQuarter,politicsRequirements,politicsAfterTurn,politicsAct,politicsDialog,politicsResolve,validPolitics};
})();
M3=(()=>{
const queueLog=(...args)=>M5.queueLog(...args);
const initEventQueues=(...args)=>M5.initEventQueues(...args);
const validEventQueues=(...args)=>M5.validEventQueues(...args);
const legacyForChild=(...args)=>M5.legacyForChild(...args);
const queueBusy=(...args)=>M5.queueBusy(...args);
const initProfessions=M1.initProfessions;
const professionBusy=M1.professionBusy;
const validProfessions=M1.validProfessions;
const initPolitics=M2.initPolitics;
const createRebellion=M2.createRebellion;
const politicsAct=M2.politicsAct;
const politicsResolve=M2.politicsResolve;
const politicsRequirements=M2.politicsRequirements;
const validPolitics=M2.validPolitics;
const initOfficeQuarter=X2.initOfficeQuarter;
const validOfficeQuarter=X2.validOfficeQuarter;
const examQuarterWhy=X2.examQuarterWhy;
const examQuarterCost=X2.examQuarterCost;
const takeQuarterExam=X2.takeQuarterExam;
const courtAction=X2.courtAction;
const conceive=X1.conceive;
const maternityStatus=X1.maternityStatus;
const newPartnerFertility=X1.newPartnerFertility;
const resolveFuneral=X1.resolveFuneral;
const validFamily=X1.validFamily;
const OFFICE_TRACKS=X0.OFFICE_TRACKS;
const CAREER_TRACKS=X0.CAREER_TRACKS;
const FAMILY_EVENTS=X0.FAMILY_EVENTS;
const ELITE_EVENTS=X0.ELITE_EVENTS;
const ELITE_EFFECTS=X0.ELITE_EFFECTS;
const COURT_FACTIONS=X0.COURT_FACTIONS;
const REBELLION_SCENES=X0.REBELLION_SCENES;
const ENDINGS=X3.ENDINGS;
const REBELLION_FATES=X3.REBELLION_FATES;
const DYNASTY_ART=X4.DYNASTY_ART;
const cap=n=>Math.max(0,Math.min(100,Math.round(n*10)/10)),pick=a=>a[Math.floor(Math.random()*a.length)];
const log=(s,text,type='normal')=>queueLog(s,text,type);
function initDynasty(s){Object.assign(s,{version:3,achievements:[],edu:{level:0,top:{},passedAt:-1,attemptYear:-1},office:{path:null,rank:0,merit:0,integrity:50,trust:20,martial:12,glory:0,morale:55,supplies:55,tenure:0,scandals:0,suspended:0,duty:0},family:{primary:null,companions:[],children:[],pregnancy:null,harmony:60,trust:60,unpaid:0,matrilocal:false,heir:null,ancestors:[],generation:1},medical:{rank:0,skill:0,saved:0,failed:0,clinic:0},farm:{land:0,grain:8,loyalty:55},nghe:{rank:0,skill:0,shows:0,failed:0,renown:0,branch:null},politics:{faction:'thanhluu',seen:[],event:null},rebellion:createRebellion()});return initEventQueues(initProfessions(initOfficeQuarter(s)));}
const active=(s,age=15)=>!s.dead&&!queueBusy(s)&&!professionBusy(s)&&!s.office?.event&&!s.pending&&!s.politics.event&&s.rebellion.event==null&&!s.family.event&&!s.kin?.pending?.length&&s.age>=age&&s.ap>0;
function apply(s,eff,context=''){for(let [k,v] of Object.entries(eff)){if(k==='money')s.money=Math.max(0,Math.round(s.money+v));else if(['hp','int','vir','fam','hap'].includes(k))s[k]=cap(s[k]+v);else if(k==='harmony')s.family.harmony=cap(s.family.harmony+v);else if(k==='trust'&&context==='family')s.family.trust=cap(s.family.trust+v);else if(k in s.office)s.office[k]=cap(s.office[k]+v);}}
function award(s,id){let e=ENDINGS.find(e=>e.id===id);if(e&&!e.unavailable&&!s.achievements.some(x=>x.id===id)){s.achievements.push({id:e.id,title:e.title,rule:e.rule});log(s,'✦ Họa quyển mở: '+e.title);}}
function examWhy(s){return examQuarterWhy(s);}
function examCost(s){return examQuarterCost(s);}
function exam(s){return takeQuarterExam(s,null,log);}
function officeRank(s){return s.office.path?OFFICE_TRACKS[s.office.path].ranks[s.office.rank]:null;}
function promoteWhy(s){let o=s.office,r=OFFICE_TRACKS[o.path]?.ranks[o.rank+1];if(!r)return 'Không có bậc cao hơn';let need={fam:r.reqFam,trust:r.reqTrust,tenure:r.reqTenure};if(o.path==='van')Object.assign(need,{int:r.reqInt,merit:r.reqMerit,integrity:20});else Object.assign(need,{martial:r.reqMartial,glory:r.reqGlory,morale:r.reqMorale,supplies:15});return Object.entries(need).filter(([k,v])=>(k==='int'||k==='fam'?s[k]:o[k])<v).map(([k,v])=>k+' ≥ '+v).join(' · ');}
function familyEligible(s,e){let f=s.family;return ({female_husband:s.gender==='Nữ'&&!!f.primary,female_junior:s.gender==='Nữ'&&f.companions.length>0,matrilocal:f.matrilocal,male_consortrift:s.gender==='Nam'&&f.companions.length>0,secondary_child:f.children.some(c=>c.legitimacy==='thu'&&c.age>=6),household_shortage:f.unpaid>0,daughter_estate:f.children.some(c=>c.gender==='Nữ'&&c.age>=16),heir_duty:s.bg.tier!=='Mồ côi'&&s.age>=34&&f.children.some(c=>c.age>=16)})[e.id];}
function annualDynasty(s,quarterIncome=false){let f=s.family,o=s.office,b=s.rebellion;// 6B-4: family aging/upkeep/birth are settled by family-quarter, not annually.
// 6B-11: family events are drawn once after the click by the D scheduler.
// 6B-5: office salary, suspension and scrutiny settle only in careerIncomeQuarter; no annual duty penalty.
if(!quarterIncome&&s.career==='y'){let r=CAREER_TRACKS.y.ranks[s.medical.rank];s.money+=r.pay*4+[0,300,1000,2800][s.medical.clinic]*4;}
if(!quarterIncome&&s.career==='nghe'){s.money+=[200,600,1600,3600,7600,12000,20000][s.nghe.rank];}
// 6B-9 C: harvest/rent removed; original farmQuarter now settles each quarter.
// 6B-8: realm, rebellion and elite moved out of annual settlement.

}
function rebellionRequirements(s){return politicsRequirements(s);}
function dynastyEnding(s){let o=s.office,m=s.medical,n=s.nghe,f=s.farm,b=s.rebellion,id=null;if(b.started&&b.ending)return ENDINGS.find(e=>e.title===b.ending);if(s.career==='nghe'){if(n.rank>=6&&n.branch==='giangho'&&n.renown>=90)id=1;else if(n.rank>=6&&n.branch==='giaophuong')id=2;else if(n.shows>=100&&n.renown>=85)id=3;else if(n.failed>=20&&n.failed>n.shows*2)id=4;}else if(s.career==='y'){if(m.saved>=150&&s.vir>=80)id=5;else if(m.rank>=5&&m.skill>=90)id=6;else if(m.failed>=25&&m.failed>m.saved*1.5)id=7;else if(m.clinic>=3&&s.money>=1000000)id=8;else if(m.rank>=4)id=9;}else if(s.career==='nong'){if(f.land>=10&&f.loyalty>=80)id=10;else if(f.land>=10&&f.loyalty<25)id=11;else if(f.land>=8&&f.grain>=150)id=12;}else if(o.path){if(o.scandals>=8&&o.integrity<=20)id=13;else if(o.path==='van'&&o.integrity>=80&&o.merit>=80)id=14;else if(o.path==='vo'&&o.glory>=80&&o.martial>=80)id=15;else if(officeRank(s).grade===1)id=o.path==='van'?16:17;}if(id!==null)return ENDINGS.find(e=>e.id==='future-'+id);if(s.family.primary&&s.family.harmony>=80&&s.family.children.some(c=>c.age>=18)&&s.age>=60)return ENDINGS.find(e=>e.id==='family-rebuild');if(s.edu.top.huong&&s.edu.top.hoi&&s.edu.top.dinh)return ENDINGS.find(e=>e.id==='future-0');return null;}
function dynastyAct(s,action,arg=''){if(s.office.practice||s.thatNgheJailQuarters>0)return false;if(action==='exam')return takeQuarterExam(s,null,log);if(action==='vo-exam')return takeQuarterExam(s,arg,log);if(['duty','resolve-office','promote','retire'].includes(action))return courtAction(s,action,arg,log);if(action==='join'&&['van','vo'].includes(arg))return courtAction(s,'appoint',arg,log);if(action==='funeral'){let [id,choice]=arg.split('|');return !s.dead&&resolveFuneral(s,id,Number(choice),log);}if(maternityStatus(s)&&['duty','retreat','heal','show'].includes(action))return false;if(!active(s,action==='study'||action==='exam'?8:15))return false;if(['faction','audience','plot','rebel','march','desperate','abandon','finish'].includes(action))return politicsAct(s,action,arg,log);let o=s.office,f=s.family,m=s.medical,n=s.nghe,b=s.rebellion,ok=true;
if(action==='study'){if(s.money<30)return false;s.edu.school=true;s.money-=30;s.int=cap(s.int+3);}
else if(action==='virtue'){s.vir=cap(s.vir+4);s.money+=30;}
else if(action==='copy'){s.money+=180;s.int=cap(s.int+.5);}
else if(action==='exam'){if(!exam(s))return false;}
else if(action==='join'){if(s.career)return false;if(arg==='van'&&s.edu.level<4)return false;if(arg==='vo'&&o.martial<60)return false;s.career=['van','vo'].includes(arg)?'si':arg;if(s.career==='si'){o.path=arg;o.rank=arg==='van'?(s.edu.appoint||0):2;}log(s,'Theo nghề '+arg+'.');}
else if(action==='train'){o.martial=cap(o.martial+4);}
else if(action==='retreat'){if(o.path!=='vo'||o.suspended)return false;o.duty++;o.glory=cap(o.glory-15);o.integrity=cap(o.integrity+3);o.morale=cap(o.morale+3);log(s,'Rebuild: rút quân giữ dân, giảm 15 quân công để bảo toàn sinh mạng.');}
else if(action==='marry'||action==='companion'){if(s.age<18||s.money<1600||(action==='marry'?!!f.primary:!f.primary||f.companions.length>=2))return false;let name=s.gender==='Nam'?'Lâm Ngọc Lan':'Tạ Minh An';let p={name:name+(action==='companion'?' '+(f.companions.length+1):''),age:Math.max(18,s.age-2),affection:78};newPartnerFertility(s,p);s.money-=1600;if(action==='marry')f.primary=p;else f.companions.push(p);f.harmony=cap(f.harmony+8);s.hap=cap(s.hap+5);log(s,'Kết duyên với '+p.name+'; lễ 1600.');}
else if(action==='child'){if(s.age<18||f.children.length>=12)return false;return conceive(s,arg===''?-1:Number(arg),log);}
else if(action==='care'){if(!f.primary||s.money<100)return false;s.money-=100;f.harmony=cap(f.harmony+8);f.trust=cap(f.trust+5);s.hap=cap(s.hap+3);for(let c of f.children)if(c.age<18)c.stats.int=cap(c.stats.int+2);}
else if(action==='heir'){let c=f.children.find(c=>c.id===arg);if(!c||c.age<16)return false;f.heir=c.id;log(s,'Chúc thư chọn '+c.name+'.');}
else if(action==='medical-study'){if(s.career!=='y')return false;m.skill=cap(m.skill+5);s.int=cap(s.int+1);}
else if(action==='heal'){if(s.career!=='y')return false;if(Math.random()<.1+m.skill*.008){m.saved++;s.money+=arg==='free'?0:300+m.rank*300;s.fam=cap(s.fam+1);if(arg==='free')s.vir=cap(s.vir+2);}else{m.failed++;s.vir=cap(s.vir-1);}log(s,'Y án: cứu '+m.saved+', hỏng '+m.failed+'.');}
else if(action==='medical-promote'){let r=CAREER_TRACKS.y.ranks[m.rank+1];if(s.career!=='y'||!r||s.int<r.reqInt||s.fam<r.reqFam||m.skill<r.reqMed||m.saved<r.reqSaved)return false;m.rank++;}
else if(action==='clinic'){let cost=[2500,9000,35000][m.clinic];if(s.career!=='y'||m.rank<1||!cost||s.money<cost)return false;s.money-=cost;m.clinic++;}
else if(action==='land'){if(s.career!=='nong'||s.money<1500)return false;s.money-=1500;s.farm.land++;}
else if(action==='grain'){if(s.career!=='nong'||s.farm.grain<10)return false;s.farm.grain-=10;s.money+=600;}
else if(action==='tenant'){if(s.career!=='nong')return false;if(arg==='kind'){if(s.money<100)return false;s.money-=100;s.farm.loyalty=cap(s.farm.loyalty+8);s.vir=cap(s.vir+1);}else{s.farm.loyalty=cap(s.farm.loyalty-12);s.money+=300;s.vir=cap(s.vir-2);}}
else if(action==='art-train'){if(s.career!=='nghe')return false;n.skill=cap(n.skill+5);}
else if(action==='show'){if(s.career!=='nghe')return false;if(Math.random()<.05+n.skill*.009){n.shows++;n.renown=cap(n.renown+1.5);s.fam=cap(s.fam+1);s.money+=200+n.rank*150;}else n.failed++;}
else if(action==='art-promote'){let needs=[[16,18,5,6],[18,35,15,16],[20,52,30,30],[23,68,48,50],[26,80,65,75],[30,92,82,110]][n.rank];if(s.career!=='nghe'||!needs||s.age<needs[0]||n.skill<needs[1]||n.renown<needs[2]||n.shows<needs[3])return false;n.rank++;}
else if(action==='branch'){if(s.career!=='nghe'||!['giangho','giaophuong'].includes(arg)||n.rank>=5)return false;n.branch=arg;}
else return false;s.ap--;if(ok)log(s,'Hoạt động: '+action+(arg?' · '+arg:'')+'.');return ok;}
function resolveDynasty(s,type,index){if(type==='politics')return politicsResolve(s,index,log);if(type!=='family'||s.dead||queueBusy(s)||s.pending||!Number.isInteger(index)||index<0||index>3)return false;const event=FAMILY_EVENTS.find(x=>x.id===s.family.event);if(!event)return false;const [label,eff]=event.choices[index];if(s.money+(eff.money||0)<0)return false;apply(s,eff,type);const risk=Math.random()<Math.max(.08,Math.min(.85,(60-s.family.harmony)/100+(index===2?.2:0)));log(s,event.title+' — '+label+'. '+pick(event.followups.slice(risk?3:0,risk?6:3)));s.family.event=null;return true;}
function inheritDynasty(old,fresh){let f=old.family,c=f.children.find(c=>c.id===f.heir)||f.children.find(c=>c.age>=18);if(!old.dead||!c||c.age<18)return null;fresh.name=c.name;fresh.gender=c.gender;fresh.portrait=1+Math.floor(Math.random()*(c.gender==='Nam'?9:19));fresh.home=old.home;fresh.bg=old.bg;fresh.phase=old.phase;fresh.age=c.age;fresh.year=old.year;Object.assign(fresh,c.stats);fresh.money=Math.floor(old.money*.7);fresh.family.ancestors=[...f.ancestors,{name:old.name,age:old.age,ending:old.ending.title,spouse:f.primary?.name||null,children:JSON.parse(JSON.stringify(f.children)),rebellion:old.rebellion.started?old.rebellion.ending:null}];fresh.family.generation=f.generation+1;
fresh.kin.parents=[{role:old.gender==='Nam'?'father':'mother',name:old.name,age:old.age,alive:false,status:'deceased'},{role:old.gender==='Nam'?'mother':'father',name:f.primary?.name||'Không rõ',age:f.primary?.age||0,alive:!!f.primary,status:f.primary?'living':'unknown'}]; // REBUILD inherited kin mapping; no retroactive funeral charge.
fresh.ancestralRebellion=legacyForChild(old); // Source L12432; remove the former invented cash/fame penalty.
log(fresh,'Kế nghiệp từ '+old.name+', nhận 70% tiền; nghề và công trạng không truyền.');return fresh;}
function validDynasty(s){try{let obj=x=>x&&typeof x==='object'&&!Array.isArray(x),nums=(x,keys)=>obj(x)&&keys.every(k=>Number.isFinite(x[k])&&x[k]>=0&&x[k]<1e12),person=p=>p===null||obj(p)&&typeof p.name==='string'&&p.name.length<=100&&Number.isFinite(p.age)&&p.age>=0&&p.age<=150;return s?.version===3&&validEventQueues(s)&&validProfessions(s)&&validPolitics(s)&&validFamily(s)&&validOfficeQuarter(s)&&nums(s.edu,['level'])&&Number.isInteger(s.edu.level)&&s.edu.level<=4&&obj(s.edu.top)&&nums(s.office,['rank','merit','integrity','trust','martial','glory','morale','supplies','tenure','scandals','suspended','duty'])&&['van','vo',null].includes(s.office.path)&&Number.isInteger(s.office.rank)&&s.office.rank<=8&&nums(s.family,['harmony','trust','unpaid','generation'])&&person(s.family.primary)&&Array.isArray(s.family.children)&&s.family.children.length<=200&&Array.isArray(s.family.companions)&&s.family.companions.length<=2&&s.family.companions.every(person)&&Array.isArray(s.family.ancestors)&&s.family.children.every(c=>person(c)&&typeof c.id==='string'&&['Nam','Nữ'].includes(c.gender)&&nums(c.stats,['hp','int','vir','hap','fam']))&&(!s.family.pregnancy||nums(s.family.pregnancy,['due']))&&(!s.family.event||FAMILY_EVENTS.some(e=>e.id===s.family.event))&&nums(s.medical,['rank','skill','saved','failed','clinic'])&&Number.isInteger(s.medical.rank)&&s.medical.rank<=5&&Number.isInteger(s.medical.clinic)&&s.medical.clinic<=3&&nums(s.nghe,['rank','skill','shows','failed','renown'])&&Number.isInteger(s.nghe.rank)&&s.nghe.rank<=6&&[null,'giangho','giaophuong'].includes(s.nghe.branch)&&nums(s.farm,['land','grain','loyalty'])&&obj(s.politics)&&Array.isArray(s.politics.seen)&&(!s.politics.event||s.politics.event==='@6b8'||ELITE_EVENTS.some(e=>e.id===s.politics.event))&&nums(s.rebellion,['troops','loyalty','allies','commanders','politics','network','popular','intel','suspicion','funds','supplyDays','supporters','unrest','warProgress','warTurns'])&&['idle','plot','war','aftermath','resolved'].includes(s.rebellion.phase)&&(s.rebellion.phase==='idle'||['van','vo','thuong','dan'].includes(s.rebellion.route))&&(s.rebellion.event==null||s.politics.quarterVersion===1||Number.isInteger(s.rebellion.event)&&s.rebellion.event>=0&&s.rebellion.event<15)&&Array.isArray(s.achievements)&&s.achievements.every(e=>e&&typeof e.id==='string'&&ENDINGS.some(x=>x.id===e.id&&!x.unavailable));}catch{return false;}}

return {initDynasty,award,examWhy,examCost,officeRank,promoteWhy,annualDynasty,rebellionRequirements,dynastyEnding,dynastyAct,resolveDynasty,inheritDynasty,validDynasty};
})();
M4=(()=>{
const queueLog=(...args)=>M5.queueLog(...args);
const queueBusy=(...args)=>M5.queueBusy(...args);
const professionBusy=M1.professionBusy;
const ensureMerchant=X5.ensureMerchant;
const stockTrade=X5.stockTrade;
const merchantQuarter=X5.merchantQuarter;
const startMarket=X5.startMarket;
const merchantBusy=X5.merchantBusy;
const merchantAction=X5.merchantAction;
const playerFuneral=X6.playerFuneral;
const initDynasty=M3.initDynasty;
const annualDynasty=M3.annualDynasty;
const dynastyEnding=M3.dynastyEnding;
const COURTESANS=X7.COURTESANS;
const ACTIVITIES=X7.ACTIVITIES;
const RANK_PRICES=X7.RANK_PRICES;
const MERCHANT_GOODS=X8.MERCHANT_GOODS;
const MERCHANT_ROUTES=X8.MERCHANT_ROUTES;
const MARKETS=X8.MARKETS;
const ENDINGS=X3.ENDINGS;

const cap=n=>Math.max(0,Math.min(100,Math.round(n*10)/10));
function initSystems(s){Object.assign(s,{version:2,lifeId:globalThis.crypto?.randomUUID?.()||String(Date.now())+Math.random(),ap:6,location:'home',career:null,roster:COURTESANS.map(p=>({...p,uid:'first-'+p.id,bond:0,rankBase:(p.id*7+3)%5})),friends:[],serial:35,visits:0,merchant:{stock:{gao:0,tra:0,lua:0},cost:{gao:0,tra:0,lua:0},bought:{gao:-1,tra:-1,lua:-1},held:{gao:0,tra:0,lua:0},routes:[],trips:0,profit:0,plan:null,tax:0},ending:null});return initDynasty(s);}
function journal(s,text,type='normal'){queueLog(s,text,type);}
function canAct(s,age=18){return !s.dead&&!queueBusy(s)&&!professionBusy(s)&&!s.office?.event&&!s.kin?.pending?.length&&!merchantBusy(s)&&!s.pending&&!s.family?.event&&!s.politics?.event&&s.rebellion?.event==null&&s.age>=age&&s.ap>0&&!s.merchant?.market;}
function price(p,k){let penalty=[23,28,32,36].filter(a=>p.age>=a).length;let rank=Math.max(0,p.rankBase-penalty);let base=Math.max(100,Math.round(RANK_PRICES[rank]*Math.max(.65,1-(p.age-18)*.018)));return Math.max(80,Math.round(base*ACTIVITIES[k].factor/10)*10);}
function visit(s,id,kind){let p=s.roster.find(p=>p.uid===id),a=ACTIVITIES[kind];if(!p||!a||!canAct(s)||s.money<price(p,kind))return false;let cost=price(p,kind),gain=Math.min(20,a.gain+Math.floor(cost/600));s.money-=cost;s.ap--;s.hap=cap(s.hap+a.hap);s.int=cap(s.int+(a.int||0));if(!p.bond)s.fam=cap(s.fam+.3);p.bond=cap(p.bond+gain);s.visits++;journal(s,a.label+' cùng '+p.name+': -'+cost+' đồng, thân mật '+p.bond+'/100.');return true;}
function redeemCost(p){let base=price(p,'performance');return Math.max(2000,Math.round((1800+base*9)*(1-Math.max(0,p.bond-75)*.007)/100)*100);}
function replacement(s,p){s.serial++;let sample=COURTESANS[(s.serial*7)%35];return {...sample,id:p.id,uid:'artist-'+s.serial,name:sample.name+' ('+s.serial+')',age:18+s.serial%5,bond:0,rankBase:(s.serial*17+2)%5};}
function redeem(s,uid){let p=s.roster.find(p=>p.uid===uid);if(!p||!canAct(s)||p.bond<75||s.money<redeemCost(p))return false;s.money-=redeemCost(p);s.ap--;s.friends.push({...p});s.roster[s.roster.indexOf(p)]=replacement(s,p);journal(s,'Giúp '+p.name+' tất toán khế ước. Nàng tự do, được ghi vào Tri âm; không phải hôn nhân.');return true;}
function quote(s,g){return ensureMerchant(s).quotes[g.id]||g.buy;}
function joinMerchant(s){if(!canAct(s,15)||s.career)return false;s.career='merchant';s.ap--;journal(s,'Theo nghề thương nhân, nhận thu nhập nghề theo quý.');return true;}
function trade(s,id,kind){if(s.career!=='merchant'||!canAct(s,15))return false;return stockTrade(s,id,kind,journal);}
function travel(s,to){if(!canAct(s,15)||s.career!=='merchant'||to===s.location||!MARKETS.some(m=>m.id===to)||s.money<20)return false;s.money-=20;s.ap--;s.location=to;s.merchant.trips++;journal(s,'Đi tới '+MARKETS.find(m=>m.id===to).name+', phí đường 20 đồng (1 hành động).');return true;}
function plan(s){if(!canAct(s,15)||s.career!=='merchant')return false;return startMarket(s,journal);}
function openRoute(s,id){return merchantAction(s,'route',id);}
function annualSystems(s,quarterIncome=false){s.ap=6;annualDynasty(s,quarterIncome);for(let i=0;i<s.roster.length;i++){s.roster[i].age++;if(s.roster[i].age>36)s.roster[i]=replacement(s,s.roster[i]);}s.friends.forEach(p=>p.age++);if(s.career==='merchant'&&!quarterIncome){s.money+=400;journal(s,'Nghề thương: thu nhập năm +400 đồng.');}}

function endingFor(s){let de=dynastyEnding(s);if(de)return de;let stats={...s,trips:s.merchant.trips,profit:s.merchant.profit,bond:Math.max(0,...s.roster.map(p=>p.bond),...s.friends.map(p=>p.bond))};return [...ENDINGS].filter(e=>!e.unavailable&&e.priority!=null).sort((a,b)=>a.priority-b.priority).find(e=>(e.maxAge==null||s.age<=e.maxAge)&&Object.entries(e.min||{}).every(([k,v])=>stats[k]>=v));}
function endLife(s){if(s.ending)return;s.dead=true;s.hp=Math.max(0,s.hp);s.pending=null;if(s.eventQueues){s.eventQueues.modal=null;s.eventQueues.external=null;s.eventQueues.immediate=[];}if(s.economy)playerFuneral(s,journal);let e=endingFor(s);s.ending={id:e.id,title:e.title,rule:e.rule};journal(s,'Khép đời: '+e.title+'.');}
function rest(s){if(!canAct(s,0)||s.money<80)return false;s.ap--;s.money-=80;s.hp=cap(s.hp+8);s.hap=cap(s.hap+1);journal(s,'Dưỡng sinh: -80 đồng, +8 sinh mệnh.');return true;}

return {COURTESANS,ACTIVITIES,MERCHANT_GOODS,MERCHANT_ROUTES,MARKETS,ENDINGS,initSystems,journal,canAct,price,visit,redeemCost,redeem,quote,joinMerchant,trade,travel,plan,openRoute,annualSystems,endingFor,endLife,rest};
})();
M5=(()=>{
// 6B-11 D. READ-ONLY source: original inline-8 (1,160,740 chars), 2026-12-04.
// Verbatim data/logic: causal L676-829, life L845-1797, family L7659-7734,
// causal/story L10822-11207, ancestral L12402-12449, stages L13351-13355.
// Additional family guard/rupture/proposal sources are marked below.
// REBUILD: explicit state/RNG aliases, serializable transaction/replay dialogs,
// UI U, validator, cash-only separation valuation (no asset systems added).
const OFFICE_TRACKS=X0.OFFICE_TRACKS;
const REBELLION_FATES=M2.REBELLION_FATES;
const getPeriodLabel=M0.getPeriodLabel;
const validDynasty=M3.validDynasty;
const validClock=M0.validClock;
const endLife=M4.endLife;
const QUEUE_VERSION=1;
const D_CAUSAL_IDS=new Set(["0:46","extra:0:18","0:34","0:24","0:40","0:16","0:6","extra:0:6","extra:0:16","0:32","0:43","0:9","0:3","0:13","0:47","0:5","extra:0:17","0:37","0:14","0:11","0:36","0:45","0:19","0:48","0:41","extra:0:10","0:12","0:7","extra:0:4","extra:0:1","extra:0:15","0:20","extra:0:9","0:15","extra:0:7","0:35","0:4","0:39","0:33","0:27","0:44","extra:0:20","extra:0:8","extra:0:0","0:10","0:18","extra:0:21","extra:8:21","8:16","8:23","extra:8:17","8:34","extra:8:5","extra:8:1","8:19","8:1","extra:8:9","extra:8:12","8:5","8:30","8:21","extra:8:13","8:32","extra:8:10","extra:8:8","8:4","8:35","extra:8:2","extra:8:19","8:3","8:13","8:47","8:22","extra:8:7","8:8","8:26","8:48","8:14","8:6","8:44","extra:8:11","extra:8:0","8:45","8:15","8:0","8:37","extra:8:4","8:46","8:36","8:49","8:20","8:9","extra:8:18","8:28","15:35","15:8","15:18","15:13","15:4","15:5","15:24","15:6","extra:15:6","extra:15:19","15:40","15:11","15:44","15:48","extra:15:15","extra:15:1","15:26","extra:15:14","extra:15:11","15:30","extra:15:5","15:36","15:1","extra:15:12","15:34","15:43","15:0","15:45","extra:15:16","15:9","15:10","15:22","15:12","15:47","15:33","15:49","15:17","15:25","15:14","extra:15:8","extra:15:10","extra:15:2","15:32","15:21","extra:15:0","15:46","15:28","extra:25:17","25:11","25:2","extra:25:21","25:30","25:26","extra:25:2","25:49","25:12","25:34","25:36","25:39","25:40","25:45","extra:25:19","25:3","25:48","25:46","25:1","25:21","25:13","25:43","25:32","extra:25:9","25:42","25:14","25:41","25:5","extra:25:11","25:7","extra:25:13","25:15","25:16","25:19","extra:25:18","extra:25:15","25:6","extra:25:4","extra:25:8","extra:25:20","25:24","extra:25:7","25:33","extra:25:6","25:9","25:31","25:17","40:36","40:30","extra:40:14","extra:40:9","40:22","40:23","40:20","extra:40:8","40:25","40:27","40:33","40:35","40:34","extra:40:6","extra:40:10","40:8","40:38","extra:40:16","40:44","40:46","extra:40:3","40:6","40:21","40:32","40:10","40:7","40:19","40:12","extra:40:1","40:9","40:39","extra:40:2","extra:40:5","extra:40:12","40:15","extra:40:20","extra:40:4","40:5","40:48","extra:40:13","40:42","40:31","40:45","40:16","40:1","40:29","60:44","60:24","60:49","60:26","60:4","60:34","60:38","extra:60:4","extra:60:10","extra:60:6","60:15","60:20","60:29","60:40","extra:60:2","60:5","60:1","60:48","extra:60:1","extra:60:0","60:30","60:32","60:27","extra:60:19","60:19","60:17","60:18","60:6","60:0","extra:60:12","60:23","extra:60:11","60:42","extra:60:20","60:3","60:10","60:8","extra:60:18","60:39","extra:60:17","extra:60:13","60:35","60:47","60:12","60:46","extra:60:15"]);
const FAMILY_IDS=["female_husband","female_junior","matrilocal","male_consortrift","secondary_child","household_shortage","daughter_estate","heir_duty"];
const clone=x=>JSON.parse(JSON.stringify(x));
function queueLog(s,text,type='normal'){s.log.unshift({age:s.age,period:getPeriodLabel(s.age,s.stepInYear),text,type});s.log=s.log.slice(0,120);}
function initEventQueues(s){
 if(!s.eventQueues)s.eventQueues={version:1,immediate:[],modal:null,external:null};
 for(const [k,v] of Object.entries({pendingConsequences:[],causalSeeds:[],completedConsequences:0,storyFlags:{},storyPending:[],sonInLawLoans:[]}))if(s[k]===undefined)s[k]=clone(v);
 if(!s.family.seen)s.family.seen={};for(const p of [s.family.primary,...s.family.companions].filter(Boolean)){if(p.weddingMoney===undefined)p.weddingMoney=null;if(p.weddingAssets===undefined)p.weddingAssets=null;}if(!s.workshop)s.workshop={workers:0,wage:140,loyalty:60,fulfilled:0};return s;
}
function queueImmediateOutcome(s,kind){initEventQueues(s);if(kind==='life')s.eventQueues.immediate.unshift(kind);else s.eventQueues.immediate.push(kind);}
function selectDue(items,turn){return items.filter(x=>x.dueTurn<=turn).sort((a,b)=>Number(!!b.urgent)-Number(!!a.urgent)||b.stage-a.stage||a.dueTurn-b.dueTurn)[0]||null;}
function queueBusy(s){return !!(s?.eventQueues?.modal||s?.eventQueues?.external);}
function eventRuntime(s,write=queueLog,rng=Math.random){
 initEventQueues(s);const Math=Object.create(globalThis.Math);Math.random=rng;
 const gender=v=>v==='Nữ'?'F':v==='Nam'?'M':v;
 const childCache=new WeakMap();const child=p=>{if(!p||typeof p!=='object')return p;if(!childCache.has(p))childCache.set(p,new Proxy(p,{get(t,k){return k==='gender'?gender(t.gender):t[k];},set(t,k,v){t[k]=k==='gender'?v==='F'?'Nữ':v==='M'?'Nam':v:v;return true;}}));return childCache.get(p);};
 const children=new Proxy(s.family.children,{get(t,k,r){return /^\d+$/.test(String(k))?child(t[k]):Reflect.get(t,k,r);}});
 const state=new Proxy(s,{get(t,k){if(k==='gender')return gender(t.gender);if(k==='career')return t.career==='merchant'?'thuong':t.career;if(k==='spouse')return t.family.primary?.name||null;if(k==='children')return children;if(k==='seenLifeEvents')return t.seen;if(k==='officePath')return t.office.path;if(k==='rankIdx')return t.career==='merchant'?t.merchant.rank:t.career==='si'?t.office.rank:t[t.career]?.rank||0;return t[k];},set(t,k,v){if(k==='spouse'){if(v===null)t.family.primary=null;}else if(k==='seenLifeEvents')t.seen=v;else if(k==='rankIdx'){if(t.career==='si')t.office.rank=v;else if(t.career==='merchant')t.merchant.rank=v;else t[t.career].rank=v;}else if(k==='children')t.family.children=v;else t[k]=v;return true;}});
 const window={},underAge=n=>s.age<n,addLog=(text,type)=>write(s,text,type),renderUI=()=>{},handleDeath=()=>endLife(s),rbClamp=n=>Math.max(0,Math.min(100,n));
 const queueImmediateOutcome=kind=>{if(kind==='life')s.eventQueues.immediate.unshift(kind);else s.eventQueues.immediate.push(kind);};
 // Immediate dispatch is committed AFTER the source callback transaction, never during replay.
 const triggerImmediateEventConsequence=()=>{s.eventQueues.drain=true;return false;};
 const formatMoney=van=>{van=Math.floor(van);return van>=1000000?(van/1000000).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng':van>=1000?(van/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc':van.toLocaleString('vi-VN')+' Văn';};
 let modal=null,artHint=null;const showModal=(title,body,choices,art)=>{modal={title,body,choices,art};};
 // U text-first presentation; original art identifiers retained in dialog metadata.
 const lifeEventArt=()=>null;
 // Out-of-scope property/collectibles are not synthesized or valued.
 const collectibleKind=()=>null;
   const SURNAMES = ['Trần', 'Lê', 'Nguyễn', 'Lý', 'Phạm', 'Hoàng', 'Đặng', 'Bùi', 'Đỗ', 'Vũ', 'Trịnh', 'Ngô'];
  const NAMES = ['Minh Triết', 'Tử Hiên', 'Thanh Phong', 'Vân Du', 'Ngọc Khuê', 'Hoài Nam', 'Kinh Luân', 'Thiên Ân', 'Bá Đạt', 'Tĩnh Nhi', 'Minh Nguyệt', 'Tử Kỳ'];
   function causalHash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  const CAUSAL_QUOTAS = [47, 47, 47, 47, 46, 46];
  const CAUSAL_EVENT_IDS = new Set();
  function initializeCausalIds() {
    LIFE_EVENTS.forEach((group, groupIndex) => {
      const extra = EXTRA_LIFE_EVENTS.find(g => g.min === group.min);
      const candidates = [
        ...group.events.map((event, i) => ({ id: group.min + ':' + i, event })),
        ...(extra ? extra.events.map((event, i) => ({ id: 'extra:' + group.min + ':' + i, event })) : [])
      ];
      candidates.sort((a, b) => causalHash(a.id + a.event[0]) - causalHash(b.id + b.event[0]));
      candidates.slice(0, CAUSAL_QUOTAS[groupIndex]).forEach(x => CAUSAL_EVENT_IDS.add(x.id));
    });
  }

  const CAUSAL_STYLE_THEMES = {
    care:'health', health:'health', rescue:'health',
    help:'kindness', charity:'kindness', forgive:'kindness',
    learn:'knowledge', study:'knowledge', advice:'knowledge', mentor:'knowledge', train:'knowledge', art:'knowledge',
    craft:'trade', trade:'trade', bargain:'trade', venture:'trade', fortune:'trade',
    explore:'journey', journey:'journey', risk:'journey',
    family:'family', heritage:'family', elder:'family', ritual:'family', friendship:'family',
    justice:'justice', guard:'justice', dispute:'justice', conflict:'justice', secret:'justice',
    festival:'society', social:'society', repute:'society',
    reflect:'reflection', balance:'reflection', chance:'reflection',
    lead:'career', career:'career', duty:'career'
  };

  // Sáu câu chuyện tiếp nối được viết riêng cho từng mạch đề tài.
  // Tên sự kiện và lựa chọn gốc sẽ được nhắc lại trong cảnh, nên các mối duyên
  // có một nguồn gốc cụ thể thay vì chỉ là một lần cộng trừ chỉ số.
  const CAUSAL_TALES = {
    health: [
      'Một thầy lang từng chứng kiến chuyện ấy tìm đến, mang theo phương thuốc và lời cảm tạ.',
      'Dấu hiệu bệnh cũ bất ngờ tái phát; người nhà phải nhắc lại cách bạn đã xử trí năm xưa.',
      'Một toa thuốc ghi từ chuyện cũ lọt vào tay lương y danh tiếng, mở ra cơ hội mới.',
      'Gia đình người bệnh nảy sinh hiểu lầm về khoản tiền chữa trị và muốn bạn phân giải.',
      'Một đứa trẻ ngày trước nay khôn lớn, đến thăm với bát thuốc tự tay sắc.',
      'Có người hé lộ nguyên nhân thật của cơn bệnh, khiến chuyện tưởng đã qua đổi khác.'
    ],
    kindness: [
      'Người từng chịu ơn trở lại cùng một vật nhỏ nhưng chứa đựng tấm lòng sâu nặng.',
      'Một kẻ khác lợi dụng câu chuyện giúp người năm xưa để đòi hỏi điều quá đáng.',
      'Tiếng lành lan xa, một gia đình xa lạ tìm đến xin bạn đứng ra kết nối đôi bên.',
      'Lòng tốt ngày ấy bị hiểu sai; một cuộc cãi vã cũ lại bùng lên ở đầu làng.',
      'Con cháu người được giúp tự tìm đến, xin học cách đối nhân xử thế của bạn.',
      'Bức thư bị thất lạc được tìm thấy, tiết lộ thân phận thật của người năm trước.'
    ],
    knowledge: [
      'Một bạn đồng môn nhớ lời khuyên cũ, nay mang tin đỗ đạt tới tận nhà bạn.',
      'Người từng tranh luận năm ấy trở về thách bạn giải một câu hỏi hóc búa.',
      'Bản ghi chép khi xưa được thầy đồ lưu giữ và bất ngờ lọt vào mắt một vị học quan.',
      'Có kẻ chép sai lời bạn, khiến một cuộc tranh luận ở thư viện trở nên gay gắt.',
      'Người học trò trẻ tìm đến, mong nối tiếp điều bạn từng dạy hoặc từng học.',
      'Một trang sách cũ xuất hiện bút tích lạ, làm sáng tỏ dụng ý của bậc tiền nhân.'
    ],
    trade: [
      'Vị khách từng gặp quay lại, mang theo cơ hội hợp tác sau nhiều mùa buôn bán.',
      'Hàng hóa cùng lô với chuyện năm ấy xảy ra tranh chấp, thương hội gọi bạn đến.',
      'Một mẫu vật cũ được người sành nghề đánh giá cao, bất ngờ có người hỏi mua.',
      'Giấy nợ thất lạc xuất hiện khiến người liên quan bắt đầu nghi kỵ lẫn nhau.',
      'Một người học việc năm xưa đã mở tiệm, mời bạn dự lễ khai trương.',
      'Sổ sách cũ hé lộ một giao dịch bí mật có thể làm đảo lộn chuyện làm ăn.'
    ],
    journey: [
      'Bạn đồng hành năm ấy vượt đường xa quay về, mang theo món quà từ miền đất lạ.',
      'Một biến cố trên con đường cũ khiến mọi người nhắc đến quyết định của bạn.',
      'Tấm bản đồ nhàu nát dẫn đến một lối đi mới và lời mời khám phá.',
      'Người chứng kiến chuyện năm xưa kể lại sai lệch, làm nảy sinh tranh chấp.',
      'Một người thân muốn lần theo dấu chân bạn, xin nghe chuyện đường xa ngày trước.',
      'Bia đá bên đường hiện ra dấu khắc lạ, tiết lộ nguồn cơn chuyến đi cũ.'
    ],
    family: [
      'Trong bữa cơm đoàn viên, một người thân nhắc lại lời bạn từng nói và tặng vật kỷ niệm.',
      'Khúc mắc âm ỉ từ chuyện ấy khiến hai nhánh họ hàng bất đồng.',
      'Gia phả được chép thêm một trang, biến quyết định của bạn thành chuyện truyền đời.',
      'Một người bà con trở về xin chia lại trách nhiệm gia đình từ thuở trước.',
      'Lớp trẻ lấy việc bạn từng làm làm gương, cùng nhau giữ nếp nhà.',
      'Lá thư giấu trong hòm gỗ phơi bày nỗi lòng thầm kín của người thân.'
    ],
    justice: [
      'Người từng được bênh vực tìm đến xin cảm tạ, khiến tiếng nói của bạn thêm trọng lượng.',
      'Kẻ mang hiềm khích cũ bất ngờ quay lại, kéo theo một cuộc đối chất.',
      'Nhân chứng mới xuất hiện với lời khai có thể giải oan cho một người.',
      'Một vị lại dịch lật lại hồ sơ, yêu cầu bạn chịu trách nhiệm cho lời nói năm xưa.',
      'Hai gia đình chịu ảnh hưởng của chuyện cũ muốn bạn đứng ra hòa giải.',
      'Vật chứng bị che giấu bấy lâu được tìm thấy, có thể đổi trắng thay đen.'
    ],
    society: [
      'Người quen từ buổi gặp gỡ năm nào gửi thiệp mời và nhắc tới ân tình cũ.',
      'Lời đồn từ chuyện ấy truyền qua nhiều phố, bỗng quay lại làm phiền bạn.',
      'Một bậc trưởng lão nghe kể chuyện cũ, muốn tiến cử bạn trước dân làng.',
      'Có người mượn tên tuổi bạn để làm việc không hay, khiến dư luận xôn xao.',
      'Đám bạn xưa hội ngộ; một lời hứa đã quên nay được nhắc lại.',
      'Giữa hội lớn, một người lạ công bố bí mật liên quan đến người bạn từng gặp.'
    ],
    reflection: [
      'Một ngày tĩnh lặng, lời bạn từng nghĩ bỗng được người khác nhắc lại với lòng biết ơn.',
      'Nỗi hối tiếc từ lựa chọn cũ trở về khi bạn gặp người có hoàn cảnh tương tự.',
      'Một bài thơ vô danh diễn tả đúng tâm sự năm ấy, gợi ra hướng sống mới.',
      'Quyết định cũ bị người đời phán xét, buộc bạn phải tự hỏi đâu là điều đúng.',
      'Con cháu ngồi bên xin nghe chuyện xưa, và bạn nhận ra một ý nghĩa khác.',
      'Trong ngăn tủ, bạn tìm thấy lời nhắn năm trước mà mình chưa từng đọc hết.'
    ],
    career: [
      'Người chủ cũ nhớ việc bạn từng gánh vác, gửi lời mời đảm nhiệm trọng trách mới.',
      'Một đối thủ nhắc lại quyết định năm xưa để gây bất lợi trong công việc.',
      'Thành quả cũ được ghi vào sổ công, mang đến cơ hội thăng tiến.',
      'Một sai sót nằm im trong giấy tờ cũ bất ngờ bị phát hiện.',
      'Người kế nhiệm tìm bạn xin lời chỉ dẫn trước lúc nhận chức.',
      'Có người đưa ra bằng chứng mới cho thấy công lao năm ấy còn một góc khuất.'
    ]
  };

  const CAUSAL_BRANCHES = [
    {
      title:'Ân tình quay lại', effect:{hap:2, fam:1.5, vir:1, money:35},
      choices:[{label:'Đáp lại tấm lòng', vir:1.5, hap:1, money:-30},{label:'Nhận lời rồi tiếp bước', fam:1, hap:1}],
      endings:['Ân nghĩa được bồi đắp, từ đó đôi bên giữ một mối giao tình lâu dài.', 'Mối duyên được ghi nhận, tuy ít gặp lại nhưng vẫn giữ trọn thiện cảm.']
    },
    {
      title:'Oán cũ chưa tan', effect:{hap:-2, fam:-1, hp:-0.5},
      choices:[{label:'Chủ động hóa giải', vir:2, fam:1, money:-30},{label:'Giữ khoảng cách an toàn', hp:1, hap:0.5}],
      endings:['Lời xin lỗi làm dịu lòng người; mối hiềm khích dần hóa thành bài học.', 'Chuyện cũ lắng xuống, nhưng những người liên quan không còn thân thiết như trước.']
    },
    {
      title:'Cơ duyên mở lối', effect:{int:1.5, fam:1.5, money:85},
      choices:[{label:'Nắm lấy cơ duyên', money:-45, int:1.5, fam:1},{label:'Thận trọng thăm dò', int:1, hp:0.5}],
      endings:['Cơ hội nảy mầm thành thành quả; quyết định cũ được đền đáp sau bao năm.', 'Bạn không vội vàng, nhưng vẫn thu được kinh nghiệm quý từ lần gặp gỡ ấy.']
    },
    {
      title:'Món nợ của quá khứ', effect:{money:-65, hp:-1, hap:-1},
      choices:[{label:'Đứng ra gánh vác', vir:2, fam:1, money:-30},{label:'Tìm người cùng tháo gỡ', int:1.5, fam:0.5}],
      endings:['Nhờ dám chịu trách nhiệm, sóng gió được dẹp yên và lòng người đổi khác.', 'Nhiều người góp sức giúp sự việc qua đi, nhưng bài học về lòng tin vẫn còn.']
    },
    {
      title:'Duyên nhà và hậu bối', effect:{hap:2, vir:1, fam:0.8},
      choices:[{label:'Gìn giữ và truyền lại', vir:1.5, hap:1.5, money:-20},{label:'Để người trẻ tự quyết', int:1, hap:1}],
      endings:['Câu chuyện được người đời sau kể lại như một nếp nhà đáng quý.', 'Mỗi người chọn một lối đi, song vẫn nhớ đến mối duyên thuở trước.']
    },
    {
      title:'Bí mật được hé mở', effect:{int:2, hap:-0.5, fam:0.5},
      choices:[{label:'Đi tìm sự thật đến cùng', int:2, hp:-1, fam:1},{label:'Chôn kín để giữ bình yên', hap:2, vir:-0.5}],
      endings:['Sự thật cuối cùng được phơi bày, khiến nhiều người nhìn chuyện cũ bằng con mắt khác.', 'Bí mật chìm xuống; điều bạn biết trở thành một lời dặn không nói thành tiếng.']
    }
  ];

const LIFE_EVENTS = [
  { min: 0, max: 7, name: 'Ấu thơ', events: [
    ['Nụ cười đầu tiên', 'Giữa ngày đông ảm đạm, nụ cười của bạn khiến cả nhà bỗng rộn ràng.', 'festival'],
    ['Tiếng ru sân chùa', 'Lời ru của người nuôi dưỡng lẫn tiếng chuông chùa gieo vào lòng bạn cảm giác bình yên.', 'reflect'],
    ['Bát cháo ấm', 'Nhà bên có một đứa trẻ thiếu ăn, trong bếp lại chỉ còn ít cháo nóng.', 'help'],
    ['Đêm sốt đầu đời', 'Bạn lên cơn sốt giữa đêm, người chăm sóc phải quyết định có mời lang y hay không.', 'health'],
    ['Chiếc lục lạc đồng', 'Một chiếc lục lạc cũ phát tiếng ngân lạ khiến bạn vô cùng tò mò.', 'explore'],
    ['Bước chân đầu tiên', 'Bạn chập chững bước qua khoảng sân gạch, té ngã rồi lại đứng lên.', 'train'],
    ['Người hàng xóm tốt bụng', 'Bà hàng xóm mang sang ít vải vụn và ngỏ ý giúp may áo ấm cho bạn.', 'help'],
    ['Mùa mưa dầm', 'Mái nhà dột liên miên khiến giấc ngủ của bạn chập chờn và người thân lo lắng.', 'health'],
    ['Cái nôi cũ', 'Một thanh gỗ của chiếc nôi đã mục, người nhà đang phân vân tự sửa hay nhờ thợ.', 'craft'],
    ['Bàn tay bà lão', 'Bà lão trong ngõ dạy người nuôi dưỡng cách chăm sóc trẻ những ngày trở trời.', 'advice'],
    ['Con mèo lạc', 'Mèo con ướt sũng nằm co ro ngoài bậc cửa, không ai biết nó từ đâu đến.', 'help'],
    ['Chợ phiên đầu đời', 'Bạn lần đầu theo người thân ra chợ, choáng ngợp trước tiếng rao và sắc màu.', 'explore'],
    ['Tiếng trống hội làng', 'Đêm hội, tiếng trống vang tới tận nhà, mọi người rủ nhau cùng ra sân đình.', 'festival'],
    ['Chén thuốc đắng', 'Lang y kê thuốc bổ nhưng vị đắng khiến bạn khóc mãi không thôi.', 'health'],
    ['Bạn nhỏ bên giếng', 'Một đứa trẻ vô tình làm đổ chiếc bình nước của bạn rồi ngượng ngùng xin lỗi.', 'forgive'],
    ['Chiếc diều giấy', 'Người anh họ mang giấy và nan tre tới, hứa chỉ bạn cách làm một cánh diều.', 'craft'],
    ['Trận mưa ngoài hiên', 'Những vệt mưa chảy thành dòng trên ngói, thế giới ngoài hiên như khoác áo mới.', 'explore'],
    ['Bài đồng dao đầu tiên', 'Đám trẻ xóm dưới dạy bạn một bài đồng dao có nhịp điệu vui tai.', 'art'],
    ['Tên của cây cỏ', 'Ông lão làm vườn chỉ cho bạn lá tía tô, rau má và những loài cỏ lạ.', 'learn'],
    ['Cánh đồng sau nhà', 'Người thân rủ bạn đi dọc bờ ruộng nhìn lúa non lay trong gió.', 'journey'],
    ['Chim sẻ gãy cánh', 'Một con chim sẻ va vào cửa sổ, nằm bất động bên gốc cau.', 'help'],
    ['Nồi cơm khê', 'Người trong nhà bất cẩn làm cháy nồi cơm, bữa tối trở nên căng thẳng.', 'family'],
    ['Khách lạ ghé cửa', 'Một người khách phương xa đến thăm, mang theo những câu chuyện chưa từng nghe.', 'advice'],
    ['Ô ăn quan dưới gốc đa', 'Lũ trẻ dùng sỏi vẽ bàn ô ăn quan, mời bạn cùng chơi thử.', 'art'],
    ['Chiếc bánh chia đôi', 'Bạn nhận được bánh mật ngon nhưng người bạn nhỏ đứng cạnh nhìn đầy mong đợi.', 'help'],
    ['Lạc giữa chợ đông', 'Trong khoảnh khắc buông tay người thân, bạn lạc giữa dòng người mua bán.', 'guard'],
    ['Bóng rối đêm trăng', 'Đoàn hát rong dựng màn bóng rối trước sân đình, các hình nhân nhảy múa kỳ lạ.', 'art'],
    ['Bài học giữ lời', 'Bạn đã hứa không hé lộ nơi người bạn giấu món quà sinh nhật.', 'secret'],
    ['Giỏ trứng vỡ', 'Trong lúc chơi, bạn va vào giỏ trứng của người bán hàng khiến vài quả nứt vỡ.', 'forgive'],
    ['Vũng bùn trước cổng', 'Sau trận mưa, bạn muốn tự bước qua vũng bùn mà không nhờ ai bế.', 'train'],
    ['Đèn dầu tắt giữa đêm', 'Ngọn đèn dầu bất ngờ tắt phụt, người lớn chỉ bạn tìm nguyên nhân.', 'craft'],
    ['Con thuyền giấy', 'Chiếc thuyền giấy trôi theo mương nhỏ, dẫn bạn tới một lối đi chưa từng thấy.', 'explore'],
    ['Sợi chỉ đỏ', 'Người thân buộc sợi chỉ đỏ lên cổ tay bạn với lời chúc bình an.', 'family'],
    ['Chuyện tổ tiên', 'Buổi tối, người lớn kể về một vị tổ tiên từng vượt núi cứu cả làng.', 'advice'],
    ['Mùa đông thiếu áo', 'Gió lạnh đầu mùa ập đến, chiếc áo bông năm trước không còn vừa nữa.', 'health'],
    ['Chú chó giữ nhà', 'Chú chó trong xóm sủa dữ dội khi người lạ tới gần cổng.', 'guard'],
    ['Gặp người kể chuyện', 'Một ông đồ qua đường kể về các anh hùng trong sách cổ, bạn nghe không chớp mắt.', 'learn'],
    ['Thảo dược ven suối', 'Người thân nhận ra một loại cây có thể dùng làm thuốc ở bờ suối.', 'health'],
    ['Tiếng sáo mục đồng', 'Âm sáo dìu dặt của cậu bé chăn trâu khiến bạn muốn học một giai điệu.', 'art'],
    ['Nắm cơm đường xa', 'Trên đường về, bạn thấy người hành khất ngồi đói trước cổng thôn.', 'help'],
    ['Chiếc răng sữa', 'Chiếc răng đầu tiên lung lay khiến bạn vừa sợ vừa háo hức.', 'health'],
    ['Lễ mừng sinh nhật', 'Gia đình chuẩn bị mâm cơm giản dị mừng thêm một tuổi cho bạn.', 'ritual'],
    ['Tìm đường về nhà', 'Lối tắt xuyên vườn tre xuất hiện, người bạn nhỏ rủ bạn thử đi.', 'explore'],
    ['Em bé hàng xóm khóc', 'Tiếng khóc của đứa trẻ bên nhà vang lên khi mẹ nó đang bận việc.', 'help'],
    ['Xếp chữ gỗ', 'Ông đồ tặng vài quân gỗ khắc chữ và chỉ bạn cách ghép thành tên mình.', 'learn'],
    ['Sau bức bình phong', 'Bạn nghe loáng thoáng một chuyện bí mật của người lớn phía sau bình phong.', 'secret'],
    ['Hạt giống trong tay', 'Một người làm vườn tặng bạn hạt giống, nhờ chăm sóc đến khi nảy mầm.', 'craft'],
    ['Lời hứa với người thân', 'Người nuôi dưỡng mong bạn giữ thói quen dậy sớm và nói lời lễ phép.', 'family'],
    ['Tranh nhau đồ chơi', 'Hai đứa trẻ cùng đòi một con quay gỗ, cuộc cãi vã càng lúc càng lớn.', 'dispute'],
    ['Đêm ngắm sao', 'Bầu trời làng quê rực sao, người lớn bảo mỗi người đều có một ngôi sao dẫn lối.', 'reflect']
  ]},
  { min: 8, max: 14, name: 'Thiếu niên', events: [
    ['Ngày đầu vào lớp', 'Thầy đồ gọi bạn lên đọc chữ trước lớp, dù bạn còn rất hồi hộp.', 'learn'],
    ['Bút lông gãy ngòi', 'Bút viết bị hỏng ngay trước buổi kiểm tra, một người bạn đề nghị giúp sửa.', 'craft'],
    ['Bạn cùng bàn nghèo khó', 'Người bạn cùng bàn thiếu tiền mua giấy, đành viết lên lá chuối.', 'help'],
    ['Cuộc thi thả diều', 'Làng tổ chức thi thả diều trên bãi cỏ, giải thưởng là một bộ sách cũ.', 'train'],
    ['Bài thơ dưới trăng', 'Thầy yêu cầu mỗi học trò ngâm một bài thơ trước đêm rằm.', 'art'],
    ['Bức thư thất lạc', 'Bạn tìm thấy lá thư chưa gửi, nét chữ cho thấy người viết đang rất lo lắng.', 'secret'],
    ['Điều tiếng sân trường', 'Có người đồn một học trò gian lận, cả lớp chia thành hai phe tranh cãi.', 'justice'],
    ['Người bạn bị bắt nạt', 'Một nhóm học trò lớn hơn chế giễu người bạn mới chuyển đến.', 'guard'],
    ['Đêm ôn thi', 'Kỳ khảo hạch sắp tới, bạn đang phân vân học khuya hay giữ sức.', 'balance'],
    ['Bàn cờ gỗ', 'Một kỳ thủ già rủ bạn chơi thử ván cờ dù biết bạn chưa có kinh nghiệm.', 'learn'],
    ['Hội võ đầu xuân', 'Võ sư trong vùng mở sân thử sức cho thanh thiếu niên.', 'train'],
    ['Vụ mùa thất bát', 'Mùa lúa mất thu khiến một số gia đình trong lớp phải nghỉ học giúp nhà.', 'charity'],
    ['Đứa trẻ bên cầu', 'Bạn thấy một em nhỏ khóc vì đánh rơi đồng tiền xuống suối.', 'help'],
    ['Thầy đồ nghiêm khắc', 'Thầy phạt cả lớp vì một người nói chuyện riêng, ai nấy đều bất mãn.', 'dispute'],
    ['Bức tranh hoa sen', 'Người họa công ghé trường mời học trò thử pha màu từ khoáng thạch.', 'art'],
    ['Phép tính tiền hàng', 'Chủ tiệm nhờ bạn kiểm lại sổ nợ và hứa trả chút thù lao.', 'trade'],
    ['Chuyến đò sang huyện', 'Một người bạn rủ đi đò sang huyện xem lễ hội sách cổ.', 'journey'],
    ['Bình mực bị đổ', 'Người ngồi cạnh sơ ý làm đổ mực lên bài tập bạn vừa hoàn thành.', 'forgive'],
    ['Thăm người bệnh', 'Bạn nghe tin thầy cũ bị ốm, bạn học rủ góp tiền mua thuốc.', 'health'],
    ['Truyền thuyết núi xanh', 'Một lão tiều phu kể về hang đá có khắc bia văn cổ trên sườn núi.', 'explore'],
    ['Người khách biết ngoại ngữ', 'Một thương nhân phương xa dạy vài tiếng lạ để đổi lấy nước uống.', 'learn'],
    ['Bản nhạc cũ', 'Trên gác sách có cuốn nhạc phổ bị bụi phủ, nét chấm nhạc còn nguyên.', 'art'],
    ['Cuộc đua thuyền con', 'Đám trẻ đóng thuyền lá, tổ chức cuộc đua dọc mương tưới.', 'craft'],
    ['Lời mời kết nghĩa', 'Một người bạn thân muốn cùng bạn lập lời thề giúp nhau đến lúc trưởng thành.', 'ritual'],
    ['Khoảnh sân vỡ ngói', 'Quả cầu mây của bạn làm vỡ mái ngói nhà hàng xóm.', 'repute'],
    ['Lần đầu bán hàng', 'Phiên chợ đông khách, người thân giao bạn trông một sạp rau.', 'bargain'],
    ['Chim ưng bị thương', 'Một chú chim lớn bị mắc bẫy ven đồi, người đi đường chẳng dám lại gần.', 'guard'],
    ['Trang sách bị xé', 'Một trang trong cuốn sách quý của lớp bị xé, ai cũng nghi ngờ lẫn nhau.', 'justice'],
    ['Làm đèn trung thu', 'Học trò cùng nhau làm đèn lồng cho lễ hội, nguyên liệu thì không đủ.', 'craft'],
    ['Bạn mới chuyển trường', 'Một học trò từ phương xa đến, chưa ai chịu ngồi cạnh vì giọng nói khác lạ.', 'help'],
    ['Luyện chữ ngày mưa', 'Mưa kéo dài khiến bạn phải ở nhà, trong tay có xấp giấy và thỏi mực.', 'learn'],
    ['Chiếc ví ở sân đình', 'Trên lối về, bạn nhặt được một chiếc ví đầy tiền nhưng không thấy chủ.', 'repute'],
    ['Lời rủ bắt cá', 'Đám bạn định xuống khúc sông sâu bắt cá để chứng tỏ lòng gan dạ.', 'guard'],
    ['Bài biện luận khó', 'Thầy giao đề tài về chữ hiếu và lòng trung, mỗi người phải nêu quan điểm.', 'reflect'],
    ['Chuyện tranh chấp ruộng', 'Hai nhà hàng xóm nhờ bạn đọc tờ khế ước vì họ không biết chữ.', 'dispute'],
    ['Chú ngựa non', 'Một con ngựa con bỏ chạy khỏi chuồng, chủ ngựa cầu cứu người đi đường.', 'guard'],
    ['Tập gói bánh tết', 'Gia đình chuẩn bị bánh đầu năm, bạn được giao phần buộc lạt.', 'family'],
    ['Khách thương hồ', 'Người buôn thuyền khoe tấm bản đồ các châu phủ và mời bạn xem.', 'explore'],
    ['Đêm kể chuyện ma', 'Đám trẻ định thức trắng ở miếu bỏ hoang để thử lòng dũng cảm.', 'journey'],
    ['Tặng sách cho em', 'Em nhỏ muốn mượn cuốn sách bạn giữ gìn rất kỹ.', 'help'],
    ['Cuộc thi viết đối', 'Huyện mở cuộc thi đối câu, người thắng được gặp vị học quan nổi tiếng.', 'chance'],
    ['Vườn thuốc của thầy', 'Thầy lang cần người giúp phân loại cây thuốc trước lúc phơi khô.', 'craft'],
    ['Bà cụ bán hoa', 'Một bà cụ lỡ chuyến chợ và còn nhiều bó hoa chưa bán được.', 'bargain'],
    ['Phát hiện sổ nợ sai', 'Bạn thấy sổ tiệm cộng nhầm khiến một người nghèo phải trả tiền quá mức.', 'justice'],
    ['Chuyện thi đua học chữ', 'Bạn thân vượt điểm trong bài khảo, lòng bạn vừa mừng vừa ganh tị.', 'reflect'],
    ['Ngày hội trồng cây', 'Dân làng cùng trồng cây trước miếu, mỗi học trò được giao một gốc non.', 'lead'],
    ['Mảnh gốm lạ', 'Bạn nhặt được mảnh gốm có hoa văn khác thường trong lúc đào đất.', 'explore'],
    ['Lời khuyên của tiên sinh', 'Thầy đồ dặn rằng học chữ phải đi đôi với học làm người.', 'advice'],
    ['Buổi chia tay đồng môn', 'Một học trò phải theo gia đình chuyển đi, cả lớp muốn tổ chức tiễn biệt.', 'festival'],
    ['Quyển nhật ký đầu tiên', 'Bạn có cuốn sổ trống và muốn ghi lại những suy nghĩ chỉ riêng mình biết.', 'reflect']
  ]},
  { min: 15, max: 24, name: 'Thanh niên', events: [
    ['Buổi ra mắt học quan', 'Một học quan huyện muốn gặp các thanh niên có chí tiến thủ để hỏi về đạo trị dân.', 'chance'],
    ['Lời mời làm học việc', 'Tiệm thuốc danh tiếng đang tuyển người học nghề nhưng yêu cầu kiên nhẫn nhiều năm.', 'mentor'],
    ['Chuyến hàng đầu xuân', 'Thương đoàn thiếu người ghi chép sổ sách trên chuyến đi xa đầu năm.', 'journey'],
    ['Cuộc đấu võ ven sông', 'Một võ sư trẻ thách mọi người so tài để chọn đệ tử.', 'train'],
    ['Cuốn sách bên đường', 'Bạn phát hiện bản chép tay cổ bị bỏ quên trên xe khách.', 'learn'],
    ['Bữa cơm với người thân', 'Người nuôi dưỡng hoặc thân hữu mong bạn ở nhà thêm một thời gian trước khi lập nghiệp.', 'family'],
    ['Cơ hội lên kinh', 'Một người quen có thể dẫn bạn lên kinh thành thử sức với vận may.', 'journey'],
    ['Thương vụ trà đầu đời', 'Chủ sạp trà đề nghị góp vốn nhỏ để bán trà vụ mới.', 'trade'],
    ['Lời thú nhận dưới mưa', 'Một người bạn lâu năm bất ngờ bày tỏ tình cảm trong cơn mưa chiều.', 'reflect'],
    ['Người thợ thủ công già', 'Bậc nghệ nhân sắp nghỉ nghề muốn truyền lại một bí quyết chế tác.', 'mentor'],
    ['Tranh cãi về tương lai', 'Bạn và người thân bất đồng về con đường công danh nên theo đuổi.', 'dispute'],
    ['Đêm trước kỳ thi', 'Cửa trường thi sắp mở, bạn đứng giữa hai lựa chọn ôn tiếp hay nghỉ ngơi.', 'balance'],
    ['Quán trọ bị trộm', 'Khách cùng phòng kêu mất tiền và ngỏ ý nhờ bạn tra hỏi người khả nghi.', 'justice'],
    ['Cô gái bên bến đò', 'Bạn gặp một người có cùng sở thích văn chương trong lúc đợi đò.', 'festival'],
    ['Lời rủ đi săn', 'Một nhóm bạn trẻ mời bạn vào rừng sâu tìm thú hiếm.', 'guard'],
    ['Kẻ lừa tiền ở chợ', 'Một tiểu thương đang bị kẻ gian giở trò cân thiếu hàng.', 'justice'],
    ['Bản hợp đồng mơ hồ', 'Người môi giới đề nghị ký giấy làm ăn, nhưng nhiều điều khoản không rõ ràng.', 'advice'],
    ['Tiệc rượu đồng niên', 'Bạn đồng niên tổ chức một cuộc gặp mặt bàn chí hướng tương lai.', 'festival'],
    ['Cầu gỗ bị gãy', 'Cây cầu vào làng đổ sau lũ, dân làng cần người góp công dựng lại.', 'lead'],
    ['Thơ đề quán rượu', 'Chủ quán treo thưởng cho bài thơ hay nhất về cảnh trăng trên sông.', 'art'],
    ['Giúp người dự thi nghèo', 'Một thí sinh ở xa thiếu phí trọ, sắp phải bỏ kỳ khảo.', 'charity'],
    ['Gặp bạn cũ thành đạt', 'Bạn học cũ nay giàu có, đề nghị giúp bạn bước chân vào thương hội.', 'chance'],
    ['Tập cưỡi ngựa', 'Một hộ vệ nhận dạy bạn cưỡi ngựa để đi đường xa an toàn.', 'train'],
    ['Hàng hóa thất lạc', 'Bạn phát hiện một kiện vải không có tên chủ trong kho chung.', 'repute'],
    ['Lễ mừng trưởng thành', 'Gia đình muốn tổ chức buổi lễ ghi dấu tuổi trưởng thành cho bạn.', 'ritual'],
    ['Mời làm thư lại', 'Huyện đường thiếu người sao chép công văn và có lời mời gửi tới bạn.', 'chance'],
    ['Nhặt được tấm bản đồ', 'Tấm bản đồ cũ chỉ tới một lối mòn thương nhân ít dùng.', 'explore'],
    ['Mối mai không ngờ', 'Một nhà quen biết ngỏ ý kết thân, nhưng bạn chưa hiểu người được giới thiệu.', 'advice'],
    ['Cứu người trên thuyền', 'Chiếc thuyền qua sông gặp gió lớn, một người rơi xuống nước.', 'guard'],
    ['Cuộc thi chế tác', 'Phường thợ công bố cuộc thi làm nông cụ nhẹ và bền.', 'craft'],
    ['Bí mật của đồng môn', 'Một người bạn nhận đã nhờ người viết hộ bài thi và cầu bạn giữ kín.', 'secret'],
    ['Lời mời dạy trẻ', 'Thôn bên thiếu thầy đồ, muốn bạn dạy chữ cho đám trẻ vào buổi tối.', 'help'],
    ['Mùa gặt cần người', 'Các hộ nông dân thiếu nhân lực trước cơn mưa lớn sắp tới.', 'lead'],
    ['Đầu tư vào lò gốm', 'Một xưởng gốm mới mở cần người góp tiền mua đất sét.', 'trade'],
    ['Lời khích bác tại võ quán', 'Một môn sinh cười nhạo xuất thân của bạn trước đám đông.', 'forgive'],
    ['Tìm người bảo lãnh', 'Bạn cần một người có uy tín giới thiệu để tham gia khoa khảo.', 'social'],
    ['Bệnh của người thân', 'Người nuôi dưỡng lâm bệnh, lang y nói cần thuốc hiếm.', 'health'],
    ['Tờ cáo thị tuyển quân', 'Triều đình tuyển thanh niên đi giữ biên thùy, thù lao khá hậu.', 'venture'],
    ['Sổ tay kinh doanh', 'Bạn tìm thấy cuốn sổ ghi giá hàng hóa ở nhiều vùng khác nhau.', 'learn'],
    ['Người thương giận dỗi', 'Một lời nói vô ý làm người bạn yêu quý tổn thương.', 'forgive'],
    ['Gặp người đánh đàn', 'Nghệ nhân lang thang mời bạn học khúc cổ cầm đổi lấy chỗ trọ.', 'art'],
    ['Lời đồn ở huyện đường', 'Tin đồn về một vụ án khiến nhiều người đòi bạn công khai lập trường.', 'repute'],
    ['Gánh hàng gặp bão', 'Một cơn giông ập tới khi bạn đang giúp vận chuyển hàng qua đèo.', 'guard'],
    ['Người bạn muốn lập nghiệp', 'Bạn thân mời góp vốn mở quán trà ở đầu phố.', 'trade'],
    ['Hội bàn việc đắp đê', 'Dân làng thiếu người lập kế hoạch sửa đê trước mùa lũ.', 'lead'],
    ['Lá thư từ kinh đô', 'Một người quen báo nơi kinh thành có cơ hội học tập mới.', 'journey'],
    ['Bữa tiệc sinh nhật bạn', 'Bạn được mời đến dự tiệc cùng một nhóm người mới quen.', 'social'],
    ['Đêm đọc kinh sử', 'Một đoạn kinh sử khó hiểu khiến bạn tranh luận mãi với bạn học.', 'reflect'],
    ['Thử việc ở xưởng bạc', 'Chủ xưởng đề nghị một tuần thử tay nghề với những món trang sức tinh xảo.', 'craft'],
    ['Ngã rẽ trước tuổi hai lăm', 'Hai con đường công danh và cuộc sống an ổn cùng mở ra, bạn phải cân nhắc.', 'balance']
  ]},
  { min: 25, max: 39, name: 'Trưởng thành', events: [
    ['Ruộng đất giáp ranh', 'Hai gia đình tranh chấp mốc ruộng và muốn nhờ bạn chứng kiến phân xử.', 'dispute'],
    ['Chuyến buôn xa đầu hạ', 'Đoàn hàng thiếu một người quản sổ khi đi qua ba châu phủ.', 'journey'],
    ['Dạy con đọc chữ', 'Một đứa trẻ trong nhà muốn học chữ nhưng người lớn ai cũng bận.', 'family'],
    ['Thăng chức bất ngờ', 'Người có quyền đề nghị bạn nhận trách nhiệm lớn hơn nhưng công việc rất nặng.', 'chance'],
    ['Kho hàng thiếu hụt', 'Bạn phát hiện số hàng tồn kho không khớp với sổ sách của phường.', 'justice'],
    ['Sửa mái nhà sau bão', 'Gió lớn làm hỏng mái nhà của vài hộ nghèo trong ngõ.', 'charity'],
    ['Tiệc mừng tân gia', 'Người bạn thân vừa xây nhà mới, mời bạn tới chung vui.', 'festival'],
    ['Đơn thuốc cho ân nhân', 'Người từng nuôi dưỡng bạn ốm kéo dài, thầy lang khuyên dùng loại thuốc khá đắt.', 'health'],
    ['Bản vẽ kênh dẫn nước', 'Một người thợ đưa ra ý tưởng dẫn nước vào đồng nhưng thiếu người thực hiện.', 'craft'],
    ['Chuyện vợ chồng bất hòa', 'Trong nhà xảy ra tranh luận về chuyện chi tiêu và dạy dỗ con trẻ.', 'forgive'],
    ['Khách quý ghé thăm', 'Một vị có danh tiếng tới thăm, ngỏ ý bàn việc học và làm ăn.', 'social'],
    ['Mảnh đất ven sông', 'Người bán chào một mảnh đất rẻ nhưng mùa mưa thường bị ngập.', 'venture'],
    ['Gặp nạn trên đường quan', 'Một đoàn xe gãy trục giữa đường, khách đi đường đang cần trợ giúp.', 'help'],
    ['Tranh luận ở nha môn', 'Hai thư lại bất đồng về cách xử lý tờ đơn của người dân.', 'dispute'],
    ['Thương hội mời nhập cuộc', 'Một thương hội lớn muốn bạn góp vốn và cho tham gia các chuyến hàng chung.', 'trade'],
    ['Người học việc lỡ tay', 'Một thợ trẻ làm hỏng món hàng quan trọng rồi cúi đầu xin tha lỗi.', 'forgive'],
    ['Thầy cũ nhờ giúp', 'Vị thầy từng dạy bạn nay thiếu giấy bút cho lớp học nghèo.', 'charity'],
    ['Khám bệnh sau ngày dài', 'Những cơn đau lưng xuất hiện sau nhiều tháng làm việc liên tục.', 'health'],
    ['Hội thơ nơi phủ huyện', 'Văn nhân khắp nơi tụ họp bình thơ và mời bạn tham dự.', 'art'],
    ['Giao kèo mua lụa', 'Thương nhân muốn mua cả lô lụa với giá hấp dẫn nhưng đòi giao gấp.', 'bargain'],
    ['Người quen vay tiền', 'Một người họ hàng tới xin vay tiền chữa lại chiếc thuyền sinh kế.', 'help'],
    ['Trẻ mồ côi trước cổng', 'Một đứa trẻ thất lạc gia đình tìm tới nhà bạn xin bát cơm.', 'help'],
    ['Mưa đá phá mùa', 'Ruộng vườn quanh vùng bị mưa đá phá hỏng, dân làng bàn nhau tái canh.', 'lead'],
    ['Chuyện tố cáo tham ô', 'Bạn nghe được dấu hiệu tham ô trong đợt phát lương thực cứu đói.', 'justice'],
    ['Đêm canh con ốm', 'Trẻ nhỏ trong nhà sốt cao, bạn phải gác lại một buổi làm quan trọng.', 'family'],
    ['Lời mời dạy võ', 'Võ quán trong thành mời bạn phụ trách một buổi luyện tập cho học trò.', 'train'],
    ['Bí quyết làm men gốm', 'Một nghệ nhân già xin bạn thử công thức men gốm mới chưa từng bán ra.', 'craft'],
    ['Hội chợ châu phủ', 'Hội chợ sắp mở, nhiều thương gia đến tìm người hợp tác phân phối hàng.', 'trade'],
    ['Thư nặc danh đe dọa', 'Bạn nhận lá thư yêu cầu im lặng về một vụ bất công từng chứng kiến.', 'guard'],
    ['Đội thợ thiếu người', 'Xưởng chế tác gần nhà có nhiều đơn đặt hàng nhưng nhân công không đủ.', 'lead'],
    ['Một đêm không ngủ', 'Bạn suy tính chuyện cơ nghiệp đến gần sáng, nhận ra mình đã bỏ quên sức khỏe.', 'reflect'],
    ['Hàng giả tràn chợ', 'Một số sạp hàng làm giả dấu hiệu của xưởng uy tín, khiến khách nhầm lẫn.', 'repute'],
    ['Người bạn thất nghiệp', 'Bạn thân vừa mất việc và mong bạn giúp tìm một công việc chân chính.', 'social'],
    ['Sứ giả đi ngang', 'Đoàn sứ giả dừng chân tại trấn, cần người am hiểu phong tục địa phương.', 'chance'],
    ['Lễ giỗ trong họ', 'Các nhánh gia tộc bất đồng về chuyện tổ chức lễ giỗ tổ tiên.', 'ritual'],
    ['Chiếc rương cũ của cha', 'Gia đình tìm thấy rương sách và giấy tờ cũ của người cha đã khuất.', 'learn'],
    ['Làng xóm gặp hạn', 'Giếng làng cạn nước khiến nhiều hộ phải đi xa gánh từng thùng.', 'charity'],
    ['Đối thủ tung tin xấu', 'Đối thủ làm ăn thêu dệt chuyện thất thiệt về bạn trước các khách quen.', 'repute'],
    ['Nối lại bạn cũ', 'Một người bạn thuở nhỏ bất ngờ trở về sau nhiều năm xa quê.', 'social'],
    ['Bữa tối thiếu vắng', 'Công việc liên miên khiến nhiều ngày bạn không ngồi ăn cùng gia đình.', 'family'],
    ['Phát hiện giếng cổ', 'Trong lúc đào móng nhà, thợ tìm thấy miệng giếng có hoa văn kỳ lạ.', 'explore'],
    ['Góp tiền sửa trường', 'Trường làng xuống cấp, thầy đồ xin các gia đình khá giả chung tay sửa.', 'charity'],
    ['Tranh chấp nợ cũ', 'Một chủ nợ tìm tới người nghèo đòi khoản tiền có giấy tờ mập mờ.', 'justice'],
    ['Cuộc hội ngộ đêm xuân', 'Nhóm đồng niên muốn tổ chức buổi gặp lại sau mười năm lập nghiệp.', 'festival'],
    ['Chuyến áp tải nguy hiểm', 'Thương đoàn cần người đi cùng qua vùng núi thường có cướp.', 'venture'],
    ['Đề nghị làm quan xa', 'Có cơ hội nhận công vụ ở huyện xa nhưng phải rời quê nhiều năm.', 'chance'],
    ['Con hỏi về lẽ phải', 'Một đứa trẻ hỏi vì sao người tốt đôi khi vẫn chịu thiệt thòi.', 'advice'],
    ['Sổ thu chi đầu năm', 'Bạn nhận ra vài khoản chi nhỏ cộng dồn thành gánh nặng lớn.', 'balance'],
    ['Nghiệp đoàn tranh công', 'Hai nhóm thợ cùng nhận công lao cho một công trình đã hoàn tất.', 'dispute'],
    ['Ngọn đèn trong thư phòng', 'Giữa bộn bề, bạn tìm được một đêm yên tĩnh để đọc lại ước mơ tuổi trẻ.', 'reflect']
  ]},
  { min: 40, max: 59, name: 'Trung niên', events: [
    ['Truyền nghề cho hậu bối', 'Người học việc xin bạn chỉ một bí quyết mà cả đời bạn dày công tích lũy.', 'mentor'],
    ['Con cái muốn đi xa', 'Một người con muốn rời quê tìm con đường riêng khiến gia đình lo lắng.', 'family'],
    ['Bệnh cũ tái phát', 'Vết thương nhiều năm trước trở đau khi trời trở lạnh.', 'health'],
    ['Đề nghị mở chi nhánh', 'Bạn làm ăn gửi thư mời mở cơ sở ở một vùng đất chưa quen.', 'trade'],
    ['Đối thủ xin hòa', 'Người từng cạnh tranh gay gắt nay đến xin chấm dứt hiềm khích.', 'forgive'],
    ['Lễ mừng thọ trưởng bối', 'Gia đình bàn chuyện tổ chức lễ mừng thọ cho bậc trưởng bối.', 'ritual'],
    ['Người làm lâu năm', 'Một người giúp việc cũ mắc lỗi nhưng đã tận tâm với bạn nhiều năm.', 'forgive'],
    ['Vườn cây lâu năm', 'Vườn cây gia đình bắt đầu cho quả ngon, có người muốn mua cả khu vườn.', 'bargain'],
    ['Hội đồng hương', 'Hội đồng hương đề nghị bạn làm người đứng đầu cuộc quyên góp cứu tế.', 'lead'],
    ['Cửa hàng lỗ vốn', 'Một cửa hàng quen đang thua lỗ và mời bạn cứu giúp.', 'venture'],
    ['Báu vật bị nghi giả', 'Món cổ vật bạn cất giữ bị người am hiểu cho rằng không đúng niên đại.', 'learn'],
    ['Tết xa người thân', 'Bạn có thể ở lại xử lý công việc hoặc về quê sum họp dịp tết.', 'family'],
    ['Con rể xin lập nghiệp', 'Một người trẻ trong họ muốn vay vốn mở cơ sở buôn bán.', 'help'],
    ['Lão hữu gặp nạn', 'Một người bạn lâu năm bị bệnh nặng và cần người chăm sóc.', 'health'],
    ['Chuyện đất tổ tiên', 'Hai nhánh họ tranh luận về việc giữ hay bán khu đất chung.', 'dispute'],
    ['Đợt dịch qua làng', 'Dịch bệnh xuất hiện ở vùng lân cận, dân làng chưa thống nhất cách phòng tránh.', 'lead'],
    ['Kho lương lúc đói kém', 'Lương thực khan hiếm, người dân mong các nhà khá giả chia sẻ kho dự trữ.', 'charity'],
    ['Lời mời đến phủ lớn', 'Một vị quyền quý mời bạn tới dự yến tiệc để bàn công việc.', 'social'],
    ['Cây cầu qua năm tháng', 'Cây cầu bạn từng giúp dựng đã hư hỏng, cần sửa trước mùa mưa.', 'craft'],
    ['Thư từ người thân xa xứ', 'Một người thân ở phương xa gửi thư báo cảnh sống khó khăn.', 'help'],
    ['Thầy cũ qua đời', 'Tin thầy cũ tạ thế đến, bạn nhớ lại lời dạy đã thay đổi đời mình.', 'ritual'],
    ['Cơ hội được tiến cử', 'Một người có quyền đề nghị giới thiệu bạn vào chức vụ lớn hơn.', 'chance'],
    ['Đêm mưa nhớ tuổi trẻ', 'Bạn tình cờ tìm thấy đồ vật gắn với giấc mơ chưa thực hiện khi còn trẻ.', 'reflect'],
    ['Khách hàng muốn độc quyền', 'Thương nhân lớn muốn mua độc quyền sản phẩm của xưởng bạn.', 'bargain'],
    ['Tình nghĩa với xóm nghèo', 'Xóm dưới bị lũ cuốn nhiều nhà cửa, bạn nhận được lời kêu gọi giúp đỡ.', 'charity'],
    ['Một lần nhận sai', 'Bạn nhận ra quyết định cũ khiến người dưới quyền chịu thiệt.', 'repute'],
    ['Người quản kho gian dối', 'Những chứng từ bất thường cho thấy kho hàng có thể bị thất thoát.', 'justice'],
    ['Đám cưới của người con', 'Gia đình chuẩn bị hôn lễ cho con và mong bạn quyết chuyện lễ nghi.', 'festival'],
    ['Lời rủ lên núi dưỡng sinh', 'Một người bạn mời bạn lên núi vài tuần để nghỉ ngơi sau năm dài.', 'journey'],
    ['Dấu hiệu suy nhược', 'Bạn dễ mệt sau khi leo cầu thang, lang y khuyên giảm việc.', 'health'],
    ['Thương vụ muối quy mô lớn', 'Thương hội đưa ra hợp đồng buôn muối có lợi nhưng đường đi nguy hiểm.', 'venture'],
    ['Gia phả thiếu trang', 'Bạn phát hiện gia phả gia đình thiếu một đoạn quan trọng về đời trước.', 'explore'],
    ['Lớp học miễn phí', 'Thầy đồ nhờ bạn hỗ trợ lớp học chữ cho trẻ nghèo.', 'charity'],
    ['Hòa giải hai người con', 'Hai người con cãi nhau chuyện chia việc chăm sóc gia đình.', 'dispute'],
    ['Bạn cũ hồi hương', 'Người bạn năm xưa trở lại với nhiều câu chuyện từ kinh đô.', 'social'],
    ['Cánh đồng bạc màu', 'Một vùng ruộng trong họ cạn màu mỡ, cần đổi phương thức canh tác.', 'craft'],
    ['Thợ giỏi đòi tăng lương', 'Người thợ chủ chốt xin mức thù lao cao hơn sau nhiều năm làm việc.', 'bargain'],
    ['Danh tiếng bị lợi dụng', 'Kẻ lạ lấy tên bạn để bán hàng dỏm trong vùng.', 'repute'],
    ['Cơn bão ở cửa biển', 'Tin tàu hàng gặp bão tới nơi, người thân các thủy thủ vô cùng lo sợ.', 'guard'],
    ['Dạy con quản tiền', 'Bạn muốn chỉ cho người con đã lớn cách giữ của và sử dụng tiền đúng mực.', 'mentor'],
    ['Một người bạn cô độc', 'Bạn bè cùng tuổi lần lượt tản mác, một người thân quen nay sống một mình.', 'help'],
    ['Bàn chuyện xây thư viện', 'Huyện dự định dựng thư viện công nhưng ngân quỹ còn thiếu.', 'lead'],
    ['Người trẻ phản biện', 'Một người học việc chất vấn phương pháp cũ của bạn trước đám đông.', 'advice'],
    ['Trận bệnh mùa thu', 'Vài ngày liền bạn mất ngủ và ho nhẹ, mọi người khuyên tìm thầy thuốc.', 'health'],
    ['Lời mời làm trưởng tộc', 'Gia tộc muốn bạn đứng ra lo các lễ nghi và hòa giải tranh chấp.', 'lead'],
    ['Đổi mới nghề cũ', 'Một kỹ thuật mới xuất hiện, có thể nâng hiệu quả nhưng phải tập lại từ đầu.', 'learn'],
    ['Bữa rượu không lời', 'Người bạn từng thân thiết lâu ngày gặp lại nhưng giữa hai người có khúc mắc.', 'forgive'],
    ['Lời bàn về hậu vận', 'Gia đình hỏi bạn có dự định nghỉ ngơi và giao bớt công việc hay chưa.', 'balance'],
    ['Kho báu từ thiện', 'Một khoản tiền bất ngờ đến tay bạn, nhiều người rủ dùng làm việc nghĩa.', 'charity'],
    ['Tâm sự bên bếp lửa', 'Trong đêm đông, người thân hỏi điều gì khiến bạn hài lòng nhất về đời mình.', 'reflect']
  ]},
  { min: 60, max: 94, name: 'Lão niên', events: [
    ['Buổi sáng chống gậy', 'Bạn nhận ra bước chân đã chậm hơn trên con đường quen thuộc trước nhà.', 'health'],
    ['Cháu nhỏ xin kể chuyện', 'Đứa cháu mong nghe lại chuyện bạn từng lập nghiệp thời trai trẻ.', 'mentor'],
    ['Chia lại sách quý', 'Tủ sách chất đầy những cuốn khó kiếm, bạn phân vân giữ hay tặng người trẻ.', 'charity'],
    ['Lễ chúc thọ', 'Hàng xóm muốn tổ chức buổi mừng thọ giản dị để chúc bạn trường an.', 'ritual'],
    ['Lời nhắn từ bạn cũ', 'Một tri kỷ nhiều năm không gặp gửi thư xin bạn tới thăm lần cuối.', 'journey'],
    ['Mùa đông trở lạnh', 'Trời lạnh khiến xương khớp đau nhức, người nhà khuyên bạn nghỉ trong nhà.', 'health'],
    ['Cháu đầu tiên học chữ', 'Đứa cháu mang bài tập tới, nhờ bạn chỉ lại những chữ khó.', 'learn'],
    ['Chiếc hộp kỷ vật', 'Bạn tìm thấy hộp kỷ vật cũ chứa một tấm ảnh vẽ và lá thư chưa gửi.', 'reflect'],
    ['Chuyện gia sản đời sau', 'Con cháu hỏi ý bạn về cách sử dụng gia sản sao cho công bằng.', 'dispute'],
    ['Người hàng xóm góa bụa', 'Một cụ già sống đơn độc gần nhà thiếu người trò chuyện những ngày mưa.', 'help'],
    ['Chăm vườn thảo mộc', 'Bạn muốn trồng thêm thuốc quý nhưng sức lực không còn như trước.', 'craft'],
    ['Lời mời dự hội lão', 'Hội người cao tuổi mời bạn tới bàn việc chăm sóc những người neo đơn.', 'social'],
    ['Cháu muốn rời quê', 'Một đứa cháu sắp lên kinh thành, mong được nghe lời khuyên trước lúc đi.', 'advice'],
    ['Giấc mơ thời thiếu niên', 'Bạn mơ thấy lớp học cũ và thức dậy với nhiều hoài niệm.', 'reflect'],
    ['Cây cổ thụ bên đình', 'Cây đa trăm năm bị sâu bệnh, dân làng đang bàn chuyện cứu chữa.', 'charity'],
    ['Món nợ ân tình', 'Người từng giúp bạn thuở cơ hàn nay lâm cảnh thiếu thốn.', 'help'],
    ['Cơn ho kéo dài', 'Bạn ho nhiều đêm liên tiếp, người nhà lo lắng tìm thầy thuốc.', 'health'],
    ['Gia tộc bất đồng', 'Con cháu tranh luận về việc giữ đất tổ hay chia ra làm ăn riêng.', 'dispute'],
    ['Viết lại hồi ký', 'Người cháu đề nghị ghi chép cuộc đời để hậu thế học từ chuyện đã qua.', 'craft'],
    ['Mùa xuân gặp cố nhân', 'Người bạn cũ ghé thăm mang theo món quà gắn với thuở hàn vi.', 'festival'],
    ['Đánh cờ ở sân đình', 'Một cụ già trong làng thường rủ bạn đánh cờ để giết thời gian.', 'art'],
    ['Ngôi mộ cần chăm sóc', 'Mộ phần người thân đã lâu không được sửa sang, cỏ mọc um tùm.', 'ritual'],
    ['Người con xin chỉ dạy', 'Người con đã trưởng thành vẫn tìm tới hỏi bạn cách xử trí một khó khăn.', 'mentor'],
    ['Lời rủ đi thuyền', 'Bạn cũ muốn cùng bạn dạo thuyền trên sông như nhiều năm trước.', 'journey'],
    ['Một ngày mưa yên ả', 'Mưa rơi ngoài hiên, bạn có thể dành trọn ngày ngồi nhớ lại chuyện đời.', 'reflect'],
    ['Tấm bia tưởng niệm', 'Dân làng muốn khắc tên những người từng giúp xây cầu, trong đó có bạn.', 'repute'],
    ['Kẻ giả danh con cháu', 'Một người lạ tự nhận họ hàng tới xin tiền và đưa ra bằng chứng sơ sài.', 'justice'],
    ['Cháu nhỏ mắc bệnh', 'Đứa cháu trong họ đau ốm, gia đình cần tiền mua thuốc.', 'health'],
    ['Giao lại chìa khóa kho', 'Người trong nhà đề nghị bạn bàn giao việc quản lý kho lương cho lớp trẻ.', 'balance'],
    ['Thầy thuốc dưỡng sinh', 'Thầy thuốc khuyên bạn đổi thói quen sinh hoạt để sống khỏe hơn.', 'advice'],
    ['Hộp đàn phủ bụi', 'Bạn tìm thấy nhạc cụ từng yêu thích nhưng đã lâu không chạm tới.', 'art'],
    ['Bữa cơm ba thế hệ', 'Cả nhà đoàn tụ hiếm hoi, người lớn trẻ nhỏ cùng chờ bạn khai tiệc.', 'family'],
    ['Bờ ao ngày xưa', 'Nơi bạn từng chơi thuở bé nay đổi khác, chỉ còn hàng tre quen thuộc.', 'reflect'],
    ['Cuộc tranh luận trong họ', 'Hai nhánh gia đình bất đồng về ghi chép tổ tiên trong gia phả.', 'dispute'],
    ['Tấm áo mùa rét', 'Một người già neo đơn không đủ tiền mua áo bông trong đợt rét mới.', 'charity'],
    ['Gặp người cháu hiếu học', 'Một đứa cháu muốn xin bộ sách để theo đuổi kỳ thi lớn.', 'help'],
    ['Lễ hội cuối năm', 'Sân đình rộn ràng, dân làng muốn mời bạn ngồi hàng ghế danh dự.', 'festival'],
    ['Nghề cũ thiếu người kế nghiệp', 'Nghề bạn từng gắn bó không còn ai đủ kiên nhẫn theo đuổi.', 'mentor'],
    ['Chuyến thăm quê tổ', 'Con cháu rủ bạn trở lại quê gốc, nơi đã xa cách hàng chục năm.', 'journey'],
    ['Câu chuyện người xưa', 'Một vị lão nhân kể về biến cố lịch sử khác hẳn những gì sách ghi.', 'learn'],
    ['Chiếc nhẫn kỷ niệm', 'Món trang sức cũ gợi lại người bạn đời và những năm tháng sóng gió.', 'reflect'],
    ['Ngày sửa lại gia phả', 'Bạn phát hiện tên một nhánh họ bị bỏ sót trong gia phả gia đình.', 'justice'],
    ['Một người trẻ nóng nảy', 'Hậu bối cãi vã tại tiệc họ, mọi người mong bạn hòa giải.', 'forgive'],
    ['Hội ngâm thơ trùng cửu', 'Các lão hữu tụ họp ngâm thơ, có người nhờ bạn viết lời mở hội.', 'art'],
    ['Chuyện tiền dưỡng già', 'Gia đình lo bạn tiêu quá nhiều cho người khác mà không chừa tiền thuốc men.', 'balance'],
    ['Bệnh nhân cùng phòng', 'Trong lần thăm lang y, bạn gặp một người bệnh không có ai chăm sóc.', 'help'],
    ['Dặn dò trước mùa mưa', 'Bạn muốn truyền cho con cháu những kinh nghiệm phòng lũ từng cứu cả nhà.', 'mentor'],
    ['Căn phòng bỏ trống', 'Người trong họ định dùng phòng cũ của bạn làm kho, khiến bạn phân vân.', 'family'],
    ['Dòng sông qua nhiều đời', 'Ngồi bên bến cũ, bạn nhìn trẻ nhỏ nô đùa và nhận ra thời gian trôi rất nhanh.', 'reflect'],
    ['Lời hẹn ngày mai', 'Một người cháu hẹn ngày mai trở lại nghe bạn kể nốt chuyện đời còn dang dở.', 'family']
  ]}
];

  // 130 tình huống mới, dùng bộ bốn lựa chọn FOUR_CHOICE_ACTIONS.
// 22 + 22 + 22 + 22 + 21 + 21 = 130; mỗi tựa đề và câu chuyện đều riêng.
const EXTRA_LIFE_EVENTS = [
  { min: 0, max: 7, events: [
    ['Bàn tay bé xíu', 'Bàn tay bạn nắm chặt ngón tay người chăm sóc lần đầu tiên, cả nhà rưng rưng xúc động.', 'care4'],
    ['Chiếc khăn tã mới', 'Chiếc khăn giữ ấm đã sờn, người chăm sóc phải tìm cách thay thế giữa mùa lạnh.', 'care4'],
    ['Tiếng khóc giữa canh ba', 'Bạn khóc mãi không nín trong đêm, khiến người trong nhà vừa sốt ruột vừa lo.', 'care4'],
    ['Chiếc chăn bạc màu', 'Một người hàng xóm đề nghị tặng chiếc chăn cũ cho bạn giữa đợt gió rét.', 'care4'],
    ['Ngày đầu mọc tóc', 'Người nuôi dưỡng muốn tổ chức một nghi lễ nhỏ mừng bạn lớn thêm một chút.', 'care4'],
    ['Gió độc cuối mùa', 'Khí trời chuyển lạnh đột ngột, người thân tranh luận về cách giữ ấm cho bạn.', 'care4'],
    ['Khóm hoa trong sân', 'Bạn phát hiện một loài hoa nở sớm và muốn biết vì sao nó khác những cây còn lại.', 'explore4'],
    ['Trò vẽ hình bằng đất', 'Một đứa trẻ chỉ cách lấy que tre vạch hình con vật lên nền đất ẩm.', 'craft4'],
    ['Trốn tìm sau đình', 'Bạn bè rủ chơi trốn tìm, nhưng có một bạn mới rụt rè đứng bên ngoài.', 'social4'],
    ['Chiếc ô bị gió cuốn', 'Chiếc ô giấy của bà cụ bị gió thổi bay xuống con dốc đầy đá.', 'rescue4'],
    ['Đường mòn tới giếng làng', 'Đám trẻ kể về lối tắt tới giếng cổ nơi có nhiều loài côn trùng lạ.', 'explore4'],
    ['Vườn rau của bà', 'Một cụ già lưng còng khó tưới hết luống rau trước khi trời tối.', 'help4'],
    ['Tranh con quay gỗ', 'Hai người bạn tranh nhau con quay, cả hai đều khăng khăng mình tới trước.', 'conflict4'],
    ['Đêm tập kể chuyện', 'Người trong nhà khuyến khích bạn kể lại một câu chuyện bằng trí tưởng tượng.', 'art4'],
    ['Lồng đèn rách giấy', 'Chiếc đèn bạn cất công làm bị rách ngay trước đêm rước đèn.', 'craft4'],
    ['Quả ổi trên cành cao', 'Một quả ổi chín thơm nằm ở cành cây ngoài tầm với, đám bạn thách bạn hái.', 'risk4'],
    ['Vết trầy đầu gối', 'Sau buổi chạy chơi, đầu gối bạn xước và đau, khiến người chăm sóc lo lắng.', 'health4'],
    ['Mẫu bánh bằng bột nếp', 'Bà hàng xóm mời đám trẻ giúp làm những chiếc bánh nếp hình con thú.', 'festival4'],
    ['Lời mời tới nhà bạn', 'Một người bạn mới mời bạn sang chơi nhưng nhà ở tận cuối xóm.', 'social4'],
    ['Thảm cỏ ven suối', 'Bãi cỏ ven dòng suối có những hòn đá tròn nhẵn khiến bạn tò mò.', 'explore4'],
    ['Cầu đá rêu phong', 'Những phiến đá cũ trên cây cầu nhỏ có ký hiệu mà chẳng ai giải thích được.', 'explore4'],
    ['Lời xin lỗi muộn', 'Người bạn từng làm hỏng đồ chơi của bạn nay mang món quà nhỏ tới xin lỗi.', 'conflict4']
  ]},
  { min: 8, max: 14, events: [
    ['Kỳ thi chép văn', 'Thầy đồ ra đề chép một đoạn kinh điển thật đẹp và không được sai chữ.', 'study4'],
    ['Bài học lòng trung', 'Lớp học tranh luận liệu lòng trung nghĩa có quan trọng hơn sự thật hay không.', 'justice4'],
    ['Tranh tài cờ vây', 'Một học trò nổi tiếng giỏi cờ tuyên bố ai thắng sẽ được nhận sách quý.', 'art4'],
    ['Quà vặt không đủ chia', 'Chỉ còn ba chiếc bánh cho bốn người bạn cùng đi chơi.', 'help4'],
    ['Tờ giấy khảo thất lạc', 'Một bạn học mất bài khảo và khóc vì sợ thầy hiểu nhầm là lười biếng.', 'justice4'],
    ['Vượt sông đưa sách', 'Nước sông dâng cao đúng ngày trường bên kia bờ cần chuyển sách mới.', 'rescue4'],
    ['Bạn học phải bỏ trường', 'Người bạn học giỏi định nghỉ học để phụ cha mẹ bán hàng trả nợ.', 'help4'],
    ['Tập bơi mùa hạ', 'Lũ trẻ hẹn ra ao tập bơi, nhưng có người chưa bao giờ xuống nước.', 'risk4'],
    ['Tiếng chuông báo cháy', 'Ngọn lửa bùng lên từ góc chợ, dân làng hoảng hốt gọi nhau cứu hàng.', 'duty4'],
    ['Tin đồn mất gà', 'Một nhà mất gà rồi nghi oan cho người học trò nghèo nhất lớp.', 'conflict4'],
    ['Đánh đàn trước lễ', 'Thầy nhạc muốn bạn biểu diễn một khúc ngắn trong buổi lễ đầu xuân.', 'art4'],
    ['Thầy đồ cần người phụ', 'Thầy đồ đang thiếu người sắp xếp sách và chấm bài tập cho học trò nhỏ.', 'mentor4'],
    ['Một đồng thưởng lạ', 'Bạn được thưởng một đồng bạc vì trả lại đồ thất lạc và chưa biết dùng làm gì.', 'fortune4'],
    ['Buổi học buôn bán', 'Chủ hàng nhờ bạn tính lợi nhuận của một chuyến gạo để thử tài số học.', 'trade4'],
    ['Bức tranh dính mưa', 'Tranh của nhóm học trò bị mưa thấm ướt trước lúc đem tới hội trường.', 'craft4'],
    ['Bản đồ trên vách lớp', 'Bạn thấy một vùng đất trên bản đồ cũ có tên khác hẳn trong sách mới.', 'explore4'],
    ['Tâm sự của bạn cùng lớp', 'Bạn thân kể chuyện gia đình khó khăn rồi cầu bạn đừng tiết lộ.', 'secret4'],
    ['Cụ già giữa đường', 'Một cụ già gánh củi nặng đứng chờ qua con đường đông xe ngựa.', 'help4'],
    ['Đố vui cuối mùa', 'Thầy đưa ra ba câu đố hiểm hóc và hứa thưởng cho ai giải được.', 'study4'],
    ['Chiếc bút bị lấy mất', 'Bạn phát hiện chiếc bút mới mua ở trong cặp người khác nhưng chưa rõ lý do.', 'justice4'],
    ['Khách tới xem tài', 'Người có chức sắc bất ngờ ghé lớp muốn nghe học trò đối đáp.', 'repute4'],
    ['Hẹn dưới gốc bàng', 'Người bạn sắp chuyển đi xin bạn tới gốc bàng để nói lời chia tay.', 'friendship4']
  ]},
  { min: 15, max: 24, events: [
    ['Tuyển người vào phủ huyện', 'Phủ huyện công bố tuyển thư lại mới, yêu cầu vừa giỏi chữ vừa nhanh nhạy.', 'career4'],
    ['Đêm luyện đề khoa thi', 'Trước ngày thi, bạn vẫn chưa thuộc hết một thiên kinh nghĩa rất dài.', 'study4'],
    ['Lời rủ buôn tơ lụa', 'Một thương nhân đồng niên muốn cùng bạn mang lụa sang huyện kế bên.', 'trade4'],
    ['Thuyền hàng mắc cạn', 'Thuyền chở gốm vướng vào bãi cát, chủ thuyền cầu cứu người đi đường.', 'rescue4'],
    ['Đạo sĩ luận vận mệnh', 'Một đạo sĩ lang thang hứa tiết lộ vận mệnh nếu bạn chịu nghe ông giảng.', 'reflect4'],
    ['Người bạn cầu cứu trong đêm', 'Bạn thân gõ cửa lúc trời tối, bảo vừa bị kẻ gian đe dọa.', 'friendship4'],
    ['Cửa hiệu cần quản lý', 'Một chủ tiệm mời bạn đứng quầy trong mùa cao điểm và trả công hậu hĩnh.', 'career4'],
    ['Khoản nợ ở quán trọ', 'Bạn ở cùng phòng bỏ đi, để lại khoản nợ mà chủ quán bắt bạn giải trình.', 'conflict4'],
    ['Bức thư tình chưa gửi', 'Bạn viết những dòng tình cảm chân thật nhưng lại ngập ngừng trước lúc gửi thư.', 'friendship4'],
    ['Thi vẽ tranh thủy mặc', 'Họa viện tổ chức cuộc thi vẽ cảnh sông núi với giải thưởng quý giá.', 'art4'],
    ['Bia đá trên đỉnh núi', 'Một người đi rừng kể về tấm bia cổ khắc chữ trên đỉnh núi xa.', 'explore4'],
    ['Bán sách mua thuốc', 'Người thân cần thuốc quý, trong nhà chỉ còn vài cuốn sách có giá trị.', 'help4'],
    ['Võ quan tuyển hộ vệ', 'Một vị võ quan tổ chức khảo võ để chọn người hộ tống đoàn xe.', 'risk4'],
    ['Lời nhờ bảo lãnh', 'Một người quen xin bạn đứng tên bảo đảm cho món nợ làm ăn.', 'justice4'],
    ['Chiếc trâm của thủ quỹ', 'Thủ quỹ đánh rơi chiếc trâm vàng ở quán trà, bạn là người nhặt được.', 'repute4'],
    ['Tranh luận sách cổ', 'Hai thư sinh cãi nhau vì cách diễn giải một câu trong kinh sách.', 'study4'],
    ['Giông bão nơi xa quê', 'Bạn gặp cơn bão lớn trong chuyến đi đầu tiên không có người thân bên cạnh.', 'rescue4'],
    ['Bài toán thuế ruộng', 'Người dân xin bạn giải thích một khoản thuế mà họ cho rằng bị thu sai.', 'justice4'],
    ['Sạp hàng ép giá', 'Tiểu thương giàu có muốn ép giá mớ hàng của người bán nghèo.', 'trade4'],
    ['Hôn lễ bạn thân', 'Bạn thân mời bạn dự lễ thành thân nhưng đúng hôm ấy bạn có việc quan trọng.', 'festival4'],
    ['Mật thư người lạ', 'Một người che mặt đưa thư kín và hứa trả tiền nếu bạn chuyển cho đúng người.', 'secret4'],
    ['Kế hoạch lập nghiệp', 'Bạn đã có chút vốn và đang phân vân mở cửa hiệu hay tiếp tục học nghề.', 'career4']
  ]},
  { min: 25, max: 39, events: [
    ['Lời mời hợp tác bí ẩn', 'Một người buôn từ phương bắc đề xuất hợp tác nhưng không tiết lộ nguồn hàng.', 'trade4'],
    ['Người bệnh trước cửa hiệu', 'Một người ăn xin ngã quỵ trước cửa hàng giữa lúc khách đang đông.', 'rescue4'],
    ['Tờ khế ước bị sửa', 'Bạn phát hiện nét mực mới trong tờ khế ước giao ruộng của hai gia đình.', 'justice4'],
    ['Kho hàng bị ẩm mốc', 'Mưa dột làm hàng hóa trong kho có dấu hiệu hư hỏng trước ngày giao.', 'craft4'],
    ['Con trẻ trốn học', 'Một người con lén bỏ lớp để theo bạn bè đi xem hát rong.', 'family4'],
    ['Lương thực gửi biên cương', 'Quan huyện kêu gọi các nhà có của góp lương thực cho đội quân trấn ải.', 'duty4'],
    ['Món nợ phải trả gấp', 'Chủ nợ bất ngờ tới sớm hơn hẹn và đòi thanh toán ngay khoản tiền lớn.', 'fortune4'],
    ['Hội đồng hòa giải', 'Hai phường thợ mời bạn đứng ra phân xử việc phân chia nguồn nước.', 'conflict4'],
    ['Người bạn đời đi vắng', 'Người bạn đời phải đi xa nhiều ngày, việc nhà và việc làm đều dồn lên bạn.', 'family4'],
    ['Đứa trẻ xin ở nhờ', 'Một đứa trẻ mồ côi tới trước cửa và cầu xin chỗ ngủ qua đêm.', 'help4'],
    ['Ngựa thồ kiệt sức', 'Con ngựa của đoàn hàng gục xuống giữa đèo, hàng hóa có nguy cơ hư hỏng.', 'rescue4'],
    ['Lò nhuộm bốc cháy', 'Một lò nhuộm bốc khói khiến người làm trong xưởng cuống cuồng chạy ra.', 'duty4'],
    ['Thuyền thương gia bị chìm', 'Hàng hóa từ một người quen trôi trên sông sau trận lũ bất ngờ.', 'risk4'],
    ['Lớp nghề ban đêm', 'Một người thợ lâu năm muốn mở lớp miễn phí cho thanh niên trong làng.', 'mentor4'],
    ['Điều động tới huyện xa', 'Người có chức quyền ngỏ ý chuyển bạn sang huyện mới nhiều cơ hội hơn.', 'career4'],
    ['Bữa cơm đoàn viên hiếm hoi', 'Người thân từ nhiều nơi trở về và mong bạn dành trọn buổi tối cho họ.', 'family4'],
    ['Thưởng công cho thợ giỏi', 'Một người thợ vừa hoàn thành đơn hàng khó hơn dự kiến, mong được ghi nhận.', 'repute4'],
    ['Bản vẽ lò sấy mới', 'Một học trò mang bản vẽ cải tiến lò sấy, xin bạn cho thử nghiệm.', 'craft4'],
    ['Thuế thương lộ thay đổi', 'Quan trấn đột ngột tăng phí qua đường khiến các nhà buôn bất bình.', 'justice4'],
    ['Giếng cạn giữa mùa hạn', 'Cả làng phải tranh nhau từng thùng nước khi chiếc giếng chung cạn đáy.', 'duty4'],
    ['Tiệc thành hôn cố hữu', 'Người bạn lâu năm làm lễ thành hôn và mong bạn góp mặt chứng giám.', 'festival4'],
    ['Cánh đồng góp giống', 'Nhiều nông hộ muốn góp giống cùng gieo một cánh đồng nhưng lo cách chia mùa.', 'trade4']
  ]},
  { min: 40, max: 59, events: [
    ['Kiểm kê tài sản cuối năm', 'Cuốn sổ gia nghiệp cho thấy thu nhập tăng nhưng chi phí âm thầm đội lên.', 'fortune4'],
    ['Con lớn xin ra riêng', 'Một người con đã trưởng thành muốn tự lập, xin ý kiến về phần vốn khởi đầu.', 'family4'],
    ['Lớp thợ kế cận', 'Những người học nghề trẻ muốn đổi cách vận hành xưởng bạn gây dựng.', 'mentor4'],
    ['Người họ hàng xa nhận thân', 'Một người lạ mang gia phả tới nói có quan hệ huyết thống với bạn.', 'heritage4'],
    ['Mảnh sân trường cũ', 'Trường học thuở nhỏ chuẩn bị phá dỡ một gian nhà đã xuống cấp nặng.', 'heritage4'],
    ['Đối thủ trở thành đối tác', 'Một người từng đối đầu nhiều năm nay đề nghị bỏ hiềm khích để cùng làm ăn.', 'trade4'],
    ['Những cơn đau đầu', 'Bạn thường nhức đầu sau các buổi tính sổ kéo dài và được khuyên nghỉ việc.', 'health4'],
    ['Thư kêu gọi cứu đê', 'Nha môn xin người có uy tín tổ chức chống lũ trong khi nước dâng rất nhanh.', 'duty4'],
    ['Ngày giỗ vị sư phụ', 'Đệ tử cũ tụ họp tưởng nhớ người truyền nghề cho bạn ngày trước.', 'festival4'],
    ['Bí mật gia tộc hé lộ', 'Một lá thư cũ khiến mọi người đặt câu hỏi về phần đất chưa được ghi trong gia phả.', 'secret4'],
    ['Một đời danh dự', 'Có người gợi ý dùng danh tiếng bạn để nhận lợi ích không chính đáng.', 'repute4'],
    ['Khoản tiền thừa kế xa', 'Bạn nhận một khoản thừa kế nhỏ từ người họ hàng đã lâu không gặp.', 'fortune4'],
    ['Học trò gặp thất bại', 'Một người học trò xuất sắc vừa làm hỏng thương vụ và muốn bỏ nghề.', 'mentor4'],
    ['Đồng ruộng bị nhiễm mặn', 'Một vùng ruộng gia tộc bạc màu vì nước mặn, cần cách cứu đất.', 'craft4'],
    ['Thương nhân ngoại quốc', 'Khách buôn phương xa muốn trao đổi kỹ thuật và hàng hóa chưa phổ biến.', 'trade4'],
    ['Bữa tiệc huynh đệ', 'Những người bạn đồng niên hẹn nhau gặp lại, ai cũng đổi khác sau nhiều năm.', 'friendship4'],
    ['Phán quyết về người làm', 'Người quản lý bị tố bất công với thợ dưới quyền và mong bạn phân xử.', 'justice4'],
    ['Chiếc thuyền mục', 'Con thuyền chở khách qua sông có dấu hiệu mục ván nhưng chủ vẫn tiếp tục chạy.', 'rescue4'],
    ['Thư viện cần người chăm', 'Thư viện mới mở không đủ tiền trả người trông coi sổ sách và sách quý.', 'help4'],
    ['Phân chia quyền quản lý', 'Con cháu và người thân có ý kiến khác nhau về ai sẽ tiếp quản cơ nghiệp.', 'heritage4'],
    ['Một ngày dành cho mình', 'Sau hàng chục năm tất bật, bạn tự hỏi có nên nghỉ một ngày chỉ để sống chậm.', 'reflect4']
  ]},
  { min: 60, max: 94, events: [
    ['Sương sớm trên mái ngói', 'Mỗi sáng thức dậy bạn thấy làng xưa đổi khác, chỉ tiếng chim vẫn thân thuộc.', 'reflect4'],
    ['Đứa cháu muốn học nghề', 'Một người cháu trong họ xin theo học nghề cũ của bạn dù biết rất vất vả.', 'mentor4'],
    ['Chén thuốc dưỡng tuổi già', 'Thầy lang đưa ra ba cách dưỡng sức và bảo bạn phải thay đổi thói quen.', 'health4'],
    ['Một bức thư không người nhận', 'Bạn tìm thấy lá thư năm xưa chưa kịp gửi cho người thân nay đã đi xa.', 'reflect4'],
    ['Sổ tay truyền lại', 'Bạn giữ cuốn sổ ghi những bài học cuộc đời mà con cháu rất muốn được xem.', 'heritage4'],
    ['Đồng môn cuối cùng', 'Người bạn học cuối cùng trong lớp cũ mời bạn tới một buổi hội ngộ nhỏ.', 'friendship4'],
    ['Mái đình cần tu sửa', 'Đình làng rò mưa nhưng dân nghèo không có tiền mua ngói mới.', 'help4'],
    ['Tranh luận về gia phong', 'Con cháu bất đồng vì một quy tắc gia phong đã tồn tại nhiều thế hệ.', 'conflict4'],
    ['Nồi canh người cháu nấu', 'Người cháu cố nấu món bạn yêu thích nhưng lại quá tay cho gia vị.', 'family4'],
    ['Lời mời du ngoạn cuối thu', 'Một cố hữu rủ bạn đi ngắm lá rụng trên núi trước khi đông tới.', 'elder4'],
    ['Trả lại món ân nghĩa', 'Gia đình người từng cứu bạn hồi trẻ nay gặp cảnh khốn cùng.', 'help4'],
    ['Phận sự trong họ tộc', 'Hội đồng gia tộc muốn bạn đứng tên quyết định quan trọng về đất chung.', 'duty4'],
    ['Chiếc bình gốm kỷ niệm', 'Một người sưu tầm ra giá cao cho chiếc bình bạn giữ từ thuở lập nghiệp.', 'heritage4'],
    ['Lời hỏi về hối tiếc', 'Một đứa cháu hỏi bạn điều gì đã khiến bạn tiếc nuối nhất trong đời.', 'reflect4'],
    ['Bạn già ngã bệnh', 'Một lão hữu sống đơn chiếc không thể đi lại, nhờ bạn tìm người giúp.', 'health4'],
    ['Ngày hội làng đông vui', 'Người dân mời bạn lên hàng ghế đầu phát biểu đôi lời trong lễ hội.', 'festival4'],
    ['Đổi chủ tiệm thuốc cũ', 'Tiệm thuốc bạn từng lui tới sắp bán lại cho người buôn không biết y thuật.', 'justice4'],
    ['Khoảnh khắc bên dòng sông', 'Con sông năm xưa vẫn chảy, bạn ngồi nhìn và nhớ những lần tự mình vượt sóng.', 'reflect4'],
    ['Bia đá khắc tên người', 'Dân làng định dựng bia ghi tên những người có công trong đợt cứu đói cũ.', 'repute4'],
    ['Tủ áo cho người nghèo', 'Hội từ thiện xin bạn góp áo ấm và tiền để giúp người già không nơi nương tựa.', 'help4'],
    ['Điều dặn dò cuối năm', 'Cuối năm, người thân muốn bạn viết vài lời khuyên để các thế hệ sau giữ làm gia huấn.', 'heritage4']
  ]}
];



  // Hai cách giải quyết cho mỗi dạng sự kiện; các số tiền được điều chỉnh theo tuổi.
  const EVENT_ACTIONS = {
    festival: [{ label: 'Cùng mọi người chung vui', hap: 3, money: -30 }, { label: 'Dành thời gian lo việc nhà', money: 40, hap: -1 }],
    reflect: [{ label: 'Tĩnh tâm ngẫm nghĩ', int: 1.3, hap: 1 }, { label: 'Chia sẻ tâm sự với người thân', fam: 1, hap: 2 }],
    help: [{ label: 'Tận tình giúp đỡ', vir: 2, fam: 1, money: -35 }, { label: 'Hỏi han rồi nhờ người khác giúp', hap: 0.5, int: 0.5 }],
    health: [{ label: 'Mời thầy thuốc chăm sóc', hp: 4, money: -90 }, { label: 'Nghỉ ngơi và theo dõi', hp: -1, hap: 1 }],
    explore: [{ label: 'Tìm hiểu đến cùng', int: 1.5, hap: 1, hp: -1 }, { label: 'Quay về cho an toàn', hp: 1.5 }],
    train: [{ label: 'Kiên trì tập luyện', vir: 1.5, int: 0.5, hp: -1 }, { label: 'Giữ sức để lần sau', hp: 2, hap: 0.5 }],
    craft: [{ label: 'Tự tay thử làm', int: 1.3, vir: 1, hp: -1, money: 35 }, { label: 'Nhờ người thạo nghề', hp: 1, money: -40 }],
    advice: [{ label: 'Lắng nghe và học theo', int: 1.4, vir: 1 }, { label: 'Thử cách của riêng mình', int: 0.5, fam: 1 }],
    forgive: [{ label: 'Bao dung và làm hòa', vir: 1.5, hap: 2, fam: 1 }, { label: 'Giữ khoảng cách một thời gian', hp: 1, fam: -1 }],
    art: [{ label: 'Dốc lòng trau dồi', int: 1.5, fam: 1, money: -30 }, { label: 'Thưởng thức cho thư thái', hap: 2 }],
    learn: [{ label: 'Đầu tư thời gian học hỏi', int: 2, hap: -0.5, money: -20 }, { label: 'Ghi nhớ để học sau', hap: 1, int: 0.3 }],
    journey: [{ label: 'Lên đường trải nghiệm', int: 1.5, fam: 1, hp: -1.5, money: -50 }, { label: 'Ở lại nơi quen thuộc', hp: 2, hap: 1 }],
    family: [{ label: 'Ưu tiên người thân', hap: 2.5, vir: 1, money: -30 }, { label: 'Giải quyết việc riêng trước', int: 1, hap: -1 }],
    guard: [{ label: 'Dũng cảm đối mặt', vir: 2, fam: 1.5, hp: -2 }, { label: 'Lánh đi giữ an toàn', hp: 1.5, hap: -0.5 }],
    secret: [{ label: 'Giữ kín điều đã biết', vir: 2, fam: -0.5 }, { label: 'Chia sẻ để tìm cách giải quyết', fam: 1.5, hap: 1 }],
    ritual: [{ label: 'Chu toàn lễ nghi', fam: 1.5, hap: 2, money: -40 }, { label: 'Giản dị nhưng thành tâm', vir: 1.5, hap: 1 }],
    dispute: [{ label: 'Đứng ra hòa giải công bằng', vir: 1.5, fam: 2, hap: -0.5 }, { label: 'Tránh xa cuộc tranh cãi', hp: 1, fam: -1 }],
    justice: [{ label: 'Lên tiếng bảo vệ lẽ phải', vir: 2, fam: 1.5, hp: -1 }, { label: 'Âm thầm thu thập chứng cứ', int: 1.5, hap: -0.5 }],
    balance: [{ label: 'Cố gắng thêm một bước', int: 1, money: 50, hp: -1.5 }, { label: 'Biết đủ và nghỉ ngơi', hap: 2, hp: 1.5 }],
    charity: [{ label: 'Góp tài vật giúp đỡ', vir: 2, fam: 2, money: -80 }, { label: 'Góp công thay cho tiền', vir: 2, fam: 1, hp: -1 }],
    trade: [{ label: 'Thử sức với thương vụ', money: 160, int: 0.5, hp: -1 }, { label: 'Tạm gác để tìm hiểu thêm', int: 1, hp: 0.5 }],
    repute: [{ label: 'Công khai làm điều đúng', fam: 2, vir: 2, money: -50 }, { label: 'Giữ im lặng tránh thị phi', money: 40, fam: -1.5 }],
    bargain: [{ label: 'Thương lượng thật khéo', money: 85, fam: 1, int: 0.5 }, { label: 'Nhượng bộ để giữ hòa khí', hap: 2, vir: 1, money: -20 }],
    chance: [{ label: 'Mạnh dạn nhận lời', fam: 2, int: 1, hp: -1.5 }, { label: 'Từ chối một cách lịch sự', hp: 1, hap: 1 }],
    lead: [{ label: 'Đứng ra gánh vác', vir: 1.5, fam: 2, hp: -1.5 }, { label: 'Ủy thác cho người khác', money: 30, fam: -1 }],
    mentor: [{ label: 'Nghiêm túc truyền dạy hoặc học hỏi', int: 2, fam: 1, money: -40 }, { label: 'Chỉ trao đổi đôi điều', hap: 1.5, fam: 0.5 }],
    social: [{ label: 'Chủ động kết giao', fam: 2, hap: 1.5, money: -35 }, { label: 'Giữ giao tình vừa phải', int: 0.5, hp: 1 }],
    venture: [{ label: 'Chấp nhận mạo hiểm', money: 180, fam: 1, hp: -2.5 }, { label: 'Lựa chọn an toàn', int: 1, hp: 1.5 }]
  };

  // 25 nhóm giải pháp dành riêng cho 130 tình huống mới; mỗi nhóm có đúng bốn lựa chọn.
  const FOUR_CHOICE_ACTIONS = {
    care4: [
      { label: 'Dành thêm thời gian chăm nom', hp: 2, hap: 2 },
      { label: 'Mua thêm vật dụng chăm sóc', money: -60, hp: 3 },
      { label: 'Hỏi kinh nghiệm người đi trước', int: 1.3, hp: 1 },
      { label: 'Bình tĩnh để mọi chuyện tự nhiên', hap: 1, hp: -0.5 }
    ],
    explore4: [
      { label: 'Tự mình tìm hiểu', int: 2, hp: -1.5, hap: 1 },
      { label: 'Rủ người quen đồng hành', fam: 1.5, hap: 1.5, money: -15 },
      { label: 'Hỏi người từng trải', int: 1.5, vir: 1 },
      { label: 'Giữ an toàn, không đi tiếp', hp: 2 }
    ],
    craft4: [
      { label: 'Tự tay sửa chữa', int: 2, vir: 1, hp: -1 },
      { label: 'Mời người thạo nghề', money: -60, fam: 1, hp: 1 },
      { label: 'Mạnh dạn thử cách mới', money: 70, int: 1, hp: -2 },
      { label: 'Gác lại để suy nghĩ thêm', hp: 1, hap: -0.5 }
    ],
    social4: [
      { label: 'Kết giao và trò chuyện cởi mở', fam: 2, hap: 1.5, money: -30 },
      { label: 'Gắn bó với người gần gũi nhất', hap: 2, vir: 1 },
      { label: 'Lặng lẽ tìm hiểu đối phương', int: 1.5, fam: 0.5 },
      { label: 'Khước từ một cách lịch thiệp', hp: 1, fam: -0.5 }
    ],
    rescue4: [
      { label: 'Lập tức lao vào ứng cứu', vir: 2, fam: 2, hp: -3 },
      { label: 'Kêu gọi mọi người chung sức', int: 1, fam: 1.5, money: -20 },
      { label: 'Thuê người có chuyên môn giúp', money: -60, fam: 1.5, hp: 0.5 },
      { label: 'Lùi lại giữ mạng sống', hp: 1.5, fam: -2, vir: -1 }
    ],
    help4: [
      { label: 'Quyên góp tiền bạc', money: -100, vir: 2, fam: 2 },
      { label: 'Bỏ công sức ra giúp', hp: -2, vir: 2, fam: 1 },
      { label: 'Dùng kiến thức đưa lời khuyên', int: 1.5, fam: 1.5 },
      { label: 'Tiếc sức và từ chối', money: 15, hap: -1 }
    ],
    conflict4: [
      { label: 'Hòa giải bằng sự bao dung', vir: 1.5, hap: 2, fam: 1 },
      { label: 'Nêu lý lẽ thật rõ ràng', int: 2, fam: 1, hap: -1 },
      { label: 'Nhờ bậc trưởng bối phân xử', fam: 1, money: -20 },
      { label: 'Tránh xa cuộc tranh cãi', hp: 1, fam: -1 }
    ],
    art4: [
      { label: 'Dốc lòng sáng tác', int: 2, fam: 1, money: -20 },
      { label: 'Mạnh dạn biểu diễn trước mọi người', fam: 2, hap: 1, hp: -1 },
      { label: 'Mời nghệ nhân chỉ bảo', int: 2.5, money: -80 },
      { label: 'Chỉ ngắm nhìn để thư giãn', hap: 2 }
    ],
    risk4: [
      { label: 'Làm liều để giành lợi lớn', money: 180, hp: -4, fam: -1 },
      { label: 'Tính kỹ từng bước rồi hành động', int: 2, money: 40, hp: -1 },
      { label: 'Tìm người hợp sức chia rủi ro', fam: 1.5, money: -30, hp: 0.5 },
      { label: 'Từ chối vì quá nguy hiểm', hp: 2, hap: 1 }
    ],
    health4: [
      { label: 'Chạy chữa ngay bằng thuốc tốt', hp: 5, money: -100 },
      { label: 'Nghỉ ngơi và tập vận động nhẹ', hp: 2, vir: 1, hap: 0.5 },
      { label: 'Dùng bài thuốc tiết kiệm', hp: 1, money: -20 },
      { label: 'Chủ quan bỏ qua dấu hiệu', hp: -2, money: 10 }
    ],
    festival4: [
      { label: 'Tham dự lễ hội linh đình', hap: 3, fam: 1, money: -50 },
      { label: 'Làm buổi gặp mặt giản dị', vir: 1, hap: 2, money: -10 },
      { label: 'Góp công tổ chức cho mọi người', fam: 2, hp: -1 },
      { label: 'Ở nhà thư giãn, không tham gia', hp: 2, hap: 0.5 }
    ],
    study4: [
      { label: 'Dốc sức ôn luyện', int: 3, hp: -1, money: -30 },
      { label: 'Thảo luận cùng bạn học', int: 1.5, fam: 1 },
      { label: 'Thuê thầy hướng dẫn riêng', int: 2.5, money: -100 },
      { label: 'Nghỉ một hôm giữ tinh thần', hp: 2, hap: 1 }
    ],
    justice4: [
      { label: 'Công khai bảo vệ lẽ phải', vir: 2, fam: 2, hp: -2 },
      { label: 'Âm thầm kiểm tra chứng cứ', int: 2, fam: 1 },
      { label: 'Thu xếp một buổi hòa giải', hap: 2, fam: 0.5, money: -30 },
      { label: 'Mặc kệ cho khỏi phiền', money: 25, fam: -1, vir: -1 }
    ],
    duty4: [
      { label: 'Tình nguyện đứng ra gánh vác', fam: 2, vir: 1.5, hp: -2 },
      { label: 'Tập hợp mọi người cùng làm', fam: 1, hap: 1, money: -25 },
      { label: 'Đóng góp tài vật thay sức', fam: 1.5, vir: 1, money: -80 },
      { label: 'Không tham gia vì việc riêng', hp: 1, fam: -1 }
    ],
    mentor4: [
      { label: 'Tận tâm truyền dạy kinh nghiệm', fam: 2, int: 1, hp: -1 },
      { label: 'Đặt thử thách để rèn luyện', int: 1.5, fam: 1, hap: -1 },
      { label: 'Góp vốn và tài liệu học tập', money: -80, vir: 2, fam: 1.5 },
      { label: 'Chỉ nói qua vài điều cần thiết', money: 20, fam: -1 }
    ],
    fortune4: [
      { label: 'Dành dụm để phòng bất trắc', money: 80, hap: -1 },
      { label: 'Đầu tư chớp lấy cơ hội', money: 200, hp: -2 },
      { label: 'Chia một phần cho người khó khăn', money: -80, vir: 2, fam: 2 },
      { label: 'Tự thưởng cho bản thân', hap: 3, money: -45 }
    ],
    trade4: [
      { label: 'Bỏ vốn lớn vào thương vụ', money: 220, hp: -2, fam: 1 },
      { label: 'Hợp tác cùng người đáng tin', money: 110, fam: 1.5 },
      { label: 'Khảo sát giá trước khi quyết', int: 2, money: 40 },
      { label: 'Đứng ngoài giữ tiền vốn', hp: 1, hap: 1 }
    ],
    secret4: [
      { label: 'Giữ kín lời hứa', vir: 2, hap: -1 },
      { label: 'Nói riêng với người đáng tin', fam: 1, int: 1 },
      { label: 'Công khai mọi chuyện', fam: 2, hp: -2 },
      { label: 'Lợi dụng thông tin để trục lợi', money: 100, vir: -2, fam: -1 }
    ],
    repute4: [
      { label: 'Dũng cảm nhận trách nhiệm', vir: 2, fam: 2, hp: -1 },
      { label: 'Hòa giải kín đáo', hap: 1.5, fam: 1, money: -25 },
      { label: 'Đổ lỗi để giữ phần lợi', money: 60, vir: -2, fam: -1 },
      { label: 'Im lặng chờ chuyện qua', hp: 1, fam: -1 }
    ],
    friendship4: [
      { label: 'Bộc bạch chân thành', hap: 2, vir: 1 },
      { label: 'Chứng minh bằng hành động', vir: 2, fam: 1, hp: -1 },
      { label: 'Mang quà tặng để bày tỏ', money: -45, fam: 2 },
      { label: 'Giữ một khoảng cách', hp: 1, fam: -1 }
    ],
    career4: [
      { label: 'Nhận công việc có trách nhiệm lớn', money: 120, fam: 2, hp: -2 },
      { label: 'Rèn kỹ năng trước khi nhận', int: 2, money: -30 },
      { label: 'Hỏi lời khuyên người thân', hap: 2, int: 0.5 },
      { label: 'Từ chối để giữ sự ổn định', hp: 2, fam: -1 }
    ],
    reflect4: [
      { label: 'Viết lại suy ngẫm cho đời sau', int: 2, fam: 1, hp: -1 },
      { label: 'Tâm sự với người thân', hap: 2, fam: 1 },
      { label: 'Lấy việc thiện làm câu trả lời', vir: 2, fam: 2, money: -70 },
      { label: 'Giữ lại cảm xúc cho riêng mình', hp: 1, hap: -1 }
    ],
    family4: [
      { label: 'Lắng nghe và cùng chia sẻ', hap: 3, vir: 1, money: -20 },
      { label: 'Dùng tiền tháo gỡ khó khăn', money: -90, hap: 1.5 },
      { label: 'Hỏi ý kiến người lớn trong nhà', int: 1, fam: 1, hap: 1 },
      { label: 'Ưu tiên công việc của bản thân', money: 60, hap: -2 }
    ],
    heritage4: [
      { label: 'Giữ gìn như đời trước', fam: 1.5, vir: 1, money: -20 },
      { label: 'Truyền lại cho hậu bối', int: 1, fam: 2, hap: 1 },
      { label: 'Bán đổi lấy vốn mới', money: 190, fam: -2 },
      { label: 'Hiến tặng cho cộng đồng', vir: 3, fam: 2, money: -50 }
    ],
    elder4: [
      { label: 'Dành thời gian tĩnh dưỡng', hp: 3, hap: 1 },
      { label: 'Trò chuyện, dạy bảo lớp trẻ', fam: 2, int: 1, hp: -1 },
      { label: 'Đi lễ cầu an', money: -40, vir: 1, hap: 2 },
      { label: 'Giữ nếp sinh hoạt hiện tại', hp: -1, money: 35 }
    ]
  };

  // Chốt đúng 280 mã nhân quả của dữ liệu GỐC, trước mọi lần đổi tên tình tiết.
  // Nhờ thế các save cũ và hậu quả đã hẹn không bị mất khi nâng cấp kịch bản.
  initializeCausalIds();
  // Giữ nguyên 430 mã sự kiện để save cũ không mất tiến độ. Các cảnh đòi hỏi
  // đời cháu chưa có cơ chế thật được cất riêng, thay bằng chuyện có điều kiện thực.
  const DEFERRED_DESCENDANT_EVENTS = [];
  const EVENT_REWRITES = {
    'Cháu nhỏ xin kể chuyện': ['Người học việc tìm đến', 'Một người học việc đã đi bộ hai ngày để xin nghe chuyện bạn từng vượt qua thất bại lớn nhất.', 'mentor'],
    'Cháu đầu tiên học chữ': ['Lớp học cuối mùa', 'Trường làng thiếu người chỉ chữ. Thầy đồ xin bạn kèm một lớp trẻ hiếu học trước kỳ khảo hạch.', 'learn'],
    'Chuyện gia sản đời sau': ['Di chúc còn để ngỏ', 'Những người con đã trưởng thành có cách nhìn khác nhau về sản nghiệp; một bản di chúc rõ ràng có thể tránh kiện tụng.', 'dispute'],
    'Cháu muốn rời quê': ['Lời tiễn biệt học trò', 'Học trò từng được bạn giúp đỡ nay có thư mời đến kinh thành, nhưng lo không đủ lộ phí.', 'advice'],
    'Gia tộc bất đồng': ['Họ tộc chia ruộng', 'Các trưởng chi trong họ tranh luận nên giữ ruộng hương hỏa hay dành một phần cứu hộ nghèo.', 'dispute'],
    'Viết lại hồi ký': ['Hồi ký bị bỏ dở', 'Một học trò tìm thấy bản thảo kể về biến cố bạn chưa từng thổ lộ và xin được cùng hoàn thành.', 'craft'],
    'Kẻ giả danh con cháu': ['Kẻ giả danh thân thích', 'Một người lạ nhận là họ hàng xa và xuất trình giấy tờ khả nghi để đòi nhận tiền dưỡng già.', 'justice'],
    'Cháu nhỏ mắc bệnh': ['Học trò nguy kịch', 'Người từng theo học bạn mắc bệnh nặng, gia đình không đủ tiền thuốc và tìm tới xin giúp đỡ.', 'health'],
    'Bữa cơm ba thế hệ': ['Bữa cơm đoàn tụ muộn', 'Sau một vụ tranh chấp cũ, những người thân xa cách được mời ngồi lại cùng bàn ăn để hóa giải oán giận.', 'family'],
    'Gặp người cháu hiếu học': ['Tân sĩ tử xin mượn sách', 'Một sĩ tử nghèo nghe tiếng tủ sách của bạn, xin mượn bộ kinh nghĩa quý trước ngày lên đường ứng thí.', 'help'],
    'Chuyến thăm quê tổ': ['Trở lại quê tổ', 'Đường về quê gốc đang bị lũ cắt ngang. Một người họ hàng mời bạn về giải quyết di vật tổ tiên.', 'journey'],
    'Dặn dò trước mùa mưa': ['Bản đồ chống lũ', 'Dân làng nhờ bạn ghi lại đường thoát lũ và những bài học từ trận thiên tai nhiều năm trước.', 'mentor'],
    'Lời hẹn ngày mai': ['Lời hẹn với cố hữu', 'Một cố hữu hẹn ngày mai đến kể nốt sự thật về chuyện hai người từng bỏ dở thuở thanh niên.', 'family'],
    'Phân chia quyền quản lý': ['Đề cử người kế nghiệp', 'Những cộng sự lâu năm bất đồng về người đủ năng lực tiếp quản cơ nghiệp; chọn sai có thể làm tan rã cả phường hội.', 'heritage4'],
    'Đứa cháu muốn học nghề': ['Đồ đệ xin nối nghiệp', 'Một người học việc nghèo nhưng có tài xin được kế tục bí quyết nghề cũ của bạn.', 'mentor4'],
    'Sổ tay truyền lại': ['Bản thảo xin khắc in', 'Học trò muốn khắc in cuốn sổ kinh nghiệm của bạn, nhưng trong đó có những bí quyết có thể bị lợi dụng.', 'heritage4'],
    'Tranh luận về gia phong': ['Quy ước họ tộc', 'Các trưởng chi bất đồng về một quy tắc cũ đang khiến người trẻ trong họ chịu thiệt.', 'conflict4'],
    'Nồi canh người cháu nấu': ['Bếp cháo giữa mùa đói', 'Bếp cứu tế đang thiếu gạo và người đứng bếp. Một phần cháo phát sai có thể khiến cả xóm bị đói.', 'family4'],
    'Lời hỏi về hối tiếc': ['Câu hỏi của người chép sử', 'Người biên soạn địa chí muốn ghi cả sai lầm lớn nhất trong đời bạn, không chỉ các công trạng.', 'reflect4'],

    'Trận mưa ngoài hiên': ['Dòng nước khoét nền nhà', 'Mưa lớn làm nước luồn qua vách, uy hiếp hũ thóc giống và chỗ ngủ của trẻ nhỏ trong nhà.', 'guard'],
    'Vũng bùn trước cổng': ['Lối qua mương bị sạt', 'Sau trận mưa, đường vào xóm sụt thành hố sâu; người đi chợ có thể ngã xuống nếu không báo trước.', 'guard'],
    'Ngày đầu mọc tóc': ['Tiếng khóc giữa mùa dịch', 'Trẻ nhỏ trong xóm liên tiếp lên cơn sốt. Người nuôi dưỡng sợ bệnh lây sang bạn nhưng thầy lang ở xa.', 'care4'],
    'Một ngày mưa yên ả': ['Mưa dột kho sách cũ', 'Nước từ mái nhà hỏng đang thấm vào những cuốn sách và giấy tờ mà bạn gìn giữ cả đời.', 'craft'],
    'Bờ ao ngày xưa': ['Ao làng bị lấp', 'Người ta định lấp ao chung để dựng kho tư, dù ao là nơi trữ nước cứu hạn cho cả xóm.', 'justice'],
    'Dòng sông qua nhiều đời': ['Bến cũ sắp bị bán', 'Thương hội muốn mua độc quyền bến đò, khiến người nghèo phải trả phí qua sông gấp đôi.', 'justice'],
    'Sương sớm trên mái ngói': ['Bóng người trên mái đình', 'Trong buổi sớm, bạn thấy người lạ tháo ngói đình đem bán; hương chức lại tỏ ra lảng tránh.', 'justice4'],
    'Khoảnh khắc bên dòng sông': ['Mảnh giấy từ bến cũ', 'Người chèo đò giao một mảnh giấy có dấu của ân nhân năm xưa, nay bị đòi món nợ oan.', 'heritage4'],
    'Thăng chức bất ngờ': ['Thăng chức bất ngờ', 'Sau một kỳ khảo khóa, công tích và thâm niên của bạn được ghi nhận. Một quan trên ngỏ ý dâng sớ tiến cử, nhưng ngự sử vẫn phải duyệt.', 'chance'],
    'Cơ hội được tiến cử': ['Cơ hội được tiến cử', 'Một chức vụ trống đúng tuyến văn hoặc võ mở ra. Người tiến cử nhắc bạn phải qua xét công tích, triều tín và phe phái.', 'chance'],
    'Thợ giỏi đòi tăng lương': ['Thợ giỏi đòi tăng lương', 'Người thợ chủ chốt của xưởng đã giúp tăng sản lượng, nay xin tăng tiền công mỗi quý; nếu bị đối xử bất công, cả nhóm có thể bỏ đi.', 'bargain'],
    'Con rể xin lập nghiệp': ['Con rể xin lập nghiệp', 'Con rể đã thành hôn với con gái bạn tìm đến trình kế hoạch mở cửa hiệu, xin vay vốn có giấy giao kèo rõ ràng.', 'help'],
    'Đám cưới của người con': ['Đám cưới của người con', 'Con gái trưởng thành đã chọn người muốn kết duyên và xin gia đình đứng ra lo lễ cưới; hai nhà bàn chuyện sính lễ, nơi ở và của hồi môn.', 'festival'],
    'Đề nghị làm quan xa': ['Đề nghị làm quan xa', 'Quan trên đề nghị điều bạn đến huyện thiếu người, nhưng nhiệm kỳ, thâm niên và hồ sơ công vụ đều phải được xét trước.', 'chance'],
    'Khách hàng muốn độc quyền': ['Khách hàng muốn độc quyền', 'Thương nhân lớn đề nghị độc quyền sản phẩm của xưởng hay cửa hàng bạn, đổi lấy khoản ứng trước nhưng kèm điều khoản phạt.', 'bargain'],
    'Gia phả thiếu trang': ['Gia phả thiếu trang', 'Giữa những trang gia phả bị xé, bạn tìm thấy dấu son dẫn tới một món nợ hương hỏa chưa được giải quyết.', 'explore'],
    'Bí mật gia tộc hé lộ': ['Bí mật gia tộc hé lộ', 'Người giữ từ đường mang tới chứng thư liên quan đoạn gia phả bị thiếu năm trước. Có người trong họ đang muốn thiêu hủy.', 'secret4'],
    'Ngày sửa lại gia phả': ['Ngày sửa lại gia phả', 'Sau nhiều năm truy tìm, các trưởng chi cuối cùng chờ bạn quyết định công bố sự thật và sửa lại tên người bị xóa.', 'justice'],
    'Tranh con quay gỗ': ['Con quay gỗ trở lại', 'Người bạn từng tranh con quay đem nó tới trả; mặt dưới còn khắc lời hẹn mà hai đứa tưởng đã quên.', 'conflict4'],
    'Đêm luyện đề khoa thi': ['Bảng khảo và lời hẹn', 'Người bạn từng ôn thi cùng báo rằng đề khảo sắp đổi; một tin đồn về đề lộ có thể khiến cả hai vướng gian lận.', 'study4'],
    'Đứa trẻ xin ở nhờ': ['Đứa trẻ quay lại', 'Đứa trẻ từng nhận bát cơm trước cổng đã trở lại với một lá thư tìm gia đình thất lạc và xin bạn giúp kiểm chứng.', 'help4'],
    'Giếng cạn giữa mùa hạn': ['Đào giếng giữa mùa hạn', 'Sau lời hứa cứu giếng làng, thợ đào gặp tầng đá cứng. Hương chức muốn bỏ cuộc và chia nước theo nhà giàu.', 'duty4'],
    'Tiệc thành hôn cố hữu': ['Bức thư từ đôi tân hôn', 'Người bạn từng làm lễ thành thân gửi thư kể cuộc sống mới gặp khó khăn, xin bạn tới làm chứng một chuyện hiểu lầm.', 'friendship4'],
    'Điều động tới huyện xa': ['Trách nhiệm ở huyện xa', 'Huyện mới báo sắp xảy ra vụ kiện đất quy mô lớn. Nếu nhận điều động, bạn phải gánh trách nhiệm chứ không chỉ nhận bổng lộc.', 'duty4']
  };
  for (const [poolName, groups] of [['gốc', LIFE_EVENTS], ['bốn lựa chọn', EXTRA_LIFE_EVENTS]]) {
    for (const group of groups) for (let i = 0; i < group.events.length; i++) {
      const original = group.events[i];
      const replacement = EVENT_REWRITES[original[0]];
      if (replacement) {
        if (/cháu|ba thế hệ/i.test(original[0] + ' ' + original[1]))
          DEFERRED_DESCENDANT_EVENTS.push({pool:poolName, age:group.min, index:i, original:[...original]});
        group.events[i] = replacement;
      }
    }
  }

  // Một số tình huống chỉ hợp lý khi nhân vật đã có gia đình hoặc đủ tuổi.
  const EARLY_CHILDHOOD_FRIENDLY = new Set([
    'Nụ cười đầu tiên', 'Tiếng ru sân chùa', 'Bát cháo ấm', 'Đêm sốt đầu đời', 'Bước chân đầu tiên',
    'Chiếc lục lạc đồng', 'Người hàng xóm tốt bụng', 'Mùa mưa dầm', 'Cái nôi cũ',
    'Bàn tay bà lão', 'Con mèo lạc', 'Tiếng trống hội làng', 'Chén thuốc đắng',
    'Mùa đông thiếu áo', 'Chuyện tổ tiên', 'Lễ mừng sinh nhật',
    'Bàn tay bé xíu', 'Chiếc khăn tã mới', 'Tiếng khóc giữa canh ba',
    'Chiếc chăn bạc màu', 'Tiếng khóc giữa mùa dịch', 'Gió độc cuối mùa'
  ]);
  const INFANCY_ONLY = new Set([
    'Nụ cười đầu tiên', 'Bước chân đầu tiên', 'Cái nôi cũ', 'Chiếc lục lạc đồng', 'Tiếng ru sân chùa',
    'Bàn tay bé xíu', 'Chiếc khăn tã mới', 'Tiếng khóc giữa canh ba',
    'Chiếc chăn bạc màu', 'Tiếng khóc giữa mùa dịch', 'Gió độc cuối mùa'
  ]);
  const CHILD_REQUIRED_EVENTS = new Set([
    'Dạy con đọc chữ', 'Đêm canh con ốm', 'Con hỏi về lẽ phải', 'Con cái muốn đi xa',
    'Hòa giải hai người con', 'Dạy con quản tiền', 'Đám cưới của người con',
    'Người con xin chỉ dạy', 'Con rể xin lập nghiệp',
    'Con trẻ trốn học', 'Con lớn xin ra riêng'
  ]);
  const ADULT_CHILD_REQUIRED_EVENTS = new Set(['Đám cưới của người con', 'Con rể xin lập nghiệp', 'Dạy con quản tiền', 'Người con xin chỉ dạy', 'Con lớn xin ra riêng']);
  const SPOUSE_REQUIRED_EVENTS = new Set(['Chuyện vợ chồng bất hòa', 'Chiếc nhẫn kỷ niệm', 'Người bạn đời đi vắng']);

  // Mỗi cặp trước đây bị trùng nay là chương trước/chương sau cùng một câu chuyện.
  // Bằng chứng về lựa chọn đầu được lưu trong save và nhắc lại ở hồi tiếp theo.
  const STORY_FOLLOWUPS = {
    'Tranh nhau đồ chơi':'Con quay gỗ trở lại',
    'Đêm trước kỳ thi':'Bảng khảo và lời hẹn',
    'Trẻ mồ côi trước cổng':'Đứa trẻ quay lại',
    'Làng xóm gặp hạn':'Đào giếng giữa mùa hạn',
    'Hôn lễ bạn thân':'Bức thư từ đôi tân hôn',
    'Đề nghị làm quan xa':'Trách nhiệm ở huyện xa',
    'Gia phả thiếu trang':'Bí mật gia tộc hé lộ',
    'Bí mật gia tộc hé lộ':'Ngày sửa lại gia phả',
    'Thăng chức bất ngờ':'Cơ hội được tiến cử'
  };
  const STORY_PREQUELS = Object.fromEntries(Object.entries(STORY_FOLLOWUPS).map(([a,b])=>[b,a]));

  // Những cảnh có sức nặng được viết lựa chọn riêng thay vì dùng nút mặc định
  // sai ngữ cảnh (như thương lượng tiền lời khi một thợ xin tăng lương).
  const SPECIAL_LIFE_ACTIONS = {
    'Tranh nhau đồ chơi':[
      {label:'Nhường con quay và hẹn cùng chơi',vir:2,hap:1},
      {label:'Đòi đến cùng, chấp nhận mất bạn',fam:0.5,hap:-1,vir:-1}
    ],
    'Con quay gỗ trở lại':[
      {label:'Xin lỗi và nối lại tình bạn',vir:2,hap:2},
      {label:'Giữ con quay làm lời nhắc về công bằng',int:1.5,vir:1},
      {label:'Rủ cả nhóm cùng chơi và làm hòa',fam:2,hap:1},
      {label:'Từ chối nhắc lại chuyện cũ',hp:1,fam:-1}
    ],
    'Đêm trước kỳ thi':[
      {label:'Cùng bạn ôn đúng sở trường, không học tủ',int:2.5,hp:-1},
      {label:'Ngủ đủ sức rồi thi bằng thực học',hp:2,int:0.6}
    ],
    'Bảng khảo và lời hẹn':[
      {label:'Báo thầy giám khảo về tin đồn lộ đề',vir:2,fam:1},
      {label:'Cùng bạn ôn đề chính thống',int:2.5,hp:-1},
      {label:'Tự làm bài, giữ lời hứa không gian lận',vir:1.5,int:1.5},
      {label:'Mua tin đồn mạo hiểm',money:-90,int:-1,fam:-3}
    ],
    'Trẻ mồ côi trước cổng':[
      {label:'Cho ăn và ghi lại manh mối gia đình',vir:2,int:1,money:-40},
      {label:'Nhờ hàng xóm bố trí chỗ tạm trú',vir:1,fam:1,money:-15}
    ],
    'Đứa trẻ quay lại':[
      {label:'Đi cùng tìm lại gia đình có chứng cứ',vir:3,money:-90,hp:-1},
      {label:'Nhờ nha môn kiểm tra thư nhận thân',int:2,fam:1,money:-30},
      {label:'Cho học nghề trong lúc chờ tin',vir:2,int:1,money:-45},
      {label:'Chỉ đường rồi để tự tìm',hap:-1,money:10}
    ],
    'Làng xóm gặp hạn':[
      {label:'Góp tiền thuê người thăm mạch nước',vir:2,money:-90},
      {label:'Tự dẫn dân đào rãnh tiết kiệm nước',fam:2,hp:-2}
    ],
    'Đào giếng giữa mùa hạn':[
      {label:'Góp vốn khoan tiếp qua tầng đá',money:-130,vir:3,fam:2},
      {label:'Phân chia nước theo từng hộ, không phân giàu nghèo',vir:3,int:1},
      {label:'Tìm nguồn nước phụ và thuê thợ khảo sát',int:2,money:-85},
      {label:'Để phú hộ tự bỏ vốn lấy quyền giếng',money:120,vir:-3,fam:-2}
    ],
    'Gia phả thiếu trang':[
      {label:'Lặng lẽ lưu chứng từ và tìm người làm chứng',int:2,money:-35},
      {label:'Gặp các trưởng chi để hỏi thẳng sự thật',fam:1,vir:1,hap:-1}
    ],
    'Bí mật gia tộc hé lộ':[
      {label:'Niêm phong chứng thư chờ đối chứng',int:2,vir:1},
      {label:'Mời hai nhánh họ cùng giám định',fam:2,money:-55},
      {label:'Tìm người bị tước quyền thừa kế',vir:3,money:-80},
      {label:'Nhận tiền để giữ kín chuyện cũ',money:160,vir:-4,fam:-2}
    ],
    'Ngày sửa lại gia phả':[
      {label:'Công bố đầy đủ chứng cứ và sửa gia phả',vir:3,fam:2,money:-40},
      {label:'Ghi rõ dị bản còn tranh cãi, tránh vu oan',int:2,vir:1}
    ],
    'Hôn lễ bạn thân':[
      {label:'Dự lễ và giữ lời hẹn với đôi bạn',hap:2,money:-35},
      {label:'Gửi quà cùng thư chúc, ở lại làm việc',int:1,money:-20},
      {label:'Giúp chuẩn bị lễ vật cho nhà nghèo',vir:2,fam:1,money:-55},
      {label:'Thất hứa không gửi lời nhắn',fam:-2,hap:-1}
    ],
    'Bức thư từ đôi tân hôn':[
      {label:'Tới phân xử để giữ tình bạn',vir:2,fam:1,money:-60},
      {label:'Viết thư khuyên đôi bên đối thoại',int:1.5,hap:1},
      {label:'Giúp họ ghi lại khoản nợ chung',int:2,money:-30},
      {label:'Chọn đứng về một phía khi chưa rõ',fam:-2,vir:-1}
    ],
    'Đề nghị làm quan xa':[
      {label:'Nhận khảo sát huyện mới, tự gánh trách nhiệm',fam:2,hp:-1},
      {label:'Xin thêm thời hạn bàn giao, không vội nhận',int:1,hap:1}
    ],
    'Trách nhiệm ở huyện xa':[
      {label:'Công khai hồ sơ đất và gọi dân làm chứng',vir:2,fam:2},
      {label:'Xin quan trên cử thanh tra độc lập',int:2,money:-30},
      {label:'Lập đội hòa giải trước mùa gặt',fam:2,hp:-2},
      {label:'Nghe phe có thế lực, xử nhanh cho xong',money:140,vir:-3,fam:-2}
    ],
    'Thăng chức bất ngờ':[
      {label:'Chấp nhận tiến cử và chờ triều đình chuẩn tấu',fam:1,hp:-1,kind:'promotion'},
      {label:'Xin tiếp tục lập công trước khi thăng phẩm',int:1,vir:1,kind:'promotion_wait'}
    ],
    'Cơ hội được tiến cử':[
      {label:'Dâng bản công trạng đã xác minh',int:1,fam:1,kind:'promotion'},
      {label:'Tạm hoãn để giữ sự ổn định của phủ nha',hap:1,vir:1,kind:'promotion_wait'}
    ],
    'Thợ giỏi đòi tăng lương':[
      {label:'Tăng lương có điều kiện, giữ người thạo nghề',money:-45,fam:1,kind:'raise'},
      {label:'Giữ lương cũ, chấp nhận nguy cơ mất thợ',money:20,fam:-1,kind:'deny_raise'}
    ],
    'Đám cưới của người con':[
      {label:'Tổ chức hôn lễ và ghi rõ sính lễ, nơi ở',money:-220,hap:2,fam:2,kind:'daughter_wedding'},
      {label:'Chờ thêm để đôi trẻ tự chuẩn bị',vir:1,hap:-0.5,kind:'wedding_wait'}
    ],
    'Con rể xin lập nghiệp':[
      {label:'Cho vay theo giao kèo, hẹn ngày hoàn vốn',money:-150,vir:1,kind:'son_in_law_loan'},
      {label:'Đề nghị học nghề, thử vốn nhỏ trước',int:1,vir:1,kind:'son_in_law_mentor'}
    ]
  };

  const FAMILY_EVENTS = [
    {id:'female_husband',title:'Chính Phu Xin Quyền Quản Gia',when:()=>state.gender==='F'&&!!state.spouse,
      story:'Chính phu mong được đứng ra quản lý một phần sổ thu chi gia đình. Người nhà nhắc rằng quyền quyết định vẫn thuộc nữ chủ.',
      choices:[['Giao chàng một phần sổ thu chi', {harmony:8,trust:6,money:120}],['Cùng chàng ghi sổ quản gia',{harmony:10,int:1,money:-120}],['Giữ quyền quản gia cho mình',{trust:-7,harmony:-4,fam:1}],['Mời người thân đứng ra phân xử',{harmony:-5,fam:2,money:-180}]],
      followups:['Chính phu cân đối thu chi tốt, tiền dành dụm tăng lên.','Đôi người cùng giữ sổ, tín nhiệm ngày càng sâu.','Phát hiện thất thoát nhỏ và kịp thời chấn chỉnh.','Một người thân không phục quyền nữ chủ, gây dị nghị.','Việc chia quyền khiến vợ chồng tranh lời.','Chi tiêu bất ngờ khiến ngân quỹ gia đình hao hụt.']},
    {id:'female_junior',title:'Tiểu Phu Tranh Sủng',when:()=>state.gender==='F'&&state.family.companions.length>0,
      story:'Một tiểu phu cho rằng chính phu được ưu ái quá mức, xin được dự phần việc trong nhà.',
      choices:[['An ủi, đối xử công bằng',{harmony:10,money:-160}],['Giao tiểu phu quản sổ thu chi',{trust:3,money:130}],['Giữ nguyên tôn ti trong phủ',{harmony:-8,trust:-2}],['Mở gia yến hòa giải',{harmony:12,money:-300}]],
      followups:['Tiểu phu chăm lo gia nghiệp, được mọi người ghi nhận.','Chính phu và tiểu phu hòa giải trước tộc đường.','Hai bên cùng san sẻ việc nhà, gia hòa tăng.','Lời dị nghị từ người quen lan ra ngoài phố.','Một tiểu phu ôm hờn, việc quản gia bị chậm.','Gia yến bất thành, người thân xin ở riêng.']},
    {id:'matrilocal',title:'Lời Gièm Pha Chuyện Ở Rể',when:()=>state.family.matrilocal,
      story:'Trong buổi họp tộc, có người chê bạn nghèo sính lễ nên phải ở rể. Phụ mẫu nhà vợ chờ xem cách bạn ứng xử.',
      choices:[['Nhẫn nhịn, lấy tài năng chứng minh',{int:1,harmony:6,fam:2}],['Cùng vợ đứng ra giải thích',{trust:7,harmony:8}],['Đáp trả trước tộc lão',{fam:-3,harmony:-8}],['Góp tiền tu sửa từ đường',{money:-500,fam:5}]],
      followups:['Tộc trưởng cảm phục, giao bạn giúp trông coi sản nghiệp.','Vợ đứng ra bảo vệ danh dự của bạn.','Một món nợ nhà ngoại được xóa nhờ công lao.','Người trong tộc tiếp tục coi nhẹ tiếng nói của bạn.','Lời qua tiếng lại làm vợ chồng bất hòa.','Gia đình yêu cầu bạn chứng minh năng lực bằng một việc khó.']},
    {id:'male_consortrift',title:'Chính Thất Và Thiếp Bất Hòa',when:()=>state.gender==='M'&&state.family.companions.length>0,
      story:'Chính thất trách bạn quá thiên vị một người thiếp. Nội viện chia thành hai phe, ảnh hưởng cả chuyện chi tiêu.',
      choices:[['Công khai chia đều sinh hoạt phí',{harmony:11,money:-140}],['An ủi và tôn trọng chính thất',{trust:9,harmony:5}],['Bênh vực người thiếp được sủng ái',{harmony:-17,trust:-11}],['Mời trưởng bối hòa giải',{harmony:6,fam:-1,money:-200}]],
      followups:['Hai bên cùng lo việc nhà, hòa khí phục hồi.','Chính thất bớt lo lắng, hai người thêm tin tưởng nhau.','Người thiếp chủ động xin giảm chi phí.','Một bên bỏ về nhà mẹ đẻ nhiều tháng.','Tranh chấp lan đến chuyện phân chia trách nhiệm trong nhà.','Gia đình bị người ngoài đem chuyện nội viện ra đàm tiếu.']},
    {id:'secondary_child',title:'Con Thứ Muốn Theo Học',when:()=>state.children.some(c=>c.legitimacy==='thu'&&c.age>=6),
      story:'Một người con thứ xin theo học cùng các anh chị đích xuất. Gia nhân lo rằng chuyện học hành sẽ gây tranh địa vị.',
      choices:[['Cho tất cả con cùng học',{money:-350,harmony:8,int:1}],['Mời thầy riêng cho con thứ',{money:-500,harmony:4}],['Chỉ cho con thứ học nghề gia đình',{money:80,trust:-4}],['Hỏi nguyện vọng từng người con',{harmony:11,int:1}]],
      followups:['Con thứ bộc lộ tài năng, được thầy đồ khen ngợi.','Bạn học trong lớp giúp đỡ nhau cùng tiến bộ.','Một người con tiến bộ rõ rệt sau kỳ khảo hạch.','Con thứ tủi thân, giảm lòng hiếu kính.','Lời so sánh từ người thân khiến con trẻ buồn lòng.','Người trong nhà bàn việc cho con học theo sở trường.']},
    {id:'household_shortage',title:'Gia Phủ Thiếu Tiền Nuôi Dưỡng',when:()=>state.family.unpaidQuarters>=1,
      story:'Chi phí nuôi dưỡng người phối ngẫu, tiểu phòng hoặc con cái đã thiếu một quý. Người trong nhà chờ bạn định liệu.',
      choices:[['Bán bớt hàng dự trữ',{money:550,harmony:5}],['Cắt khoản xa xỉ trong phủ',{money:220,harmony:-2}],['Đi làm thêm để bù chi phí',{money:380,hp:-2}],['Vay người thân tạm trang trải',{money:700,fam:-3}]],
      followups:['Sổ chi tiêu được sắp xếp lại, gia đạo dần ổn định.','Người thân cùng tìm thêm cách kiếm sống.','Người phối ngẫu tìm cách góp tiền giúp vượt khó.','Khoản vay đến hạn, họ hàng thúc giục trả nợ.','Thiếu thốn khiến người nhà nảy sinh tranh cãi.','Danh vọng giảm khi gia đình bị đồn nợ nần.']},
    {id:'daughter_estate',title:'Trưởng Nữ Xin Chăm Điền Sản',when:()=>state.children.some(c=>c.gender==='F'&&c.age>=16),
      story:'Người con gái trưởng thành xin tham gia việc quản gia. Một số họ hàng vẫn muốn dành quyền này cho con trai.',
      choices:[['Giao nàng quản một phần gia nghiệp',{money:240,harmony:6}],['Cho học sổ sách trước khi giao quyền',{money:-180,int:1,trust:5}],['Để cả con trai lẫn con gái cùng thử',{harmony:9,trust:4}],['Từ chối theo lời người trong tộc',{harmony:-6,fam:1}]],
      followups:['Trưởng nữ quản tiền giỏi, gia sản tăng trưởng.','Anh chị em hợp sức mở cửa hàng mới.','Nàng được nhà quyền quý ngỏ ý hôn phối.','Người trong tộc bất mãn vì thay đổi phép cũ.','Trưởng nữ rời nhà tìm cơ nghiệp riêng.','Sổ điền sản có thiếu sót, gia tộc phải cùng sửa chữa.']},
    {id:'heir_duty',title:'Bàn Chuyện Người Nối Dõi',when:()=>hasKnownAncestralClan()&&state.spouse&&state.age>=34&&state.children.some(c=>c.age>=16&&c.custody!=='former'),
      story:'Trưởng tộc muốn biết ai sẽ gánh vác gia nghiệp. Đích thứ, nam nữ và tài năng của mỗi người đều được đưa ra bàn luận.',
      choices:[['Lấy tài năng và đức hạnh làm đầu',{trust:7,harmony:4}],['Giữ thứ tự đích trưởng truyền thống',{fam:3,harmony:-3}],['Chia của công bằng theo khế ước',{money:-300,harmony:11}],['Hoãn định kế vị, tiếp tục quan sát',{trust:-3,harmony:1}]],
      followups:['Người con được chọn chăm lo tốt gia nghiệp.','Con cái cùng bàn bạc và tôn trọng quyết định trong nhà.','Người thân khen nhà bạn giữ phép công bằng.','Một người con bất mãn, muốn lập nghiệp riêng.','Họ hàng cãi vã chuyện chúc thư kéo dài.','Việc phân chia tài sản gây hao hụt gia nghiệp và danh vọng.']}
  ];
  const REBEL_ANCESTRAL_EPISODES=[
    ['Hồ sơ tội thần','Nha môn tìm thấy hồ sơ tạo phản của trưởng bối.'],
    ['Lời đồn ở trường thi','Giám khảo nhắc đến xuất thân phản thần trước kỳ khảo hạch.'],
    ['Người họ cũ trở về','Hậu duệ của một đồng minh cũ đến tìm gia tộc.'],
    ['Bia công đức bị phá','Người làng tranh cãi về công và tội của tiền nhân.'],
    ['Ân chỉ bất ngờ','Một quan chức đề nghị xét lại bản án của trưởng bối.'],
    ['Kẻ thù đời trước','Hậu nhân của phe đối nghịch yêu cầu thanh toán ân oán.'],
    ['Tộc phả thiếu trang','Một bí mật liên quan đến năm binh biến được phát hiện.'],
    ['Đất phong cũ','Người trong họ tìm thấy khế ước đất bị tịch thu từ đời trước.']
  ];
  const STAGE_ART = {8:['mile-stage-teen','🌿 Bước vào Thiếu niên','Tám tuổi, những ngày chỉ biết chạy nhảy dần qua. Sách vở, phép tắc và những người bạn đầu tiên đang chờ phía trước.'],
    15:['mile-stage-youth','🌙 Bước vào Thanh niên','Mười lăm tuổi, đứng trước ngưỡng cửa đời. Mỗi lựa chọn từ nay sẽ in dấu lên cả một kiếp người.'],
    25:['mile-stage-adult','⛵ Bước vào Trưởng thành','Hai mươi lăm tuổi, gánh nặng gia đình và sự nghiệp đặt lên vai.'],
    40:['mile-stage-middle','🍂 Bước vào Trung niên','Bốn mươi tuổi, nửa đời đã qua. Những điều đã gieo bắt đầu đơm hoa kết trái.'],
    60:['mile-stage-elder','🌸 Bước vào Lão niên','Sáu mươi tuổi, tóc đã bạc. Thời gian còn lại là để nhìn lại và trao truyền.']};
   function officePromotionEligible() {
    if (state.career!=='si' || !state.officePath || state.office.retired || state.office.suspended>0) return false;
    const next=OFFICE_TRACKS[state.officePath].ranks[state.rankIdx+1];
    if (!next) return false;
    const off=state.office;
    return state.fam>=next.reqFam && off.trust>=next.reqTrust && off.tenure>=next.reqTenure &&
      (state.officePath==='van' ? state.int>=next.reqInt && off.merit>=next.reqMerit && off.integrity>=20
        : off.martial>=next.reqMartial && off.glory>=next.reqGlory && off.morale>=next.reqMorale && off.supplies>=15);
  }

  function availableDaughterForWedding() {
    return state.children.find(c=>c.gender==='F' && c.age>=18 && !c.sonInLaw);
  }
  function marriedDaughter() {
    return state.children.find(c=>c.gender==='F' && c.age>=18 && c.sonInLaw && typeof c.sonInLaw.name==='string');
  }
  function ownsMerchantShop() {
    // Thương đạo hiện dùng phẩm cấp: từ Chủ Cửa Hiệu Phố Huyện (cấp 2)
    // trở đi mới là chủ hiệu; cấp đầu chỉ làm tiểu thương bán lẻ.
    return (state.career==='thuong'&&state.rankIdx>=1)||(state.merchant?.shop||0)>0;
  }

  // Một đứa trẻ thất lạc hoặc không rõ nguồn gốc không mặc nhiên có từ đường,
  // trưởng tộc, gia phả hay điền sản của một dòng họ đã được xác nhận.
  function hasKnownAncestralClan(){
    return state.bg?.tier!=='Mồ côi'||state.kin?.clanKnown===true;
  }
  const CLAN_LIFE_EVENTS=new Set([
    'Lễ giỗ trong họ','Chuyện đất tổ tiên','Gia phả thiếu trang','Cánh đồng bạc màu',
    'Lời mời làm trưởng tộc','Cuộc tranh luận trong họ','Ngày sửa lại gia phả',
    'Chuyến thăm quê tổ','Phận sự trong họ tộc','Bí mật gia tộc hé lộ',
    'Người họ hàng xa nhận thân','Đồng ruộng bị nhiễm mặn',
    'Chuyện tổ tiên','Chiếc diều giấy','Người quen vay tiền','Khoản tiền thừa kế xa',
    'Họ tộc chia ruộng','Kẻ giả danh thân thích','Trở lại quê tổ','Quy ước họ tộc',
    'Căn phòng bỏ trống'
  ]);
  function ownsFarmLand(){return (state.farm?.land||0)>0;}
  function ownsGarden(){
    return ownsFarmLand()||!!state.estatePortfolio?.units?.some(u=>
      ['house_bamboo','mansion'].includes(u.type));
  }
  function ownsAntique(){
    return !!state.collections?.items?.some(o=>{
      const kind=collectibleKind(o.id)?.kind;
      return kind==='Cổ ngoạn'||kind==='Gia bảo';
    });
  }

  function isLifeEventAppropriate(event) {
    const title = event[0];
    if (state.age <= 2 && !EARLY_CHILDHOOD_FRIENDLY.has(title)) return false;
    if (state.age >= 3 && INFANCY_ONLY.has(title)) return false;
    if (CHILD_REQUIRED_EVENTS.has(title) && !state.children.length) return false;
    if (title === 'Con trẻ trốn học' && !state.children.some(c => c.age >= 6 && c.age <= 15)) return false;
    if (title === 'Hòa giải hai người con' && state.children.length < 2) return false;
    if (ADULT_CHILD_REQUIRED_EVENTS.has(title) && !state.children.some(c => c.age >= 16)) return false;
    if (SPOUSE_REQUIRED_EVENTS.has(title) && !state.spouse) return false;
    if (CLAN_LIFE_EVENTS.has(title)&&!hasKnownAncestralClan()) return false;
    if (title==='Chiếc rương cũ của cha') {
      const father=state.kin?.parents?.find(p=>p.role==='father');
      if(!father||father.alive||father.status!=='deceased'||
          !hasKnownAncestralClan())return false;
    }
    // Những tình huống mô tả tài sản hoặc người làm của CHÍNH nhân vật
    // không thể sinh ra chỉ từ tuổi tác, tiền bạc hay nghề nghiệp.
    if(title==='Lớp thợ kế cận'&&!(state.workshop?.workers>0))return false;
    if(title==='Người làm lâu năm'&&!(state.estatePortfolio?.servants>0))return false;
    if(title==='Báu vật bị nghi giả'&&!ownsAntique())return false;
    if(['Vườn cây lâu năm'].includes(title)&&!ownsGarden())return false;
    if(['Đồng ruộng bị nhiễm mặn','Cánh đồng bạc màu'].includes(title)&&!ownsFarmLand())return false;
    if(title==='Học trò gặp thất bại'&&
        state.career!=='thuong'&&!ownsMerchantShop())return false;
    if(title==='Đề cử người kế nghiệp'&&
        !(state.workshop?.workers>0)&&!ownsMerchantShop())return false;
    if (title === 'Đám cưới của người con' && !availableDaughterForWedding()) return false;
    if (title === 'Con rể xin lập nghiệp' && !marriedDaughter()) return false;
    if (title === 'Thăng chức bất ngờ' || title === 'Cơ hội được tiến cử') {
      if (!officePromotionEligible()) return false;
    }
    if (title === 'Đề nghị làm quan xa' || title === 'Trách nhiệm ở huyện xa' || title === 'Điều động tới huyện xa') {
      if (state.career!=='si' || !state.officePath || state.office.retired || state.office.suspended>0) return false;
    }
    if (title === 'Thợ giỏi đòi tăng lương' &&
        (!['cong','thuong'].includes(state.career) || state.workshop.workers<1)) return false;
    // Nghề, quyền quản lý và tuổi phải khớp với vai trò mà lời dẫn trao cho nhân vật.
    if (title === 'Lời mời dạy võ' &&
        (state.age<20 || state.career!=='si' || state.officePath!=='vo')) return false;
    if (title === 'Thưởng công cho thợ giỏi' &&
        (!['cong','thuong'].includes(state.career) || state.workshop.workers<1)) return false;
    if (title === 'Đối thủ tung tin xấu' &&
        state.career!=='thuong' && !(state.merchant?.shop>0)) return false;
    if (title === 'Đề nghị mở chi nhánh' && !ownsMerchantShop()) return false;
    if (title === 'Thầy đồ cần người phụ' && state.age<8) return false;
    if (['Khách hàng muốn độc quyền','Người quản kho gian dối','Kho hàng thiếu hụt','Thương vụ muối quy mô lớn','Giao kèo mua lụa'].includes(title) &&
        !['cong','thuong'].includes(state.career)) return false;
    if (STORY_PREQUELS[title] && !state.storyFlags[STORY_PREQUELS[title]]) return false;
    return true;
  }

   function familyGeneratedName(gender) {
    const men=['Tử Hiên','Hoài Nam','Thanh Phong','Minh Triết','Kinh Luân','Bá Đạt','Chí Viễn','Trường An'];
    const women=['Ngọc Khuê','Tĩnh Nhi','Minh Nguyệt','Tử Kỳ','Uyển Thanh','Thanh Liên','Ngọc Lan','Thiên Hương'];
    return SURNAMES[Math.floor(Math.random()*SURNAMES.length)]+' '+(gender==='M'?men:women)[Math.floor(Math.random()*8)];
  }

   function matchmakingCandidateAge() {
    const maxYounger=Math.min(12,state.age-18);
    if(maxYounger>=6 && Math.random()<.05) {
      return state.age-(6+Math.floor(Math.random()*(maxYounger-5)));
    }
    const minAge=Math.max(18,state.age-5),maxAge=state.age+5;
    return minAge+Math.floor(Math.random()*(maxAge-minAge+1));
  }
  function matchmakingAgeMultiplier(candidateAge) {
    // Cưới người trẻ hơn 8 tuổi đắt hơn cưới người trẻ hơn 3 tuổi.
    const younger=state.age-candidateAge;
    return younger>0?1+Math.max(0,younger-2)*.12:
      1+Math.max(0,-younger-3)*.035;
  }
   function familyPartnerAge() {
    return matchmakingCandidateAge();
  }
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
   window.nurtureMarriage=function(kind) {
    if(!state.spouse||!state.family.primary||state.ap<1)return;
    const cost=kind==='feast'?240:80;
    if(state.money<cost)return;
    const f=state.family,p=f.primary;
    state.ap--;state.money-=cost;
    const gain=kind==='feast'?12:7;
    p.affection=Math.min(100,p.affection+gain);
    f.harmony=Math.min(100,f.harmony+(kind==='feast'?4:2));
    if(kind==='feast')state.children.filter(c=>c.age<18&&c.custody!=='former').forEach(c=>c.bond=Math.min(100,(c.bond??72)+3));
    addLog(`💞 ${kind==='feast'?'Mở gia yến':'Tâm tình'} cùng ${p.name}: Tình nghĩa +${gain}, chi ${formatMoney(cost)}.`, 'promo');
    renderUI();
  };
   function familySharedChildren(partner) {
    return state.children.filter(c=>c.age<18&&(c.mother===partner.name||c.father===partner.name));
  }
  function familySeparationCost(mode) {
    const partner=state.family.primary;
    if(!partner)return 0;
    // Tài sản có trước hôn nhân không bị chia; bản lưu cũ không có mốc tài sản
    // sẽ không bị hồi tố phân chia tài sản không rõ nguồn gốc.
    const growth=partner.weddingMoney===null?0:Math.max(0,state.money-partner.weddingMoney);
    const assetsValue=0; // REBUILD: no out-of-scope assets or property are valued.
    const share=Math.min(Math.floor(state.money*.55),Math.floor((growth+assetsValue)* (mode==='hoa_ly'?.38:.55)));
    return (mode==='hoa_ly'?150:300)+share;
  }
  function familyFinishSeparation(mode,custody) {
    const f=state.family,partner=f.primary;
    if(!partner||!state.spouse||underAge(18)||state.ap<1)return;
    const cost=familySeparationCost(mode);
    if(state.money<cost)return;
    const shared=familySharedChildren(partner);
    state.ap--;state.money-=cost;
    for(const child of shared){
      child.custody=custody==='former'?'former':'player';
      child.guardian=child.custody==='former'?partner.name:null;
      child.bond=Math.max(0,(child.bond??72)-(child.custody==='former'?6:2));
    }
    if(partner.royalTitle&&!state.royalCourt.releaseApproved)return;
    f.formerSpouses.push({name:partner.name,age:partner.age,mode,year:state.age,
      royalTitle:partner.royalTitle||null,
      portraitId:partner.portraitId,className:partner.className,
      affection:partner.affection,cost,childCount:shared.length,futureCustody:custody,
      fertility:sanitizeFertilityProfile(partner.fertility,true),
      turn:state.lifetimeTurns,reunited:false,lastReunionAttempt:-999});
    f.formerSpouses=f.formerSpouses.slice(-60);
    const title=mode==='hoa_ly'?'Hòa ly':'Thôi vợ/chồng';
    state.fam=Math.max(0,state.fam-(mode==='hoa_ly'?2:8));
    state.hap=Math.max(0,state.hap-(mode==='hoa_ly'?3:7));
    f.harmony=Math.max(0,f.harmony-(mode==='hoa_ly'?3:9));
    if(partner.royalTitle){
      state.royalCourt.releaseApproved=false;
      state.royalCourt.favor=Math.max(0,state.royalCourt.favor-30);
      state.royalCourt.scrutiny=Math.min(100,state.royalCourt.scrutiny+24);
      state.fam=Math.max(0,state.fam-5);
      addLog('📜 Hôn phối hoàng gia kết thúc với phép của triều đình; mất danh '+
        royalConsortTitle(partner.royalTitle)+'.','risk');
    }
    f.primary=null;f.matrilocal=false;state.spouse=null;
    // Fertility chronicle is outside D scope; no chronicle system is added.
    addLog(`📜 ${title} với ${partner.name}; chi ${formatMoney(cost)} gồm thủ tục và phần gia sản sau cưới. ${shared.length} con chung chưa trưởng thành ${custody==='former'?'theo người cũ':'ở cùng bạn'}. Hai bên có thể tái hôn.`,mode==='hoa_ly'?'normal':'risk');
    renderUI();
  }
  function familyChooseCustody(mode,byRequest=false) {
    const p=state.family.primary;
    if(!p)return;
    const shared=familySharedChildren(p),price=familySeparationCost(mode);
    const title=mode==='hoa_ly'?'🕊️ Ký hòa ly thư':'📜 Thôi vợ/chồng';
    const description=`${p.name}, ${p.age} tuổi. Tình nghĩa hiện tại ${Math.round(p.affection)}/100. `+
      `Tốn ${formatMoney(price)}, 1 điểm hành động. ${mode==='hoa_ly'?(byRequest?'Đối phương đã chủ động xin hòa ly, hai bên đều đồng thuận.':'Hai bên phải cùng đồng thuận; nếu bị từ chối chỉ mất 50 Văn và một lượt.'):'Bạn chủ động đoạn duyên, bị trừ 8 Danh vọng và 7 Hạnh phúc.'} `+
      (shared.length?`Hai người có ${shared.length} con chung chưa trưởng thành; hãy chọn nơi ở cho con. Nếu con theo người cũ, bạn phải cấp dưỡng mỗi quý.`:'Không có con chung dưới 18 tuổi cần sắp xếp nơi ở.');
    const act=(where)=>{
      if(!state.family.primary||state.ap<1||state.money<familySeparationCost(mode))return;
      if(mode==='hoa_ly'&&!byRequest){
        const chance=Math.max(.10,Math.min(.95,.96-p.affection*.009-shared.length*.045+state.family.unpaidQuarters*.06));
        if(Math.random()>=chance){
          state.ap--;state.money-=50;
          p.affection=Math.max(0,p.affection-2);
          addLog(`🍃 ${p.name} chưa đồng thuận hòa ly; cuộc thương lượng tốn 50 Văn và 1 ĐHĐ.`, 'normal');
          renderUI();return;
        }
      }
      familyFinishSeparation(mode,where);
    };
    showModal(title,description,[
      ...(shared.length?[
        {text:`🏡 ${shared.length} con ở với bạn`,disabled:state.money<price||state.ap<1,fn:()=>act('player')},
        {text:`🏠 ${shared.length} con theo ${p.name}`,disabled:state.money<price||state.ap<1,fn:()=>act('former')}
      ]:[{text:'✅ Xác nhận kết thúc hôn nhân',disabled:state.money<price||state.ap<1,fn:()=>act('player')}]),
      {text:'Quay lại Gia Môn',fn:()=>renderUI()}
    ],'hon-hoa-ly');
  }
   function triggerFamilyRupture() {
    const p=state.family.primary;
    if(!state.spouse||!p||p.royalTitle||p.affection>12||underAge(18)||
      state.lifetimeTurns-(p.enteredAt||0)<4||Math.random()>=.12)return false;
    showModal('🍂 Phối ngẫu xin hòa ly',
      `${p.name} cảm thấy tình nghĩa chỉ còn ${Math.round(p.affection)}/100, muốn chia tay trong êm đẹp. Bạn có thể chấp thuận, hoặc cố gắng hàn gắn.`,[
        {text:'🕊️ Đồng ý hòa ly, bàn chuyện con cái',disabled:state.ap<1||state.money<familySeparationCost('hoa_ly'),fn:()=>familyChooseCustody('hoa_ly',true)},
        {text:'💞 Xin thêm cơ hội tâm tình (80 Văn)',disabled:state.ap<1||state.money<80,fn:()=>window.nurtureMarriage('talk')},
        {text:'⏳ Tạm hoãn, giữ khoảng cách',fn:()=>{p.affection=Math.max(0,p.affection-3);addLog(`🍂 ${p.name} tạm hoãn chuyện hòa ly nhưng tình nghĩa phai nhạt thêm.`,'risk');renderUI();}}
      ]);
    return true;
  }
 // REBUILD valuation matches the permitted existing cash/debt model, not source asset parity.
 function familyHouseholdWealth(){return Math.max(0,s.money-(s.estate?.debt||0)-(s.economy?.taxDebt||0)-(s.economy?.funeralDebt||0));}
 // REBUILD NPC display adapter: source economic class, no new portrait asset catalogue.
   function adultNpcClassFromWealth(amount){
    const v=Number(amount)||0;
    return v>=25000?'Quý tộc':v>=9500?'Thượng lưu':v>=2500?'Trung lưu':'Hạ lưu';
  }
 const adultNpcPickId=()=>null;
   function familyProposal(name,arranged=false) {
    const female=state.gender==='F', maleFamilyWealth=familyHouseholdWealth();
    const prospectiveWealth=Math.floor(900+Math.random()*Math.max(8000,state.money*1.8));
    const proposedAge=familyPartnerAge();
    const asking=Math.ceil((600+Math.floor(Math.random()*2200))*matchmakingAgeMultiplier(proposedAge)/10)*10;
    const candidate={name,age:proposedAge,birthWealth:prospectiveWealth,asking,
      className:adultNpcClassFromWealth(prospectiveWealth),
      portraitId:adultNpcPickId(state.gender==='F'?'M':'F',adultNpcClassFromWealth(prospectiveWealth),proposedAge,name),
      upkeep:130,affection:arranged?62:78,kind:'primary',enteredAt:state.lifetimeTurns,
      fertility:createFertilityProfile()};
    const normalAffordable=state.money>=asking+860;
    // Ở rể: nam không đủ sính lễ và nhà gái giàu hơn phía nam.
    const maleMatrilocal=!female&&state.money<asking&&prospectiveWealth>maleFamilyWealth;
    const femaleReceivesHusband=female&&prospectiveWealth<Math.max(asking,maleFamilyWealth);
    const marry=(mode,cost)=>{
      if(state.spouse||state.money<cost)return;
      state.money-=cost;
      state.spouse=name;
      state.family.primary={...candidate,affection:mode==='matrilocal'?75:candidate.affection};
      state.family.primary.residence=mode;
      state.family.primary.weddingMoney=state.money;
      state.family.primary.weddingAssets=[]; // REBUILD: no asset system is added.
      state.family.matrilocal=mode==='matrilocal'&&!female;
      state.family.harmony=Math.min(100,state.family.harmony+(mode==='matrilocal'?5:8));
      state.hap=Math.min(100,state.hap+(arranged?8:12));
      const kind=female?'chính phu':'chính thất';
      addLog(`💍 Kết duyên cùng ${name} (${kind})${mode==='matrilocal'?' theo tục ở rể / nhập gia':''}; lễ cưới ${formatMoney(cost)}.`, 'promo');
      renderUI();
    };
    const matchmaker=state.bg?.tier==='Mồ côi'
      ? (/đạo quán|chùa|tự viện/.test(state.bg.name||'')?'Người nuôi dưỡng tại đạo quán ngỏ lời mai mối':'Người giám hộ ngỏ lời mai mối')
      : 'Phụ mẫu tiến cử';
    const intro=`${arranged?matchmaker:'Bạn có duyên gặp'} ${name}, ${candidate.age} tuổi. Gia sản nhà đối phương khoảng ${formatMoney(prospectiveWealth)}; lễ hỏi ${formatMoney(asking)}. Gia sản nhà bạn ${formatMoney(maleFamilyWealth)}. `+
      (female?'Bạn là nữ chủ, có thể cưới một chính phu và về sau hỏi cưới thêm các tiểu phu.':'Nếu không đủ sính lễ mà nhà gái giàu hơn, bạn có thể xin ở rể.');
    const choices=female?[
      {text:`💍 Hỏi cưới chính phu (${formatMoney(asking)})`,disabled:!normalAffordable,fn:()=>marry('own',asking)},
      {text:`🏡 Mời chàng nhập gia bên nhà gái (${formatMoney(Math.floor(asking*.55))})`,disabled:!femaleReceivesHusband||state.money<Math.floor(asking*.55)+860,fn:()=>marry('wifehome',Math.floor(asking*.55))},
      {text:'📜 Hoãn cưới để tích góp lễ hỏi',fn:()=>{addLog('Đôi bên tạm hoãn hôn kỳ để tích góp lễ hỏi.');renderUI();}},
      {text:'🍃 Giữ duyên bằng hữu, không kết hôn',fn:()=>{addLog('Bạn từ chối mối hôn sự.');renderUI();}}
    ]:[
      {text:`💍 Cưới chính thất (${formatMoney(asking)})`,disabled:!normalAffordable,fn:()=>marry('own',asking)},
      {text:'🏡 Xin ở rể, không phải nộp sính lễ',disabled:!maleMatrilocal,fn:()=>marry('matrilocal',0)},
      {text:'📜 Hoãn cưới để dành sính lễ',fn:()=>{addLog('Bạn xin hoãn cưới, tiếp tục tích góp sính lễ.');renderUI();}},
      {text:'🍃 Từ chối hôn sự',fn:()=>{addLog('Bạn từ chối mối hôn sự.');renderUI();}}
    ];
    showModal(female?'💍 Hỏi Cưới Chính Phu':'🏮 Cưới Vợ & Ở Rể',intro,choices,'hon-hoi-cuoi');
  }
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
  function triggerFamilyEvent() {
    if(!state.spouse||underAge(18)||Math.random()>=.13)return false;
    const f=state.family;
    const choices=FAMILY_EVENTS.filter(e=>e.when()&&
      (e.id==='heir_duty'?f.seen[e.id]===undefined:
        (f.seen[e.id]===undefined||state.lifetimeTurns-f.seen[e.id]>=12)));
    if(!choices.length)return false;
    const event=choices[Math.floor(Math.random()*choices.length)];
    f.seen[event.id]=state.lifetimeTurns;
    renderUI();
    // Chỉ dùng tranh tranh sủng khi câu chuyện thực sự về xung đột trong nhà.
    const familyArt=/Tranh Sủng|Bất Hòa|Gièm Pha/.test(event.title)?'home-rivalry':null;
    showModal('🏮 Gia Môn · '+event.title,event.story,event.choices.map(([label,eff],i)=>({
      text:label,fn:()=>{
        applyFamilyEventEffect(eff);
        const riskChance=Math.max(.08,Math.min(.85,(60-f.harmony)/100+(i===2?.2:0)));
        const risk=Math.random()<riskChance;
        const branch=(risk?3:0)+Math.floor(Math.random()*3);
        const message=event.followups[branch];
        addLog(`🏮 ${event.title}: ${label}. ${message}`,risk?'risk':'promo');
        renderUI();
        showModal('📜 Hệ Quả Gia Môn · '+event.title,message,
          [{text:'Ghi nhận kết quả',fn:()=>renderUI()}],null);
      }
    })),familyArt);
    return true;
  }

  // ===== Hôn phối hoàng tộc: triều ân, ngự sử, hậu vận và huyết mạch =====
   // Sự kiện theo sáu giai đoạn cuộc đời; mỗi đời không gặp lại sự kiện cho tới khi hết nhóm.
  function eventMoneyScale(age) {
    if (age < 8) return 0.25;
    if (age < 15) return 0.5;
    if (age < 25) return 2;
    if (age < 40) return 5;
    if (age < 60) return 8;
    return 10;
  }

  function eventMoneyDelta(action) {
    return Math.round((action.money || 0) * eventMoneyScale(state.age));
  }

  function eventOutcomeDescription(action) {
    const statNames = { hp: 'Sinh Mệnh', int: 'Trí Tuệ', vir: 'Đức Hạnh', hap: 'Hạnh Phúc', fam: 'Danh Vọng' };
    const changes = Object.entries(statNames)
      .filter(([key]) => action[key])
      .map(([key, name]) => `${action[key] > 0 ? '+' : ''}${action[key]} ${name}`);
    const money = eventMoneyDelta(action);
    if (money) changes.push(`${money > 0 ? '+' : '-'}${formatMoney(Math.abs(money))}`);
    return changes.join(', ');
  }

  function chooseCausalBranch(action, actionIndex) {
    // Mọi nhánh đều có thể xảy ra; lựa chọn ban đầu chỉ làm đổi xác suất.
    const goodwill = (action.vir || 0) + (action.fam || 0) * 0.5 + (action.hap || 0) * 0.25;
    const weights = [
      3 + Math.max(0, goodwill),
      3 + Math.max(0, -goodwill) + (actionIndex === 1 ? 1 : 0),
      3 + (actionIndex === 0 || actionIndex === 2 ? 1.5 : 0),
      2 + (actionIndex === 1 || actionIndex === 3 ? 2 : 0),
      3 + Math.max(0, goodwill / 2),
      2 + (actionIndex === 3 ? 1 : 0)
    ];
    const total = weights.reduce((sum, w) => sum + w, 0);
    let roll = Math.random() * total;
    for (let i = 0; i < weights.length; i++) {
      roll -= weights[i];
      if (roll < 0) return i;
    }
    return 5;
  }

  function causalDelayTurns(stage) {
    const stepsPerYear = state.age <= 14 ? 2 : 4;
    const maxYears = state.age >= 80 ? 2 : 4;
    const years = 1 + Math.floor(Math.random() * maxYears);
    return stage === 1 ? years * stepsPerYear : Math.max(2, stepsPerYear + Math.floor(Math.random() * stepsPerYear * 2));
  }

  function scheduleConsequence(event, eventId, action, actionIndex) {
    if (!CAUSAL_EVENT_IDS.has(eventId) || state.causalSeeds.includes(eventId)) return;
    const branch = chooseCausalBranch(action, actionIndex);
    state.causalSeeds.push(eventId);
    state.pendingConsequences.push({
      seedId: eventId,
      eventTitle: event[0],
      style: event[2],
      choiceLabel: action.label,
      originAge: state.age,
      branch: branch,
      stage: 1,
      dueTurn: state.lifetimeTurns,
      urgent: true
    });
    queueImmediateOutcome('life');
    addLog('🪷 Nhân quả của chuyện “' + event[0] + '” sẽ được giải quyết ngay.', 'normal');
  }

  function mergedCausalEffect(a, b) {
    const effect = {};
    for (const key of ['hp', 'int', 'vir', 'hap', 'fam', 'money']) {
      effect[key] = (a[key] || 0) + (b[key] || 0);
    }
    return effect;
  }

  function applyCausalEffect(effect) {
    for (const key of ['hp', 'int', 'vir', 'hap', 'fam']) {
      if (effect[key]) {
        state[key] = Math.round(Math.max(0, Math.min(100, state[key] + effect[key])) * 10) / 10;
      }
    }
    state.money = Math.max(0, state.money + eventMoneyDelta(effect));
  }

  function forgetPendingConsequence(episode) {
    const index = state.pendingConsequences.findIndex(
      item => item.seedId === episode.seedId && item.stage === episode.stage
    );
    if (index !== -1) state.pendingConsequences.splice(index, 1);
  }

  function resolveCausalEncounter(episode, responseIndex) {
    forgetPendingConsequence(episode);
    const branch = CAUSAL_BRANCHES[episode.branch];
    const choice = branch.choices[responseIndex];
    const effect = mergedCausalEffect(branch.effect, choice);
    applyCausalEffect(effect);
    const responseLabel=causalResponseLabel(episode,responseIndex);
    addLog('🔮 ' + branch.title + ' — ' + episode.eventTitle + ': ' +
      responseLabel + '. ' + eventOutcomeDescription(effect), effect.vir > 0 ? 'lucky' : 'normal');
    if (state.hp <= 0) {
      handleDeath();
      return;
    }
    state.pendingConsequences.push({
      ...episode,
      stage: 2,
      responseIndex: responseIndex,
      dueTurn: state.lifetimeTurns
    });
    queueImmediateOutcome('life');
    renderUI();
  }

  // Hậu quả phải bắt nguồn từ sự kiện và quyết định thực tế: không tự thêm
  // người học trò, cửa tiệm, con cháu hay bệnh án cho nhân vật chưa từng có chúng.
  const CAUSAL_CONTEXT_TURNS = [
    'Một người chứng kiến quyết định ấy nhớ đến cách bạn ứng xử và muốn đáp lại thiện ý.',
    'Một người liên quan vẫn hiểu khác ý bạn; khúc mắc cũ cần được nói rõ.',
    'Từ quyết định ấy nảy ra cơ hội mới, song chưa ai biết có nên nắm lấy hay không.',
    'Một trách nhiệm chưa giải quyết trọn vẹn khiến người liên quan tìm đến hỏi chuyện.',
    'Người quanh bạn rút ra bài học từ lần ấy và muốn cùng bàn cách tiếp nối.',
    'Một chi tiết bị bỏ qua khi sự việc diễn ra nay được nhắc lại, có thể đổi cách mọi người nhìn nhận.'
  ];
  const CHILD_CAUSAL_RESPONSES = [
    ['Cảm ơn và đáp lại bằng việc vừa sức','Nhận lời, tiếp tục chăm chỉ'],
    ['Nhờ người lớn giúp giảng hòa','Giữ khoảng cách, tránh cãi vã'],
    ['Xin phép người nuôi dưỡng rồi thử','Hỏi kỹ trước khi quyết định'],
    ['Nhận lỗi và làm phần mình','Nhờ thầy hoặc người lớn cùng tháo gỡ'],
    ['Ghi nhớ và chia sẻ với bạn bè','Tôn trọng quyết định của người khác'],
    ['Nhờ người lớn giúp kiểm chứng','Tạm giữ kín khi chưa rõ thực hư']
  ];
  function causalResponseLabel(episode,index){
    if((episode.originAge??state.age)<18)
      return CHILD_CAUSAL_RESPONSES[episode.branch]?.[index]||CAUSAL_BRANCHES[episode.branch].choices[index].label;
    return CAUSAL_BRANCHES[episode.branch].choices[index].label;
  }
  function contextualCausalTale(episode){
    const origin=`Trong chuyện “${episode.eventTitle}”, bạn từng chọn “${episode.choiceLabel}”. `;
    return origin+CAUSAL_CONTEXT_TURNS[episode.branch];
  }

  function triggerPendingConsequence() {
    if (!state.pendingConsequences.length) return false;
    const due = state.pendingConsequences
      .filter(item => item.dueTurn <= state.lifetimeTurns)
      // Hồi kết của lựa chọn vừa đáp phải xuất hiện trước các chuyện đang chờ khác.
      .sort((a, b) => Number(!!b.urgent)-Number(!!a.urgent) || b.stage-a.stage || a.dueTurn-b.dueTurn);
    if (!due.length) return false;
    const episode = due[0];
    const branch = CAUSAL_BRANCHES[episode.branch];
    if (!branch) return false;
    const theme = CAUSAL_STYLE_THEMES[(episode.style || '').replace(/4$/, '')] || 'reflection';
    if (episode.stage === 1) {
      const tale = contextualCausalTale(episode);
      const choices = branch.choices.map((action, index) => {
        const effect = mergedCausalEffect(branch.effect, action);
        return {
          text: causalResponseLabel(episode,index),
          fn: () => resolveCausalEncounter(episode, index)
        };
      });
      renderUI();
      // Hệ quả đời thường là đoạn truyện ngắn, không mượn tranh phong cảnh
      // hay đại cảnh chính sự chỉ vì trùng nhóm chủ đề.
      showModal('🪷 Nhân Quả · ' + branch.title, tale, choices, null);
    } else {
      const responseIndex = episode.responseIndex === 1 ? 1 : 0;
      const ending = `Sau chuyện “${episode.eventTitle}” và cách bạn ứng xử “${causalResponseLabel(episode,responseIndex)}”, `+
        branch.endings[responseIndex].charAt(0).toLowerCase()+branch.endings[responseIndex].slice(1);
      renderUI();
      artHint = null;
      showModal('📜 Hồi Kết Nhân Quả · ' + episode.eventTitle,
        ending, [{
          text: 'Ghi nhớ chuyện này trong nhân sinh ký',
          fn: () => {
            forgetPendingConsequence(episode);
            state.completedConsequences++;
            applyCausalEffect(responseIndex === 0 ? {vir:0.5, fam:0.5} : {int:0.5, hap:0.5});
            addLog('📜 Nhân quả khép lại: ' + episode.eventTitle + '. ' + ending, 'promo');
            renderUI();
          }
        }],null);
    }
    return true;
  }
   function applyLifeStoryEffect(event, action) {
    switch(action.kind) {
      case 'promotion': {
        if (!officePromotionEligible()) {
          addLog('📜 Hồ sơ tiến cử chưa đủ điều kiện khảo khóa, chưa thể nhận phẩm hàm mới.', 'risk');
          return;
        }
        const off=state.office, next=OFFICE_TRACKS[state.officePath].ranks[state.rankIdx+1];
        const chance=Math.max(.42,Math.min(.9,.5+off.trust*.003+off.integrity*.001-off.scandals*.045));
        if (Math.random()<chance) {
          state.rankIdx++;
          off.tenure=0;
          off.trust=Math.min(100,off.trust+2);
          state.hap=Math.min(100,state.hap+6);
          addLog('🏛️ Khảo khóa được chuẩn tấu: thăng chính thức lên '+next.title+'. Đây là thăng một phẩm theo công tích, không vượt cấp.', 'promo');
        } else {
          off.trust=Math.max(0,off.trust-1);
          addLog('📜 Sớ tiến cử bị ngự sử yêu cầu xét lại. Chức vụ chưa thay đổi; có thể nộp sớ ở kỳ sau.', 'risk');
        }
        return;
      }
      case 'promotion_wait':
        state.office.merit=Math.min(100,state.office.merit+3);
        state.office.trust=Math.min(100,state.office.trust+1);
        addLog('📜 Tạm hoãn tiến cử; tích thêm chính tích, triều tín và chờ kỳ khảo khóa sau.', 'normal');
        return;
      case 'raise':
        state.workshop.wage=Math.min(280,state.workshop.wage+35);
        state.workshop.loyalty=Math.min(100,state.workshop.loyalty+20);
        addLog('⚒️ Ký lại hợp đồng thợ: lương tăng 35 Văn/người/quý, lòng trung thành +20; chi phí này sẽ trừ vào lợi nhuận thực.', 'promo');
        return;
      case 'deny_raise':
        state.workshop.loyalty=Math.max(0,state.workshop.loyalty-35);
        if (state.workshop.workers>0 && Math.random()<.55) {
          state.workshop.workers--;
          addLog('⚠️ Một thợ giỏi bỏ xưởng sau khi không được tăng lương, sản lượng từ nay giảm.', 'risk');
        } else addLog('⚠️ Thợ tạm ở lại nhưng lòng tin sa sút; họ có thể bỏ đi trong các quý tới.', 'risk');
        return;
      case 'daughter_wedding': {
        const daughter=availableDaughterForWedding();
        if (!daughter) return;
        daughter.sonInLaw={name:familyGeneratedName('M'),age:Math.max(18,daughter.age+Math.floor(Math.random()*7)-3),
          trust:60,loanCount:0,marriedAt:state.lifetimeTurns};
        addLog('💒 '+daughter.name+' thành hôn với '+daughter.sonInLaw.name+
          '. Hai nhà đã xác nhận thân phận con rể; những sự kiện về chàng mới có thể xuất hiện.', 'promo');
        if (state.age<60 && !state.storyPending.some(x=>x.title==='Con rể xin lập nghiệp'))
          state.storyPending.push({title:'Con rể xin lập nghiệp',minAge:40,
            dueTurn:state.lifetimeTurns+4});
        return;
      }
      case 'wedding_wait':
        addLog('💌 Hai gia đình hoãn việc thành hôn; con gái vẫn chưa có phu quân và sẽ có thể bàn chuyện lại.', 'normal');
        return;
      case 'son_in_law_loan': {
        const daughter=marriedDaughter();
        if (!daughter) return;
        const principal=Math.max(0,-eventMoneyDelta(action));
        daughter.sonInLaw.loanCount=(daughter.sonInLaw.loanCount||0)+1;
        daughter.sonInLaw.trust=Math.min(100,(daughter.sonInLaw.trust||60)+7);
        state.sonInLawLoans.push({husband:daughter.sonInLaw.name,amount:principal,
          dueTurn:state.lifetimeTurns+8});
        addLog('📜 Cho con rể '+daughter.sonInLaw.name+' vay '+formatMoney(principal)+
          ' có giao kèo, hạn trả sau hai năm. Kết quả làm ăn sẽ được quyết toán.', 'normal');
        return;
      }
      case 'son_in_law_mentor': {
        const daughter=marriedDaughter();
        if (!daughter) return;
        daughter.sonInLaw.trust=Math.min(100,(daughter.sonInLaw.trust||60)+4);
        addLog('🏮 Con rể '+daughter.sonInLaw.name+' được học nghề và thử kế hoạch nhỏ trước khi xin vốn lớn.', 'lucky');
        return;
      }
    }
  }

  function scheduleStoryChapter(event, action, actionIndex) {
    const title=event[0], sequel=STORY_FOLLOWUPS[title];
    if (!sequel) return;
    state.storyFlags[title]={choice:actionIndex,label:action.label,age:state.age};
    const target=[...LIFE_EVENTS,...EXTRA_LIFE_EVENTS].flatMap(group=>
      group.events.map((entry,index)=>({entry,min:group.min,max:group.max,index})))
      .find(item=>item.entry[0]===sequel);
    if (!target || state.storyPending.some(item=>item.title===sequel)) return;
    state.storyPending.push({title:sequel,minAge:target.min,dueTurn:state.lifetimeTurns,urgent:true});
    if (state.age>=target.min) queueImmediateOutcome('story');
    addLog('🕯️ Câu chuyện “'+title+'” có hồi tiếp. Nếu đủ tuổi và điều kiện, chương tiếp sẽ mở ngay.', 'normal');
  }

  function findLifeEventByTitle(title) {
    for (const [isNew,groups] of [[false,LIFE_EVENTS],[true,EXTRA_LIFE_EVENTS]])
      for (const group of groups) {
        const i=group.events.findIndex(item=>item[0]===title);
        if (i>=0) return {event:group.events[i],id:(isNew?'extra:':'')+group.min+':'+i,isNew,group};
      }
    return null;
  }

  function presentLifeEvent(picked,group,linked=false) {
    const [title,description,style]=picked.event;
    const baseActions=SPECIAL_LIFE_ACTIONS[title] || (picked.isNew?FOUR_CHOICE_ACTIONS[style]:EVENT_ACTIONS[style]);
    const actions=title==='Thầy đồ cần người phụ'&&state.age<18&&baseActions
      ?baseActions.map((action,i)=>({...action,label:[
        'Giúp thầy xếp sách và chuẩn bị lớp',
        'Xin thầy chỉ cách chấm bài đơn giản',
        'Rủ bạn học cùng hỗ trợ thầy',
        'Nhận phần việc vừa với sức mình'
      ][i]})) :baseActions;
    if (!actions || actions.length!==(picked.isNew?4:2)) return false;
    if (!state.seenLifeEvents.includes(picked.id)) state.seenLifeEvents.push(picked.id);
    let story=description;
    if (title==='Đám cưới của người con') {
      const daughter=availableDaughterForWedding();
      if (daughter) story+=' Người muốn thành hôn là '+daughter.name+', '+daughter.age+' tuổi.';
    }
    if (title==='Con rể xin lập nghiệp') {
      const daughter=marriedDaughter();
      if (daughter) story+=' Đó là '+daughter.sonInLaw.name+', phu quân của '+daughter.name+'.';
    }
    if (title==='Thợ giỏi đòi tăng lương') story+=' Xưởng hiện thuê '+state.workshop.workers+
      ' người, trả '+formatMoney(state.workshop.wage)+'/người/quý; độ gắn bó '+state.workshop.loyalty+'/100.';
    if (title==='Thăng chức bất ngờ' || title==='Cơ hội được tiến cử') {
      const next=OFFICE_TRACKS[state.officePath].ranks[state.rankIdx+1];
      story+=' Chức đang giữ: '+OFFICE_TRACKS[state.officePath].ranks[state.rankIdx].title+
        '; chức được xét: '+next.title+'. Lần tiến cử này vẫn phải được phê chuẩn.';
    }
    const choices=actions.map((action,actionIndex)=>{
      const cost=Math.max(0,-eventMoneyDelta(action));
      const affordable=state.money>=cost;
      return {text:action.label+(affordable?'':' — Không đủ tiền'),
        disabled:!affordable,fn:()=>applyLifeEventChoice(picked.event,action,picked.id,actionIndex)};
    });
    renderUI();
    // Biến cố sinh hoạt nhỏ không dùng tranh minh họa chung theo nhóm.
    // Chỉ hiện tranh khi có cảnh được vẽ và gắn đúng tên câu chuyện này.
    const illustration=lifeEventArt(title);
    showModal((linked?'🕯️ Hồi tiếp · ':picked.isNew?'✨ ':'📜 ')+title+
      (picked.isNew?' · 4 lựa chọn':''),story,choices,illustration);
    return true;
  }

  function triggerStoryChapter() {
    for (let i=state.storyPending.length-1;i>=0;i--) {
      const pending=state.storyPending[i],target=findLifeEventByTitle(pending.title);
      if (!target || state.age>target.group.max || state.seenLifeEvents.includes(target.id))
        state.storyPending.splice(i,1);
    }
    const due=state.storyPending.find(item=>item.urgent&&item.dueTurn<=state.lifetimeTurns&&state.age>=item.minAge)||
      state.storyPending.find(item=>item.dueTurn<=state.lifetimeTurns&&state.age>=item.minAge);
    if (!due) return false;
    const target=findLifeEventByTitle(due.title);
    if (!target || !isLifeEventAppropriate(target.event)) return false;
    state.storyPending=state.storyPending.filter(x=>x!==due);
    return presentLifeEvent(target,target.group,true);
  }

  function applyLifeEventChoice(event, action, eventId, actionIndex) {
    for (const key of ['hp', 'int', 'vir', 'hap', 'fam']) {
      if (action[key]) state[key] = Math.round(Math.max(0, Math.min(100, state[key] + action[key])) * 10) / 10;
    }
    const moneyDelta = eventMoneyDelta(action);
    state.money = Math.max(0, state.money + moneyDelta);
    addLog(`📜 ${event[0]} — ${action.label}. ${eventOutcomeDescription(action)}`, moneyDelta < 0 || action.hp < 0 ? 'normal' : 'lucky');
    applyLifeStoryEffect(event,action);
    scheduleStoryChapter(event,action,actionIndex);
    if (action.kind==='wedding_wait') state.seenLifeEvents=state.seenLifeEvents.filter(id=>id!==eventId);
    const hasNewConsequence=CAUSAL_EVENT_IDS.has(eventId)&&!state.causalSeeds.includes(eventId);
    scheduleConsequence(event, eventId, action, actionIndex);
    if (state.hp <= 0 || state.age >= 95) handleDeath();
    else {
      renderUI();
      if (!hasNewConsequence) {
        showModal('📜 Hệ Quả · '+event[0],
          eventOutcomeDescription(action)||'Quyết định đã được ghi nhận vào hành trình nhân sinh.',
          [{text:'Ghi nhận hệ quả',fn:()=>renderUI()}],null);
      }
    }
  }

  function triggerLifeEvent() {
    const group = LIFE_EVENTS.find(g => state.age >= g.min && state.age <= g.max);
    if (!group) return false;
    const newGroup = EXTRA_LIFE_EVENTS.find(g => g.min === group.min);
    const allEvents = [
      ...group.events.map((event, index) => ({ event, id: `${group.min}:${index}`, isNew: false })),
      ...(newGroup ? newGroup.events.map((event, index) => ({ event, id: `extra:${group.min}:${index}`, isNew: true })) : [])
    ].filter(item => isLifeEventAppropriate(item.event) &&
      !state.storyPending.some(pending=>pending.title===item.event[0]));
    const available = allEvents.filter(item => !state.seenLifeEvents.includes(item.id));
    // Giữ mã sự kiện cũ cho save cũ; chỉ cho phép lặp khi đã gặp hết sự kiện phù hợp.
    const pool = available.length ? available : allEvents;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (!picked) return false;
    return presentLifeEvent(picked,group);
  }

  // 80 biến cố quyền thế: không có chỉ số Thù Oán và không tạo hồi kết chờ năm sau.
   function sanitizeRebellionLegacy(raw){
    if(!raw||typeof raw!=='object'||!raw.origin)return null;
    const score=n=>Number.isFinite(n)?Math.max(0,Math.min(100,Math.round(n))):50;
    return {origin:String(raw.origin).slice(0,80),ending:String(raw.ending||'').slice(0,80),
      generations:Math.max(1,Math.min(99,Math.floor(raw.generations||1))),
      honor:score(raw.honor),crimes:score(raw.crimes),court:score(raw.court),power:score(raw.power),
      seen:Array.isArray(raw.seen)?raw.seen.filter(x=>typeof x==='string').slice(-35):[]};
  }
   function rebelAncestralTurn(){
    const a=state?.ancestralRebellion;if(!a||state.age<16||Math.random()>=.055)return false;
    const seen=new Set(a.seen||[]),avail=REBEL_ANCESTRAL_EPISODES.filter(e=>!seen.has(e[0]));
    if(!avail.length)return false;
    const [title,story]=avail[Math.floor(Math.random()*avail.length)];
    a.seen.push(title);
    showModal('📜 Di Họa Gia Tộc · '+title,story+'\nGia tộc từng có trưởng bối tạo phản. Nay ngươi sẽ làm gì?',[
      {text:'Tìm chứng cứ minh oan · 3.000 Văn',disabled:state.money<3000,fn:()=>{
        state.money-=3000;a.crimes=rbClamp(a.crimes-7);a.court=rbClamp(a.court+4);
        addLog('📜 '+title+': tìm chứng cứ cũ, tội trạng gia tộc được xem xét.','promo');renderUI();}},
      {text:'Nhờ người có quan hệ can thiệp · 1.000 Văn',disabled:state.money<1000,fn:()=>{
        state.money-=1000;a.court=rbClamp(a.court+5);a.power=rbClamp(a.power+2);
        addLog('📜 '+title+': nhờ người đứng ra điều đình.');renderUI();}},
      {text:'Công khai đối mặt chuyện cũ',fn:()=>{a.honor=rbClamp(a.honor+5);a.crimes=rbClamp(a.crimes+2);
        addLog('📜 '+title+': nhận lời đối chất trước mọi người.');renderUI();}},
      {text:'Không nhắc đến quá khứ',fn:()=>{a.honor=rbClamp(a.honor-2);a.court=rbClamp(a.court-1);
        addLog('📜 '+title+': im lặng chờ sóng gió qua đi.');renderUI();}}
    ],'reb-di-hoa');return true;
  }
  function rebelLegacyForChild(){
    const old=state.ancestralRebellion,b=state.rebellion;
    if(!b.started&&!old)return null;
    if(!b.started&&old)return sanitizeRebellionLegacy({...old,generations:old.generations+1,seen:[]});
    const win=REBELLION_FATES.find(x=>x.name===b.ending)?.group==='win';
    const loss=REBELLION_FATES.find(x=>x.name===b.ending)?.group==='loss';
    return {origin:state.name,ending:b.ending||'Tạo phản chưa ngã ngũ',
      generations:old?old.generations+1:1,
      honor:rbClamp((old?.honor||40)*.25+(win?70:loss?12:35)),
      crimes:rbClamp((old?.crimes||0)*.25+(win?45:loss?82:60)),
      court:rbClamp((old?.court||40)*.25+(win?38:loss?6:20)),
      power:rbClamp((old?.power||30)*.25+(win?68:loss?10:35)),seen:[]};
  }
   function validateGivenName(value) {
    const name=String(value||'').normalize('NFC').trim().replace(/\s+/g,' ');
    if ([...name].length<2 || [...name].length>28)
      return {name:'',error:'Tên riêng phải có từ 2 đến 28 ký tự.'};
    if (!/^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u.test(name))
      return {name:'',error:'Chỉ dùng chữ cái, dấu cách, dấu nháy hoặc dấu nối trong tên.'};
    if (SURNAMES.includes(name.split(' ')[0]))
      return {name:'',error:'Không nhập họ. Game sẽ tự đặt họ, bạn chỉ cần chọn tên riêng.'};
    return {name,error:''};
  }
 // REBUILD naming form; original validation, duplicate-name rule and log preserved.
 window.nameChild=function(index){const c=state.children[index];if(!c)return;const surname=String(c.name||state.name).trim().split(/\s+/)[0];
  const next=()=>{c.needsName=false;const i=state.children.findIndex(x=>x.needsName);if(i>=0)window.nameChild(i);else triggerImmediateEventConsequence();};
  showModal('✍️ Đặt tên cho con','Họ của con: '+surname+'. Hãy nhập tên riêng (2–28 ký tự).',[
   {text:'Xác nhận tên con',input:true,fn:value=>{const r=validateGivenName(value);if(r.error)throw Error(r.error);const full=surname+' '+r.name;if(state.children.some((x,i)=>i!==index&&x.name===full))throw Error('Trong nhà đã có người con mang tên này.');const old=c.name;c.name=full;if(old!==full)addLog('✍️ Gia đình đặt tên con: '+old+' → '+full+'.','promo');next();}},
   {text:'Để sau',fn:next}],null);
 };
 const start=(recipe,payload)=>{
  switch(recipe){case 'causal':return triggerPendingConsequence();case 'story':return triggerStoryChapter();case 'family':return triggerFamilyEvent();case 'rupture':return triggerFamilyRupture();case 'ancestral':return rebelAncestralTurn();case 'life':if(payload){const p=findLifeEventByTitle(payload.event?.[0]);return p?presentLifeEvent(p,p.group):false;}return triggerLifeEvent();case 'proposal':return familyProposal(familyGeneratedName(state.gender==='F'?'M':'F'),true);case 'name':return window.nameChild(payload);case 'chapter':{const a=STAGE_ART[payload];if(a)showModal(a[1],a[2],[{text:'Tiếp tục',fn:()=>{}}],a[0]);return !!a;}case 'directChoice':{const p=payload,acts=SPECIAL_LIFE_ACTIONS[p.event[0]]||EVENT_ACTIONS[p.event[2]];if(acts?.[p.index]){s.pending=null;if(!s.seen.includes(p.id))s.seen.push(p.id);applyLifeEventChoice(p.event,acts[p.index],p.id,p.index);return true;}return false;}}
 };
 return {start,get modal(){return modal;},clear(){modal=null;},data:{FAMILY_EVENTS,CAUSAL_BRANCHES,LIFE_EVENTS,EXTRA_LIFE_EVENTS,STORY_FOLLOWUPS},rebelLegacyForChild,applyFamilyEventEffect,scheduleConsequence,scheduleStoryChapter,findLifeEventByTitle,isLifeEventAppropriate,validateGivenName};
}

// REBUILD transaction adapter. Saves data only; reconstructs fixed source callbacks
// on an isolated pre-dialog snapshot with a recorded RNG tape. No saved code/eval.
const RECIPES=['causal','story','family','rupture','ancestral','life','proposal','name','chapter','directChoice'];
function applySnapshot(target,next){for(const k of Object.keys(target))if(!(k in next))delete target[k];Object.assign(target,next);}
function transaction(base,recipe,payload,path,tape,rng,allowRandom){
 const next=clone(base);initEventQueues(next);next.eventQueues.modal=null;
 let pos=0;const values=[...tape],random=()=>{if(pos<values.length)return values[pos++];if(!allowRandom)throw Error('Thiếu dữ liệu khôi phục lựa chọn.');const v=rng();if(!Number.isFinite(v)||v<0||v>=1)throw Error('Nguồn ngẫu nhiên không hợp lệ.');values.push(v);pos++;return v;};
 const r=eventRuntime(next,queueLog,random);r.start(recipe,clone(payload??null));
 for(const p of path){const a=r.modal?.choices[p.index];if(!a||a.disabled)throw Error('Lựa chọn không còn hợp lệ.');r.clear();a.fn(p.value);}
 return {next,r,tape:values};
}
function openQueue(s,recipe,payload=null,rng=Math.random){
 initEventQueues(s);if(s.eventQueues.modal||!RECIPES.includes(recipe)||s.dead)return false;
 const base=clone(s);base.eventQueues.modal=null;const t=transaction(base,recipe,payload,[],[],rng,true);
 if(t.r.modal)t.next.eventQueues.modal={recipe,payload:clone(payload),base,tape:t.tape,path:[]};
 applySnapshot(s,t.next);return !!s.eventQueues.modal;
}
function describeQueue(s){const d=s?.eventQueues?.modal;if(!d)return null;try{const t=transaction(d.base,d.recipe,d.payload,d.path,d.tape,()=>0,false),m=t.r.modal;if(!m)return null;return {title:m.title,body:m.body,art:m.art,choices:m.choices.map(a=>({text:a.text,disabled:!!a.disabled,input:!!a.input}))};}catch{return null;}}
function resolveQueue(s,index,value,rng=Math.random){
 const d=s?.eventQueues?.modal;if(!d||!Number.isInteger(index)||index<0||d.path.length>=60)return {ok:false};
 try{const path=[...d.path,{index,...(value===undefined?{}:{value:String(value).slice(0,80)})}],t=transaction(d.base,d.recipe,d.payload,path,d.tape,rng,true);
 t.next.eventQueues.modal=t.r.modal?{...d,path,tape:t.tape}:null;
 applySnapshot(s,t.next);return {ok:true};}catch(e){return {ok:false,error:String(e.message||e)};}
}
function legacyForChild(s){return eventRuntime(clone(s)).rebelLegacyForChild();}
function queueGuard(s,rng=Math.random){
 initEventQueues(s);s.eventQueues.external=null;
 const child=s.family.children.findIndex(c=>c.needsName);
 if(child>=0&&s.hp>0){openQueue(s,'name',child,rng);return true;}
 if(s.age===19&&s.stepInYear===0&&!s.family.primary){openQueue(s,'proposal',null,rng);return true;}
 if(s.hp<=0||s.age>=95){endLife(s);return true;}
 if(s.stepInYear===0&&[8,15,25,40,60].includes(s.age)){openQueue(s,'chapter',s.age,rng);return true;}
 return false;
}
function queueAfterTurn(s,hooks={},rng=Math.random){
 initEventQueues(s);const ext=kind=>{s.eventQueues.external=kind;return true;};
 if(s.kin.pending.length)return ext('funeral');
 if(openQueue(s,'causal',null,rng))return true;
 if(s.career==='merchant'&&s.merchant.crisis)return ext('merchant');
 if(s.career==='nong'&&selectDue(s.farm.pending,s.lifetimeTurns))return ext('farm');
 if(openQueue(s,'story',null,rng)||openQueue(s,'rupture',null,rng)||openQueue(s,'family',null,rng))return true;
 if(hooks.rebel?.())return ext('politics');
 if(openQueue(s,'ancestral',null,rng))return true;
 if(s.career==='nghe'&&s.nghe.spec&&!s.nghe.injury&&rng()<.11&&hooks.nghe?.())return ext('profession');
 if(hooks.elite?.())return ext('politics');
 if(hooks.siTu?.())return ext('office');
 return false;
}
function externalBusy(s){const e=s?.eventQueues?.external;if(!e)return false;return e==='funeral'?!!s.kin.pending.length:e==='merchant'?!!(s.merchant.crisis||s.merchant.dialog||s.merchant.market):e==='farm'?!!(selectDue(s.farm.pending,s.lifetimeTurns)||s.professions.notice||s.professions.dialog):e==='profession'?!!(s.professions.dialog||s.professions.practice||s.professions.notice):e==='office'?!!(s.office.event||s.office.practice):e==='politics'?!!(s.politics.event||s.rebellion.event!=null):false;}
function drainImmediate(s,hooks={}){
 initEventQueues(s);if(s.dead||s.eventQueues.modal||s.office?.practice||s.professions?.practice||s.office?.event||s.professions?.dialog||s.politics?.event||s.rebellion?.event!=null||externalBusy(s))return false;
 s.eventQueues.external=null;s.eventQueues.drain=false;
 while(s.eventQueues.immediate.length){const k=s.eventQueues.immediate.shift();
  if(k==='life'&&openQueue(s,'causal'))return true;
  if(k==='story'&&openQueue(s,'story'))return true;
  if(k==='farm'&&s.career==='nong'&&selectDue(s.farm.pending,s.lifetimeTurns)){s.eventQueues.external='farm';return true;}
  if(k==='rebel'&&hooks.rebel?.()){s.eventQueues.external='politics';return true;}
 }
 return false;
}
function validEventQueues(s){try{
 const integer=n=>Number.isSafeInteger(n)&&n>=0&&n<1e9,text=(v,n=500)=>typeof v==='string'&&v.length<=n,arr=(v,n,fn)=>Array.isArray(v)&&v.length<=n&&v.every(fn),obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
 if(s.eventQueues===undefined)return !s.pendingConsequences&&!s.storyPending&&!s.ancestralRebellion;
 const q=s.eventQueues;if(q.version!==1||!arr(q.immediate,100,x=>['life','farm','story','rebel'].includes(x))||![null,'funeral','merchant','farm','profession','politics','office'].includes(q.external))return false;
 if(!arr(s.causalSeeds,280,x=>D_CAUSAL_IDS.has(x))||!integer(s.completedConsequences)||!arr(s.pendingConsequences,560,x=>obj(x)&&D_CAUSAL_IDS.has(x.seedId)&&[1,2].includes(x.stage)&&Number.isInteger(x.branch)&&x.branch>=0&&x.branch<6&&integer(x.dueTurn)&&text(x.eventTitle)&&text(x.choiceLabel)&&Number.isFinite(x.originAge)&&x.originAge>=0&&x.originAge<=110&&typeof x.urgent==='boolean'&&(x.stage!==2||[0,1].includes(x.responseIndex))))return false;
 const data=eventRuntime(s).data,chapters=Object.values(data.STORY_FOLLOWUPS).concat('Con rể xin lập nghiệp');
 if(!obj(s.storyFlags)||!Object.keys(s.storyFlags).every(k=>k in data.STORY_FOLLOWUPS)||!arr(s.storyPending,100,x=>obj(x)&&chapters.includes(x.title)&&integer(x.minAge)&&integer(x.dueTurn)))return false;
 if(!arr(s.sonInLawLoans,200,x=>obj(x)&&text(x.husband,100)&&Number.isFinite(x.amount)&&x.amount>=0&&integer(x.dueTurn)))return false;
 if(!obj(s.family.seen)||!Object.entries(s.family.seen).every(([k,v])=>FAMILY_IDS.includes(k)&&integer(v)&&v<=s.lifetimeTurns))return false;
 const a=s.ancestralRebellion;if(a!=null&&(!obj(a)||!text(a.origin,80)||!text(a.ending,80)||!integer(a.generations)||a.generations<1||a.generations>99||!['honor','crimes','court','power'].every(k=>Number.isFinite(a[k])&&a[k]>=0&&a[k]<=100)||!arr(a.seen,8,x=>['Hồ sơ tội thần','Lời đồn ở trường thi','Người họ cũ trở về','Bia công đức bị phá','Ân chỉ bất ngờ','Kẻ thù đời trước','Tộc phả thiếu trang','Đất phong cũ'].includes(x))))return false;
 const d=q.modal;if(d){if(!obj(d)||!RECIPES.includes(d.recipe)||!obj(d.base)||d.base.eventQueues?.modal!==null||d.base.lifeId!==s.lifeId||d.base.lifetimeTurns!==s.lifetimeTurns||!arr(d.tape,4096,v=>Number.isFinite(v)&&v>=0&&v<1)||!arr(d.path,60,p=>obj(p)&&Number.isInteger(p.index)&&p.index>=0&&p.index<=5&&(p.value===undefined||text(p.value,80)))||JSON.stringify(d.base).length>1000000)return false;
  if(!validClock(d.base)||!validDynasty(d.base)||!validEventQueues(d.base)||!describeQueue(s))return false;
 }
 return true;
 }catch{return false;}}

return {QUEUE_VERSION,D_CAUSAL_IDS,queueLog,initEventQueues,queueImmediateOutcome,selectDue,queueBusy,eventRuntime,openQueue,describeQueue,resolveQueue,legacyForChild,queueGuard,queueAfterTurn,externalBusy,drainImmediate,validEventQueues};
})();
M6=(()=>{
const initEventQueues=(...args)=>M5.initEventQueues(...args);
const queueLog=(...args)=>M5.queueLog(...args);
const queueBusy=(...args)=>M5.queueBusy(...args);
const queueGuard=(...args)=>M5.queueGuard(...args);
const queueAfterTurn=(...args)=>M5.queueAfterTurn(...args);
const openQueue=(...args)=>M5.openQueue(...args);
const selectDue=(...args)=>M5.selectDue(...args);
const drainImmediate=(...args)=>M5.drainImmediate(...args);
const externalBusy=(...args)=>M5.externalBusy(...args);
const initProfessions=M1.initProfessions;
const professionBusy=M1.professionBusy;
const professionsQuarter=M1.professionsQuarter;
const professionContext=M1.professionContext;
const initPolitics=M2.initPolitics;
const politicsQuarter=M2.politicsQuarter;
const realmQuarter=M2.realmQuarter;
const politicsAfterTurn=M2.politicsAfterTurn;
const politicsRuntime=M2.politicsRuntime;
const siTuQuarter=X2.siTuQuarter;
const officeFollowupsQuarter=X2.officeFollowupsQuarter;
const officeJailQuarter=X2.officeJailQuarter;
const initFamily=X1.initFamily;
const familyYear=X1.familyYear;
const familyQuarter=X1.familyQuarter;
const mortalityQuarter=X1.mortalityQuarter;
const maternityStatus=X1.maternityStatus;
const maternityQuarter=X1.maternityQuarter;
const merchantQuarter=X5.merchantQuarter;
const merchantBusy=X5.merchantBusy;
const careerIncomeQuarter=X6.careerIncomeQuarter;
const budgetQuarter=X6.budgetQuarter;
const initClock=M0.initClock;
const tickClock=M0.tickClock;
const initSystems=M4.initSystems;
const annualSystems=M4.annualSystems;
const endLife=M4.endLife;
const BACKGROUNDS=X9.BACKGROUNDS;
const TALENTS=X9.TALENTS;
const HOMETOWNS=X9.HOMETOWNS;
const LIFE_EVENTS=X9.LIFE_EVENTS;
const WORLD_PHASES=X9.WORLD_PHASES;
const EVENT_ACTIONS=X9.EVENT_ACTIONS;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=n=>Math.round(Math.max(0,Math.min(100,n))*10)/10;
const labels={hp:'Sinh mệnh',int:'Trí tuệ',vir:'Đức hạnh',hap:'Hạnh phúc',fam:'Danh vọng',money:'Tiền'};
function weighted(rows,key='weight'){let n=Math.random()*rows.reduce((a,b)=>a+b[key],0);return rows.find(x=>(n-=x[key])<0)||rows.at(-1);}
function rollBirthData(name){const tiers=['Mồ côi','Bần hèn','Bình dân','Trung lưu','Thượng lưu','Quý tộc'];const tier=weighted(tiers.map((name,i)=>({name,weight:[27,28,28,8,6,3][i]}))).name;const bg=pick(BACKGROUNDS.filter(x=>x.tier===tier)),home=pick(HOMETOWNS),talent=Math.random()<.15?pick(TALENTS):null;const s={version:1,name:pick(['Trần','Lê','Nguyễn','Lý','Phạm','Hoàng','Đặng','Bùi','Đỗ','Vũ','Trịnh','Ngô'])+' '+name,gender:pick(['Nam','Nữ']),age:0,year:1,bg,home,talent,art:Math.random()<.10?pick(['Cầm','Kỳ','Thi','Họa','Võ']):null,phase:WORLD_PHASES[0],seen:[],pending:null,dead:false,log:[],hp:bg.hp,int:bg.int,vir:bg.vir,hap:bg.hap,fam:bg.fam,money:bg.money};s.portrait=1+Math.floor(Math.random()*(s.gender==='Nam'?9:19));apply(s,home.perk);if(talent)apply(s,talent.bonus);initSystems(s);initProfessions(initPolitics(initFamily(initWorld(initClock(s)))));record(s,'Chào đời tại '+home.name+'. '+bg.desc);return s;}
function apply(s,e){for(const k of Object.keys(labels)){if(Number.isFinite(e[k]))s[k]=k==='money'?Math.max(0,Math.round(s[k]+e[k])):clamp(s[k]+e[k]);}}
function record(s,text,type='normal'){queueLog(s,text,type);}
function choices(s){return s.pending?(EVENT_ACTIONS[s.pending.event[2]]||EVENT_ACTIONS.reflect):[];}
function advance(s,hooks={}){
 initEventQueues(s);if(s.dead||queueBusy(s)||professionBusy(s)||s.office?.practice||s.office?.event||s.kin?.pending?.length||merchantBusy(s)||s.pending||s.family?.event||s.politics?.event||s.rebellion?.event!=null)return;
 tickClock(s,(_s,newYear)=>{
  officeFollowupsQuarter(s,record);const leave=maternityStatus(s);
  if(leave&&s.lifetimeTurns===leave.startTurn)record(s,'🤰 Bắt đầu kỳ nghỉ thai sản một năm. Công việc được điều chỉnh theo nghề; Thương đạo không áp dụng.','promo');
  politicsQuarter(s,newYear,record);worldQuarter(s);realmQuarter(s,newYear,record);
  siTuQuarter(s,record);careerIncomeQuarter(s,record,Math.random,leave);
  // Original nextTurn L12577-12604: existing workshop, no new workshop controls/assets.
  
    if (s.age > 14) {
      if (['cong','merchant'].includes(s.career) && s.workshop.workers>0) {
        const workshop=s.workshop;
        const gross=(140+(s.career==='merchant'?s.merchant.rank:0)*20)*workshop.workers;
        const payroll=workshop.wage*workshop.workers;
        s.money+=gross;
        const paid=Math.min(s.money,payroll);
        s.money-=paid;
        workshop.fulfilled++;
        if (paid<payroll) {
          workshop.loyalty=Math.max(0,workshop.loyalty-25);
          record(s,'⚠️ Không đủ trả lương cho phường thợ: thiếu '+moneyLabel(payroll-paid)+'. Người làm mất lòng tin.', 'risk');
        } else if (workshop.loyalty<80) workshop.loyalty++;
        record(s,'⚒️ Xưởng nhận '+moneyLabel(gross)+' đơn hàng, chi '+moneyLabel(paid)+
          ' trả thợ. Lãi ròng '+moneyLabel(Math.max(0,gross-paid))+'/quý.', 'normal');
        if (workshop.loyalty<30 && Math.random()<.3) {
          workshop.workers--;
          record(s,'⚠️ Một người thợ rời đi vì đãi ngộ và lòng tin thấp. Đơn hàng từ nay giảm.', 'risk');
        }
      }
    }
  professionsQuarter(s,record,Math.random,leave);merchantQuarter(s,record);
  const due=s.sonInLawLoans.filter(x=>x.dueTurn<=s.lifetimeTurns);s.sonInLawLoans=s.sonInLawLoans.filter(x=>x.dueTurn>s.lifetimeTurns);
  for(const loan of due){const good=Math.random()<.72,recovered=Math.floor(loan.amount*(good?1.15:.25));s.money+=recovered;const d=s.family.children.find(c=>c.sonInLaw?.name===loan.husband);if(d)d.sonInLaw.trust=Math.max(0,Math.min(100,(d.sonInLaw.trust||60)+(good?8:-25)));record(s,(good?'💰':'⚠️')+' Giao kèo con rể '+loan.husband+' đến hạn: '+(good?'làm ăn thành công, hoàn trả ':'thua lỗ, mới trả được ')+moneyLabel(recovered)+' trên vốn '+moneyLabel(loan.amount)+'.',good?'lucky':'risk');}
  familyQuarter(s,record);budgetQuarter(s,record);mortalityQuarter(s,record);
  if(Math.random()>=.65){s.int=Math.min(100,s.int+Number((.1+Math.random()*.9).toFixed(1)));s.vir=Math.min(100,s.vir+.5);s.hp=Math.min(100,s.hp+.3);s.hap=Math.min(100,s.hap+.5);}
  if(s.age>=55)s.hp-=s.age>=70?3.5:1.5;
  officeJailQuarter(s,record);
 },()=>{familyYear(s,record);annualSystems(s,true);});
 if(s.thatNgheJailQuarters>0)s.ap=0;
 if(queueGuard(s))return;
 const context=eventHooks(s,hooks);
 if(queueAfterTurn(s,context))return;
 const roll=Math.random();
 if(roll<.08){const risks=[['Gặp trận dịch bệnh giao mùa, cơ thể suy nhược (-6 Sinh Mệnh).',()=>{s.hp-=6;}],['Bị kẻ gian trộm mất túi tiền trên đường (-500 Văn).',()=>{s.money=Math.max(0,s.money-500);} ],['Bị tiểu nhân đồn thổi lời ra tiếng vào (-3 Danh Vọng, -4 Hạnh Phúc).',()=>{s.fam=Math.max(0,s.fam-3);s.hap=Math.max(0,s.hap-4);}]];const r=pick(risks);r[1]();record(s,r[0],'risk');}
 else if(roll<.20){let used=false;rollEncounter(s,()=>used?Math.random():(used=true,roll));}
 else if(roll<.68&&openQueue(s,'life'))return;
 else if(roll>=.68&&roll<.80&&s.career==='nong'&&professionContext(s,record).farmEvent()){s.eventQueues.external='profession';return;}
 else if(s.age<=15)record(s,Math.random()<.35?'Phụ mẫu dặn dò đạo lý làm người, gia đình bình an.':'Cùng đám trẻ đồng trang lứa nô đùa, khám phá xung quanh.');
 else record(s,'Thời gian trôi qua êm đềm, cuộc sống vẫn tiếp diễn.');
 if(s.hp<=0||s.age>=95)endLife(s);
}
const moneyLabel=n=>{n=Math.floor(n);return n>=1e6?(n/1e6).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng':n>=1000?(n/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc':n.toLocaleString('vi-VN')+' Văn';};
function eventHooks(s,hooks={}){return {
 rebel:()=>{const b=s.rebellion,r=politicsRuntime(s,record);if(r.rebelPendingConsequence())return true;if(b.phase==='war'&&b.warTurns>=12){s.politics.slot={kind:'final'};s.politics.event='@6b8';return true;}return ['plot','war','aftermath'].includes(b.phase)&&Math.random()<.31&&r.rebelPresentEvent(false);},
 elite:()=>politicsRuntime(s,record).triggerEliteIntrigueEvent(),
 nghe:()=>professionContext(s,record).ngheOpenEvent('spontaneous',true),
 siTu:()=>hooks.siTu?.(s,record),
 };}
function resumeImmediate(s,hooks={}){
 initEventQueues(s);if(s.eventQueues.external&&!externalBusy(s))s.eventQueues.external=null;
 if(s.eventQueues.external==='farm'){const due=selectDue(s.farm.pending,s.lifetimeTurns);if(due?.stage===2){const c=professionContext(s,record);c.triggerFarmConsequence();if(c.modal)s.professions.notice={title:c.modal.title,body:c.modal.body};}}
 return drainImmediate(s,eventHooks(s,hooks));
}

function choose(s,i){if(!s.pending||s.dead||s.eventQueues?.modal)return false;const p={...s.pending,index:i};if(!choices(s)[i]||s.money+(choices(s)[i].money||0)<0)return false;openQueue(s,'directChoice',p);return true;}
function effectText(a){return Object.entries(labels).filter(([k])=>a[k]).map(([k,v])=>v+' '+(a[k]>0?'+':'')+a[k]).join(' · ');}

// Round 5. Source: original inline nextTurn/lucks, read 2026-12-03.
// Text/effects verbatim; quarter clock added in 6A; archive/panel are REBUILD.
const ENCOUNTERS=Object.freeze([
 {id:'elder',title:'Cứu giúp lão giả',text:'Tình cờ cứu giúp một vị lão giả, được tặng 1.500 Văn tạ ơn!',effect:{money:1500,vir:2},icon:'🏮'},
 {id:'book',title:'Cổ thư thất truyền',text:'Nhặt được cuốn cổ thư thất truyền, ngộ ra nhiều đạo lý (+2.5 Trí Tuệ)!',effect:{int:2.5},icon:'📖'},
 {id:'patron',title:'Quý nhân tiến cử',text:'Được quý nhân tiến cử, tiếng tăm lan xa (+4 Danh Vọng)!',effect:{fam:4},icon:'✨'}
]);
function encounterState(s){
 const q=s.encounters;
 if(!q||q.version!==1||!Array.isArray(q.history)||!q.counts||typeof q.counts!=='object')s.encounters={version:1,lastRollPeriod:null,history:[],counts:{elder:0,book:0,patron:0}};
 return s.encounters;
}
function rollEncounter(s,rng=Math.random){
 if(!s||s.dead||queueBusy(s)||s.hp<=0||s.pending||s.family?.event||s.politics?.event||s.rebellion?.event!=null)return false;
 const q=encounterState(s);if(q.lastRollPeriod===s.periodIndex)return false;q.lastRollPeriod=s.periodIndex;
 const roll=rng();if(roll<.08||roll>=.20)return false;
 const e=ENCOUNTERS[Math.min(2,Math.floor(rng()*3))];if(!e)return false;
 const before=Object.fromEntries(Object.keys(e.effect).map(k=>[k,s[k]]));apply(s,e.effect);
 const actual=Object.fromEntries(Object.keys(e.effect).map(k=>[k,Math.round((s[k]-before[k])*10)/10]));
 q.counts[e.id]=(Number(q.counts[e.id])||0)+1;
 q.history.unshift({id:e.id,age:s.age,year:s.year,text:e.text,actual});q.history=q.history.slice(0,100);
 record(s,e.text,'lucky');return true;
}
function renderEncounters(s){
 let p=document.getElementById('encounters');
 if(!p){p=document.createElement('section');p.id='encounters';p.className='panel';p.style.cssText='margin:16px 0;padding:18px;border:1px solid #F5D061;border-radius:18px;background:#7C141B;color:#F5D061;min-width:0;overflow-wrap:anywhere';document.getElementById('story').after(p);}
 const q=encounterState(s),heading=document.createElement('h2');heading.textContent='✨ Kỳ ngộ';
 const intro=document.createElement('p');intro.className='fine';intro.textContent='Ba cơ duyên từ bản gốc · Không tốn hành động. Nhịp gốc: một lần rút sau mỗi kỳ 4/2 quý, khi không có biến cố ưu tiên. Các hàng đợi ưu tiên còn thiếu được ghi trong PARITY. Xác suất 12%, ba kết quả đồng đều; không bảo đảm sẽ gặp.';
 const note=document.createElement('p');note.className='fine';note.textContent='Giữ nguyên lời kể gốc: Văn tương ứng quỹ tiền (đồng) đang dùng. Không thêm vật phẩm, NPC hay thiên phú. Chỉ số tối đa 100; thực nhận được ghi dưới đây.';
 p.replaceChildren(heading,intro,note);
 const totals=document.createElement('p');totals.textContent=ENCOUNTERS.map(e=>e.icon+' '+e.title+': '+(q.counts[e.id]||0)).join(' · ');p.append(totals);
 const d=document.createElement('details'),sum=document.createElement('summary');sum.textContent='Sổ kỳ ngộ · '+q.history.length+' lần trong kiếp này';d.append(sum);
 if(!q.history.length){const t=document.createElement('p');t.textContent='Chưa gặp kỳ ngộ. Tiếp tục nhân sinh, cơ duyên tự đến.';d.append(t);}
 for(const h of q.history){const t=document.createElement('p');t.className='fine';t.textContent=h.age+' tuổi · '+h.text+' Thực nhận: '+(effectText(h.actual||{})||'Chỉ số đã đạt giới hạn')+'.';d.append(t);}p.append(d);
}
// 6B / PARITY 108. Original inline-8, audited 2026-12-03:
// WORLD_PHASES L7893 (data.js, unchanged); createWorldState L8175;
// sanitizeWorldState L8185; worldCurrent L8226; worldQuarter L8227-8250;
// expClamp/createRealmState L8173-8174; formatMoney L2070.
// VERBATIM constants, formulae, conditions and log text. REBUILD adapters:
// explicit state/rng, career merchant=>thuong, phase mirror, log sink;
// add missing realm stability / farm soil (original initial soil 76).
// No realmQuarter, estate, merchant settlement or expanded tax implementation here.
const expClamp=n=>Math.max(0,Math.min(100,Number.isFinite(n)?n:0));
function createWorldState(){return {phase:'thái bình',lastChange:0,nextChange:8,history:[]};}
function sanitizeWorldState(raw){const d=createWorldState(),r=raw&&typeof raw==='object'?raw:{};
 return {phase:WORLD_PHASES.some(x=>x.id===r.phase)?r.phase:d.phase,
 lastChange:Number.isFinite(r.lastChange)?r.lastChange:0,
 nextChange:Number.isFinite(r.nextChange)?Math.max(1,r.nextChange):8,
 history:Array.isArray(r.history)?r.history.filter(x=>typeof x==='string').slice(-15):[]};}
function initWorld(s){
 s.world=sanitizeWorldState(s.world);
 if(!s.realm)s.realm={emperorAge:47,dynasty:1,stability:72,influence:0,suspicion:0,faction:null,trust:50,lastSuccession:-999};
 if(!Number.isFinite(s.realm.stability))s.realm.stability=72;
 if(!Number.isFinite(s.farm.soil))s.farm.soil=76;
 s.phase=WORLD_PHASES.find(x=>x.id===s.world.phase)||WORLD_PHASES[0];return s;
}
function worldMoney(van){
 van=Math.floor(van);
 if(van>=1000000)return (van/1000000).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng';
 if(van>=1000)return (van/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc';
 return van.toLocaleString('vi-VN')+' Văn';
}
function worldQuarter(s,rng=Math.random){
 if(!s||s.age<15)return;
 initWorld(s);const w=s.world;
 if(s.lifetimeTurns>=w.nextChange){
  const total=WORLD_PHASES.reduce((v,x)=>v+x.weight,0);let roll=rng()*total;
  const next=WORLD_PHASES.find(p=>(roll-=p.weight)<0)||WORLD_PHASES[0];
  w.phase=next.id;w.lastChange=s.lifetimeTurns;w.nextChange=s.lifetimeTurns+6+Math.floor(rng()*7);
  w.history.push(next.name+' vào năm '+s.age+' tuổi');w.history=w.history.slice(-15);
  s.realm.stability=expClamp(s.realm.stability+(next.id==='mất mùa'||next.id==='tăng thuế'?-7:next.id==='hưng thịnh'?5:-2));
  record(s,next.icon+' Thiên hạ chuyển vận: '+next.name+'. '+next.desc);
 }
 s.phase=WORLD_PHASES.find(x=>x.id===w.phase)||WORLD_PHASES[0];
 const phase=w.phase,career=s.career==='merchant'?'thuong':s.career;
 const tax={'mất mùa':95,'dịch bệnh':80,'biên chiến':115,'lũ lụt':90}[phase]||0;
 if(tax){const loss=Math.min(s.money,tax);s.money-=loss;
  if(loss<tax)s.hap=expClamp(s.hap-.4);
  if(s.lifetimeTurns%4===0)record(s,'🌏 '+s.phase.name+': chi phí sinh kế tăng '+worldMoney(tax)+' mỗi quý.');}
 else if(phase==='hưng thịnh'){const gain=career?170:60;s.money+=gain;
  if(s.lifetimeTurns%4===0)record(s,'🌏 Thương lộ hanh thông, thêm '+worldMoney(gain)+' thu nhập thời phồn thịnh.');}
 if(phase==='dịch bệnh'&&rng()<.25)s.hp=expClamp(s.hp-1.5);
 if(phase==='lũ lụt'&&career==='nong'&&rng()<.25)s.farm.soil=Math.max(0,s.farm.soil-1);
}

return {labels,weighted,rollBirthData,apply,record,choices,advance,eventHooks,resumeImmediate,choose,effectText,ENCOUNTERS,encounterState,rollEncounter,renderEncounters,createWorldState,sanitizeWorldState,worldQuarter};
})();
M7=(()=>{
const validEventQueues=(...args)=>M5.validEventQueues(...args);
const validClock=M0.validClock;
const validDynasty=M3.validDynasty;
const KEY='btps-rebuild-v3';
const END='btps-rebuild-endings-v2',GAL='btps-rebuild-gallery-v2',LIVES='btps-rebuild-lives-v2';
const read=(key)=>{try{let x=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(x)?x:[];}catch{return [];}};
function collections(){return {endings:read(END).filter(x=>x&&typeof x.id==='string'),gallery:read(GAL).filter(x=>typeof x==='string'),lives:read(LIVES).filter(x=>x&&typeof x.id==='string')};}
function archiveLife(s){if(!s?.dead||!s.ending)return true;try{let c=collections();if(!c.endings.some(e=>e.id===s.ending.id))c.endings.push({...s.ending,date:new Date().toISOString()});if(!c.gallery.includes(s.ending.id))c.gallery.push(s.ending.id);if(!c.lives.some(l=>l.id===s.lifeId))c.lives.push({id:s.lifeId,name:s.name,age:s.age,ending:s.ending.title,family:JSON.parse(JSON.stringify(s.family)),visits:s.visits,trips:s.merchant.trips,profit:s.merchant.profit,date:new Date().toISOString()});localStorage.setItem(END,JSON.stringify(c.endings));localStorage.setItem(GAL,JSON.stringify(c.gallery));localStorage.setItem(LIVES,JSON.stringify(c.lives));return true;}catch{return false;}}
function saveGame(state){if(!state||!validEventQueues(state))return false;try{if(!archiveLife(state))return false;let c=collections();for(let e of state.achievements||[]){if(!c.endings.some(x=>x.id===e.id))c.endings.push({...e,date:new Date().toISOString()});if(!c.gallery.includes(e.id))c.gallery.push(e.id);}localStorage.setItem(END,JSON.stringify(c.endings));localStorage.setItem(GAL,JSON.stringify(c.gallery));localStorage.setItem(KEY,JSON.stringify({schema:3,state}));window.dispatchEvent(new CustomEvent('btps-local-save',{detail:{dead:!!state.dead}}));return true;}catch{return false;}}
function loadSavedGame(){try{let x=JSON.parse(localStorage.getItem(KEY));let s=x?.state;if(s?.eventQueues?.version!==1||!validClock(s)||x?.schema!==3||!validDynasty(s)||s?.version!==3||typeof s.name!=='string'||s.name.length>100||typeof s.lifeId!=='string'||!Number.isInteger(s.age)||s.age<0||s.age>110||!Number.isInteger(s.ap)||s.ap<0||s.ap>(s.age>14?2:1)||!Array.isArray(s.log)||!Array.isArray(s.seen)||!s.bg||!s.home||!s.phase||!Array.isArray(s.roster)||s.roster.length!==35||!Array.isArray(s.friends)||!s.merchant||!s.merchant.stock||!s.merchant.cost||!s.merchant.bought||!s.merchant.held||!Array.isArray(s.merchant.routes))return null;for(let k of ['hp','int','vir','hap','fam','money'])if(!Number.isFinite(s[k])||s[k]<0||s[k]>1e12)return null;for(let k of ['gao','tra','lua'])for(let f of ['stock','cost','bought','held'])if(!Number.isFinite(s.merchant[f][k]))return null;if(!s.roster.every(p=>p&&typeof p.uid==='string'&&typeof p.name==='string'&&Number.isFinite(p.age)&&Number.isFinite(p.bond)))return null;if(!s.log.every(l=>l&&typeof l.text==='string')||s.pending&&(!Array.isArray(s.pending.event)||typeof s.pending.id!=='string'))return null;if(s.merchant.plan&&(!['river','capital','frontier'].includes(s.merchant.plan.route)||!Number.isFinite(s.merchant.plan.capital)))return null;return s;}catch{return null;}}

return {collections,archiveLife,saveGame,loadSavedGame};
})();
M8=(()=>{
// 6B-7 A UI and transport are REBUILD. Gameplay bodies: office-manual.js.
const manualContext=X2.manualContext;
const examQuarterWhy=X2.examQuarterWhy;
const beginManualExam=X2.beginManualExam;
const resolveOfficePractice=X2.resolveOfficePractice;
const practiceEligible=X2.practiceEligible;
const acceptPractice=X2.acceptPractice;
const record=M6.record;
let active=null,getState,save,refresh;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const style=`.office-overlay{position:fixed;inset:0;z-index:10000;background:#171323cc;display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box}.office-panel{background:#fff8e9;color:#352e28;border:1px solid #9d8051;border-radius:16px;padding:18px;width:min(760px,100%);max-height:94dvh;overflow:auto;box-sizing:border-box;min-width:0}.office-panel *{box-sizing:border-box;max-width:100%}.office-panel h2{font-size:1.15rem}.office-panel :is(h1,h2,h3,h4,h5,h6){color:#543b24}.office-panel button{white-space:normal;overflow-wrap:anywhere;min-height:42px;cursor:pointer}.mg-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.mg-opts{display:grid;gap:8px}.mg-opts button{padding:12px;text-align:left}.mg-head{display:flex;justify-content:space-between;gap:12px;margin-bottom:10px}.mg-timer,.mg-lift,.mg-range,.mg-track{height:20px;background:#d7c6b7;position:relative;overflow:hidden;border-radius:6px;margin:12px 0}.mg-timer>div,.mg-lift>div{height:100%;background:#4f8064}.mg-vera,.mg-qtext{display:grid;gap:8px;margin:16px 0;font-size:1.2rem}.mg-explain,.mg-reward{padding:12px;background:#eee3cc;margin:12px 0}.ok,.good{outline:2px solid #47825d}.bad{outline:2px solid #ad4d45}.pz-wrap{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:12px}.pz-board{display:grid;grid-template-columns:repeat(4,1fr);aspect-ratio:1}.pz-tile{padding:0;min-height:0!important;aspect-ratio:1;background-size:400% 400%;border:1px solid #fff}.pz-tile.sel{outline:3px solid #bd6926;z-index:1}.pz-ref{width:100%}.mg-target{position:absolute;height:20px;background:radial-gradient(circle,#c33 0 18%,#eacb52 20% 55%,#333 60%);transform:translateX(-50%)}.mg-aim{position:absolute;height:100%;left:50%;width:2px;background:black}.mg-zone{position:absolute;height:100%;background:#c66358}.mg-perfect{width:30%;height:100%;margin:auto;background:#8c2424}.mg-cursor{position:absolute;top:0;height:100%;width:3px;background:#111}.mg-big{width:100%;font-size:1.2rem}.nt-card{padding:12px;background:#e8dcc6}.office-panel input{width:100%;font-size:16px;padding:12px}.office-practice iframe{width:100%;height:75dvh;border:0}.office-practice{width:min(1200px,100%);padding:8px}.office-panel small{display:block}.office-panel [hidden]{display:none!important}`;
function dialog(title){if(active)return null;if(!document.querySelector('#office-manual-style')){let st=document.createElement('style');st.id='office-manual-style';st.textContent=style;document.head.append(st);}let root=document.createElement('section');root.className='office-overlay';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',title);root.innerHTML='<div class="office-panel"><h2 id="mg-title"></h2><div id="mg-body"></div></div>';root.querySelector('h2').textContent=title;let frozen=[...document.querySelectorAll('main,header')].map(el=>[el,el.inert]);frozen.forEach(([el])=>el.inert=true);document.body.append(root);let mg={raf:null,key:null};let key=e=>{if((e.code==='Space'||e.key===' ')&&mg.key){e.preventDefault();mg.key();}};document.addEventListener('keydown',key);let ui={root,mg,applied:false,save:()=>save(),changed:()=>{save();refresh();},close:()=>{ui.cancelled=true;if(mg.raf)cancelAnimationFrame(mg.raf);mg.key=null;document.removeEventListener('keydown',key);ui.detach?.();root.remove();frozen.forEach(([el,v])=>el.inert=v);active=null;refresh();},outcome:(title,detail,reward)=>{if(mg.raf)cancelAnimationFrame(mg.raf);mg.key=null;save();refresh();root.querySelector('#mg-body').innerHTML='<h3>'+title+'</h3><p>'+detail+'</p><p class="mg-reward">'+reward+'</p><button id="mg-done">Đóng</button>';root.querySelector('#mg-done').onclick=ui.close;root.querySelector('#mg-done').focus();}};active=ui;return ui;}
function openExam(s,kind){if(active||s.office.practice||s.thatNgheJailQuarters>0||examQuarterWhy(s,kind))return;let c=manualContext(s),k=kind||['khao','huong','hoi','dinh'][s.edu.level],ex=c.EXAMS[k],fee=c.examCost(k),ui=dialog(ex.icon+' '+ex.name);if(!ui)return;let body=ui.root.querySelector('#mg-body');body.innerHTML='<p>'+ex.intro+'</p><p>'+(typeof ex.tiers==='function'?ex.tiers():ex.tiers)+'</p><p>Lệ phí '+c.formatMoney(fee.fee)+' · Lộ phí '+c.formatMoney(fee.road)+' · Tá túc '+c.formatMoney(fee.stay)+'</p><div class="mg-row"><button id="office-manual-go">Vào thi · 1 ĐHĐ + '+c.formatMoney(fee.total)+'</button><button id="office-auto-go">Để số phận định đoạt</button><button id="office-cancel">Để lần sau</button></div>';body.querySelector('#office-cancel').onclick=ui.close;for(let [id,auto]of [['office-manual-go',false],['office-auto-go',true]])body.querySelector('#'+id).onclick=()=>{body.querySelectorAll('button').forEach(b=>b.disabled=true);if(!beginManualExam(s,k,auto,ui,record))ui.close();};body.querySelector('button').focus();}
function triggerSiTu(s,write=record){if(active||s.office.practice||s.thatNgheJailQuarters>0)return false;let ui={save:()=>save(),changed:()=>{},showModal:(title,body,options)=>{let dlg=dialog(title);if(!dlg)return;let target=dlg.root.querySelector('#mg-body');target.innerHTML='<p>'+esc(body)+'</p><div class="mg-opts"></div>';options.forEach(o=>{let b=document.createElement('button');b.textContent=o.text;b.disabled=!!o.disabled;b.onclick=()=>{target.querySelectorAll('button').forEach(x=>x.disabled=true);o.fn();save();dlg.close();};target.querySelector('.mg-opts').append(b);});target.querySelector('button:not(:disabled)')?.focus();}};return manualContext(s,write,Math.random,ui).triggerSiTuEvent();}
function openPractice(s){if(active||!practiceEligible(s))return;let p=s.office.practice,ui=dialog(p.careerId==='van'?'Kỳ Công Vụ':'Kỳ Quân Vụ');if(!ui)return;ui.root.querySelector('.office-panel').classList.add('office-practice');let body=ui.root.querySelector('#mg-body');body.innerHTML='<p id="practice-status" aria-live="polite">Hoạt động nghề miễn điểm hoạt động</p><iframe title="Thực hành quan · 5 vòng"></iframe><button id="practice-close">Tạm đóng · có thể tiếp tục</button>';let iframe=body.querySelector('iframe'),session='trial-'+crypto.randomUUID(),run={session,identity:{careerId:p.careerId,rank:p.rank},pendingId:p.id,run:0,appliedRun:0};iframe.src='/that-nghe/index.html?'+new URLSearchParams({btpsEmbed:'1',career:p.careerId,rank:String(p.rank),session,budgetVan:String(s.money)});let listener=event=>{if(getState()!==s||active!==ui)return;let result=acceptPractice(s,run,event,location.origin,iframe.contentWindow,record);if(!result)return;if(result.type==='start'){save();event.source.postMessage({type:'btps-thatnghe-start-reply',session,allowed:result.allowed,run:result.run,budgetVan:Math.max(0,s.money)},event.origin);if(result.allowed)body.querySelector('#practice-status').textContent='Đang thực hành nghề nghiệp · 0 ĐHĐ';}else{save();refresh();body.querySelector('#practice-status').textContent='Đã ghi nhận '+result.score+'/100. '+result.description+(result.paidVan?' Công quỹ đã chi '+result.paidVan+' Văn.':'');body.querySelector('#practice-close').textContent='Hoàn tất kỳ thực hành';}};window.addEventListener('message',listener);ui.detach=()=>window.removeEventListener('message',listener);body.querySelector('#practice-close').onclick=ui.close;}
function mountOfficeUI(get,persist,render){getState=get;save=persist;refresh=render;document.addEventListener('click',e=>{let b=e.target.closest('[data-dyn]');if(!b||b.disabled)return;let [a,arg]=b.dataset.dyn.split(':'),s=getState();if(!s)return;if(['exam','vo-exam','resolve-office'].includes(a)){e.preventDefault();e.stopImmediatePropagation();if(a==='resolve-office'){if(resolveOfficePractice(s,arg,record)){save();refresh();openPractice(s);}}else openExam(s,a==='vo-exam'?arg:null);}},true);}
function renderOfficeExtras(s){if(!s)return;let systems=document.querySelector('#systems');systems.inert=!!s.office.practice;let old=document.querySelector('#office-practice-resume');old?.remove();if(s.office.practice){let b=document.createElement('button');b.id='office-practice-resume';b.textContent='Tiếp tục thực hành công vụ · 5 vòng · 0 ĐHĐ';b.onclick=()=>openPractice(s);systems.before(b);document.querySelector('#next').disabled=true;}for(let b of document.querySelectorAll('[data-dyn="exam"],[data-dyn^="vo-exam:"]'))b.textContent=b.dataset.dyn==='exam'?'Dự thi · thủ công hoặc số phận':'Dự võ cử · thủ công hoặc số phận';for(let p of document.querySelectorAll('#dynasty p'))if(p.textContent.includes('Dùng đường Để số phận'))p.textContent='Thi thủ công và số phận theo công thức gốc; cướp đường và sự kiện sĩ tử đã nối. Thực hành quan: 5 vòng, điểm trung bình, miễn ĐHĐ sau công vụ. Bộ nối giao diện/save là rebuild (6B-7 A).';}

function closeOfficeUI(){active?.close();}

return {triggerSiTu,mountOfficeUI,renderOfficeExtras,closeOfficeUI};
})();
M9=(()=>{
const renderProfessions=M1.renderProfessions;
const professionBusy=M1.professionBusy;
const initPolitics=M2.initPolitics;
const politicsDialog=M2.politicsDialog;
const OFFICE_EVENTS=X2.OFFICE_EVENTS;
const dutyRemaining=X2.dutyRemaining;
const dutyChoices=X2.dutyChoices;
const examQuarterWhy=X2.examQuarterWhy;
const examQuarterCost=X2.examQuarterCost;
const maternityStatus=X1.maternityStatus;
const DYNASTY_ART=X4.DYNASTY_ART;
const OFFICE_TRACKS=X0.OFFICE_TRACKS;
const CAREER_TRACKS=X0.CAREER_TRACKS;
const FAMILY_EVENTS=X0.FAMILY_EVENTS;
const ELITE_EVENTS=X0.ELITE_EVENTS;
const ELITE_EFFECTS=X0.ELITE_EFFECTS;
const COURT_FACTIONS=X0.COURT_FACTIONS;
const REBELLION_SCENES=X0.REBELLION_SCENES;
const dynastyAct=M3.dynastyAct;
const resolveDynasty=M3.resolveDynasty;
const officeRank=M3.officeRank;
const promoteWhy=M3.promoteWhy;
const examWhy=M3.examWhy;
const examCost=M3.examCost;
const rebellionRequirements=M3.rebellionRequirements;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const b=(label,action,disabled=false)=>'<button type="button" data-dyn="'+e(action)+'" '+(disabled?'disabled':'')+'>'+e(label)+'</button>';
const p=(label,value)=>'<p class="fine"><b>'+e(label)+'</b> '+e(value)+'</p>';
function renderDynasty(s,changed){initPolitics(s);document.querySelector('#dynasty')?.remove();let o=s.office,f=s.family,m=s.medical,n=s.nghe,r=s.rebellion,locked=professionBusy(s)||!!o.event||s.dead||!!s.eventQueues?.modal||!!s.kin?.pending?.length||!!s.merchant?.market||!!s.pending||s.ap<=0||!!s.politics.event||!!f.event||r.event!=null;let rank=officeRank(s),leave=maternityStatus(s);let noAPLocked=professionBusy(s)||s.dead||!!s.eventQueues?.modal||!!o.event||!!s.kin?.pending?.length||!!s.pending||!!s.politics.event||!!f.event||r.event!=null||!!s.merchant?.market||!!s.merchant?.dialog||!!s.merchant?.crisis;let html='<section id="dynasty" style="min-width:0;overflow-wrap:anywhere"><style>#dynasty details{margin-top:16px;border-top:1px solid #735134;padding-top:12px}#dynasty summary{font-size:1.12rem;color:#e9c078;cursor:pointer}#dynasty .actions{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}#dynasty button{white-space:normal;max-width:100%}#dynasty img{max-width:100%;height:auto;border-radius:10px}#dynasty .art{width:100%;max-height:190px;object-fit:cover}#dynasty .child{width:64px;float:left;margin-right:10px}#dynasty article{overflow:hidden;padding:8px;border:1px solid #6c4c36;margin-top:6px;border-radius:8px}#dynasty select{max-width:100%;width:100%}</style><h2>Khoa bảng · Gia môn</h2><p class="fine muted">6B-2 · '+s.ap+'/'+(s.age>14?2:1)+' hành động/kỳ. Thu nhập nền, thuế thân, sinh hoạt và tang phí cơ bản theo quý. Kho/giá và phiên giao thương đã chuyển khỏi settlement năm. Gia đình kết toán quý (6B-4); lịch thi và công vụ theo quý (6B-5). Thi thủ công, đường thi và thực hành quan đã nối nguồn (6B-7 A); bộ nối UI/save là rebuild. Chính biến đã chuyển nhịp quý (6B-8 B); mùa vụ và thứ tự hàng đợi còn chờ C–D; xem PARITY. Lương nền không đòi công vụ. Xử lý hết biến cố trước khi qua kỳ.</p>';
if(s.economy){const q=s.economy,c=q.last;html+='<details open><summary>Ngân sách hộ · theo quý</summary>'+p('Kỳ thu gần nhất',c?'Quý '+c.turn+' · nhu yếu '+c.living+' · thuế thân '+c.head+' · nhà '+c.property+' · ruộng '+c.fields+' · môn bài '+c.business:'Chưa đến tuổi kết toán')+(c?p('Đã nộp kỳ này','Sinh hoạt '+c.livingPaid+' · thuế '+c.taxPaid+' · thuế còn thiếu '+c.unpaid):'')+p('Nợ hiện tại','Thuế '+q.taxDebt+' · tang lễ '+q.funeralDebt)+p('Tổng thực chi','Sinh hoạt '+q.paidLiving+' · thuế '+q.paidTaxes+' · tang lễ '+q.paidFunerals)+'<p class="fine muted">Sổ hiển thị rebuild từ bộ ngân sách quý gốc; chi phí nuôi gia đình và các hệ nghề mở rộng chưa chuyển không nằm trong tổng này.</p></details>';}
let fe=FAMILY_EVENTS.find(x=>x.id===f.event),ee=ELITE_EVENTS.find(x=>x.id===s.politics.event);for(let [type,event] of [['family',fe],['elite',ee]])if(event){html+='<article aria-label="Biến cố '+type+'"><h3>'+e(event.title)+'</h3><p>'+e(event.story||event.description)+'</p><div class="actions">'+event.choices.map((c,i)=>b(type==='family'?c[0]:c,'resolve:'+type+':'+i,s.dead||!!s.eventQueues?.modal||!!s.pending||s.money+((type==='family'?c[1]:ELITE_EFFECTS[event.kind][i])?.money||0)<0)).join('')+'</div></article>';}
const pd=politicsDialog(s);if(pd)html+='<article aria-label="Biến cố chính biến"><h3>'+e(pd.title)+'</h3><p>'+e(pd.text)+'</p><div class="actions">'+pd.choices.map((c,i)=>b(c.text,'resolve:politics:'+i,s.dead||!!s.eventQueues?.modal||!!s.pending||c.disabled)).join('')+'</div></article>';
html+='<details open><summary>Khoa cử & Quan trường · nhịp quý</summary><img class="art" src="'+DYNASTY_ART.exam+'" alt="Tranh khoa bảng từ bản gốc">'+p('Học vị',['Chưa đỗ Khảo Hạch','Sơ Khảo','Cử Nhân','Trúng cách Thi Hội',s.edu.dinhRank||'Tiến Sĩ'][s.edu.level])+p('Lịch thi gốc','Khảo Hạch từ 8 tuổi; Hương từ 15. Hội chờ đủ 12 tháng từ Cử Nhân; Đình chờ đủ 12 tháng từ Hội. Không có hạn mỗi năm chỉ được thi một lần. Mỗi thi tốn 1 ĐHĐ và phí gốc.')+p('Kỳ tiếp theo',['Khảo Hạch','Thi Hương','Thi Hội','Thi Đình','Hoàn thành'][s.edu.level]+' · phí '+examCost(s)+' · '+examWhy(s))+p('Cách thi','Thi thủ công hoặc số phận theo nguồn gốc; có cướp đường và sự kiện sĩ tử mở rộng. Thực hành quan đủ 5 vòng, điểm trung bình, miễn ĐHĐ sau công vụ. Bộ nối giao diện/save là rebuild (6B-7 A). Công việc sĩ tử vẫn là tác vụ rebuild hiện có.')+'<div class="actions">'+b('Đèn sách · -30, trí +3','study',locked||s.age<8||s.money<30)+b('Chép sách · +180, trí +0,5','copy',locked||s.age<15)+b('Việc thiện · đức +4, tiền +30','virtue',locked||s.age<15)+b('Dự thi · thủ công hoặc số phận','exam',!!examWhy(s))+b('Luyện võ · võ +4','train',locked||s.age<15)+b('Nhận chức Văn quan · Cử Nhân','join:van',noAPLocked||!!s.career||s.age<15||s.edu.level<2)+b('Nhận chức Võ quan · Võ Cử Nhân','join:vo',noAPLocked||!!s.career||s.age<15||s.edu.voLevel<1)+'</div>';
let vk=s.edu.voLevel>=1?'vohoi':'vohuong';if(s.edu.voLevel<2)html+=p('Võ cử',(s.edu.voLevel?'Võ Cử Nhân':'Chưa đỗ')+' · phí '+examQuarterCost(s,vk)+' · '+examQuarterWhy(s,vk))+b('Dự '+(vk==='vohuong'?'Thi Hương võ':'Thi Hội võ')+' · thủ công hoặc số phận','vo-exam:'+vk,!!examQuarterWhy(s,vk));
if(s.edu.lastResult)html+=p('Kết quả thi',s.edu.lastResult.title)+p('Điểm',s.edu.lastResult.detail.replace(/<[^>]*>/g,''))+p('Khen thưởng',s.edu.lastResult.reward.replace(/<[^>]*>/g,''));
if(s.siTu)html+=p('Sĩ tử','Học bổng còn '+(s.siTu.hb||0)+' quý · nợ học '+(s.siTu.loan||0));
if(rank){let courtLocked=noAPLocked;html+=p(rank.title,'Bổng '+(o.retired?Math.floor(rank.pay*.2):o.suspended?0:rank.pay)+'/quý · thâm niên '+o.tenure+' quý · '+(o.retired?'Cáo lão':o.suspended?'Đình chức còn '+o.suspended+' quý':'Tại chức'))+p('Quan nghiệp','Liêm '+o.integrity+' · công '+o.merit+' · tín '+o.trust+' · võ '+o.martial+' · chiến công '+o.glory+' · sĩ khí '+o.morale+' · quân nhu '+o.supplies+' · tai tiếng '+o.scandals)+p('Công vụ','Còn '+dutyRemaining(s)+'/3 lượt nửa năm '+Math.floor(s.lifetimeTurns/2)+' · miễn ĐHĐ; lịch sử giữ 100 bản ghi. Giải công vụ mở thực hành quan 5 vòng miễn ĐHĐ; thưởng theo điểm trung bình, bộ nối UI/save là rebuild (6B-7 A).')+p('Khảo khóa',promoteWhy(s)||'Đủ ngưỡng; còn chờ triều đình duyệt theo tín/liêm/tai tiếng')+'<div class="actions">'+b('Xử lý '+(o.path==='van'?'công vụ':'quân vụ')+' · 0 ĐHĐ','duty',courtLocked||!!leave||o.retired||!!o.suspended||dutyRemaining(s)<1)+b('Dâng sớ thăng phẩm · 1 ĐHĐ','promote',courtLocked||o.retired||!!o.suspended||s.ap<1||!OFFICE_TRACKS[o.path].ranks[o.rank+1])+b('Cáo lão · hưởng 20% bổng','retire',courtLocked||o.retired||!!o.suspended)+'</div>';}
if(o.event){let ce=OFFICE_EVENTS.find(x=>x.id===o.event);html+='<article aria-label="Công vụ chờ xử lý"><h3>'+e(ce.title)+'</h3><p>'+e(ce.desc)+'</p><div class="actions">'+dutyChoices(s).map((x,i)=>b(x.label+' · '+(x.cost>=0?'+':'')+x.cost,'resolve-office:'+i,s.dead||!!s.eventQueues?.modal||s.money+x.cost<0)).join('')+'</div></article>';}
html+='</details><details open><summary>Gia đình & Gia phả · đời '+f.generation+'</summary><img class="art" src="'+DYNASTY_ART.family+'" alt="Tranh gia đạo từ bản gốc">'+p('Gia môn',f.primary?f.primary.name+' · '+f.primary.age+' tuổi':'Chưa kết hôn')+p('Gia hòa',f.harmony+' · tín nhiệm '+f.trust+' · thiếu dưỡng '+f.unpaidQuarters+' quý · nợ '+f.arrears)+p('Quy tắc rebuild','Hôn phối tự nguyện từ 18 tuổi, lễ cố định 1600; một chính thất/phu và tối đa 2 tiểu phòng. Nuôi mỗi quý: chính phối130, tiểu phòng140; con85+min(14,tuổi)×6. Cầu tự: mẹ18–44, xác suất gốc một lần/thao tác; sinh sau3quý. Tuổi thân nhân chỉ tăng ranh năm. Giới hạn cầu tự12con của rebuild. Không bán/vật hóa người phối ngẫu.')+p('Thai kỳ',f.pregnancies.length?f.pregnancies.map(x=>x.mother+' · dự sinh quý '+x.dueTurn).join('; '):'Chưa có')+'<div class="actions">'+b('Kết hôn · 1600','marry',locked||s.age<18||!!f.primary||s.money<1600)+b('Kết duyên tiểu phòng · 1600','companion',locked||s.age<18||!f.primary||f.companions.length>=2||s.money<1600)+b('Cầu tự cùng chính phối','child',locked||!f.primary||f.pregnancies.some(x=>x.mother===(s.gender==='Nữ'?s.name:f.primary?.name))||s.age<18)+b('Chăm nhà, dạy con · 100','care',locked||!f.primary||s.money<100)+'</div>'+f.companions.map((c,i)=>p('Tiểu phòng',c.name+' · '+c.age+' tuổi')+b('Cầu tự với '+c.name,'child:'+i,locked||f.pregnancies.some(x=>x.mother===(s.gender==='Nữ'?s.name:c.name))||s.age<18)).join('');
html+=p('Thai sản',leave?'Nghỉ thai sản 1 năm · quý '+leave.startTurn+' đến trước quý '+leave.endTurn+' · lương si/nong60%,y/nghe0%; Thương không áp dụng':'Không trong kỳ nghỉ')+(s.kin?.parents||[]).map(x=>p(x.role==='father'?'Cha':'Mẹ',x.name+' · '+x.age+' tuổi · '+(x.alive?'còn sống':x.status==='unknown'?'không rõ':'đã mất'))).join('')+(s.kin?.pending||[]).map(x=>'<article><b>🕯️ Tang lễ · '+e(x.name)+'</b>'+p('Tuổi / tang cơ bản',x.age+' / '+x.base)+'<div class="actions">'+b('Giản dị · Không chi thêm','funeral:'+x.id+'|0',s.dead)+b('Chu toàn · +'+x.base,'funeral:'+x.id+'|1',s.dead||!!s.eventQueues?.modal||s.money<x.base)+b('Trọng thể · +'+x.base*3,'funeral:'+x.id+'|2',s.dead||!!s.eventQueues?.modal||s.money<x.base*3)+'</div></article>').join('');
html+=f.children.map(c=>'<article><img class="child" src="'+DYNASTY_ART.child+'" alt="Tranh tuổi thơ minh họa từ bản gốc"><b>'+e(c.name)+'</b>'+p(c.gender+' · '+c.age+' tuổi',c.legitimacy+' · trí '+c.stats.int+' · đức '+c.stats.vir+' · vui '+c.stats.hap+' · '+(f.heir===c.id?'NGƯỜI KẾ NGHIỆP':''))+b('Lập chúc thư cho '+c.name,'heir:'+c.id,locked||c.age<16)+'</article>').join('')+f.ancestors.map(c=>p('Tiên tổ',c.name+' · '+c.age+' tuổi · '+c.ending+(c.rebellion?' · Di họa: '+c.rebellion:''))).join('')+p('Kế nghiệp rebuild','Sau khi khép đời có thể nhập vai con ≥18 tuổi; nhận 70% tiền, giữ gia phả; không kế thừa phẩm chức. Chính biến đã khởi binh truyền di họa -10 danh vọng và -20% phần tiền nhận. Ending Gia Đạo Hưng Long: ≥60 tuổi, có phối ngẫu, con trưởng thành, gia hòa ≥80; nhường ưu tiên cho ending nghề/chính biến.')+'</details>';
html+='<details><summary>Y · Nông · Nghệ</summary>'+p('Nghề hiện tại',s.career||'Chưa có')+'<p class="fine">Mỗi đời chọn một nghề, không chuyển để lách ending. Hành động và thu nhập theo nhịp năm rebuild; ngưỡng ending giữ nguyên. Thương từ vòng 2 vẫn ở bảng phía trên.</p><div class="actions">'+['y','nong','nghe'].map((x,i)=>b('Theo nghề '+['Y','Nông','Nghệ'][i],'join:'+x,locked||!!s.career||s.age<15)).join('')+'</div>';
if(['y','nong','nghe'].includes(s.career))html+='<div id="profession-host"></div>';
html+='</details><details open><summary>Thế sự · Phe phái · Chính biến</summary>'+p('Phe hiện tại',COURT_FACTIONS.find(x=>x.id===s.realm.faction)?.name||'Chưa theo phe')+'<div class="actions">'+COURT_FACTIONS.map(x=>b(x.name,'faction:'+x.id,locked||s.age<18||s.money<1500)).join('')+b('Dâng tấu · 1.200 Văn','audience',locked||s.age<18||s.money<1200)+'</div>'+p('Triều cục','Đời vua '+s.realm.dynasty+' · tuổi vua '+s.realm.emperorAge+' · ổn định '+s.realm.stability.toFixed(2)+' · ảnh hưởng '+s.realm.influence+' · triều tín '+s.realm.trust+' · nghi kỵ '+s.realm.suspicion.toFixed(2))+p('Elite','80 tình huống gốc; từ 18 tuổi, quan/Thương bậc ≥1; ít nhất 8 quý giữa các đại biến cố. Xét sau kỳ, không rút lại mỗi quý. Đã gặp '+s.eliteIntrigue.seen.length)+p('Mưu sự','Tuổi ≥18, trí ≥85; quý tộc thêm danh ≥70. Mốc chiến sự 12 quý =3 năm. 60 tình huống, bốn quyết sách và sáu hậu vận theo nguồn. Công thức điểm chiến lực và chọn 18 kết cục giữ gốc; không có nút chọn thẳng ending.')+p('Cục thế',r.phase+' · tuyến '+(r.route||'chưa có')+' · '+(r.ending||'chưa phân định'));
if(r.phase==='idle')html+='<div class="actions">'+b('Bước vào mưu sự','plot',locked||s.age<18||s.int<85||s.bg.tier==='Quý tộc'&&s.fam<70)+'</div>';
else{html+=rebellionRequirements(s).map(x=>p((x.pass?'✓ ':'◇ ')+x.label,Math.round(x.cur)+' / '+x.goal)).join('')+p('Quân tình','Quân '+r.troops+' · trung '+r.loyalty+' · đồng minh '+r.allies+' · tướng '+r.commanders+' · thế '+r.politics+' · mạng '+r.network+' · dân '+r.popular+' · tình báo '+r.intel+' · nghi '+r.suspicion+' · lương '+r.supplyDays+' ngày · chiến '+r.warTurns+'/12 quý')+'<div class="actions">'+[['allies','Kết giao · 100.000'],['recruit','Chiêu quân · 200.000'],['influence','Dựng thế lực · 160.000'],['popular','Vận động dân · 80.000'],['supply','Thêm 6 ngày lương · 240.000'],['spy','Tình báo · 60.000'],['fund','Góp quỹ · tối đa 400.000'],['event','Đón một mật báo']].map(([x,t])=>b(t,'rebel:'+x,locked)).join('')+b('Thu dọn mật kế','abandon',locked||r.phase!=='plot')+b('Nổi dậy khi chưa sẵn sàng','desperate',locked||r.phase!=='plot'||r.suspicion<80&&r.unrest<85)+b('Khởi binh · truyền di họa','march',locked||r.phase!=='plot'||rebellionRequirements(s).some(x=>!x.pass))+'</div>';if(r.phase==='war')html+='<div class="actions">'+['Dốc quân đánh trung tâm','Thương lượng đình chiến','Cố thủ cát cứ','Rút quân bảo toàn'].map((t,i)=>b(t,'finish:'+i,locked||r.warTurns<12)).join('')+'</div>';}
html+='</details></section>';document.querySelector('#systems').insertAdjacentHTML('beforeend',html);document.querySelector('#dynasty').querySelectorAll('[data-dyn]').forEach(el=>el.onclick=()=>{let [a,arg,x]=el.dataset.dyn.split(':');let ok=a==='resolve'?resolveDynasty(s,arg,Number(x)):dynastyAct(s,a,arg||'');if(ok)changed();else{let note=document.querySelector('#notice');note.textContent='Chưa đủ điều kiện: xem tuổi, tiền, ngưỡng nghề hoặc xử lý biến cố trước.';}});renderProfessions(s,changed);}

return {renderDynasty};
})();
M10=(()=>{
const ensureMerchant=X5.ensureMerchant;
const marketAction=X5.marketAction;
const renderMarket=X5.renderMarket;
const autoMarket=X5.autoMarket;
const merchantHTML=X5.merchantHTML;
const bindMerchant=X5.bindMerchant;
const merchantBusy=X5.merchantBusy;
const actionPointsForAge=M0.actionPointsForAge;
const renderDynasty=M9.renderDynasty;
const PORTRAITS=X10.PORTRAITS;
const ACTIVITIES=M4.ACTIVITIES;
const MERCHANT_GOODS=M4.MERCHANT_GOODS;
const MERCHANT_ROUTES=M4.MERCHANT_ROUTES;
const MARKETS=M4.MARKETS;
const ENDINGS=M4.ENDINGS;
const canAct=M4.canAct;
const price=M4.price;
const redeemCost=M4.redeemCost;
const visit=M4.visit;
const redeem=M4.redeem;
const quote=M4.quote;
const joinMerchant=M4.joinMerchant;
const trade=M4.trade;
const travel=M4.travel;
const plan=M4.plan;
const openRoute=M4.openRoute;
const rest=M4.rest;
const endLife=M4.endLife;
const collections=M7.collections;
const $=s=>document.querySelector(s),e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(text,action,disabled=false)=>'<button type="button" data-action="'+action+'" '+(disabled?'disabled':'')+'>'+e(text)+'</button>';
let tab='salon',filter='all',selected='',retire=false;
function renderGallery(){let c=collections(),unlocked=new Set(c.gallery);$('#gallery').innerHTML='<span class="eyebrow">Luân hồi · local và cloud tuỳ chọn</span><h2>Họa quyển kết cục</h2><p>'+c.endings.length+' kết cục đã mở · '+c.lives.length+' đời đã hoàn tất</p><p class="fine muted">Vòng 3: 43 kết cục có đường chơi — mở thêm 36/37 bản ghi gốc và 1 kết gia đạo rebuild. Nhất Phẩm Quyền Thần còn khóa vì bảng nghề ngoài Văn/Võ gốc không đạt nhất phẩm. Đăng nhập để sao lưu và hợp nhất họa quyển lên cloud.</p><div class="ending-grid">'+ENDINGS.filter(x=>!x.unavailable).map(x=>'<article class="ending-card '+(unlocked.has(x.id)?'opened':'')+'"><span>'+ (unlocked.has(x.id)?'✦ ĐÃ MỞ':'◇ CHƯA MỞ')+'</span><h3>'+e(x.title)+'</h3><p class="fine">'+e(x.rule)+'</p></article>').join('')+'</div><details><summary>Điều kiện còn khóa · lý do</summary>'+ENDINGS.filter(x=>x.unavailable).map(x=>'<p class="fine"><b>'+e(x.title)+'</b> — '+e(x.rule)+'</p>').join('')+'</details><details><summary>Sổ đời đã khép</summary>'+c.lives.slice().reverse().map(x=>'<p>'+e(x.name)+' · '+x.age+' tuổi · '+e(x.ending)+'</p>').join('')+'</details>';}
function renderSystems(s,changed){renderGallery();if(!s)return;let locked=!canAct(s),m=ensureMerchant(s);if(merchantBusy(s))tab='merchant';$('#systems').innerHTML='<div class="sys-head"><span class="eyebrow">Phong nhã & thương lộ</span><b>'+s.ap+'/'+actionPointsForAge(s.age)+' hành động/kỳ</b></div><p class="fine muted">Giải quyết biến cố trước khi hoạt động. Mỗi hoạt động tốn 1 hành động, làm mới mỗi kỳ (1 điểm tới hết 14 tuổi, 2 điểm từ 15 tuổi). Lầu Xanh mở từ 18 tuổi, nghề thương từ 15.</p><div class="sys-tabs">'+button('Kỹ nữ','tab:salon')+button('Thương nghiệp','tab:merchant')+button('Dưỡng sinh','rest',!canAct(s,0)||s.money<80)+'</div><div id="sys-body"></div>';
const body=$('#sys-body');if(tab==='salon'){let list=s.roster.filter(p=>filter==='all'||p.group===filter);let p=s.roster.find(p=>p.uid===selected)||list[0];if(!list.some(x=>x.uid===p?.uid))p=list[0];selected=p?.uid||'';body.innerHTML='<h2>Lầu Xanh · Tri âm</h2><p class="fine">Chỉ thưởng trà, nghe nhạc và giao lưu nghệ thuật giữa người trưởng thành. Không điều kiện xuất thân riêng trong bản gốc; mọi xuất thân đủ tuổi đều có thể tới. Hạng/giá giảm theo tuổi; nghệ nhân rời lầu sau 36 tuổi, người mới nhận chỗ.</p><label for="group-filter">Tài nghệ</label><select id="group-filter">'+[['all','Tất cả'],['nhac','Nhạc cụ'],['mua','Ca múa'],['ca','Ca hát'],['van','Thi họa'],['tra','Trà & hoa']].map(([id,n])=>'<option value="'+id+'" '+(id===filter?'selected':'')+'>'+n+'</option>').join('')+'</select><label for="artist">Nghệ nhân ('+list.length+')</label><select id="artist">'+list.map(x=>'<option value="'+x.uid+'" '+(x.uid===selected?'selected':'')+'>'+e(x.name)+' · '+x.age+' tuổi · '+x.bond+'/100</option>').join('')+'</select>'+(p?'<article class="artist-card"><img alt="Chân dung '+e(p.name)+'" src="'+PORTRAITS[p.id]+'"><div><span class="eyebrow">'+e(p.skill)+' · '+p.age+' tuổi</span><h3>'+e(p.name)+'</h3><p>'+e(p.story)+'</p><p>Thân mật <b>'+p.bond+'/100</b></p></div></article><div class="sys-actions">'+Object.entries(ACTIVITIES).map(([k,a])=>button(a.label+' · '+price(p,k)+' đồng · +'+Math.min(20,a.gain+Math.floor(price(p,k)/600))+' thân mật','visit:'+k,locked||s.money<price(p,k))).join('')+button('Chuộc khế ước · '+redeemCost(p)+' đồng · cần 75 thân mật','redeem',locked||p.bond<75||s.money<redeemCost(p))+'</div>':'')+'<h3>Tri âm đã tự do ('+s.friends.length+')</h3>'+s.friends.map(p=>'<p>'+e(p.name)+' · '+p.bond+'/100</p>').join('');$('#group-filter').onchange=x=>{filter=x.target.value;renderSystems(s,changed);};$('#artist').onchange=x=>{selected=x.target.value;renderSystems(s,changed);};}
else{if(s.career!=='merchant')body.innerHTML='<h2>Thương nghiệp</h2><p>Từ 15 tuổi chọn nghề. Giá, kho, cơ sở và bậc Thương đã nối theo quý (6B-3). Các hệ khác còn rebuild.</p>'+button('Theo nghề thương nhân','join',!canAct(s,15)||!!s.career);else{body.innerHTML=merchantHTML(s);bindMerchant(s,body,changed);}}

$('#systems').querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{let [a,v]=b.dataset.action.split(':'),ok=false;if(a==='tab'){tab=v;retire=false;renderSystems(s,changed);return;}if(a==='visit')ok=visit(s,selected,v);if(a==='redeem')ok=redeem(s,selected);if(a==='join')ok=joinMerchant(s);if(a==='rest')ok=rest(s);if(a==='buy'||a==='sell')ok=trade(s,v,a);if(a==='travel')ok=travel(s,v);if(a==='open')ok=openRoute(s,v);if(a==='plan')ok=plan(s);if(a==='marketauto')ok=autoMarket(s,(s,text,type='normal')=>queueLog(s,text,type));else if(a.startsWith('market'))ok=marketAction(s,a.slice(6),v,(s,text,type='normal')=>queueLog(s,text,type));if(a==='retire'&&!s.dead&&!s.pending&&s.age>=60){if(!retire){retire=true;renderSystems(s,changed);return;}endLife(s);ok=true;retire=false;}if(ok)changed();});renderDynasty(s,changed);if(merchantBusy(s))document.querySelectorAll('[data-dyn]').forEach(b=>b.disabled=true);}

return {renderGallery,renderSystems};
})();
export {M0 as clock,M1 as professionsQuarter,M2 as politicsQuarter,M3 as dynasty,M4 as systems,M5 as eventQueue,M6 as engine,M7 as storage,M8 as officeUi,M9 as dynastyUi,M10 as systemsUi};

// 6B-9 C. Source: original inline-8, 1,160,740 chars, read 2026-12-04.
// VERBATIM tables/function bodies: medical L622-672, farm L1870-2002,
// farm actions/settlement L10162-10467, medical L10701-10821,
// Nghe L11618-11943; promotion L6627-6721; practice reward L3371-3462.
// REBUILD: explicit context/RNG, rank aliases, serializable dialogs and practice,
// UI adapter and save validation. Global after-turn priority remains D.
import {CAREER_TRACKS} from './dynasty-data.js?v=round3-final';
import {maternityStatus as leaveStatus} from './family-quarter.js?v=6b5-office';
export function initProfessions(s){
 if(!s.professions){s.professions={version:1,dialog:null,practice:null,notice:null};}
 const f={rank:0,land:0,rented:0,leased:0,grain:8,herbs:0,soil:76,irrigation:0,storage:80,workers:0,loyalty:55,tenancy:35,technique:0,debt:0,market:32,weather:'Ôn hòa',fields:[],seen:[],pending:[],completed:0,examined:0,history:[],lastEventTurn:-1,freshLand:0};
 for(const [k,v] of Object.entries(f))if(s.farm[k]===undefined)s.farm[k]=v;
 for(const [k,v] of Object.entries({free:0,seen:[],history:[],examined:0}))if(s.medical[k]===undefined)s.medical[k]=v;
 for(const [k,v] of Object.entries({spec:null,seen:[],history:[],examined:0,injury:0,troupeFounded:false,crew:0,troupeFame:15,troupeLoyalty:65,quarterIncome:0}))if(s.nghe[k]===undefined)s.nghe[k]=v;
 return s;
}
export function professionContext(s,write=()=>{},rng=globalThis.Math.random){
 initProfessions(s); const Math=Object.create(globalThis.Math);Math.random=rng;
 const state=new Proxy(s,{get(o,k){if(k==='rankIdx')return o.career==='y'?o.medical.rank:o.career==='nong'?o.farm.rank:o.nghe.rank;if(k==='lifeRecordId')return o.lifeId;return o[k];},set(o,k,v){if(k==='rankIdx'){(o.career==='y'?o.medical:o.career==='nong'?o.farm:o.nghe).rank=v;}else o[k]=v;return true;}});
 const window={},renderUI=()=>{},saveGame=()=>{},maternityStatus=()=>leaveStatus(s),underAge=n=>s.age<n;
 const addLog=(text,type)=>write(s,text,type),addStat=(k,v)=>s[k]=Math.round(Math.max(0,Math.min(100,s[k]+v))*10)/10;
 const formatMoney=van=>{van=Math.floor(van);return van>=1000000?(van/1000000).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng':van>=1000?(van/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc':van.toLocaleString('vi-VN')+' Văn';};
 let modal=null;const showModal=(title,body,choices)=>{modal={title,body,choices};};
 const groupArt=()=>null,queueImmediateOutcome=()=>{},halfYearDutyTag=kind=>'@'+kind+'-half-'+Math.floor(s.lifetimeTurns/2);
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
 else if(s.career==='nong'&&s.farm.pending.some(p=>p.dueTurn<=s.lifetimeTurns)){triggerFarmConsequence();}
 return modal;
 }
 const farmActions=type=>window.farmAction(type);
 return {...window,farmDelegateQuarter,farmQuarter,ngheQuarter,renderFarmCareer,renderNgheCareer,describe,medicalSuccessRate,medicalApproachCost,medicalCaseOutcome,nghePerformanceChance,nghePlayEvent,ngheCanPromote,ngheRequirements,ngheBranchRequirement,medicalDutyRemaining,artDutyRemaining,triggerFarmConsequence,farmChooseEvent,farmChoiceEffect,applyPracticeResult,getNgheTrack,formatMoney,
 data:{FARM_CROP,FARM_EVENTS,FARM_CHOICES,MEDICAL_EVENTS,MEDICAL_OPTIONS,NGHE_BASE_RANKS,NGHE_EVENTS,NGHE_EVENT_CHOICES,NGHE_SPECS,NGHE_BRANCHES},get modal(){return modal;}};
}
export function professionBusy(s){return !!(s.professions?.dialog||s.professions?.practice||s.career==='nong'&&s.farm.pending?.some(p=>p.dueTurn<=s.lifetimeTurns));}
export function professionsQuarter(s,write,rng=Math.random,maternity=leaveStatus(s)){if(s.age<15||!['y','nong','nghe'].includes(s.career))return;const c=professionContext(s,write,rng);c.farmDelegateQuarter(maternity);c.farmQuarter();c.ngheQuarter();}
export function professionAct(s,method,args=[],write,rng=Math.random){if(s.dead||s.hp<=0||s.age<15||s.thatNgheJailQuarters>0||!['y','nong','nghe'].includes(s.career)||professionBusy(s)||s.office?.event||s.pending||s.family.event||s.politics.event||s.rebellion.event!=null||s.kin?.pending?.length||s.merchant?.market||s.merchant?.dialog||s.merchant?.crisis)return false;
 const methods=['farmAction','farmEvent','farmJournal','medicalPractice','medicalUpgrade','medicalJournal','ngheChooseSpec','ngheChooseBranch','ngheActivity','ngheJournal','tryPromote'];
 if(!methods.includes(method))return false;
 if(s.career==='y'&&!['medicalPractice','medicalUpgrade','medicalJournal','tryPromote'].includes(method)||s.career==='nong'&&!['farmAction','farmEvent','farmJournal','tryPromote'].includes(method)||s.career==='nghe'&&!['ngheChooseSpec','ngheChooseBranch','ngheActivity','ngheJournal','tryPromote'].includes(method))return false;
 const c=professionContext(s,write,rng);c[method](...args);if(c.modal&&!s.professions.dialog)s.professions.notice={title:c.modal.title,body:c.modal.body};return true;
}
export function professionResolve(s,index,write,rng=Math.random){if(s.dead||s.professions?.practice)return false;const c=professionContext(s,write,rng),d=c.describe(),a=d?.choices?.[index];if(!a||a.disabled)return false;s.professions.dialog=null;s.professions.notice=null;a.fn();if(s.farm.pending.some(p=>p.stage===2&&p.dueTurn<=s.lifetimeTurns))c.triggerFarmConsequence();if(c.modal)s.professions.notice={title:c.modal.title,body:c.modal.body};return true;}
export function validProfessions(s){try{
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
export function professionPracticeEligible(s){const p=s.professions?.practice;return !!p&&!s.dead&&s.hp>0&&!s.thatNgheJailQuarters&&!leaveStatus(s)&&['y','nghe'].includes(s.career)&&p.careerId===s.career&&p.rank===(s.career==='y'?s.medical.rank:s.nghe.rank)&&p.lifeId===s.lifeId&&p.period==='@'+(s.career==='y'?'medical':'art')+'-half-'+Math.floor(s.lifetimeTurns/2);}
export function acceptProfessionPractice(s,active,event,origin,source,write){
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
export function renderProfessions(s,changed){const host=document.querySelector('#profession-host');if(!host||!['y','nong','nghe'].includes(s.career))return;initProfessions(s);const write=(s,text)=>{s.log.unshift({age:s.age,text});s.log=s.log.slice(0,200);},c=professionContext(s,write),q=s.professions;
 const disabled=s.dead||s.hp<=0||s.age<15||s.thatNgheJailQuarters>0||s.pending||s.office?.event||s.family.event||s.politics.event||s.rebellion.event!=null||s.kin?.pending?.length||s.merchant?.market||s.merchant?.dialog||s.merchant?.crisis;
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

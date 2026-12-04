// 6B-9 C frozen source differential oracle; no persistence/cloud writes.
// Original inline-8 L10163-10208,10738-10793,11825-11859,11925-11943.
// REBUILD seeded harness + enum-dialog, practice security and gate fixtures.
import * as candidate from './professions-quarter.js?v=6b9-c2';
import {rollBirthData} from './engine.js?v=6b9-c1';
function reference(state,rng){const Math=Object.create(globalThis.Math);Math.random=rng;const CAREER_TRACKS={};const window={},renderUI=()=>{},saveGame=()=>{},groupArt=()=>null,showModal=()=>{},halfYearDutyTag=k=>'@'+k+'-half-'+Math.floor(state.lifetimeTurns/2);let medicalMiniPending=null,artMiniPending=null;const addLog=t=>state.log.unshift({age:state.age,text:t}),formatMoney=van=>{van=Math.floor(van);return van>=1000000?(van/1000000).toLocaleString('vi-VN',{maximumFractionDigits:6})+' Lượng vàng':van>=1000?(van/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' Lượng bạc':van.toLocaleString('vi-VN')+' Văn';};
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
  const medicalClamp = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x));
  const MEDICAL_CLINIC_COSTS = [2500, 9000, 35000];
  const MEDICAL_CLINIC_INCOME = [0, 300, 1000, 2800];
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
    medicalMiniPending={lifeId:state.lifeRecordId,period:halfYearDutyTag('medical'),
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
  CAREER_TRACKS.nghe={name:'Nghệ Đạo',ranks:NGHE_BASE_RANKS};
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
const ngheClamp=v=>Math.max(0,Math.min(100,v));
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
    if(regularShow)artMiniPending={lifeId:state.lifeRecordId,period:halfYearDutyTag('art'),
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
return {farmQuarter,ngheQuarter,medicalCaseOutcome,MEDICAL_EVENTS,NGHE_EVENTS,nghePlayEvent};}
export function runProfessionsQuarterTests(){
let tested=0,failures=[];const eq=(a,b,label)=>{tested++;if(JSON.stringify(a)!==JSON.stringify(b)&&failures.length<30)failures.push({label,a,b});},clone=x=>JSON.parse(JSON.stringify(x)),write=(s,t)=>s.log.unshift({age:s.age,text:t}),seed=n=>()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296;};
const fresh=()=>{let s=rollBirthData('C fixture');s.age=30;s.lifetimeTurns=100;s.stepInYear=0;s.money=100000;s.ap=2;s.log=[];candidate.initProfessions(s);return s;};
for(let n=1;n<=360;n++){let s=fresh();s.career='nong';Object.assign(s.farm,{land:n%21,rented:n%4,leased:0,soil:n%101,workers:n%15,irrigation:n%9,technique:n%11,debt:n%3?0:100,grain:n%2?10:1000,storage:80,tenancy:[20,35,50][n%3]});s.farm.leased=Math.min(s.farm.land,n%3);s.farm.fields=Object.keys(candidate.professionContext(s).data.FARM_CROP).map((crop,i)=>({crop,area:1+i,dueTurn:100+(n%2&&i%2?1:0)}));s.money=n%3?100000:0;s.stepInYear=n%4;let a=clone(s),b=clone(s);candidate.professionContext(a,write,seed(n)).farmQuarter();reference(b,seed(n)).farmQuarter();eq(a.farm,b.farm,'farm '+n);eq(a.money,b.money,'farm money '+n);eq(a.log,b.log,'farm log '+n);}
for(const phase of ['thái bình','hưng thịnh','mất mùa','dịch bệnh','biên chiến','tăng thuế','lũ lụt','unknown'])for(const crew of [0,1,3,6,20])for(const money of [0,10,10000])for(const loyalty of [0,24,25,100])for(const injury of [0,1,2]){let s=fresh();s.career='nghe';s.world.phase=phase;s.money=money;Object.assign(s.nghe,{crew,troupeFounded:true,troupeLoyalty:loyalty,injury,troupeFame:loyalty});let a=clone(s),b=clone(s);candidate.professionContext(a,write,()=>.01).ngheQuarter();reference(b,()=>.01).ngheQuarter();eq(a.nghe,b.nghe,'nghe '+[phase,crew,money,loyalty,injury]);eq(a.money,b.money,'nghe money');eq(a.log,b.log,'nghe log');}
{let sample=fresh(),data=candidate.professionContext(sample).data;for(const e of data.MEDICAL_EVENTS)for(let strategy=0;strategy<4;strategy++)for(const random of [.001,.999])for(const skill of [0,50,100]){let s=fresh();s.career='y';s.medical.rank=5;s.medical.skill=skill;s.int=skill;s.rankIdx=5;s.lifeRecordId=s.lifeId;let a=clone(s),b=clone(s);candidate.professionContext(a,write,()=>random).medicalCaseOutcome(e,strategy);reference(b,()=>random).medicalCaseOutcome(e,strategy);eq(a.medical,b.medical,'medical '+[e.id,strategy,random,skill]);for(const k of ['money','fam','vir','hap','int','log'])eq(a[k],b[k],'medical '+k);}
 for(const e of data.NGHE_EVENTS)for(let strategy=0;strategy<4;strategy++)for(const random of [.001,.999]){let s=fresh();s.career='nghe';s.nghe.rank=4;s.nghe.spec='ca';s.nghe.skill=60;s.nghe.renown=40;s.rankIdx=4;s.lifeRecordId=s.lifeId;let a=clone(s),b=clone(s);candidate.professionContext(a,write,()=>random).nghePlayEvent(e,'main',strategy);reference(b,()=>random).nghePlayEvent(e,'main',strategy);eq(a.nghe,b.nghe,'show '+[e.id,strategy,random]);for(const k of ['money','vir','hap','hp','log'])eq(a[k],b[k],'show '+k);}}

for(const career of ['y','nong','nghe']){let s=fresh();s.career=career;s.age=30;s.int=100;s.fam=100;s.money=10000000;s.nghe.branch=null;const q=candidate.professionContext(s,write);if(career==='nong'){candidate.professionAct(s,'farmAction',['rent'],write);s.ap=2;candidate.professionAct(s,'tryPromote',[],write);eq(s.farm.rank,1,'farm first promotion');eq(candidate.validProfessions(clone(s)),true,'farm JSON');}
 if(career==='y'){for(let n=0;n<9;n++){s.ap=0;candidate.professionAct(s,'medicalPractice',[],write,()=>.01);eq(!!s.professions.dialog,true,'medical dialog AP0');let cp=clone(s);eq(candidate.validProfessions(cp),true,'medical dialog JSON');candidate.professionResolve(cp,2,write,()=>.01);eq(!!cp.professions.practice,true,'medical practice resumes');let active={session:'fixture',run:0,appliedRun:0},source={};let start=candidate.acceptProfessionPractice(cp,active,{origin:'fixture',source,data:{type:'btps-thatnghe-start',session:'fixture'}},'fixture',source,write);eq(start?.allowed,true,'practice start');let message={type:'btps-thatnghe-result',session:'fixture',run:1,result:{careerId:career,rankIndex:0,stageScores:[100,100,100,100,100],score:100,passed:true,chapterTitle:'fixture',eventIds:[]}};eq(candidate.acceptProfessionPractice(cp,active,{origin:'wrong',source,data:message},'fixture',source,write),null,'bad origin');let result=candidate.acceptProfessionPractice(cp,active,{origin:'fixture',source,data:message},'fixture',source,write);eq(result?.score,100,'practice result');eq(candidate.acceptProfessionPractice(cp,active,{origin:'fixture',source,data:message},'fixture',source,write),null,'no replay');eq(cp.medical.saved,n+1,'one patient only');s=cp;if(n%3===2){candidate.professionAct(s,'medicalPractice',[],write,()=>.01);eq(s.professions.dialog,null,'three cases cap');s.lifetimeTurns+=2;}}s.ap=2;candidate.professionAct(s,'tryPromote',[],write);eq(s.medical.rank,1,'medical first promotion');}
 if(career==='nghe'){candidate.professionAct(s,'ngheChooseSpec',['nhac'],write);for(let n=0;n<6;n++){s.ap=0;candidate.professionAct(s,'ngheActivity',['main'],write,()=>.01);eq(!!s.professions.dialog,true,'art dialog AP0');let cp=clone(s);candidate.professionResolve(cp,2,write,()=>.01);eq(cp.nghe.shows,n+1,'one show only');eq(candidate.validProfessions(cp),true,'art JSON');s=cp;s.professions.practice=null;if(n%3===2){candidate.professionAct(s,'ngheActivity',['main'],write,()=>.01);eq(s.professions.dialog,null,'three shows cap');s.lifetimeTurns+=2;}}s.ap=2;candidate.professionAct(s,'tryPromote',[],write);eq(s.nghe.rank,1,'art first promotion');}
}
{let s=fresh();s.career='nghe';s.nghe.rank=4;s.nghe.spec='ca';Object.assign(s.nghe,{skill:100,renown:100,shows:200,branch:null});eq(candidate.professionContext(s).ngheCanPromote(5),false,'branch required');candidate.professionAct(s,'ngheChooseBranch',['giaophuong']);candidate.professionAct(s,'ngheActivity',['found']);s.ap=2;for(let i=0;i<3;i++){candidate.professionAct(s,'ngheActivity',['hire']);s.ap=2;}eq(candidate.professionContext(s).ngheCanPromote(5),true,'troupe3 gate');candidate.professionAct(s,'tryPromote');eq(s.nghe.rank,5,'troupe promoted');eq(candidate.professionContext(s).ngheCanPromote(6),false,'troupe6 fame gate');}

return {tested,failed:failures.length,failures};}

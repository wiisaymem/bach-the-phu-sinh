// 6B-7 A: extended office adapter; copied bodies from original inline-8.
// Inherits 6B-5 verified formulas. DOM lifecycle and schema adapters are REBUILD.
// 6B-5 system 4. Original inline-8 snapshot 2026-12-03.
// Data/formula/log bodies copied verbatim; context/schema/DOM-free result API are REBUILD.
// 6B-7 A extends exams, travel/events and office practice; unrelated scholar jobs remain the existing rebuild.
import {OFFICE_TRACKS} from './dynasty-data.js?v=round3-final';
import {ENDINGS} from './endings-data.js?v=round3-final';
import {maternityStatus} from './family-quarter.js?v=6b5-office';
export const OFFICE_QUARTER_VERSION=1;
  const OFFICE_GRADE_CONTEXTS = [
    ['thôn huyện hẻo lánh','đồn nhỏ ven đường','huyện lỵ vừa lập','dân làng và quân sĩ địa phương'],
    ['ba huyện giáp ranh','trại binh cửa ải','phủ đường địa phương','hào trưởng và viên lại cấp dưới'],
    ['huyện đông dân','thành huyện ven sông','huyện đường trung tâm','phú hộ và hàng nghìn thường dân'],
    ['châu phủ ven sông','doanh trại vùng sơn cước','nha môn châu','thương đoàn và các quan phụ tá'],
    ['các phủ lân cận','cửa ải trọng yếu','công đường bộ nha','quan lại và thương nhân liên châu'],
    ['đại phủ trấn miền Đông','thành lũy biên viễn','phủ trấn lớn','hàng vạn hộ dân và nhiều quân doanh'],
    ['nhiều châu phủ','mặt trận phương Bắc','triều đình và các phủ','đại thần và tướng lĩnh khắp vùng'],
    ['toàn quốc','đại bản doanh ba quân','lục bộ trong kinh thành','triều thần và các thế gia quyền quý'],
    ['thiên hạ dưới triều đình','biên cương cả nước','điện nghị sự hoàng thành','hoàng đế, bá quan và muôn dân']
  ];

  const OFFICE_TOPICS = {
    van: [
      ['law','Hai bên đưa ra lời khai trái ngược trong vụ tranh đoạt ruộng đất. Một quyết định bất công có thể gây oán hận nhiều năm.'],
      ['law','Một vụ án gây xôn xao, nhân chứng không đồng nhất. Có người muốn bạn xử nhanh để giữ yên địa phương.'],
      ['tax','Sổ thuế và đời sống dân chúng không khớp. Thu đủ cho ngân khố có thể đẩy nhiều hộ vào cảnh thiếu đói.'],
      ['audit','Quan kho báo sổ sách thiếu rõ ràng, một cấp trên muốn khép lại vụ việc trước kỳ kiểm kê.'],
      ['disaster','Mưa lũ phá hủy đường sá và nhà cửa. Phải quyết định dùng công quỹ, huy động dân hay chờ chỉ lệnh.'],
      ['disaster','Hạn hán kéo dài làm người dân di cư, kho lương vẫn có người cố tình giữ giá cao.'],
      ['school','Kinh phí học đường eo hẹp nhưng nhiều trẻ không có nơi học chữ. Việc cấp ngân quỹ bị phản đối.'],
      ['appointment','Một người tài và một người có thân thế cùng tranh vị trí. Bạn được yêu cầu ghi ý kiến bổ nhiệm.'],
      ['policy','Triều đình ban chính sách mới gây tranh cãi. Dân địa phương và quan trên đều chờ bản tấu của bạn.'],
      ['faction','Một viên quan đề nghị hỗ trợ phe mình và hứa giúp bạn thăng phẩm trong kỳ xét công sắp tới.']
    ],
    vo: [
      ['drill','Quân sĩ tập luyện uể oải trong lúc có tin địch động binh. Cách luyện quân quyết định kỷ luật lẫn sĩ khí.'],
      ['discipline','Một binh sĩ phạm quân luật nhưng lập nhiều công trước đó. Các đơn vị chờ bạn định đoạt.'],
      ['supply','Quân lương bị thiếu và thương nhân đòi tăng giá. Binh sĩ cần ăn trước khi nhận mệnh lệnh mới.'],
      ['supply','Vũ khí và áo giáp hư hao, thợ quân khí xin ngân khoản sửa chữa. Có người đề nghị dùng hàng rẻ kém chất lượng.'],
      ['patrol','Đường vận lương có tin cướp bóc, thương dân mong quân đội hộ tống nhưng biên phòng thiếu người.'],
      ['patrol','Một toán cướp đóng trại gần làng. Dân làng sợ giao chiến khiến nhà cửa bị đốt phá.'],
      ['scout','Thám báo gửi hai nguồn tin trái ngược về quân địch. Chọn sai hướng có thể làm tổn thất đội tiên phong.'],
      ['battle','Quân địch xuất hiện trước trận tuyến. Bạn phải chọn đánh nhanh, thủ chắc hay dùng nghi binh.'],
      ['defense','Thành lũy xuống cấp trước mùa mưa. Sửa gấp tốn nhiều quân lương và có thể làm chậm chiến dịch.'],
      ['border','Sứ giả từ bên kia biên giới đề nghị thương lượng. Một số tướng lĩnh cho rằng đó là bẫy.']
    ],
    chung: [
      ['decree','Một chiếu chỉ từ kinh thành đưa ra yêu cầu khó thực hiện. Phương thức tâu đối sẽ ảnh hưởng sự tin cậy của triều đình.'],
      ['faction','Lời gièm pha về bạn xuất hiện trong bản tấu của người khác. Quan lại đồng liêu chờ xem bạn ứng xử.'],
      ['appointment','Một quý nhân muốn tiến cử bạn nhưng đòi hỏi sự ủng hộ trong một việc còn nhiều tranh cãi.'],
      ['decree','Triều đình bàn điều chuyển và xét giáng thưởng quan viên. Hồ sơ cũ của bạn có thể được mở lại.']
    ]
  };

  const OFFICE_ACTIONS = {
    law: ['Điều tra kỹ, xử công minh','Nghiêm trị thật nhanh để răn đe','Nhận quà để xử theo phe có quyền','Mời nhân chứng mới và trì hoãn phán quyết'],
    tax: ['Giảm gánh thuế cho dân nghèo','Thu đủ và giữ sổ sách minh bạch','Thu vượt mức để lấy phần riêng','Đề xuất cải cách cách thu thuế'],
    audit: ['Mở cuộc kiểm toán công khai','Tự bù khoản thiếu trước hạn','Đổ tội cho thuộc hạ để giữ chức','Trình chứng cứ lên cấp trên'],
    disaster: ['Mở kho cứu tế ngay','Kêu gọi phú hộ góp lương','Chờ viện trợ, giữ ngân khố','Che giấu mức thiệt hại để giữ tiếng'],
    school: ['Cấp tiền mở trường','Mời người dân góp sức','Ưu tiên học trò thế gia','Dâng tấu xin học bổng triều đình'],
    appointment: ['Chọn người có thực tài','Giữ nguyên người cũ cho an toàn','Ưu ái người có thế lực','Thử việc công khai trước khi bổ nhiệm'],
    policy: ['Dâng tấu sửa đổi vì dân','Thi hành đúng chiếu chỉ','Lách lệnh để lấy lợi riêng','Đàm phán phương án dung hòa'],
    faction: ['Từ chối, giữ thanh liêm','Giao hảo để tạo thế lực','Ngầm bán tin lấy bạc','Thu thập bằng chứng về phe nhóm'],
    drill: ['Luyện binh nghiêm nhưng có nghỉ','Gia tăng thao luyện khắc nghiệt','Cho binh sĩ nghỉ để lấy lòng','Thi tài võ nghệ, chọn người giỏi'],
    discipline: ['Xét công tội công bằng','Trừng phạt nghiêm khắc trước quân','Bỏ qua vì quan hệ riêng','Điều tra kỹ trước khi định tội'],
    supply: ['Mua đủ lương và trang bị tốt','Tiết kiệm bằng nguồn cung địa phương','Ăn bớt quân nhu để tư lợi','Kiểm tra kho, truy kẻ gian'],
    patrol: ['Hộ tống dân và thương đoàn','Đánh thẳng vào ổ cướp','Giữ quân trong thành tránh tổn thất','Đặt mật thám theo dõi rồi bắt gọn'],
    scout: ['Cho trinh sát kiểm chứng','Tin nguồn tin nhanh nhất','Giấu tin xấu để giữ sĩ khí','Cử thêm đội thăm dò hai hướng'],
    battle: ['Tiến quân chủ động','Cố thủ bảo toàn lực lượng','Lui quân để tránh tổn thất','Dùng nghi binh và thám báo'],
    defense: ['Sửa thành với vật liệu tốt','Huy động quân dân cùng xây','Báo thành đã vững để giữ ngân quỹ','Kiểm tra công sự và ưu tiên chỗ yếu'],
    border: ['Thương lượng giữ hòa khí','Lập phòng tuyến đề phòng bất trắc','Đánh phủ đầu để lập quân công','Cử sứ giả thăm dò điều kiện'],
    decree: ['Thi hành, công khai trách nhiệm','Dâng sớ xin điều chỉnh','Nịnh bợ để lấy lòng cấp trên','Xin hội nghị quan viên đánh giá'],
  };

  const OFFICE_TITLES = {
    "van": [
      [
        "Mảnh ruộng bên bờ tre",
        "Túi bạc mất ở chợ huyện",
        "Sổ thuế bị tẩy xóa",
        "Công quỹ thiếu ba quan",
        "Cầu tre gãy mùa mưa",
        "Giếng làng khô cạn",
        "Lớp học bên đình",
        "Lý trưởng xin người nhà",
        "Lệnh cấm bán muối",
        "Bữa rượu của viên lại"
      ],
      [
        "Ruộng công bị lấn chiếm",
        "Tên trộm ẩn trong đoàn hát",
        "Thuế chợ phiên tăng vọt",
        "Hòm bạc niêm phong vỡ",
        "Đường đá trôi sau mưa",
        "Năm đói ở bốn thôn",
        "Lớp học thiếu thầy",
        "Đề bạt con trưởng làng",
        "Lệnh đóng bến chợ",
        "Món quà dưới đèn lồng"
      ],
      [
        "Bản đồ ruộng đất bị sửa",
        "Án mạng bên bến nước",
        "Thuế muối huyện lỵ",
        "Sổ kho lương giả",
        "Lũ cuốn cầu huyện",
        "Thương lúa cháy đồng",
        "Học đường đổ mái",
        "Lý trưởng bị tố tham",
        "Lệnh thu mua lúa khẩn",
        "Bữa tiệc của cường hào"
      ],
      [
        "Trang điền của hai họ lớn",
        "Kẻ vượt ngục châu thành",
        "Thuế vận tải đường sông",
        "Kho phủ thất thoát bạc",
        "Đê tả ngạn sạt lở",
        "Dân di cư vì hạn",
        "Khoa thi châu thất lạc",
        "Đề cử huyện quan mới",
        "Tranh cãi cấm muối",
        "Phong thư của đồng liêu"
      ],
      [
        "Vụ kiện ruộng ở ba châu",
        "Án oan kinh động phủ",
        "Thuế quan cửa ải",
        "Quỹ công bộ không khớp",
        "Dòng sông đổi dòng",
        "Mười kho lương trống",
        "Bảng thi bị đánh tráo",
        "Viên lại bán chức",
        "Bản tấu cải cách thuế",
        "Lời rủ rê của quan trên"
      ],
      [
        "Đại tranh chấp đất châu phủ",
        "Tử tù kêu oan trước phủ",
        "Thuế lụa toàn phủ",
        "Ngân khoản cứu tế bị rút",
        "Đê lớn vỡ trong đêm",
        "Hạn hán ba huyện",
        "Thí sinh vượt quyền",
        "Danh sách bổ nhiệm bí mật",
        "Cải cách điền tô",
        "Thư mật gửi triều"
      ],
      [
        "Đại án điền trang quan quý",
        "Vụ án làm chấn động kinh kỳ",
        "Thuế đường vận quốc gia",
        "Ngân khố châu phủ thất thoát",
        "Trận lụt sáu châu",
        "Đói kém vùng ven biển",
        "Khoa thi đình có nghi án",
        "Bổ nhiệm tuần phủ mới",
        "Sớ sửa luật điền địa",
        "Phe phái giữa triều"
      ],
      [
        "Án ruộng đất của thế gia",
        "Vụ xử oan hoàng thân",
        "Thuế muối cả nước",
        "Bạc công quỹ mất dấu",
        "Đại công trình trị thủy",
        "Nạn đói phương Bắc",
        "Đổi phép khoa cử",
        "Tranh ghế thượng thư",
        "Đề án biến pháp",
        "Bàn tay của quyền thần"
      ],
      [
        "Đại án hoàng điền",
        "Án phản loạn chấn động triều",
        "Thuế khóa khắp thiên hạ",
        "Ngân khố quốc gia thất thoát",
        "Đại hồng thủy ba miền",
        "Đại hạn ba vùng",
        "Khoa cử trong triều đình",
        "Đề cử tể tướng kế nhiệm",
        "Biến pháp chấn hưng",
        "Tấu chương tố quyền thần"
      ]
    ],
    "vo": [
      [
        "Buổi luyện binh đầu mùa",
        "Binh sĩ bỏ trực đêm",
        "Mười bao gạo thất lạc",
        "Giáo mác gãy trong kho",
        "Con đường buôn ngựa bị cướp",
        "Ổ sơn tặc sau đồi",
        "Dấu chân lạ ngoài trại",
        "Đụng độ ở bìa rừng",
        "Tường gỗ mục đầu đông",
        "Sứ giả qua cổng đồn"
      ],
      [
        "Thao trường mưa bụi",
        "Kẻ phá kỷ luật trại cửa ải",
        "Xe lương chưa tới",
        "Giáp sắt bị rỉ sét",
        "Thương đoàn cần hộ tống",
        "Tụ điểm giặc cỏ",
        "Hai thám mã mất tích",
        "Phục kích bên khe đá",
        "Trạm gác ven núi lở",
        "Lời hẹn đình chiến biên thùy"
      ],
      [
        "Cuộc duyệt binh huyện lỵ",
        "Binh lính đánh nhau trong trại",
        "Lương thảo huyện thiếu hụt",
        "Cung nỏ sai quy cách",
        "Tuần tra đường sông",
        "Sơn tặc chiếm cầu gỗ",
        "Mật báo trống đồng",
        "Đánh đồn hoang trong đêm",
        "Thành huyện cần gia cố",
        "Sứ thần dừng ở cửa thành"
      ],
      [
        "Luyện quân nơi châu phủ",
        "Quân luật sau trận thua",
        "Kho lương châu mất niêm phong",
        "Xưởng chế tạo binh khí gian lận",
        "Đoàn xe triều đình gặp nạn",
        "Giặc cỏ trên đèo mây",
        "Bản đồ đường hành quân sai",
        "Giao tranh ở bến sông",
        "Thành châu nứt tường",
        "Nghi án xâm nhập biên ải"
      ],
      [
        "Đại thao luyện năm mới",
        "Hiệu úy trái quân lệnh",
        "Lương khô mốc trong kho",
        "Kiếm giáo không đủ phát quân",
        "Hộ tống thuế muối",
        "Cướp biển vào cửa sông",
        "Tin địch qua đèo cát",
        "Trận đánh ở cửa ải",
        "Công sự sau lũ quét",
        "Đề nghị trao đổi tù binh"
      ],
      [
        "Duyệt quân trấn miền Đông",
        "Quân sĩ bất phục tướng mới",
        "Nguồn lương ba doanh",
        "Giáp trụ mua giá gấp ba",
        "Đường tiếp vận qua rừng",
        "Đàn ngựa bị sơn tặc cướp",
        "Thám báo bị bắt ở biên",
        "Trận vây thành bốn ngày",
        "Cửa thành phía Bắc suy yếu",
        "Hòa đàm trước mùa đông"
      ],
      [
        "Hội thao binh sáu châu",
        "Quan quân làm nhục dân",
        "Quân lương vùng biên bị chặn",
        "Hỏa khí thí nghiệm gặp sự cố",
        "Đường quân qua núi cao",
        "Đại quân tiễu phỉ",
        "Mật báo phản tướng",
        "Chiến dịch đồng bằng phía Bắc",
        "Pháo đài hai trăm năm",
        "Sứ bộ ngoại bang mang mật thư"
      ],
      [
        "Lệnh tổng duyệt tam quân",
        "Tướng lĩnh tranh quân công",
        "Ba kho quân nhu bị đốt",
        "Cấp phát chiến giáp cho đại quân",
        "Bảo vệ đoàn vận lương nghìn dặm",
        "Sơn tặc liên kết phản quân",
        "Tin mật trong điện quân cơ",
        "Đại chiến bên sông lớn",
        "Thành lũy biên giới khẩn cấp",
        "Lời mời đình chiến của địch quốc"
      ],
      [
        "Duyệt binh trước hoàng đế",
        "Đại tướng bất tuân chỉ",
        "Quân lương mười vạn quân",
        "Đổi mới trang bị toàn quân",
        "Hành lang tiếp viện đế quốc",
        "Khởi nghĩa tại ba trấn",
        "Mật báo đảo chính",
        "Quyết chiến định quốc vận",
        "Phòng tuyến biên cương nghìn dặm",
        "Hòa ước dưới điện vàng"
      ]
    ],
    "chung": [
      [
        "Thư triệu vào phủ huyện",
        "Lời gièm sau buổi chầu",
        "Quý nhân bên trà quán",
        "Lệnh đổi nơi nhậm chức"
      ],
      [
        "Chiếu chỉ duyệt sổ hộ",
        "Đồng liêu tố cáo nặc danh",
        "Cầu nối của thân vương",
        "Danh sách điều chuyển quan lại"
      ],
      [
        "Thư khen giữa huyện đường",
        "Quan trên bị tố tham nhũng",
        "Lời hứa từ một đại thần",
        "Quyết định chuyển sang huyện xa"
      ],
      [
        "Sắc phong từ châu phủ",
        "Vụ vu oan trong thư lại",
        "Thư tiến cử của học sĩ",
        "Lệnh luân chuyển giữa hai châu"
      ],
      [
        "Chiếu lệnh dâng công trạng",
        "Quyền thần muốn kết minh",
        "Khúc mắc chuyện tiến cử",
        "Vụ xét giáng phẩm đầu xuân"
      ],
      [
        "Sớ mật về dân sinh",
        "Đại thần gọi vào phủ",
        "Lời hứa nơi hành lang triều",
        "Điều chuyển đến phủ khó trị"
      ],
      [
        "Hoàng đế hỏi về chính tích",
        "Thư tố của phe đối địch",
        "Đề nghị đứng về một phe",
        "Lệnh trấn nhậm phương xa"
      ],
      [
        "Mật chỉ trong đêm",
        "Cuộc điều tra phe phái",
        "Bàn định nhân sự triều đình",
        "Án cũ trước kỳ xét phẩm"
      ],
      [
        "Chiếu chỉ chấn chỉnh bách quan",
        "Đối thủ dâng sớ hạch tội",
        "Người kế vị muốn tạo thế lực",
        "Đại nghị việc giáng thưởng"
      ]
    ]
  };
  const OFFICE_RANK_STAKES = [
    'Ở cấp thấp, một quyết định nhỏ vẫn có thể đổi vận mệnh cả gia đình.',
    'Quan trên đang để ý đến biểu hiện của bạn trước kỳ xét công.',
    'Người dân bắt đầu biết đến danh tiếng của vị quan mới nhậm chức.',
    'Các châu huyện liên quan khiến hậu quả không còn giới hạn một nơi.',
    'Một quyết định sẽ lan tới nhiều phủ và ảnh hưởng tiền đồ chính trị.',
    'Quân dân nhiều địa phương cùng chờ mệnh lệnh của bạn.',
    'Triều thần bắt đầu chia phe xoay quanh bản tấu này.',
    'Mỗi cách xử lý có thể gây biến động đến nhiều lộ, nhiều châu.',
    'Hoàng đế quan tâm trực tiếp, sai lầm có thể lưu trong sử sách.'
  ];
  const OFFICE_EVENTS = [];
  for (let rankIndex = 0; rankIndex < 9; rankIndex++) {
    for (const path of ['van','vo','chung']) {
      OFFICE_TITLES[path][rankIndex].forEach((title, topicIndex) => {
        const [kind, premise] = OFFICE_TOPICS[path][topicIndex];
        const context = OFFICE_GRADE_CONTEXTS[rankIndex];
        const place = context[path === 'van' ? 0 : path === 'vo' ? 1 : 2];
        OFFICE_EVENTS.push({
          id: 'oq-' + path + '-' + (9-rankIndex) + '-' + (topicIndex + 1),
          path, grade: 9 - rankIndex, rankIndex, kind, title,
          severity: Math.min(5, 1 + Math.floor(rankIndex / 2)),
          desc: 'Tại ' + place + ', xảy ra chuyện “' + title + '”. ' + premise +
            ' Những người chịu ảnh hưởng gồm ' + context[3] + '. ' + OFFICE_RANK_STAKES[rankIndex]
        });
      });
    }
  }
  if (OFFICE_EVENTS.length !== 216) throw new Error('Dữ liệu quan trường không đủ 216 sự kiện');
  const OFFICE_STYLES = {
    law:['humane','strict','corrupt','investigate'],
    tax:['humane','strict','corrupt','reform'],
    audit:['investigate','funded','corrupt','loyal'],
    disaster:['humane','funded','passive','corrupt'],
    school:['funded','humane','corrupt','reform'],
    appointment:['humane','loyal','corrupt','investigate'],
    policy:['reform','loyal','corrupt','diplomatic'],
    faction:['humane','diplomatic','corrupt','investigate'],
    drill:['funded','strict','passive','investigate'],
    discipline:['humane','strict','corrupt','investigate'],
    supply:['funded','humane','corrupt','investigate'],
    patrol:['humane','aggressive','defensive','scout'],
    scout:['scout','aggressive','corrupt','investigate'],
    battle:['aggressive','defensive','passive','scout'],
    defense:['funded','humane','corrupt','investigate'],
    border:['diplomatic','defensive','aggressive','scout'],
    decree:['loyal','reform','corrupt','diplomatic']
  };
  const OFFICE_STYLE_EFFECTS = {
    humane:{money:-180,merit:3,glory:2,integrity:2.5,trust:0.4,morale:2,vir:1.0,fam:0.5},
    strict:{money:0,merit:1.7,glory:2,integrity:-0.5,trust:1,morale:-1,fam:0.2},
    corrupt:{money:550,merit:-2,glory:-1,integrity:-5,trust:-3,morale:-2,vir:-2,scandals:1},
    investigate:{money:-100,merit:2,glory:1.8,integrity:1.2,trust:1,martial:0.3,int:0.5},
    passive:{money:0,merit:-1.8,glory:-1.8,trust:-1.5,morale:-1.5},
    funded:{money:-260,merit:2.5,glory:2.5,integrity:1,trust:0.5,morale:2,supplies:3},
    diplomatic:{money:-80,merit:1.8,glory:1.5,integrity:1,trust:2,morale:1},
    aggressive:{money:-180,glory:4,merit:0.5,trust:0.8,morale:1.5,supplies:-4,martial:0.4},
    defensive:{money:-110,glory:1.8,merit:1,integrity:0.5,morale:1.2,supplies:-2},
    scout:{money:-120,glory:2.5,merit:1.5,trust:0.8,martial:0.6,supplies:-1,int:0.3},
    reform:{money:-160,merit:3.5,integrity:1.8,trust:0.6,int:0.6},
    loyal:{money:0,merit:1,glory:1,integrity:0.2,trust:2.2}
  };
export {OFFICE_EVENTS,OFFICE_ACTIONS};
export function initOfficeQuarter(s){Object.assign(s.edu,{quarterVersion:1,score:{},cuAt:null,hoiAt:null,voLevel:0,voTop:false,dinhRank:null});Object.assign(s.office,{quarterVersion:1,retired:false,seen:[],history:[],examined:0,event:null});return s;}
export function validOfficeQuarter(s){if(!validOfficeExtension(s))return false;try{let e=s.edu,o=s.office,num=x=>Number.isFinite(x)&&x>=0&&x<1e12,ids=new Set(OFFICE_EVENTS.map(x=>x.id));return e?.quarterVersion===1&&o?.quarterVersion===1&&e.score&&typeof e.score==='object'&&!Array.isArray(e.score)&&Object.values(e.score).every(x=>num(x)&&x<=9)&&[e.cuAt,e.hoiAt].every(x=>x===null||num(x)&&x<=nowMonths(s))&&(e.level<2||num(e.cuAt)&&Number.isFinite(e.score.huong)&&e.score.huong>=5)&&(e.level<3||num(e.hoiAt)&&Number.isFinite(e.score.hoi)&&e.score.hoi>=3)&&Number.isInteger(e.voLevel)&&e.voLevel>=0&&e.voLevel<=2&&typeof e.voTop==='boolean'&&typeof o.retired==='boolean'&&Number.isInteger(o.examined)&&o.examined>=0&&Array.isArray(o.history)&&o.history.length<=100&&o.history.every(h=>h&&typeof h.id==='string'&&h.id.length<=100&&typeof h.title==='string'&&typeof h.option==='string'&&num(h.age)&&typeof h.success==='boolean'&&['van','vo'].includes(h.path)&&Number.isFinite(h.meritDelta)&&Number.isFinite(h.integrityDelta))&&Array.isArray(o.seen)&&o.seen.every(id=>ids.has(id))&&(o.event===null||OFFICE_EVENTS.some(x=>x.id===o.event&&x.rankIndex===o.rank&&(x.path===o.path||x.path==='chung')))&&(!s.siTu||['loan','hb','banUntil','pen','bully'].every(k=>s.siTu[k]===undefined||num(s.siTu[k])));}catch{return false;}}

export function manualContext(s,write=()=>{},rng=globalThis.Math.random,ui=null){
 const Math=Object.create(globalThis.Math);Math.random=rng;
 const aliases={officePath:['office','path'],rankIdx:['office','rank'],khoaTop:['edu','top'],khoaScore:['edu','score'],cuNhanAt:['edu','cuAt'],hoiPassedAt:['edu','hoiAt'],dinhAppoint:['edu','appoint'],dinhRank:['edu','dinhRank'],voLevel:['edu','voLevel'],voTop:['edu','voTop']};
 const state=new Proxy(s,{get(o,k){if(k==='studyPath')return o.edu.school||o.edu.level>0?'truong':null;if(k==='eduLevel')return [0,2,3,3,4][o.edu.level];if(k==='hoiPassed')return o.edu.level>=3;let a=aliases[k];return a?o[a[0]][a[1]]:o[k];},set(o,k,v){if(k==='eduLevel'){o.edu.level=({0:0,1:0,2:1,3:2,4:4})[v];return true;}if(k==='hoiPassed'){if(v)o.edu.level=3;return true;}let a=aliases[k];if(a)o[a[0]][a[1]]=v;else o[k]=v;return true;}});
 const addLog=(text,type)=>write(s,text,type),addStat=(key,val)=>s[key]=Math.round(Math.max(0,Math.min(100,s[key]+val))*10)/10;
   function formatMoney(van) {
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
 const homeOf=()=>s.home.dist||'huyen';
 const renderUI=()=>ui?.changed?.();
 const saveGame=()=>ui?.save?.();
 const showModal=(...args)=>ui?.showModal?.(...args);
 const $id=id=>document.getElementById(id);
 const mg=ui?.mg||{raf:null,key:null};
   function mgStop() { if (mg.raf) cancelAnimationFrame(mg.raf); mg.raf = null; mg.key = null; }
   function mgBind(btn, fn, guard = 500) {
    const t = performance.now(), g = () => { if (performance.now() - t > guard) fn(); };
    btn.onclick = g; mg.key = g;
  }
 const quizTime=ex=>ex.baseTime+(state.int>=75?2:0);
   const siTuEligible = () => !!state && state.age >= 15 && !state.officePath &&
    ((!state.career && state.studyPath === 'truong') || (state.career === 'si' && !(state.office && state.office.legacy)));
 const unlockEnding=(title,desc)=>{s.edu.tamNguyen={title,desc};let e=ENDINGS.find(e=>e.title===title);if(e&&!e.unavailable&&!s.achievements.some(x=>x.id===e.id)){s.achievements.push({id:e.id,title:e.title,rule:e.rule});addLog('✦ Họa quyển mở: '+e.title);}};
 const mgOutcome=(title,detail,reward,text,type)=>{if(ui?.applied)return;if(ui)ui.applied=true;s.edu.lastResult={title,detail,reward};addLog(text,type);ui?.outcome?.(title,detail,reward);};
   const EXAMS = {
    khao: { name: 'Kỳ Khảo Hạch Đồng Sinh', icon: '✏️', type: 'quiz', pool: () => KHAO, baseTime: 5, elimAt: [30, 60], label: 'Điền chữ còn thiếu', big: true, right: 'Đúng rồi!',
      intro: 'Thầy khảo đọc 5 câu thành ngữ, tục ngữ còn khuyết một chữ. Chọn chữ đúng để điền vào chỗ trống.',
      tiers: '5 câu đúng: <b>Đỗ đầu</b> · 3–4 câu: <b>Đỗ Sơ Khảo</b> · từ 2 câu trở xuống: trượt.' },
    huong: { name: 'Thi Hương', icon: '📜', type: 'vansach',
      intro: 'Quan trường ra 3 đề văn sách về việc trị nước. Mỗi đề có 4 kế sách nghe đều có lý, được chấm 0–3 điểm theo lòng dân, quốc khố và cái lợi lâu dài. Mỗi đề chỉ có 15 giây, hết giờ chưa chọn là bỏ trắng (0 điểm).',
      tiers: () => '9/9 điểm: <b>Giải Nguyên</b> · 5–8: <b>Cử Nhân</b> · 3–4: <b>Tú Tài</b> (chưa được thi Hội) · dưới 3: trượt. Điểm Cử Nhân được mang vào Thi Đình.' },
    hoi: { name: 'Thi Hội', icon: '📚', type: 'puzzle',
      intro: 'Trường thi ở kinh thành phát cho mỗi sĩ tử một bức tranh đã cắt thành 16 mảnh và xáo trộn. Bấm hai mảnh để đổi chỗ, ghép lại cho đúng tranh mẫu trước khi hết giờ.',
      tiers: () => { const z = pzTime(); return `Thời gian: 45 giây + 2 giây mỗi điểm Thi Hương (${z.h} điểm) = <b>${z.t} giây</b>. Ghép xong cả tranh: <b>5 điểm</b>, còn dư từ 15 giây là <b>Hội Nguyên</b> · chưa ghép xong khi thu quyển: cứ 3 mảnh đúng chỗ được 1 điểm · từ 3 điểm: <b>Trúng cách</b>, được vào Thi Đình · dưới 3: trượt. Điểm Thi Hội được mang vào Thi Đình.`; } },
    dinh: { name: 'Thi Đình', icon: '🏯', type: 'noitu',
      intro: 'Hoàng thượng ngự điện ra chữ cho sĩ tử nối từ. Ngài nói một từ hai tiếng, khanh gõ từ mới bắt đầu bằng tiếng cuối (ví dụ «học trò» → «trò chuyện»), Enter để nộp; gõ có dấu hay không dấu đều được. Mỗi lượt 15 giây, tối đa 15 lượt. 6 từ đầu để khởi động, từ thứ 7 trở đi mỗi từ +2 điểm. Hết giờ chưa có từ: trừ 1 điểm vào số điểm đã tích lũy; nhỡ 2 lần là bị thu quyển. Có thể nộp quyển sớm. Thi Đình không đánh trượt.',
      tiers: () => { const b = ntBase(); return `Điểm mang vào: Thi Hương ${b.h} + Thi Hội ${b.o} = <b>${b.h + b.o}</b>. Tổng từ 23: <b>Trạng Nguyên</b> (bổ Ngũ Phẩm) · 19–22: <b>Bảng Nhãn</b> · 18: <b>Thám Hoa</b> · 16–17: <b>Hoàng Giáp</b> (bổ Thất Phẩm) · dưới 16: <b>Đồng Tiến Sĩ</b> (bổ Cửu Phẩm).`; } },
    vohuong: { name: 'Thi Hương võ', icon: '🏹', type: 'vo',
      intro: 'Ba vòng thi, mỗi vòng 0–3 điểm: cử tạ (nhấn liên tục), bắn cung (bắn đúng lúc), giao đấu (đỡ chiêu). Nhấn nút hoặc phím cách.',
      tiers: 'Từ 6/9 điểm: <b>Võ Cử Nhân</b>, mở nhánh Võ Quan · 9/9: đỗ đầu · bị đánh bại ở vòng giao đấu: −3 Sinh Mệnh.' },
    vohoi: { name: 'Thi Hội võ', icon: '🏹', type: 'vo',
      intro: 'Ba vòng như Thi Hương võ nhưng tạ nặng hơn, bia và đối thủ nhanh hơn, vùng đỡ hẹp hơn.',
      tiers: 'Từ 7/9 điểm: <b>Võ Tiến Sĩ</b> (bổ Thất Phẩm Võ Quan) · 9/9: đỗ đầu (bổ Ngũ Phẩm) · bị đánh bại: −3 Sinh Mệnh.' }
  };
   const mgShuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mgRnd = (a, b) => a + Math.random() * (b - a);
   const VANSACH_RAW = [["Năm nay lũ lớn ở trấn Sơn Nam, đê vỡ ba nơi, dân mất mùa. Khanh có kế gì?", ["Mở kho cứu đói, rồi thuê dân đắp đê lúc nông nhàn", "Miễn thuế ba năm cho vùng lũ để dân tự gượng dậy", "Điều ngay quân lính về đắp đê gấp trước khi nước rút", "Bắt quan đê điều đền tội, lấy gia sản đắp lại đê"], "Cứu cái đói trước mắt, giữ con đê lâu dài mà không lỡ mùa. Miễn thuế thì dân vui nhưng đê vẫn hở; phạt quan thì hả giận mà đê không tự lành."], ["Vùng biên ải phía bắc có giặc cướp quấy nhiễu, dân bỏ làng mà chạy. Khanh tính sao?", ["Lập đồn điền: lính vừa canh giữ vừa cày cấy", "Đem vàng bạc chiêu an, phong chức cho thủ lĩnh giặc", "Phát đại binh đánh thẳng sào huyệt cho dứt hẳn", "Đưa dân vào sâu nội địa cho đến khi biên yên"], "Quân tự nuôi quân, đất không bỏ trống, dân yên tâm về làng. Chiêu an chỉ yên vài năm; đại binh tốn kém; rút dân là bỏ đất tổ tiên."], ["Quan lại các trấn tham nhũng, đơn kiện của dân ứ đọng nhiều năm. Khanh có cách gì?", ["Cử Ngự sử đi tuần, thưởng quan liêm, phạt kẻ tham", "Đặt trống Đăng Văn trước cửa khuyết cho dân kêu oan", "Tăng bổng lộc để quan không còn cớ ăn của dân", "Thay toàn bộ quan các trấn bằng người mới trong sạch"], "Có giám sát, có thưởng phạt thì quan tự giữ mình. Trống kêu oan tốt nhưng dân xa khó tới; tăng bổng lộc chưa chắc dừng lòng tham; thay hết thì người mới chưa quen việc."], ["Học trò nghèo khắp nơi không có tiền theo học, nhân tài bị bỏ sót. Khanh nghĩ sao?", ["Mở trường ở phủ huyện, cấp học điền nuôi thầy trò", "Ban thưởng nhà giàu nào mở trường tư dạy trẻ nghèo", "Cấp tiền ăn ở cho học trò nghèo lên kinh dự thi", "Mở rộng Quốc Tử Giám để nhận thật nhiều học trò"], "Trường gần dân, có ruộng nuôi lâu dài, nhân tài mọc lên từ gốc. Trường tư phụ thuộc lòng nhà giàu; tiền thi chỉ giúp người đã học được; Quốc Tử Giám xa dân quê."], ["Hạn hán kéo dài ba tháng, ruộng nứt nẻ, giếng làng cạn. Khanh tính kế gì?", ["Đào kênh dẫn nước sông, trả công dân bằng gạo kho", "Phát giống lúa ngắn ngày để dân gieo lại khi có mưa", "Cho dân vay thóc kho, mùa sau trả không lấy lãi", "Lập đàn cầu mưa cho yên lòng dân, đợi trời thương"], "Kênh dẫn nước cứu được cả vụ này lẫn những mùa hạn sau, dân có công có gạo. Giống ngắn ngày và cho vay đều tốt nhưng chỉ chờ trời; cầu mưa không làm ra nước."], ["Châu chấu bay đến phá lúa khắp ba huyện, dân hoảng sợ. Khanh có kế gì?", ["Treo thưởng thóc theo số châu chấu bắt, đốt lửa dụ diệt", "Cho gặt sớm phần lúa còn xanh, cứu được phần nào hay phần đó", "Miễn thuế vụ này cho các làng bị châu chấu phá hại", "Lập lễ tế trời đất lớn xin xua đuổi nạn sâu bọ"], "Thưởng theo số bắt được khiến cả làng cùng ra tay, diệt tận gốc nạn châu chấu. Gặt non chỉ cứu chút ít; miễn thuế đỡ dân nhưng châu chấu vẫn lan."], ["Dịch bệnh lan trong phủ thành, mỗi ngày vài chục người chết. Khanh xử trí ra sao?", ["Lập trại riêng cho người bệnh, chôn người chết xa nguồn nước", "Mời danh y khắp nơi về kinh cùng bàn phương thuốc chữa trị", "Phát gạo cho nhà có người bệnh để họ yên tâm ở nhà", "Đóng cửa thành, cấm ra vào cho đến khi dịch tắt hẳn"], "Tách người bệnh, giữ sạch nguồn nước thì dịch không lan, người bệnh có chỗ chữa. Đóng thành làm cả thành đói; chờ danh y thì chậm; ở nhà thì lây cả nhà."], ["Dịch lở mồm long móng làm trâu bò các làng chết hàng loạt, mùa cày sắp tới. Khanh tính sao?", ["Cách ly đàn bệnh, chôn sâu xác, mượn trâu khỏe trấn khác", "Bỏ tiền kho mua trâu bò mới phát ngay cho các làng", "Hoãn mùa cày một tháng chờ cho dịch bệnh qua đi", "Cho dân dùng sức người kéo cày thay trâu trong vụ này"], "Chặn dịch lan và có trâu cày kịp vụ. Mua trâu mới tốn kém mà dịch vẫn còn; người kéo cày quá sức; hoãn vụ thì lỡ mùa nước."], ["Gạo trong kinh thành tăng giá gấp ba, nghe đồn nhà buôn lớn tích trữ. Khanh có cách gì?", ["Mở kho bán gạo giá bình ổn, tra xét kho các nhà buôn", "Miễn thuế cho thuyền buôn chở gạo từ các trấn khác về", "Định giá trần, nhà buôn nào bán cao hơn thì bị phạt", "Tịch thu toàn bộ gạo tích trữ đem chia đều cho dân"], "Gạo kho kéo giá xuống ngay, tra xét thì kẻ đầu cơ không dám tái phạm. Định giá trần khiến gạo trốn khỏi chợ; tịch thu làm thương nhân sợ; miễn thuế thì chậm."], ["Tiền đồng giả tràn lan ở các chợ, dân buôn bán thiệt hại. Khanh xử lý thế nào?", ["Đúc tiền mới khó làm giả, đổi tiền cũ tại quan, truy lò lậu", "Treo thưởng thật lớn cho ai tố giác lò đúc tiền giả", "Cho dân được quyền từ chối tiền nghi giả khi mua bán", "Cấm tiền đồng, buộc buôn bán bằng bạc nén cho chắc chắn"], "Vừa trị gốc là lò đúc, vừa thay đồng tiền khó làm giả. Treo thưởng giúp tìm kẻ gian nhưng tiền giả vẫn trôi nổi; cấm tiền đồng làm khổ dân nghèo."], ["Dân vùng biển than thuế muối quá nặng, nhiều nhà bỏ nghề làm muối. Khanh nghĩ sao?", ["Giảm thuế muối, bù bằng thuế thuyền buôn muối đường dài", "Giữ mức thuế cũ nhưng cho dân nộp bằng muối thay tiền", "Triều đình thu mua toàn bộ muối với giá cố định hằng năm", "Bãi bỏ hẳn thuế muối ba năm cho dân làm muối thở"], "Người làm muối sống được, quốc khố vẫn có nguồn thu từ người buôn lãi lớn. Nộp bằng muối chỉ đổi hình thức; thu mua hết dễ sinh nhũng nhiễu; bãi thuế làm hụt quốc khố."], ["Ruộng công của làng bị cường hào chiếm làm của riêng, dân nghèo không có đất. Khanh có cách gì?", ["Đo đạc lại, lập địa bạ, trả ruộng công về cho làng chia", "Cho dân nghèo khai hoang đất mới bù cho ruộng đã mất", "Để quan huyện tự phân xử từng vụ khi có dân đến kiện", "Bắt cường hào nộp tô ruộng công cho làng hằng năm"], "Có sổ sách rõ ràng thì ruộng công không thể bị chiếm lại. Thu tô là công nhận chuyện đã chiếm; khai hoang là đẩy dân đi; xử từng vụ thì chậm và dễ bị mua chuộc."], ["Nhiều dân nghèo bỏ làng lên núi đốt rừng làm rẫy, làng xóm vắng người. Khanh tính sao?", ["Chia ruộng hoang cho người ở lại, cho vay giống, giảm thuế", "Lập làng mới ngay chân núi, cấp giống cho những người đã bỏ đi", "Cấm đốt rừng làm rẫy, ai lên núi thì bắt về làng cũ", "Để mặc dân tự tìm đường sống, rừng núi còn rộng"], "Trị cái gốc là dân không sống nổi ở làng. Cấm đoán thì dân lén đi; lập làng chân núi tốt nhưng làng cũ vẫn trống; để mặc thì rừng mất dần."], ["Rừng đầu nguồn bị chặt trụi, mùa mưa lũ quét xuống các làng dưới xuôi. Khanh nghĩ sao?", ["Cấm chặt rừng đầu nguồn, giao làng giữ, thưởng làng trồng", "Đắp thêm đê thật cao ngăn lũ cho các làng dưới xuôi", "Dời các làng hay bị lũ quét lên chỗ đất cao, cấp đất làm nhà", "Đánh thuế thật nặng lên gỗ chặt từ rừng đầu nguồn"], "Giữ rừng là giữ nước tận gốc, làng giữ rừng thì rừng có chủ. Đắp đê và dời làng chỉ né hậu quả; đánh thuế thì kẻ giàu vẫn chặt."], ["Hải tặc cướp thuyền buôn ngoài cửa biển, thương nhân không dám ra khơi. Khanh có kế gì?", ["Lập thủy binh tuần tra, thuyền buôn đi theo đoàn hộ tống", "Treo thưởng lớn cho dân chài báo tin sào huyệt hải tặc ngoài đảo", "Đem tiền chiêu an, cho hải tặc vào làm lính thủy", "Tạm đóng cửa biển cho đến khi dẹp yên được hải tặc"], "Có thủy binh và đi theo đoàn thì buôn bán được ngay mà hải tặc khó ra tay. Báo tin tốt nhưng chưa có quân; chiêu an dễ phản; đóng cửa biển là tự bóp nghẹt giao thương."], ["Thương nhân nước ngoài xin mở một cảng buôn bán lâu dài. Khanh nghĩ sao?", ["Mở một cảng có quan coi giữ, thuế rõ, giới hạn chỗ ở", "Chỉ cho buôn mỗi năm một mùa gió rồi phải rời đi", "Cho buôn tự do khắp các cửa biển để thu nhiều thuế", "Từ chối hẳn để giữ yên bờ cõi, tránh sinh chuyện lạ"], "Có lợi thuế, có hàng lạ, mà vẫn giữ được trật tự. Tự do khắp nơi thì khó quản; mỗi năm một mùa thì ít lợi; từ chối là mất mối giao thương."], ["Sứ thần nước láng giềng đòi tăng lễ vật cống nạp gấp đôi. Khanh ứng đối thế nào?", ["Tiếp đãi chu đáo, giữ lễ cũ, cử sứ giỏi sang thương thuyết", "Tăng lễ vật thêm một phần nhỏ để giữ hòa khí hai nước", "Đáp ứng đủ lễ vật họ đòi để tránh họa binh đao", "Cự tuyệt thẳng thừng để tỏ rõ khí phách nước ta"], "Giữ được thể diện và hòa khí mà không mở lệ đòi hỏi. Nhượng một phần hay đáp ứng đủ đều mở đường cho lần đòi sau; cự tuyệt thẳng dễ sinh binh đao."], ["Quân ta bắt được năm trăm tù binh giặc sau trận thắng. Khanh xử trí thế nào?", ["Tha cho về, cấp lương ăn đường, chỉ giữ lại tướng giặc", "Đổi tù binh lấy người của ta đang bị giặc bắt giữ", "Cho tù binh khai hoang đất biên, xong việc thì tha", "Giữ lại làm lính phục dịch lâu dài ở các trấn biên"], "Lòng nhân khiến giặc nể phục, giữ tướng để làm điều kiện hòa. Đổi tù là thực tế nhưng chưa thu được lòng người; bắt làm lâu ngày dễ sinh loạn."], ["Tướng trấn biên lập công lớn, nay xin thêm hai vạn quân. Khanh nghĩ sao?", ["Thưởng công hậu, cấp thêm ít quân, cử quan văn coi lương", "Triệu tướng về kinh phong tước cao, cử tướng khác thay", "Từ chối vì quốc khố hiện không đủ sức nuôi thêm quân", "Cấp đủ hai vạn quân như xin để tỏ lòng tin tưởng"], "Ghi nhận công lao mà vẫn giữ binh quyền trong tay triều đình. Cấp đủ quân dễ sinh thế lực riêng; triệu về giữa lúc biên ải cần người là mạo hiểm."], ["Lính các trấn đào ngũ nhiều vì lương phát chậm ba tháng. Khanh tính sao?", ["Phát ngay lương nợ, trị quan coi lương, lập lệ phát đúng kỳ", "Ân xá cho lính đào ngũ quay về đơn vị cũ không bị phạt", "Cho lính về quê cày cấy, khi có việc mới gọi ra", "Bắt lính đào ngũ trị tội thật nặng để làm gương"], "Trị cái gốc là lương chậm và kẻ làm chậm. Ân xá tốt nhưng gốc vẫn còn; trị tội lính khi lỗi ở quan là bất công; giải tán thì mất quân."], ["Kho lương quân ở trấn biên bị ẩm mốc, mất gần một nửa. Khanh xử trí ra sao?", ["Sửa kho cao ráo, bán thóc cũ mua thóc mới, phạt người coi", "Mua bù ngay số lương đã mất cho quân đủ ăn mùa này", "Phạt nặng quan coi kho để răn đe các kho nơi khác", "Chuyển kho lương về gần kinh thành cho dễ trông coi, khỏi thất thoát"], "Giải quyết cả kho, cả cách giữ thóc lẫn người chịu trách nhiệm. Mua bù chỉ lấp chỗ hỏng; kho xa biên thì quân thiếu lương; chỉ phạt thì kho vẫn ẩm."], ["Đường trạm dịch hư hỏng, công văn từ biên ải về kinh chậm cả tháng. Khanh có kế gì?", ["Sửa đường, đặt trạm ngựa cách đều một ngày đường", "Tăng gấp đôi số lính chạy công văn ở mỗi trạm", "Nuôi chim bồ câu để đưa những tin cấp báo về kinh", "Cho quan trấn biên toàn quyền tự quyết mọi việc"], "Đường tốt, trạm đều thì việc nào cũng nhanh. Thêm lính mà đường xấu vẫn chậm; bồ câu chỉ cho tin ngắn; tự quyết mọi việc thì triều đình mất tai mắt."], ["Cây cầu lớn qua sông bị lũ cuốn, hai bờ chợ búa bị chia cắt. Khanh tính sao?", ["Lập bến đò tạm miễn phí, rồi góp tiền chung xây cầu đá", "Xây ngay cầu gỗ mới cho hai bờ sớm thông thương", "Cho nhà giàu bỏ tiền xây cầu rồi thu phí người qua", "Dời hẳn chợ sang một bờ cho tiện việc buôn bán"], "Dân qua lại được ngay, cầu đá bền về lâu dài, tiền chia đều nên không gánh nặng. Cầu gỗ lại hỏng mùa lũ sau; thu phí làm khổ dân nghèo; dời chợ làm một bờ thiệt."], ["Dân bốn phương đổ về kinh thành, nhà cửa chen chúc, giá thuê tăng vọt. Khanh nghĩ sao?", ["Mở phường mới ngoài thành, đắp đường, đặt chợ và giếng", "Định giá thuê nhà trong thành cho dân nghèo dễ thở", "Cấm người nơi khác lên kinh nếu không có việc chính đáng", "Dỡ bớt nhà lụp xụp trong thành để chỉnh trang phố"], "Thêm chỗ ở mà kinh thành vẫn lớn mạnh. Cấm đoán thì người vẫn lén lên; định giá thì chủ nhà thôi cho thuê; dỡ nhà là đẩy dân nghèo ra đường."], ["Đám cháy lớn thiêu rụi hai phường buôn bán trong kinh thành. Khanh xử trí ra sao?", ["Cứu trợ người mất nhà, lập lại phố có lối thoát và bể nước", "Cho vay tiền không lãi để dân dựng lại nhà cửa như cũ cho nhanh", "Cấm dựng nhà tranh mái lá trong kinh thành từ nay", "Truy tìm kẻ gây cháy để trị tội thật nặng làm gương"], "Giúp dân trước mắt và làm phố an toàn về sau. Dựng lại như cũ thì lại cháy; cấm nhà tranh làm khổ người nghèo; truy kẻ gây cháy không làm lại được nhà."], ["Trộm cướp hoành hành ban đêm ở kinh thành, dân không dám ra đường. Khanh tính sao?", ["Lập đội tuần mỗi phường, thắp đèn ngõ, thưởng bắt trộm", "Cho các nhà giàu tự thuê người canh giữ khu phố mình", "Xử thật nặng vài kẻ trộm bắt được để làm gương", "Ban lệnh giới nghiêm từ chập tối cho đến sáng"], "Có người canh, có đèn, có thưởng thì trộm khó hoạt động. Giới nghiêm làm chết việc buôn bán; xử nặng mà không có người canh thì vẫn mất trộm; thuê canh riêng bỏ rơi nhà nghèo."], ["Một nông dân nghèo bị kết án vì kiện nhà giàu, dân làng kêu oan. Khanh làm gì?", ["Cử quan khác về xét lại vụ án, nghe đủ nhân chứng hai bên", "Bắt nhà giàu đền bù cho người nông dân bị kết án", "Tha bổng người nông dân ngay để yên lòng dân làng, tránh sinh loạn", "Giữ nguyên án để giữ uy nghiêm của pháp luật"], "Xét lại công tâm thì đúng sai rõ ràng, dân và nhà giàu đều phục. Tha ngay hay bắt đền đều là xử theo cảm tình; giữ án sai thì luật mất lòng tin."], ["Ngục thất các trấn quá tải, phạm nhân ốm chết vì chật chội. Khanh có cách gì?", ["Xử nhanh án tồn, cho tội nhẹ lao dịch chuộc tội thay giam", "Xây thêm nhà ngục rộng rãi, thoáng mát ở mỗi trấn cho phạm nhân", "Đại xá phạm nhân nhân dịp lễ lớn của triều đình", "Chuyển bớt phạm nhân lên biên ải làm khổ sai"], "Bớt người phải giam mà công việc ích nước vẫn có người làm. Xây ngục tốn kém; đại xá thả cả kẻ nguy hiểm; đày biên thêm khổ."], ["Luật cũ phạt chặt tay kẻ trộm vặt, dân thấy quá nặng. Khanh nghĩ sao?", ["Đổi thành lao dịch, bồi thường gấp đôi, tái phạm xử nặng", "Giao cho làng tự xử kẻ trộm theo hương ước của làng", "Bỏ hẳn hình phạt, chỉ bắt kẻ trộm trả lại đồ đã lấy", "Giữ luật cũ vì có tác dụng răn đe rất mạnh"], "Phạt vừa tội, có bồi thường, lại cho người lầm lỡ sửa mình. Luật quá nặng làm dân oán; làng xử thì mỗi nơi một kiểu; chỉ trả đồ thì không răn được ai."], ["Quan địa phương khai thiếu số đinh trong sổ để bớt phần thuế phải nộp. Khanh xử trí ra sao?", ["Kiểm lại sổ đinh từng làng, phạt quan gian, thưởng làng ngay", "Giao thuế khoán cố định cho mỗi huyện, khỏi cần sổ đinh", "Tăng thuế các huyện để bù vào phần bị khai thiếu", "Bỏ qua vì phần thiếu hụt nhỏ, không đáng truy cứu"], "Sổ đúng thì thuế công bằng, quan không dám gian dối. Thuế khoán bất công giữa làng to làng nhỏ; tăng thuế bắt người ngay gánh thay kẻ gian."], ["Sổ hộ tịch đã ba mươi năm chưa làm lại, nhiều người chết vẫn bị tính thuế. Khanh tính sao?", ["Lập lại sổ hộ tịch cả nước, từ nay năm năm sửa một lần", "Cho dân tự đến quan khai báo người chết để xóa tên", "Miễn thuế cho người trên sáu mươi tuổi để bớt sai sót", "Giữ sổ cũ cho đến khi triều đình rảnh việc hơn"], "Sổ mới và có lệ sửa định kỳ thì thuế đúng người. Tự khai thì ai sẽ khai cho kẻ đã chết; miễn thuế người già là lách; giữ sổ cũ là để dân chịu oan."], ["Cường hào cho vay nặng lãi, nhiều nhà nông phải bán ruộng trả nợ. Khanh có cách gì?", ["Định lãi tối đa, lập kho thóc làng cho vay nhẹ", "Xóa hết nợ cũ cho dân một lần để làm lại từ đầu", "Bắt cường hào trả lại ruộng đã mua rẻ của dân nghèo", "Cấm hẳn việc cho vay lấy lãi để dân khỏi mắc bẫy"], "Có chỗ vay lãi nhẹ thì dân không phải tìm cường hào. Xóa nợ một lần thì năm sau lại vay; cấm cho vay thì dân không biết vay ai; trả ruộng gây kiện tụng không dứt."], ["Quan các phủ bắt thợ thủ công làm không công cho nhà riêng, làng nghề sa sút. Khanh nghĩ sao?", ["Cấm bắt thợ làm việc riêng, việc công trả đủ, cho thợ kiện", "Lập phường thợ có người đứng đầu để bảo vệ thợ", "Miễn thuế cho các làng nghề vài năm để bù vào phần thiệt hại", "Đưa thợ giỏi về kinh làm việc cho triều đình"], "Chặn đúng thói lạm quyền và giữ được nghề. Phường thợ có ích nhưng chưa trị quan; miễn thuế không bù được công; đưa thợ đi thì làng nghề càng vắng."], ["Làng gốm nổi tiếng bị hàng gốm nơi khác lấn át, thợ bỏ nghề. Khanh tính sao?", ["Mời nghệ nhân dạy men mới, mở đường buôn gốm ra cửa biển", "Triều đình mua hết gốm của làng mỗi năm với giá tốt", "Cấm gốm nơi khác vào chợ trong vùng để giữ khách", "Cho thợ gốm chuyển sang làm ruộng cho chắc cái ăn"], "Gốm đẹp hơn và có đường bán xa thì nghề tự sống. Cấm hàng nơi khác chỉ che chắn tạm; mua hết tốn quốc khố; đổi nghề là để mất nghề tổ."], ["Phát hiện mỏ bạc lớn trong núi, nhiều kẻ kéo đến đào trộm. Khanh có kế gì?", ["Đặt quan coi mỏ, thuê thợ có lương, chia lợi cho dân vùng", "Giao mỏ cho một nhà buôn lớn khai thác trọn gói", "Cho dân tự do khai thác rồi nộp thuế theo phần, ai cũng có lợi", "Lấp mỏ lại để tránh cảnh tranh giành đổ máu"], "Mỏ có chủ, thợ có lương, dân quanh vùng có phần nên không còn ai muốn đào trộm. Tự do khai thác gây hỗn loạn; giao một nhà dễ sinh độc quyền; lấp mỏ là phí của trời."], ["Một nhà buôn được độc quyền muối, giá muối lên cao, dân nghèo ăn nhạt. Khanh nghĩ sao?", ["Bỏ độc quyền, cho nhiều nhà buôn, giữ kho muối bình ổn", "Giữ độc quyền như cũ nhưng định giá bán cho dân", "Phạt nặng nhà buôn đã đẩy giá muối lên, tịch thu lãi", "Triều đình tự đứng ra buôn muối cho giá đều khắp nước"], "Có cạnh tranh và kho bình ổn thì giá tự xuống. Định giá mà vẫn độc quyền thì muối dễ khan; quan buôn dễ nhũng nhiễu; phạt một nhà không trị được gốc."], ["Dân làng tổ chức đám cưới, đám ma linh đình, nhiều nhà nợ nần vì giữ thể diện. Khanh tính sao?", ["Ban lệ tiết kiệm, quan và nhà giàu phải làm gương trước", "Phạt tiền nhà nào làm tiệc cưới, tiệc tang quá lớn", "Cấm mổ trâu bò trong các đám tiệc để giữ sức kéo", "Để mặc vì đó là phong tục lâu đời của làng"], "Người trên làm gương thì dân theo, lại không bị ép. Cấm mổ trâu chỉ đổi món; phạt tiền làm dân nghèo thêm khổ; để mặc thì nợ chồng nợ."], ["Đền miếu thờ thần lạ mọc lên khắp nơi, dân bỏ nhiều tiền cúng bái. Khanh nghĩ sao?", ["Giữ đền thờ người có công, gộp đền nhỏ, khuyên bớt lễ vật", "Để dân tự do thờ cúng theo lòng mình, quan không xen", "Đánh thuế lên tiền cúng của các đền để làm việc công", "Phá hết các đền thờ không rõ gốc tích"], "Giữ tín ngưỡng chính đáng mà bớt hao tốn của dân. Phá đền dễ gây phẫn nộ; đánh thuế tiền cúng là ăn theo; để mặc thì dân càng tốn."], ["Bọn thầy bói, phù thủy lừa dân chữa bệnh bằng bùa, nhiều người chết. Khanh xử trí ra sao?", ["Trị tội kẻ lừa hại người, đặt thầy thuốc ở các huyện", "Dán cáo thị khắp nơi khuyên dân đừng tin bùa chú", "Bắt thầy bói nộp thuế để giảm người hành nghề", "Cấm hẳn nghề bói toán, phù thủy trong cả nước"], "Dân tìm đến bùa vì không có thầy thuốc; có thầy thuốc và trị kẻ hại người thì tự hết. Cấm hẳn thì làm lén; đánh thuế là công nhận; cáo thị suông ít ai nghe."], ["Chùa chiền nhiều, có kẻ vào chùa chỉ để trốn thuế và lính. Khanh tính sao?", ["Khảo hạch tăng lữ, ai thông kinh ở lại, kẻ trốn về làng", "Giới hạn số chùa được dựng mới ở mỗi huyện, mỗi tổng", "Để nguyên vì chùa vẫn nuôi kẻ khó, giúp dân lúc hoạn nạn", "Bắt tăng lữ đóng thuế, đi lính như dân thường cho công bằng"], "Giữ người tu thật, loại kẻ trốn việc mà không làm tổn hại đạo. Giới hạn số chùa không lọc được người; đánh thuế cả người tu thật là bất công."], ["Nhiều cụ già neo đơn không người chăm, chết trong cô quạnh. Khanh có cách gì?", ["Làng lập nhà dưỡng lão bằng ruộng công, nhà chăm cụ giảm thuế", "Triều đình cấp tiền tháng cho mỗi cụ già neo đơn tự lo", "Lập một nhà dưỡng lão thật lớn ở kinh có thầy thuốc riêng", "Bắt họ hàng xa phải nhận nuôi các cụ cho trọn đạo hiếu"], "Chăm ngay tại làng quen thuộc, có ruộng nuôi lâu dài và khuyến khích lòng tốt. Cấp tiền tốn kém mà không có người chăm; ép họ hàng sinh oán; nhà ở kinh thì xa quê."], ["Sau chiến tranh, trẻ mồ côi lang thang đầy các chợ. Khanh tính sao?", ["Lập nhà nuôi trẻ mỗi phủ, dạy chữ dạy nghề, lớn cấp ruộng", "Khuyến khích dân nhận con nuôi, cấp thóc cho nhà nhận", "Đưa trẻ mồ côi vào các chùa để sư nuôi dạy", "Cho trẻ lớn vào quân đội để có cơm ăn áo mặc"], "Có nơi ở, có chữ có nghề và có ruộng thì lớn lên thành người lương thiện. Nhận con nuôi tốt nhưng không đủ người; chùa không đủ sức; đưa trẻ vào lính là quá sớm."], ["Nhiều quả phụ có chồng tử trận nuôi con nhỏ trong cảnh đói nghèo. Khanh nghĩ sao?", ["Cấp ruộng tuất và thóc hằng năm, con được học miễn phí", "Cấp một khoản tiền lớn một lần cho mỗi nhà tự lo làm ăn", "Miễn lao dịch cho thân nhân của lính tử trận", "Lập bia ghi công lính tử trận ở mỗi làng"], "Nuôi được gia đình lâu dài và lo cho thế hệ sau. Tiền một lần chóng hết; miễn lao dịch không đủ sống; lập bia đẹp lòng nhưng không no bụng."], ["Thương binh trở về làng, không làm ruộng nặng được, sống lay lắt. Khanh tính sao?", ["Dạy nghề nhẹ như đan lát, giữ đình, cấp thêm khẩu phần", "Cấp lương hưu hằng tháng cho mọi thương binh đến cuối đời", "Giao làng tự lo cho thương binh của làng mình", "Cho thương binh làm lính canh cổng thành"], "Có nghề hợp sức thì sống có ích và có danh dự. Lương hưu tốn kém và không có việc; canh thành cần người khỏe; làng tự lo thì làng nghèo bỏ mặc."], ["Cờ bạc lan khắp làng xóm, nhiều nhà mất ruộng mất nhà. Khanh xử trí ra sao?", ["Cấm sòng bạc, phạt chủ sòng, mở hội làng và trò chơi lành", "Phạt nặng tất cả những người bị bắt đánh bạc", "Chỉ cho đánh bạc trong ba ngày Tết cho dân vui", "Đánh thuế các sòng bạc thật nặng để lấy tiền làm việc công"], "Trị kẻ mở sòng và cho dân thú vui khác thì cờ bạc tự giảm. Phạt hết mọi người thì quá rộng; cho ba ngày Tết dễ thành lệ; đánh thuế là nuôi tệ nạn."], ["Nạn rượu chè say sưa khiến nhiều trai làng bỏ bê ruộng nương, gây gổ đánh nhau. Khanh nghĩ sao?", ["Hạn chế nấu rượu lúc mất mùa, phạt kẻ say gây rối", "Đánh thuế thật cao lên rượu nấu và rượu bán cho ít người uống", "Để mỗi làng tự đặt lệ về rượu chè cho hợp", "Cấm nấu và bán rượu hoàn toàn trong cả nước"], "Giữ thóc lúc đói và trị đúng hành vi gây hại. Cấm hẳn thì nấu lậu; thuế cao thì người nghèo mua rượu lậu; mỗi làng một lệ thì lỏng lẻo."], ["Nhiều quan đã già yếu, lẩn thẩn nhưng không chịu về hưu, việc công trì trệ. Khanh tính sao?", ["Đặt tuổi trí sĩ, cho về hưu có bổng lộc, mời làm cố vấn", "Cử phó quan trẻ làm thay những phần việc nặng nhọc, xa xôi", "Bắt buộc mọi quan trên bảy mươi tuổi về hưu ngay", "Giữ nguyên vì quan già có nhiều kinh nghiệm"], "Giữ thể diện người già và mở đường cho người trẻ, vẫn dùng được kinh nghiệm. Ép về ngay gây bất mãn; phó làm thay mà chính không đi thì rối; giữ nguyên thì việc trì trệ."], ["Con cháu các quan lớn được tập ấm làm quan dù không học hành. Khanh nghĩ sao?", ["Cho hưởng lộc tập ấm, giữ chức phải qua khảo hạch", "Chỉ cho con trưởng các quan lớn được tập ấm làm quan", "Bỏ hẳn lệ tập ấm, con quan cũng phải đi thi như ai", "Giữ lệ cũ để các công thần yên lòng phục vụ triều đình"], "Giữ ân của triều đình với công thần mà chức vụ vẫn vào tay người có tài. Bỏ hẳn làm công thần bất mãn; chỉ con trưởng vẫn không xét tài; giữ cũ thì chức quan vào tay kẻ dốt."], ["Phát hiện có kẻ mua đề, thi hộ ở trường thi Hương. Khanh xử trí thế nào?", ["Hủy kết quả kẻ gian, trị quan lộ đề, từ nay rọc phách", "Phạt thật nặng thí sinh gian lận, cấm thi trọn đời để làm gương", "Thay toàn bộ quan trường ở khoa thi kế tiếp", "Hủy toàn bộ khoa thi, bắt mọi người thi lại"], "Trị đúng người, giữ kết quả cho người thi thật, và lấp lỗ hổng bằng cách rọc phách. Thi lại cả khoa làm khổ người ngay; phạt thí sinh mà bỏ quan; thay quan mà không đổi cách thì lại lộ."], ["Có lời chê khoa cử chỉ chuộng văn chương bóng bẩy, không chọn được người làm việc. Khanh nghĩ sao?", ["Thêm phần văn sách bàn việc thực: đê điều, thuế, binh", "Bỏ thơ phú, chỉ thi kinh nghĩa cho thực chất hơn", "Chọn quan bằng tiến cử của các đại thần thay thi cử", "Giữ nguyên vì văn hay thì người cũng giỏi việc"], "Giữ khoa cử công bằng mà chọn được người hiểu việc. Bỏ thơ phú chưa giải quyết được; tiến cử dễ thành bè cánh; giữ nguyên thì vẫn chọn sai người."], ["Sách vở hiếm và đắt, học trò quê phải mượn chép tay. Khanh tính sao?", ["Lập ván khắc in kinh sách, bán rẻ, gửi về trường huyện", "Mở thư viện thật lớn ở kinh thành cho học trò đọc", "Ban thưởng cho ai chép sách tặng trường làng", "Giảm thuế giấy mực cho các nhà buôn sách"], "In nhiều, giá rẻ, đưa tận trường quê thì học trò nào cũng có sách. Chép tay chậm; thư viện ở kinh thì học trò quê không tới được; giảm thuế giấy chưa chắc sách rẻ."], ["Thầy thuốc giỏi ít, chỉ ở thành thị, dân quê ốm đau phải chịu. Khanh có kế gì?", ["Mở Y học đường, cấp ruộng cho thầy thuốc chịu về làng", "Lập trạm thuốc lớn có danh y ở mỗi trấn", "Phát sách thuốc nam cho các làng tự chữa lấy", "Bắt thầy thuốc thành thị luân phiên về quê chữa bệnh cho dân"], "Có thêm thầy thuốc và có lý do để họ ở lại làng. Ép luân phiên thì miễn cưỡng; sách thuốc mà không người biết dùng; trạm ở trấn vẫn xa dân quê."], ["Thuốc bắc đắt đỏ, dân nghèo không mua nổi khi đau ốm. Khanh nghĩ sao?", ["Khuyến khích trồng thuốc nam, lập vườn thuốc huyện", "Triều đình mua thuốc bắc về phát không cho người nghèo", "Miễn thuế cho thuyền chở thuốc từ phương bắc sang", "Định giá bán thuốc ở tất cả các tiệm cho dân dễ mua"], "Có nguồn thuốc tại chỗ, rẻ và bền. Phát không tốn kém, không đủ; định giá thì tiệm giấu thuốc; miễn thuế chưa chắc giảm giá."], ["Sông đổi dòng sau mùa lũ, ba làng mất ruộng, bãi bồi mới nổi bên kia sông. Khanh xử trí ra sao?", ["Chia bãi bồi mới cho làng vừa mất ruộng, miễn thuế mấy năm", "Đắp kè đá ép dòng sông trở về dòng cũ", "Cho các làng mất ruộng chuyển sang nghề chài lưới, cấp thuyền lưới", "Để các làng tự thương lượng chia đất bãi mới"], "Người mất đất được bù bằng đất mới, công bằng và nhanh. Ép sông về dòng cũ tốn kém và khó; đổi nghề không phải ai cũng làm được; để tự tranh thì sinh kiện tụng."], ["Ruộng ven biển nhiễm mặn, lúa chết, dân nghèo đi. Khanh tính sao?", ["Đắp đê ngăn mặn, đào mương ngọt, nuôi tôm cá vùng mặn", "Phát giống lúa chịu mặn cho dân gieo ngay vụ tới", "Miễn thuế cho các làng bị nước mặn tràn vào ruộng", "Cho dân dời hẳn vào vùng đất phía trong, cấp ruộng mới"], "Vừa cứu ruộng vừa tận dụng vùng mặn làm nghề khác. Giống chịu mặn tốt nhưng chưa đủ; dời dân là bỏ đất; miễn thuế không trị gốc."], ["Đất bãi bồi mới nổi giữa sông, mấy dòng họ giàu kéo người ra chiếm. Khanh nghĩ sao?", ["Đo đạc, chia đất bãi cho dân không ruộng, cấm bán mười năm", "Chia đều đất bãi cho tất cả các làng ven sông cùng hưởng", "Bán đấu giá đất bãi lấy tiền cho quốc khố sửa đê điều", "Ai bỏ công khai phá trước thì được đất trước, khỏi kiện"], "Đất mới đến tay người cần mà không bị gom lại ngay. Bán đấu giá thì vào tay nhà giàu; chia đều thì phần ai cũng nhỏ; ai đến trước thì kẻ mạnh thắng."], ["Vùng núi phía tây đất tốt nhưng bỏ hoang, dân miền xuôi chật ruộng. Khanh có kế gì?", ["Chiêu mộ dân khai hoang, cấp trâu giống, miễn thuế năm năm", "Giao cho quân đội lập đồn điền khai phá vùng núi phía tây", "Cho nhà giàu thuê đất lớn để khai thác", "Đưa tù nhân lên khai hoang vùng núi phía tây"], "Dân có lợi thật thì tự nguyện đi và ở lâu dài. Tù nhân khó giữ; đồn điền quân chỉ hợp vùng biên; nhà giàu thuê thì dân nghèo làm thuê."], ["Triều đình muốn đưa dân lên vùng biên giới để giữ đất. Khanh nghĩ sao?", ["Lập làng mới có đình, chợ, trường, cấp ruộng, có quân gần", "Chỉ đưa lính và gia đình lính lên biên ở lâu dài", "Hứa phong chức sắc cho những ai xung phong đi đầu lên vùng biên", "Bắt mỗi làng miền xuôi cử một số nhà lên biên"], "Làng mới đủ đầy và an toàn thì dân tự muốn ở lại. Bắt đi thì bỏ trốn; phong chức chỉ hấp dẫn vài người; chỉ có lính thì đất chưa thành làng."], ["Thương lái miền xuôi ép giá lâm sản của dân bản miền núi. Khanh tính sao?", ["Lập chợ phiên có quan coi cân, niêm yết giá cho dân bản", "Dạy dân bản cách cân đong, tính toán khi buôn bán", "Triều đình mua hết lâm sản của dân bản với giá cao hơn chợ", "Cấm thương lái miền xuôi lên núi buôn bán"], "Chợ có quan coi thì cân đủ, giá rõ, dân bản bán được giá. Mua hết tốn quốc khố; cấm thương lái thì không ai mua; dạy tính toán tốt nhưng chậm."], ["Thuyền bè trên sông bị các bến thu phí tùy tiện, mỗi nơi một giá. Khanh có cách gì?", ["Định một mức phí chung, dán bảng ở bến, có biên lai", "Cho thuyền nộp phí trọn năm một lần ở bến đầu tiên cho gọn", "Bỏ hẳn phí qua các bến sông cho thuyền đi lại", "Giao các bến cho nhà buôn thầu thu phí"], "Phí rõ ràng, có biên lai thì hết nhũng nhiễu mà vẫn có tiền sửa bến. Bỏ phí thì bến xuống cấp; giao thầu thì càng tùy tiện; nộp một lần khó thu đúng."], ["Cân đong ở mỗi chợ một kiểu, thương nhân và dân thường xuyên cãi nhau. Khanh tính sao?", ["Ban chuẩn cân thước chung, đúc mẫu gửi phủ, kiểm định kỳ", "Phạt thật nặng người dùng cân gian khi bị tố giác", "Bắt dùng tiền mua bán, bỏ hẳn lối đổi chác cân đong", "Để mỗi chợ tự định chuẩn cân thước của mình"], "Một chuẩn chung, có mẫu, có kiểm tra thì hết cãi cọ. Mỗi chợ một kiểu là gốc vấn đề; chỉ phạt khi có tố giác thì bỏ sót; tiền không thay được cân đong."], ["Hàng giả hàng kém tràn ngập các chợ, người mua bị lừa. Khanh có kế gì?", ["Cho phường thợ đóng dấu hàng, phạt nặng kẻ làm giả", "Lập quan coi chợ kiểm tra từng sạp hàng mỗi phiên", "Cấm bán hàng không rõ nguồn gốc ở các chợ", "Để người mua tự cẩn thận khi chọn hàng"], "Dấu của phường thợ giúp người mua phân biệt, kẻ làm giả sợ phạt. Cấm hàng không nguồn gốc làm khổ người bán nhỏ; kiểm từng sạp quá sức; để người mua tự lo là bỏ mặc."], ["Vài nhà buôn lớn bắt tay nhau đẩy giá vải lụa lên cao. Khanh nghĩ sao?", ["Mời thương nhân nơi khác vào buôn, cho phường dệt bán thẳng", "Phạt các nhà buôn bắt tay nhau làm giá, tịch thu vải", "Định giá trần cho vải lụa bán trong kinh thành mỗi mùa", "Triều đình tự mở cửa hàng bán vải lụa giá phải chăng"], "Thêm người bán thì giá tự hạ, thợ dệt cũng có lợi. Giá trần dễ làm khan hàng; phạt khó chứng minh; quan bán vải dễ sinh nhũng nhiễu."], ["Chợ phiên quá đông, các sạp tranh chỗ đến mức đánh nhau. Khanh tính sao?", ["Mở rộng chợ, chia lô theo ngành hàng, bốc thăm sạp mỗi năm", "Tăng phí sạp lên gấp đôi để bớt người tranh chỗ", "Chỉ cho người trong làng được bày bán ở chợ", "Ai đến trước thì được chỗ trước, công bằng cho mọi người"], "Có thêm chỗ, có lệ rõ ràng thì hết tranh giành. Đến trước được trước là gốc đánh nhau; chỉ người làng thì chợ teo; tăng phí đẩy người nghèo ra."], ["Mưa lớn ít ngày mà kinh thành đã ngập vì cống rãnh tắc. Khanh có kế gì?", ["Nạo vét cống, đào hồ điều hòa, cấm lấn mương thoát nước", "Nâng nền đường các phố chính lên cao hơn mặt nước mưa lớn", "Cho mỗi nhà tự khơi thông cống trước cửa mình", "Xây đê bao quanh toàn bộ kinh thành"], "Trị tận gốc là nước không có đường thoát. Nâng đường thì nước tràn vào nhà; mỗi nhà tự khơi thì không liền mạch; đê bao không thoát được nước mưa trong thành."], ["Phố phường bẩn thỉu, nước giếng ô nhiễm, mùa hè hay sinh bệnh. Khanh tính sao?", ["Lập đội gánh rác, chỗ đổ xa giếng, phạt kẻ xả bẩn", "Phát thuốc phòng bệnh cho dân mỗi khi vào hè", "Ra lệnh mỗi nhà tự quét dọn sạch trước cửa", "Lấp hết các giếng bị bẩn trong kinh thành"], "Có người dọn, có nơi đổ, có luật thì phố sạch lâu dài. Mỗi nhà tự dọn thì rác dồn ra ngõ; lấp giếng mà không đào mới thì dân thiếu nước; phát thuốc chỉ chữa ngọn."], ["Mùa khô, cả phố thiếu nước sinh hoạt, dân phải đi xa gánh. Khanh có cách gì?", ["Đào thêm giếng chung, xây bể chứa nước mưa mỗi phường", "Mở thuyền chở nước sông về bán rẻ cho dân", "Phân chia giờ lấy nước ở các giếng cũ cho các nhà được đều", "Dời bớt dân ra ở ngoài thành cho đỡ chật"], "Có nguồn nước tại chỗ, dùng được cả mùa sau. Thuyền chở nước tốn kém; chia giờ thì vẫn thiếu; dời dân là né tránh."], ["Đập hồ chứa nước cũ có vết nứt, làng dưới chân đập lo sợ. Khanh xử trí ra sao?", ["Hạ bớt nước hồ, gia cố đập trước mưa, lập chỗ tránh nạn", "Cử người canh đập ngày đêm, có biến thì đánh trống", "Dời cả làng dưới chân đập đi nơi khác an toàn", "Phá bỏ đập đi cho an toàn tuyệt đối"], "Giảm nguy hiểm ngay, sửa tận gốc, có đường lui nếu vẫn xảy ra chuyện. Phá đập là mất nước tưới; dời làng là bỏ cơ nghiệp; chỉ canh thì đợi tai họa đến."], ["Năm nay được mùa lớn, giá lúa rớt mạnh, nông dân bán không đủ vốn. Khanh nghĩ sao?", ["Triều đình mua thóc trữ kho giá hợp lý, dành cho năm đói", "Giảm thuế vụ này cho nông dân bớt thiệt thòi", "Khuyên dân trữ thóc ở nhà chờ đến khi giá lên rồi mới bán", "Cho phép bán thật nhiều thóc ra nước ngoài"], "Giữ giá cho nông dân và có kho phòng năm đói. Bán ra nước ngoài dễ cạn kho lúc cần; giảm thuế không đổi được giá; dân nghèo không đủ sức trữ."], ["Kho lương dự trữ đầy ắp đã ba năm, thóc cũ sắp hỏng. Khanh tính sao?", ["Bán thóc cũ giá rẻ lúc giáp hạt, mua thóc mới sau gặt", "Phát thóc cũ làm lương cho quân đội các trấn", "Bán hết thóc trong kho lấy tiền cho quốc khố", "Giữ nguyên trong kho để phòng khi chiến tranh hay mất mùa lớn"], "Kho luôn có thóc mới mà dân được mua rẻ lúc thiếu. Phát cho quân chỉ một lần; giữ nguyên thì thóc mục; bán hết thì kho trống khi gặp nạn."], ["Quốc khố thiếu hụt sau nhiều năm chiến tranh. Khanh có kế gì?", ["Cắt chi cung đình, khuyến khích khai hoang và giao thương", "Tăng thuế ruộng đất trong vài năm cho đầy kho rồi giảm", "Đúc thêm nhiều tiền đồng để triều đình chi tiêu kịp lúc", "Bán chức tước hư danh cho nhà giàu để lấy tiền nhanh"], "Bớt chi từ trên và nuôi nguồn thu từ dưới thì quốc khố đầy dần mà dân không kiệt. Tăng thuế làm dân kiệt quệ; bán chức làm quan trường hư hỏng; đúc thêm tiền làm tiền mất giá."], ["Cung điện cũ dột nát, có người xin xây lại cung mới thật lớn. Khanh nghĩ sao?", ["Tu sửa gian hư hỏng, dời việc xây mới đến khi dân sung túc", "Xây lại cung nhưng dùng lính thay cho dân phu", "Để nguyên cung cũ, vua tạm dời sang hành cung ngoài kinh thành", "Xây cung mới tương xứng với uy nghi triều đình"], "Đủ chỗ làm việc mà không hao sức dân. Xây lớn lúc này tốn kém; dùng lính thì quân bỏ tập; bỏ cung cũ thì hư hỏng thêm."], ["Lễ tế trời đất năm nay dự tính rất lớn, tốn nhiều vàng bạc. Khanh nghĩ sao?", ["Giữ đủ nghi lễ, giản lược phần xa hoa, dành tiền cứu đói", "Hoãn lễ tế một năm cho triều đình đỡ tốn kém giữa lúc đói", "Bắt các trấn đóng góp chi phí cho lễ tế", "Làm thật lớn để tỏ lòng thành với trời đất"], "Giữ được lễ nghĩa mà lòng thành nằm ở việc lo cho dân. Làm lớn hao của; hoãn lễ dễ làm lòng người hoang mang; bắt trấn đóng góp là đẩy gánh cho dân."], ["Một vị hoàng thân dựa thế chiếm ruộng của dân, quan địa phương không dám xử. Khanh tính sao?", ["Đưa ra triều bàn công khai, buộc trả ruộng, xử như dân", "Âm thầm khuyên hoàng thân trả lại ruộng cho êm hoàng tộc", "Thăng chức cho quan địa phương nào dám đứng ra xử vụ này", "Bồi thường cho dân bằng tiền kho để khỏi động đến hoàng tộc"], "Luật pháp phải ngang nhau với mọi người thì dân mới tin. Khuyên âm thầm dễ bị lờ đi; bồi thường bằng tiền kho là bắt nước gánh tội; thăng quan mà chưa xử thì chưa xong."], ["Có cận thần nịnh hót, giấu tin xấu không cho vua biết. Khanh nghĩ sao?", ["Mở đường dâng sớ thẳng lên vua, thưởng người nói thật", "Cách chức ngay viên cận thần nịnh hót ấy", "Cử người bí mật dò xét các cận thần thân tín để vạch mặt", "Để vua tự nhận ra lòng người theo thời gian"], "Mở nhiều đường cho tin thật đến tai vua, nịnh thần mất chỗ dựa. Cách chức một người thì người khác thay thế; dò xét bí mật sinh nghi kỵ; chờ vua tự nhận ra là chậm."], ["Một ngôn quan dâng sớ can gián gay gắt, bị nhiều đại thần đòi trị tội. Khanh nghĩ sao?", ["Xét lời can, đúng thì nghe, sai cũng không trị người nói thẳng", "Khen thưởng hậu ngôn quan để khuyến khích các quan can gián", "Giáng chức nhẹ ngôn quan để giữ thể diện cho các đại thần", "Trị tội vì lời lẽ vô lễ, để giữ phép tắc nơi triều đường"], "Giữ được đường can gián thì triều đình biết lỗi mà sửa. Khen bừa thì can gián thành nịnh ngược; giáng chức hay trị tội khiến không ai dám nói thật."], ["Dân nhiều nơi vượt cấp lên kinh dâng thư khiếu nại vì quan địa phương không giải quyết. Khanh tính sao?", ["Nhận thư, giao quan khác xét, trị quan địa phương bỏ bê", "Lập một nha môn chuyên nhận thư khiếu nại của dân ở kinh", "Chỉ nhận thư của người có chức sắc trong làng", "Cấm dân vượt cấp, trả thư về cho địa phương"], "Giải quyết việc của dân và sửa cái gốc là quan bỏ bê. Trả về địa phương thì dân lại bị dìm; nha môn ở kinh chỉ chữa ngọn; chỉ nhận thư chức sắc thì dân thường không có đường kêu."], ["Tin đồn có giặc sắp kéo đến làm dân kinh thành hoảng loạn bỏ chạy. Khanh xử trí ra sao?", ["Cho quan đi khắp phường nói rõ sự thật, tăng lính tuần", "Bắt giam những kẻ tung tin đồn nhảm trong thành để làm gương", "Phát lương cho dân để dân yên lòng ở lại", "Đóng cửa thành không cho ai ra vào"], "Sự thật rõ ràng và an ninh được thấy tận mắt thì dân yên. Đóng thành làm dân càng sợ; chỉ bắt người mà không nói rõ thì đồn càng nhiều; phát lương không trị được nỗi sợ."], ["Sao chổi xuất hiện, dân đồn là điềm xấu, lòng người hoang mang. Khanh nghĩ sao?", ["Nhân dịp xét lại chính sự, giảm lao dịch, giảng rõ điềm trời", "Lập đàn tế lễ thật lớn để giải hạn, cầu quốc thái dân an", "Đại xá thiên hạ để cầu may, xin trời bớt giận", "Cấm dân bàn tán về điềm trời, ai đồn thì phạt"], "Biến lo sợ thành dịp làm việc tốt, dân thấy triều đình lo cho họ. Tế lễ lớn tốn kém; cấm bàn tán càng khiến đồn thổi; đại xá thả cả kẻ xấu."], ["Động đất làm sập nhiều nhà ở trấn phía tây. Khanh có kế gì?", ["Cứu người bị vùi, dựng lều tạm, cấp gỗ thóc dựng nhà", "Miễn thuế ba năm cho cả vùng bị động đất tự gượng dậy", "Dời dân sang trấn khác có đất vững hơn, cấp ruộng mới", "Lập đàn cầu an lớn cho vùng đất ấy để dân vững lòng"], "Cứu người trước, lo chỗ ở và cái ăn để dân tự dựng lại. Miễn thuế đến chậm; cầu an không cứu được ai; dời dân là bỏ quê."], ["Bão lớn quét qua vùng ven biển, thuyền chài tan nát, làng mất nhà. Khanh tính sao?", ["Phát gạo, cho vay gỗ đóng thuyền, dựng chỗ trú bão", "Phát tiền cho mỗi nhà bị bão một khoản để tự lo liệu", "Dời làng chài vào sâu trong đất liền cho khỏi bão quét", "Cấm dân ra khơi trong suốt mùa bão để giữ mạng người"], "Cứu cái đói, khôi phục sinh kế và phòng bão về sau. Phát tiền chóng hết; cấm ra khơi thì dân đói; dời làng thì xa biển, khó làm nghề."], ["Núi lở vùi lấp đường và mấy nóc nhà sau mưa lớn. Khanh xử trí ra sao?", ["Cứu nạn, mở đường tạm, dời nhà dưới sườn dốc đi nơi khác", "Trồng thật nhiều cây giữ đất trên sườn núi cho vững", "Đắp tường đá thật dày chắn ngang chân núi chỗ dân ở", "Cấm dân đi lại đường núi trong mùa mưa cho khỏi tai nạn"], "Lo cứu người và tránh tai họa lặp lại ngay mùa sau. Trồng cây đúng nhưng lâu; tường đá tốn kém và chưa chắc giữ; cấm đi đường thì dân bị cô lập."], ["Mùa đông rét đậm, trâu bò chết rét hàng loạt ở vùng núi. Khanh tính sao?", ["Làm chuồng kín, trữ rơm cỏ, cho vay trâu giống nhà mất trâu", "Miễn thuế cho các nhà bị chết trâu bò trong mùa rét", "Bồi thường tiền cho mỗi con trâu bò chết rét để mua lại", "Đưa cả đàn trâu bò xuống đồng bằng ấm áp tránh rét"], "Giữ đàn trâu sống qua mùa rét này lẫn những mùa sau. Bồi thường tốn kém mà năm sau lại chết; đưa trâu xuống xuôi đường xa trâu yếu; miễn thuế không thay được trâu cày."], ["Chuột phá kho thóc các làng, mất đến một phần ba. Khanh có cách gì?", ["Xây kho cột cao có tấm chắn, nuôi mèo, thưởng bắt chuột", "Rải thuốc diệt chuột khắp các kho thóc trong một đêm", "Đốt hết bờ bụi quanh làng cho chuột không còn chỗ ở", "Chia thóc về từng nhà tự cất giữ, ai mất người ấy chịu"], "Ngăn chuột lên kho từ gốc và giảm số chuột. Thuốc diệt dễ làm hại người và gia súc; chia về từng nhà thì kho làng mất tác dụng; đốt bờ bụi làm hại ruộng."], ["Hổ về làng bắt trâu bò, dân không dám ra đồng. Khanh xử trí ra sao?", ["Cử thợ săn và lính bắt hổ, rào chuồng, thưởng người diệt hổ", "Phát giáo mác cho mọi nhà để tự vệ khi hổ về làng", "Cho dân bỏ làng tạm lánh một thời gian chờ hổ đi", "Lập đền thờ thần hổ, cúng lễ đầy đủ cho hổ thôi về phá làng"], "Trừ được hổ mà dân không phải liều mạng. Thờ hổ không đuổi được hổ; bỏ làng thì mất mùa; dân thường tự đánh hổ dễ mất mạng."], ["Cá chết nổi đầy sông, dân chài mất nghề, nghi do xưởng nhuộm xả nước bẩn. Khanh tính sao?", ["Tra xét xưởng nhuộm, buộc đào ao lắng, bồi thường dân chài", "Đóng cửa tất cả xưởng nhuộm ven sông cho nước sạch lại", "Thả thật nhiều cá giống mới xuống sông cho dân có nghề", "Cấm dân ăn cá sông một thời gian cho khỏi sinh bệnh"], "Trị nguyên nhân mà nghề nhuộm vẫn sống, dân chài được bù đắp. Đóng hết xưởng làm thợ mất việc; cấm ăn cá chỉ né hậu quả; thả cá giống mà nước vẫn bẩn thì cá lại chết."], ["Gỗ quý trong rừng bị bọn buôn lậu chặt đem bán ra nước ngoài. Khanh có kế gì?", ["Đặt trạm xét ở bến, giao làng giữ rừng, chia lợi cho làng", "Triều đình tự đứng ra khai thác và bán gỗ quý ra ngoài", "Cấm hẳn mọi việc chặt gỗ trong rừng, ai phạm thì xử nặng", "Đánh thuế thật cao lên gỗ quý bán ra để bớt người chặt"], "Chặn đường ra của gỗ lậu và có người giữ rừng tại chỗ. Thuế cao càng làm buôn lậu có lời; cấm hẳn thì dân cũng không có gỗ dựng nhà; quan tự buôn dễ sinh nhũng nhiễu."], ["Đàn voi rừng xuống phá hoa màu, dân bản muốn bẫy giết. Khanh nghĩ sao?", ["Đào hào, rào lửa xua voi, bắt voi non thuần làm voi chiến", "Bồi thường hoa màu cho các nhà bị voi phá hằng năm", "Dời ruộng nương ra xa khỏi bìa rừng cho voi khỏi xuống", "Cho dân săn giết voi tự do để bảo vệ mùa màng"], "Giữ được mùa màng mà còn có voi dùng việc nước. Giết voi là phí của quý; bồi thường mãi tốn kém; dời ruộng là bỏ đất."], ["Gốm của ta được thương nhân phương xa ưa chuộng. Khanh tính kế gì để mở rộng?", ["Mở thêm lò, đặt thương điếm ở cảng, giữ dấu riêng gốm tốt", "Triều đình nắm độc quyền buôn gốm ra nước ngoài", "Cấm thợ gốm truyền nghề ra ngoài để giữ bí quyết men gốm quý", "Tăng thuế gốm xuất đi để thu thật nhiều lợi"], "Nhiều hàng, có chỗ bán, giữ được tiếng tăm thì lợi lâu dài. Độc quyền làm thợ thiệt; thuế cao làm mất khách; giữ nghề quá chặt thì nghề khó lớn."], ["Có quan xin in tiền giấy để thay cho tiền đồng nặng nề. Khanh nghĩ sao?", ["Thử ở vài trấn, in có hạn, đổi được ra tiền đồng tại kho", "Chỉ dùng tiền giấy để trả lương quan lại cho quen dần", "Bác bỏ vì dân chưa quen dùng, dễ sinh rối loạn chợ búa", "In ngay thật nhiều và bắt dùng khắp nước cho tiện lợi"], "Thử trước, có bảo đảm đổi được thì dân tin dần. In ngay khắp nước dễ mất giá; bác bỏ là bỏ cái tiện; chỉ trả lương quan thì quan lại thiệt."], ["Võ quan thiếu người tài, nhiều tướng chỉ có sức mà không biết binh pháp. Khanh tính sao?", ["Mở Giảng võ đường, thi võ chọn người có cả sức lẫn mưu", "Chọn tướng theo công trận đã lập ngoài chiến trường", "Mời tướng giỏi nước ngoài về dạy binh pháp", "Cho con quan võ được tập ấm làm tướng"], "Có trường dạy và có thi chọn thì tướng giỏi nối tiếp nhau. Tập ấm không xét tài; tướng ngoại khó tin; công trận chỉ có khi đánh nhau."], ["Tuyển quan nên trọng tài năng hay trọng đức hạnh? Khanh bàn thế nào?", ["Đức làm gốc, tài làm ngọn: thi tài để chọn, xét đức để giữ", "Chỉ cần đức là đủ, tài có thể học dần trong lúc làm quan", "Chỉ cần tài, còn đức thì đã có luật pháp và ngự sử giữ", "Để từng nha môn tự chọn người hợp ý, việc mới chạy"], "Người có tài mà thiếu đức dễ hại dân, có đức mà thiếu tài thì hỏng việc, nên phải cần cả hai. Tự chọn theo ý thì sinh bè cánh."], ["Quan ở một chỗ quá lâu sinh bè cánh với cường hào địa phương. Khanh có cách gì?", ["Luân chuyển quan ba năm một lần, không bổ về quê mình", "Tăng bổng lộc thật hậu cho quan, để quan biết tự giữ mình", "Cử người dò xét bí mật các quan ở địa phương", "Cách chức tất cả các quan ở quá lâu một chỗ"], "Luân chuyển và tránh quê nhà cắt được gốc bè cánh. Cách chức hàng loạt mất người giỏi; dò xét bí mật sinh nghi kỵ; tăng bổng lộc chưa chắc dứt được quan hệ."], ["Bổng lộc quan lại quá thấp, nhiều quan nhỏ phải xoay xở bằng cách nhận quà của dân. Khanh nghĩ sao?", ["Tăng bổng lộc vừa đủ sống, cấm nhận quà, phạt nặng kẻ nhận", "Giảm số quan để dồn bổng lộc cho người ở lại sống đủ đầy", "Tăng bổng lộc thật cao cho tất cả các quan lớn nhỏ", "Cho phép nhận quà nhỏ dịp lễ Tết cho hợp lòng dân"], "Đủ sống thì không có cớ, có luật thì không dám. Tăng thật cao làm hao quốc khố; cho nhận quà nhỏ dễ thành lệ lớn; giảm quan đột ngột thì việc bị bỏ."], ["Các làng xin tự đặt hương ước để quản việc làng. Khanh nghĩ sao?", ["Cho lập hương ước, nhưng phải trình quan duyệt trước", "Bắt mọi làng theo một bản hương ước chung do triều đình soạn", "Không cho, mọi việc làng đều theo luật triều đình là đủ", "Cho làng tự do đặt lệ theo ý mình vì phép vua thua lệ làng"], "Làng tự quản việc nhỏ hợp phong tục mà không trái phép nước. Tự do hoàn toàn dễ thành lệ hà khắc; một bản chung không hợp từng nơi; cấm hẳn thì triều đình phải lo cả việc vặt."], ["Hai làng tranh chấp ranh giới bãi chăn thả, đã có người bị thương. Khanh xử trí ra sao?", ["Cử quan cùng bô lão hai làng đo đạc, cắm mốc, lập văn tự", "Chia đôi bãi tranh chấp cho cả hai làng cho êm chuyện", "Phạt cả hai làng vì đã gây đánh nhau, bãi để làm của công", "Giao cả bãi cho làng đông người hơn vì cần chỗ chăn thả"], "Có bô lão hai bên cùng làm chứng và có mốc rõ ràng thì hết tranh chấp. Chia đôi chưa xét lẽ phải; giao cho làng đông là bất công; phạt cả hai chưa giải quyết được ranh giới."], ["Lính trấn thủ ở các huyện ức hiếp dân, cướp gà bắt lợn. Khanh tính sao?", ["Trị lính phạm, phạt quan chỉ huy, phát đủ lương, cho dân tố", "Đổi toán lính ấy sang trấn giữ ở huyện khác cho dân yên", "Rút lính trấn thủ về hết trong thành, khi cần mới phái đi", "Bắt làng góp lương nuôi lính để lính khỏi lấy của dân"], "Trị cả lính phạm lẫn người chỉ huy, và bỏ cái cớ thiếu ăn. Rút lính thì huyện trống; bắt làng nuôi là hợp pháp hóa việc lấy của dân; đổi huyện thì lính lại tái phạm."], ["Lệnh bắt lính đúng mùa cày cấy làm ruộng bỏ hoang. Khanh nghĩ sao?", ["Chia lính làm phiên, mùa vụ về ruộng, nông nhàn mới tập", "Miễn đi lính cho nhà chỉ có một con trai giữ ruộng", "Thuê lính bằng tiền thay vì bắt trai làng đi lính", "Hoãn việc bắt lính cho đến sau mùa gặt năm nay"], "Quân vẫn đủ mà ruộng không bỏ hoang. Hoãn thì biên ải thiếu quân; miễn con một tốt nhưng chưa đủ; thuê lính tốn kém."], ["Thời bình đã lâu, quân lính lười tập, vũ khí rỉ sét. Khanh tính sao?", ["Định kỳ thao diễn, thi võ có thưởng, kiểm kho hằng năm", "Đúc vũ khí mới thay toàn bộ giáo mác đã rỉ sét", "Đưa quân đi dẹp các toán giặc cướp để rèn luyện thực", "Giảm bớt quân số thời bình cho quốc khố đỡ tốn kém"], "Quân luôn sẵn sàng mà không tốn kém lớn. Giảm quân thì yếu thế; đúc mới mà không tập thì vẫn vô dụng; đi đánh dẹp để rèn là mạo hiểm."], ["Thợ giỏi chế được súng thần công mới bắn xa gấp đôi. Khanh nghĩ sao?", ["Đúc thử vài khẩu cho thành biên, giữ kín cách đúc, thưởng thợ", "Cất kỹ trong kho, chỉ đem ra dùng khi có chiến tranh lớn", "Đúc ngay thật nhiều khẩu cho mọi đạo quân trong nước", "Bán cho nước bạn để lấy tiền và kết tình giao hảo"], "Dùng đúng chỗ cần, giữ được bí mật, khuyến khích người tài. Đúc nhiều tốn kém khi chưa thử; bán đi là trao vũ khí cho người khác; cất kỹ thì quân không biết dùng."], ["Biên giới phía nam chưa có thành lũy, giặc dễ tràn vào. Khanh có kế gì?", ["Đắp thành đất ở cửa ải hiểm, lập đồn điền quanh thành", "Kết thân với các tù trưởng vùng biên để họ giữ giúp", "Xây trường thành đá dọc biên giới cho giặc hết đường vào", "Dựa vào núi sông hiểm trở sẵn có, không cần tốn công xây"], "Giữ được chỗ hiểm yếu mà tiết kiệm sức, đồn điền nuôi quân giữ thành. Trường thành quá tốn; dựa vào tự nhiên thì có chỗ hở; kết thân tốt nhưng không thay được phòng thủ."], ["Nước láng giềng ngỏ ý kết thông gia với hoàng tộc để giữ hòa hiếu. Khanh nghĩ sao?", ["Nhận lời, kèm theo điều ước biên giới rõ ràng", "Hoãn lại vài năm để xem ý tứ thật của nước bạn", "Nhận ngay để giữ hòa khí, tránh mất lòng nước lớn", "Từ chối khéo để giữ huyết thống thuần nhất của hoàng tộc"], "Thông gia đi cùng điều ước thì hòa hiếu có gốc. Nhận ngay mà không có điều ước thì hòa hiếu mong manh; từ chối dễ mất lòng; hoãn lâu thì sinh nghi."], ["Giáo sĩ nước ngoài xin vào truyền đạo, có người theo bỏ thờ cúng tổ tiên. Khanh nghĩ sao?", ["Cho ở trong vùng hạn định, không được ép ai theo đạo", "Chỉ cho người nước ngoài được theo đạo, dân ta thì không", "Cho truyền đạo tự do khắp nước, ai tin thì theo", "Trục xuất toàn bộ giáo sĩ ra khỏi nước cho yên lòng dân"], "Giữ yên trật tự và phong tục mà không gây xung đột. Tự do khắp nơi dễ sinh mâu thuẫn; trục xuất làm mất lòng nước khác; chỉ người nước ngoài theo thì khó kiểm soát."], ["Có ý kiến cử học trò sang nước ngoài học kỹ thuật đóng thuyền, đúc súng. Khanh nghĩ sao?", ["Chọn học trò giỏi, hẹn ngày về, về thì trọng dụng và dạy lại", "Mời thợ nước ngoài sang tận nơi dạy là đủ, đỡ tốn hơn", "Cử con em các quan lớn đi học vì nhà họ đủ sức lo", "Không cần, nghề của ta đã đủ dùng, học người dễ lụy người"], "Học được tận gốc và truyền lại cho nhiều người. Thợ ngoại dạy thì phụ thuộc người ta; tự mãn thì tụt hậu; chọn theo dòng dõi thì không chắc người giỏi."], ["Lịch pháp sai lệch, mùa vụ gieo trồng theo lịch bị lỡ. Khanh tính sao?", ["Giao Khâm thiên giám đo lại trời đất, sửa lịch, phát về làng", "Dùng lịch của nước láng giềng vì họ đo đạc lâu đời hơn", "Cho mỗi vùng tự tính mùa vụ theo kinh nghiệm các bô lão", "Giữ lịch cũ cho dân khỏi rối, sai một chút cũng không sao"], "Lịch đúng thì cả nước gieo trồng đúng mùa. Mỗi vùng một kiểu thì rối; dùng lịch nước khác chưa chắc hợp; giữ lịch sai thì mất mùa."], ["Quốc sử thất lạc nhiều, các triều trước ghi chép không đủ. Khanh nghĩ sao?", ["Lập Quốc sử viện, thu thập văn bia, gia phả, lời bô lão", "Giao cho một danh nho tự soạn quốc sử", "Để đời sau có điều kiện hơn lo việc này", "Chỉ chép những chuyện vẻ vang cho đời sau noi theo"], "Nhiều nguồn, nhiều người cùng làm thì sử đầy đủ và đáng tin. Một người dễ thiên lệch; chỉ chép chuyện vẻ vang là sử không thật; để đời sau thì càng mất thêm."], ["Ca dao, tục ngữ, truyện kể dân gian đang mai một dần. Khanh tính sao?", ["Sai quan về làng sưu tầm, chép thành sách, dạy ở trường làng", "Khen thưởng các nghệ nhân dân gian để họ truyền lại cho con", "Mở hội diễn lớn ở kinh thành mỗi năm để các làng tranh tài", "Để dân tự lưu truyền như xưa nay, quan không cần nhúng tay"], "Chép lại thì không mất, đưa vào trường thì truyền tiếp cho trẻ. Khen nghệ nhân tốt nhưng chưa giữ được câu chữ; hội diễn chỉ vài ngày; để tự nhiên thì đang mất dần."], ["Có người xin cấm hát xoan, hát quan họ ở hội làng vì cho là lơi lả. Khanh nghĩ sao?", ["Giữ các lối hát dân gian, chỉ răn những chỗ quá trớn", "Để các làng tự quyết theo lệ làng, quan không can dự", "Chỉ cho hát trong sân đình, không hát ngoài đồng bãi", "Cấm hẳn các lối hát ấy để giữ thuần phong mỹ tục"], "Hát dân gian là hồn của làng quê, chỉ cần răn chỗ quá trớn. Cấm hẳn làm mất vốn quý; bó vào đình làm mất cái hay; mỗi làng một kiểu thì có làng cấm oan."], ["Nhà giàu đua nhau xây lăng mộ đồ sộ, chiếm cả ruộng tốt. Khanh tính sao?", ["Định cỡ lăng mộ theo phẩm hàm, cấm xây trên ruộng cấy", "Đánh thuế thật cao lên những lăng mộ lớn quá mức", "Để tự do vì đó là việc hiếu nghĩa của con cháu", "Cấm hẳn việc xây lăng, chỉ cho đắp mộ đất như dân thường"], "Giữ được lòng hiếu mà không mất ruộng tốt. Thuế cao thì nhà giàu vẫn xây; cấm hẳn trái phong tục; tự do thì ruộng mất dần."], ["Nhiều nô tỳ trong nhà quyền quý bị đánh đập, đối xử tàn tệ. Khanh nghĩ sao?", ["Cấm đánh đập tàn nhẫn, cho chuộc thân, xử nặng chủ ác", "Bỏ hẳn chế độ nô tỳ ngay lập tức trong cả nước", "Giao quan địa phương tùy việc mà xử cho hợp tình", "Bắt chủ nộp phạt thật nặng khi có nô tỳ bị đánh chết"], "Bảo vệ người yếu thế và mở đường cho họ tự do dần. Bỏ ngay gây xáo trộn; tùy quan xử thì không đều; chỉ phạt khi có người chết là quá muộn."], ["Người ăn mày đông đúc khắp kinh thành, khách phương xa chê cười. Khanh tính sao?", ["Lập nhà tế bần cho người yếu, đưa người khỏe đi khai hoang", "Phát gạo hằng ngày ở cổng thành cho người khốn khó", "Bắt ăn mày đi lao dịch đắp đường để có cơm ăn", "Đuổi ăn mày về quê cũ cho phố phường kinh thành sạch sẽ"], "Người yếu được nuôi, người khỏe có ruộng làm, gốc nghèo được giải. Đuổi đi thì họ lại về; phát gạo nuôi mãi không dứt; bắt lao dịch là hành hạ người khốn khổ."], ["Lưu dân đói từ các trấn mất mùa kéo về kinh thành xin ăn. Khanh xử trí ra sao?", ["Mở trại phát cháo, cấp lương và giống cho dân về quê", "Bắt quan các trấn mất mùa lên tận kinh đón dân về", "Cho lưu dân ở lại kinh thành làm thuê kiếm sống", "Đóng cửa thành không cho lưu dân vào để giữ trật tự"], "Cứu đói ngay mà vẫn giúp dân về quê làm lại. Đóng cửa thành là bỏ mặc; ở lại kinh thì quê bỏ hoang; bắt quan đến đón mà không có lương thì dân vẫn đói."], ["Ruộng công các làng chia không đều, nhà đông con thiếu ruộng, nhà ít người lại dư. Khanh nghĩ sao?", ["Lập lệ chia lại ruộng công sáu năm một lần theo nhân khẩu", "Chia lại ngay một lần theo số người hiện có cho xong", "Cho nhà dư ruộng cho nhà thiếu thuê lại với giá rẻ", "Để mỗi làng tự lo liệu theo lệ cũ của làng mình"], "Có lệ định kỳ thì ruộng luôn theo kịp số người. Chia một lần thì vài năm sau lại lệch; cho thuê là nhà nghèo lại mất tiền; để làng tự lo thì người có thế được phần hơn."], ["Thuế đinh đánh đều theo đầu người, nhà nghèo đông con khổ hơn nhà giàu ít người. Khanh tính sao?", ["Giảm thuế đinh, tăng thuế ruộng: ai nhiều ruộng đóng nhiều", "Miễn thuế đinh cho người dưới mười tám tuổi trong nhà", "Chia dân làm ba hạng giàu, vừa, nghèo để đóng thuế", "Giữ nguyên thuế theo đầu người vì dễ thu, khó gian lận"], "Thuế theo của cải thì công bằng hơn thuế theo đầu người. Miễn cho trẻ là tốt nhưng chưa đủ; chia hạng dễ bị khai gian; dễ thu không có nghĩa là công bằng."], ["Triều đình cần đắp con đường lớn nối kinh thành với phương nam. Khanh nghĩ sao?", ["Thuê dân phu trả công, làm mùa nông nhàn, chia đoạn cho trấn", "Dùng toàn lính các trấn để đắp con đường lớn ấy", "Hoãn việc đắp đường lại vì quốc khố chưa đủ tiền", "Bắt dân các làng ven đường đi phu vì đường đi qua làng của họ"], "Đường xong mà dân không oán, mùa vụ không lỡ. Bắt làm không công sinh oán thán; dùng lính thì quân bỏ tập; hoãn thì mất cái lợi giao thương lâu dài."], ["Nước biển dâng cao mùa triều cường, tràn vào ruộng ven biển. Khanh có kế gì?", ["Đắp đê biển, trồng rừng đước chắn sóng, đặt cống ngăn mặn", "Đắp đê đất tạm mỗi khi đến mùa triều cường dâng", "Chuyển ruộng ven biển sang làm muối cho hợp đất", "Dời các làng ven biển vào sâu bên trong, cấp ruộng mới"], "Đê và rừng đước giữ đất lâu dài, cống giữ ruộng khỏi mặn. Dời làng là bỏ đất; chuyển làm muối hết thì thiếu lúa; đê tạm mỗi mùa tốn công mãi."], ["Có kế đào kênh nối hai con sông lớn để thuyền đi lại dễ dàng. Khanh nghĩ sao?", ["Đo đạc kỹ, đào từng đoạn qua nhiều mùa, đền bù nhà mất đất", "Giao nhà buôn bỏ tiền đào kênh rồi thu phí thuyền qua lại", "Bỏ ý định vì quá tốn sức dân, cứ đi đường sông cũ", "Huy động dân đào gấp trong một mùa cho xong việc"], "Làm chắc chắn, không dồn sức dân, công bằng với nhà mất đất. Đào gấp dễ hỏng và kiệt sức dân; bỏ thì mất lợi lâu dài; giao nhà buôn thu phí thì kênh thành của riêng."], ["Có người tìm được giống lúa chịu hạn, cho năng suất khá. Khanh tính sao?", ["Trồng thử vài huyện, tốt thì phát khắp nơi, thưởng người tìm", "Phát ngay giống mới cho khắp cả nước gieo trồng ngay vụ tới", "Giữ làm giống riêng cho ruộng công của triều đình", "Bán giống cho dân để lấy tiền thưởng cho người tìm ra"], "Thử trước cho chắc rồi mới mở rộng, người có công được thưởng. Phát ngay khi chưa thử thì rủi ro; bán giống thì nhà nghèo không có; giữ riêng là phí."], ["Nghề trồng dâu nuôi tằm suy giảm, thợ dệt thiếu tơ. Khanh có cách gì?", ["Cấp bãi trồng dâu, mời thợ dạy nuôi tằm, thu mua kén giá ổn", "Giảm thuế cho vải dệt trong nước để thợ dệt có lời", "Bắt mỗi làng ven sông trồng một số dâu nhất định", "Mua tơ từ nước ngoài về cho thợ dệt có việc làm ngay năm nay"], "Nuôi lại nghề từ gốc, có đất, có người dạy, có đầu ra. Mua tơ ngoài thì phụ thuộc; ép trồng thì làm cho có; giảm thuế vải chưa giải được việc thiếu tơ."], ["Kho thóc lớn của triều đình bốc cháy, nghi có kẻ phá hoại. Khanh xử trí ra sao?", ["Cứu phần còn lại, tra xét kỹ, chia kho nhiều nơi, canh nghiêm", "Bắt giam toàn bộ người coi kho để tra hỏi cho ra kẻ gian", "Mua thóc bù ngay bằng mọi giá cho kho đầy trở lại", "Báo là do sét đánh để dân khỏi hoang mang lo đói"], "Trước cứu, sau xét, và chia kho để một vụ cháy không mất hết. Bắt hết người coi kho dễ oan; mua bằng mọi giá đẩy giá gạo lên; đổ lỗi cho trời thì kẻ gian thoát tội."], ["Một quan trấn thủ có công giữ biên nhưng bị tố cáo tham ô. Khanh nghĩ sao?", ["Xét rõ tội, có tội thì xử, nhưng ghi nhận công khi định phạt", "Xử thật nặng để răn đe các quan khác dù công lớn mấy", "Điều về kinh làm việc khác cho êm chuyện, khỏi động biên", "Bỏ qua vì công giữ biên lớn hơn tội tham ô ấy"], "Công tội phân minh thì cả quan lẫn dân đều phục. Bỏ qua là dung túng; xử nặng không xét công thì bất công; điều về kinh mà không xét là lấp liếm."], ["Hoàng tử nhỏ cần thầy dạy học. Khanh tiến cử người như thế nào?", ["Người học rộng, đức độ, dám nói thẳng, biết việc dân gian", "Người văn hay chữ tốt, nổi tiếng khắp kinh thành", "Người đỗ cao nhất trong khoa thi Đình gần đây nhất", "Đại thần quyền thế nhất triều để hoàng tử có chỗ dựa"], "Thầy của vua tương lai cần đức và dám can gián hơn là chỉ văn hay. Đỗ cao chưa chắc có đức; đại thần quyền thế dễ uốn hoàng tử theo phe mình; văn hay chưa đủ."], ["Nhiều hiền tài ẩn cư nơi núi rừng, không chịu ra làm quan. Khanh có cách gì?", ["Vua thân hành mời bằng lễ trọng, để họ làm việc hợp chí", "Tăng bổng lộc thật cao, cấp nhà cửa để mời ra làm quan", "Để họ tự do ở ẩn, triều đình đã đủ người làm việc", "Ra lệnh triệu tập, ai không đến thì phạt để làm gương"], "Hiền tài cần được trọng và được dùng đúng chí. Ép buộc thì họ càng lánh; bổng lộc không lay được người chí lớn; bỏ qua là phí nguyên khí quốc gia."], ["Dân ở nhiều nơi không biết luật, làm sai mà không hay. Khanh tính sao?", ["Chép luật cốt yếu dán ở đình, quan huyện giảng mỗi kỳ hội", "Phạt nhẹ người phạm luật lần đầu, lần sau mới xử nặng", "In sách luật bán cho dân để mọi nhà tự đọc lấy", "Để các bô lão giải thích luật cho dân theo hiểu biết"], "Dân biết luật thì ít phạm luật. Phạt nhẹ lần đầu tốt nhưng không dạy được ai; sách luật thì dân không đọc nổi; bô lão giải thích dễ sai lệch."], ["Nhiều làng xa không có trường, trẻ con mười tuổi chưa biết chữ. Khanh nghĩ sao?", ["Mỗi tổng một trường, cấp học điền nuôi thầy, miễn lao dịch", "Lập trường lớn ở huyện có thầy giỏi cho trẻ đến học", "Khuyến khích nhà sư dạy chữ cho trẻ ngay trong chùa", "Bắt mỗi nhà khá giả trong làng nuôi một thầy dạy chung"], "Trường gần, có ruộng nuôi, thầy có quyền lợi thì trường bền lâu. Chùa không đủ chỗ; ép nhà khá giả dễ làm cho có; trường huyện thì trẻ làng xa không tới được."], ["Thương nhân than giấy tờ qua mỗi trạm thu thuế quá rườm rà, hàng hóa chậm cả tháng. Khanh tính sao?", ["Gộp trạm, thu thuế một lần, cấp giấy đi suốt đường", "Tăng thêm người làm ở mỗi trạm cho giấy tờ đi nhanh hơn", "Bỏ bớt một nửa số trạm thu thuế", "Cho thương nhân lớn được ưu tiên qua trạm"], "Thu một lần thì nhanh và khó nhũng nhiễu. Bỏ trạm bừa thì thất thu; thêm người không bớt được giấy tờ; ưu tiên nhà buôn lớn là bất công."], ["Xuất hiện nạn bắt cóc trẻ em bán ra nước ngoài ở vùng biên. Khanh xử trí ra sao?", ["Lập trạm xét ở cửa ải, trị nặng kẻ buôn người, thưởng báo tin", "Dán cáo thị cảnh báo các gia đình vùng biên giữ con", "Đóng cửa ải biên giới một thời gian cho đến khi bắt hết bọn ác", "Cấm trẻ em ra khỏi làng nếu không có người lớn đi cùng"], "Chặn đường đưa trẻ ra ngoài và trị kẻ ác, có dân giúp sức. Cấm trẻ ra khỏi làng là bó buộc; cáo thị suông không đủ; đóng cửa ải làm chết giao thương."], ["Nhiều quan văn khinh võ quan, hai bên bất hòa trong triều. Khanh nghĩ sao?", ["Đề cao cả văn lẫn võ, cho quan văn võ cùng bàn biên phòng", "Cho văn quan đứng trên vì trị nước bằng văn là gốc", "Cho võ quan đứng trên vì giữ nước bằng võ là gốc", "Tách văn võ ra hai ban làm việc riêng cho khỏi va chạm"], "Văn trị nước, võ giữ nước, cùng bàn thì hiểu nhau. Đặt bên nào lên trên đều sinh oán; tách riêng thì càng xa cách."], ["Một làng có nhiều người đỗ đạt xin dựng văn chỉ, bia tiến sĩ. Khanh nghĩ sao?", ["Cho dựng và ban chữ khen, khuyến khích làng khác noi theo", "Triều đình bỏ tiền dựng văn chỉ thật to cho cả vùng xem", "Chỉ cho dựng bia tiến sĩ ở Văn Miếu kinh thành", "Không cần dựng vì tốn kém, công danh ghi trong sử là đủ"], "Tôn vinh việc học ngay tại làng, khích lệ cả vùng. Triều đình bỏ tiền dựng to là tốn kém; không cho thì phụ lòng hiếu học; chỉ ở kinh thì làng quê không được nhờ."], ["Các nhà giàu thích mua chức sắc trong làng để ra oai. Khanh tính sao?", ["Chức sắc làng do dân bầu, có nhiệm kỳ, bãi lệ mua chức", "Chỉ cho người biết chữ được mua chức sắc trong làng", "Đánh thuế thật cao lên việc mua chức để bớt người mua", "Để tùy mỗi làng định liệu theo lệ làng mình"], "Người được dân bầu thì phải làm vì dân. Đánh thuế là vẫn cho mua; người có học mà mua chức vẫn là mua; tùy làng thì kẻ giàu vẫn thắng."], ["Đường sá vùng núi hiểm trở, quan về nhậm chức ở đó thường xin đổi đi. Khanh nghĩ sao?", ["Tăng bổng lộc vùng khó, tính năm làm gấp đôi khi xét thăng", "Chọn người địa phương thông thạo đường núi làm quan tại chỗ", "Bắt quan mới đỗ phải nhậm chức vùng núi trước", "Để trống chức, giao quan vùng bên kiêm nhiệm"], "Có quyền lợi xứng đáng thì người giỏi tự nguyện lên. Bắt buộc thì làm cho xong; người địa phương dễ thiên vị họ hàng; kiêm nhiệm thì bỏ bê."], ["Học trò đỗ đạt chỉ muốn làm quan ở kinh, không muốn về địa phương. Khanh tính sao?", ["Lệ tân khoa làm quan địa phương ba năm mới được về kinh", "Tăng bổng lộc cho quan làm việc ở các phủ huyện xa", "Giảm bớt số quan ở kinh thành cho tân khoa phải về", "Để học trò tự chọn nơi làm quan theo sở nguyện"], "Hiểu dân trước khi lên bàn việc lớn, địa phương có người giỏi. Tăng bổng lộc thôi chưa đủ hút người; tự chọn thì ai cũng chọn kinh; giảm quan ở kinh làm triều đình thiếu người."], ["Trong vùng có lò rèn đúc giáo mác bán cho kẻ lạ, nghi là cho giặc. Khanh xử trí ra sao?", ["Lập sổ người mua binh khí, tra xét lò, trị kẻ bán cho giặc", "Thu mua hết binh khí của các lò rèn vào kho quan", "Cấm tất cả lò rèn đúc binh khí, từ nay chỉ được rèn nông cụ", "Bắt toàn bộ thợ rèn trong vùng về huyện để tra hỏi"], "Biết binh khí đi đâu, trị đúng người có tội, nghề rèn vẫn sống. Cấm hết làm dân thiếu nông cụ; bắt toàn bộ là oan; thu mua hết tốn kém và lò rèn vẫn có thể làm tiếp."], ["Ngự sử báo nhiều quan huyện bày đặt lễ lạt để thu tiền dân. Khanh nghĩ sao?", ["Bãi lễ không có trong điển chế, công bố khoản dân phải nộp", "Giảm bớt số lễ các huyện được phép tổ chức trong mỗi năm", "Cách chức ngay các quan bị Ngự sử báo lên", "Cho dân tự từ chối nộp khoản nào thấy không hợp lý"], "Dân biết rõ khoản nào phải nộp thì quan không bày đặt được. Cách chức khi chưa xét là vội; dân tự từ chối thì sợ bị trả thù; giảm lễ mà không công bố khoản nộp vẫn còn kẽ hở."], ["Một làng có tục ép trẻ con đi làm thuê thay vì đi học. Khanh tính sao?", ["Miễn học phí, cho trẻ học buổi sáng, chiều phụ giúp nhà", "Đưa trẻ về trường lớn ở huyện học cho thành người có chữ", "Phạt cha mẹ nào không cho con đi học", "Để mặc vì nhà nghèo cần thêm người làm mới đủ ăn"], "Không bắt nhà nghèo chọn giữa cái ăn và cái chữ. Phạt nhà nghèo càng khổ; đưa trẻ xa nhà thì cha mẹ không cho; để mặc là mất một thế hệ."], ["Mùa lũ năm nào cũng ngập vài tuần, dân một vùng trũng khổ sở. Khanh nghĩ sao?", ["Làm nhà sàn, đổi vụ lúa né lũ, nuôi cá mùa nước nổi", "Năm nào lũ to thì miễn thuế cho vùng trũng năm đó", "Đắp đê bao kín cả vùng trũng cho nước khỏi tràn vào", "Dời toàn bộ dân ra khỏi vùng trũng, cấp đất chỗ cao"], "Sống chung với lũ, lũ mang cá và phù sa thành lợi. Đê bao kín tốn kém lại giữ nước bẩn; dời dân là bỏ đất màu; miễn thuế không làm dân bớt khổ."], ["Phường thợ bạc xin được độc quyền chế tác đồ trang sức trong kinh thành. Khanh nghĩ sao?", ["Cho phường lập lệ giữ nghề, nhưng không cấm thợ nơi khác", "Cho phường độc quyền nhưng định giá bán cho dân khỏi thiệt", "Từ chối, để ai muốn làm thợ bạc cũng được", "Cho phường độc quyền để giữ tay nghề tinh xảo"], "Giữ nghề và chất lượng mà vẫn có cạnh tranh. Độc quyền thì giá cao, tay nghề trì trệ; bỏ mặc thì hàng kém lẫn lộn; định giá mà độc quyền thì vẫn thiệt người mua."], ["Thuyền buôn nước ngoài mang thuốc phiện đến bán, nhiều người nghiện. Khanh xử trí ra sao?", ["Cấm buôn thuốc phiện, trị kẻ buôn, lập nơi chữa người nghiện", "Đánh thuế thật cao lên thuốc phiện để hạn chế người hút", "Chỉ cấm dân thường, cho quan lại dùng ở chỗ kín", "Để mặc vì hút hay không là việc riêng của mỗi người"], "Chặn nguồn và cứu người đã nghiện. Đánh thuế là hợp pháp hóa; cấm dân cho quan là bất công; để mặc thì cả nước suy nhược."], ["Kinh thành thiếu cây xanh, mùa hè oi bức, bụi mù. Khanh tính sao?", ["Trồng cây dọc phố, đào thêm hồ, giao mỗi phường chăm cây", "Cấm dân chặt cây xanh trong thành, ai chặt thì phạt", "Để mỗi nhà tự trồng cây trước cửa theo ý mình", "Xây thêm vườn thượng uyển rộng lớn giữa kinh thành"], "Phố nào cũng có cây, có người chăm thì cây sống lâu. Vườn thượng uyển chỉ cho vua; cấm chặt mà không trồng thì không thêm cây; để dân tự trồng thì lổm chổm."], ["Dân miền biển xin được ra khơi xa đánh cá, nhưng vùng biển xa nhiều nguy hiểm. Khanh nghĩ sao?", ["Cho đi theo đoàn, có thủy binh tuần, lập trạm cứu nạn ở đảo", "Chỉ cho thuyền lớn, chắc chắn của nhà giàu ra khơi xa đánh cá", "Cho đi tự do, ai dám đi thì người nấy tự chịu", "Cấm ra khơi xa để giữ an toàn cho mạng dân chài"], "Mở nghề cho dân mà vẫn lo an toàn, lại giữ được biển đảo. Cấm thì mất nguồn lợi; tự do thì chết nhiều; chỉ cho nhà giàu thì dân chài nghèo thiệt."], ["Hai phe đại thần tranh cãi gay gắt về việc nên đánh hay hòa với nước láng giềng. Khanh bàn thế nào?", ["Sắm đủ binh lương, đồng thời cử sứ đi đàm phán", "Chờ nước láng giềng ra tay trước rồi mới đáp trả", "Đánh ngay khi quân ta đang mạnh, chớ để lỡ thời cơ", "Cầu hòa bằng mọi giá để dân được yên ổn làm ăn"], "Có sức mạnh thì đàm phán mới có trọng lượng, hòa được thì đỡ binh đao. Đánh ngay hao người tốn của; cầu hòa mọi giá là tự hạ mình; chờ người ra tay là bị động."]];
  const VANSACH = VANSACH_RAW.map(([q, o, cmt]) => ({ q, cmt, opts: o.map((t, i) => ({ t, v: 3 - i })) }));
   const EXAM_COSTS = {
    khao: { fee: 200, road: 20, stay: 0, where: 'trường huyện, đi về trong ngày' },
    huong: { fee: 500, road: 300, stay: 400, where: 'trường thi ở trấn, trọ gần một tháng' },
    hoi: { fee: 2000, road: 1000, stay: 1500, where: 'kinh thành, trọ cả mùa thi' },
    dinh: { fee: 0, road: 0, stay: 500, where: 'ở lại kinh thành chờ vào điện thi' }
  };
  const HOME_NAME = { kinh: 'ở kinh thành', xa: 'làng quê xa xôi', huyen: 'gần phủ huyện' };
   function examCost(kind) {
    const base = kind === 'vohuong' ? 'huong' : kind === 'vohoi' ? 'hoi' : kind;
    const c = EXAM_COSTS[base], h = homeOf();
    const rf = h === 'kinh' ? ({ khao: 1, huong: .5, hoi: 0, dinh: 0 })[base] : h === 'xa' ? 1.5 : 1;
    const road = Math.round(c.road * rf * ((state.vehicles?.owned||[]).some(id=>['horse','carriage','royal_carriage'].includes(id)) ? .7 : 1));
    let stay = h === 'kinh' && (base === 'hoi' || base === 'dinh') ? 0 : Math.round(c.stay * (h === 'xa' ? 1.2 : 1));
    if (base === 'dinh' && state.siTu && state.siTu.dienThi) stay = 0; // Trợ cấp điện thí
    if ((kind === 'huong' || kind === 'hoi') && state.siTu && state.siTu.sponsorFree) return { fee: 0, road: 0, stay: 0, total: 0, where: c.where + ' · viên ngoại lo trọn', sponsored: true };
    return { fee: c.fee, road, stay, total: c.fee + road + stay, where: c.where };
  }
   const VO_LV = {
    vohuong: { pass: 6, decay: 12, wBase: 1.6, duelBase: 55, zone: 1 },
    vohoi: { pass: 7, decay: 17, wBase: 2.0, duelBase: 65, zone: .85 }
  };
   function examAllowed0(kind) {
    const s = state;
    if (kind === 'khao') {
      if (s.eduLevel >= 2) return { ok: false, done: true, why: 'Đã đỗ Sơ Khảo' };
      if (s.age < 8) return { ok: false, why: 'Từ 8 tuổi mới được dự Khảo Hạch.' };
      return { ok: true };
    }
    if (kind === 'huong') {
      if (s.eduLevel >= 3) return { ok: false, done: true, why: s.khoaTop && s.khoaTop.huong ? 'Đã đỗ Giải Nguyên' : 'Đã đỗ Cử Nhân' };
      if (s.age < 15) return { ok: false, why: 'Từ 15 tuổi mới được thi Hương.' };
      if (s.eduLevel < 2) return { ok: false, why: 'Phải đỗ Khảo Hạch (Sơ Khảo) trước.' };
      return { ok: true };
    }
    if (kind === 'hoi') {
      if (s.hoiPassed || s.eduLevel >= 4) return { ok: false, done: true, why: s.khoaTop && s.khoaTop.hoi ? 'Đã đỗ Hội Nguyên' : 'Đã trúng cách Thi Hội' };
      if (s.eduLevel < 3) return { ok: false, why: 'Phải đỗ Cử Nhân ở Thi Hương trước.' };
      const w = waitMonths(s.cuNhanAt);
      if (w > 0) return { ok: false, why: `Thi Hội mở sau 1 năm kể từ khi đỗ Cử Nhân (còn ${w} tháng).` };
      return { ok: true };
    }
    if (kind === 'dinh') {
      if (s.eduLevel >= 4) return { ok: false, done: true, why: 'Đã đỗ ' + (s.dinhRank || 'Tiến Sĩ') };
      if (!s.hoiPassed) return { ok: false, why: 'Phải trúng cách Thi Hội trước.' };
      const w = waitMonths(s.hoiPassedAt);
      if (w > 0) return { ok: false, why: `Thi Đình mở sau 1 năm kể từ khi trúng cách Thi Hội (còn ${w} tháng).` };
      return { ok: true };
    }
    if (kind === 'vohuong') {
      if (s.voLevel >= 1) return { ok: false, done: true, why: 'Đã đỗ Võ Cử Nhân' };
      if (s.age < 15) return { ok: false, why: 'Từ 15 tuổi mới được thi võ.' };
      return { ok: true };
    }
    if (kind === 'vohoi') {
      if (s.voLevel >= 2) return { ok: false, done: true, why: s.voTop ? 'Đã đỗ đầu Võ Tiến Sĩ' : 'Đã đỗ Võ Tiến Sĩ' };
      if (s.voLevel < 1) return { ok: false, why: 'Phải đỗ Võ Cử Nhân ở Thi Hương võ trước.' };
      return { ok: true };
    }
    return { ok: false, why: '' };
  }
   function nowMonths() { return state.age * 12 + state.stepInYear * 3; }
  // ================= MƯU SINH SĨ TỬ: việc làm thêm, học bổng, vay học, sự kiện =================
  function siTu() {
    if (!state.siTu || typeof state.siTu !== 'object') state.siTu = {};
    const t = state.siTu;
    if (!t.jobs || typeof t.jobs !== 'object') t.jobs = { turn: -1, n: 0 };
    for (const k of ['loan', 'hb', 'banUntil', 'pen', 'bully']) t[k] = Number.isFinite(+t[k]) ? +t[k] : 0;
    if (!Number.isFinite(t.evYear)) t.evYear = -99;
    return t;
  }
  // Sĩ tử: học trường chưa chọn nghề, hoặc đã vào nhánh Sĩ nhưng chưa nhận chức Văn/Võ Quan.
   function siTuQuarter() {
    if (!state.siTu) return;
    const t = siTu();
    if (t.hb > 0) { t.hb--; state.money += 300; addLog(`🏅 Nhận học bổng huyện ${formatMoney(300)}${t.hb ? ` (còn ${t.hb} kỳ)` : ' (kỳ cuối)'}.`, 'promo'); }
    if (t.loan > 0 && ((state.career && state.career !== 'si') || (state.age > 30 && (state.eduLevel || 0) < 3 && !state.officePath))) {
      const add = Math.max(1, Math.round(t.loan * .012)); t.loan += add;
    }
  }
  function siTuPayDeduct(pay) {
    const t = state.siTu; if (!t || !(t.loan > 0) || pay <= 0 || state.career !== 'si' || !state.officePath) return pay;
    const d = Math.min(t.loan, Math.floor(pay * .3)); if (d <= 0) return pay;
    t.loan -= d; addLog(`📒 Trừ ${formatMoney(d)} bổng lộc trả nợ học${t.loan > 0 ? `, còn nợ ${formatMoney(t.loan)}` : ', đã trả xong'}.`, 'normal');
    return pay - d;
  }
  function siTuPen(sc) {
    const t = state.siTu; if (!t || !t.pen) return sc;
    t.pen = 0; addLog('🗡️ Bị cướp dọc đường phải trọ chỗ tồi tàn, làm bài sút 1 điểm.', 'risk');
    return Math.max(0, sc - 1);
  }
   function waitMonths(at) { return Number.isFinite(at) ? Math.max(0, 12 - (nowMonths() - at)) : 0; }
   function runExam(kind, auto) {
    const ex = EXAMS[kind];
    if (ex.type === 'quiz') {
      if (auto) {
        const p = Math.min(.95, ({ khao: .4, huong: .3, hoi: .25 })[kind] + state.int / 160 + (state.int >= 75 ? .1 : 0));
        let sc = 0; for (let i = 0; i < 5; i++) if (Math.random() < p) sc++;
        return finishQuiz(kind, sc, true);
      }
      return runQuiz(ex, sc => finishQuiz(kind, sc, false));
    }
    if (ex.type === 'puzzle') {
      if (auto) { const [sc, r, l] = autoPuzzle(); return finishHoi(sc, r, l, true); }
      return runPuzzle((sc, r, l) => finishHoi(sc, r, l, false));
    }
    if (ex.type === 'vansach') {
      if (auto) return finishHuong(autoVanSach(), true);
      return runVanSach(sc => finishHuong(sc, false));
    }
    if (ex.type === 'noitu') {
      if (auto) { const [d, w, m] = autoNoiTu(); return finishDinh(d, w, m, true); }
      return runNoiTu((d, w, m) => finishDinh(d, w, m, false));
    }
    const lv = VO_LV[kind];
    if (auto) {
      const p = Math.min(.9, .25 + state.hp / 160 - (kind === 'vohoi' ? .08 : 0));
      const pts = [0, 1, 2].map(() => [0, 1, 2].filter(() => Math.random() < p).length);
      return finishVo(kind, pts, pts[2] === 0 && Math.random() < .6, true);
    }
    runVo(lv, (pts, lost) => finishVo(kind, pts, lost, false));
  }
   function finishQuiz(kind, sc, auto) {
    if(ui?.applied||ui?.cancelled)return; // REBUILD one completion per open exam
    const pre = auto ? `Số phận định đoạt theo Trí Tuệ ${Math.floor(state.int)}: ` : '';
    const detail = `${pre}Trả lời đúng ${sc}/5 câu.`;
    state.khoaTop = state.khoaTop || {};
    if (kind === 'khao') {
      if (sc >= 3) {
        state.eduLevel = Math.max(state.eduLevel, 2);
        const top = sc >= 5;
        addStat('fam', top ? 7 : 5); if (top) addStat('int', 1);
        let hb = ''; if (top) { const t = siTu(); if (!t.hbUsed) { t.hbUsed = true; t.hb = 4; hb = ' Được cấp học bổng huyện 300 Văn/kỳ trong 4 kỳ.'; } }
        return mgOutcome(top ? '🌟 Đỗ đầu Khảo Hạch' : '✅ Đỗ Sơ Khảo', detail, top ? '+7 Danh Vọng, +1 Trí Tuệ.' + hb + ' Đủ 15 tuổi được thi Hương.' : '+5 Danh Vọng. Đủ 15 tuổi được thi Hương.',
          top ? 'Đỗ đầu kỳ Khảo Hạch Đồng Sinh, thầy đồ khen ngợi hết lời!' : 'Vượt qua kỳ Khảo Hạch Đồng Sinh, đỗ Sơ Khảo.', 'promo');
      }
      addStat('int', .5);
      return mgOutcome('📉 Chưa đỗ Khảo Hạch', detail, '+0.5 Trí Tuệ. Lượt sau có thể thi lại.', `Khảo Hạch chưa đỗ (đúng ${sc}/5).`, 'risk');
    }
  }
   const PZ = { n: 4, base: 45, perHuong: 2, topLeft: 15 };
  const hoiImg = id => `https://bach-the-phu-sinh.violettt5504.workers.dev/assets/${id}.webp`;
  function pzTime() { const ks = state.khoaScore || {}; const h = ks.huong ?? (state.khoaTop && state.khoaTop.huong ? 9 : 5); return { h, t: PZ.base + PZ.perHuong * h }; }
  const pzLock = () => state.int >= 50;
  function pzScore(right) { return right >= PZ.n * PZ.n ? 5 : Math.floor(right / 3); }
   function autoPuzzle() {
    const { h } = pzTime();
    const p = Math.min(.85, .15 + state.int / 160 + h * .03 + (pzLock() ? .03 : 0));
    if (Math.random() < p) return [5, 16, Math.random() < .5 ? PZ.topLeft + 3 : 8];
    const r = 4 + Math.floor(Math.random() * 11);
    return [pzScore(r), r, 0];
  }
  function finishHoi(sc, right, leftSec, auto) {
    if(ui?.applied||ui?.cancelled)return; // REBUILD one completion per open exam
    sc = siTuPen(sc);
    state.khoaTop = state.khoaTop || {}; state.khoaScore = state.khoaScore || {};
    const pre = auto ? `Số phận định đoạt theo Trí Tuệ ${Math.floor(state.int)}: ` : '';
    const detail = `${pre}${right >= 16 ? `Ghép xong cả tranh, còn dư ${leftSec} giây.` : `Thu quyển khi ${right}/16 mảnh đúng chỗ.`} Được ${sc}/5 điểm.`;
    if (sc >= 3) {
      state.hoiPassed = true;
      state.khoaScore.hoi = sc;
      state.hoiPassedAt = nowMonths();
      const top = right >= 16 && leftSec >= PZ.topLeft; if (top) state.khoaTop.hoi = true;
      addStat('fam', top ? 8 : 5);
      { const t = siTu(); if (!t.dienThi) { t.dienThi = true; state.money += 500; addLog('🏯 Triều đình cấp trợ cấp điện thí 500 Văn, miễn tiền trọ khi chờ Thi Đình.', 'promo'); } }
      return mgOutcome(top ? '🏅 Hội Nguyên' : '📜 Trúng cách Thi Hội', detail, `+${top ? 8 : 5} Danh Vọng, trợ cấp điện thí 500 Văn và miễn tiền trọ Thi Đình. Sau 1 năm được vào Thi Đình, mang ${sc} điểm Thi Hội vào điện thi.`,
        top ? 'Đỗ Hội Nguyên, đứng đầu kỳ Thi Hội!' : `Trúng cách kỳ Thi Hội (${sc}/5 điểm), được vào điện thi.`, 'promo');
    }
    addStat('int', 1);
    return mgOutcome('📉 Trượt Thi Hội', detail, '+1 Trí Tuệ. Giữ danh Cử Nhân, lượt sau có thể thi lại.', `Thi Hội không trúng cách (${sc}/5 điểm).`, 'risk');
  }
   const VS_TIME = 15;
  // Từ 85 Trí Tuệ: 2 trong 3 đề được loại sẵn 1 kế sách kém nhất.
  function vsElim(i) { return state.int >= 85 && i < 2 ? 1 : 0; }
   function autoVanSach() {
    const pBest = Math.min(.85, .2 + state.int / 140);
    let sc = 0;
    mgShuffle(VANSACH).slice(0, 3).forEach((q, qi) => {
      const elim = vsElim(qi);
      if (Math.random() < pBest) { sc += 3; return; }
      const rest = q.opts.filter(o => o.v < 3 && !(elim && o.v === 0));
      sc += rest[Math.floor(Math.random() * rest.length)].v;
    });
    return sc;
  }
  function finishHuong(sc, auto) {
    if(ui?.applied||ui?.cancelled)return; // REBUILD one completion per open exam
    sc = siTuPen(sc);
    state.khoaTop = state.khoaTop || {}; state.khoaScore = state.khoaScore || {};
    const detail = `${auto ? `Số phận định đoạt theo Trí Tuệ ${Math.floor(state.int)}: ` : ''}Văn sách đạt ${sc}/9 điểm.`;
    if (sc >= 5) {
      state.eduLevel = Math.max(state.eduLevel, 3);
      state.khoaScore.huong = sc;
      state.cuNhanAt = nowMonths();
      const top = sc >= 9; if (top) state.khoaTop.huong = true;
      addStat('fam', top ? 16 : 12); if (top) addStat('int', 1);
      const vq = (homeOf() === 'xa' ? 2000 : 1000) * (top ? 2 : 1); state.money += vq;
      addLog(`🎉 Làng mừng tiền vinh quy ${formatMoney(vq)}.`, 'promo');
      return mgOutcome(top ? '🏅 Giải Nguyên' : '🎓 Cử Nhân', detail, `${top ? '+16 Danh Vọng, +1 Trí Tuệ' : '+12 Danh Vọng'}, làng mừng tiền vinh quy ${formatMoney(vq)}. Sau 1 năm được dự Thi Hội ở kinh thành, mang ${sc} điểm vào Thi Đình.`,
        top ? 'Đỗ Giải Nguyên kỳ Thi Hương, đứng đầu trường thi!' : `Bảng vàng đề tên, đỗ Cử Nhân kỳ Thi Hương (${sc}/9 điểm)!`, 'promo');
    }
    if (sc >= 3) { addStat('fam', 5); return mgOutcome('📄 Tú Tài', detail, '+5 Danh Vọng nhưng chưa được dự Thi Hội, phải thi Hương lại.', `Thi Hương chỉ đỗ Tú Tài (${sc}/9 điểm), chưa đủ để vào Thi Hội.`, 'normal'); }
    addStat('int', 1);
    return mgOutcome('📉 Trượt Thi Hương', detail, '+1 Trí Tuệ vì rút kinh nghiệm. Lượt sau có thể thi lại.', `Thi Hương trượt bảng (${sc}/9 điểm).`, 'risk');
  }
   const NT = { limit: 15, time: 15, free: 6, per: 2, maxMiss: 2 };
   function ntDelta(words, misses) { return Math.max(0, words - NT.free) * NT.per - misses; }
  function ntBase() {
    const ks = state.khoaScore || {};
    return { h: ks.huong ?? (state.khoaTop && state.khoaTop.huong ? 9 : 5), o: ks.hoi ?? (state.khoaTop && state.khoaTop.hoi ? 5 : 3) };
  }
   function autoNoiTu() {
    const p = Math.min(.95, .5 + state.int / 200);
    let turn = 0, words = 0, misses = 0;
    while (turn < NT.limit && misses < NT.maxMiss) { turn++; if (Math.random() < p) words++; else misses++; }
    return [ntDelta(words, misses), words, misses];
  }
  function finishDinh(delta, words, misses, auto) {
    if(ui?.applied||ui?.cancelled)return; // REBUILD one completion per open exam
    const { h, o } = ntBase(), total = Math.max(0, h + o + delta);
    const R = total >= 23 ? ['Trạng Nguyên', 35, 3, 3] : total >= 19 ? ['Bảng Nhãn', 30, 2, 2] : total === 18 ? ['Thám Hoa', 28, 2, 2] : total >= 16 ? ['Hoàng Giáp', 25, 0, 2] : ['Đồng Tiến Sĩ', 20, 0, 1];
    const [rank, fam, intG, appoint] = R;
    state.eduLevel = 4;
    state.dinhRank = rank;
    state.dinhAppoint = appoint;
    state.khoaTop = state.khoaTop || {};
    if (rank === 'Trạng Nguyên') state.khoaTop.dinh = true;
    addStat('fam', fam); if (intG) addStat('int', intG);
    const vi = vanStartIdx(), apTitle = OFFICE_TRACKS.van.ranks[vi].title;
    let extra = '';
    if (state.career === 'si' && state.officePath === 'van' && state.rankIdx < vi) { state.rankIdx = vi; extra = ` Được bổ nhiệm ${apTitle}.`; }
    else if (state.career === 'si' && state.officePath === 'van') { state.office.merit = Math.min(100, state.office.merit + 4); state.office.trust = Math.min(100, state.office.trust + 2); extra = ' Chính Tích +4, Triều Tín +2.'; }
    else if (!state.career || (state.career === 'si' && !state.officePath)) extra = ` Khi vào Văn Quan sẽ được bổ thẳng ${apTitle}.`;
    let tam = '';
    if (state.khoaTop.huong && state.khoaTop.hoi && state.khoaTop.dinh) {
      addStat('fam', 10);
      unlockEnding('Tam Nguyên Liên Trúng', `${state.name} đỗ đầu cả Thi Hương, Thi Hội và Thi Đình năm ${state.age} tuổi.`);
      tam = ' 🏆 TAM NGUYÊN: đỗ đầu cả ba kỳ Hương, Hội, Đình, +10 Danh Vọng!';
    }
    const icon = { 'Trạng Nguyên': '🏆', 'Bảng Nhãn': '🥈', 'Thám Hoa': '🥉', 'Hoàng Giáp': '🎖️', 'Đồng Tiến Sĩ': '📜' }[rank];
    const ds = `${delta >= 0 ? '+' : '−'}${Math.abs(delta)}`;
    mgOutcome(`${icon} ${rank}`, `${auto ? `Số phận định đoạt theo Trí Tuệ ${Math.floor(state.int)}: ` : ''}Thi Hương ${h} + Thi Hội ${o} + nối từ ${ds} (${words} từ, nhỡ ${misses} lần) = <b>${total} điểm</b>.`,
      `+${fam} Danh Vọng${intG ? `, +${intG} Trí Tuệ` : ''}. Tên được khắc lên bia Tiến Sĩ.${extra}${tam}`,
      `Vinh quy bái tổ! Đỗ ${rank} kỳ Thi Đình với ${total} điểm.${extra}${tam}`, 'promo', tam ? 'end-tam-nguyen' : null);
  }
   function finishVo(kind, pts, lost, auto) {
    if(ui?.applied||ui?.cancelled)return; // REBUILD one completion per open exam
    const lv = VO_LV[kind], total = pts.reduce((a, b) => a + b, 0), passed = total >= lv.pass, top = total >= 9;
    const NAMES = ['Cử tạ', 'Bắn cung', 'Giao đấu'];
    const detail = `${auto ? `Số phận định đoạt theo Sinh Mệnh ${Math.floor(state.hp)}: ` : ''}${NAMES.map((n, i) => `${n} ${pts[i] ?? 0}`).join(' · ')}, tổng ${total}/9 (cần ${lv.pass} để đỗ).`;
    let title, reward, log, type = 'promo';
    if (kind === 'vohuong') {
      if (passed) {
        state.voLevel = Math.max(state.voLevel || 0, 1);
        addStat('fam', top ? 16 : 12); addStat('hp', top ? 2 : 1);
        title = top ? '🏅 Đỗ đầu Võ Cử Nhân' : '🎖️ Võ Cử Nhân';
        reward = `+${top ? 16 : 12} Danh Vọng, +${top ? 2 : 1} Sinh Mệnh. Mở đường Võ Quan trong nhánh Sĩ (bắt đầu từ Cửu Phẩm), được dự Thi Hội võ.`;
        log = top ? 'Đỗ đầu kỳ Thi Hương võ, đạt danh Võ Cử Nhân!' : 'Đỗ Võ Cử Nhân kỳ Thi Hương võ!';
      } else { addStat('hp', 1); title = '📉 Trượt Thi Hương võ'; reward = '+1 Sinh Mệnh vì đã rèn luyện. Lượt sau có thể thi lại.'; log = `Thi Hương võ chưa đỗ (${total}/9 điểm).`; type = 'risk'; }
    } else {
      if (passed) {
        state.voLevel = 2; state.voTop = top;
        addStat('fam', top ? 30 : 25); addStat('hp', top ? 3 : 2);
        const ap = voStartIdx(), apTitle = OFFICE_TRACKS.vo.ranks[ap].title;
        let extra = '';
        if (state.career === 'si' && state.officePath === 'vo' && state.rankIdx < ap) { state.rankIdx = ap; state.office.martial = Math.max(state.office.martial, 38); extra = ` Được bổ nhiệm ${apTitle}.`; }
        else if (!state.career || (state.career === 'si' && !state.officePath)) extra = ` Khi vào Võ Quan sẽ được bổ thẳng ${apTitle}.`;
        title = top ? '🏆 Đỗ đầu Võ Tiến Sĩ' : '🎖️ Võ Tiến Sĩ';
        reward = `+${top ? 30 : 25} Danh Vọng, +${top ? 3 : 2} Sinh Mệnh.${extra}`;
        log = `${top ? 'Đỗ đầu' : 'Đỗ'} Võ Tiến Sĩ kỳ Thi Hội võ!${extra}`;
      } else { title = '📉 Trượt Thi Hội võ'; reward = 'Giữ danh Võ Cử Nhân, lượt sau có thể thi lại.'; log = `Thi Hội võ chưa đỗ (${total}/9 điểm).`; type = 'risk'; }
    }
    if (lost) { addStat('hp', -3); reward += ' Bị đánh bại ở vòng giao đấu: −3 Sinh Mệnh.'; log += ' Bị đánh bại ở vòng giao đấu (−3 Sinh Mệnh).'; }
    mgOutcome(title, detail, reward, log, type);
  }
   const officeClamp = (n, lo=0, hi=100) => Math.max(lo,Math.min(hi,n));
 const vanStartIdx=()=>state.eduLevel>=4?({1:0,2:2,3:4}[state.dinhAppoint]??0):0;
 const voStartIdx=()=>state.voLevel>=2?(state.voTop?4:2):0;
   function officeApplyStats(effect, moneyScale = 1) {
    const off = state.office;
    const fields = ['merit','integrity','trust','martial','glory','morale','supplies'];
    for (const key of fields) if (effect[key])
      off[key] = Math.round(officeClamp(off[key] + effect[key]) * 10) / 10;
    for (const key of ['hp','int','vir','hap','fam']) if (effect[key])
      state[key] = Math.round(officeClamp(state[key] + effect[key]) * 10) / 10;
    if (effect.money) state.money = Math.max(0,state.money + Math.round(effect.money * moneyScale));
    if (effect.scandals) off.scandals = Math.max(0,Math.min(99,off.scandals + effect.scandals));
  }

  function officeCost(event, optionIndex) {
    const style = OFFICE_STYLES[event.kind][optionIndex];
    const money = OFFICE_STYLE_EFFECTS[style].money || 0;
    return Math.round(money * (1 + event.rankIndex * 0.35));
  }

  function officeSuccessRate(event, optionIndex) {
    const off = state.office, style = OFFICE_STYLES[event.kind][optionIndex];
    const skill = state.officePath === 'van'
      ? state.int * 0.002 + off.merit * 0.0015
      : off.martial * 0.002 + off.morale * 0.001 + off.supplies * 0.0007;
    const modifier = {
      humane:0.02, strict:0, corrupt:-0.10, investigate:0.11,
      passive:-0.14, funded:0.08, diplomatic:0.10,
      aggressive:-0.07, defensive:0.04, scout:0.12,
      reform:0.03, loyal:0.05
    }[style] || 0;
    return officeClamp(0.41 + skill + off.trust*0.0009 + modifier -
      event.severity*0.055,0.10,0.95);
  }
   function officeCaseOutcome(event, optionIndex) {
    if (!state || state.career !== 'si' || !state.officePath || state.office.retired) return;
    const off = state.office;
    const choiceLabel = OFFICE_ACTIONS[event.kind][optionIndex];
    const style = OFFICE_STYLES[event.kind][optionIndex];
    const cost = officeCost(event, optionIndex);
    if (cost < 0 && state.money < -cost) return;
    const before = {merit:off.merit,integrity:off.integrity,glory:off.glory,
      martial:off.martial,trust:off.trust,money:state.money};
    const success = Math.random() < officeSuccessRate(event, optionIndex);
    officeApplyStats(OFFICE_STYLE_EFFECTS[style],1 + event.rankIndex * 0.35);
    if (success) {
      officeApplyStats(state.officePath === 'van'
        ? {merit:2.2,integrity:style==='corrupt'?-1:0.8,trust:0.8,fam:0.9}
        : {glory:2.5,trust:0.8,fam:0.9,morale:0.8});
    } else {
      officeApplyStats(state.officePath === 'van'
        ? {merit:-1.5,integrity:style==='corrupt'?-1.5:-1.2,trust:-1.5,fam:-0.8} :
        {glory:-1.5,trust:-1.5,fam:-0.8,morale:-2,supplies:-2});
      if (style === 'corrupt') officeApplyStats({scandals:1,trust:-2});
      if (style === 'aggressive') officeApplyStats({hp:-2,glory:-2});
    }
    if (!off.seen.includes(event.id)) off.seen.push(event.id);
    off.examined++;
    const delta = key => Math.round((off[key]-before[key])*10)/10;
    off.history.push({
      id:event.id+officeDutyPeriodTag(),title:event.title,age:state.age,
      option:choiceLabel,success,path:state.officePath,
      meritDelta:delta('merit'),integrityDelta:delta('integrity')
    });
    if (off.history.length > 100) off.history.shift();
    const result = success ? 'Công vụ đã được giải quyết ổn thỏa.' :
      'Việc xử lý gây biến động, có người bất bình hoặc thiệt hại.';
    const showDelta = v => (v>0?'+':'')+v.toLocaleString('vi-VN',{maximumFractionDigits:1});
    const statLines=state.officePath==='van'
      ? ['Chính Tích '+showDelta(delta('merit')),'Thanh Liêm '+showDelta(delta('integrity'))]
      : ['Quân Công '+showDelta(delta('glory')),'Võ Nghệ '+showDelta(delta('martial'))];
    statLines.push('Triều Tín '+showDelta(delta('trust')));
    const cashDelta=Math.round(state.money-before.money);
    if(cashDelta)statLines.push('Ngân bạc '+(cashDelta>0?'+':'−')+formatMoney(Math.abs(cashDelta)));
    addLog('🏛️ ' + event.title + ' — ' + choiceLabel + '. ' + result +
      ' '+statLines.join(' · ')+'.',success ? 'lucky' : 'risk');
 return true;}
 function promote(){
       const off = state.office, path = state.officePath;
      if (off.retired || off.suspended > 0) return;
      const ranks = OFFICE_TRACKS[path].ranks;
      const nextOffice = ranks[state.rankIdx + 1];
      if (!nextOffice) return;
      state.ap--;
      const basic = state.fam >= nextOffice.reqFam &&
        off.trust >= nextOffice.reqTrust && off.tenure >= nextOffice.reqTenure;
      const qualified = basic && (path === 'van'
        ? state.int >= nextOffice.reqInt && off.merit >= nextOffice.reqMerit && off.integrity >= 20
        : off.martial >= nextOffice.reqMartial && off.glory >= nextOffice.reqGlory &&
          off.morale >= nextOffice.reqMorale && off.supplies >= 15);
      if (!qualified) {
        addLog('Tấu xin thăng ' + nextOffice.title + ' chưa được duyệt: thiếu năng lực, công tích, tín nhiệm hoặc thâm niên.', 'risk');
      } else {
        const approval = officeClamp(0.50 + off.trust*.003 + off.integrity*.001 -
          off.scandals*.045,0.15,0.95);
        if (Math.random() < approval) {
          state.rankIdx++;
          off.tenure = 0;
          off.trust = officeClamp(off.trust + 2);
          state.hap = officeClamp(state.hap + 8);
          addLog('🏛️ Triều đình chuẩn tấu! Vinh thăng ' + nextOffice.title +
            ' sau kỳ khảo khóa công tích.', 'promo');
        } else {
          off.trust = officeClamp(off.trust - 1);
          addLog('Sớ thăng phẩm bị lưu lại vì phe phái và sự xét nét của triều đình. Có thể xin lại kỳ sau.', 'risk');
        }
      }
      renderUI();
      return;
 }
 function appoint(path){
 if(!OFFICE_TRACKS[path]||s.career||!(path==='van'?state.eduLevel>=3:state.voLevel>=1))return false;
 s.career='si';state.officePath=path;state.rankIdx=path==='van'?vanStartIdx():voStartIdx();
 const off=state.office;
 if(path==='vo'&&state.voLevel>=1)off.martial=Math.max(off.martial,22+state.voLevel*8);
 if(state.rankIdx>0){off.trust=Math.max(off.trust,20+state.rankIdx*7);off.merit=Math.max(off.merit,state.rankIdx*8);off.glory=Math.max(off.glory,state.rankIdx*8);off.martial=Math.max(off.martial,12+state.rankIdx*9);}
 off.tenure=0;addLog('📜 Bước vào '+OFFICE_TRACKS[path].name+', nhận chức '+OFFICE_TRACKS[path].ranks[state.rankIdx].title+'.','promo');return true;
 }
 const officeDutyPeriodTag=()=> '@office-half-'+Math.floor(state.lifetimeTurns/2);
 function remaining(){return Math.max(0,3-state.office.history.filter(h=>typeof h.id==='string'&&h.id.endsWith(officeDutyPeriodTag())).length);}
   const KHAO = [
    { q: 'Tiên học lễ, hậu học ___', ok: 'văn', bad: ['chữ', 'võ', 'nghề'], why: 'Trước học lễ nghĩa làm người, sau mới học văn chương chữ nghĩa.' },
    { q: 'Uống nước nhớ ___', ok: 'nguồn', bad: ['sông', 'giếng', 'mưa'], why: 'Hưởng thành quả thì phải nhớ tới người làm ra nó.' },
    { q: 'Có công mài sắt, có ngày nên ___', ok: 'kim', bad: ['dao', 'kiếm', 'búa'], why: 'Kiên trì mài thanh sắt to thành cây kim nhỏ, việc khó mấy cũng làm được.' },
    { q: 'Ăn quả nhớ kẻ trồng ___', ok: 'cây', bad: ['hoa', 'rau', 'lúa'], why: 'Nhớ ơn người đã gây dựng cho mình.' },
    { q: 'Học thầy không tày học ___', ok: 'bạn', bad: ['sách', 'cha', 'chữ'], why: 'Bạn bè gần gũi hằng ngày, học lẫn nhau được rất nhiều.' },
    { q: 'Không thầy đố mày làm ___', ok: 'nên', bad: ['được', 'giàu', 'quan'], why: 'Đề cao công ơn người thầy.' },
    { q: 'Gần mực thì đen, gần đèn thì ___', ok: 'rạng', bad: ['đỏ', 'nóng', 'vàng'], why: 'Chơi với người tốt thì mình tốt lên, chơi với người xấu thì nhiễm thói xấu.' },
    { q: 'Đi một ngày đàng, học một sàng ___', ok: 'khôn', bad: ['chữ', 'gạo', 'lúa'], why: 'Đi nhiều nơi thì mở mang hiểu biết.' },
    { q: 'Muốn sang thì bắc cầu ___', ok: 'kiều', bad: ['tre', 'gỗ', 'đá'], why: 'Câu đầu của "Muốn sang thì bắc cầu kiều, muốn con hay chữ thì yêu lấy thầy".' },
    { q: 'Lá lành đùm lá ___', ok: 'rách', bad: ['khô', 'vàng', 'úa'], why: 'Người khá giả đùm bọc người khó khăn.' }
  ];
  const DICT_RAW = 'an toàn|an ninh|an ủi|an khang|an nhàn|an tâm|an cư|an bình|an phận|an dưỡng|an vui|ăn uống|ăn mặc|ăn chơi|ăn ở|ăn nói|ăn năn|ăn mừng|ăn khớp|ăn chay|anh hùng|anh em|anh tài|anh dũng|anh minh|anh linh|anh chị|ánh sáng|ánh trăng|ánh mắt|ánh nắng|ảnh hưởng|âm thanh|âm nhạc|âm dương|âm mưu|âm thầm|âm lịch|ấm áp|ấm no|ấm cúng|ấm trà|ân nhân|ân tình|ân huệ|ân cần|ân hận|ân oán|âu yếm|âu lo|ấn tượng|ấp ủ|ba hoa|bà con|bà ngoại|bà nội|bà lão|bác sĩ|bác học|bạc tình|bạc mệnh|bạc trắng|bài học|bài thơ|bài văn|bài hát|bài thuốc|bài vở|bàn bạc|bàn ghế|bàn tay|bàn chân|bàn cờ|bàn thờ|bản lĩnh|bản đồ|bản chất|bản tính|bản thân|bản làng|bán buôn|bán hàng|bạn bè|bạn đời|bạn học|bạn hữu|bảng vàng|bánh chưng|bánh bao|bánh mì|bánh xe|bánh trôi|bánh dày|bao la|bao dung|bao bọc|bao quanh|báo đáp|báo ân|báo thù|báo hiếu|bảo vệ|bảo tồn|bảo đảm|bảo bối|bảo vật|bảo ban|bát ngát|bát canh|bát cơm|bày tỏ|bắc cầu|bằng hữu|bằng lòng|bằng cấp|bằng phẳng|bắt đầu|bắt buộc|bắt tay|bất công|bất ngờ|bất tử|bất khuất|bầu trời|bầu bạn|bé nhỏ|bên cạnh|bên ngoài|bên trong|bến đò|bến sông|bến thuyền|bền vững|bền bỉ|bệnh tật|bệnh nhân|bếp lửa|bếp núc|biên cương|biên giới|biên ải|biển cả|biển khơi|biết ơn|biết điều|bình an|bình yên|bình minh|bình dân|bình thường|bình phong|bình tĩnh|bình đẳng|bóng tối|bóng mát|bóng dáng|bóng đèn|bông hoa|bông lúa|bồi đắp|bồi thường|bổ ích|bổ sung|bộ đội|bốn phương|bờ biển|bờ sông|bờ cõi|bờ tre|bụi bặm|bùn lầy|buồn bã|buồn rầu|buổi sáng|buổi chiều|buổi tối|buôn bán|bước đi|bước chân|bức tranh|bức thư|bức tường|bưu điện|bữa cơm|bữa ăn|bút mực|bút lông|ca dao|ca hát|ca sĩ|ca khúc|ca ngợi|cá nhân|cá tính|cá chép|cà phê|cách mạng|cách thức|cải cách|cải thiện|cảm ơn|cảm động|cảm xúc|cảm tình|cảm phục|cam kết|cam chịu|can đảm|can thiệp|can ngăn|cán bộ|canh gác|canh giữ|canh tác|canh cửi|cánh đồng|cánh cửa|cánh tay|cánh chim|cảnh sắc|cảnh giác|cảnh vật|cao cả|cao quý|cao thượng|cao sang|cáo biệt|cát bụi|cày cấy|cày ruộng|cây cối|cây cầu|cây cỏ|cây tre|cây đa|cắt đứt|căn nhà|căn bản|căn dặn|cân bằng|cân nhắc|cần cù|cần mẫn|cẩn thận|cấp bách|cầu nguyện|cầu cứu|cầu vồng|cầu tre|cầu kỳ|cậu bé|chăm chỉ|chăm sóc|chăn nuôi|chăn trâu|chân thành|chân lý|chân trời|chân thật|chật vật|châu báu|chén trà|chèo thuyền|chèo đò|chí khí|chí hướng|chí công|chỉ huy|chỉ dẫn|chỉ bảo|chia sẻ|chia ly|chia tay|chiến đấu|chiến thắng|chiến tranh|chiến lược|chiến binh|chiến công|chiếu cố|chiếu chỉ|chim chóc|chim én|chính trực|chính nghĩa|chính sách|chính quyền|chính đáng|chịu khó|chịu đựng|chợ búa|chợ phiên|chờ đợi|chơi đùa|chủ nhân|chủ quan|chủ động|chủ ý|chú ý|chúc mừng|chúc phúc|chung thủy|chung sức|chung tay|chùa chiền|chuyên cần|chuyện trò|chữ nghĩa|chữ viết|chứng cứ|chứng nhân|cô đơn|cô gái|cô nương|cô giáo|cổ kính|cổ vũ|cổ truyền|cổ tích|cố gắng|cố hương|cố đô|công lao|công bằng|công danh|công đức|công việc|công chúa|công dân|công sức|công minh|cộng đồng|cơm áo|cơm nước|cơ hội|cơ nghiệp|cơ duyên|cơn mưa|cờ tướng|cởi mở|cuộc sống|cuộc đời|cung điện|cung kính|cung đình|của cải|cửa nhà|cửa sổ|cửa hàng|cứu giúp|cứu tế|cứu nạn|cứu đói|cương quyết|cường tráng|da diết|dạ hội|dài lâu|dân gian|dân chúng|dân tộc|dân làng|dân quân|dân chủ|dẫn đường|dẫn dắt|dâng hiến|dập tắt|dấu hiệu|dấu chân|dấu vết|dạy dỗ|dạy học|dạy bảo|dễ dàng|dễ thương|dịu dàng|dinh thự|dịp may|diệt trừ|doanh nhân|du lịch|du học|du ngoạn|dũng cảm|dũng sĩ|dũng khí|duyên phận|duyên dáng|duyên nợ|dư dả|dự định|dự đoán|dựng nước|dược liệu|dương gian|dòng sông|dòng họ|dòng nước|dòng dõi|đa tạ|đa số|đa tài|đá quý|đại dương|đại sự|đại nghĩa|đại phu|đại gia|đàn bà|đàn ông|đàn hát|đàn tranh|đàn bầu|đàm đạo|đàm phán|đảm bảo|đảm đang|đánh giá|đánh cờ|đánh đàn|đánh giặc|đạo lý|đạo đức|đạo sĩ|đạo nghĩa|đạt được|đau đớn|đau khổ|đắp đê|đặc biệt|đặc sản|đăng quang|đắng cay|đấu tranh|đầu tiên|đầu óc|đầu tư|đầy đủ|đất nước|đất đai|đất trời|đất liền|đẹp đẽ|đẹp đôi|đê điều|đêm khuya|đêm trăng|đền đài|đền bù|đền ơn|đền thờ|đi học|đi đường|đi xa|điềm tĩnh|điều hòa|điều khiển|định cư|định mệnh|đình làng|đọc sách|đoàn kết|đoàn viên|đói khổ|đón tiếp|đông đúc|đồng bào|đồng lòng|đồng ruộng|đồng tiền|đồng hương|đồng đội|đồng ý|đồng tâm|đồng cỏ|đỗ đạt|độ lượng|đối đáp|đối xử|đổi mới|đội ngũ|đơn giản|đơn sơ|đời sống|đời người|đợi chờ|đúng đắn|đức độ|đức hạnh|đức tính|đường đi|đường xa|đường phố|đường làng|em bé|êm đềm|êm ấm|êm ái|ga tàu|gà gáy|gánh vác|gánh nặng|gánh hàng|gạo nếp|gạo tẻ|gan dạ|gần gũi|gặp gỡ|gầy gò|ghi nhớ|ghi chép|gia đình|gia tộc|gia sản|gia phả|gia nhân|gia giáo|gia vị|gia phong|giá trị|giai điệu|giải thưởng|giải quyết|giải nguyên|giải thích|gian nan|gian khổ|gian dối|gian hàng|giản dị|giang sơn|giảng dạy|giao lưu|giao thương|giao tiếp|giáo dục|giàu có|giàu sang|giấc mơ|giấc ngủ|giận dữ|giấy mực|giếng nước|giỏi giang|gió mùa|giọng hát|giọt lệ|giúp đỡ|giữ gìn|gốm sứ|gương mẫu|gương mặt|hạ giới|hai bên|hài hòa|hài lòng|hàm ơn|hạn hán|hàng xóm|hàng hóa|hàng rào|hành động|hành trang|hành trình|hạnh phúc|hào hùng|hào kiệt|hào phóng|hát ru|hậu bối|hậu quả|hậu thế|hậu duệ|hiền hòa|hiền tài|hiền lành|hiền triết|hiếu thảo|hiếu học|hiểu biết|hiệp sĩ|hiệp nghĩa|hình ảnh|hòa bình|hòa thuận|hòa giải|hòa hợp|họa sĩ|học trò|học hành|học thức|học vấn|học sinh|hoa đào|hoa sen|hoa mai|hoa quả|hoàng đế|hoàng hôn|hoàng cung|hoàng tử|hoang dã|hoàn thành|hoạn nạn|hội họa|hội ngộ|hội làng|hồi hương|hồn nhiên|hồng nhan|hơi ấm|hơn thua|hùng vĩ|hùng mạnh|huynh đệ|hương thơm|hương hỏa|hướng dẫn|hữu ích|hưng thịnh|kế sách|kế hoạch|kết bạn|kết quả|kết thúc|kết duyên|kết giao|kiên nhẫn|kiên cường|kiên trì|kiến thức|kiếm tiền|kiếm thuật|kim loại|kim chỉ|kinh thành|kinh nghiệm|kinh doanh|kinh tế|kinh sử|kính trọng|kính yêu|kỳ thi|kỳ vọng|kỳ diệu|kỷ niệm|kỷ luật|kỹ năng|kỹ thuật|kẻ sĩ|khách quý|khách quan|khai hoang|khai tâm|khai trương|khang trang|khám phá|khát vọng|khen ngợi|khéo léo|khí phách|khí hậu|khiêm tốn|khỏe mạnh|khoa cử|khoa học|khoan dung|khôn ngoan|khởi đầu|khu vườn|khuyên răn|khung cảnh|khúc hát|lá cờ|lá thư|lạc quan|làm việc|làm ăn|làm người|làm chủ|lành mạnh|làng quê|làng xóm|làng nghề|lãnh đạo|lãnh thổ|lao động|lão làng|lấp lánh|lễ hội|lễ nghi|lễ phép|lễ vật|lịch sử|liêm chính|liên kết|lính canh|linh hồn|linh thiêng|lò rèn|lò gốm|lòng dân|lòng tin|lòng tốt|lo lắng|lời hứa|lời khuyên|lời nói|lợi ích|luật lệ|lúa gạo|lương thực|lương tâm|lương thiện|lưu giữ|lý tưởng|lý lẽ|may mắn|mạnh mẽ|mát mẻ|mặt trời|mặt trăng|mâm cơm|mầm non|mẫu mực|mây trời|mến khách|miền quê|minh bạch|minh chủ|mong muốn|mong ước|mộc mạc|mơ ước|mùa xuân|mùa thu|mùa hạ|mùa đông|mùa màng|mưa gió|mưa xuân|mưu kế|mực tàu|mẹ hiền|nam nhi|năm tháng|năng lực|nặng nề|nấu ăn|nền móng|nết na|nghề nghiệp|nghề nông|nghệ thuật|nghệ nhân|nghi lễ|nghĩa khí|nghĩa vụ|nghĩa tình|nghỉ ngơi|ngọc ngà|ngọn núi|ngọn lửa|ngôi nhà|ngôi sao|ngôn ngữ|ngợi ca|người dân|người thân|nguồn gốc|nguồn nước|nguyên khí|nguyện vọng|nhà cửa|nhà nho|nhà vua|nhân dân|nhân tài|nhân nghĩa|nhân hậu|nhân đức|nhẫn nại|nhật ký|nhiệt tình|nhớ nhung|nhu cầu|nông dân|nông nghiệp|nồng ấm|nỗ lực|nội trợ|nước nhà|nữ nhi|nước mắt|non sông|núi rừng|oai nghiêm|oan ức|ông bà|ơn nghĩa|ơn huệ|phát triển|phẩm hạnh|phẩm chất|phép tắc|phiên chợ|phong cảnh|phong tục|phong ba|phố phường|phú quý|phúc đức|phụ huynh|phụ mẫu|phương hướng|phương xa|quan lại|quan trọng|quan tâm|quan thanh|quân sĩ|quân đội|quê hương|quê nhà|quốc gia|quý giá|quý nhân|quý báu|quyết tâm|quyết định|rạng rỡ|ruộng đồng|ruộng lúa|rèn luyện|rộng lượng|rộng rãi|rừng núi|rừng tre|sách vở|sáng tạo|sáng suốt|sáng sớm|sau này|say mê|sắc đẹp|sĩ tử|sĩ phu|sinh viên|sinh sống|sinh nhật|sinh mệnh|sơn hà|sơn thủy|sông núi|sống động|sức khỏe|sức mạnh|sự nghiệp|sự thật|tài năng|tài hoa|tài sản|tài giỏi|tài đức|tâm hồn|tâm huyết|tâm sự|tận tâm|tấm lòng|tập luyện|thầy giáo|thầy thuốc|thầy đồ|thanh bình|thanh liêm|thanh niên|thanh danh|thành công|thành thật|thành tâm|thân thiết|thân thể|thần tiên|thật thà|thế giới|thi cử|thi đỗ|thi ca|thiên nhiên|thiên tài|thiên hạ|thông minh|thông thái|thời gian|thời tiết|thơ ca|thủ đô|thuận lợi|thương mại|thương yêu|thương nhân|tiến sĩ|tiền bạc|tiếng nói|tiếng hát|tình yêu|tình bạn|tình cảm|tình nghĩa|tinh thần|toàn dân|tôn trọng|tốt đẹp|trang phục|trạng nguyên|tre làng|triều đình|trí tuệ|trí thức|trung thành|trung thực|truyền thống|trường học|tuổi thơ|tuổi trẻ|tương lai|tự do|tử tế|uy tín|uy nghiêm|ước mơ|ước nguyện|văn chương|văn hóa|văn minh|văn nhân|vận mệnh|vất vả|vẻ đẹp|vinh quang|vinh hiển|vua chúa|vui vẻ|vững vàng|vườn tược|vườn rau|xa xôi|xã hội|xanh tươi|xây dựng|xóm làng|xuân sắc|xuất sắc|xuất thân|yên bình|yên ả|yên vui|yêu thương|ý chí|ý nghĩa|ban ngày|ban đêm|ban phát|ban thưởng|binh lính|binh khí|binh pháp|binh sĩ|biệt danh|biệt tài|bào chữa|bách khoa|bách tính|bách niên|bè bạn|bù đắp|bù trừ|bạch mã|bạch kim|bối cảnh|bối rối|cay đắng|chiều chuộng|chiều tà|chiều hôm|chúa công|chúng sinh|chúng ta|chương trình|chất lượng|chất liệu|chất phác|chị em|con người|con cháu|con đường|con trai|con gái|con thuyền|có ích|có lẽ|có tình|cõi lòng|cõi trần|cù lao|cúng giỗ|cúng dường|cư dân|cư xử|cạnh tranh|cả nhà|cả đời|cỏ cây|cối xay|cử nhân|cử chỉ|cử tạ|danh dự|danh tiếng|danh vọng|danh nhân|danh lam|danh sách|dao động|diệu kỳ|do dự|dung nhan|dung hòa|dung mạo|dày dặn|dáng điệu|dáng vẻ|dưỡng sinh|dưỡng dục|dặn dò|dỗ dành|dục vọng|dữ dội|giác ngộ|giặc giã|giới thiệu|giới hạn|gìn giữ|gò đống|gắng sức|gốc gác|gốc rễ|gỡ rối|hiến dâng|hiến tặng|hiển vinh|hiển hách|hiệu quả|hiệu lệnh|huy hoàng|huy động|huyết thống|huyết mạch|hà tiện|hóa trang|hóa giải|hôn nhân|hôn lễ|hưởng thụ|hưởng ứng|hận thù|họ hàng|hỏa hoạn|hỏa tốc|hợp tác|hợp lý|hợp nhất|hứa hẹn|khiển trách|khuất phục|khó khăn|khó nhọc|khơi dậy|khơi nguồn|khổ cực|khổ luyện|khổ tâm|kiệt sức|kiệt tác|ký ức|ký kết|la bàn|la hét|lai lịch|liền kề|loại bỏ|luyện tập|luyện võ|ly biệt|ly hương|lánh nạn|lâu dài|lâu đài|lâu năm|lông vũ|lĩnh vực|lĩnh hội|lắng nghe|lắng đọng|lẽ phải|lệ làng|lệ phí|lửa trại|lực lượng|lực sĩ|mai mối|mai sau|mê say|mạng sống|mẫn cán|mẫn tiệp|mặc cả|mặc niệm|mệnh lệnh|mệnh danh|mới mẻ|mở mang|mở cửa|mở đầu|mừng rỡ|mừng thọ|nan giải|nghiêm khắc|nghiêm trang|nghiêm túc|ngoan ngoãn|ngoan cường|ngoài trời|ngoại giao|ngoại thành|ngà voi|ngăn cản|ngăn nắp|ngăn chặn|ngũ cốc|ngũ hành|ngộ nhận|ngờ vực|ngữ văn|nhan sắc|nhi đồng|nho sĩ|nho học|nho nhã|nhàn hạ|nhàn nhã|nhạc cụ|nhạc sĩ|nhắc nhở|nhỏ bé|nhỏ nhẹ|niên học|niên khóa|no ấm|no đủ|nuôi dưỡng|nuôi dạy|nói năng|nói chuyện|năn nỉ|nương tựa|nương rẫy|nạn nhân|nạn đói|nắng mai|nắng hạn|nếp nhà|nếp sống|nề nếp|nợ nần|oán hận|oán than|phu nhân|phu thê|phu xe|phá hoại|phán xét|phán quyết|phê duyệt|phê bình|phóng khoáng|phường hội|phận sự|phẳng lặng|phục vụ|phục hồi|phục sinh|quang cảnh|quang vinh|quanh năm|quanh co|quyền lực|quyền lợi|quả cảm|quả quyết|rau muống|rau cải|răn dạy|sang trọng|sang năm|sao sáng|sung túc|sung sướng|suốt đời|sơ khảo|sơ sinh|sản xuất|sản vật|số phận|số mệnh|sổ sách|sớm hôm|sớm khuya|sứ giả|sứ mệnh|sứ thần|sử sách|sử thi|sử dụng|tay nghề|tay chân|thiết tha|thiết kế|thiện tâm|thiện chí|thiện ác|thu hoạch|thu thuế|thu hút|thua thiệt|thuyền chài|thuyền buồm|thuyền rồng|thuốc men|thuốc bắc|thái bình|thái độ|thái tử|tháng năm|thích thú|thù hận|thù địch|thúc giục|thơm tho|thơm ngon|thư phòng|thư sinh|thư pháp|thư viện|thư tịch|thường dân|thường ngày|thưởng thức|thưởng phạt|thượng thư|thượng võ|thượng lưu|thảo luận|thảo dược|thầm lặng|thận trọng|thắng lợi|thắng cảnh|thể lực|thể diện|thịnh vượng|thịnh trị|thống nhất|thống lĩnh|thổ dân|thờ cúng|thờ phụng|thủy lợi|thủy chung|thủy thủ|thức khuya|thức tỉnh|thực hành|thực tế|thực lòng|tin tưởng|tin cậy|tiên sinh|tiên tri|tiên nữ|tiếp đón|tiếp nối|tiếp sức|tiết kiệm|tiết hạnh|tiết trời|tranh luận|tranh tài|tranh giành|triết lý|triết học|triển vọng|trong sạch|trong sáng|trong lành|trà xanh|trà đạo|tráng sĩ|tráng lệ|trâu bò|trì hoãn|trình độ|trình bày|trò chơi|trò chuyện|trôi chảy|trôi nổi|trăng rằm|trắng trong|trẻ thơ|trẻ trung|trẻ con|trị vì|trị thủy|trọng dụng|trọng thị|trời đất|trợ giúp|trợ cấp|trực tiếp|tàu thuyền|tác phẩm|tác giả|tích lũy|tích cực|tích trữ|tín nhiệm|tín ngưỡng|tính toán|tính cách|tính tình|tĩnh lặng|tĩnh tâm|tư duy|tư tưởng|tư cách|tươi tắn|tươi cười|tướng quân|tướng sĩ|tường thành|tưởng nhớ|tưởng tượng|tượng đài|tạ ơn|tạ lễ|tạo hóa|tạo dựng|tế lễ|tế bần|tỏ lòng|tỏ tình|tối tăm|tốn kém|tồn tại|tộc trưởng|tục ngữ|tục lệ|viên chức|viên mãn|viết văn|viết thư|việc làm|vàng bạc|vàng son|vĩ đại|vĩ nhân|vũ khí|vũ trụ|vũ công|vấn đề|vật chất|vật phẩm|vật lộn|vệ binh|vệ sinh|vị trí|vị tha|vị quan|vở kịch|vụ mùa|xe ngựa|xe trâu|xôi gấc|xúc động|xử án|xử lý|ái mộ|ái quốc|áo dài|áo gấm|áo mão|áp lực|ích lợi|điện thờ|điệu múa|điệu hát|đài các|đào tạo|đào hoa|đáng yêu|đáng quý|đáp ứng|đáp lễ|đèn lồng|đèn dầu|đò ngang|đô thành|đô hộ|đôi bạn|đôi lứa|đế vương|đệ tử|đồ đạc|đồ đệ|động viên|động lực|đỡ đần|đủ đầy|bỏ qua|cháu chắt|chức vụ|chức sắc|chữa bệnh|chữa cháy|cười đùa|cực khổ|cực kỳ|diện mạo|duy nhất|duy trì|dụng cụ|dụng binh|giả dối|giỗ tổ|gấm vóc|hộ vệ|hộ tống|khảo thí|khảo sát|khắc ghi|khắc khổ|lam lũ|luận văn|luận bàn|lặng lẽ|lặng im|mang ơn|mang theo|mãn nguyện|mối tình|mộ phần|ngày mai|ngày xưa|ngày tháng|ngày đêm|ngựa chiến|nghe lời|nghe ngóng|nhất định|nhất trí|nhận thức|nhận lời|nhẹ nhàng|nhọc nhằn|nối tiếp|nối dõi|nổi tiếng|nổi danh|pháp luật|pháp sư|phòng thủ|phòng bệnh|phải chăng|rối ren|sạch sẽ|tha thứ|tha thiết|than thở|thuế má|thú vị|thú vui|thụ hưởng|tiện lợi|toán học|trai tráng|tri thức|tri ân|tri kỷ|tri phủ|tri huyện|trách nhiệm|trưởng thành|trưởng lão|trần gian|trần thế|trụ cột|tặng phẩm|tỉnh táo|viện trợ|võ nghệ|võ quan|võ sĩ|võ đài|võ công|vương quốc|vương giả|xét xử|đề bài|đề thi|đề cao|đề nghị|ứng xử|ứng thí|học tập|học giả|học hỏi|học phí|nhà thơ|nhà văn|nhà giàu|thầy trò|sinh hoạt|sinh tồn|sinh thời|viên ngọc|tâm trạng|tâm linh|tâm đắc|tình thân|tình thương|thương tiếc|thương binh|trí nhớ|trí khôn|thân mật|thân phận|đời đời|nước non|non nước|non xanh|người hiền|người lớn|hoa văn|hoa hồng|hoa lá|lá chắn|trăng sáng|sáng sủa|nhà quan|quan văn|quan võ|văn võ|võ tướng|tướng lĩnh|cờ vua|vua quan|quan huyện|huyện lệnh|mùa lúa|lúa mì|gạo trắng|nước mắm|mắm muối|muối mặt|cơm canh|canh giờ|giờ giấc|giấc mộng|mộng mơ|mơ màng|màu sắc|sắc lệnh|lệnh vua|ngọc bích|bích họa|họa tiết|tiết mục|mục đích|đích thực|thực phẩm|phẩm giá|giá cả|cả thảy|đều đặn|an lạc|an táng|ân nghĩa|ẩn sĩ|ẩn dật|ba mươi|bài ca|bàn luận|báo tin|bầy đàn|bề trên|binh đao|bố mẹ|bồi dưỡng|bộ hành|bộ binh|cai trị|cái đẹp|can gián|canh nông|cao cường|cay nghiệt|cày bừa|cấm đoán|cần thiết|cầu hôn|cầu mong|cẩn trọng|cha mẹ|cha con|cha ông|chăm lo|chất chứa|chén rượu|chí sĩ|chiến trường|chiêu đãi|chiêu mộ|chiêu hiền|chính sự|cho phép|chống giặc|chồng con|chủ tướng|chủ quyền|chúc thọ|chương hồi|có mặt|công chính|công thần|cung nữ|cứu nước|cười nói|cưỡi ngựa|cưới hỏi|cướp bóc|dâng hương|dâng sớ|dệt vải|dịu hiền|di sản|di chúc|dũng mãnh|duyên số|dư thừa|dừng chân|dựng nhà|dưới trướng|giả vờ|giai nhân|giam cầm|giang hồ|giao hảo|giáo huấn|giấy bút|giọng nói|giông bão|gia truyền|gian thần|gió bấc|gió đông|gửi gắm|hạ sĩ|hàng ngày|hành quân|hảo hán|hát ca|hầu hạ|hậu đãi|hiền hậu|hiếu khách|hiệp khách|hình phạt|hình dáng|hoài bão|hoàng hậu|hồ nước|hội họp|hy vọng|hy sinh|im lặng|ít ỏi|ích kỷ|kẻ thù|kẻ trộm|kế thừa|kết nghĩa|khách khứa|khai sáng|khai thác|khảng khái|khen thưởng|khí giới|khiêm nhường|khinh suất|khoan thai|khôn khéo|không gian|khởi nghĩa|khởi hành|kiên quyết|kiếm khách|kim cương|kinh sách|kỳ lạ|làm quan|làm ruộng|lão nông|lặn lội|lâm nguy|lập nghiệp|lập công|lầu các|lịch sự|liêm khiết|loan báo|lòng thành|long bào|lợi lộc|lụa là|lúa nước|luật pháp|lương y|lưu truyền|lưu luyến|lưu danh|mạnh khỏe|màu xanh|mẫu đơn|mẹ con|miếng ăn|miền núi|miền xuôi|mỏi mệt|mong đợi|món ăn|mộng ước|mưa phùn|mưu lược|mưu trí|mỹ nhân|mỹ lệ|ngai vàng|ngàn năm|ngay thẳng|ngân hà|ngân khố|ngân lượng|nghĩa hiệp|nghiên cứu|người ta|nguy hiểm|nguy nan|nguyên soái|ngưỡng mộ|nhà nước|nhà nông|nhân từ|nhân duyên|nhẫn nhịn|nhiệt huyết|như ý|nhường nhịn|nỗi buồn|nỗi niềm|nông thôn|oai phong|ông cha|phấn đấu|phong lưu|phong trần|phong nhã|phủ đệ|phú ông|phụ nữ|phụng sự|phúc lộc|phương pháp|quan sát|quan thoại|quân sư|quân tử|quân lính|quốc sự|quốc vương|quý tộc|quy củ|quyết chiến|rực rỡ|rừng rậm|ruộng vườn|rượu ngon|say sưa|sâu sắc|sẵn sàng|siêng năng|song toàn|sông ngòi|sum họp|sum vầy|suy nghĩ|suy tư|sương mù|sương sớm|tài trí|tài tử|tận tụy|tết nhất|thanh cao|thanh xuân|thành quả|thành kính|thần linh|thế gian|thiên tử|thiên đường|thiếu niên|thiếu nữ|thông cảm|thơ văn|thời thế|thời cơ|thương lượng|tiền tài|tiểu thư|tiểu nhân|tổ tiên|tổ quốc|toàn quân|tôn kính|tôn sư|trang nghiêm|trang trại|tráng niên|triều đại|trung nghĩa|trường thi|truyền thuyết|tự hào|tự tin|tương trợ|tuyệt vời|tuyệt đẹp|uy nghi|uy quyền|uy lực|ươm mầm|văn sĩ|văn học|vinh hoa|vinh dự|vô cùng|vô tận|vui mừng|vui chơi|vững chắc|vượt qua|vương triều|xa xưa|xa hoa|xinh đẹp|xứ sở|xưa nay|xương máu|yên ổn|yên tĩnh|yêu nước|yêu quý|yếu đuối|đại tướng|đại thần|đại nhân|đam mê|đầm ấm|địa vị|điềm đạm|đoàn tụ|độc lập|đồng hành|đương đầu';
  const HOI_IMGS = [
    ['hoi_01', 'Thư sinh đọc sách'], ['hoi_02', 'Ông đồ viết chữ'], ['hoi_03', 'Cày ruộng'], ['hoi_04', 'Phiên chợ quê'], ['hoi_05', 'Câu cá đầm sen'],
    ['hoi_06', 'Dệt lụa'], ['hoi_07', 'Thả diều'], ['hoi_08', 'Rước đèn Trung thu'], ['hoi_09', 'Luyện võ'], ['hoi_10', 'Thợ gốm']
  ];
  const TU = (() => {
    const list = DICT_RAW.split('|'), set = new Set(list), by = new Map();
    list.forEach(w => { const f = w.split(' ')[0]; if (!by.has(f)) by.set(f, []); by.get(f).push(w); });
    return { list, set, by };
  })();
  const deAcc = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  const tuTail = w => w.split(' ')[1];
  const tuNext = (syl, used) => (TU.by.get(syl) || []).filter(w => !used.has(w));
  function tuPick(cands, used) {
    const good = cands.filter(w => tuNext(tuTail(w), used).filter(x => x !== w).length >= 2);
    const pool = good.length ? good : cands;
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
  }
  function tuFresh(used) { return tuPick(TU.list.filter(w => !used.has(w)), used); }
  function tuParse(raw, need, used) {
    const s = raw.normalize('NFC').toLowerCase().replace(/[^\p{L}\s]/gu, ' ').trim().replace(/\s+/g, ' ');
    if (!s) return { err: 'Hãy gõ một từ.' };
    let p = s.split(' ');
    if (p.length === 1) p = [need, p[0]];
    if (p.length !== 2) return { err: 'Chỉ nhận từ hai tiếng, ví dụ «' + need + ' …».' };
    if (p[0] !== need) {
      if (deAcc(p[0]) !== deAcc(need)) return { err: `Phải bắt đầu bằng chữ «${need}».` };
      p[0] = need;
    }
    let w = p.join(' ');
    if (!TU.set.has(w)) {
      const m = (TU.by.get(need) || []).filter(x => deAcc(tuTail(x)) === deAcc(p[1]));
      if (!m.length) return { err: `«${w}» không có trong sổ từ của Bộ Lễ.` };
      w = m.find(x => !used.has(x)) || m[0];
    }
    if (used.has(w)) return { err: `«${w}» đã có người dùng rồi.` };
    return { w };
  }
  // Original inline-8 L5488: runQuiz. Body copied verbatim.
  function runQuiz(ex, done) {
    const qs = mgShuffle(ex.pool()).slice(0, 5);
    let i = 0, score = 0;
    const body = $id('mg-body');
    const time = quizTime(ex);
    const elim = 0;
    const question = () => {
      const q = qs[i];
      const removed = new Set(mgShuffle(q.bad).slice(0, elim));
      body.innerHTML = `<div class="mg-head"><span>Câu ${i + 1}/5 · Đúng ${score}</span><span id="mg-time">${time} giây</span></div>
        <div class="mg-timer"><div id="mg-bar"></div></div>
        <div class="${ex.big ? 'mg-vera' : 'mg-qtext'}"><small>${ex.label}</small><span>${q.q}</span></div>
        <div class="mg-opts" id="mg-opts"></div>
        <div class="mg-explain" id="mg-explain" hidden></div>
        <div class="mg-row" id="mg-nextrow" hidden><button class="jade" id="mg-next">${i === 4 ? 'Xem kết quả' : 'Câu tiếp theo'}</button></div>`;
      const box = $id('mg-opts');
      mgShuffle([q.ok, ...q.bad]).forEach(t => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = t;
        if (removed.has(t)) { b.disabled = true; b.classList.add('elim'); }
        b.onclick = () => answer(t);
        box.appendChild(b);
      });
      const total = time * 1000, t0 = performance.now();
      const tick = now => {
        const left = Math.max(0, total - (now - t0));
        $id('mg-bar').style.width = (left / total * 100) + '%';
        $id('mg-time').textContent = Math.ceil(left / 1000) + ' giây';
        if (left <= 0) { mg.raf = null; answer(null); return; }
        mg.raf = requestAnimationFrame(tick);
      };
      mgStop(); mg.raf = requestAnimationFrame(tick);
    };
    const answer = t => {
      mgStop();
      const q = qs[i], right = t === q.ok;
      if (right) score++;
      $id('mg-opts').querySelectorAll('button').forEach(b => {
        b.disabled = true;
        if (b.textContent === q.ok) b.classList.add('ok'); else if (b.textContent === t) b.classList.add('bad');
      });
      const ex2 = $id('mg-explain');
      ex2.innerHTML = `<b>${right ? '✅ ' + ex.right : t === null ? '⌛ Hết giờ!' : '❌ Chưa đúng.'}</b> ${q.why}`;
      ex2.hidden = false;
      $id('mg-nextrow').hidden = false;
      $id('mg-next').onclick = () => { if (i < 4) { i++; question(); } else done(score); };
      $id('mg-next').focus();
    };
    question();
  }
  // Original inline-8 L5569: runPuzzle. Body copied verbatim.
  function runPuzzle(done) {
    const N = PZ.n, M = N * N, [id, name] = HOI_IMGS[Math.floor(Math.random() * HOI_IMGS.length)];
    const { t: time } = pzTime(), lock = pzLock();
    let pos, tries = 0;
    do { pos = mgShuffle([...Array(M).keys()]); tries++; } while (pos.filter((p, i) => p === i).length > 1 && tries < 200);
    // Đủ Trí Tuệ: đúng 1 mảnh được đặt sẵn đúng chỗ và khóa lại.
    const L = lock ? Math.floor(Math.random() * M) : -1;
    if (L >= 0 && pos[L] !== L) { const j = pos.indexOf(L); [pos[L], pos[j]] = [pos[j], pos[L]]; }
    // pos[ô] = mảnh đang nằm ở ô đó
    let sel = -1, over = false;
    const body = $id('mg-body');
    body.innerHTML = `<div class="mg-head"><span>Tranh «${name}» · <span id="pz-ok"></span></span><span id="mg-time">${time} giây</span></div>
      <div class="mg-timer"><div id="mg-bar"></div></div>
      <div class="pz-wrap"><div class="pz-board" id="pz-board"></div>
        <div class="pz-side"><img class="pz-ref" src="${hoiImg(id)}" alt="Tranh mẫu"><p class="mg-tip">Bấm một mảnh rồi bấm mảnh khác để đổi chỗ.${lock ? ' Một mảnh đã được đặt đúng chỗ và khóa lại.' : ''}</p></div></div>
      <div class="mg-row"><button id="pz-stop">📜 Nộp quyển</button></div>`;
    const board = $id('pz-board'), cells = [];
    for (let c = 0; c < M; c++) {
      const d = document.createElement('button');
      d.type = 'button'; d.className = 'pz-tile';
      d.style.backgroundImage = `url(${hoiImg(id)})`;
      d.onclick = () => tap(c);
      board.appendChild(d); cells.push(d);
    }
    const right = () => pos.filter((p, i) => p === i).length;
    const paint = () => {
      cells.forEach((d, c) => {
        const p = pos[c];
        d.style.backgroundPosition = `${(p % N) * 100 / (N - 1)}% ${Math.floor(p / N) * 100 / (N - 1)}%`;
        d.classList.toggle('sel', c === sel);
        d.classList.toggle('ok', c === L);
      });
      const r = right();
      $id('pz-ok').textContent = `đúng chỗ ${r}/${M} · ${pzScore(r)} điểm`;
    };
    const tap = c => {
      if (over || c === L) return;
      if (sel < 0) { sel = c; return paint(); }
      if (sel === c) { sel = -1; return paint(); }
      [pos[sel], pos[c]] = [pos[c], pos[sel]]; sel = -1; paint();
      if (right() === M) end(true);
    };
    const total = time * 1000, t0 = performance.now();
    let left = total;
    const end = solved => {
      if (over) return; over = true; mgStop();
      board.classList.add('done');
      const r = right(), secs = Math.ceil(left / 1000);
      setTimeout(() => done(pzScore(r), r, solved ? secs : 0), solved ? 900 : 600);
    };
    const tick = now => {
      left = Math.max(0, total - (now - t0));
      $id('mg-bar').style.width = (left / total * 100) + '%';
      $id('mg-time').textContent = Math.ceil(left / 1000) + ' giây';
      if (left <= 0) { mg.raf = null; end(false); return; }
      mg.raf = requestAnimationFrame(tick);
    };
    $id('pz-stop').onclick = () => end(false);
    paint();
    mgStop(); mg.raf = requestAnimationFrame(tick);
  }
  // Original inline-8 L5660: runVanSach. Body copied verbatim.
  function runVanSach(done) {
    const qs = mgShuffle(VANSACH).slice(0, 3);
    let i = 0, score = 0;
    const body = $id('mg-body');
    const question = () => {
      const q = qs[i];
      body.innerHTML = `<div class="mg-head"><span>Đề ${i + 1}/3 · Điểm văn sách: ${score}</span><span id="mg-time">${VS_TIME} giây</span></div>
        <div class="mg-timer"><div id="mg-bar"></div></div>
        <div class="mg-qtext"><small>Quan trường ra đề</small><span>${q.q}</span></div>
        <div class="mg-opts" id="mg-opts"></div>
        <div class="mg-explain" id="mg-explain" hidden></div>
        <div class="mg-row" id="mg-nextrow" hidden><button class="jade" id="mg-next">${i === 2 ? 'Xem bảng vàng' : 'Đề tiếp theo'}</button></div>`;
      const box = $id('mg-opts');
      const elim = vsElim(i);
      mgShuffle(q.opts).forEach(o => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = o.t; b.dataset.v = o.v;
        if (elim && o.v === 0) { b.disabled = true; b.classList.add('elim'); }
        b.onclick = () => pick(o, b);
        box.appendChild(b);
      });
      const total = VS_TIME * 1000, t0 = performance.now();
      const tick = now => {
        const left = Math.max(0, total - (now - t0));
        $id('mg-bar').style.width = (left / total * 100) + '%';
        $id('mg-time').textContent = Math.ceil(left / 1000) + ' giây';
        if (left <= 0) { mg.raf = null; pick(null, null); return; }
        mg.raf = requestAnimationFrame(tick);
      };
      mgStop(); mg.raf = requestAnimationFrame(tick);
    };
    const pick = (o, b) => {
      mgStop();
      const v = o ? o.v : 0;
      score += v;
      const box = $id('mg-opts');
      box.querySelectorAll('button').forEach(x => { x.disabled = true; if (+x.dataset.v === 3 && x !== b) x.classList.add('ok'); });
      if (b) b.classList.add(v >= 2 ? 'ok' : 'bad');
      const e = $id('mg-explain');
      e.innerHTML = `<b>${o ? `${'★'.repeat(v)}${'☆'.repeat(3 - v)} +${v} điểm.` : '⌛ Hết giờ, quyển bỏ trắng: 0 điểm.'}</b> Lời phê: ${qs[i].cmt}`;
      e.hidden = false;
      $id('mg-nextrow').hidden = false;
      $id('mg-next').onclick = () => { if (i < 2) { i++; question(); } else done(score); };
      $id('mg-next').focus();
    };
    question();
  }
  // Original inline-8 L5779: runNoiTu. Body copied verbatim.
  function runNoiTu(done) {
    const body = $id('mg-body'), used = new Set(), base = ntBase();
    let turn = 0, words = 0, misses = 0, cur = null, t0 = 0, over = false;
    body.innerHTML = `<div class="mg-head"><span id="nt-turn"></span><span id="mg-time">${NT.time} giây</span></div>
      <div class="mg-timer"><div id="mg-bar"></div></div>
      <div class="nt-stat" id="nt-stat"></div>
      <div class="mg-vera"><small id="nt-who">Hoàng thượng ra chữ</small><span id="nt-word"></span></div>
      <form class="nt-form" id="nt-form" autocomplete="off"><input id="nt-in" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send"><button class="primary" type="submit">Nối</button></form>
      <div class="nt-msg" id="nt-msg"></div>
      <div class="nt-chain" id="nt-chain"></div>
      <div class="mg-row"><button id="nt-stop">📜 Nộp quyển</button></div>`;
    const inp = $id('nt-in'), chainEl = $id('nt-chain');
    const msg = (t, cls) => { const m = $id('nt-msg'); m.className = 'nt-msg ' + (cls || ''); m.innerHTML = t; };
    const chainAdd = (w, who) => { const s = document.createElement('span'); s.className = who; s.textContent = w; chainEl.prepend(s); };
    const stat = () => {
      const d = ntDelta(words, misses);
      $id('nt-turn').textContent = `Lượt ${Math.min(turn, NT.limit)}/${NT.limit} · Nhỡ ${misses}/${NT.maxMiss}`;
      $id('nt-stat').innerHTML = `Từ đã nối: <b>${words}</b>${words < NT.free ? ` (còn ${NT.free - words} từ khởi động)` : ''} · Điểm nối từ: <b>${d >= 0 ? '+' : ''}${d}</b> · Tổng: <b>${Math.max(0, base.h + base.o + d)}</b>`;
    };
    const show = (w, who) => {
      cur = w; used.add(w); chainAdd(w, 'king');
      $id('nt-who').textContent = who;
      const [a, b] = w.split(' ');
      $id('nt-word').innerHTML = `${a} <u>${b}</u>`;
      inp.placeholder = b + ' …';
    };
    const finish = () => { if (over) return; over = true; mgStop(); done(ntDelta(words, misses), words, misses); };
    const startTurn = () => {
      if (turn >= NT.limit) return finish();
      turn++; stat();
      inp.value = ''; inp.disabled = false; inp.focus();
      const total = NT.time * 1000; t0 = performance.now();
      const tick = now => {
        const left = Math.max(0, total - (now - t0));
        $id('mg-bar').style.width = (left / total * 100) + '%';
        $id('mg-time').textContent = Math.ceil(left / 1000) + ' giây';
        if (left <= 0) { mg.raf = null; timeout(); return; }
        mg.raf = requestAnimationFrame(tick);
      };
      mgStop(); mg.raf = requestAnimationFrame(tick);
    };
    const timeout = () => {
      misses++; stat();
      if (misses >= NT.maxMiss) { msg(`⌛ Hết giờ lần thứ ${misses}, trừ 1 điểm. Quan trường thu quyển.`, 'bad'); inp.disabled = true; return setTimeout(finish, 1200); }
      const f = tuFresh(used);
      msg(`⌛ Hết giờ mà chưa nối được «${tuTail(cur)}», trừ 1 điểm. Hoàng thượng ra chữ khác.`, 'bad');
      show(f, 'Hoàng thượng ra chữ mới');
      startTurn();
    };
    $id('nt-form').onsubmit = e => {
      e.preventDefault();
      if (over || inp.disabled) return;
      const r = tuParse(inp.value, tuTail(cur), used);
      if (r.err) { msg('✗ ' + r.err, 'bad'); inp.select(); return; }
      mgStop();
      used.add(r.w); words++; chainAdd(r.w, 'me');
      const gain = words > NT.free ? ` <b>+${NT.per} điểm</b>` : '';
      if (turn >= NT.limit) { stat(); msg(`✓ «${r.w}»${gain}. Đã hết ${NT.limit} lượt, quan trường thu quyển.`, 'good'); inp.disabled = true; return setTimeout(finish, 1200); }
      const reply = tuPick(tuNext(tuTail(r.w), used), used);
      if (reply) { msg(`✓ «${r.w}»${gain}. Hoàng thượng nối tiếp.`, 'good'); show(reply, 'Hoàng thượng nối'); }
      else { msg(`✓ «${r.w}»${gain}. Chữ «${tuTail(r.w)}» không ai nối được nữa, Hoàng thượng ra chữ mới.`, 'good'); show(tuFresh(used), 'Hoàng thượng ra chữ mới'); }
      startTurn();
    };
    $id('nt-stop').onclick = () => { if (!over) { inp.disabled = true; finish(); } };
    show(tuFresh(used), 'Hoàng thượng ra chữ');
    startTurn();
  }
  // Original inline-8 L5882: runDuel. Body copied verbatim.
  function runDuel(el, opts, done) {
    const maxL = 2 + Math.floor(state.hp / 40), zoneW = (12 + state.hp / 10) * (opts.zone || 1);
    const d = { r: 0, lives: maxL, ok: 0, perf: 0 };
    el.innerHTML = `<p class="mg-tip">Đối thủ tung 6 chiêu. Bấm <b>Đỡ!</b> (hoặc phím cách) khi vạch đen nằm trong vùng đỏ. Trúng giữa vùng đậm là đỡ hoàn hảo.</p>
      <div class="mg-head"><span id="mg-dr">Chiêu 1/6</span><span>Mạng: <span class="mg-hearts" id="mg-dh"></span></span></div>
      <div class="mg-track"><div class="mg-zone" id="mg-zone"><div class="mg-perfect"></div></div><div class="mg-cursor" id="mg-cur"></div></div>
      <div class="mg-fx" id="mg-dfx" aria-live="polite"></div>
      <button type="button" class="primary mg-big" id="mg-dact">🛡️ Đỡ!</button>`;
    let pos, dir, speed, zl, last, wait;
    const tick = now => {
      const dt = (now - last) / 1000; last = now;
      pos += dir * speed * dt;
      if (pos >= 100) { pos = 100; dir = -1; }
      if (pos <= 0) { pos = 0; dir = 1; }
      $id('mg-cur').style.left = pos + '%';
      mg.raf = requestAnimationFrame(tick);
    };
    const round = () => {
      zl = mgRnd(8, 92 - zoneW);
      $id('mg-zone').style.left = zl + '%'; $id('mg-zone').style.width = zoneW + '%';
      speed = 100 / (100 / (opts.base + d.r * 14) - 0.5 + (d.r >= 3 ? 0.2 : 0));
      pos = Math.random() < .5 ? 0 : 100; dir = pos === 0 ? 1 : -1;
      wait = false; last = performance.now();
      $id('mg-dr').textContent = `Chiêu ${d.r + 1}/6`;
      $id('mg-dh').textContent = '❤'.repeat(d.lives) + '♡'.repeat(maxL - d.lives);
      $id('mg-dact').disabled = false;
      mgStop(); mgBind($id('mg-dact'), block, d.r === 0 ? 500 : 0); mg.raf = requestAnimationFrame(tick);
    };
    function block() {
      if (wait) return;
      wait = true; mgStop(); $id('mg-dact').disabled = true;
      const inZ = pos >= zl && pos <= zl + zoneW, perf = inZ && Math.abs(pos - (zl + zoneW / 2)) <= zoneW * .15;
      const fx = $id('mg-dfx');
      if (perf) { d.ok++; d.perf++; fx.textContent = '✨ Đỡ hoàn hảo!'; fx.className = 'mg-fx good'; }
      else if (inZ) { d.ok++; fx.textContent = '🛡️ Đỡ được!'; fx.className = 'mg-fx good'; }
      else { d.lives--; fx.textContent = '💥 Trúng đòn! Mất 1 mạng'; fx.className = 'mg-fx bad'; }
      d.r++;
      setTimeout(() => {
        if (d.r >= 6 || d.lives <= 0) done(d.ok, d.perf, d.lives <= 0); else round();
      }, 650);
    }
    round();
    $id('mg-dact').focus();
  }
  // Original inline-8 L5928: runVo. Body copied verbatim.
  function runVo(lv, done) {
    const pts = []; let lost = false;
    const body = $id('mg-body');
    const NAMES = ['🏋️ Cử tạ', '🏹 Bắn cung', '⚔️ Giao đấu'];
    const shell = r => {
      body.innerHTML = `<div class="mg-head"><span>Vòng ${r + 1}/3: ${NAMES[r]}</span><span>Điểm: ${pts.reduce((a, b) => a + b, 0)}/9</span></div><div id="mg-vbody"></div><div class="mg-fx good" id="mg-vfx" aria-live="polite"></div>`;
      return $id('mg-vbody');
    };
    const next = r => {
      if (r >= 3) return done(pts, lost);
      const el = shell(r);
      const fin = p => { pts.push(p); $id('mg-vfx').textContent = `${NAMES[r]}: được ${p}/3 điểm.`; setTimeout(() => next(r + 1), 1100); };
      if (r === 0) lift(el, fin);
      else if (r === 1) archery(el, fin);
      else runDuel(el, { base: lv.duelBase, zone: lv.zone }, (ok, perf, l) => { lost = l; fin(ok >= 6 && perf >= 3 ? 3 : ok >= 5 ? 2 : ok >= 3 ? 1 : 0); });
    };
    function lift(el, fin) {
      el.innerHTML = `<p class="mg-tip">Nhấn liên tục để nâng quả tạ đá qua đầu trước khi hết 6 giây. Ngừng tay là tạ tụt xuống.</p>
        <div class="mg-lift"><div id="mg-lift"></div></div>
        <div class="mg-head" style="margin-top:6px"><span id="mg-liftv">0%</span><span id="mg-lifts">6.0 giây</span></div>
        <button type="button" class="primary mg-big" id="mg-act">💪 Nâng!</button>`;
      const per = 5 + state.hp / 20, total = 6000;
      let v = 0, t0 = performance.now(), last = t0, over = false;
      const end = p => { if (over) return; over = true; mgStop(); $id('mg-act').disabled = true; fin(p); };
      mgBind($id('mg-act'), () => { if (!over) v = Math.min(100, v + per); });
      const tick = now => {
        const dt = (now - last) / 1000; last = now;
        v = Math.max(0, v - lv.decay * dt);
        const t = now - t0;
        $id('mg-lift').style.width = v + '%';
        $id('mg-liftv').textContent = Math.round(v) + '%';
        $id('mg-lifts').textContent = Math.max(0, (total - t) / 1000).toFixed(1) + ' giây';
        if (v >= 100) return end(t <= 4000 ? 3 : 2);
        if (t >= total) return end(v >= 70 ? 1 : 0);
        mg.raf = requestAnimationFrame(tick);
      };
      mg.raf = requestAnimationFrame(tick);
      $id('mg-act').focus();
    }
    function archery(el, fin) {
      const s = 1 + state.hp / 200, R = [2.5 * s, 5 * s, 8 * s];
      el.innerHTML = `<p class="mg-tip">Bia chạy qua lại. Bấm Bắn khi hồng tâm đỏ nằm đúng vạch ngắm. Hồng tâm 3 điểm, vòng vàng 2, vòng đen 1. Bắn 5 mũi tên.</p>
        <div class="mg-range"><div class="mg-target" id="mg-target" style="width:${R[2] * 2}%"></div><div class="mg-aim"></div></div>
        <div class="mg-head" style="margin-top:6px"><span id="mg-arrows">Mũi tên 1/5</span><span id="mg-ascore">Tổng: 0</span></div>
        <div class="mg-fx" id="mg-afx" aria-live="polite"></div>
        <button type="button" class="primary mg-big" id="mg-act">🏹 Bắn!</button>`;
      let arrow = 0, sum = 0, ph = Math.random() * 6, last = performance.now(), wait = false;
      mgBind($id('mg-act'), () => {
        if (wait || arrow >= 5) return;
        const x = 50 + 30 * Math.sin(ph), d = Math.abs(x - 50);
        const p = d <= R[0] ? 3 : d <= R[1] ? 2 : d <= R[2] ? 1 : 0;
        sum += p; arrow++;
        $id('mg-afx').textContent = p === 3 ? '🎯 Trúng hồng tâm!' : p === 2 ? '🟡 Trúng vòng vàng' : p === 1 ? '⚫ Trúng vòng ngoài' : '💨 Trượt bia';
        $id('mg-ascore').textContent = 'Tổng: ' + sum;
        $id('mg-arrows').textContent = `Mũi tên ${Math.min(5, arrow + 1)}/5`;
        if (arrow >= 5) { mgStop(); $id('mg-act').disabled = true; fin(sum >= 12 ? 3 : sum >= 8 ? 2 : sum >= 4 ? 1 : 0); return; }
        wait = true; setTimeout(() => { wait = false; }, 450);
      });
      const tick = now => {
        const dt = (now - last) / 1000; last = now;
        ph += (lv.wBase + arrow * .35) * dt;
        $id('mg-target').style.left = (50 + 30 * Math.sin(ph)) + '%';
        mg.raf = requestAnimationFrame(tick);
      };
      mg.raf = requestAnimationFrame(tick);
      $id('mg-act').focus();
    }
    next(0);
  }
  // Original inline-8 L4778: siTuRoad. Body copied verbatim.
  function siTuRoad(kind, cont) {
    if (!['huong', 'hoi'].includes(kind) || homeOf() === 'kinh') return cont();
    const ride = (state.vehicles?.owned || []).some(id => ['horse', 'carriage', 'royal_carriage'].includes(id));
    let p = homeOf() === 'xa' ? .2 : .12; if (ride) p /= 2;
    if (Math.random() >= p) return cont();
    const t = siTu(), body = $id('mg-body');
    const lose = () => { const amt = Math.round(state.money * (.3 + Math.random() * .2)); state.money -= amt; if (amt > 0) t.pen = 1; return amt; };
    const canTalk = state.int >= 50, canFight = (state.voLevel || 0) >= 1 || state.hp >= 70;
    const done = (title, text, type) => {
      addLog('🗡️ ' + title + ': ' + text, type); saveGame();
      body.innerHTML = `<div class="mg-result"><h3>${title}</h3><p>${text}</p></div><div class="mg-row"><button class="primary" id="rob-go">Tiếp tục vào trường thi</button></div>`;
      $id('rob-go').onclick = cont;
    };
    body.innerHTML = `<div class="mg-result"><h3>🗡️ Cướp Đường</h3><p>Giữa đường tới ${EXAMS[kind].name}, một toán cướp chặn lối đòi tiền. Bạn đang mang theo ${formatMoney(state.money)}.</p></div>
      <div class="mg-row" style="flex-direction:column;align-items:stretch">
        <button id="rob-pay">💰 Nộp tiền cho qua · mất 30–50% tiền mang theo</button>
        <button id="rob-run">🏃 Bỏ chạy · ${state.hp >= 50 ? '60%' : '30%'} thoát</button>
        <button id="rob-talk" ${canTalk ? '' : 'disabled title="Cần Trí Tuệ ≥ 50 để đối đáp."'}>🗣️ Đối đáp thuyết phục · 50% được tha${canTalk ? '' : ' (cần Trí Tuệ ≥ 50)'}</button>
        <button id="rob-fight" ${canFight ? '' : 'disabled title="Cần đỗ võ cử hoặc Sinh Mệnh ≥ 70."'}>⚔️ Chống trả${canFight ? ' · 60% thắng' : ' (cần võ cử hoặc Sinh Mệnh ≥ 70)'}</button></div>`;
    $id('rob-pay').onclick = () => { const a = lose(); done('Nộp tiền cho qua', `Mất ${formatMoney(a)}, người không hề hấn gì.`, 'risk'); };
    $id('rob-run').onclick = () => {
      if (Math.random() < (state.hp >= 50 ? .6 : .3)) return done('Thoát thân', 'Chạy thoát vào rừng, giữ được túi tiền.', 'lucky');
      const a = lose(); addStat('hp', -1); done('Chạy không thoát', `Bị đuổi kịp, mất ${formatMoney(a)} và Sinh Mệnh −1.`, 'risk');
    };
    $id('rob-talk').onclick = () => {
      if (Math.random() < .5) { addStat('fam', 1); return done('Lời hay cảm hóa', 'Bọn cướp nể "ông đồ" đi thi, tha cho qua. Danh Vọng +1.', 'lucky'); }
      const a = lose(); done('Nói không lọt tai', `Bọn cướp không nghe, vẫn lấy ${formatMoney(a)}.`, 'risk');
    };
    $id('rob-fight').onclick = () => {
      if (Math.random() < .6) { const loot = 100 + Math.floor(Math.random() * 301); state.money += loot; addStat('fam', 3); return done('Đánh tan toán cướp', `Danh Vọng +3, thu được ${formatMoney(loot)} của bọn cướp.`, 'lucky'); }
      const a = lose(); addStat('hp', -2); done('Thua trận', `Bị đánh trọng thương, Sinh Mệnh −2, mất ${formatMoney(a)}.`, 'risk');
    };
  }
  // Original inline-8 L5350: siTuTalented. Body copied verbatim.
  function siTuTalented() {
    const s = state; if (!s || s.officePath || s.age < 10) return false;
    return (s.khoaTop && (s.khoaTop.khao || s.khoaTop.huong)) || ((s.eduLevel || 0) >= 2 && s.int >= Math.min(60, s.age * 2.5));
  }
  // Original inline-8 L5354: triggerSiTuEvent. Body copied verbatim.
  function triggerSiTuEvent() {
    if (!state) return false;
    const t = siTu(), yr = Math.floor(nowMonths() / 12);
    // Ân tình viên ngoại: đã làm quan thì có thể bị đòi trả ơn.
    if (state.officePath && t.sponsorOwed && t.evYear !== yr && Math.random() < .3) {
      t.evYear = yr;
      showModal('🎭 Viên Ngoại Đòi Ơn', 'Viên ngoại năm xưa lo lộ phí đi thi cho bạn nay tìm đến, nhờ bạn nâng đỡ con cháu nhà ông vào chốn quan trường.', [
        { text: '🤝 Giữ lời, nâng đỡ · Đức Hạnh −2, Danh Vọng +1', fn: () => { t.sponsorOwed = false; addStat('vir', -2); addStat('fam', 1); addLog('🎭 Giữ lời hứa với viên ngoại, nâng đỡ con cháu nhà ông.'); renderUI(); } },
        { text: '🙅 Từ chối · Danh Vọng −8 (bội ước)', fn: () => { t.sponsorOwed = false; addStat('fam', -8); addLog('🎭 Bội ước với viên ngoại, bị chê là kẻ vong ân (Danh Vọng −8).', 'risk'); renderUI(); } }
      ]);
      return true;
    }
    const eligible = siTuEligible(), talented = siTuTalented();
    if ((!eligible && !talented) || t.evYear === yr || Math.random() >= .2) return false;
    const pool = [];
    const examSoon = ['huong', 'hoi'].some(k => examAllowed0(k).ok || (!examAllowed0(k).done && (k === 'huong' ? (state.eduLevel || 0) >= 2 : (state.eduLevel || 0) >= 3)));
    if (eligible && (state.fam >= 15 || state.int >= 35) && examSoon && !t.sponsorFree && !t.sponsorOwed) pool.push('sponsor');
    if (eligible && state.int >= 40 && !(t.banUntil > nowMonths())) pool.push('cheat');
    if (eligible && state.money >= 500) pool.push('invest');
    if (talented) pool.push('bully1', 'bully2', 'bully3', 'bully4');
    if (!pool.length) return false;
    t.evYear = yr;
    const ev = pool[Math.floor(Math.random() * pool.length)], done = () => { saveGame(); renderUI(); };
    const bullied = () => {
      t.bully++;
      if (t.bully >= 3 && !t.bullyAch) { t.bullyAch = true; addStat('fam', 5); addLog('🏅 Hữu Tài Bị Đố: hiền tài từng chịu ganh ghét nay được người đời trọng vọng (Danh Vọng +5).', 'promo'); }
    };
    if (ev === 'sponsor') showModal('🎭 Nhà Giàu Đỡ Đầu', 'Một viên ngoại nghe tiếng văn hay của bạn, ngỏ ý chi trọn lộ phí kỳ thi sắp tới. Đổi lại, sau này đỗ đạt phải "nhớ ơn" nâng đỡ con cháu nhà ông.', [
      { text: '🤝 Nhận lời · miễn toàn bộ chi phí 1 kỳ Thi Hương/Hội, mang ơn', fn: () => { t.sponsorFree = true; addLog('🎭 Nhận lời viên ngoại đỡ đầu: kỳ Thi Hương/Hội tới được lo trọn chi phí.', 'lucky'); done(); } },
      { text: '🙏 Khéo từ chối · Đức Hạnh +2', fn: () => { addStat('vir', 2); addLog('🎭 Khéo từ chối lời đỡ đầu của viên ngoại (Đức Hạnh +2).'); done(); } }
    ]);
    else if (ev === 'cheat') showModal('🕯️ Lời Gạ Thi Hộ', 'Một công tử nhà giàu học kém lén tìm đến, trả 3.000 Văn nếu bạn vào trường thi làm bài thay hắn. Bị bắt thì sẽ bị cấm thi.', [
      { text: '💰 Nhận lời · +3.000 Văn, 30% bị phát hiện', fn: () => {
        if (Math.random() < .3) { t.banUntil = nowMonths() + 24; addStat('fam', -10); addLog('🕯️ Thi hộ bị quan trường phát hiện: cấm thi 2 năm, Danh Vọng −10.', 'risk'); }
        else { state.money += 3000; addLog('🕯️ Thi hộ trót lọt, nhận 3.000 Văn. Lương tâm cắn rứt.', 'risk'); }
        done(); } },
      { text: '🙅 Từ chối thẳng · Đức Hạnh +3', fn: () => { addStat('vir', 3); addLog('🕯️ Từ chối lời gạ thi hộ (Đức Hạnh +3).'); done(); } }
    ]);
    else if (ev === 'invest') showModal('🤝 Đồng Môn Rủ Góp Vốn', 'Bạn đồng môn rủ góp 500 Văn buôn chuyến giấy bút lên kinh trước mùa thi. Lời thì chia gấp đôi, lỗ thì mất trắng.', [
      { text: '💰 Góp 500 Văn · 50% nhận về 1.000 Văn', fn: () => {
        state.money -= 500;
        if (Math.random() < .5) { state.money += 1000; addLog('🤝 Chuyến hàng giấy bút trót lọt, nhận về 1.000 Văn.', 'lucky'); }
        else addLog('🤝 Chuyến hàng gặp nạn, mất trắng 500 Văn góp vốn.', 'risk');
        done(); }, disabled: state.money < 500 },
      { text: '📚 Thôi, chuyên tâm đèn sách', fn: () => { addLog('🤝 Từ chối góp vốn, chuyên tâm đèn sách.'); done(); } }
    ]);
    else if (ev === 'bully1') { bullied(); showModal('😤 Đồng Môn Ganh Ghét', 'Thấy bạn học giỏi, mấy đồng môn ganh ghét lén giấu sách, xé bài văn của bạn.', [
      { text: '😶 Nhẫn nhịn · Hạnh Phúc −1', fn: () => { addStat('hap', -1); addLog('😤 Nhẫn nhịn trước sự chèn ép của đồng môn.'); done(); } },
      { text: '🧑‍🏫 Trình thầy đồ · Danh Vọng +1, mất lòng bạn học', fn: () => { addStat('fam', 1); addStat('hap', -1); addLog('😤 Trình thầy đồ chuyện bị chèn ép (Danh Vọng +1).'); done(); } },
      { text: '🤲 Kèm cặp giúp họ · Đức Hạnh +2, có thể kết bạn', fn: () => { addStat('vir', 2); const f = Math.random() < .4; if (f) addStat('hap', 3);
        addLog(f ? '😤 Lấy ơn báo oán, kèm cặp đồng môn; từ đó thành bạn thân (Đức Hạnh +2, Hạnh Phúc +3).' : '😤 Kèm cặp đồng môn từng chèn ép mình (Đức Hạnh +2).', f ? 'lucky' : 'normal'); done(); } }
    ]); }
    else if (ev === 'bully2') { bullied(); showModal('😤 Con Nhà Quyền Thế Gây Sự', 'Một cậu ấm con nhà quyền thế chặn đường, chế giễu bạn "học giỏi mà nghèo kiết xác".', [
      { text: '🚶 Nhịn, đi đường khác', fn: () => { addLog('😤 Tránh mặt cậu ấm quyền thế, đi đường khác.'); done(); } },
      { text: '🗣️ Cãi lý · Danh Vọng +2, 30% bị đánh', fn: () => { addStat('fam', 2); if (Math.random() < .3) { addStat('hp', -1); addLog('😤 Cãi lý với cậu ấm, bị gia nhân đánh (Danh Vọng +2, Sinh Mệnh −1).', 'risk'); } else addLog('😤 Cãi lý khiến cậu ấm cứng họng (Danh Vọng +2).', 'lucky'); done(); } },
      { text: '💰 Đưa tiền làm hòa · 200–500 Văn', disabled: state.money < 200, fn: () => { const a = Math.min(Math.floor(state.money), 200 + Math.floor(Math.random() * 301)); state.money -= a; addLog(`😤 Đưa ${formatMoney(a)} cho êm chuyện với cậu ấm quyền thế.`, 'risk'); done(); } }
    ]); }
    else if (ev === 'bully3') { bullied(); const can = state.int >= 45 || state.fam >= 20; showModal('😤 Bị Vu Chép Bài', 'Bài khảo của bạn đứng đầu, kẻ ghen tị vu cho bạn chép bài, đòi gạch tên khỏi bảng.', [
      { text: can ? '📜 Tự minh oan · Danh Vọng +3' : '📜 Tự minh oan (cần Trí Tuệ ≥ 45 hoặc Danh Vọng ≥ 20)', disabled: !can, fn: () => { addStat('fam', 3); addLog('😤 Ứng khẩu làm bài mới trước mặt thầy, minh oan thành công (Danh Vọng +3).', 'lucky'); done(); } },
      { text: '😔 Chịu oan · bị gạch tên kỳ khảo, Danh Vọng −3', fn: () => { addStat('fam', -3); addLog('😤 Bị vu chép bài, gạch tên kỳ khảo (Danh Vọng −3).', 'risk'); done(); } }
    ]); }
    else { bullied(); showModal('😤 Thầy Đồ Thiên Vị', 'Thầy đồ thiên vị học trò nhà giàu, bài hay của bạn bị chấm thấp hơn.', [
      { text: '🙇 Chịu đựng · Đức Hạnh +1', fn: () => { addStat('vir', 1); addLog('😤 Chịu đựng sự thiên vị của thầy đồ (Đức Hạnh +1).'); done(); } },
      { text: '🎒 Bỏ trường tìm thầy khác · 300 Văn, Trí Tuệ +1', disabled: state.money < 300, fn: () => { state.money -= 300; addStat('int', 1); addLog('😤 Bỏ trường, tốn 300 Văn tìm thầy giỏi khác (Trí Tuệ +1).'); done(); } }
    ]); }
    return true;
  }
function applyPracticeResult(r){
const thatNgheDutyTitle=id=>id==='van'?'Kỳ Công Vụ':'Kỳ Quân Vụ';
      const score=Math.round(r.score*10)/10;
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
      const scorePayVan=null;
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
return {score,paidVan,description};
}
return {applyPracticeResult,EXAMS,siTuRoad,triggerSiTuEvent,tuParse,tuNext,tuTail,siTuTalented,examAllowed0,examCost,runExam,siTuQuarter,siTuPayDeduct,formatMoney,officeCost,officeSuccessRate,officeCaseOutcome,remaining,appoint,promote,nowMonths};
}
export const nowMonths=s=>s.age*12+s.stepInYear*3;
export function examQuarterWhy(s,kind){let c=manualContext(s),k=kind||['khao','huong','hoi','dinh'][s.edu.level];if(!k)return 'Đã hoàn thành khoa cử';if(s.office.practice||s.thatNgheJailQuarters>0)return 'Cần hoàn tất thực hành hoặc mãn hạn thụ án';if(s.dead||s.merchant?.market||s.merchant?.dialog||s.merchant?.crisis||s.pending||s.family.event||s.politics.event||s.rebellion.event!=null||s.kin?.pending?.length||s.office.event)return 'Cần xử lý biến cố trước';if(s.ap<1)return 'Cần 1 ĐHĐ';if(s.career&&s.career!=='si')return 'Chỉ sĩ tử hoặc quan theo khoa cử';let r=c.examAllowed0(k);if(!r.ok)return r.why;if(s.siTu?.banUntil>c.nowMonths())return 'Đang bị cấm thi vì vụ thi hộ (còn '+(s.siTu.banUntil-c.nowMonths())+' tháng).';if(s.money<c.examCost(k).total)return 'Không đủ lệ phí, lộ phí và tá túc';return '';}
export const examQuarterCost=(s,kind)=>{let k=kind||['khao','huong','hoi','dinh'][s.edu.level];return k?manualContext(s).examCost(k).total:0;};
export function takeQuarterExam(s,kind,write,rng){let k=kind||['khao','huong','hoi','dinh'][s.edu.level];if(examQuarterWhy(s,k))return false;let c=manualContext(s,write,rng);let fees=c.examCost(k),name=({khao:'Kỳ Khảo Hạch Đồng Sinh',huong:'Thi Hương',hoi:'Thi Hội',dinh:'Thi Đình',vohuong:'Thi Hương võ',vohoi:'Thi Hội võ'})[k];s.ap--;s.money-=fees.total;if(fees.sponsored){s.siTu.sponsorFree=false;s.siTu.sponsorOwed=true;write(s,'Lên đường dự '+name+': viên ngoại đỡ đầu lo trọn lệ phí, lộ phí và tá túc.');}else write(s,'Lên đường dự '+name+': lệ phí '+c.formatMoney(fees.fee)+', lộ phí '+c.formatMoney(fees.road)+', tá túc '+c.formatMoney(fees.stay)+'.');c.runExam(k,true);return true;}
export const siTuQuarter=(s,write)=>manualContext(s,write).siTuQuarter();
export const siTuPayDeduct=(s,pay,write)=>manualContext(s,write).siTuPayDeduct(pay);
export const dutyRemaining=s=>manualContext(s).remaining();
export const dutyChoices=s=>{let e=OFFICE_EVENTS.find(x=>x.id===s.office.event);return e?OFFICE_ACTIONS[e.kind].map((label,i)=>({label,cost:manualContext(s).officeCost(e,i)})):[];};
export function courtAction(s,action,arg,write,rng=Math.random){
 let o=s.office,c=manualContext(s,write,rng);
 if(s.office.practice||s.thatNgheJailQuarters>0)return false;if(s.dead||s.hp<=0||s.merchant?.market||s.merchant?.dialog||s.merchant?.crisis||s.pending||s.family.event||s.politics.event||s.rebellion.event!=null||s.kin?.pending?.length)return false;
 if(action==='resolve-office'){if(!o.event||o.retired||o.suspended||maternityStatus(s)||!Number.isInteger(+arg)||+arg<0||+arg>3||c.remaining()<1)return false;let e=OFFICE_EVENTS.find(e=>e.id===o.event);if(!e||(c.officeCost(e,+arg)<0&&s.money<-c.officeCost(e,+arg)))return false;let ok=c.officeCaseOutcome(e,+arg);if(ok)o.event=null;return !!ok;}
 if(o.event)return false;
 if(action==='appoint')return s.age>=15&&c.appoint(arg);
 if(s.career!=='si'||!o.path||o.retired||o.suspended)return false;
 if(action==='duty'){if(maternityStatus(s)||c.remaining()<1)return false;let eligible=OFFICE_EVENTS.filter(e=>e.rankIndex===o.rank&&(e.path===o.path||e.path==='chung')),fresh=eligible.filter(e=>!o.seen.includes(e.id)),pool=fresh.length?fresh:eligible;o.event=pool[Math.floor(rng()*pool.length)]?.id||null;return !!o.event;}
 if(action==='promote'){if(s.ap<1||!OFFICE_TRACKS[o.path].ranks[o.rank+1])return false;c.promote();return true;}
 if(action==='retire'){o.retired=true;s.hap=Math.max(0,Math.min(100,s.hap+5));write(s,'Khép lại quan lộ, cáo lão hồi hương sau nhiều năm làm quan.');return true;}
 return false;
}

// REBUILD public lifecycle adapters. Original exam payment / runExam: inline-8 L5435-5485.
export function beginManualExam(s,kind,auto,ui,write,rng=Math.random){
 const k=kind||['khao','huong','hoi','dinh'][s.edu.level];if(s.office.practice||s.thatNgheJailQuarters>0||examQuarterWhy(s,k))return false;
 const c=manualContext(s,write,rng,ui),fees=c.examCost(k),name=c.EXAMS[k].name;
 s.ap--;s.money-=fees.total;
 if(fees.sponsored){s.siTu.sponsorFree=false;s.siTu.sponsorOwed=true;write(s,'Lên đường dự '+name+': viên ngoại đỡ đầu lo trọn lệ phí, lộ phí và tá túc.');}
 else write(s,'Lên đường dự '+name+': lệ phí '+c.formatMoney(fees.fee)+', lộ phí '+c.formatMoney(fees.road)+', tá túc '+c.formatMoney(fees.stay)+'.');
 ui.save();let started=false;c.siTuRoad(k,()=>{if(started||ui.cancelled)return;started=true;c.runExam(k,auto);});return true;
}
export function resolveOfficePractice(s,arg,write,rng=Math.random){
 if(s.office.practice||s.thatNgheJailQuarters>0)return false;
 if(!courtAction(s,'resolve-office',arg,write,rng))return false;
 if(s.hp<=0||s.dead)return true;
 s.office.practice={id:s.lifeId+':'+s.lifetimeTurns+':'+s.office.history.length,lifeId:s.lifeId,period:Math.floor(s.lifetimeTurns/2),careerId:s.office.path,rank:s.office.rank};return true;
}
export function practiceEligible(s,p=s.office.practice){return !!p&&!s.dead&&s.hp>0&&s.career==='si'&&['van','vo'].includes(s.office.path)&&!s.office.retired&&!s.office.suspended&&!s.thatNgheJailQuarters&&!maternityStatus(s)&&p.lifeId===s.lifeId&&p.period===Math.floor(s.lifetimeTurns/2)&&p.careerId===s.office.path&&p.rank===s.office.rank;}
// Original channel and score validation L3335-3367; positive run / finite budget guards are REBUILD hardening.
export function acceptPractice(s,active,event,origin,source,write){
 if(!active||event.origin!==origin||event.source!==source)return null;
 const msg=event.data;if(!msg||msg.session!==active.session||!practiceEligible(s)||s.office.practice.id!==active.pendingId)return null;
 if(msg.type==='btps-thatnghe-start'){
  const allowed=active.run===0;if(allowed){active.run=1;write(s,'📜 Bắt đầu phần thực hành nghề nghiệp ('+OFFICE_TRACKS[s.office.path].ranks[s.office.rank].title+'), không tiêu điểm hoạt động.');}return {type:'start',allowed,run:active.run};
 }
 if(msg.type!=='btps-thatnghe-result')return null;
 const r=msg.result;
 if(!r||!Number.isInteger(msg.run)||msg.run<1||msg.run!==active.run||active.appliedRun===msg.run||r.careerId!==active.identity.careerId||r.rankIndex!==active.identity.rank||!Array.isArray(r.stageScores)||r.stageScores.length!==5||r.stageScores.some(n=>!Number.isFinite(n)||n<0||n>100)||!Number.isFinite(r.score)||r.score<0||r.score>100||Math.abs(r.stageScores.reduce((a,b)=>a+b,0)/5-r.score)>.11||typeof r.passed!=='boolean'||typeof r.chapterTitle!=='string'||r.chapterTitle.length>200||r.proposedFundingSilver!=null&&(!Number.isFinite(r.proposedFundingSilver)||r.proposedFundingSilver<0||r.proposedFundingSilver>1e9)||r.prison&&(!Number.isFinite(r.prison.years)||r.prison.years<1||r.prison.years>2)||r.eventIds!=null&&(!Array.isArray(r.eventIds)||r.eventIds.some(x=>typeof x!=='string')))return null;
 active.appliedRun=msg.run;
 const result=manualContext(s,write).applyPracticeResult(r);s.office.practice=null;return {type:'result',...result};
}
// Original due-turn settlement L12526-12534, before world settlement. Jail tail L12664-12671.
export function officeFollowupsQuarter(s,write){const state=s,addStat=(k,v)=>s[k]=Math.round(Math.max(0,Math.min(100,s[k]+v))*10)/10,addLog=t=>write(s,t);
    if(Array.isArray(state.thatNghePending)&&state.thatNghePending.length){
      const due=state.thatNghePending.filter(x=>x.dueTurn<=state.lifetimeTurns);
      state.thatNghePending=state.thatNghePending.filter(x=>x.dueTurn>state.lifetimeTurns);
      for(const item of due){
        addStat('fam',item.passed?2:-1);
        addStat('hap',item.passed?1:-1);
        addLog('📜 Hậu vận hoạt động nghề nghiệp · '+item.chapter+': '+(item.passed?'Quyết sách phát huy hiệu quả, được người đời ghi nhận.':'Một sai sót cũ bị nhắc lại, cần gây dựng lại tín nhiệm.'),item.passed?'promo':'risk');
      }
    }
}
export function officeJailQuarter(s,write){if(s.thatNgheJailQuarters>0){s.thatNgheJailQuarters=Math.max(0,s.thatNgheJailQuarters-1);if(!s.thatNgheJailQuarters)write(s,'⚖️ Mãn hạn thụ án, được trở về tiếp tục cuộc đời.');}}

// REBUILD save validation. Optional fields preserve valid pre-A saves, while malformed additions are refused.
export function validOfficeExtension(s){try{
 const num=x=>Number.isFinite(x)&&x>=0&&x<1e12,int=x=>Number.isInteger(x)&&x>=0,careers=['van','vo'];
 if(s.thatNgheJailQuarters!==undefined&&(!int(s.thatNgheJailQuarters)||s.thatNgheJailQuarters>8))return false;
 if(s.edu.school!==undefined&&typeof s.edu.school!=='boolean')return false;
 const p=s.office?.practice;if(p!=null&&(!practiceEligible(s,p)||!p||typeof p!=='object'||typeof p.id!=='string'||p.id.length>200||p.lifeId!==s.lifeId||!int(p.period)||p.period!==Math.floor(s.lifetimeTurns/2)||!careers.includes(p.careerId)||p.careerId!==s.office.path||!int(p.rank)||p.rank>8||p.rank!==s.office.rank))return false;
 if(s.thatNghePending!==undefined&&(!Array.isArray(s.thatNghePending)||s.thatNghePending.length>24||!s.thatNghePending.every(x=>x&&int(x.dueTurn)&&x.dueTurn>s.lifetimeTurns&&x.dueTurn<=s.lifetimeTurns+12&&careers.includes(x.career)&&typeof x.passed==='boolean'&&typeof x.chapter==='string'&&x.chapter.length<=80)))return false;
 if(s.thatNgheRecord!==undefined&&(!Array.isArray(s.thatNgheRecord)||s.thatNgheRecord.length>40||!s.thatNgheRecord.every(x=>x&&num(x.age)&&x.age<=s.age&&careers.includes(x.career)&&int(x.rank)&&x.rank<=8&&num(x.score)&&x.score<=100&&typeof x.passed==='boolean'&&num(x.prisonYears)&&x.prisonYears<=2&&num(x.paidVan)&&Array.isArray(x.events)&&x.events.length<=3&&x.events.every(v=>typeof v==='string'&&v.length<200))))return false;
 return true;
}catch{return false;}}

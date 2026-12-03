import * as q from './office-quarter.js?v=6b5-office';
import {rollBirthData} from './engine.js?v=6b5-office';
import {careerIncomeQuarter} from './economy-quarter.js?v=6b5-office';
import {OFFICE_TRACKS} from './dynasty-data.js?v=round3-final';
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
function frozenOffice(state,rng,write){const Math=Object.create(globalThis.Math);Math.random=rng;const addLog=(text)=>write(state,text);const officeDutyPeriodTag=()=>"@office-half-"+Math.floor(state.lifetimeTurns/2);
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
  const officeClamp = (n, lo=0, hi=100) => Math.max(lo,Math.min(hi,n));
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
return true;}return {officeCaseOutcome,officeCost};}

// Frozen expected thresholds from original inline-8; synthetic only, no persistence.
export function runOfficeQuarterTests(){let tested=0,failures=[];const eq=(a,b,label)=>{tested++;if(JSON.stringify(a)!==JSON.stringify(b)&&failures.length<30)failures.push({label,a,b});},clone=x=>JSON.parse(JSON.stringify(x)),write=(s,t)=>s.log.push({age:s.age,text:t});let base=rollBirthData('Fixture Quan Lo');Object.assign(base,{age:20,year:17,stepInYear:0,lifetimeTurns:80,ap:2,money:100000,int:80,fam:80,hp:100,hap:80,vir:80,pending:null});base.family.event=null;base.politics.event=null;base.rebellion.event=null;base.kin.pending=[];base.family.pregnancies=[];const fresh=()=>clone(base);
eq(q.OFFICE_EVENTS.length,216,'original cases');
for(const level of [2,3])for(const at of [180,183,186,189,192])for(const elapsed of [0,3,6,9,12,15]){let s=fresh();s.edu.level=level;s.edu[level===2?'cuAt':'hoiAt']=at;s.age=Math.floor((at+elapsed)/12);s.stepInYear=((at+elapsed)%12)/3;eq(q.examQuarterWhy(s).includes('còn '+(12-elapsed)+' tháng'),elapsed<12,'12monthwait');}
for(const dist of ['kinh','huyen','xa'])for(const level of [0,1,2,3]){let s=fresh();s.home.dist=dist;s.edu.level=level;let c=[[200,20,0],[500,300,400],[2000,1000,1500],[0,0,500]][level];eq(q.examQuarterCost(s),c[0]+Math.round(c[1]*(dist==='kinh'?[1,.5,0,0][level]:dist==='xa'?1.5:1))+(dist==='kinh'&&level>=2?0:Math.round(c[2]*(dist==='xa'?1.2:1))),'cost');}
for(const level of [0,1,2,3]){let s=fresh();s.edu.level=level;s.edu.cuAt=0;s.edu.hoiAt=0;eq(q.takeQuarterExam(s,null,write,()=>0),true,'exam');eq(s.ap,1,'oneAP');eq(s.edu.level,level+1,'pass');}
{let s=fresh();eq(q.takeQuarterExam(s,null,write,()=>.999),true,'failedavailable');eq(s.edu.level,0,'failedkhao');s.ap=1;eq(q.examQuarterWhy(s),'','sameyearretry');q.takeQuarterExam(s,null,write,()=>0);eq(s.siTu.hb,4,'scholarship4');let cash=s.money;for(let i=0;i<5;i++)q.siTuQuarter(s,write);eq(s.money,cash+1200,'scholarshipquarter');}
for(const path of ['van','vo'])for(let rank=0;rank<9;rank++)for(const suspended of [0,1,2])for(const retired of [false,true])for(const scandal of [0,4])for(const rng of [0,.089,.09,.999]){let s=fresh();s.career='si';Object.assign(s.office,{path,rank,suspended,retired,scandals:scandal,tenure:3,trust:50});let cash=s.money,pay=OFFICE_TRACKS[path].ranks[rank].pay;careerIncomeQuarter(s,write,()=>rng);eq(s.money-cash,retired?Math.floor(pay*.2):suspended?0:pay,'salary');eq(s.office.tenure,3+(!retired&&!suspended?1:0),'tenure');eq(s.office.suspended,!retired&&scandal>=4&&rng<.09?Math.max(Math.max(0,suspended-1),2):Math.max(0,suspended-1),'scrutiny');eq(s.office.trust,!retired&&scandal>=4&&rng<.09?44:50,'scrutinytrust');}
for(const path of ['van','vo'])for(let rank=0;rank<9;rank++)for(const turn of [80,81,82,83]){let s=fresh();s.career='si';Object.assign(s.office,{path,rank});s.lifetimeTurns=turn;s.ap=0;for(let i=0;i<3;i++){eq(q.courtAction(s,'duty','',write,()=>0),true,'freeduty');eq(q.courtAction(s,'resolve-office','0',write,()=>0),true,'resolve');}eq(s.ap,0,'noAP');eq(q.dutyRemaining(s),0,'quota');eq(q.courtAction(s,'duty','',write,()=>0),false,'fourthblocked');s=clone(s);eq(q.dutyRemaining(s),0,'JSON');s.lifetimeTurns=(Math.floor(turn/2)+1)*2;eq(q.dutyRemaining(s),3,'nexthalf');}
for(const path of ['van','vo'])for(let rank=0;rank<8;rank++)for(const rng of [0,.999]){let s=fresh();s.career='si';s.fam=100;s.int=100;Object.assign(s.office,{path,rank,tenure:100,merit:100,integrity:100,trust:100,martial:100,glory:100,morale:100,supplies:100});eq(q.courtAction(s,'promote','',write,()=>rng),true,'attempt');eq(s.office.rank,rank+(rng===0?1:0),'approval');eq(s.ap,1,'promoteAP');eq(s.office.tenure,rng===0?0:100,'reset');}
for(const path of ['van','vo']){let s=fresh();s.edu.level=2;s.edu.voLevel=1;eq(q.courtAction(s,'appoint',path,write),true,'appointment');eq(s.office.rank,0,'cuuPham');eq(s.ap,2,'appointnoAP');}
{let s=fresh();s.edu.level=4;s.edu.appoint=3;s.edu.cuAt=180;s.edu.hoiAt=192;s.edu.score={huong:9,hoi:5};q.courtAction(s,'appoint','van',write);eq(s.office.rank,4,'nguPham');eq(q.validOfficeQuarter(s),true,'newvalid');delete s.office.quarterVersion;eq(q.validOfficeQuarter(s),false,'oldrejected');}

// Differential bodies frozen separately from original inline-8, including original logs.
for(const ev of OFFICE_EVENTS)for(const path of ev.path==='chung'?['van','vo']:[ev.path])for(const choice of [0,1,2,3])for(const cash of [0,100000])for(const rng of [0,.999]){let a=fresh();a.career='si';a.money=cash;Object.assign(a.office,{path,rank:ev.rankIndex,event:ev.id});let b=clone(a);b.officePath=path;b.rankIdx=ev.rankIndex;let ref=frozenOffice(b,()=>rng,write),cost=ref.officeCost(ev,choice),ok=cost>=0||cash>=-cost;if(ok){ref.officeCaseOutcome(ev,choice);b.office.event=null;}eq(q.courtAction(a,'resolve-office',String(choice),write,()=>rng),ok,'affordablecase');for(const k of ['money','hp','int','vir','hap','fam','office','log'])eq(a[k],b[k],'original differential '+ev.id+'/'+choice+'/'+cash+'/'+rng+'/'+k);}
eq(q.OFFICE_EVENTS,OFFICE_EVENTS,'all216 data verbatim');


for(const bad of [null,{}, {id:'bad'}, {id:'x',age:NaN}]){let s=fresh();s.office.history=[bad];eq(q.validOfficeQuarter(s),false,'reject malformed history');}
{let s=fresh();s.edu.level=2;eq(q.validOfficeQuarter(s),false,'reject missing pass date and score');}
{let s=fresh();s.career='si';s.office.path='van';q.courtAction(s,'duty','',write,()=>0);let saved=clone(s);eq(saved.office.event,s.office.event,'pending JSON');eq(q.validOfficeQuarter(saved),true,'pending valid');let before=clone(saved);eq(q.courtAction(saved,'promote','',write,()=>0),false,'no promote pending');eq(saved.office.rank,before.office.rank,'pending rank stable');eq(q.courtAction(saved,'resolve-office','0',write,()=>0),true,'resume pending');eq(q.courtAction(saved,'resolve-office','0',write,()=>0),false,'no double resolve');}
{let s=fresh();s.career='si';s.office.path='van';eq(q.courtAction(s,'retire','',write),true,'retire');let before=s.money;careerIncomeQuarter(s,write,()=>0);eq(s.money-before,Math.floor(OFFICE_TRACKS.van.ranks[0].pay*.2),'retired20pct');eq(q.courtAction(s,'duty','',write),false,'no retired duty');eq(q.courtAction(s,'promote','',write),false,'no retired promotion');}

return {tested,failed:failures.length,failures};}

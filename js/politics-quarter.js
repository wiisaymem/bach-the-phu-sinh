// 6B-8 B. Source: original inline-8 (1,160,740 chars), read 2026-12-04.
// Verbatim source functions/data below; state/schema/modal/queue adapters explicitly REBUILD.
import {OFFICE_TRACKS,COURT_FACTIONS} from './dynasty-data.js?v=round3-final';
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

export const ELITE_INTRIGUE_EVENTS=eliteWindow.BTPSEliteIntrigueEvents;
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


export function createRebellion(){return {phase:'idle',route:null,troops:0,loyalty:55,allies:0,
    commanders:0,politics:15,network:15,popular:25,unrest:40,supporters:0,
    funds:0,supplyDays:0,intel:0,suspicion:0,warProgress:0,warTurns:0,
    started:false,ending:null,seen:[],pending:[],completed:0,history:[]};}

  function createRealmState(){return {emperorAge:47,dynasty:1,stability:72,influence:0,suspicion:0,faction:null,trust:50,lastSuccession:-999};}

export {REBELLION_EVENTS,REBELLION_FATES,REBELLION_ROUTES};
const record=(s,text)=>{s.log.unshift({age:s.age,text});s.log=s.log.slice(0,200);};
export function initPolitics(s,log=record){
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
export function politicsRuntime(s,log=record,rng=Math.random){
 initPolitics(s,log);
 // REBUILD aliases to source schema. No royalCourt, shop, property or new asset system.
 const state=new Proxy(s,{get(t,k){if(k==='career')return t.career==='merchant'?'thuong':t.career;if(k==='officePath')return t.office.path;if(k==='rankIdx')return t.career==='merchant'?t.merchant.rank:t.office.rank;if(k==='spouse')return t.family.primary;if(k==='children')return t.family.children;return t[k];},set(t,k,v){t[k]=v;return true;}});
 const Math=Object.create(globalThis.Math);Math.random=rng;
 const window={},expClamp=n=>Math.max(0,Math.min(100,n)),rbClamp=n=>Math.max(0,Math.min(100,n));
 const underAge=n=>s.age<n,addLog=(text,type)=>log(s,text),renderUI=()=>{},royalEffect=()=>{},royalRebellionBetrayal=()=>{},queueImmediateOutcome=()=>{},handleDeath=()=>{},ART_ENDINGS={};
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
export function politicsQuarter(s,newYear,log=record,rng=Math.random){const r=politicsRuntime(s,log,rng);r.rebellionQuarter();return r;}
export function realmQuarter(s,newYear,log=record,rng=Math.random){politicsRuntime(s,log,rng).realmQuarter(newYear);}
export function politicsRequirements(s){return politicsRuntime(s).rebellionRequirements();}
export function politicsAfterTurn(s,log=record,rng=Math.random){
 const r=politicsRuntime(s,log,rng),b=s.rebellion;
 if(r.rebelPendingConsequence())return true;
 if(b.phase==='war'&&b.warTurns>=12){s.politics.slot={kind:'final'};s.politics.event='@6b8';return true;}
 if(['plot','war','aftermath'].includes(b.phase)&&rng()<.31&&r.rebelPresentEvent(false))return true;
 return r.triggerEliteIntrigueEvent();
}
export function politicsAct(s,action,arg='',log=record,rng=Math.random){
 const r=politicsRuntime(s,log,rng);if(s.dead||s.politics.event||s.rebellion.event!=null)return false;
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
export function politicsDialog(s,log=record,rng=Math.random){
 const r=politicsRuntime(s,log,rng),slot=s.politics.slot,b=s.rebellion;
 if(slot?.kind==='notice')return {title:slot.title,text:slot.text,choices:[{text:slot.execution?'Đón nhận phán quyết cuối cùng':'Tiếp tục',fn:()=>{if(slot.execution){s.hp=0;b.execution=false;}}}]};
 if(slot?.kind==='elite'){const e=ELITE_INTRIGUE_EVENTS.find(e=>e.id===slot.id);return {title:'⚖️ '+e.title,text:e.description,choices:e.choices.map((text,i)=>{const need=Math.max(0,Math.round(-Math.min(0,ELITE_INTRIGUE_EFFECTS[e.kind][i].money||0)*slot.scale));return {text:text+(need>s.money?' · Chưa đủ ngân quỹ':''),disabled:need>s.money,fn:()=>{r.applyEliteIntrigueChoice(e,i,slot.scale);notice(s,r.getModal());}};})};}
 if(slot?.kind==='final')return {title:'⚖️ Quyết Định Cục Thế',text:'Chiến sự đã đến hồi quyết định. Quân lực, nội ứng, lương thảo, dân tâm và thời điểm đều sẽ ảnh hưởng kết cục. Chọn một chiến lược:',choices:['Dốc quân đánh vào trung tâm quyền lực','Đưa điều kiện đình chiến, tìm hòa ước','Cố thủ vùng chiếm được, cát cứ','Rút quân, tìm cơ hội bảo toàn lực lượng'].map((text,i)=>({text,fn:()=>{r.rebelFinish(i);notice(s,r.getModal());}}))};
 if(slot?.kind==='action'){r[slot.name]();return r.getModal();}
 if(b.followup){r.rebelPendingConsequence();return r.getModal();}
 if(b.event!=null){r.rebelPresentEvent(false);return r.getModal();}
 return null;
}
export function politicsResolve(s,index,log=record,rng=Math.random){
 if(s.dead||!Number.isInteger(index))return false;
 const d=politicsDialog(s,log,rng),c=d?.choices[index];if(!c||c.disabled)return false;
 s.politics.slot=null;s.politics.event=null;s.rebellion.event=null;s.rebellion.followup=null;c.fn();
 // Source queueImmediateOutcome('rebel'): drain an urgent same-turn followup before allowing gameplay.
 if(!s.politics.slot&&s.hp>0)politicsRuntime(s,log,rng).rebelPendingConsequence();
 return true;
}
export function validPolitics(s){try{
 const p=s.politics,b=s.rebellion;if(p.quarterVersion==null)return true;
 if(p.quarterVersion!==1||!s.eliteIntrigue||!Number.isFinite(s.eliteIntrigue.lastTurn)||!Array.isArray(s.eliteIntrigue.seen)||s.eliteIntrigue.seen.some(id=>!ELITE_INTRIGUE_EVENTS.some(e=>e.id===id)))return false;
 const event=id=>REBELLION_EVENTS.some(e=>e.id===id),pending=x=>x&&event(x.id)&&Number.isFinite(x.dueTurn)&&Number.isInteger(x.branch)&&x.branch>=0&&x.branch<6;
 if(!Array.isArray(b.pending)||b.pending.length>100||!b.pending.every(pending)||b.followup&&!pending(b.followup)||!Array.isArray(b.seen)||b.seen.some(id=>!event(id))||b.event!=null&&!event(b.event)||!Number.isFinite(b.completed)||!Array.isArray(b.history)||b.history.length>75)return false;
 const z=p.slot;if(z){if(!['notice','elite','final','action'].includes(z.kind))return false;if(z.kind==='elite'&&(!ELITE_INTRIGUE_EVENTS.some(e=>e.id===z.id)||!Number.isFinite(z.scale)||z.scale<1||z.scale>9))return false;if(z.kind==='notice'&&(typeof z.title!=='string'||typeof z.text!=='string'||z.text.length>10000))return false;if(z.kind==='action'&&!['rebellionMarch','rebellionDesperate','rebellionAbandon'].includes(z.name))return false;}
 return (p.event==='@6b8')===!!(z||b.event!=null||b.followup);
 }catch{return false;}}

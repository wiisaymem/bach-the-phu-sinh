## 6B-8 B — chính biến: chuyển nguồn và QA production (04-12-2026)

**Chốt lượt ở phần B. B đã nối và QA trong phạm vi các hệ/save hiện có; C và D CHƯA thi công. KHÔNG nghiệm thu toàn 6B.** Mục này thay thế các câu “B chưa thi công” trong lịch sử bên dưới, không xóa bằng chứng A hay các khoảng trống C–D. Không gắn nhãn 6B hoàn tất, không gỡ cảnh báo hàng đợi/nghề chưa port.

### Nguồn, tệp và phạm vi verbatim
Nguồn CHỈ ĐỌC: https://bach-the-phu-sinh.violettt5504.workers.dev/ ; inline-8 = document.scripts[12], snapshot 1.160.740 ký tự. Dòng tính từ đầu script như các lượt trước. Dữ liệu elite còn ở https://bach-the-phu-sinh.violettt5504.workers.dev/elite-intrigue-events.js . Không thao tác gameplay hay sửa nguồn.

| Nhóm | Bằng chứng gốc | Phần đã chuyển |
|---|---|---|
| Triều cục/phe | realmAccess L8211, realmQuarter L8248, joinCourtFaction L8305, courtAudience L8313 | Tuổi vua/kế vị, ổn định/nghi kỵ/triều tín/ảnh hưởng theo quý; điều kiện tiếp cận, phí và ĐHĐ theo phe/dâng tấu |
| Elite | applyEliteIntrigueChoice L11309, triggerEliteIntrigueEvent L11360; ELITE_INTRIGUE_EFFECTS/OUTCOMES và tệp dữ liệu ngoài | 80 biến cố, điều kiện nghề/bậc/gia đình, xác suất theo uy thế, scale tiền, rủi ro và hiệu ứng/lời kể/log; cooldown tối thiểu 8 quý |
| Tuyến và chuẩn bị | rebellionRoute L12120, rebellionRequirements L12127, rebelApply L12149, rebellionBegin L12164, rebellionAction L12201 | Bốn tuyến Văn/Võ/Thương/Dân; ngưỡng trí85/tuổi18/quý tộc danh70; nguồn lực, quỹ, chiêu quân/liên minh/tình báo/lương thảo và ngưỡng phát binh |
| Sự kiện/hậu vận | rebelPresentEvent L12253, rebelPendingConsequence L12278, rebelAfterTurn L12325 | 60 tình huống, bốn quyết sách, sáu nhánh hậu vận, seen và hậu vận urgent dueTurn ngay quý hiện tại |
| Chiến sự/kết cục | rebellionQuarter L12298, rebelFinish L12367 | Mỗi quý tăng một lượt chiến sự; lương -7 ngày, cạn lương trừ lòng quân/quân sĩ; mốc12 quý; công thức chiến lực/chọn18 kết cục; reset hậu chiến rồi resolved sau16 quý |

Tệp mới: js/politics-quarter.js và js/politics-quarter-tests.js. Bảng, số liệu, công thức, điều kiện và lời kể/log trong các thân nguồn trên được chép từ nguồn; không khẳng định toàn module byte-identical vì có adapter/schema/UI. Ví dụ chiêu quân đúng nguồn +120 quân/+2 trung thành/+18 người hưởng ứng/+4 nghi kỵ, không còn +500/+8 của rebuild cũ. Đã bỏ tăng chiến sự/nghi kỵ và rút elite theo năm trong annualDynasty. Thứ tự tương đối trong vòng quý hiện là rebellionQuarter -> worldQuarter -> realmQuarter; rút rebel/elite sau toàn kỳ4/2 quý, không rút một lần cho mỗi quý nội bộ.

### Bộ nối REBUILD và khác biệt còn giữ
- Alias state: merchant -> thuong; office.path/rank -> officePath/rankIdx; phối ngẫu/con từ family. UI giữ bố cục rebuild, save/dialog lưu ID/scale/tên hành động, dựng lại callbacks từ nguồn sau JSON/local/cloud load. Slot @6b8 dùng khóa biến cố hiện có, không ghi function vào save.
- quarterVersion1: giữ tiến độ có sẵn, đóng pending tái dựng cũ có ghi log; không truy thu, không phát lại quá khứ. Giữ schema3, clockVersion/khóa localStorage; validator bổ sung cho slot/seen/pending/phase resolved.
- **Giới hạn tài sản:** merchantNetWorth/familyHouseholdWealth dùng tiền và các khoản nợ đã có. Shop tài sản/estatePortfolio của nguồn chưa có trong rebuild, ngoài phạm vi lượt này nên không tự thêm hệ tài sản hoặc định giá kho hàng. Không tuyên bố parity với save nguồn có nhà đất/tài sản legacy.
- Hook royalEffect/royalRebellionBetrayal không mở hệ royalCourt/hôn nhân hoàng gia (ngoài phạm vi chủ game cho phép). Nhánh mở khóa developer của nguồn không bật. Không thêm Tú Bà/Đạo tặc hay hệ khác.
- Di họa kế nghiệp rebuild cũ (-10 danh, -20% phần tiền thừa kế) vẫn giữ; rebelAncestralTurn và hàng đợi toàn hệ chưa chuyển, phải ghi lại trong D thay vì coi đã đủ parity.
- Log vẫn tối đa200; nguồn120. Thứ tự tổng/guard tuổi-tên-mai mối-tử vong/chuyển chương và ưu tiên với tang/nhân quả/khủng hoảng Thương/hậu vận Nông/chương chuyện/gia môn còn chờ D. B không thay thế toàn bộ hàng đợi.
- UI sau resolved vẫn là panel rebuild; một số nút chuẩn bị còn hiện nhưng handler từ chối ngoài phase plot/war/aftermath. Không coi UI là bản sao nguyên giao diện nguồn.

### Commit/deploy và lỗi QA đã sửa
- Runtime đầu: https://github.com/wiisaymem/bach-the-phu-sinh/commit/fc58b09792e6ef6f64d2ea7eadc4097427f30c99 ; oracle: https://github.com/wiisaymem/bach-the-phu-sinh/commit/8212e961b6af55e8044522316d13131c1f3d1492 .
- Bản tích hợp đầu a900816: Firebase workflow https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47220537817 thành công.
- QA phát hiện adapter nút Đón một mật báo nhầm bốn quyết sách thành notice một nút. Đã sửa điều kiện lưu modal, tự khôi phục event đang chờ, thêm8 kiểm hồi quy AP/JSON/bốn lựa chọn. Bản b2: https://github.com/wiisaymem/bach-the-phu-sinh/commit/74f79b66237a8053611f5a3b46612949a13ad687 ; deploy thành công https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47222580192 . Production main.js?v=6b8-b2; dependency query đã nâng tương ứng. Không sửa bảy oracle cũ để hợp thức hóa.

### Oracle production trước/sau
Trước chạm engine: cả bảy bộ150.487 kiểm/0 lỗi. Sau tích hợp đầu vẫn đạt, B bổ sung5.370/0. Sau hotfix b2 chạy lại native ES modules trực tiếp trên https://hong-tran-ky.web.app/ :

| Bộ | tested | failed |
|---|---:|---:|
| world-quarter |2268|0|
| economy-quarter |85074|0|
| merchant-quarter |2088|0|
| merchant-extended |9306|0|
| family-quarter |8677|0|
| office-quarter |40779|0|
| office-manual (dom:true) |2295|0|
| politics-quarter |5378|0|
| Tổng |155865|0|

Chạy thủ công import('./js/politics-quarter-tests.js?v=6b8-b2').then(m=>m.runPoliticsQuarterTests()). Không import oracle vào luồng chơi. Bộ B có snapshot thân realmQuarter/rebellionQuarter gốc cho differential theo phase/tuổi/tuổi vua/RNG/ranh năm/quý; fixture elite gates/cooldown, bốn tuyến/ba phase/bốn lựa chọn/nhánh RNG, dueTurn, JSON, manual event/ĐHĐ, phát binh và reset hậu chiến. Đây là synthetic/differential fixtures, không phải chứng minh chơi hết mọi nhánh UI.

### QA production đã quan sát (04-12-2026)
- Một đời mới chơi UI từ4 tới18: tuổi14/quý56 và58 AP1, tuổi15/quý60 AP2; tuổi18/quý72. Từ18 dùng fixture có ghi log: Thương bậc1, renown75, tiền9.000.000, trí90, danh75, HP90; đổi tên thành Lê QA B fixture. Giữ nguyên lifeId/đồng hồ. KHÔNG nhận là đời thăng nghề/tích sản tự nhiên hoàn toàn.
- Cùng đời: elite trade-11 “Hàng Gốm Bị Đập Trên Đường” quý94; load local khi đang chờ giữ nguyên ID. Chọn đầu: tiền9.015.731 ->9.012.720, trí98,5 ->100, AP2 không đổi, lastTurn94. Quý96/98/100 không có elite mới; elite tiếp trade-06 quý102, đúng khoảng8 quý. Kết quả ngẫu nhiên UI quan sát, không nhận là ép RNG thành công.
- Quý100 theo Đông Cung, mở tuyến Thương. Manual reb-thuong-02 “Sổ bạc bí mật” quý102 sau hotfix hiện đủ4 quyết sách; lựa chọn tạo followup urgent dueTurn102, load lại vẫn giữ; hoàn tất1 lần, không trừ thêm ĐHĐ.
- Nguồn lực đạt điều kiện qua các nút UI; xác nhận phát binh quý110/AP1 được lưu cả local/cloud. Sau xác nhận: war0/progress10/AP0. Sáu kỳ sau war2/4/6/8/10/12 tại quý112..122, quan sát cạn lương. Final ở12 quý, kết cục Thắng Trận Mất Ngôi, hậu chiến reset0; resolved tại quý138 sau16 quý hậu chiến.
- Cloud: QA account sẵn có; đã đối chiếu cùng lifeId, lifetimeTurns110/AP1/slot phát binh. Đồng bộ dựng lại đúng xác nhận. Khi iframe mobile cùng tài khoản làm revision đổi, dùng luồng Đồng bộ/giữ local mới hơn (68 tuổi so cloud34), không đổi Rules. Cuối cùng đọc remote cùng lifeId và lifetimeTurns274==local274, dead=true; bấm Lưu flush/publish thành công.
- Đời kết thúc tự nhiên vì HP0 ở68 tuổi/quý274; không sửa đồng hồ để kết thúc. Bản ghi mới hạng1,23.727 Công Danh, Thắng Trận Mất Ngôi/năm65; chân dung clean-f-08.png hiện trên bục, tải đủ1086x1448. Trang chủ17 kiếp/toàn bảng, https://hong-tran-ky.web.app/bxh.html vẫn10 kiếp/Thập kiệt, cùng chân dung hạng1.
- Viewport thật390px trong iframe cùng origin chạy production: innerWidth390, clientWidth/scrollWidth375/375. Popup chat rộng341, không tràn; chỉ mở/đóng, KHÔNG gửi tin. Error/unhandledrejection listeners vùng tương tác desktop/mobile không ghi lỗi; không suy rộng thành bảo đảm mọi lỗi mạng/cả session đều bằng0.
- Ảnh bằng chứng đã chụp và xem lại: tuổi14/15, elite/lời hệ quả, phe/tuyến, mật báo4 lựa chọn, hậu vận cùng quý, final12 quý,390px,chat và bục có chân dung mới. Không đổi CSS/UI đã dọn, nhãn Công Danh hay Rules portraitId.

### Checklist còn lại — C rồi D, không che bằng nhãn hoàn tất
- [ ] C hệ6: Y/Nông/Nghệ đầy đủ bảng/tiến độ/thăng bậc; farmQuarter L10177, ngheQuarter L11925; rút thu hoạch/tô ruộng khỏi annualSystems; thu nhập chuyên ngành quý; soil/stability; bậc Nông/Nghệ và QA mỗi nghề một đời thăng bậc.
- [ ] D hệ7: đúng chuỗi xét L12672 trở đi và các guard; tám event gia đình còn nhịp năm; hậu vận/ancestral/queue tiếp; thay thứ tự tích hợp tổng, quyết định log200/120; chạy lại toàn bộ bảy oracle (và B), QA chung.
- [ ] Chỉ sau C–D và QA toàn bộ mới đổi nhãn6B hoàn tất/gỡ cảnh báo settlement. Giữ rõ các hook ngoài phạm vi và tài sản nguồn chưa có, không gọi đủ parity chỉ vì module đã tồn tại.

---

## 6B-7 A — thi công và QA production (03-12-2026)

**Phạm vi lượt này: A đã nối; B, C, D chưa thi công. Không phải nghiệm thu toàn 6B.** Các đoạn ghi khoảng trống A trong snapshot cũ bên dưới được thay thế bởi mục cập nhật này; các khoảng trống khác vẫn giữ nguyên. Không đổi Firebase Rules/config/gói, tên project/repo hay khóa localStorage. Nguồn gốc chỉ đọc.

### Nguồn và phần chuyển
- Nguồn: https://bach-the-phu-sinh.violettt5504.workers.dev/ — inline-8 (document.scripts[12], snapshot gameplay 1.160.740 ký tự). Dòng tính từ đầu script theo quy ước tài liệu.
- Thi thủ công: runExam L5456; runPuzzle L5569; runVanSach L5660; runNoiTu L5779. Chép bảng đề, từ điển, điều kiện, công thức điểm/thưởng, phí, giới hạn thời gian và lời kể/log trong các thân hàm. Giữ đường thi số phận đã có 6B-5; thêm đường minigame trong js/office-manual.js.
- Đường thi: siTuRoad L4778 (xác suất/chọn trả tiền, chạy, đối đáp, chống trả và penalty); triggerSiTuEvent L5354 (bảy nhóm biến cố cùng học bổng/nợ/cấm thi/đỡ đầu và điều kiện xét). Nối draw sĩ tử ở cuối kỳ sau các guard đã có; đây KHÔNG thay thế hàng đợi toàn hệ của D.
- Quan trường: officeCaseOutcome L10614 nối officeMiniPending sang thực hành; openThatNghe/message vùng L3270–3467 (reward/funding/prison), nguồn iframe /that-nghe/index.html. Giữ năm stageScores, trung bình và thưởng/phạt của nguồn. Chỉ bật nhánh Văn/Võ trong tích hợp A.
- Hậu vận: khối dueTurn L12526–12534, xét trước world mỗi quý; giảm hạn tù ở cuối quý L12664–12671. Giữ lời hậu vận và công thức fam/hap.

### Bộ nối REBUILD / khác biệt có chủ đích
- js/office-ui.js là DOM lifecycle, modal, focus, persistence và message transport mới. Chặn origin/source/session/run, replay, identity/rank; cần đủ năm điểm hữu hạn 0–100 và trung bình khớp (sai số 0,11); kiểm payload/funding, không trao thưởng lần hai. Hủy/đóng không tự hoàn thành và không tự thưởng. UI thử lại chỉ nhận lượt hợp lệ.
- Trạng thái gốc được ánh xạ sang edu/office của rebuild; điều kiện trường học dùng edu.school (chỉ đặt sau học thành công) hoặc học vị > 0. Các việc làm sĩ tử ngoài phạm vi A vẫn là rebuild hiện hữu.
- office-manual.js mở rộng adapter office-quarter; giữ file oracle/baseline office-quarter.js không đổi. Save thêm trường tùy chọn có validator, từ chối trường sai; không đổi khóa localStorage hay schema Firebase.
- Iframe đóng gói inline CSS/events/app của nguồn; chặn entry ngoài Văn/Võ; asset trang trí/font còn dùng base nguồn gốc. Mười tranh ghép Thi Hội hoi_01…hoi_10 được lưu lại từ nguồn và đặt ở assets/ để hợp CSP hiện hữu; ảnh qua pipeline lưu WebP nên KHÔNG khẳng định byte-identical. Cả mười ảnh production tải 768×768. Không nới CSP.
- Thứ tự engine tổng vẫn còn phần tạm chờ D. Hậu vận/practice/jail/sĩ tử đã nối đúng vị trí trong phạm vi A, nhưng chưa tuyên bố toàn bộ settlement/event-priority giống nguồn.

### Hồi quy
Trước sửa engine: sáu oracle production 148.192 kiểm, 0 lỗi. Sau tích hợp A và sau sửa tài nguyên: world 2.268; economy 85.074; merchant-quarter 2.088; merchant-extended 9.306; family 8.677; office-quarter 40.779 — tổng sáu 148.192, 0 lỗi. Oracle bổ sung office-manual-tests.js {dom:true}: 2.295 kiểm, 0 lỗi. Tổng 150.487 kiểm, 0 lỗi. Đây là fixture/oracle, không phải chứng minh mọi nhánh UI đã chơi hết.

### QA production đã quan sát
https://hong-tran-ky.web.app/ — đời QA có hỗ trợ fixture (khởi tạo ở 13 tuổi, đủ tiền/trí; sau Hương gán chức Văn để kiểm công vụ, KHÔNG nhận là đời thăng quan tự nhiên hoàn toàn):
- Qua 14/15: turns 56/58/60, AP 1/1/2; Khảo Hạch thủ công 4/5; Hương 9/9; trên cùng đời gặp cướp khi đi Hội, tiếp tục ghép đủ 16 mảnh, đạt Hội Nguyên 5/5, còn 34 giây; tiếp tục đến 17 tuổi/turn 68, Thi Đình nối được «kim cương» từ «bạch kim», nộp sớm: 14 điểm, Đồng Tiến Sĩ (edu.level 4).
- Công vụ mở iframe thật, hoàn thành năm vòng 100/75/100/100/100, điểm trung bình 95; parent nhận thưởng một lần, practice cleared, AP giữ nguyên (0 sau thi), hậu vận dueTurn 62 được xét và xóa đúng quý.
- Lưu/tải local JSON giống nhau ở turn 60. Cloud QA đã đối chiếu từ server: cùng lifeId, lifetimeTurns local/cloud 62. BXH Top 10 hiển thị; chat popup mở/đóng, không gửi tin.
- Mobile dùng trang production trong viewport iframe 390px: innerWidth 390, client/scrollWidth 375/375 (scrollbar 15px), không tràn ngang vùng quan sát; có ảnh bằng chứng popup, mobile, BXH. Không khẳng định kiểm hết mọi trạng thái.
- Đã phát hiện và sửa CSP ảnh puzzle; error listener vùng gameplay quan sát không ghi lỗi. Lịch sử diagnostics có request telemetry GitHub/nguồn cũ và request bị chặn, không được diễn giải thành chứng nhận toàn session không có lỗi mạng.

### QA style bổ sung theo quyết định cuối
Màu tiêu đề nền giấy: **NÂU #543b24**, không phải nâu đỏ/vàng đậm. Scoped ở office-panel và các vùng giấy của iframe (game/sidebar/rank toolbar/dialog/bottom info), bao gồm tiêu đề thi cử/cướp đường/thực hành và hộp hướng dẫn/kho sự kiện. Giữ màu tiêu đề trên nền tối (hero/topbar, panel chính, chat). Chỉ đổi CSS, không đổi logic/dữ liệu. Production 390px: computed color tiêu đề giấy rgb(84,59,36), tiêu đề nhân vật nền tối vẫn rgb(254,240,138); innerWidth 390, client/scrollWidth 375/375; không có lỗi trong error/unhandledrejection listener vùng quan sát. Đã chụp ảnh trước/sau, kết quả nối từ và paper intro/hướng dẫn iframe.

### Còn lại — tiếp tục theo B rồi C rồi D
- B hệ 5: realmQuarter L8248; triggerEliteIntrigueEvent L11360; rebellionQuarter L12298; tuyến/phe/tiến độ/elite đúng quý; QA một đời chạm tuyến và nhịp elite.
- C hệ 6: y/nông/nghệ, bảng nghề và tiến độ/thăng bậc; farmQuarter L10177, ngheQuarter L11925; rút tô đất/thu hoạch khỏi annualSystems; thu nhập chuyên ngành quý; tiêu thụ soil/stability đã lưu; nối bậc Nông/Nghệ tương tự Thương; QA mỗi nghề một đời thăng bậc.
- D hệ 7: chuỗi sau quý L12672…; các guard tuổi/tên/mai mối/chết/chuyển chương, tang → nhân quả → khủng hoảng Thương → hậu vận Nông → chương chuyện → gia môn → các queue tiếp; tám event gia đình đang nhịp năm; thay thứ tự engine tạm, đối chiếu log 200/120; sáu oracle và nghiệm thu toàn 6B. Chỉ sau đó mới cân nhắc nhãn 6B hoàn tất/gỡ cảnh báo settlement.

---

# Hồng Trần Ký — kiểm toán parity client

Kiểm tra ngày **03-12-2026 (Asia/Ho_Chi_Minh)**. Baseline repo: e11d352e7960ed35c9cd98799f52140a5877b9ff.

## Phạm vi và cách đọc

- Nguồn gốc chỉ đọc HTML/JS/CSS/asset: https://bach-the-phu-sinh.violettt5504.workers.dev/. Không đăng nhập, gửi chat, bỏ phiếu, đặt đơn, chỉnh quản trị hay thao tác gameplay trên gốc. Telemetry tự động khi mở trang được để nguyên theo yêu cầu.
- Rebuild: https://hong-tran-ky.web.app/ ; repo https://github.com/wiisaymem/bach-the-phu-sinh . Đọc toàn bộ module logic js hiện có, README, ROUND3, ROUND5, index, CSS và rules. Các pack chân dung rebuild chỉ kiểm danh mục/tham chiếu, không khẳng định đã duyệt từng ảnh.
- Ban đầu chỉ nghiên cứu; chỉ đạo cập nhật cho phép tiếp tục thi công **sau commit tài liệu này**, theo thứ tự thời gian → hệ mới → khoảng trống client. Nhóm server mất nguồn chỉ thiết kế, chờ duyệt riêng. Save được nâng schema, không cần migration, nhưng phải từ chối save cũ an toàn. Không đổi tên repo/project/khóa localStorage; không nâng Firebase.
- Đây là kiểm toán **tĩnh tại snapshot**, không phải chứng nhận đã chơi thử mọi nhánh hay kiểm thử bảo mật server. Một đơn vị đếm là một năng lực/cơ chế trong bảng; không đếm mỗi event/ảnh/hàm thành một tính năng. Tổng không được hiểu là giới hạn toán học của mọi hành vi có thể có. Phụ lục chỉ mục giữ các điểm vào dữ liệu/hàm để rà soát lại khi nguồn thay đổi.
- Dòng bằng chứng **tính từ đầu script được nêu**, không phải dòng HTML. inline-8 = script gameplay chính (document.scripts[12]); creator-decoded = HTML trình dung nhan được giải mã từ string; chỉ mục inline là danh sách script không có src, đánh số từ 0. Tìm theo anchor nếu line lệch sau cập nhật. Các file ngoài có URL riêng ở manifest.
- Một hàng chỉ có một trạng thái. “ĐÃ CÓ TƯƠNG ĐƯƠNG” giới hạn đúng phạm vi hàng đó, không có nghĩa toàn hệ giống hệt. “CÓ KHÁC BIỆT” kể cả đã có tên/dữ liệu nhưng runtime giản lược. “CHƯA CÓ” = không có triển khai tương ứng trong các module rebuild đã đọc, không phải suy ra từ nút ẩn. “PHỤ THUỘC SERVER MẤT” = client contract còn, phần service phải tự thiết kế; không phải mọi pixel/UI đều mất. “KHÔNG RÕ” = chưa đủ chứng cứ, không được tự bịa.

## Kết quả định lượng baseline

**193 đơn vị tính năng:** tương đương 3; khác biệt 74; chưa có 94; phụ thuộc server mất 19; không rõ 3. Tổng 3+74+94+19+3=193. Đây là baseline trước thi công tiếp theo; lịch sử cập nhật phía cuối không làm mất số liệu baseline.

### Đính chính quan trọng

1. Gốc nhập thế **4 tuổi**, không phải 0. Dưới 14 tuổi một lần bấm chạy **4 quý nội bộ = trọn năm**; từ 14 tuổi chạy **2 quý = nửa năm**. Không phải bốn lần bấm/năm dưới 14. AP=1 tới hết 14, AP=2 từ 15.
2. **273 là số tệp WebP trong __dnPack, không phải số tổ hợp tóc–áo–phụ kiện.** Kit v2 có 28 kiểu tóc/anchor, 205 item record, 19 mẫu nhân vật nữ + 9 nam. Số tổ hợp hợp lệ phụ thuộc khóa, slot, giới, quan phục và ràng buộc lớp; chưa đếm bằng phép nhân đơn giản.
3. Gốc có nghề **Công, Tú Bà, Đạo tặc**, sĩ tử mưu sinh, nhà đất/phương tiện/cổ ngoạn, tử tức/điều trị/tang lễ, ngự duyên, quà dung nhan, 260 dòng mục tiêu. Danh mục 300 event nền không phải toàn bộ event engine.
4. Có Firebase Auth/cloud adapter trong chính client gốc. Không được gộp mọi chức năng trực tuyến thành Worker mất nguồn. Không có source Worker nên không chứng minh được chống cheat/ACL/transaction gốc.
5. PWA gốc network-only, không cache offline. Thấy code editor/import/export không đồng nghĩa mọi người chơi có quyền dùng; reachability của công cụ đó chưa thử.

## Ma trận đối chiếu

Cột rebuild trỏ tới file trong https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/ trừ các file root được ghi riêng. Mỗi hàng ghi rõ phần còn khác và dependency.

### 01 · Khởi đầu / thời gian / sự kiện

|ID|Tính năng / dữ liệu và cách chạy gốc|Trạng thái baseline|Bằng chứng gốc|Đối chiếu rebuild / khác biệt|Server|
|---|---|---|---|---|---|
|001|54 gia cảnh — 6 tầng × 9 loại; chỉ số và tiền lúc sinh|ĐÃ CÓ TƯƠNG ĐƯƠNG|inline-8:L51 · `BACKGROUNDS`|`data.js`: Cùng danh mục; không đồng nghĩa cân bằng sau sinh tương đương|Không|
|002|16 quê quán và perk quê — Sinh theo tầng lớp; cộng perk, khoảng cách kinh thành|CÓ KHÁC BIỆT|inline-8:L2395 · `HOMETOWNS`|`data.js`: Có danh mục; phải đối chiếu nơi cư trú/di chuyển và các hệ số phí|Không|
|003|Thiên phú khi sinh — TALENTS có bonus và nhánh perk trong gameplay|CÓ KHÁC BIỆT|inline-8:L119 · `TALENTS`|`engine.js`: Có bonus; perk theo nghề/minigame chưa đủ|Không|
|004|Ngũ nghệ bẩm sinh — Cầm/Kỳ/Thi/Họa/Võ; luyện nghệ|CÓ KHÁC BIỆT|inline-8:L128 · `ARTS`|`engine.js`: Rebuild có art; thiếu minigame liên quan|Không|
|005|Họ cha / họ mẹ — Họ cha khi sinh, từ 18 chọn họ cha hoặc mẹ|CHƯA CÓ|inline-8:L2153 · `createDefaultChar`|`main.js`: Rebuild tên tự nhập, chưa đủ đổi họ phụ mẫu|Không|
|006|Đặt tên riêng và kiểm tra tên — validateGivenName/validateFamilyName|CÓ KHÁC BIỆT|inline-8:L7212 · `validateGivenName`|`main.js`: Có nhập tên; chưa cùng quy tắc kiểm tra|Không|
|007|Chọn giới tính bằng điểm — Ngẫu nhiên miễn phí; chọn M/F tốn 1 Điểm Nhân Gian|CHƯA CÓ|inline-8:L2153 · `createDefaultChar`|`main.js`: Chưa có ví điểm để mua lựa chọn|Không|
|008|Tuổi nhập thế — age:4, bỏ giai đoạn 0–3|CÓ KHÁC BIỆT|inline-8:L2153 · `createDefaultChar`|`engine.js`: Rebuild bắt đầu 0|Không|
|009|Bấm qua kỳ — age<14:4 quý; >=14:2 quý|CÓ KHÁC BIỆT|inline-8:L12510 · `quartersPerClick`|`engine.js`: Rebuild luôn một năm|Không|
|010|Điểm hành động — age>14?2:1 cho mỗi kỳ|CÓ KHÁC BIỆT|inline-8:L2009 · `actionPointsForAge`|`systems.js`: Rebuild 6 hoạt động/năm|Không|
|011|Nhãn kỳ — Trọn Năm / Nửa Đầu Năm (Xuân – Hạ) / Nửa Cuối Năm (Thu – Đông)|CÓ KHÁC BIỆT|inline-8:L2563 · `getPeriodLabel`|`main.js`: Rebuild Qua một năm|Không|
|012|Lượt nội bộ — lifetimeTurns đếm quý; stepInYear 0..3|CHƯA CÓ|inline-8:L830 · `lifetimeTurnsFromAge`|`engine.js`: Chưa có quarterly clock|Không|
|013|Hoạt động trước qua kỳ — Dùng ĐHĐ hoặc bỏ qua; modal hoạt động|CÓ KHÁC BIỆT|inline-8:L3094 · `getTurnActions`|`main.js`: Có hành động nhưng nhịp, mức tăng khác|Không|
|014|Đọc sách / luyện thân / bố thí / giao du — Đọc +0.5..1.5 trí; luyện +1.5 HP; bố thí 200; trà quán 150|CÓ KHÁC BIỆT|inline-8:L3094 · `getTurnActions`|`engine.js`: Các mức tiền/chỉ số rebuild phải thay bảng gốc|Không|
|015|Mốc tuổi và tranh chuyển giai đoạn — STAGE_ART từ 8 tuổi, mở modal cột mốc|CÓ KHÁC BIỆT|inline-8:L12691 · `STAGE_ART`|`portraits.js`: Rebuild chỉ ảnh chung, chưa modal mốc đầy đủ|Không|
|016|300 sự kiện theo tuổi — LIFE_EVENTS được bổ sung, rewrite, lọc điều kiện|CÓ KHÁC BIỆT|inline-8:L687 · `LIFE_EVENTS`|`data.js`: 300 dòng nền không phải toàn bộ event engine|Không|
|017|Sự kiện nhân sinh bổ sung — EXTRA_LIFE_EVENTS + EVENT_REWRITES|CHƯA CÓ|inline-8:L688 · `EXTRA_LIFE_EVENTS`|`data.js`: Chưa có đầy đủ lớp bổ sung/rewrite|Không|
|018|Điều kiện nhân vật / tài sản / gia đình — isLifeEventAppropriate lọc người thân, nghề, ruộng, cổ vật|CÓ KHÁC BIỆT|inline-8:L1746 · `isLifeEventAppropriate`|`engine.js`: Chọn theo dải tuổi/seen đơn giản hơn|Không|
|019|Bốn quyết sách và biến thể — FOUR_CHOICE_ACTIONS / SPECIAL_LIFE_ACTIONS|CÓ KHÁC BIỆT|inline-8:L1160 · `FOUR_CHOICE_ACTIONS`|`engine.js`: Chưa đủ nhánh đặc thù|Không|
|020|Nhân quả trì hoãn — CAUSAL_QUOTAS [47,47,47,47,46,46], dueTurn theo quý|CHƯA CÓ|inline-8:L10873 · `scheduleConsequence`|`engine.js`: Chưa có hàng đợi nhân quả gốc|Không|
|021|Hồi tiếp câu chuyện — STORY_FOLLOWUPS, STORY_PREQUELS, chương tiếp theo|CHƯA CÓ|inline-8:L11087 · `scheduleStoryChapter`|`engine.js`: Chưa có chuỗi chương|Không|
|022|Ưu tiên xử lý sự kiện — Tang lễ → nhân quả → nợ → gia môn → chính biến → nghề → random|CÓ KHÁC BIỆT|inline-8:L9569 · `triggerFuneralPending`|`engine.js`: Rebuild ưu tiên khác, không đủ queues|Không|
|023|Rủi ro chung — 8% có điều kiện: -6 HP / -500 tiền / -3 danh -4 vui|CHƯA CÓ|inline-8:L12734 · `const risks =`|`engine.js`: Rebuild chưa có nhánh ba rủi ro trong advance|Không|
|024|Kỳ ngộ ba kết quả — 12% tại nhánh chung; +1500 tiền+2 đức / +2.5 trí / +4 danh|CÓ KHÁC BIỆT|inline-8:L2607 · `addLog`|`engine.js`: Text/effect đúng; thứ tự và nhịp năm khác, thêm sổ là rebuild|Không|
|025|Tăng chỉ số nền theo quý — 35%: trí +0.1..1; đức +.5; HP+.3; vui+.5|CÓ KHÁC BIỆT|inline-8:L12651 · `65% không cộng`|`engine.js`: Rebuild có công thức nền khác|Không|
|026|Lão hóa — >=55:-1.5 HP/quý; >=70:-3.5 HP/quý|CÓ KHÁC BIỆT|inline-8:L12660 · `Natural aging decay after 55`|`engine.js`: Rebuild >40:-1/năm, >60:-2/năm|Không|
|027|Kết đời — hp<=0 hoặc age>=95|ĐÃ CÓ TƯƠNG ĐƯƠNG|inline-8:L4532 · `handleDeath`|`engine.js`: Cùng điều kiện kết đời; không đồng nghĩa đường đời giống|Không|
|028|Nhật ký theo kiếp — addLog giữ 120 dòng, loại lucky/risk/promo|CÓ KHÁC BIỆT|inline-8:L2607 · `addLog`|`engine.js`: Có nhật ký nhưng giới hạn/lời ghi khác|Không|
|029|Sổ ngân khố — cashLedger giữ 300 giao dịch, delta/balance/source/age/period/time|CHƯA CÓ|inline-8:L2465 · `captureCashChange`|`engine.js`: Chưa có sổ tiền đầy đủ|Không|
|030|Định dạng Văn / bạc / vàng — formatMoney và quy đổi đơn vị hiển thị|CÓ KHÁC BIỆT|inline-8:L2070 · `formatMoney`|`systems-ui.js`: Rebuild dùng đơn vị giao diện khác|Không|

### 02 · Nghề / thi cử / thương đạo

|ID|Tính năng / dữ liệu và cách chạy gốc|Trạng thái baseline|Bằng chứng gốc|Đối chiếu rebuild / khác biệt|Server|
|---|---|---|---|---|---|
|031|Học khai tâm / võ / lễ — Hoạt động studyChoiceHtml, điều kiện học vấn|CÓ KHÁC BIỆT|inline-8:L4002 · `studyChoiceHtml`|`dynasty.js`: Có study nhưng tự cộng, thiếu phiên học gốc|Không|
|032|Học nghề / bái sư — APPRENTICE_NEED=8; các nghề có sư phụ|CHƯA CÓ|inline-8:L4169 · `APPRENTICE`|`dynasty.js`: Chọn nghề trực tiếp, thiếu apprenticeship|Không|
|033|Khảo Hạch — Quiz 5 câu và thời gian theo trí tuệ|CÓ KHÁC BIỆT|inline-8:L5464 · `runQuiz`|`dynasty.js`: Rebuild chấm xác suất tự động|Không|
|034|Thi Hương văn sách — 3 đề, 15 giây/đề; nhận xét và loại lựa chọn|CHƯA CÓ|inline-8:L5472 · `runVanSach`|`dynasty.js`: Không có minigame, chỉ thi tự động|Không|
|035|Thi Hội ghép tranh — 4×4, PZ base45; mảnh khóa theo trí|CHƯA CÓ|inline-8:L5468 · `runPuzzle`|`dynasty.js`: Không có puzzle|Không|
|036|Thi Đình nối từ — NT limit15/time15/free6/per2/maxMiss2; DICT_RAW|CHƯA CÓ|inline-8:L5476 · `runNoiTu`|`dynasty.js`: Không có nối từ|Không|
|037|Thi tự động và perk hỗ trợ — runExam(auto), autoPuzzle/autoVanSach/autoNoiTu|CÓ KHÁC BIỆT|inline-8:L5452 · `runExam`|`dynasty.js`: Rebuild có auto nhưng không dùng đúng điểm số công thức|Không|
|038|Phí thi / lộ phí / chờ một năm — EXAM_COSTS, nowMonths, examAllowed0|CÓ KHÁC BIỆT|inline-8:L4559 · `EXAM_COSTS`|`dynasty.js`: Giữ bảng phí; nhịp năm chưa thể hiện tháng/quý|Không|
|039|Tam Nguyên và thứ hạng — Điểm thật từng kỳ; Trạng/Bảng/Thám|CÓ KHÁC BIỆT|inline-8:L5475 · `finishDinh`|`dynasty.js`: Tự xét trí90/95 thay điểm minigame|Không|
|040|Võ cử — Cử tạ, bắn cung, giao đấu; ba vòng /9 điểm|CHƯA CÓ|inline-8:L5484 · `runVo`|`dynasty.js`: Võ>=60 nhập chức, chưa minigame|Không|
|041|Luyện võ đỡ chiêu — runDuel, openDuelArt, thưởng/phạt sinh mệnh|CHƯA CÓ|inline-8:L5882 · `runDuel`|`dynasty.js`: Chưa có phản xạ đỡ chiêu|Không|
|042|Sĩ tử mưu sinh — Chép sách/dạy học/công việc, hạn mức kỳ|CHƯA CÓ|inline-8:L4681 · `siTuJobsLeft`|`dynasty.js`: Không có siTu state|Không|
|043|Học bổng / vay học / phạt / cấm thi — siTuQuarter, loan/hb/banUntil/pen/bully|CHƯA CÓ|inline-8:L4758 · `siTuQuarter`|`dynasty.js`: Không có hệ nợ/học bổng|Không|
|044|Sự kiện sĩ tử — triggerSiTuEvent, SITU_JOBS|CHƯA CÓ|inline-8:L5354 · `triggerSiTuEvent`|`dynasty.js`: Chưa sao chép|Không|
|045|Văn quan chín phẩm — OFFICE_TRACKS.van, công/liêm/tín/thâm niên|CÓ KHÁC BIỆT|inline-8:L214 · `OFFICE_TRACKS`|`dynasty.js`: Có ngưỡng gốc, tác vụ/nhịp trả lương giản lược|Không|
|046|Võ quan chín phẩm — OFFICE_TRACKS.vo, võ/quân công/sĩ khí/quân nhu|CÓ KHÁC BIỆT|inline-8:L1698 · `officePromotionEligible`|`dynasty.js`: Có ngưỡng, chưa cùng công vụ/minigame|Không|
|047|Công vụ / quân vụ theo nửa năm — DUTIES_PER_HALF_YEAR=3; history gắn tag|CÓ KHÁC BIỆT|inline-8:L3138 · `officeDutyRemaining`|`dynasty.js`: Rebuild giới hạn năm khác|Không|
|048|Quyết sách quan trường — OFFICE_EVENTS / OFFICE_STYLES / mini integration|CÓ KHÁC BIỆT|inline-8:L10614 · `officeCaseOutcome`|`dynasty.js`: Chưa sao chép toàn bộ nội dung và hậu quả|Không|
|049|Tai tiếng / đình chức / hưu trí — 4 scandal có 9% bị điều tra; hưu20% lương; đình chức0|CÓ KHÁC BIỆT|inline-8:L1698 · `officePromotionEligible`|`dynasty.js`: Có suspension/scandal; chưa cùng chu kỳ và giám sát|Không|
|050|Đại biến cố elite — 80 cảnh ×4 lựa chọn, tác động trực tiếp, art mapping|CÓ KHÁC BIỆT|inline-8:L11360 · `triggerEliteIntrigueEvent`|`dynasty-data.js`: Nội dung/effect có; trigger năm32%/50% là rebuild|Không|
|051|Y đạo và phòng khám — MEDICAL_EVENTS/OPTIONS; skill/saved/failed; clinic income|CÓ KHÁC BIỆT|inline-8:L10751 · `medicalCaseOutcome`|`dynasty.js`: Có ngưỡng; chưa đầy đủ hồ sơ bệnh/tiếp cận/công vụ|Không|
|052|Nông: đất sở hữu và đất thuê — Farm land/rented/debt/workers/loyalty|CÓ KHÁC BIỆT|inline-8:L1973 · `createDefaultFarm`|`dynasty.js`: Có land/grain/loyalty, thiếu thuê/nợ/chi tiết|Không|
|053|Nông: mùa vụ / giống / chăm / thu hoạch — FARM_CROP, fields, farmQuarter|CÓ KHÁC BIỆT|inline-8:L10177 · `farmQuarter`|`dynasty.js`: Thu hoạch hằng năm đơn giản|Không|
|054|Nông: sự kiện và hậu vận — FARM_EVENTS/FARM_CHOICES/triggerFarmConsequence|CHƯA CÓ|inline-8:L1956 · `FARM_EVENTS`|`dynasty.js`: Chưa có đầy đủ event queues|Không|
|055|Công: chế tác và phường thợ — createWorkshop, wage/workers/loyalty/fulfilled; thu và lương mỗi quý|CHƯA CÓ|inline-8:L1854 · `createWorkshop`|`dynasty.js`: Chưa có nghề Công với workshop tương đương|Không|
|056|Thất Nghề: phiên chuyên môn — Văn/Võ/Y/Nghệ/Công/Nông/Thương; hiệu quả/hậu vận|CHƯA CÓ|inline-8:L3198 · `thatNgheRewardValues`|`dynasty.js`: Rebuild thao tác thống kê thay phiên chuyên môn|Không|
|057|Nghệ: bốn môn — Ca/Vũ/Nhạc/Diễn; 7 mốc bậc tuổi/skill/renown/shows|CÓ KHÁC BIỆT|inline-8:L11618 · `NGHE_SPECS`|`dynasty.js`: Có nghề nghệ nhưng chưa mô phỏng đủ chuyên môn|Không|
|058|Nghệ: Giang Hồ / Giáo Phường — Mở đoàn15000 +3 người; cấp cao45000+6 người+uy tín75|CÓ KHÁC BIỆT|inline-8:L6648 · `ngheBranchRequirement`|`dynasty.js`: Có nhánh/ending, thiếu cơ nghiệp đoàn đầy đủ|Không|
|059|Nghệ: chấn thương / hợp đồng / đối thủ — NGHE_EVENT_GROUPS stage/mentor/patron/rival/troupe/court/journey/heart|CHƯA CÓ|inline-8:L11644 · `NGHE_EVENT_GROUPS`|`dynasty.js`: Chưa đủ tám nhóm sự kiện nghệ|Không|
|060|Tú Bà: mở lầu và bậc — TUBA_CAP [3,6,10,14], TUBA_INCOME theo cấp|CHƯA CÓ|inline-8:L4213 · `renderTubaCareer`|`dynasty.js`: Không có tuba career|Không|
|061|Tú Bà: tuyển / dạy / tâm trạng / ảnh — tubaNewGirl, tubaPickImage, tubaPromote|CHƯA CÓ|inline-8:L4895 · `tubaNewGirl`|`dynasty.js`: Không có quản lý ca kỹ/ảnh riêng|Không|
|062|Tú Bà: niêm phong / thu nhập / sự kiện — tubaQuarter/tubaEvent, tuba.sealed|CHƯA CÓ|inline-8:L4964 · `tubaQuarter`|`dynasty.js`: Không có|Không|
|063|Đạo tặc: Hiệp đạo / ác đạo — DAO_TARGETS; Hiệp đạo không cướp dân|CHƯA CÓ|inline-8:L4214 · `renderDaoCareer`|`dynasty.js`: Không có dao career|Không|
|064|Đạo tặc: đồng bọn / truy nã / tù — DAO_LOOT/DAO_MEN_CAP, daoJail, wanted|CHƯA CÓ|inline-8:L5077 · `daoJail`|`dynasty.js`: Không có|Không|
|065|Đạo tặc: luyện / phi vụ / hậu quả — HAC_TRAIN, ugDutyPick, daoEvent|CHƯA CÓ|inline-8:L5234 · `HAC_TRAIN`|`dynasty.js`: Không có|Không|
|066|Thương: ba hàng và ba tuyến — Gạo20/Trà60/Lụa120; river/capital/frontier|CÓ KHÁC BIỆT|inline-8:L2111 · `MERCHANT_GOODS`|`merchant-data.js`: Có hàng/tuyến, giá/tác vụ rebuild|Không|
|067|Thương: sáu cơ sở — Sạp/Hiệu/Quán/Đoàn/Trang/Hội; khai trương giá bảng×10|CHƯA CÓ|inline-8:L2085 · `MERCHANT_BUSINESSES`|`systems.js`: Không có cơ sở gốc|Không|
|068|Thương: khai tuyến — Chi phí khai tuyến bảng×15; bonus.05/.07/.10|CÓ KHÁC BIỆT|inline-8:L2101 · `merchantRouteOpeningCost`|`systems.js`: Có route nhưng chi phí/cơ chế khác|Không|
|069|Thương: thăng bậc tích lũy — MERCHANT_PROMOTION:wealth/trips/businesses/routes/caravan/clearTaxes|CHƯA CÓ|inline-8:L2103 · `MERCHANT_PROMOTION`|`systems.js`: Không có bộ gates đầy đủ|Không|
|070|Thương: kho / giá vốn / tuổi hàng — stockBought/stockAges/stockCost; sức chứa|CHƯA CÓ|inline-8:L4056 · `merchantStockSpace`|`systems.js`: Có inventory nhưng không có đủ metadata gốc|Không|
|071|Thương: giá theo thế sự — merchantGoodsFactor khác merchantWorldFactor; mất mùa gạo×1.38|CÓ KHÁC BIỆT|inline-8:L6091 · `merchantGoodsFactor`|`systems.js`: Rebuild quote có phase nhưng không đủ bộ hệ số|Không|
|072|Thương: thuế trên lãi — Lãi>=50000:5%; >=5000:3%; còn lại2%; không đánh hai lần doanh thu|CHƯA CÓ|inline-8:L6323 · `merchantSettleProfit`|`systems.js`: Không có sổ thuế tương đương|Không|
|073|Thương: vận hành quý / khủng hoảng — trust/debt/badQuarters/bankruptcies/crisis|CHƯA CÓ|inline-8:L6442 · `merchantQuarter`|`systems.js`: Rebuild annualSystems đơn giản|Không|
|074|Thương: khế ước — MERCHANT_CONTRACTS, contractProfit|CHƯA CÓ|inline-8:L4062 · `MERCHANT_CONTRACTS`|`systems.js`: Không có|Không|
|075|Phiên Chợ Ba Miền — 3 ngày, 3 chợ; vốn mẫu1000; hàng dư thanh lý70%; lời/lỗ tiền thật|CHƯA CÓ|inline-8:L6080 · `runMarket`|`systems.js`: Không có minigame|Không|

### 03 · Gia môn / tài sản / thiên hạ / chính biến

|ID|Tính năng / dữ liệu và cách chạy gốc|Trạng thái baseline|Bằng chứng gốc|Đối chiếu rebuild / khác biệt|Server|
|---|---|---|---|---|---|
|076|Chính phối / tiểu phòng — createFamily, đối tác tuổi/giới, affinity/trust/harmony|CÓ KHÁC BIỆT|inline-8:L1799 · `createFamily`|`dynasty.js`: Có gia đình, tên/phí/giới hạn rebuild|Không|
|077|Mai mối nhiều tầng — MATCHMAKER_TIERS/CLASS/TRAITS; candidate batch/reserve|CHƯA CÓ|inline-8:L4487 · `renderMatchmakingPanel`|`dynasty.js`: Không có bảng ứng viên thực|Không|
|078|Sính lễ / ở rể — Theo tuổi/tầng lớp, matrilocal hỗ trợ80% upkeep|CHƯA CÓ|inline-8:L6860 · `matchmakingMarriageCost`|`dynasty.js`: Lễ1600 cố định; chưa ở rể|Không|
|079|Mai mối tự động tuổi19 — Đầu năm tuổi19 nếu độc thân; vẫn xét tiền|CHƯA CÓ|inline-8:L6189 · `familyProposal`|`dynasty.js`: Không có trigger tương đương|Không|
|080|Ly hôn / ly thân / quyền nuôi — familySeparationCost, chooseCustody, trợ cấp quý|CHƯA CÓ|inline-8:L7280 · `familyChooseCustody`|`dynasty.js`: Không có phân chia/custody|Không|
|081|Gia môn tám biến cố — 8 FAMILY_EVENTS ×4 quyết sách ×6 hậu quả|CÓ KHÁC BIỆT|inline-8:L7706 · `triggerFamilyEvent`|`dynasty.js`: Có tám cảnh; tần suất và delayed outcomes khác|Không|
|082|Nuôi gia đình theo quý — Chính phối130; tiểu phòng140 mặc định; con85+min(14,tuổi)*6|CÓ KHÁC BIỆT|inline-8:L4430 · `familyQuarterlyUpkeep`|`dynasty.js`: Chi phí năm rebuild khác|Không|
|083|Con: tên / đích thứ nghĩa / chỉ số — CHILD_STAT_FIELDS, đặt tên sau sinh, childAdvanceYear|CÓ KHÁC BIỆT|inline-8:L7431 · `newChildStats`|`dynasty.js`: Có con/chỉ số, chưa đủ đặt tên/nuôi/giai đoạn|Không|
|084|Con lớn cưới / con rể vay vốn — Giao kèo đáo hạn8 quý;72% hoàn115%, khác25%|CHƯA CÓ|inline-8:L1711 · `marriedDaughter`|`dynasty.js`: Không có sonInLawLoans|Không|
|085|Thai kỳ — 3 quý, conceptionChance theo tuổi mẹ|CÓ KHÁC BIỆT|inline-8:L7593 · `familyAdvanceQuarter`|`dynasty.js`: Rebuild sinh năm tiếp, chưa3quý|Không|
|086|Nghỉ thai sản — Một năm; lương si/nong/cong60%, y/nghe0%; Thương không áp dụng|CHƯA CÓ|inline-8:L3161 · `maternityStatus`|`dynasty.js`: Không có|Không|
|087|Thuê người thay lúc thai sản — Nông và Công có chi phí ủy quyền; thiếu tiền thành nợ/giảm lòng thợ|CHƯA CÓ|inline-8:L4161 · `maternityNotice`|`dynasty.js`: Không có|Không|
|088|Hồ sơ hiếm muộn — normal/low/blocked; biết/chưa biết, điều trị được hay không|CHƯA CÓ|inline-8:L2241 · `createFertilityProfile`|`dynasty.js`: Không có fertility profile|Không|
|089|Khám tử tức — 18+, khám1500; tiêu ĐHĐ và mở chẩn đoán|CHƯA CÓ|inline-8:L9815 · `fertilityExam`|`dynasty.js`: Không có|Không|
|090|Điều trị hiếm muộn — FERTILITY_TREATMENTS; theo quý, xác suất, không bảo đảm|CHƯA CÓ|inline-8:L9834 · `fertilityTreat`|`dynasty.js`: Không có|Không|
|091|Nhận nuôi — fertilityAdoptFee, nhân vật nghĩa tử, tuổi/tài chính|CHƯA CÓ|inline-8:L4485 · `fertilityAdopt`|`dynasty.js`: Không có|Không|
|092|Biến cố tử tức / sổ tử tức — FERTILITY_SCENES/AFTER/BRANCH_WEIGHTS + fertilityChronicle|CHƯA CÓ|inline-8:L10026 · `fertilityPresentEvent`|`dynasty.js`: Không có|Không|
|093|Hôn nhân hoàng gia — ROYAL_MATCH_TYPES, petition5000, search surcharge8000|CHƯA CÓ|inline-8:L6757 · `ROYAL_MATCH_TYPES`|`dynasty.js`: Không có|Không|
|094|Ngự duyên / phê chuẩn / tước vị — royalApprovalChance/royalMarriageQuarter/royalConsortTitle|CHƯA CÓ|inline-8:L7840 · `royalMarriageQuarter`|`dynasty.js`: Không có|Không|
|095|Huyết thống hoàng gia không tự cấp chức — royalLineage, phản bội chính biến và phả hệ|CHƯA CÓ|inline-8:L7884 · `royalRebellionBetrayal`|`dynasty.js`: Không có|Không|
|096|Phụ mẫu và tử vong người thân — createKin, mortalityChance, parent aging, góa phối|CHƯA CÓ|inline-8:L9519 · `familyMortalityQuarter`|`dynasty.js`: Không có hệ tử vong người thân|Không|
|097|Tang lễ / nợ tang — FUNERAL_BASE cha/mẹ320, phối400, tiểu250, con220, mình500 × tầng|CHƯA CÓ|inline-8:L9479 · `funeralCharge`|`dynasty.js`: Không có|Không|
|098|Chi phí sinh hoạt — ECONOMY_TIERS living45/65/95/150/270/450; <15 miễn|CÓ KHÁC BIỆT|inline-8:L9409 · `householdQuarterEstimate`|`engine.js`: Rebuild tax20/50 cố định theo năm|Không|
|099|Thuế đầu người / ruộng / nhà / doanh nghiệp — Thuế tài sản .0015 thị giá; miễn giảm, phase; nợ thuế|CHƯA CÓ|inline-8:L9409 · `householdQuarterEstimate`|`engine.js`: Không có bộ phận thuế đầy đủ|Không|
|100|Nhà đất năm hạng — PROPERTY_TYPES: sức chứa4/7/12/22/40, thuê/bảo trì|CHƯA CÓ|inline-8:L8510 · `PROPERTY_TYPES`|`systems.js`: Không có estatePortfolio|Không|
|101|Thị trường bất động sản — PROPERTY_CLIMATES, tăng giá/nhu cầu thuê theo thế sự|CHƯA CÓ|inline-8:L8268 · `estateMarketQuarter`|`systems.js`: Không có|Không|
|102|Mua / bán / chờ rao nhà — home/family/vacant/sale/rent/rented; không phải bán ngay mọi lúc|CHƯA CÓ|inline-8:L8463 · `renderEstateDashboard`|`systems.js`: Không có|Không|
|103|Sức chứa / cư dân nhà — estateOccupants/estateCapacity/estateResidents|CHƯA CÓ|inline-8:L8634 · `estateCapacity`|`systems.js`: Không có|Không|
|104|Cho thuê / hợp đồng / biến cố nhà — ESTATE_RENT_OFFER_DECISIONS, pending, thu/chi|CHƯA CÓ|inline-8:L9057 · `ESTATE_WORLD_EVENTS`|`systems.js`: Không có|Không|
|105|Phương tiện năm loại — Tuấn mã/xe ngựa/xe hoa lệ/thuyền mui/thuyền lớn; đất/nước/upkeep/discount|CHƯA CÓ|inline-8:L8517 · `VEHICLE_TYPES`|`systems.js`: Không có|Không|
|106|Cổ ngoạn / danh họa / gia bảo — COLLECTIBLE_TYPES 7 entry gồm legacy; market/display value|CHƯA CÓ|inline-8:L8524 · `COLLECTIBLE_TYPES`|`systems.js`: Không có|Không|
|107|Sổ tài sản / nợ / tổng giá trị — estatePortfolioValue, collectionMarketValue, estate debt|CHƯA CÓ|inline-8:L7396 · `estatePortfolioValue`|`systems.js`: Tài sản rebuild chủ yếu tiền/quỹ/hàng|Không|
|108|Thế sự bảy trạng thái — WORLD_PHASES; worldQuarter có điều kiện/chuyển pha|CÓ KHÁC BIỆT|inline-8:L8227 · `worldQuarter`|`engine.js`: Rebuild đổi mỗi5năm, chưa chu kỳ quý|Không|
|109|Triều cục / phe phái — realmQuarter, COURT_FACTIONS, access|CÓ KHÁC BIỆT|inline-8:L8248 · `realmQuarter`|`dynasty.js`: Có4phe nhưng ảnh hưởng giản lược|Không|
|110|Du hành / nơi cư trú — TRAVEL_PLACES, travelQuarter, destination/chi phí/phương tiện|CHƯA CÓ|inline-8:L8260 · `travelQuarter`|`systems.js`: Merchant travel không phải hệ du hành gốc|Không|
|111|Biến cố mở rộng thiên hạ — EXPANSION_RAW: court/world/travel/estate, branches/due|CHƯA CÓ|inline-8:L8112 · `EXPANSION_EVENTS`|`engine.js`: Không có|Không|
|112|Chính biến bốn tuyến — Văn/Võ/Thương/Dân; REBELLION_ROUTES, reqInt85|CÓ KHÁC BIỆT|inline-8:L12127 · `rebellionRequirements`|`dynasty.js`: Có4tuyến, trigger và tính tài sản còn khác|Không|
|113|60 cảnh / bốn lựa chọn — REBELLION_SCENES, REBELLION_BRANCH_TEXT|CÓ KHÁC BIỆT|inline-8:L11958 · `REBELLION_SCENES`|`dynasty-data.js`: Tên/cốt cảnh có; hiệu ứng quyết sách rebuild|Không|
|114|Chiến cuộc và hậu chiến — rebellionQuarter, rebelPowerScore, rebelFinish|CÓ KHÁC BIỆT|inline-8:L12298 · `rebellionQuarter`|`dynasty.js`: Quy đổi3năm thay12quý và hậu chiến giản lược|Không|
|115|18 số phận — 6thắng/6hòa/6thua, bộ chọn theo power và điều kiện|CÓ KHÁC BIỆT|inline-8:L2800 · `REBELLION_FATES`|`endings-data.js`: Có danh mục/gates; cần chạy đúng chu kỳ|Không|
|116|Di họa nhiều thế hệ — rebelAncestralTurn/rebelLegacyForChild|CÓ KHÁC BIỆT|inline-8:L12412 · `rebelAncestralTurn`|`dynasty.js`: Rebuild trừ20%tiền/10danh đơn giản|Không|
|117|Kế nghiệp đời con — inheritToChild, gia sản/di họa, quyền hoặc ticket|CÓ KHÁC BIỆT|inline-8:L12853 · `inheritToChild`|`dynasty.js`: 70%tiền+gia phả; không đầy đủ tài sản/quyền|Không|
|118|Kết cục và thứ tự xét — handleDeath, unlockEnding, ENDINGS_ALL|CÓ KHÁC BIỆT|inline-8:L4532 · `handleDeath`|`endings-data.js`: 43 ending chơi được theo docs; thêm3ending rebuild, chưa đồng nhất tất cả|Không|
|119|Nhất Phẩm Quyền Thần ngõ cụt — Tên trong ENDINGS_ALL; cần kiểm đủ mọi đường nâng rank ngoài Văn/Võ|KHÔNG RÕ|inline-8:L14916 · `ENDINGS_ALL`|`endings-data.js`: ROUND3 ghi khóa; không tự tạo đường mở khi chưa có chứng cứ|Không|

### 04 · Lầu Xanh / dung nhan / hình ảnh / giao diện

|ID|Tính năng / dữ liệu và cách chạy gốc|Trạng thái baseline|Bằng chứng gốc|Đối chiếu rebuild / khác biệt|Server|
|---|---|---|---|---|---|
|120|35 hồ sơ nghệ nhân Lầu Xanh — COURTESANS id/name/age/skill/group/story|ĐÃ CÓ TƯƠNG ĐƯƠNG|inline-8:L2409 · `COURTESANS`|`courtesans-data.js`: Cùng35hồ sơ; roster động được xét riêng|Không|
|121|Tám người tiếp khách cố định — entShown giữ8 slot; chỉ thay khi người rời lầu|CÓ KHÁC BIỆT|inline-8:L3648 · `entQuarterBatch`|`systems-ui.js`: Rebuild gallery35người, chưa cùng selection|Không|
|122|Tuổi / hạng / giá / người thay thế — Hạng S–D, tuổi18–36,37rời; recruit serial|CÓ KHÁC BIỆT|inline-8:L3622 · `entAdvanceYear`|`systems.js`: Có tuổi/hạng nhưng cần đúng roster lifecycle|Không|
|123|Ba hoạt động Lầu Xanh — Đàm đạo .58/gain2; thưởng nghệ1/gain5; yến2.1/gain9|CÓ KHÁC BIỆT|inline-8:L3542 · `ENT_ACTIVITIES`|`courtesans-data.js`: Có nhưng kiểm lại modifiers theo kỳ|Không|
|124|Chuộc khế / tri âm — Thân mật75; cost theo rank/age; tự do không tự thành phối ngẫu|CÓ KHÁC BIỆT|inline-8:L3607 · `entRedemptionPrice`|`systems.js`: Có75vàtriâm; thêm ending triâm là rebuild|Không|
|125|Bộ lọc / tìm tên / đã gặp / đã chuộc — Nhóm all/nhac/mua/ca/van/tra + hạng + search + visits|CÓ KHÁC BIỆT|inline-8:L3702 · `applyEntertainmentSearch`|`systems-ui.js`: Có gallery/filter nhưng chưa toàn bộ UI gốc|Không|
|126|Gói dung nhan 273 tệp — __dnPack có273key WebP, không phải273tổ hợp|CHƯA CÓ|inline-1:L5 · `assets/dung_nhan_pack.js`|`portraits.js`: 28chân dung không phải compositor|Không|
|127|Bộ kit tóc / anchor phụ kiện — kit v2;28hair,205items,19nữ+9nam; ô neo/angle/occlusion|CHƯA CÓ|inline-4:L5 · `assets/acc/kit.js`|`portraits.js`: Không có|Không|
|128|Trình chỉnh hình dáng mặt — 5head/10eye/8brow/6nose/8lip, thông số dịch/chỉnh cỡ|CHƯA CÓ|inline-4:L5 · `renderPortrait`|`portraits.js`: Chọn ảnh tĩnh thay ghép lớp|Không|
|129|Tóc trước / sau và màu — hair<=19, hairFront<=5, màu tóc4|CHƯA CÓ|inline-4:L5 · `hairFrontSVG`|`portraits.js`: Không có|Không|
|130|Y phục theo tầng và nghề — OUTFIT_RANKS/ROLES, extra designs; sanitize outfit<=47|CHƯA CÓ|inline-4:L5 · `renderOutfitChoices`|`portraits.js`: Không có|Không|
|131|Quan phục theo phẩm — officialRank0..9, nam riêng face marks|CHƯA CÓ|inline-4:L5 · `renderOfficialChoices`|`portraits.js`: Không có|Không|
|132|Tô màu / má / bóng / môi / mắt — Skin5/eye4/lip6/hair4/outfit8; masking và tint|CHƯA CÓ|inline-4:L5 · `addFaceTints`|`portraits.js`: Không có|Không|
|133|Kéo / thu phóng phụ kiện — accSlots/accPos/accScale, drag, đặt lớp với occl|CHƯA CÓ|inline-4:L5 · `placeKitImage`|`portraits.js`: Không có|Không|
|134|Undo / redo / random / đổi giới trong editor — action/undoAction/redoAction/rand/switchGender|CHƯA CÓ|inline-4:L5 · `undoAction`|`portraits.js`: Không có editor|Không|
|135|Lưu mẫu / xuất PNG / JSON — savedLooks/exportPng/exportConfig/exportOutfitManifest|CHƯA CÓ|inline-4:L5 · `exportPng`|`portraits.js`: Không có|Không|
|136|Nhập ZIP tài nguyên / IndexedDB — readZip/importAssets/openDB, asset panel|CHƯA CÓ|inline-4:L5 · `importAssets`|`portraits.js`: Có code công cụ nhúng; chưa kiểm chứng quyền hiển thị người chơi|Không|
|137|Preview không ghi save — Patch mẫu khóa: xem trước rồi modal mua; giữ vị trí cuộn|CHƯA CÓ|inline-4:L5 · `dropLockedChoices`|`portraits.js`: Không có|Không|
|138|Sở hữu dung nhan tạm / vĩnh viễn — appearanceOwned theo kiếp vs points ownership account, dnLocks|PHỤ THUỘC SERVER MẤT|inline-8:L2052 · `restrictAppearanceToOwned`|`portraits.js`: Cần entitlement server mới; renderer có thể copy|Có:shop/perms/credits|
|139|Quà dung nhan theo kiếp — GIFT_EVENTS/FIXED_ITEMS/MODES/RARITIES; giftInventory/giftSeen|CHƯA CÓ|inline-8:L11566 · `triggerAppearanceGiftEvent`|`portraits.js`: Client gift engine có dữ liệu, chưa sao chép|Không|
|140|Quà phụ kiện vào đúng kit slot — equipGiftOnAccessoryKit; kỷ vật/thưởng/thường|CHƯA CÓ|inline-8:L11431 · `equipGiftOnAccessoryKit`|`portraits.js`: Không có|Không|
|141|Chân dung trẻ / người lớn / con — CHILD_PORTRAITS, portraitAgeInGame, portraitSeedFromName|CÓ KHÁC BIỆT|inline-8:L2832 · `getChildPortrait`|`portraits.js`: Ảnh tuổi thơ chung, thiếu đầy đủ tuổi/giới|Không|
|142|Chân dung NPC theo lớp — ADULT_NPC_CATALOGUE, atlas sheets00..09, class from wealth/bg|CHƯA CÓ|inline-8:L34 · `adultNpcPortraitMarkup`|`portraits.js`: Không có NPC atlas/class renderer|Không|
|143|Tranh sự kiện / kết cục / hồi tiếp / nghề — ART_NAMES/ORDER/GROUP/TITLES/MAP, lazy art lookup|CÓ KHÁC BIỆT|inline-8:L13293 · `artForTitle`|`systems-ui.js`: Họa quyển chủ yếu kết cục, không đầy đủ event art|Không|
|144|Mở khóa gallery xuyên kiếp — markArt, ART_KEY, nhóm5loại, mở khi gặp lần đầu|CÓ KHÁC BIỆT|inline-8:L2493 · `markArt`|`storage.js`: Có gallery nhưng keys/phạm vi khác|Không|
|145|Tải ảnh pack dự phòng — __imgPack src/setAttribute/onerror hook, pack_bg/ev/ui|CHƯA CÓ|inline-3:L4 · `__imgPack`|`portraits.js`: Rebuild dataURI pack khác, chưa đủ tài nguyên|Không|
|146|Avatar / cảnh SVG theo mùa — renderAvatarSVG/renderSceneSVG, SKY4mùa|CHƯA CÓ|inline-8:L2624 · `renderSceneSVG`|`main.js`: Giao diện rebuild riêng|Không|
|147|Thanh chỉ số / thông tin / nghề / gia sản — renderUI, các tab học/gia môn/thiên hạ/biến cố|CÓ KHÁC BIỆT|inline-8:L2890 · `renderUI`|`main.js`: Có phần lõi nhưng bố cục/độ chi tiết khác|Không|
|148|Accordion giữ trạng thái cuộn — foldGiaSanSections, liftCareerBoxes, details open preservation|CHƯA CÓ|inline-8:L4344 · `foldGiaSanSections`|`systems-ui.js`: Chưa cùng hành vi|Không|
|149|Tooltip giải thích nút khóa — capture pointer nút disabled, cardHint/reason, toast|CHƯA CÓ|inline-15:L26 · `cardHint`|`main.js`: Chưa có lớp giải thích chung gốc|Không|
|150|Modal / tranh phóng to / đáp án động — showModal/layoutEventChoices/queueImmediateOutcome|CÓ KHÁC BIỆT|inline-8:L3748 · `showModal`|`main.js`: Có pending UI, không tương đương modal gốc|Không|
|151|Cài đặt quay lại đúng màn trước — Patch startWatch: đóng mục con quay settings|CHƯA CÓ|inline-16:L7 · `startWatch`|`main.js`: Không có settings hierarchy tương đương|Không|
|152|Nhạc nền ba bài tự sinh — WebAudio ngũ cung: Cổ Cầm/Hội Làng/Đêm Trăng|CHƯA CÓ|inline-14:L27 · `playMusic`|`main.js`: Không có nhạc nền|Không|
|153|Âm thao tác và âm sự kiện — pluck/flute/drum; throttle120ms/70ms, chạm đầu mới bật|CHƯA CÓ|inline-14:L35 · `pluck`|`main.js`: Không có|Không|
|154|Âm lượng riêng / tắt nhạc / tiết kiệm tài nguyên — SFX60%, nhạc35%;0dừng tạo nhạc, applyVol|CHƯA CÓ|inline-14:L22 · `applyVol`|`main.js`: Không có|Không|
|155|Animation và responsive — CSS keyframes, tooltip/mg timer, responsive mobile|CÓ KHÁC BIỆT|inline-8:L3478 · `mgOpen`|`style.css`: Rebuild có responsive riêng, chưa pixel/animation parity|Không|
|156|Cài PWA / iPhone hướng dẫn — beforeinstallprompt, manifest standalone portrait|CHƯA CÓ|inline-9:L6 · `beforeinstallprompt`|`index.html`: Không có manifest/SW trong root đã kiểm|Không|
|157|Service worker network-only — sw.js không cache offline, lỗi503 khi mất mạng|CHƯA CÓ|inline-0:L4 · `sw.js`|`index.html`: Không coi PWA gốc là offline gameplay|Không|

### 05 · Lưu / tài khoản / điểm / dịch vụ

|ID|Tính năng / dữ liệu và cách chạy gốc|Trạng thái baseline|Bằng chứng gốc|Đối chiếu rebuild / khác biệt|Server|
|---|---|---|---|---|---|
|158|Autosave local theo tài khoản — SAVE_KEY v3 + ::account; sanitize state trước tải|CÓ KHÁC BIỆT|inline-8:L2463 · `saveGame`|`storage.js`: Rebuild schema3/khóa btps-rebuild; không byte-compatible|Không|
|159|Tiền kiếp tối đa5 — LIVES_MAX=5, bao gồm kiếp đang sống, archive/open|CÓ KHÁC BIỆT|inline-8:L12886 · `loadLives`|`storage.js`: Có archive nhưng tổ chức và giới hạn khác|Không|
|160|Bảng Vàng kết cục — unlockEnding xuyên kiếp; danh mục và badge|CÓ KHÁC BIỆT|inline-8:L2485 · `unlockEnding`|`storage.js`: Có collection endings; thêm ending rebuild|Không|
|161|Lưu toàn bộ bộ sưu tập lên cloud — save/endings/gallery/lives qua Firebase SDK13.2.0|CÓ KHÁC BIỆT|inline-8:L14133 · `const KEYS`|`firebase-backend.js`: Rebuild13.4.0, payload/merge/conflict khác|Không|
|162|Đăng ký / đăng nhập / đăng xuất — Firebase + fallback tài khoản local; tên chuẩn hóa; salted hash|CÓ KHÁC BIỆT|inline-8:L14251 · `const ACC_LIST`|`firebase-backend.js`: Rebuild email/password, không fallback tài khoản gốc|Không|
|163|Ẩn/hiện mật khẩu và xác nhận mật khẩu — Account eye button, register pass2|CÓ KHÁC BIỆT|inline-8:L14251 · `const ACC_LIST`|`firebase-backend.js`: Có form riêng; chưa UI parity|Không|
|164|Khôi phục mật khẩu — UI gốc ghi không có lấy lại mật khẩu; không thử account recovery|KHÔNG RÕ|inline-8:L14251 · `const ACC_LIST`|`firebase-backend.js`: Rebuild có gửi reset; khả năng gốc khác ở server không kiểm|Không|
|165|Luân Hồi Đài / tiếp tục kiếp — Về màn đầu không xóa kiếp; checkSavedBanner|CÓ KHÁC BIỆT|inline-8:L13614 · `checkSavedBanner`|`main.js`: Có đời mới/tải nhưng flow khác|Không|
|166|Ví Điểm Nhân Gian — Theo account; tiêu/nhận điểm, giá trị không âm|CHƯA CÓ|inline-8:L14175 · `btps_points::`|`storage.js`: Chưa có points ledger|Không|
|167|260 mục tiêu thưởng điểm — OBJECTIVE_GROUPS; metric/ngưỡng/điểm, completed ledger|CHƯA CÓ|inline-8:L13708 · `OBJECTIVE_GROUPS`|`storage.js`: Chưa có mục tiêu; phải chống thưởng trùng|Không|
|168|Điểm khi kết đời / kết cục mới — Default newEnding200; age60:100,age80:300 thay60|CHƯA CÓ|inline-8:L3864 · `pointRules`|`storage.js`: Chưa có thưởng điểm|Không|
|169|Đổi điểm và vàng hai chiều — Mua1điểm=1000Lượng vàng; bán1điểm=100Lượng vàng|CHƯA CÓ|inline-8:L3891 · `doSellPoint`|`systems.js`: Chưa có; không nhầm Văn và Lượng vàng|Không|
|170|Ticket thừa kế / đặt họ — 30điểm/lượt; trừ khi thực dùng; account scoped|CHƯA CÓ|inline-11:L12 · `TICKET_PRICE`|`storage.js`: Rebuild thừa kế miễn phí, chưa ticket|Không|
|171|Lượt chuyển kiếp theo ngày — Default10miễnphí/ngày, mua thêm30điểm; bonus không hết hạn|CHƯA CÓ|inline-8:L14175 · `btps_turns::`|`storage.js`: Rebuild không hạn lượt|Không|
|172|Liên kết nhóm cộng đồng — openCommunityGroup, mở link ngoài trong source|CHƯA CÓ|inline-11:L42 · `openCommunityGroup`|`main.js`: Chưa có; không tự thay link hay quảng bá|Không|
|173|Shop gói quyền — Client DEF5gói; price20k/20k/35k/10k/30k VNĐ, server cấu hình lại|PHỤ THUỘC SERVER MẤT|inline-8:L15141 · `/api/shop`|`firebase-backend.js`: Không có; DEF là fallback, không phải bảng giá server đã xác minh|Có:shop|
|174|Tạo đơn / lịch sử / QR chuyển khoản — placeOrder/myOrders, pending cap3 fallback, mã đơn|PHỤ THUỘC SERVER MẤT|inline-12:L67 · `placeOrder`|`firebase-backend.js`: Chưa có; không copy thông tin nhận tiền|Có:orders|
|175|Duyệt / từ chối đơn và cấp quyền — allOrders/decide; theo dõi đơn người chơi|PHỤ THUỘC SERVER MẤT|inline-12:L76 · `allOrders`|`firebase-backend.js`: Cần thiết kế transaction/idempotency/ACL|Có:orders/perms|
|176|Claim credits và quà quản trị — claimCredits, appearance-gifts; thông báo6giây|PHỤ THUỘC SERVER MẤT|inline-12:L92 · `claimCredits`|`firebase-backend.js`: Cần ledger cấp phát không trùng|Có:credits/gifts|
|177|Perk/quyền vĩnh viễn tài khoản — permList/permSet, inherit/surname và lock ownership|PHỤ THUỘC SERVER MẤT|inline-8:L14488 · `permList`|`firebase-backend.js`: Cần custom role/entitlement; không tin localStorage|Có:perms|
|178|Poll / kết quả / bỏ phiếu — renderPoll/loadPoll/votePoll, choice+u+vid|PHỤ THUỘC SERVER MẤT|inline-8:L14638 · `votePoll`|`firebase-backend.js`: Chưa có; chống bỏ phiếu trùng chưa biết server cũ|Có:poll|
|179|Góp ý / cốt truyện — fbSend; giới hạn3000; phân loại story/idea|PHỤ THUỘC SERVER MẤT|inline-8:L14875 · `fbSend`|`firebase-backend.js`: Chưa có inbox/moderation|Có:feedback|
|180|Bài đã gửi / trả lời / trạng thái — fbMine/fbAdminReply/fbAdminSet, admin feedback|PHỤ THUỘC SERVER MẤT|inline-8:L14848 · `fbMine`|`firebase-backend.js`: Chưa có|Có:feedback|
|181|Bảo trì / thông báo / lịch mở — applyMaint/applyAnnouncement, poll trong thông báo|PHỤ THUỘC SERVER MẤT|inline-8:L14666 · `applyMaint`|`firebase-backend.js`: Chưa có; chỉ đọc contract client|Có:state/maint|
|182|Visit / ping / presence — visit khi mở; ping180s; state90s, bỏ qua hidden; presence/beacon|PHỤ THUỘC SERVER MẤT|inline-8:L14729 · `recordVisit`|`firebase-backend.js`: Không thêm telemetry mới vòng này|Có:visit/ping/presence|
|183|Admin dashboard / thống kê / biểu đồ — loadStats/renderAdmin, players/visits/hours/online|PHỤ THUỘC SERVER MẤT|inline-8:L14919 · `loadStats`|`firebase-backend.js`: Không có; không truy cập dữ liệu quản trị gốc|Có:stats/admin|
|184|Admin chỉnh nhân vật / account / quyền — TABS, chỉnh tài khoản/nhân vật, mở khóa giới hạn tuổi|PHỤ THUỘC SERVER MẤT|inline-8:L3084 · `underAge`|`firebase-backend.js`: Không có; phải phân quyền server mới|Có:admin/perms|
|185|BXH ba bảng độc lập — wealth/social/lifespan, server giữ kỷ lục account|PHỤ THUỘC SERVER MẤT|inline-8:L14915 · `const TABS`|`firebase-backend.js`: Rebuild một điểm tổng hợp top30 không tương đương|Có:leaderboard|
|186|BXH podium / chân dung / hồ sơ — leaderboardVisual + avatar ghép dung nhan|CÓ KHÁC BIỆT|inline-8:L12898 · `leaderboardVisual`|`firebase-backend.js`: Rebuild danh sách text/điểm khác|Không|
|187|BXH lọc vắng / reset / tính lại tài sản — Admin filter24h, reset, rewealth; trừ vàng đổi từ điểm|PHỤ THUỘC SERVER MẤT|/leaderboard.js:L91 · `lb-rewealth-all`|`firebase-backend.js`: Không có; quyền reset tuyệt đối không gọi trên gốc|Có:admin/leaderboard|
|188|Gom gửi BXH / player activity — record mới tối đa5phút, activity~3phút, hidden flush|PHỤ THUỘC SERVER MẤT|/leaderboard.js:L31 · `async function sendActivity`|`firebase-backend.js`: Rebuild publishLife khi kết đời; protocol khác|Có:player-activity|
|189|Chat chữ — GET80tin, CF POSTchat với guestvid/account; TTL4ngày client|PHỤ THUỘC SERVER MẤT|inline-13:L28 · `/api/chat`|`firebase-backend.js`: Rebuild realtime40tin, yêu cầu login; backend khác|Có:chat|
|190|Chat ảnh và nén — Cạnh dài<=1280; WebP/JPEG<=380KB, xóa ảnh đính kèm|PHỤ THUỘC SERVER MẤT|inline-4:L5 · `compress`|`firebase-backend.js`: Chưa có; cần storage/quota/kiểm nội dung|Có:chat/img|
|191|Chat unread / dấu chấm / tự cuộn — markSeen/badge, gần đáy60px; không redraw khi signature không đổi|CÓ KHÁC BIỆT|inline-8:L15288 · `markSeen`|`firebase-backend.js`: Có popup realtime, chưa đầy đủ unread/sound parity|Không|
|192|Chat moderation / xóa tin — Admin delete bất kỳ; own tracking/mine; artifact branch riêng|PHỤ THUỘC SERVER MẤT|inline-13:L28 · `/api/chat`|`firebase-backend.js`: Rebuild chủ tin sửa/xóa, không admin moderation|Có:admin/chat|
|193|Chống gian lận authoritative gốc — Client gửi snapshot; source Worker không có để chứng minh validation|KHÔNG RÕ|inline-12:L134 · `async function sync`|`firestore.rules`: Rebuild rules kiểm kiểu/UID/rate, chưa authoritative; không khẳng định gốc đã chống cheat|Có:thiết kế mới|

## Roadmap được đề xuất / thứ tự chủ game đã chốt

Ước lượng tương đối: S=nhỏ, M=vừa, L=lớn, XL=rất lớn; không phải cam kết số ngày. **Cam kết quy trình**, không cam kết đã có tính năng chỉ vì có tên trong roadmap: lấy dữ liệu/công thức từ nguồn; commit theo hệ; đợi deploy; QA 390px và lưu/tải trước khi chuyển hệ. Chỉ đánh dấu hoàn tất khi có bằng chứng sau deploy.

|Vòng|Phạm vi|Độ phức tạp|Nguồn đủ / phải thiết kế|Điều kiện nghiệm thu|
|---|---|---|---|---|
|6A|Clock quý: age4, stepInYear/lifetimeTurns, 4/2quý, AP1/2, nhãn; tách settlement khỏi event draw|L|Client còn đầy đủ; adapter state rebuild cần ghi nhãn|Biên13→14→14.5→15; AP không reset tùy ý; một chuỗi event/click; save/load giữ kỳ|
|6B|Chu kỳ toàn hệ đang có: income/aging/world/career/family/merchant/rebellion/exams/encounters|XL|Công thức client có, schema rebuild khác|So oracle quý; không gọi annualSystems bốn lần rồi tự coi là parity; thai3quý; thi chờ12tháng; không x4thu nhập nhầm|
|7A|Sĩ tử, Công, Tú Bà, Đạo tặc|XL|Tables/handlers client có|Tuyển/lương/nợ/truy nã/niêm phong/tù; QA thành công và thất bại|
|7B|Gia nghiệp: nhà đất, sức chứa, cho thuê, phương tiện, cổ ngoạn; thuế/sinh hoạt/tang|XL|Client có đủ danh mục và market functions|Thuế trên thị giá đúng; nợ đúng sổ; người chết được dọn; không nhận thuê hai lần|
|7C|Tử tức/điều trị/nhận nuôi/thai sản, mai mối/ly hôn/ngự duyên|XL|Client còn; UI/state port là rebuild integration|Tuổi/giới/điều kiện, lịch thai/điều trị, quyền nuôi và phả hệ nhất quán|
|7D|Quà dung nhan trong kiếp và mục tiêu thưởng điểm|L|Client tables còn; quyền vĩnh viễn server để vòng riêng|Không thưởng trùng sau save/load; quà hết theo kiếp; không tự cấp entitlement server|
|8A|Compositor/kit/ảnh tuổi/gallery event; audio/settings/PWA|XL|Asset/renderer còn; phải kiểm từng đường dẫn/layer|Không hotlink phụ thuộc gốc; ảnh có manifest/digest; canvas/export không lỗi; mobile/touch; nghe thử3bài|
|8B|Minigames khoa cử/võ/chợ, perk tài năng, Nghệ đầy đủ|XL|Client data/algorithms có|Timer/chấm/auto/điều kiện thật như nguồn; không dùng trí thay score|
|8C|Merchant cơ sở/nợ/thuế/kho/khế ước/gates + event queues/causal/story/world|XL|Client có; nhiều coupling|Ngưỡng tích lũy, profit tax2/3/5%, opening×10/×15, hàng thiu/nợ/giáphase đúng|
|9 · Chờ duyệt riêng|Worker replacement Firebase: shop/orders/credits/perms/poll/feedback/admin/chat ảnh/BXH|XL|Chỉ protocol client còn, **không có code server để verbatim**|Thiết kế schema/rules/quota/threat-model và được duyệt trước khi thi công|

### Thiết kế đề xuất nhóm server — CHƯA TRIỂN KHAI

- Shop config public read, admin-only write; orders owner read/create immutable giá chụp tại tạo; trạng thái pending/approved/rejected. Không lưu QR/tài khoản nhận tiền của bản gốc vào rebuild. Không tự bật thanh toán.
- Credits/entitlements: ledger append-only + idempotency key theo order/grant; transaction cấp quyền một lần. Không tin points/perms localStorage để cấp tài sản thật. Admin role không lấy từ client flag.
- Poll: config/public aggregate + một vote/UID hoặc chính sách guest cần duyệt. Feedback: owner/admin read, quota và giới hạn nội dung; admin reply tách audit trail.
- Chat ảnh: cần xác minh dịch vụ lưu ảnh khả dụng dưới gói hiện tại, giới hạn1280px/380KB chỉ là chuẩn client; server vẫn kiểm MIME/bytes/quota, ownership và xóa. **Không tự nâng Blaze hay bật Storage nếu gói yêu cầu trả phí.** Fallback giữ chat text.
- BXH3metric và anti-cheat: client snapshot không authoritative. Nếu không có trusted execution phù hợp Spark, chỉ công bố BXH tin cậy hạn chế, ghi nhãn rõ; không hứa chống gian lận hoàn toàn bằng Rules. Thiết kế lại tổng tài sản loại vàng đổi điểm, records/max và moderation.
- Spark budgets: giới hạn listeners/query/retention; không gọi polling90/180giây gốc cộng với onSnapshot một cách mù quáng. Kiểm tài liệu Firebase/chính sách hiện hành trước khi triển khai; bảng này không duyệt dịch vụ trả phí.
- Auth/cloud gốc đã có Firebase, chỉ port contract cần thiết vào adapter rebuild; không chép password/hash/token, thông tin riêng hay account data.

## Kế hoạch QA bắt buộc cho từng hệ

1. Deploy đúng commit main rồi mở production, màn390px; đo overflow, console/network failures. Không kiểm bản editor rồi ghi production đạt.
2. Đời mới và biên tuổi; nhiều đời qua UI, nhánh thành công/thất bại; test1hệ mới một lúc; kiểm tiền/AP/quý và điều kiện. Không dùng sửa state giả làm đã chơi thật. Test oracle thuần hàm có thể bổ sung nhưng phải gọi đúng là synthetic.
3. Lưu/tải local giữ lifeId/age/step/queues, reload không thưởng/lương hai lần. Save cũ bị từ chối an toàn nếu nâng schema; không cần migration theo chủ game. Giữ các khóa hiện có.
4. Cloud sync, xung đột local/cloud, đăng xuất/đăng nhập với account được phép; không tạo thêm account. BXH/chat regression không gửi spam. Nếu cần gửi tin kiểm thử, xin checkpoint message trước.
5. Ảnh chụp hệ lớn sau QA; ghi URL, commit, ngày và kết quả thật. Không coi chỉ mục code hay screenshot tĩnh là bằng chứng mọi đường gameplay đã chạy.

## Giới hạn chứng cứ / KHÔNG RÕ

- Không có Worker source, không kiểm chứng backend ACL, giá/khóa shop hiện hành, rate limit thực tế hoặc cơ chế chống cheat gốc. Không được biến “client có validate” thành “server chống gian lận”.
- Chưa chứng minh mọi đường đạt Nhất Phẩm Quyền Thần; giữ trạng thái không rõ/khóa theo ROUND3, không tự thiết kế lối thắng giả.
- Mục editor như importZIP/export asset có code nhưng quyền hiển thị thực tế chưa test. Tệp ảnh được kiểm bằng catalog/metadata và source, chưa phải duyệt thị giác toàn bộ ảnh, animation và âm thanh.
- Trong baseline chưa chạy lại43ending, chưa làm dynamic coverage mọi branch, chưa so pixel mọi breakpoint. Đếm193là phạm vi unit đã phân loại, không tuyên bố có chứng minh hình thức rằng không còn nhánh nhỏ nào.
- Original có nhiều lớp ghi đè; **handler cuối cùng và call chain mới quyết định runtime**. ASSETS_SHOP cũ không được dùng thay PROPERTY_TYPES hiện hành, comment cũ không được dùng thay nextTurn thực tế.

## Phụ lục A — nguồn và kích thước

|Nguồn|Ký tự đọc|Vai trò|
|---|---:|---|
|inline-0 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|332|Bootstrap/data/patch/UI|
|inline-1 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|442|Bootstrap/data/patch/UI|
|inline-2 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|184|Bootstrap/data/patch/UI|
|inline-3 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|2068|Bootstrap/data/patch/UI|
|inline-4 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|588926|Creator string + renderer|
|inline-5 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|4147|Bootstrap/data/patch/UI|
|inline-6 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|4736|Bootstrap/data/patch/UI|
|inline-7 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|19262|Bootstrap/data/patch/UI|
|inline-8 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|1160740|Gameplay/auth/cloud/admin chính|
|inline-9 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|2094|Bootstrap/data/patch/UI|
|inline-10 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|467|Bootstrap/data/patch/UI|
|inline-11 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|6217|Bootstrap/data/patch/UI|
|inline-12 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|27800|Shop/orders/locks|
|inline-13 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|12296|Chat|
|inline-14 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|12574|Audio|
|inline-15 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|5316|Bootstrap/data/patch/UI|
|inline-16 @ https://bach-the-phu-sinh.violettt5504.workers.dev/|1463|Bootstrap/data/patch/UI|
|https://bach-the-phu-sinh.violettt5504.workers.dev/assets/dung_nhan_pack.js|5739604|External script GET|
|https://bach-the-phu-sinh.violettt5504.workers.dev/assets/acc/kit.js|41158|External script GET|
|https://bach-the-phu-sinh.violettt5504.workers.dev/firebase-config.js?v=1796288755622|429|External script GET|
|https://bach-the-phu-sinh.violettt5504.workers.dev/elite-intrigue-events.js|20971|External script GET|
|https://bach-the-phu-sinh.violettt5504.workers.dev/leaderboard.js?v=87|32858|External script GET|
|https://bach-the-phu-sinh.violettt5504.workers.dev/sw.js|585|PWA/style GET|
|https://bach-the-phu-sinh.violettt5504.workers.dev/manifest.webmanifest|597|PWA/style GET|
|https://bach-the-phu-sinh.violettt5504.workers.dev/leaderboard.css?v=85|9776|PWA/style GET|

Kích thước là số ký tự source đã đọc, không phải byte nén HTTP hay kích thước ảnh giải mã. Không tải/nâng/sửa server gốc.

## Phụ lục B — chỉ mục dữ liệu gameplay

Tên/dòng là nơi bắt đầu khai báo trong inline-8; có cả hằng phụ trợ, không tự tính mỗi hằng là một tính năng.

- L5 `ADULT_NPC_CATALOGUE`
- L6 `ADULT_NPC_INDEX`
- L46 `ACC_ID`
- L47 `SAVE_KEY`
- L48 `ENDINGS_KEY`
- L51 `BACKGROUNDS`
- L119 `TALENTS`
- L128 `ARTS`
- L130 `SURNAMES`
- L131 `NAMES`
- L133 `CAREER_TRACKS`
- L214 `OFFICE_TRACKS`
- L247 `OFFICE_GRADE_CONTEXTS`
- L259 `OFFICE_TOPICS`
- L292 `OFFICE_ACTIONS`
- L312 `OFFICE_TITLES`
- L590 `OFFICE_RANK_STAKES`
- L601 `OFFICE_EVENTS`
- L622 `MEDICAL_EVENTS`
- L661 `MEDICAL_OPTIONS`
- L684 `CAUSAL_QUOTAS`
- L685 `CAUSAL_EVENT_IDS`
- L698 `CAUSAL_STYLE_THEMES`
- L714 `CAUSAL_TALES`
- L797 `CAUSAL_BRANCHES`
- L835 `ASSETS_SHOP`
- L845 `LIFE_EVENTS`
- L1162 `EXTRA_LIFE_EVENTS`
- L1310 `EVENT_ACTIONS`
- L1342 `FOUR_CHOICE_ACTIONS`
- L1500 `DEFERRED_DESCENDANT_EVENTS`
- L1501 `EVENT_REWRITES`
- L1560 `EARLY_CHILDHOOD_FRIENDLY`
- L1568 `INFANCY_ONLY`
- L1573 `CHILD_REQUIRED_EVENTS`
- L1579 `ADULT_CHILD_REQUIRED_EVENTS`
- L1580 `SPOUSE_REQUIRED_EVENTS`
- L1584 `STORY_FOLLOWUPS`
- L1595 `STORY_PREQUELS`
- L1599 `SPECIAL_LIFE_ACTIONS`
- L1725 `CLAN_LIFE_EVENTS`
- L1870 `FARM_EVENT_GROUPS`
- L1956 `FARM_EVENTS`
- L1958 `FARM_CHOICES`
- L1966 `FARM_CROP`
- L2056 `L`
- L2085 `MERCHANT_BUSINESSES`
- L2093 `MERCHANT_ROUTES`
- L2103 `MERCHANT_PROMOTION`
- L2111 `MERCHANT_GOODS`
- L2568 `CASH_HISTORY_LIMIT`
- L2606 `CASH_WORDS`
- L2625 `SKY`
- L2823 `CHILD_PORTRAITS`
- L3119 `DUTIES_PER_HALF_YEAR`
- L3493 `COURTESANS`
- L3530 `COURTESAN_GROUPS`
- L3540 `ENT_RANKS`
- L3541 `ENT_RANK_PRICES`
- L3542 `ENT_ACTIVITIES`
- L3547 `ENT_RECRUIT_FAMILY`
- L3548 `ENT_RECRUIT_GIVEN`
- L3549 `ENT_GROUP_ARTS`
- L3820 `ACT_AGE`
- L3821 `ACT_NAME`
- L3822 `ACT_WHY`
- L3864 `R`
- L3890 `SELL_VANG`
- L3904 `R`
- L3928 `R`
- L4499 `KHAO`
- L4512 `VANSACH_RAW`
- L4513 `VANSACH`
- L4515 `DICT_RAW`
- L4520 `MG_SCENES`
- L4559 `EXAM_COSTS`
- L4565 `HOME_NAME`
- L4588 `VO_LV`
- L4592 `EXAMS`
- L4673 `SITU_JOBS`
- L4829 `TUBA_CAP`
- L4830 `TUBA_NAMES`
- L4856 `TUBA_IMG`
- L4871 `S`
- L5054 `DAO_LOOT`
- L5055 `DAO_TARGETS`
- L5234 `HAC_TRAIN`
- L5258 `UG_DUTY_SCENES`
- L5259 `UG_DUTY_MID`
- L5260 `UG_DUTY_HIGH`
- L5261 `UG_TWISTS`
- L5262 `UG_TIER`
- L5263 `UG_TIER_CFG`
- L5270 `UG_PHASES`
- L5558 `HOI_IMGS`
- L5562 `PZ`
- L5570 `N`
- L5575 `L`
- L5657 `VS_TIME`
- L5739 `NT`
- L5740 `TU`
- L5854 `R`
- L5931 `NAMES`
- L5999 `NAMES`
- L6054 `MK_GOODS`
- L6061 `MK_MARKETS`
- L6084 `START`
- L6217 `APPRENTICE_NEED`
- L6218 `APPRENTICE`
- L6487 `MERCHANT_CONTRACTS`
- L6746 `MATCHMAKER_TIERS`
- L6751 `MATCHMAKER_CLASS`
- L6757 `ROYAL_MATCH_TYPES`
- L6765 `ROYAL_SEARCH_SURCHARGE`
- L6816 `MATCHMAKER_TRAITS`
- L7412 `CHILD_STAT_FIELDS`
- L7561 `MATERNITY_RETURN`
- L7659 `FAMILY_EVENTS`
- L7735 `ROYAL_MARRIAGE_EVENTS`
- L7893 `WORLD_PHASES`
- L7902 `COURT_FACTIONS`
- L7910 `HOMETOWNS`
- L7928 `HOME_DIST_LABEL`
- L7941 `TRAVEL_TOWN`
- L7964 `TRAVEL_PLACES`
- L7972 `EXPANSION_RAW`
- L8112 `EXPANSION_EVENTS`
- L8120 `EXPANSION_ACTIONS`
- L8138 `EXPANSION_BRANCHES`
- L8172 `EXPANSION_CATEGORY_LABEL`
- L8510 `PROPERTY_TYPES`
- L8517 `VEHICLE_TYPES`
- L8524 `COLLECTIBLE_TYPES`
- L8533 `PROPERTY_CLIMATES`
- L9057 `ESTATE_WORLD_EVENTS`
- L9089 `ESTATE_EVENT_DECISIONS`
- L9096 `ESTATE_RENT_OFFER_DECISIONS`
- L9100 `ESTATE_EVENT_OUTCOMES`
- L9282 `ECONOMY_TIERS`
- L9290 `ECONOMY_SHOP_LICENSE`
- L9291 `FUNERAL_BASE`
- L9313 `KIN_GIVEN`
- L9617 `FERTILITY_SCENES`
- L9643 `FERTILITY_EVENTS`
- L9648 `F`
- L9655 `CHILD_NAMES`
- L9660 `FERTILITY_ACTIONS`
- L9672 `FERTILITY_QUALITY`
- L9675 `FERTILITY_BRANCH_WEIGHTS`
- L9682 `FERTILITY_AFTER`
- L9829 `FERTILITY_TREATMENTS`
- L10044 `FERTILITY_SPOUSE_TAGS`
- L10333 `FARM_FOLLOWUP_KIND`
- L10472 `OFFICE_STYLES`
- L10491 `OFFICE_STYLE_EFFECTS`
- L10702 `MEDICAL_CLINIC_COSTS`
- L10703 `MEDICAL_CLINIC_INCOME`
- L10941 `CAUSAL_CONTEXT_TURNS`
- L10949 `CHILD_CAUSAL_RESPONSES`
- L11209 `ELITE_INTRIGUE_EVENTS`
- L11213 `ELITE_INTRIGUE_ART`
- L11245 `ELITE_INTRIGUE_EFFECTS`
- L11277 `ELITE_INTRIGUE_OUTCOMES`
- L11393 `GIFT_RARITIES`
- L11394 `GIFT_MODES`
- L11395 `GIFT_ITEM_NAMES`
- L11413 `GIFT_FIXED_ITEMS`
- L11427 `GIFT_KIT_SLOTS`
- L11465 `GIFT_EVENTS`
- L11618 `NGHE_SPECS`
- L11624 `NGHE_BRANCHES`
- L11628 `NGHE_BASE_RANKS`
- L11644 `NGHE_EVENT_GROUPS`
- L11703 `NGHE_EVENT_ORDER`
- L11704 `NGHE_EVENTS`
- L11708 `NGHE_SCENE_ART`
- L11714 `NGHE_EVENT_CHOICES`
- L11951 `REBELLION_ROUTES`
- L11958 `REBELLION_SCENES`
- L12028 `REBELLION_EVENTS`
- L12041 `REBELLION_BRANCH_TEXT`
- L12067 `REBELLION_FATES`
- L12162 `REBEL_MIN_INT`
- L12191 `REBEL_ACTIONS`
- L12402 `REBEL_ANCESTRAL_EPISODES`
- L12835 `R`
- L12884 `LIVES_KEY`
- L12885 `LIVES_MAX`
- L13176 `ART_NAMES`
- L13177 `ART_ORDER`
- L13178 `ART_GROUP`
- L13179 `ART_GROUP_NAME`
- L13180 `ART_ENDINGS`
- L13184 `ART_TITLES`
- L13200 `ART_KEY`
- L13207 `NEW_STORY_ART`
- L13351 `STAGE_ART`
- L13358 `ART_MAP`
- L13688 `OBJECTIVE_KEY`
- L13689 `OBJECTIVE_STATS`
- L13708 `OBJECTIVE_GROUPS`
- L13870 `OBJECTIVE_INFO`
- L13894 `OBJECTIVES`
- L13905 `OBJECTIVE_BY_ID`
- L14131 `ON_WEB`
- L14132 `BASE`
- L14133 `KEYS`
- L14251 `ACC_LIST`
- L14252 `GUEST_SAVE`
- L14261 `ADMIN_NAME`
- L14278 `RULES`
- L14432 `LS`
- L14433 `ADMIN_DEVICE`
- L14449 `CF`
- L14450 `TOKEN_KEY`
- L14485 `PERMS`
- L14532 `GIFT_PARTS`
- L14584 `MAINT_DELAY_MIN`
- L14839 `QUICK_TABS`
- L14915 `TABS`
- L14916 `ENDINGS_ALL`
- L15280 `FB_SEEN`
- L15340 `H4MAP`
- L15354 `ICON_TEXT`
- L15486 `ANNOT`
- L15487 `KEEP`

## Phụ lục C — toàn bộ named functions và window handlers

Chỉ mục phát sinh từ source đã đọc, không bao gồm mọi arrow/callback vô danh; function count không phải feature count. Mã helper không tự chứng minh khả năng reach được qua UI.

### inline-2

- L3 `underAge`

### inline-4

- L3 `window.__readEmbeddedAppearance`
- L4 `window.__writeEmbeddedAppearance`
- L5 `currentFaceMarks`
- L5 `rankThumbnail`
- L5 `defaultState`
- L5 `normalizeState`
- L5 `restoreState`
- L5 `num`
- L5 `getKey`
- L5 `countTotal`
- L5 `color`
- L5 `notice`
- L5 `persist`
- L5 `action`
- L5 `undoAction`
- L5 `redoAction`
- L5 `kitChars`
- L5 `hairNames`
- L5 `kitChar`
- L5 `kitOn`
- L5 `kitHairKey`
- L5 `kitSlotAnchor`
- L5 `kitSlots`
- L5 `kitItems`
- L5 `kitSelected`
- L5 `kitCleanMode`
- L5 `kitCleanFile`
- L5 `kitItemOps`
- L5 `placeKitImage`
- L5 `lockKey`
- L5 `lockPrice`
- L5 `lockedFor`
- L5 `lockBadge`
- L5 `openLockEditor`
- L5 `openBuyModal`
- L5 `dropLockedChoices`
- L5 `galleryChoices`
- L5 `galleryImage`
- L5 `galleryCrop`
- L5 `renderNav`
- L5 `renderGender`
- L5 `renderPanel`
- L5 `hasPaintedChoice`
- L5 `renderOfficialChoices`
- L5 `isOutfitBoundAccessory`
- L5 `selectedAccessoryVariant`
- L5 `addNewAccessoryLayers`
- L5 `renderOutfitChoices`
- L5 `choiceGrid`
- L5 `swatches`
- L5 `renderSliders`
- L5 `renderAssetPanel`
- L5 `eyeSVG`
- L5 `browSVG`
- L5 `noseSVG`
- L5 `lipSVG`
- L5 `blushSVG`
- L5 `shadowSVG`
- L5 `hairBackSVG`
- L5 `hairFrontSVG`
- L5 `outfitSVG`
- L5 `accessorySVG`
- L5 `getOffset`
- L5 `addOp`
- L5 `paintedWebUrl`
- L5 `addPaint`
- L5 `addTint`
- L5 `tintMaskURL`
- L5 `addFaceTints`
- L5 `portraitAgeInGame`
- L5 `getMask`
- L5 `renderPortrait`
- L5 `renderAll`
- L5 `selectChoice`
- L5 `initEvents`
- L5 `rand`
- L5 `switchGender`
- L5 `openModal`
- L5 `closeModal`
- L5 `savedLooks`
- L5 `openSaveModal`
- L5 `downloadBlob`
- L5 `exportConfig`
- L5 `exportOutfitManifest`
- L5 `getImage`
- L5 `svgImage`
- L5 `tempCanvas`
- L5 `ellipseMask`
- L5 `maskCanvas`
- L5 `tintCanvas`
- L5 `exportPng`
- L5 `openDB`
- L5 `dbReadAll`
- L5 `dbPut`
- L5 `normalizeName`
- L5 `readZip`
- L5 `importAssets`
- L5 `initAssets`
- L13 `window.__getAgingOverlay`
- L16 `window.__getEmbeddedAsset`

### inline-5

- L2 `lockBadge`
- L14 `openLockEditor`
- L39 `openBuyModal`

### inline-6

- L4 `dropLockedChoices`
- L19 `persist`
- L22 `persist`

### inline-8

- L7 `adultNpcClassFromWealth`
- L11 `adultNpcClassFromBackground`
- L14 `adultNpcEscape`
- L17 `adultNpcValidId`
- L21 `adultNpcPickId`
- L34 `adultNpcPortraitMarkup`
- L676 `causalHash`
- L686 `initializeCausalIds`
- L830 `lifetimeTurnsFromAge`
- L1698 `officePromotionEligible`
- L1708 `availableDaughterForWedding`
- L1711 `marriedDaughter`
- L1714 `ownsMerchantShop`
- L1722 `hasKnownAncestralClan`
- L1734 `ownsFarmLand`
- L1735 `ownsGarden`
- L1739 `ownsAntique`
- L1746 `isLifeEventAppropriate`
- L1799 `createFamily`
- L1803 `sanitizeFamily`
- L1854 `createWorkshop`
- L1857 `sanitizeWorkshop`
- L1863 `familyGeneratedName`
- L1973 `createDefaultFarm`
- L1979 `sanitizeFarm`
- L2014 `createAppearance`
- L2021 `sanitizeAppearance`
- L2052 `restrictAppearanceToOwned`
- L2070 `formatMoney`
- L2116 `createMerchant`
- L2127 `sanitizeMerchant`
- L2153 `createDefaultChar`
- L2263 `migratePointGold`
- L2279 `sanitizeCharData`
- L2280 `sanitizeCharDataCore`
- L2463 `saveGame`
- L2475 `loadSavedGame`
- L2485 `unlockEnding`
- L2497 `updateEndingBadge`
- L2504 `rollBirthData`
- L2528 `renderGachaPreview`
- L2563 `getPeriodLabel`
- L2569 `sanitizeCashLedger`
- L2581 `captureCashChange`
- L2598 `escapeCashText`
- L2607 `addLog`
- L2619 `seasonOf`
- L2624 `renderSceneSVG`
- L2711 `renderAvatarSVG`
- L2792 `getCareerTrack`
- L2799 `getRoleTitle`
- L2810 `window.selectBirthGender`
- L2817 `syncAppearanceStorage`
- L2827 `portraitSeedFromName`
- L2832 `getChildPortrait`
- L2837 `renderCharacterPortrait`
- L2883 `window.toggleRankOutfit`
- L2892 `renderAppearanceTab`
- L2954 `window.openAppearanceEditor`
- L2965 `window.__refreshAppearanceOwnership`
- L2975 `window.closeAppearanceEditor`
- L2999 `renderUI`
- L3094 `getTurnActions`
- L3112 `renderActionsTab`
- L3120 `thatNgheDutyTitle`
- L3124 `halfYearDutyTag`
- L3127 `halfYearDutyUsed`
- L3132 `officeDutyPeriodTag`
- L3135 `officeDutyUsed`
- L3138 `officeDutyRemaining`
- L3141 `medicalDutyRemaining`
- L3144 `artDutyRemaining`
- L3147 `thatNgheIdentity`
- L3156 `renderThatNgheCard`
- L3184 `closeThatNghe`
- L3198 `thatNgheRewardValues`
- L3222 `showThatNgheRewardNotice`
- L3292 `window.openThatNghe`
- L3470 `settleActivityTurn`
- L3475 `window.nextTurnPrompt`
- L3554 `entInitialRoster`
- L3557 `entSafe`
- L3561 `entEscape`
- L3564 `entSanitizeRoster`
- L3581 `entSanitizeRedeemed`
- L3590 `entRankIndex`
- L3595 `entRank`
- L3596 `entPerformancePrice`
- L3600 `entActivityPrice`
- L3604 `entIntimacyGain`
- L3607 `entRedemptionPrice`
- L3612 `entRecruit`
- L3622 `entAdvanceYear`
- L3638 `entPlainText`
- L3641 `renderEntertainmentTab`
- L3690 `entQuarterBatch`
- L3702 `applyEntertainmentSearch`
- L3716 `window.setEntertainmentSubtab`
- L3720 `window.setEntertainmentFilter`
- L3724 `window.setEntertainmentRank`
- L3728 `window.searchEntertainment`
- L3732 `window.openCourtesan`
- L3755 `window.visitCourtesan`
- L3783 `window.redeemCourtesan`
- L3824 `ageGateWarn`
- L3831 `paintActLocks`
- L3841 `window.actSub`
- L3860 `renderShopTab`
- L3891 `doSellPoint`
- L3900 `window.openPointExchange`
- L3918 `window.sellPoint`
- L3927 `window.exchangePoints`
- L3938 `window.toggleShopInfo`
- L3944 `window.shopBuy`
- L3953 `shopPrompt`
- L3961 `turnAct`
- L3976 `renderStudyTab`
- L4023 `renderMerchantCareer`
- L4145 `liftCareerBoxes`
- L4159 `renderCareerTab`
- L4286 `renderOfficeCareer`
- L4321 `window.changeParentSurname`
- L4340 `window.giaMonTab`
- L4344 `foldGiaSanSections`
- L4381 `renderAssetsTab`
- L4474 `renderFamilyActivityPanels`
- L4519 `mgStop`
- L4521 `mgOpen`
- L4529 `mgClose`
- L4537 `mgBind`
- L4544 `addStat`
- L4546 `mgOutcome`
- L4566 `homeOf`
- L4570 `examCost`
- L4580 `costHTML`
- L4612 `examAllowed`
- L4618 `examAllowed0`
- L4658 `quizTime`
- L4660 `nowMonths`
- L4662 `siTu`
- L4681 `siTuJobsLeft`
- L4682 `siTuJobWhy`
- L4690 `window.siTuJob`
- L4706 `window.siTuLoan`
- L4722 `siTuNextExam`
- L4726 `renderSiTuPanel`
- L4758 `siTuQuarter`
- L4766 `siTuPayDeduct`
- L4772 `siTuPen`
- L4778 `siTuRoad`
- L4819 `ugBusy`
- L4831 `tuba`
- L4841 `tubaNextReq`
- L4849 `tubaFace`
- L4855 `tubaNewId`
- L4857 `tubaImg`
- L4858 `tubaImgGC`
- L4864 `tubaPickImage`
- L4884 `window.tubaGirl`
- L4895 `tubaNewGirl`
- L4900 `window.tubaAct`
- L4953 `tubaKindCheck`
- L4957 `tubaPromote`
- L4964 `tubaQuarter`
- L4996 `tubaEvent`
- L5020 `renderTubaCareer`
- L5061 `dao`
- L5069 `daoNextReq`
- L5077 `daoJail`
- L5084 `window.daoAct`
- L5137 `daoPromote`
- L5144 `daoQuarter`
- L5153 `daoEvent`
- L5191 `renderDaoCareer`
- L5215 `window.ugQuit`
- L5225 `ugQuarter`
- L5226 `ugEvent`
- L5227 `ugCareerCards`
- L5239 `hacTrainHtml`
- L5245 `window.hacTrain`
- L5271 `ugDutyRemaining`
- L5275 `ugDutyPick`
- L5280 `ugDutyWhy`
- L5290 `window.ugDuty`
- L5315 `ugDutyFinish`
- L5341 `ugDutyCard`
- L5350 `siTuTalented`
- L5354 `triggerSiTuEvent`
- L5422 `waitMonths`
- L5423 `perkText`
- L5435 `window.openExam`
- L5456 `runExam`
- L5488 `runQuiz`
- L5539 `finishQuiz`
- L5564 `pzTime`
- L5566 `pzScore`
- L5567 `hoiPreload`
- L5569 `runPuzzle`
- L5630 `autoPuzzle`
- L5637 `finishHoi`
- L5659 `vsElim`
- L5660 `runVanSach`
- L5707 `autoVanSach`
- L5718 `finishHuong`
- L5748 `tuPick`
- L5753 `tuFresh`
- L5754 `tuParse`
- L5773 `ntDelta`
- L5774 `ntBase`
- L5779 `runNoiTu`
- L5846 `autoNoiTu`
- L5852 `finishDinh`
- L5882 `runDuel`
- L5910 `block`
- L5928 `runVo`
- L5944 `lift`
- L5967 `archery`
- L5997 `finishVo`
- L6028 `openDuelArt`
- L6044 `finishDuelArt`
- L6066 `marketCapital`
- L6070 `openMarket`
- L6083 `runMarket`
- L6126 `finishMarket`
- L6145 `examCard`
- L6158 `window.doAction`
- L6197 `window.doStudy`
- L6223 `window.chooseStudyPath`
- L6229 `window.doApprentice`
- L6239 `studyChoiceHtml`
- L6247 `apprenticeHtml`
- L6258 `merchantLedger`
- L6264 `merchantBusinessWorth`
- L6268 `merchantTradeWorth`
- L6275 `merchantGate`
- L6283 `merchantMeetsGate`
- L6290 `merchantGateText`
- L6301 `merchantWorldFactor`
- L6305 `merchantGoodsFactor`
- L6315 `merchantLicenseTax`
- L6319 `merchantTaxRate`
- L6323 `merchantSettleProfit`
- L6343 `merchantSettleMarket`
- L6355 `merchantStockSpace`
- L6360 `window.merchantBuyBusiness`
- L6371 `window.merchantSellBusiness`
- L6381 `window.merchantOpenRoute`
- L6391 `window.merchantStockAction`
- L6418 `window.merchantOddJob`
- L6431 `window.merchantBorrow`
- L6436 `window.merchantRepay`
- L6442 `merchantQuarter`
- L6495 `window.merchantContract`
- L6536 `merchantCrisis`
- L6570 `window.chooseCareer`
- L6605 `window.workHard`
- L6627 `window.tryPromote`
- L6717 `window.hireWorkshopWorker`
- L6732 `window.buyAsset`
- L6766 `royalTitleValid`
- L6767 `royalTitleMeta`
- L6768 `royalConsortTitle`
- L6771 `createRoyalCourt`
- L6773 `sanitizeRoyalCourt`
- L6792 `royalEligible`
- L6809 `royalApprovalChance`
- L6821 `createMatchmaking`
- L6825 `sanitizeMatchmaking`
- L6846 `matchmakingCandidateAge`
- L6854 `matchmakingAgeMultiplier`
- L6860 `matchmakingMarriageCost`
- L6869 `matchmakingEscape`
- L6873 `matchmakingBatchValid`
- L6879 `matchmakingReserve`
- L6883 `matchmakingRole`
- L6887 `matchmakingAllowed`
- L6892 `matchmakingCandidate`
- L6916 `renderMatchmakingPanel`
- L6968 `window.openMatchmaking`
- L6975 `window.closeMatchmaking`
- L6976 `window.setMatchmakingMode`
- L6982 `window.setMatchmakingTier`
- L6988 `window.setMatchmakingCourtSearch`
- L6994 `window.refreshMatchmaking`
- L7019 `window.proposeMatchmaking`
- L7141 `familyEscape`
- L7147 `window.nurtureMarriage`
- L7160 `window.spendTimeWithChild`
- L7172 `window.educateChild`
- L7184 `window.nameChild`
- L7227 `familySharedChildren`
- L7230 `familySeparationCost`
- L7243 `familyFinishSeparation`
- L7280 `familyChooseCustody`
- L7309 `window.openSeparation`
- L7347 `window.reuniteFormerSpouse`
- L7376 `triggerFamilyRupture`
- L7389 `familyQuarterlySupport`
- L7394 `familyHouseholdWealth`
- L7399 `familyQuarterlyUpkeep`
- L7407 `familyChildTitle`
- L7414 `childDefaultStats`
- L7426 `sanitizeChildStats`
- L7431 `newChildStats`
- L7442 `childStatsMarkup`
- L7448 `childAdvanceYear`
- L7465 `familyPartnerAge`
- L7468 `familyProposal`
- L7516 `window.seekCompanion`
- L7517 `familyConceptionChance`
- L7525 `window.haveChild`
- L7562 `maternityStatus`
- L7579 `maternityNotice`
- L7593 `familyAdvanceQuarter`
- L7693 `applyFamilyEventEffect`
- L7706 `triggerFamilyEvent`
- L7809 `royalEffect`
- L7817 `renderRoyalFamilyPanel`
- L7830 `window.royalAudience`
- L7835 `window.royalRelief`
- L7840 `royalMarriageQuarter`
- L7855 `triggerRoyalMarriageEvent`
- L7884 `royalRebellionBetrayal`
- L7929 `hometownById`
- L7930 `pickHometown`
- L7942 `travelPlaceName`
- L7950 `residenceName`
- L7958 `residenceId`
- L8173 `expClamp`
- L8174 `createRealmState`
- L8175 `createWorldState`
- L8176 `createTravelState`
- L8177 `createEstateState`
- L8178 `createExpansionState`
- L8179 `sanitizeRealmState`
- L8185 `sanitizeWorldState`
- L8190 `sanitizeTravelState`
- L8196 `sanitizeEstateState`
- L8202 `sanitizeExpansionState`
- L8211 `realmAccess`
- L8226 `worldCurrent`
- L8227 `worldQuarter`
- L8248 `realmQuarter`
- L8260 `travelQuarter`
- L8266 `estateQuarter`
- L8277 `estateLedger`
- L8278 `window.estateManage`
- L8294 `window.bookTravel`
- L8305 `window.joinCourtFaction`
- L8313 `window.courtAudience`
- L8321 `expEventEligible`
- L8353 `expApply`
- L8392 `expRecord`
- L8394 `expMakeChoices`
- L8411 `expPresentEvent`
- L8427 `window.openExpansionEvent`
- L8431 `triggerExpansionPending`
- L8457 `triggerExpansionRandom`
- L8463 `renderEstatePanel`
- L8464 `renderWorldTab`
- L8547 `createEstatePortfolio`
- L8551 `createVehicleState`
- L8552 `createCollectionState`
- L8553 `sanitizeEstatePortfolio`
- L8593 `sanitizeVehicleState`
- L8600 `sanitizeCollectionState`
- L8615 `homeUnit`
- L8616 `propertyMarketValue`
- L8620 `currentVehicle`
- L8623 `travelVehicle`
- L8629 `estateOccupants`
- L8634 `estateCapacity`
- L8638 `estateResidents`
- L8649 `estatePortfolioValue`
- L8654 `collectionMarketValue`
- L8660 `collectionDisplayValue`
- L8664 `estateCredit`
- L8671 `estateWrite`
- L8676 `estateRequire`
- L8679 `estateUpdateHomeBonuses`
- L8688 `window.buyProperty`
- L8702 `window.setPrimaryHome`
- L8713 `window.estateFamilyHome`
- L8729 `window.buyVehicle`
- L8740 `window.useVehicle`
- L8746 `window.buyCollectible`
- L8756 `collectionCredit`
- L8763 `window.collectionAction`
- L8791 `window.estateUnitAction`
- L8817 `window.estateServant`
- L8829 `estateMarketQuarter`
- L8908 `estateShopCards`
- L8957 `renderEstateDashboard`
- L9142 `estateEventCandidates`
- L9176 `estateEventChoice`
- L9231 `estatePresentEvent`
- L9243 `window.openEstateWorldEvent`
- L9249 `triggerEstateEventRandom`
- L9254 `triggerEstateEventPending`
- L9292 `createEconomy`
- L9296 `sanitizeEconomy`
- L9319 `fixKinParentName`
- L9326 `createKin`
- L9343 `sanitizeKin`
- L9378 `householdLivingTier`
- L9381 `economyPhaseMultiplier`
- L9386 `adultTaxHeads`
- L9394 `householdTaxRelief`
- L9409 `householdQuarterEstimate`
- L9432 `budgetWrite`
- L9436 `budgetQuarter`
- L9476 `funeralCost`
- L9479 `funeralCharge`
- L9487 `relativeDeath`
- L9506 `mortalityChance`
- L9515 `familyKinYear`
- L9519 `familyMortalityQuarter`
- L9551 `window.resolveFuneral`
- L9569 `triggerFuneralPending`
- L9585 `renderHouseholdBudget`
- L9647 `fertilityEventText`
- L9659 `childGivenName`
- L9676 `fertilityPickBranch`
- L9757 `createFertilityProfile`
- L9763 `sanitizeFertilityProfile`
- L9778 `createFertilityChronicle`
- L9779 `sanitizeFertilityChronicle`
- L9791 `fertilityFor`
- L9795 `fertilityLabel`
- L9801 `fertilityFactor`
- L9802 `fertilityRecord`
- L9805 `fertilitySubject`
- L9815 `fertilityExam`
- L9834 `fertilityTreat`
- L9847 `fertilityQuarter`
- L9872 `fertilityEventAvailable`
- L9911 `fertilityAdoptChild`
- L9927 `fertilityChoiceLabel`
- L9935 `fertilityChoiceExtra`
- L9939 `fertilityEventChoices`
- L10026 `fertilityPresentEvent`
- L10043 `window.openFertilityEvent`
- L10045 `triggerFertilityPending`
- L10081 `triggerFertilityRandom`
- L10086 `window.fertilityAction`
- L10092 `fertilityAdoptFee`
- L10093 `fertilityAdopt`
- L10111 `window.designateHeir`
- L10128 `renderFertilityPanel`
- L10167 `farmApply`
- L10177 `farmQuarter`
- L10209 `renderFarmCareer`
- L10267 `window.farmAction`
- L10307 `window.farmJournal`
- L10318 `farmChoiceEffect`
- L10383 `window.farmEvent`
- L10407 `farmChooseEvent`
- L10423 `triggerFarmConsequence`
- L10511 `siCareerNote`
- L10517 `window.chooseOfficePath`
- L10539 `window.maternityDelegateCommand`
- L10552 `window.officeJournal`
- L10567 `window.officeRetire`
- L10582 `officeApplyStats`
- L10593 `officeCost`
- L10599 `officeSuccessRate`
- L10614 `officeCaseOutcome`
- L10667 `window.officeDuty`
- L10705 `window.medicalUpgrade`
- L10717 `window.medicalJournal`
- L10731 `pickMedicalEvent`
- L10738 `medicalSuccessRate`
- L10746 `medicalApproachCost`
- L10751 `medicalCaseOutcome`
- L10795 `window.medicalPractice`
- L10823 `eventMoneyScale`
- L10832 `eventMoneyDelta`
- L10836 `eventOutcomeDescription`
- L10846 `chooseCausalBranch`
- L10866 `causalDelayTurns`
- L10873 `scheduleConsequence`
- L10892 `mergedCausalEffect`
- L10900 `applyCausalEffect`
- L10909 `forgetPendingConsequence`
- L10916 `resolveCausalEncounter`
- L10957 `causalResponseLabel`
- L10962 `contextualCausalTale`
- L10967 `triggerPendingConsequence`
- L11012 `applyLifeStoryEffect`
- L11087 `scheduleStoryChapter`
- L11100 `findLifeEventByTitle`
- L11109 `presentLifeEvent`
- L11152 `triggerStoryChapter`
- L11167 `applyLifeEventChoice`
- L11190 `triggerLifeEvent`
- L11239 `eliteIntrigueArt`
- L11309 `applyEliteIntrigueChoice`
- L11360 `triggerEliteIntrigueEvent`
- L11431 `equipGiftOnAccessoryKit`
- L11457 `appearanceGiftArt`
- L11543 `appearanceGiftChoices`
- L11549 `giveAppearanceGift`
- L11566 `triggerAppearanceGiftEvent`
- L11592 `window.__lifeGiftOwns`
- L11596 `window.equipAppearanceGift`
- L11638 `getNgheTrack`
- L11720 `createNgheState`
- L11723 `sanitizeNgheState`
- L11749 `ngheRequirements`
- L11754 `ngheBranchRequirement`
- L11762 `ngheCanPromote`
- L11772 `renderNgheCareer`
- L11808 `window.ngheChooseSpec`
- L11814 `window.ngheChooseBranch`
- L11819 `nghePickEvent`
- L11825 `nghePerformanceChance`
- L11831 `nghePlayEvent`
- L11860 `ngheOpenEvent`
- L11874 `window.ngheActivity`
- L11914 `window.ngheJournal`
- L11925 `ngheQuarter`
- L11946 `merchantNetWorth`
- L12032 `rebellionSceneArt`
- L12089 `createRebellion`
- L12093 `sanitizeRebellion`
- L12110 `sanitizeRebellionLegacy`
- L12120 `rebellionRoute`
- L12125 `rebellionGrade`
- L12127 `rebellionRequirements`
- L12149 `rebelApply`
- L12157 `rebelReport`
- L12163 `rebelPrerequisiteFail`
- L12164 `window.rebellionBegin`
- L12185 `window.rebellionAbandon`
- L12201 `window.rebellionAction`
- L12229 `rebelActionChoices`
- L12246 `rebelSelectBranch`
- L12253 `rebelPresentEvent`
- L12278 `rebelPendingConsequence`
- L12298 `rebellionQuarter`
- L12325 `rebelAfterTurn`
- L12331 `window.rebellionMarch`
- L12341 `window.rebellionDesperate`
- L12351 `rebelPowerScore`
- L12359 `window.rebellionFinalChoice`
- L12367 `rebelFinish`
- L12412 `rebelAncestralTurn`
- L12431 `rebelLegacyForChild`
- L12444 `rebellionStatsHtml`
- L12447 `renderRebellionTab`
- L12485 `REBElActionCards`
- L12493 `renderRebellionLegacy`
- L12505 `window.nextTurn`
- L12777 `handleDeath`
- L12886 `loadLives`
- L12890 `saveLives`
- L12898 `leaderboardVisual`
- L12912 `window.__btpsWealthFixDone`
- L12913 `window.__btpsLeaderboardSnapshot`
- L12951 `window.__btpsAdminSnapshot`
- L12970 `makeLifeRecord`
- L12989 `lifeLine`
- L12990 `syncLivingLife`
- L13003 `askArchiveLife`
- L13021 `renderLivesCount`
- L13027 `archiveCurrentLife`
- L13040 `window.openLives`
- L13053 `openLife`
- L13086 `inheritToChild`
- L13285 `markArt`
- L13286 `lifeEventArt`
- L13293 `artForTitle`
- L13301 `showArt`
- L13319 `window.openGallery`
- L13339 `window.openAchievements`
- L13373 `groupArt`
- L13378 `fertArt`
- L13387 `fertilityEventArt`
- L13397 `layoutEventChoices`
- L13417 `queueImmediateOutcome`
- L13422 `triggerImmediateEventConsequence`
- L13437 `showModal`
- L13480 `window.rerollBirth`
- L13487 `validateGivenName`
- L13497 `window.onGivenNameInput`
- L13507 `validateFamilyName`
- L13515 `window.__refreshSurnamePerm`
- L13526 `window.startNewLife`
- L13572 `window.pickGender`
- L13580 `openTurnsPrompt`
- L13598 `window.resumeSavedGame`
- L13607 `window.goToLobby`
- L13618 `window.toggleLog`
- L13624 `window.switchTab`
- L13633 `window.openSaveModal`
- L13639 `window.copySaveCode`
- L13646 `window.importSaveCode`
- L13662 `window.openEndingsModal`
- L13676 `checkSavedBanner`
- L13690 `createObjectiveStats`
- L13691 `sanitizeObjectiveStats`
- L13906 `objectiveMetrics`
- L13967 `objectiveReadMeta`
- L13973 `objectivePersist`
- L13976 `objectiveMergeLedger`
- L13983 `objectiveCheck`
- L14006 `objectiveRecordAction`
- L14012 `renderObjectivesTab`
- L14046 `window.objectiveFilter`
- L14050 `window.objectiveDifficultyFilter`
- L14054 `window.objectiveGoPage`
- L14287 `hash`
- L14298 `render`
- L14488 `permList`
- L14493 `permSet`
- L14573 `giftAdminList`
- L14578 `giftAdminSend`
- L14599 `applyAnnouncement`
- L14615 `renderPoll`
- L14647 `loadPoll`
- L14652 `votePoll`
- L14666 `applyMaint`
- L14700 `maintForm`
- L14708 `setMaint`
- L14729 `recordVisit`
- L14739 `startRoom`
- L14848 `fbMine`
- L14862 `fbAdminReply`
- L14875 `fbSend`
- L14892 `fbAdminList`
- L14905 `fbAdminSet`
- L14917 `alertAdm`
- L14919 `loadStats`
- L14929 `chart`
- L14940 `renderAdmin`
- L15288 `fbRenderMine`

### inline-11

- L57 `trender`

### inline-12

- L21 `cleanLookRule`
- L30 `clean`
- L45 `loadShop`
- L52 `saveShop`
- L62 `myOrders`
- L67 `placeOrder`
- L76 `allOrders`
- L81 `decide`
- L92 `claimCredits`
- L103 `giftToast`
- L118 `hide`
- L134 `syncAppearanceGifts`
- L261 `watchOrders`
- L289 `dnLockLabel`

### inline-13

- L25 `fetchNew`
- L39 `send`
- L63 `del`
- L77 `render`
- L110 `badge`
- L115 `markSeen`
- L118 `poll`
- L129 `schedule`
- L136 `compress`

### inline-14

- L10 `init`
- L24 `applyVol`
- L32 `env`
- L35 `pluck`
- L44 `flute`
- L53 `drone`
- L59 `noise`
- L61 `wood`
- L65 `drum`
- L101 `tick`
- L106 `playMusic`
- L111 `stopMusic`
- L124 `play`
- L135 `start`
- L165 `paint`

### inline-15

- L19 `show`
- L26 `cardHint`
- L32 `reason`
- L51 `disabledAt`

### inline-16

- L7 `startWatch`

### creator-decoded

- L199 `currentFaceMarks`
- L387 `rankThumbnail`
- L403 `defaultState`
- L404 `normalizeState`
- L405 `restoreState`
- L428 `num`
- L429 `getKey`
- L430 `countTotal`
- L431 `color`
- L432 `notice`
- L433 `persist`
- L434 `action`
- L435 `undoAction`
- L436 `redoAction`
- L447 `kitChars`
- L448 `hairNames`
- L449 `kitChar`
- L451 `kitOn`
- L452 `kitHairKey`
- L453 `kitSlotAnchor`
- L456 `kitSlots`
- L457 `kitItems`
- L458 `kitSelected`
- L459 `kitCleanMode`
- L460 `kitCleanFile`
- L461 `kitItemOps`
- L475 `placeKitImage`
- L486 `lockKey`
- L487 `lockPrice`
- L488 `lockedFor`
- L491 `lockBadge`
- L500 `openLockEditor`
- L513 `openBuyModal`
- L520 `dropLockedChoices`
- L524 `galleryChoices`
- L556 `galleryImage`
- L582 `galleryCrop`
- L593 `renderNav`
- L617 `renderGender`
- L618 `renderPanel`
- L645 `hasPaintedChoice`
- L646 `renderOfficialChoices`
- L652 `isOutfitBoundAccessory`
- L653 `selectedAccessoryVariant`
- L654 `addNewAccessoryLayers`
- L660 `renderOutfitChoices`
- L668 `choiceGrid`
- L669 `swatches`
- L670 `renderSliders`
- L671 `renderAssetPanel`
- L679 `eyeSVG`
- L680 `browSVG`
- L681 `noseSVG`
- L682 `lipSVG`
- L683 `blushSVG`
- L684 `shadowSVG`
- L686 `hairBackSVG`
- L687 `hairFrontSVG`
- L689 `outfitSVG`
- L696 `accessorySVG`
- L709 `getOffset`
- L712 `addOp`
- L715 `paintedWebUrl`
- L716 `addPaint`
- L717 `addTint`
- L719 `tintMaskURL`
- L724 `addFaceTints`
- L731 `portraitAgeInGame`
- L737 `getMask`
- L780 `renderPortrait`
- L874 `renderAll`
- L875 `selectChoice`
- L905 `initEvents`
- L1029 `rand`
- L1030 `switchGender`
- L1032 `openModal`
- L1033 `closeModal`
- L1034 `savedLooks`
- L1035 `openSaveModal`
- L1039 `downloadBlob`
- L1040 `exportConfig`
- L1041 `exportOutfitManifest`
- L1049 `getImage`
- L1050 `svgImage`
- L1051 `tempCanvas`
- L1052 `ellipseMask`
- L1058 `maskCanvas`
- L1097 `tintCanvas`
- L1098 `exportPng`
- L1124 `openDB`
- L1125 `dbReadAll`
- L1126 `dbPut`
- L1127 `normalizeName`
- L1128 `readZip`
- L1129 `importAssets`
- L1130 `initAssets`

### /leaderboard.js

- L20 `api`
- L31 `sendActivity`
- L44 `sync`
- L63 `queueSync`
- L78 `ensureBox`
- L146 `swapPodium`
- L170 `load`
- L296 `getPortraitDoc`
- L307 `renderPodium`
- L383 `renderActivityList`
- L433 `showActivityDetail`
- L453 `activityDetailNodes`
- L480 `openPlayerActivity`
- L519 `window.openLeaderboards`

## Phụ lục D — trích dữ liệu verbatim từ client gốc

Các đoạn sau giữ nguyên source trả về (không chạy), ghi rõ phạm vi; không phải bản dump toàn bộ1.8MB HTML. Chỉ dùng dữ liệu/công thức, không chép credential/config tài khoản. Phụ lục C chỉ đường tới phần chưa trích.

### Xuất thân và tài năng — inline-8:L51–128

```js
  const BACKGROUNDS = [
    // 1. Mồ côi (9)
    { tier: 'Mồ côi', name: 'Trẻ bị bỏ rơi cổng chùa', desc: 'Lớn lên nhờ cơm chay và tiếng chuông mõ nhà chùa.', int: 8, vir: 14, hp: 45, hap: 45, fam: 0, money: 50 },
    { tier: 'Mồ côi', name: 'Ăn mày nhặt được đầu chợ', desc: 'Sống lang bạt đầu đường xó chợ, sớm hiểu thói đời.', int: 10, vir: 6, hp: 42, hap: 35, fam: 0, money: 20 },
    { tier: 'Mồ côi', name: 'Cô nhi viện triều đình', desc: 'Được Tế Bần Viện nuôi dưỡng, biết đôi chút chữ nghĩa.', int: 9, vir: 10, hp: 44, hap: 40, fam: 0, money: 80 },
    { tier: 'Mồ côi', name: 'Con tội thần lưu đày', desc: 'Cha mẹ mất trên đường đi đày, mang thân phận tội nhân.', int: 14, vir: 10, hp: 40, hap: 30, fam: 0, money: 100 },
    { tier: 'Mồ côi', name: 'Trẻ lạc giữa loạn lạc', desc: 'Thất lạc gia đình sau cơn binh biến, tự lực mưu sinh.', int: 11, vir: 8, hp: 46, hap: 35, fam: 0, money: 40 },
    { tier: 'Mồ côi', name: 'Con nuôi gánh hát rong', desc: 'Theo đoàn mãi võ sơn đông rày đây mai đó.', int: 9, vir: 9, hp: 52, hap: 48, fam: 2, money: 120 },
    { tier: 'Mồ côi', name: 'Đệ tử nhặt về của đạo quán', desc: 'Được lão đạo sĩ cưu mang trên núi vắng.', int: 12, vir: 13, hp: 48, hap: 50, fam: 1, money: 60 },
    { tier: 'Mồ côi', name: 'Trẻ mồ côi xóm chài', desc: 'Dân chài ven biển thay nhau đùm bọc từ thuở lọt lòng.', int: 7, vir: 12, hp: 54, hap: 48, fam: 0, money: 90 },
    { tier: 'Mồ côi', name: 'Gia nô không rõ nguồn gốc', desc: 'Bị bán vào phủ lớn từ nhỏ làm chân sai vặt.', int: 8, vir: 10, hp: 45, hap: 32, fam: 0, money: 30 },

    // 2. Bần hèn (9)
    { tier: 'Bần hèn', name: 'Tá điền không tấc đất', desc: 'Cả nhà cày thuê cuốc mướn cho địa chủ quanh năm.', int: 6, vir: 11, hp: 52, hap: 45, fam: 0, money: 150 },
    { tier: 'Bần hèn', name: 'Phu khuân vác bến tàu', desc: 'Sức vóc dẻo dai nhưng bữa đói bữa no.', int: 6, vir: 10, hp: 58, hap: 44, fam: 0, money: 200 },
    { tier: 'Bần hèn', name: 'Thợ săn nghèo vùng biên', desc: 'Sống dựa vào núi rừng, quen hiểm nguy từ nhỏ.', int: 8, vir: 9, hp: 56, hap: 48, fam: 1, money: 250 },
    { tier: 'Bần hèn', name: 'Nô bộc phủ quan nhỏ', desc: 'Thân phận thấp kém nhưng sớm thấy cách vận hành quan trường.', int: 11, vir: 9, hp: 46, hap: 40, fam: 0, money: 180 },
    { tier: 'Bần hèn', name: 'Người đốt than trong rừng', desc: 'Quanh năm lấm lem khói bụi nơi thâm sơn.', int: 7, vir: 12, hp: 54, hap: 46, fam: 0, money: 220 },
    { tier: 'Bần hèn', name: 'Thợ vá giày đầu ngõ', desc: 'Gia cảnh chật vật, kiếm từng đồng lẻ qua ngày.', int: 9, vir: 11, hp: 48, hap: 47, fam: 0, money: 240 },
    { tier: 'Bần hèn', name: 'Con nhà phu dịch trạm xá', desc: 'Cha chạy ngựa đưa thư, nhà nghèo nhưng tin tức nhanh nhạy.', int: 10, vir: 10, hp: 50, hap: 46, fam: 1, money: 260 },
    { tier: 'Bần hèn', name: 'Người gác nghĩa trang', desc: 'Sống nơi hẻo lánh ít người qua lại, tâm tính trầm tĩnh.', int: 11, vir: 12, hp: 47, hap: 42, fam: 0, money: 190 },
    { tier: 'Bần hèn', name: 'Thợ đào giếng thuê', desc: 'Lao động nặng nhọc, tính tình chất phác thật thà.', int: 7, vir: 13, hp: 57, hap: 46, fam: 0, money: 230 },

    // 3. Bình dân (9)
    { tier: 'Bình dân', name: 'Nông dân tự canh', desc: 'Có vài sào ruộng riêng, đủ ăn đủ mặc lúc được mùa.', int: 9, vir: 12, hp: 55, hap: 55, fam: 2, money: 800 },
    { tier: 'Bình dân', name: 'Thợ rèn đầu làng', desc: 'Cha làm nghề rèn nông cụ và binh khí thô sơ.', int: 9, vir: 11, hp: 60, hap: 54, fam: 3, money: 1200 },
    { tier: 'Bình dân', name: 'Tiểu thương gánh hàng rong', desc: 'Buôn bán nhỏ ở chợ huyện, đầu óc tính toán nhanh.', int: 12, vir: 9, hp: 52, hap: 52, fam: 2, money: 1500 },
    { tier: 'Bình dân', name: 'Ngư dân có thuyền riêng', desc: 'Đánh bắt ven bờ, cuộc sống phóng khoáng.', int: 8, vir: 11, hp: 58, hap: 56, fam: 2, money: 1100 },
    { tier: 'Bình dân', name: 'Thợ mộc đóng đồ gia dụng', desc: 'Tay nghề khéo léo, được người trong vùng quý trọng.', int: 11, vir: 12, hp: 54, hap: 55, fam: 3, money: 1400 },
    { tier: 'Bình dân', name: 'Chủ quán nước đầu đình', desc: 'Nơi tụ tập khách bộ hành, nghe đủ chuyện thiên hạ.', int: 12, vir: 10, hp: 50, hap: 56, fam: 3, money: 1300 },
    { tier: 'Bình dân', name: 'Thợ dệt lụa thủ công', desc: 'Cả nhà quay tơ dệt vải, cuộc sống êm đềm.', int: 10, vir: 12, hp: 50, hap: 54, fam: 2, money: 1250 },
    { tier: 'Bình dân', name: 'Lính tuần đinh trấn nhỏ', desc: 'Cha giữ trị an trong trấn, gia đình nề nếp.', int: 9, vir: 11, hp: 57, hap: 52, fam: 4, money: 1150 },
    { tier: 'Bình dân', name: 'Thợ gốm làng nghề', desc: 'Nung gốm sứ bán khắp vùng, thu nhập ổn định.', int: 10, vir: 11, hp: 53, hap: 54, fam: 3, money: 1350 },

    // 4. Trung lưu (9)
    { tier: 'Trung lưu', name: 'Tú tài dạy học tư thục', desc: 'Gia đình thanh bạch, sách vở đầy nhà.', int: 18, vir: 16, hp: 50, hap: 58, fam: 8, money: 4500 },
    { tier: 'Trung lưu', name: 'Chủ tiệm thuốc bắc', desc: 'Bốc thuốc cứu người, hiểu biết y lý từ nhỏ.', int: 17, vir: 16, hp: 56, hap: 60, fam: 9, money: 6000 },
    { tier: 'Trung lưu', name: 'Thương nhân buôn vải', desc: 'Có cửa hiệu khang trang nơi phố huyện.', int: 15, vir: 11, hp: 54, hap: 60, fam: 7, money: 8500 },
    { tier: 'Trung lưu', name: 'Địa chủ nhỏ trong vùng', desc: 'Sở hữu vài chục mẫu ruộng tốt, thu tô hàng năm.', int: 13, vir: 10, hp: 55, hap: 62, fam: 8, money: 9000 },
    { tier: 'Trung lưu', name: 'Võ sư mở võ quán', desc: 'Dạy võ phòng thân cho con em trong trấn.', int: 11, vir: 14, hp: 65, hap: 60, fam: 10, money: 5500 },
    { tier: 'Trung lưu', name: 'Chủ tửu lầu hạng trung', desc: 'Khách khứa ra vào tấp nập, gia cảnh sung túc.', int: 14, vir: 11, hp: 54, hap: 62, fam: 8, money: 8000 },
    { tier: 'Trung lưu', name: 'Lại mục nha môn huyện', desc: 'Cha làm thư lại ở huyện đường, quen biết rộng.', int: 16, vir: 10, hp: 52, hap: 58, fam: 9, money: 6500 },
    { tier: 'Trung lưu', name: 'Chủ xưởng đóng thuyền', desc: 'Cung cấp thuyền bè cho thương lái đường sông.', int: 14, vir: 12, hp: 56, hap: 60, fam: 8, money: 8800 },
    { tier: 'Trung lưu', name: 'Nghệ nhân chạm khắc ngọc', desc: 'Tác phẩm tinh xảo được giới nhà giàu ưa chuộng.', int: 15, vir: 13, hp: 51, hap: 61, fam: 9, money: 7500 },

    // 5. Thượng lưu (9)
    { tier: 'Thượng lưu', name: 'Đại phú thương tơ lụa', desc: 'Thương đoàn đi khắp các châu phủ, tiền bạc dư dả.', int: 18, vir: 12, hp: 56, hap: 68, fam: 16, money: 35000 },
    { tier: 'Thượng lưu', name: 'Con quan Ngũ Phẩm', desc: 'Cha làm Tri phủ, từ nhỏ đã được mời danh sư dạy dỗ.', int: 20, vir: 15, hp: 55, hap: 66, fam: 22, money: 28000 },
    { tier: 'Thượng lưu', name: 'Trang chủ sơn trang', desc: 'Làm chủ một vùng đồi núi rộng lớn với hàng trăm gia đinh.', int: 16, vir: 14, hp: 62, hap: 68, fam: 18, money: 32000 },
    { tier: 'Thượng lưu', name: 'Dòng họ thư hương thế gia', desc: 'Ba đời đỗ Tiến sĩ, thanh danh lừng lẫy giới sĩ phu.', int: 24, vir: 18, hp: 52, hap: 65, fam: 25, money: 22000 },
    { tier: 'Thượng lưu', name: 'Chủ tiền trang liên tỉnh', desc: 'Nắm giữ mạch máu tài chính của cả một vùng.', int: 21, vir: 11, hp: 54, hap: 68, fam: 17, money: 45000 },
    { tier: 'Thượng lưu', name: 'Con tướng quân trấn biên', desc: 'Gia phong nghiêm khắc, tinh thông binh pháp và võ nghệ.', int: 16, vir: 16, hp: 66, hap: 62, fam: 24, money: 26000 },
    { tier: 'Thượng lưu', name: 'Thái y trong cung đình', desc: 'Cha phục vụ trong Thái Y Viện, tiếp xúc bậc quyền quý.', int: 22, vir: 17, hp: 58, hap: 65, fam: 20, money: 25000 },
    { tier: 'Thượng lưu', name: 'Đại điền chủ miền nam', desc: 'Ruộng đồng cò bay thẳng cánh, kho thóc chất như núi.', int: 15, vir: 13, hp: 58, hap: 70, fam: 16, money: 38000 },
    { tier: 'Thượng lưu', name: 'Chủ thương hội muối sắt', desc: 'Nắm đặc quyền buôn bán mặt hàng thiết yếu của triều đình.', int: 19, vir: 11, hp: 55, hap: 68, fam: 19, money: 42000 },

    // 6. Quý tộc (9)
    { tier: 'Quý tộc', name: 'Quận công thế tập', desc: 'Dòng dõi khai quốc công thần, hưởng bổng lộc đời đời.', int: 20, vir: 15, hp: 60, hap: 75, fam: 38, money: 80000 },
    { tier: 'Quý tộc', name: 'Con trai/gái Thừa tướng', desc: 'Dưới một người trên vạn người, quyền khuynh triều dã.', int: 25, vir: 14, hp: 58, hap: 72, fam: 45, money: 95000 },
    { tier: 'Quý tộc', name: 'Hoàng tử / Công chúa thất sủng', desc: 'Mang dòng máu hoàng tộc nhưng sống lặng lẽ nơi lãnh cung.', int: 22, vir: 16, hp: 54, hap: 50, fam: 35, money: 40000 },
    { tier: 'Quý tộc', name: 'Hoàng tôn đích xuất', desc: 'Cháu đích tôn của Đương kim Hoàng thượng, vinh hoa tột bậc.', int: 24, vir: 17, hp: 62, hap: 80, fam: 50, money: 120000 },
    { tier: 'Quý tộc', name: 'Con Đại Tướng Quân nắm binh quyền', desc: 'Thống lĩnh mười vạn đại quân, uy chấn tứ phương.', int: 19, vir: 16, hp: 68, hap: 72, fam: 42, money: 85000 },
    { tier: 'Quý tộc', name: 'Hậu duệ Khổng Thánh thế gia', desc: 'Được triều đình sắc phong tước vị, thiên hạ kính ngưỡng.', int: 26, vir: 22, hp: 56, hap: 74, fam: 44, money: 65000 },
    { tier: 'Quý tộc', name: 'Con Quốc trượng ngoại thích', desc: 'Gia tộc Hoàng hậu, giàu sang phú quý không ai bì kịp.', int: 18, vir: 12, hp: 60, hap: 78, fam: 40, money: 110000 },
    { tier: 'Quý tộc', name: 'Phiên vương trấn giữ một phương', desc: 'Cha là Vương gia cai quản cả một vùng đất rộng lớn.', int: 21, vir: 15, hp: 64, hap: 76, fam: 46, money: 105000 },
    { tier: 'Quý tộc', name: 'Con Thượng thư Bộ Hộ', desc: 'Nắm giữ ngân khố quốc gia, gia tư đồ sộ.', int: 23, vir: 14, hp: 58, hap: 75, fam: 38, money: 98000 }
  ];

  const TALENTS = [
    { name: 'Thiên Tài Kinh Doanh', desc: 'Thu nhập từ thương nghiệp và điền trang tăng 30%.', bonus: { int: 4 } },
    { name: 'Mắt Nhìn Thấu Lòng Người', desc: 'Dễ dàng thăng tiến quan trường và tránh tiểu nhân hãm hại.', bonus: { int: 3, vir: 3 } },
    { name: 'Bách Độc Bất Xâm', desc: 'Sinh mệnh dồi dào, giảm mạnh nguy cơ bệnh tật.', bonus: { hp: 15 } },
    { name: 'Văn Khúc Tinh Hạ Phàm', desc: 'Học một biết mười, thi cử khoa bảng cực kỳ thuận lợi.', bonus: { int: 6 } },
    { name: 'Số Đào Hoa', desc: 'Nhân duyên vượng phát, dễ kết giao quý nhân và ý trung nhân.', bonus: { hap: 10, fam: 4 } },
    { name: 'Mệnh Cách Đế Vương', desc: 'Khí chất bất phàm, danh vọng khởi đầu cao vượt trội.', bonus: { fam: 10, int: 3 } }
  ];

  const ARTS = ['Cầm (Âm luật)', 'Kỳ (Cờ vây)', 'Thi (Thơ phú)', 'Họa (Hội họa)', 'Võ (Võ nghệ)'];
```

### Thương: cơ sở/tuyến/gates/hàng — inline-8:L2085–2115

```js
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
```

### Phí thi và helper — inline-8:L4559–4591

```js
  const EXAM_COSTS = {
    khao: { fee: 200, road: 20, stay: 0, where: 'trường huyện, đi về trong ngày' },
    huong: { fee: 500, road: 300, stay: 400, where: 'trường thi ở trấn, trọ gần một tháng' },
    hoi: { fee: 2000, road: 1000, stay: 1500, where: 'kinh thành, trọ cả mùa thi' },
    dinh: { fee: 0, road: 0, stay: 500, where: 'ở lại kinh thành chờ vào điện thi' }
  };
  const HOME_NAME = { kinh: 'ở kinh thành', xa: 'làng quê xa xôi', huyen: 'gần phủ huyện' };
  function homeOf() {
    // Tính theo nơi đang sống (quê quán hoặc nơi đã chuyển tới)
    return hometownById(residenceId()).dist;
  }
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
  function costHTML(k) {
    return `<div class="mg-cost"><div><span>Lệ phí trường thi</span><span>${formatMoney(k.fee)}</span></div>
      <div><span>Lộ phí (${k.where})</span><span>${formatMoney(k.road)}</span></div>
      <div><span>Tá túc</span><span>${formatMoney(k.stay)}</span></div>
      <div class="total"><span>Tổng mỗi lần thi</span><span>${formatMoney(k.total)}</span></div></div>`;
  }

  // ---------- Các kỳ thi ----------
  const VO_LV = {
    vohuong: { pass: 6, decay: 12, wBase: 1.6, duelBase: 55, zone: 1 },
    vohoi: { pass: 7, decay: 17, wBase: 2.0, duelBase: 65, zone: .85 }
  };
```

### Nhà/phương tiện/cổ vật — inline-8:L8510–8532

```js
  const PROPERTY_TYPES=[
    {id:'house1',name:'Nhà Tranh Vách Đất',icon:'icon-asset-house1',cost:3000,capacity:4,fam:2,hap:3,rent:100,upkeep:30,weight:1.2},
    {id:'house_brick',name:'Nhà Ngói Sân Gạch',icon:'icon-asset-tiled-house',cost:24000,capacity:7,fam:5,hap:5,rent:250,upkeep:60,weight:1.15},
    {id:'house2',name:'Tứ Hợp Viện Khang Trang',icon:'icon-asset-house2',cost:96000,capacity:12,fam:10,hap:8,rent:600,upkeep:140,weight:1},
    {id:'house_bamboo',name:'Trang Viên Đồi Trúc',icon:'icon-asset-bamboo-manor',cost:285000,capacity:22,fam:18,hap:12,rent:1600,upkeep:370,weight:.75},
    {id:'mansion',name:'Phủ Đệ Hào Hoa',icon:'icon-asset-mansion',cost:750000,capacity:40,fam:28,hap:18,rent:3500,upkeep:850,weight:.55}
  ];
  const VEHICLE_TYPES=[
    {id:'horse',name:'Tuấn Mã',icon:'icon-asset-horse',cost:9000,fam:5,hap:4,upkeep:45,land:true,water:false,speed:1,discount:.8},
    {id:'carriage',name:'Xe Ngựa',icon:'icon-vehicle-cart',cost:37500,fam:9,hap:5,upkeep:130,land:true,water:false,speed:1,discount:.75},
    {id:'royal_carriage',name:'Xe Ngựa Hoa Lệ',icon:'icon-vehicle-carriage',cost:105000,fam:16,hap:9,upkeep:270,land:true,water:false,speed:1,discount:.65},
    {id:'boat',name:'Thuyền Mui',icon:'icon-vehicle-canopy-boat',cost:60000,fam:10,hap:6,upkeep:190,land:false,water:true,speed:1,discount:.72},
    {id:'ship',name:'Thuyền Buồm Lớn',icon:'icon-vehicle-sailboat',cost:195000,fam:23,hap:12,upkeep:480,land:false,water:true,speed:1,discount:.6}
  ];
  const COLLECTIBLE_TYPES=[
    {id:'porcelain',name:'Bình Gốm Men Ngọc',icon:'icon-col-celadon',kind:'Cổ ngoạn',cost:9000,fam:2,hap:2},
    {id:'bronze',name:'Đồng Đỉnh Khắc Văn',icon:'icon-col-bronze',kind:'Cổ ngoạn',cost:33000,fam:6,hap:4},
    {id:'jade',name:'Ngọc Bội Cổ Truyền',icon:'icon-col-jade',kind:'Cổ ngoạn',cost:127500,fam:15,hap:8},
    {id:'painting_market',name:'Tranh Thủy Mặc Chợ Phiên',icon:'icon-col-painting',kind:'Danh họa',cost:12000,fam:2,hap:3},
    {id:'painting_land',name:'Sơn Thủy Trường Quyển',icon:'icon-col-painting',kind:'Danh họa',cost:45000,fam:8,hap:6},
    {id:'painting_royal',name:'Danh Họa Ngự Bút',icon:'icon-col-painting',kind:'Danh họa',cost:180000,fam:18,hap:10},
    {id:'legacy_antique',name:'Cổ Ngoạn & Danh Họa (gia bảo cũ)',icon:'icon-asset-antique',kind:'Gia bảo',cost:45000,fam:15,hap:10,legacy:true}
  ];
```

### Chi tiêu và tang lễ — inline-8:L9282–9291

```js
  const ECONOMY_TIERS={
    'Mồ côi':{living:45,head:0,funeral:.5},
    'Bần hèn':{living:65,head:12,funeral:.7},
    'Bình dân':{living:95,head:22,funeral:1},
    'Trung lưu':{living:150,head:35,funeral:1.5},
    'Thượng lưu':{living:270,head:65,funeral:2.2},
    'Quý tộc':{living:450,head:95,funeral:3.5}
  };
  const ECONOMY_SHOP_LICENSE=[0,35,90,210,500];
  const FUNERAL_BASE={father:320,mother:320,spouse:400,companion:250,child:220,player:500};
```

### Nghệ: môn/nhánh/ngưỡng — inline-8:L11618–11643

```js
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
```

### 260 dòng mục tiêu theo nhóm — inline-8:L13708–13869

```js
  const OBJECTIVE_GROUPS=[
    {id:'life',name:'Nhân Sinh',icon:'⌛',rows:[
      'Mười năm đầu đời|age|10|1','Bước vào tuổi lập thân|age|15|1',
      'Lễ trưởng thành|age|18|1','Hai mươi xuân xanh|age|20|1',
      'Nhận họ mẹ khi trưởng thành|motherSurname|1|1','Tam thập nhi lập|age|30|1',
      'Tứ thập bất hoặc|age|40|2','Nửa đời trải nghiệm|age|50|2',
      'Hoa giáp an nhiên|age|60|2','Thất thập cổ lai hy|age|70|1',
      'Bát tuần đại thọ|age|80|3','Cửu tuần phúc thọ|age|90|3',
      'Dòng họ nối đời|gen|2|3']},
    {id:'study',name:'Học Vấn',icon:'📚',rows:[
      'Biết đọc biết viết|edu|1|1','Thư sinh khai trí|int|20|1',
      'Năm buổi đọc sách|reads|5|1','Qua kỳ sơ khảo|edu|2|1',
      'Sách không rời tay|reads|20|1','Đạt trí tuệ ba mươi lăm|int|35|1',
      'Chí học cao xa|int|50|2','Thi Hương đề danh|edu|3|2',
      'Thông tường kinh sử|int|65|2','Vinh quy bảng vàng|edu|4|3',
      'Bậc trí giả|int|80|1','Sáu mươi lần dùi mài|reads|60|3',
      'Trí tuệ quán thông|int|95|3']},
    {id:'virtue',name:'Đức Hạnh & Thiện Nguyện',icon:'🪷',rows:[
      'Bố thí lần đầu|charities|1|1','Tấm lòng thiện lương|vir|30|1',
      'Năm lần giúp người|charities|5|1','Cuộc sống vui vẻ|hap|60|1',
      'Đức hạnh làm gương|vir|50|1','Mười lăm lần cứu tế|charities|15|2',
      'Giữ niềm vui trong lòng|hap|80|2','Năm lần giao hảo|socials|5|1',
      'Lòng thiện sâu dày|vir|70|2','Bốn mươi lần phát cháo|charities|40|3',
      'Đức sáng như gương|vir|90|3','Tâm an tự tại|hap|95|3',
      'Bằng hữu bốn phương|socials|20|1']},
    {id:'wealth',name:'Phú Quý & Thuế Phí',icon:'🪙',rows:[
      'Tích lũy năm ngàn Văn|money|5000|1','Vạn Văn trong tay|money|10000|1',
      'Gia tài năm vạn|money|50000|1','Tiền dành một trăm ngàn|money|100000|1',
      'Bạc chất đầy rương|money|250000|2','Nửa triệu Văn gia tài|money|500000|2',
      'Gia tài bạc triệu|money|1000000|3','Nộp một ngàn Văn thuế|taxPaid|1000|1',
      'Gánh vác thuế khóa|taxPaid|10000|2','Đại hộ nộp thuế|taxPaid|50000|1',
      'Sinh kế đủ đầy|livingPaid|5000|1','Chăm lo cơm áo nhiều năm|livingPaid|20000|2',
      'Cơ nghiệp nuôi nhà lâu bền|livingPaid|100000|3']},
    {id:'marry',name:'Phu Thê & Gia Thất',icon:'💞',rows:[
      'Kết một mối chính hôn|primary|1|1','Gia thất hòa thuận|harmony|75|1',
      'Vợ chồng tin cậy|familyTrust|75|1','Mái ấm có tiểu phòng|secondary|1|1',
      'Duyên đôi bền vững|primaryAffection|90|1','Đại gia đình hai tiểu phòng|secondary|2|2',
      'Tin yêu không lay chuyển|familyTrust|90|1','Nhà nhà hòa mục|harmony|90|2',
      'Từng trải qua hai hôn phối|marriageTotal|2|2','Bốn người đồng hành trong gia thất|secondary|4|3',
      'Ba mối duyên chính danh|marriageTotal|3|3','Chàng rể biết vun vén|matrilocal|1|1',
      'Một đời chung thủy hòa thuận|faithfulMarriage|1|3']},
    {id:'children',name:'Tử Tức & Nối Dõi',icon:'👶',rows:[
      'Đón đứa con đầu lòng|children|1|1','Hai tiếng trẻ thơ|children|2|1',
      'Đích tử hay đích nữ|dichChildren|1|1','Mở lòng nhận nghĩa tử|adoptedChildren|1|1',
      'Gia đình ba người con|children|3|2','Con chính phòng có đôi|dichChildren|2|1',
      'Chăm con thứ trong nhà|thuChildren|1|1','Chỉ định người nối nghiệp|heir|1|2',
      'Năm đứa trẻ quây quần|children|5|2','Con đích đông vui|dichChildren|4|3',
      'Hai nghĩa tử được chăm nom|adoptedChildren|2|1','Dựng duyên cho con rể|sonInLaws|1|3',
      'Bát tử đoàn viên|children|8|3']},
    {id:'estate',name:'Nhà Đất & Gia Nghiệp',icon:'🏯',rows:[
      'Mái nhà đầu tiên|houses|1|1','Có hai nơi an cư|houses|2|1',
      'Cho thuê căn đầu tiên|rentedHouses|1|1','Hai loại nhà khác nhau|houseTypes|2|1',
      'Ba căn cơ nghiệp|houses|3|1','Năm mái nhà|houses|5|2',
      'Ba dáng kiến trúc|houseTypes|3|2','Ba căn nhà có khách thuê|rentedHouses|3|2',
      'Ba gia nhân chăm sóc phủ|servants|3|1','Thập trạch chi chủ|houses|10|1',
      'Thu thập đủ năm loại nhà|houseTypes|5|3','Năm căn cho thuê ổn định|rentedHouses|5|3',
      'Tám gia nhân tận tụy|servants|8|3']},
    {id:'collections',name:'Phương Tiện & Sưu Tâm',icon:'🐎',rows:[
      'Tậu phương tiện đầu tiên|vehicles|1|1','Cổ vật đầu tay|collectibles|1|1',
      'Bày một bảo vật|displayed|1|1','Sở hữu hai phương tiện|vehicles|2|1',
      'Bảo vật có đôi|collectibles|2|1','Ba phương tiện đường xa|vehicles|3|2',
      'Phòng trưng bày ba món|displayed|3|2','Bộ sưu tầm bốn món|collectibles|4|2',
      'Bước vào đấu giá|auctions|1|1','Ngựa xe thuyền đủ mặt|vehicles|5|3',
      'Sưu tầm sáu món quý|collectibles|6|3','Năm bảo vật sáng danh|displayed|5|3',
      'Năm cuộc đấu giá|auctions|5|1']},
    {id:'farm',name:'Nông Đạo',icon:'🌾',rows:[
      'Mảnh ruộng đầu tiên|land|1|1','Để dành năm mẫu ruộng|land|5|1',
      'Thóc đầy một kho nhỏ|grain|50|1','Có người giúp việc đồng áng|farmWorkers|1|1',
      'Điền trang mười mẫu|land|10|1','Được mùa hai trăm đấu|grain|200|2',
      'Ba người làm ruộng|farmWorkers|3|1','Cải tiến lối canh tác|farmTechnique|3|2',
      'Trang viên hai mươi mẫu|land|20|2','Đại điền chủ năm mươi mẫu|land|50|3',
      'Lương đầy ngàn đấu|grain|1000|3','Năm tá điền chăm chỉ|farmWorkers|5|1',
      'Nông pháp tinh thông|farmTechnique|8|3']},
    {id:'merchant',name:'Thương Đạo',icon:'💰',rows:[
      'Năm cuộc giao thương|trades|5|1','Mở cửa hiệu đầu tiên|shop|1|1',
      'Thương danh được biết|merchantRenown|25|1','Chuyến thương đoàn thắng lợi|trips|1|1',
      'Hai mươi thương vụ|trades|20|1','Phát triển thương điếm bậc hai|shop|2|2',
      'Năm chuyến đi thu lời|trips|5|2','Thương danh vang châu phủ|merchantRenown|60|2',
      'Gia nhập thương hội|guild|1|1','Trăm lần mua bán|trades|100|1',
      'Thương điếm tối thượng|shop|4|3','Hai mươi chuyến giao thương|trips|20|3',
      'Danh thương thiên hạ|merchantRenown|90|3']},
    {id:'craft',name:'Công Đạo',icon:'⚒️',rows:[
      'Theo nghề thợ thủ công|craft|1|1','Thợ lành nghề|craftRank|1|1',
      'Thuê thợ đầu tiên|workers|1|1','Năm quý có đơn xưởng|fulfilled|5|1',
      'Lập phường chế tác|craftRank|2|1','Ba người thợ chung tay|workers|3|2',
      'Hai mươi lăm quý sản xuất|fulfilled|25|2','Xưởng thuận hòa|workshopLoyalty|90|2',
      'Tượng sư trứ danh|craftRank|3|2','Đại tượng sư Công Bộ|craftRank|4|3',
      'Năm thợ trong xưởng|workers|5|1','Tám mươi quý giữ xưởng|fulfilled|80|3',
      'Đệ nhất xảo tượng|craftRank|5|3']},
    {id:'medical',name:'Y Đạo',icon:'🩺',rows:[
      'Y thuật nhập môn|medSkill|20|1','Cứu sống một người|saved|1|1',
      'Lập y quán|clinic|1|1','Mười lần cứu người|saved|10|1',
      'Tay nghề y sư|medSkill|40|1','Chữa bệnh cho năm mươi người|saved|50|2',
      'Y thuật lão luyện|medSkill|60|2','Mở rộng y quán bậc ba|clinic|3|2',
      'Chữa trị mười bệnh nhân|medFollowups|10|2','Y thuật bậc thầy|medSkill|80|1',
      'Cứu một trăm năm mươi người|saved|150|3','Chữa trị ba mươi bệnh nhân|medFollowups|30|3',
      'Bàn tay danh y tuyệt thế|medSkill|95|3']},
    {id:'civil',name:'Văn Quan',icon:'📜',rows:[
      'Bước vào Văn lộ|civil|1|1','Nhận phẩm quan đầu|civilRank|1|1',
      'Chính tích đầu mùa|merit|30|1','Giữ lòng thanh liêm|integrity|70|1',
      'Thăng ba bậc Văn|civilRank|3|1','Chính tích phủ huyện|merit|60|2',
      'Hai mươi công vụ đã xử lý|civilFollowups|20|2','Thanh liêm nổi tiếng|integrity|90|2',
      'Văn thần bậc cao|civilRank|5|2','Thăng tới quan lộ thượng phẩm|civilRank|7|3',
      'Chính tích tận tâm|merit|90|1','Trăm công vụ đã xử lý|civilFollowups|100|3',
      'Nhất phẩm Văn thần|civilRank|8|3']},
    {id:'military',name:'Võ Quan',icon:'⚔️',rows:[
      'Chọn đường Võ quan|military|1|1','Nhận ấn quân chức|militaryRank|1|1',
      'Võ nghệ bắt đầu tinh thông|martial|30|1','Chiến công đầu tiên|glory|40|1',
      'Ba lần thăng Võ chức|militaryRank|3|1','Võ nghệ tấn tiến|martial|60|2',
      'Hai mươi quân vụ đã xử lý|militaryFollowups|20|2','Quân công lừng lẫy|glory|80|2',
      'Trọng thần trấn ải|militaryRank|5|2','Thượng phẩm võ thần|militaryRank|7|3',
      'Võ nghệ quán quân|martial|90|1','Trăm quân vụ đã xử lý|militaryFollowups|100|3',
      'Nhất phẩm Võ thần|militaryRank|8|3']},
    {id:'arts',name:'Nghệ Đạo',icon:'🎭',rows:[
      'Nhập phường nghệ thuật|artist|1|1','Thăng bậc Nghệ Công|artistRank|1|1',
      'Tài nghệ nảy nở|artSkill|40|1','Biểu diễn hai mươi lăm lần|shows|25|1',
      'Trụ cột đoàn nghệ|artistRank|3|1','Danh nghệ vang danh|artRenown|40|2',
      'Nghệ thuật thuần thục|artSkill|70|2','Chọn đường danh nghệ giang hồ|artGiangHo|1|2',
      'Sáng lập một giáo phường|artTroupe|1|2','Chinh phục đỉnh Nghệ Đạo|artistRank|6|3',
      'Biểu diễn mười buổi|shows|10|1','Nghệ thuật tuyệt đỉnh|artSkill|95|3',
      'Trăm mười buổi thành công|shows|110|3']},
    {id:'royal',name:'Hoàng Tộc & Triều Cục',icon:'👑',rows:[
      'Nội đình chú ý|royalFavor|65|1','Kết duyên hoàng gia|royalMarriage|1|1',
      'Gia môn có huyết mạch hoàng gia|royalBlood|1|1','Hậu vận triều đình đầu tiên|royalFollowups|1|1',
      'Nội đình tín nhiệm|royalFavor|80|1','Năm mối nhân quả hoàng gia|royalFollowups|5|2',
      'Tạo ảnh hưởng trong triều|influence|20|2','Thế lực chốn cung thành|influence|50|2',
      'Vua tôi tin cẩn|realmTrust|70|2','Được nội đình tin yêu tuyệt đối|royalFavor|95|3',
      'Mười lăm hồi âm triều cục|royalFollowups|15|3','Quyền khuynh triều dã|influence|80|3',
      'Triều tín rực rỡ|realmTrust|90|1']},
    {id:'rebellion',name:'Tạo Phản & Binh Biến',icon:'🔥',rows:[
      'Mật nghị khởi sự|plot|1|1','Thâu phục trăm quân|troops|100|1',
      'Năm đồng minh ngầm|allies|5|1','Dân tâm có chuyển biến|popularity|50|1',
      'Phất cờ chính biến|rebellionStarted|1|1','Nuôi ngàn quân|troops|1000|2',
      'Mười lăm đồng minh|allies|15|2','Dân tâm ủng hộ|popularity|80|2',
      'Gánh di họa tạo phản của tổ tiên|rebelLegacy|1|2','Quyết định số phận chính biến|rebelEnding|1|1',
      'Đại quân năm ngàn|troops|5000|3','Hai mươi hồi âm chính biến|rebelFollowups|20|3',
      'Giành thế cờ chiến thắng|rebelVictory|1|3']},
    {id:'world',name:'Du Hành & Thiên Hạ',icon:'🌏',rows:[
      'Bước chân khỏi quê|journeys|1|1','Ghé hai miền đất|places|2|1',
      'Năm chuyến viễn du|journeys|5|1','Mười chuyện thiên hạ|expansionSeen|10|1',
      'Đặt chân bốn phương|places|4|1','Mười lăm chuyến đi|journeys|15|2',
      'Ba mươi lăm biến cố thiên hạ|expansionSeen|35|2','Chứng kiến năm lần đổi vận|worldChanges|5|2',
      'Đủ sáu nơi từng qua|places|6|2','Ba mươi chuyến ngược xuôi|journeys|30|3',
      'Bảy mươi lăm chuyện thiên hạ|expansionSeen|75|3','Mười lăm lần thế cuộc biến động|worldChanges|15|1',
      'Trọn bộ biến cố thiên hạ|expansionSeen|130|3']},
    {id:'karma',name:'Nhân Quả & Hậu Vận',icon:'🪷',rows:[
      'Hồi âm nhân quả đầu tiên|lifeFollowups|1|1','Năm chuyện ruộng đồng khép lại|farmFollowups|5|1',
      'Mười mối nhân quả nhân sinh|lifeFollowups|10|1','Năm buổi diễn Nghệ Đạo|artFollowups|5|1',
      'Mười lượt chữa trị|medFollowups|10|1','Mười công vụ triều chính|officeFollowups|10|2',
      'Hai mươi việc nông gia đã giải|farmFollowups|20|2','Mười hồi âm thiên hạ|expansionCompleted|10|2',
      'Năm mươi chuyện nhân sinh|lifeFollowups|50|2','Ba mươi lượt chữa trị|medFollowups|30|1',
      'Năm mươi công vụ quan trường|officeFollowups|50|3','Năm mươi chuyện thiên hạ khép lại|expansionCompleted|50|3',
      'Trăm năm mươi mối nhân quả|lifeFollowups|150|3']},
    {id:'customs',name:'Dân Gian & Lễ Tục',icon:'🏮',rows:[
      'Nghe nghệ nhân biểu diễn|entVisits|1|1','Năm lần thưởng nghệ|entVisits|5|1',
      'Chu toàn một tang lễ|funerals|1|1','Duyên gặp một tri âm tự do|redeemed|1|1',
      'Mười lăm cuộc thưởng nghệ|entVisits|15|1','Ba lần lo hậu sự người thân|funerals|3|2',
      'Năm trăm Văn lễ phí|funeralPaid|500|2','Mười lần trà quán kết giao|socials|10|2',
      'Ba tri âm thoát khế ước|redeemed|3|2','Bốn mươi cuộc thưởng nghệ|entVisits|40|3',
      'Tám tang lễ chu toàn|funerals|8|3','Năm ngàn Văn lo tang sự|funeralPaid|5000|3',
      'Ba mươi lần kết bạn|socials|30|1']}
  ];
```

## Phụ lục E — tài nguyên và template động

### 273 key WebP của __dnPack

- `a000.webp`
- `a001.webp`
- `a002.webp`
- `a003.webp`
- `a004.webp`
- `a005.webp`
- `a006.webp`
- `a007.webp`
- `a008.webp`
- `a009.webp`
- `a010.webp`
- `a011.webp`
- `a012.webp`
- `a013.webp`
- `a014.webp`
- `a015.webp`
- `a016.webp`
- `a017.webp`
- `a018.webp`
- `a019.webp`
- `a020.webp`
- `a021.webp`
- `a022.webp`
- `a023.webp`
- `a024.webp`
- `a025.webp`
- `a026.webp`
- `a027.webp`
- `a028.webp`
- `a029.webp`
- `a030.webp`
- `a031.webp`
- `a032.webp`
- `a033.webp`
- `a034.webp`
- `a035.webp`
- `a036.webp`
- `a037.webp`
- `a038.webp`
- `a039.webp`
- `a040.webp`
- `a041.webp`
- `a042.webp`
- `a043.webp`
- `a044.webp`
- `a045.webp`
- `a046.webp`
- `a047.webp`
- `a048.webp`
- `a049.webp`
- `a050.webp`
- `a051.webp`
- `a052.webp`
- `a053.webp`
- `a054.webp`
- `a055.webp`
- `a056.webp`
- `a057.webp`
- `a058.webp`
- `a059.webp`
- `a060.webp`
- `a061.webp`
- `a062.webp`
- `a063.webp`
- `a064.webp`
- `a065.webp`
- `a066.webp`
- `a067.webp`
- `a068.webp`
- `a069.webp`
- `a070.webp`
- `a071.webp`
- `a072.webp`
- `a073.webp`
- `a074.webp`
- `a075.webp`
- `a076.webp`
- `a077.webp`
- `a078.webp`
- `a079.webp`
- `a080.webp`
- `a081.webp`
- `a082.webp`
- `a083.webp`
- `a084.webp`
- `a085.webp`
- `a086.webp`
- `a087.webp`
- `a088.webp`
- `a089.webp`
- `a090.webp`
- `a091.webp`
- `a092.webp`
- `a093.webp`
- `a094.webp`
- `a107.webp`
- `a108.webp`
- `a109.webp`
- `a110.webp`
- `a111.webp`
- `a112.webp`
- `a113.webp`
- `a114.webp`
- `a115.webp`
- `a116.webp`
- `a117.webp`
- `a118.webp`
- `a119.webp`
- `a120.webp`
- `a121.webp`
- `a122.webp`
- `a123.webp`
- `a124.webp`
- `a125.webp`
- `a126.webp`
- `a127.webp`
- `a128.webp`
- `a129.webp`
- `a130.webp`
- `a131.webp`
- `a132.webp`
- `a133.webp`
- `a134.webp`
- `a135.webp`
- `a136.webp`
- `a137.webp`
- `a138.webp`
- `a139.webp`
- `a140.webp`
- `a141.webp`
- `a142.webp`
- `a143.webp`
- `a144.webp`
- `a145.webp`
- `a146.webp`
- `a147.webp`
- `a148.webp`
- `a149.webp`
- `a150.webp`
- `a151.webp`
- `a152.webp`
- `a153.webp`
- `a154.webp`
- `a155.webp`
- `a156.webp`
- `a157.webp`
- `a158.webp`
- `a159.webp`
- `a160.webp`
- `a161.webp`
- `a162.webp`
- `a163.webp`
- `a164.webp`
- `a165.webp`
- `a166.webp`
- `a167.webp`
- `a168.webp`
- `a169.webp`
- `a170.webp`
- `a171.webp`
- `a172.webp`
- `a173.webp`
- `a174.webp`
- `a175.webp`
- `a176.webp`
- `a177.webp`
- `a178.webp`
- `a179.webp`
- `a180.webp`
- `a181.webp`
- `a182.webp`
- `a183.webp`
- `a184.webp`
- `a185.webp`
- `a186.webp`
- `a199.webp`
- `a200.webp`
- `a214.webp`
- `a215.webp`
- `a216.webp`
- `a217.webp`
- `a218.webp`
- `a219.webp`
- `a220.webp`
- `a221.webp`
- `a222.webp`
- `a223.webp`
- `a224.webp`
- `a225.webp`
- `clean-f-01.webp`
- `clean-f-02.webp`
- `clean-f-03.webp`
- `clean-f-04.webp`
- `clean-f-05.webp`
- `clean-f-06.webp`
- `clean-f-07.webp`
- `clean-f-08.webp`
- `clean-f-09.webp`
- `clean-f-10.webp`
- `clean-f-11.webp`
- `clean-f-12.webp`
- `clean-f-13.webp`
- `clean-f-14.webp`
- `clean-f-15.webp`
- `clean-f-16.webp`
- `clean-f-17.webp`
- `clean-f-18.webp`
- `clean-f-19.webp`
- `clean-m-01.webp`
- `clean-m-02.webp`
- `clean-m-03.webp`
- `clean-m-04.webp`
- `clean-m-05.webp`
- `clean-m-06.webp`
- `clean-m-07.webp`
- `clean-m-08.webp`
- `clean-m-09.webp`
- `hair-f-01.webp`
- `hair-f-02.webp`
- `hair-f-03.webp`
- `hair-f-04.webp`
- `hair-f-05.webp`
- `hair-f-06.webp`
- `hair-f-07.webp`
- `hair-f-08.webp`
- `hair-f-09.webp`
- `hair-f-10.webp`
- `hair-f-11.webp`
- `hair-f-12.webp`
- `hair-f-13.webp`
- `hair-f-14.webp`
- `hair-f-15.webp`
- `hair-f-16.webp`
- `hair-f-17.webp`
- `hair-f-18.webp`
- `hair-f-19.webp`
- `hair-m-01.webp`
- `hair-m-02.webp`
- `hair-m-03.webp`
- `hair-m-04.webp`
- `hair-m-05.webp`
- `hair-m-06.webp`
- `hair-m-07.webp`
- `hair-m-08.webp`
- `hair-m-09.webp`
- `thumb-hair-f-01.webp`
- `thumb-hair-f-02.webp`
- `thumb-hair-f-03.webp`
- `thumb-hair-f-04.webp`
- `thumb-hair-f-05.webp`
- `thumb-hair-f-06.webp`
- `thumb-hair-f-07.webp`
- `thumb-hair-f-08.webp`
- `thumb-hair-f-09.webp`
- `thumb-hair-f-10.webp`
- `thumb-hair-f-11.webp`
- `thumb-hair-f-12.webp`
- `thumb-hair-f-13.webp`
- `thumb-hair-f-14.webp`
- `thumb-hair-f-15.webp`
- `thumb-hair-f-16.webp`
- `thumb-hair-f-17.webp`
- `thumb-hair-f-18.webp`
- `thumb-hair-f-19.webp`
- `thumb-hair-m-01.webp`
- `thumb-hair-m-02.webp`
- `thumb-hair-m-03.webp`
- `thumb-hair-m-04.webp`
- `thumb-hair-m-05.webp`
- `thumb-hair-m-06.webp`
- `thumb-hair-m-07.webp`
- `thumb-hair-m-08.webp`
- `thumb-hair-m-09.webp`

### Literal URL trong source

Danh mục dưới đây chỉ là URL literal, **không phải tổng số asset**. Các mẫu động (ky_nu_XX, event id, atlas crop, face/outfit/hair, child stage) còn sinh đường dẫn lúc chạy. Không kết luận404hay ảnh thiếu khi chưa GET đường dẫn cụ thể.

- `assets/acc/kit.js`
- `assets/backgrounds/BH_CONG_01.webp`
- `assets/dung_nhan_pack.js`
- `assets/events/job-thuong-doan.webp`
- `assets/events/life-help.webp`
- `assets/events/nghe-san-khau.webp`
- `assets/npcs/sheet_00.webp`
- `assets/npcs/sheet_01.webp`
- `assets/npcs/sheet_02.webp`
- `assets/npcs/sheet_03.webp`
- `assets/npcs/sheet_04.webp`
- `assets/npcs/sheet_05.webp`
- `assets/npcs/sheet_06.webp`
- `assets/npcs/sheet_07.webp`
- `assets/npcs/sheet_08.webp`
- `assets/npcs/sheet_09.webp`
- `assets/pack_bg1.js`
- `assets/pack_bg2.js`
- `assets/pack_ev1.js`
- `assets/pack_ev2.js`
- `assets/pack_ev3.js`
- `assets/pack_ui.js`
- `assets/painted-acc-f-07.png`
- `assets/painted-acc-m-06.png`
- `assets/painted-eye-f-01.png`
- `assets/painted-eye-f-02.png`
- `assets/painted-eye-f-04.png`
- `assets/painted-eye-f-05.png`
- `assets/painted-eye-f-06.png`
- `assets/painted-eye-f-07.png`
- `assets/painted-eye-f-08.png`
- `assets/painted-eye-f-09.png`
- `assets/painted-eye-f-10.png`
- `assets/painted-eye-m-01.png`
- `assets/painted-eye-m-02.png`
- `assets/painted-eye-m-04.png`
- `assets/painted-eye-m-05.png`
- `assets/painted-eye-m-06.png`
- `assets/painted-eye-m-07.png`
- `assets/painted-eye-m-08.png`
- `assets/painted-eye-m-09.png`
- `assets/painted-eye-m-10.png`
- `assets/painted-lip-f-01.png`
- `assets/painted-lip-f-03.png`
- `assets/painted-lip-f-04.png`
- `assets/painted-lip-f-05.png`
- `assets/painted-lip-f-06.png`
- `assets/painted-lip-f-07.png`
- `assets/painted-lip-f-08.png`
- `assets/painted-lip-m-01.png`
- `assets/painted-lip-m-03.png`
- `assets/painted-lip-m-04.png`
- `assets/painted-lip-m-05.png`
- `assets/painted-lip-m-06.png`
- `assets/painted-lip-m-07.png`
- `assets/painted-lip-m-08.png`
- `assets/painted-nam-hair-02.png`
- `assets/painted-nam-hair-03.png`
- `assets/painted-nam-hair-04.png`
- `assets/painted-nam-hair-05.png`
- `assets/painted-nam-hair-06.png`
- `assets/painted-nam-hair-07.png`
- `assets/painted-nam-hair-08.png`
- `assets/painted-nam-hair-09.png`
- `assets/painted-nam-hair-10.png`
- `assets/painted-nam-outfit-01.png`
- `assets/painted-nam-outfit-02.png`
- `assets/painted-nam-outfit-03.png`
- `assets/painted-nam-outfit-04.png`
- `assets/painted-nam-outfit-05.png`
- `assets/painted-nam-outfit-07.png`
- `assets/painted-nam-outfit-08.png`
- `assets/painted-nam-outfit-09.png`
- `assets/painted-nam-outfit-10.png`
- `assets/painted-nam.png`
- `assets/painted-nu-hair-02.png`
- `assets/painted-nu-hair-03.png`
- `assets/painted-nu-hair-04.png`
- `assets/painted-nu-hair-05.png`
- `assets/painted-nu-hair-06.png`
- `assets/painted-nu-hair-07.png`
- `assets/painted-nu-hair-08.png`
- `assets/painted-nu-hair-09.png`
- `assets/painted-nu-hair-10.png`
- `assets/painted-nu-outfit-01.png`
- `assets/painted-nu-outfit-02.png`
- `assets/painted-nu-outfit-03.png`
- `assets/painted-nu-outfit-04.png`
- `assets/painted-nu-outfit-05.png`
- `assets/painted-nu-outfit-07.png`
- `assets/painted-nu-outfit-08.png`
- `assets/painted-nu-outfit-09.png`
- `assets/painted-nu-outfit-10.png`
- `assets/painted-nu.png`
- `assets/ui/bg-lobby-mobile.webp`
- `assets/ui/bg-lobby.webp`
- `assets/ui/bg-paper.webp`
- `assets/ui/diem_nhan_gian.webp`
- `assets/ui/icon-account.webp`
- `assets/ui/icon-act-shop.webp`
- `assets/ui/icon-adopt.webp`
- `assets/ui/icon-ap.webp`
- `assets/ui/icon-appearance.webp`
- `assets/ui/icon-caky-01.webp`
- `assets/ui/icon-gallery.webp`
- `assets/ui/icon-gear.webp`
- `assets/ui/icon-hall-of-fame.webp`
- `assets/ui/icon-install.webp`
- `assets/ui/icon-log.webp`
- `assets/ui/icon-matchmaking.webp`
- `assets/ui/icon-perm-inherit.webp`
- `assets/ui/icon-reincarnation.webp`
- `assets/ui/icon-stat-fam.webp`
- `assets/ui/icon-stat-hap.webp`
- `assets/ui/icon-stat-hp.webp`
- `assets/ui/icon-stat-int.webp`
- `assets/ui/icon-stat-vir.webp`
- `assets/ui/icon-tab-activity.webp`
- `assets/ui/icon-tab-coup.webp`
- `assets/ui/icon-tab-family.webp`
- `assets/ui/icon-tab-pavilion.webp`
- `assets/ui/icon-tab-world.webp`
- `assets/ui/icon-turn.webp`
- `assets/ui/qr_thanh_toan.webp`
- `assets/ui/scene-farm.webp`
- `assets/ui/ui-btn-primary.webp`
- `assets/ui/ui-tab.webp`

### Accessory kit metadata verbatim

Nguồn: https://bach-the-phu-sinh.violettt5504.workers.dev/assets/acc/kit.js . 205 item record,28hair anchors,F19/M9chars. File JSON có layout/tọa độ, không phải205ảnh duy nhất; nhiều record dùng chung file.

```json
{"v":2,"hair":{"f-01":{"tram":{"at":[646,79.9],"angle":-20},"hoa-cai":{"at":[426,111]},"bo-dieu":{"at":[695,155.4]},"luoc":{"at":[543.5,93.2]},"dai-tran":{"at":[543.5,208],"scale":0.972},"hoa-dien":{"at":[543,258]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-02":{"tram":{"at":[629,80.6],"angle":-20},"hoa-cai":{"at":[437,112]},"bo-dieu":{"at":[673,156.8]},"luoc":{"at":[544.5,94.1]},"dai-tran":{"at":[544.5,210],"scale":0.956},"hoa-dien":{"at":[543,260]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-03":{"tram":{"at":[587,79.9],"angle":-20},"hoa-cai":{"at":[493,111]},"bo-dieu":{"at":[628,155.4]},"luoc":{"at":[543.5,93.2]},"dai-tran":{"at":[543.5,208],"scale":0.81},"hoa-dien":{"at":[543,258]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-04":{"tram":{"at":[613,90.5],"angle":-20},"hoa-cai":{"at":[460,119.5]},"bo-dieu":{"at":[650,160.9]},"luoc":{"at":[544,102.9]},"dai-tran":{"at":[544,209],"scale":0.891},"hoa-dien":{"at":[543,259]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-05":{"tram":{"at":[632,81],"angle":-20},"hoa-cai":{"at":[431,112.5]},"bo-dieu":{"at":[686,157.5]},"luoc":{"at":[542.5,94.5]},"dai-tran":{"at":[542.5,211],"scale":0.972},"hoa-dien":{"at":[543,261]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-06":{"tram":{"at":[624,122.2],"angle":-20},"hoa-cai":{"at":[439,144]},"bo-dieu":{"at":[693,175.2]},"luoc":{"at":[542.5,131.5]},"dai-tran":{"at":[542.5,208],"scale":1.009},"hoa-dien":{"at":[543,258]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-07":{"tram":{"at":[618,76.3],"angle":-20},"hoa-cai":{"at":[443,106]},"bo-dieu":{"at":[666,148.4]},"luoc":{"at":[540,89]},"dai-tran":{"at":[540,198],"scale":0.949},"hoa-dien":{"at":[543,248]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-08":{"tram":{"at":[629,80.3],"angle":-20},"hoa-cai":{"at":[437,111.5]},"bo-dieu":{"at":[674,156.1]},"luoc":{"at":[545.5,93.7]},"dai-tran":{"at":[545.5,209],"scale":0.972},"hoa-dien":{"at":[543,259]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-09":{"tram":{"at":[615,128.3],"angle":-20},"hoa-cai":{"at":[453,149]},"bo-dieu":{"at":[671,178.6]},"luoc":{"at":[545,137.2]},"dai-tran":{"at":[545,209],"scale":0.907},"hoa-dien":{"at":[543,259]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-10":{"tram":{"at":[672,82.4],"angle":-20},"hoa-cai":{"at":[432,114.5]},"bo-dieu":{"at":[725,160.3]},"luoc":{"at":[541,96.2]},"dai-tran":{"at":[541,215],"scale":1.131},"hoa-dien":{"at":[543,265]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-11":{"tram":{"at":[622,131.7],"angle":-20},"hoa-cai":{"at":[456,151]},"bo-dieu":{"at":[678,178.6]},"luoc":{"at":[549,140]},"dai-tran":{"at":[549,206],"scale":0.943},"hoa-dien":{"at":[543,256]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-12":{"tram":{"at":[621,79.9],"angle":-20},"hoa-cai":{"at":[438,111]},"bo-dieu":{"at":[671,155.4]},"luoc":{"at":[542.5,93.2]},"dai-tran":{"at":[542.5,208],"scale":0.956},"hoa-dien":{"at":[543,258]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-13":{"tram":{"at":[692,138.5],"angle":-20},"hoa-cai":{"at":[399,157]},"bo-dieu":{"at":[709,183.4]},"luoc":{"at":[547,146.4]},"dai-tran":{"at":[547,209],"scale":1.115},"hoa-dien":{"at":[543,259]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-14":{"tram":{"at":[634,80.6],"angle":-20},"hoa-cai":{"at":[435,112]},"bo-dieu":{"at":[680,156.8]},"luoc":{"at":[541,94.1]},"dai-tran":{"at":[541,210],"scale":1.001},"hoa-dien":{"at":[543,260]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-15":{"tram":{"at":[628,80.6],"angle":-20},"hoa-cai":{"at":[430,112]},"bo-dieu":{"at":[672,156.8]},"luoc":{"at":[542,94.1]},"dai-tran":{"at":[542,210],"scale":0.969},"hoa-dien":{"at":[543,260]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-16":{"tram":{"at":[630,83.5],"angle":-20},"hoa-cai":{"at":[435,116]},"bo-dieu":{"at":[666,162.4]},"luoc":{"at":[543.5,97.4]},"dai-tran":{"at":[543.5,218],"scale":0.977},"hoa-dien":{"at":[543,268]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-17":{"tram":{"at":[626,79.6],"angle":-20},"hoa-cai":{"at":[439,110.5]},"bo-dieu":{"at":[672,154.7]},"luoc":{"at":[542,92.8]},"dai-tran":{"at":[542,207],"scale":0.975},"hoa-dien":{"at":[543,257]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-18":{"tram":{"at":[621,89.4],"angle":-20},"hoa-cai":{"at":[478,119.5]},"bo-dieu":{"at":[664,162.5]},"luoc":{"at":[548,102.3]},"dai-tran":{"at":[548,213],"scale":0.943},"hoa-dien":{"at":[543,263]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"f-19":{"tram":{"at":[630,80.3],"angle":-20},"hoa-cai":{"at":[438,111.5]},"bo-dieu":{"at":[667,156.1]},"luoc":{"at":[542,93.7]},"dai-tran":{"at":[542,209],"scale":0.98},"hoa-dien":{"at":[543,259]},"hoa-tai-trai":{"at":[398,438]},"hoa-tai-phai":{"at":[688,438]},"vong-co":{"at":[543,590],"scale":0.84},"dai-lung":{"at":[543,1165],"scale":0.9},"ngoc-boi":{"at":[478,1182]},"tui-thom":{"at":[612,1182]}},"m-01":{"mu-khan":{"at":[541,195],"scale":0.925},"quan-toc":{"at":[544,102],"scale":1.3},"tram-go":{"at":[574,61],"angle":-6},"dai-lung":{"at":[543,1332],"scale":1.74},"ngoc-boi":{"at":[430,1350],"scale":0.8},"tui-thom":{"at":[660,1350],"scale":0.8}},"m-02":{"mu-khan":{"at":[541.5,210],"scale":1.1},"quan-toc":{"at":[534,31],"scale":1.3},"tram-go":{"at":[564,15.5],"angle":-6},"dai-lung":{"at":[543,1332],"scale":1.74},"ngoc-boi":{"at":[430,1350],"scale":0.8},"tui-thom":{"at":[660,1350],"scale":0.8}},"m-03":{"mu-khan":{"at":[540.5,209],"scale":0.9},"quan-toc":{"at":[540.5,123],"scale":1.3},"tram-go":{"at":[570.5,85],"angle":-6},"dai-lung":{"at":[543,1332],"scale":1.74},"ngoc-boi":{"at":[430,1350],"scale":0.8},"tui-thom":{"at":[660,1350],"scale":0.8}},"m-04":{"mu-khan":{"at":[542,207],"scale":1.085},"quan-toc":{"at":[541.5,107],"scale":1.3},"tram-go":{"at":[571.5,53.5],"angle":-6},"dai-lung":{"at":[543,1332],"scale":1.74},"ngoc-boi":{"at":[430,1350],"scale":0.8},"tui-thom":{"at":[660,1350],"scale":0.8}},"m-05":{"mu-khan":{"at":[543,209],"scale":0.9},"quan-toc":{"at":[542,120],"scale":1.3},"tram-go":{"at":[572,83],"angle":-6},"dai-lung":{"at":[543,1332],"scale":1.74},"ngoc-boi":{"at":[430,1350],"scale":0.8},"tui-thom":{"at":[660,1350],"scale":0.8}},"m-06":{"mu-khan":{"at":[542,208],"scale":1.09},"quan-toc":{"at":[542.5,118],"scale":1.3},"tram-go":{"at":[572.5,59],"angle":-6},"dai-lung":{"at":[543,1332],"scale":1.74},"ngoc-boi":{"at":[430,1350],"scale":0.8},"tui-thom":{"at":[660,1350],"scale":0.8}},"m-07":{"mu-khan":{"at":[541.5,211],"scale":0.9},"quan-toc":{"at":[547.5,135],"scale":1.3},"tram-go":{"at":[577.5,100],"angle":-6},"dai-lung":{"at":[543,1332],"scale":1.74},"ngoc-boi":{"at":[430,1350],"scale":0.8},"tui-thom":{"at":[660,1350],"scale":0.8}},"m-08":{"mu-khan":{"at":[545,208],"scale":0.9},"quan-toc":{"at":[546.5,119],"scale":1.3},"tram-go":{"at":[576.5,84],"angle":-6},"dai-lung":{"at":[543,1332],"scale":1.74},"ngoc-boi":{"at":[430,1350],"scale":0.8},"tui-thom":{"at":[660,1350],"scale":0.8}},"m-09":{"mu-khan":{"at":[543,209],"scale":1.095},"quan-toc":{"at":[539.5,105],"scale":1.3},"tram-go":{"at":[569.5,52.5],"angle":-6},"dai-lung":{"at":[543,1332],"scale":1.74},"ngoc-boi":{"at":[430,1350],"scale":0.8},"tui-thom":{"at":[660,1350],"scale":0.8}}},"items":{"F-a000":{"gender":"F","file":"a000.webp","pivot":[10.8,2],"angle":0,"slot":"hoa-tai","name":"Bông tai citrine thời Tống"},"F-a001":{"gender":"F","file":"a001.webp","pivot":[13,2],"angle":0,"slot":"hoa-tai","name":"Bông tai cổ vàng đính ngọc khói"},"F-a002":{"gender":"F","file":"a002.webp","pivot":[14.1,2],"angle":0,"slot":"hoa-tai","name":"Bông tai peridot chạm liễu"},"F-a003":{"gender":"F","file":"a003.webp","pivot":[178,53],"angle":0,"slot":"dai-tran","name":"Băng lụa búi tóc triều Tống"},"F-a004":{"gender":"F","file":"a004.webp","pivot":[125,2],"angle":0,"slot":"vong-co","name":"Chuỗi ngọc Tống đính thạch anh nâu"},"F-a005":{"gender":"F","file":"a005.webp","pivot":[125,2],"angle":0,"slot":"vong-co","name":"Chuỗi ngọc bích Song mã não đỏ"},"F-a006":{"gender":"F","file":"a006.webp","pivot":[125,2],"angle":0,"slot":"vong-co","name":"Chuỗi ngọc bích hổ phách lá phong"},"F-a007":{"gender":"F","file":"a007.webp","pivot":[125,2],"angle":0,"slot":"vong-co","name":"Chuỗi ngọc bích khắc mây thời Tống"},"F-a008":{"gender":"F","file":"a008.webp","pivot":[125,2],"angle":0,"slot":"vong-co","name":"Chuỗi ngọc hồng khắc mẫu đơn"},"F-a009":{"gender":"F","file":"a009.webp","pivot":[125,2],"angle":0,"slot":"vong-co","name":"Chuỗi ngọc lam Song triều"},"F-a010":{"gender":"F","file":"a010.webp","pivot":[125,2],"angle":0,"slot":"vong-co","name":"Chuỗi ngọc peridot xanh xuân"},"F-a011":{"gender":"F","file":"a011.webp","pivot":[125,2],"angle":0,"slot":"vong-co","name":"Chuỗi ngọc trai Tống chạm hoa mộc"},"F-a012":{"gender":"F","file":"a012.webp","pivot":[125,2],"angle":0,"slot":"vong-co","name":"Chuỗi ngọc tím Tống, điểm hoa lan"},"F-a013":{"gender":"F","file":"a013.webp","pivot":[125,2],"angle":0,"slot":"vong-co","name":"Dây chuyền ngọc hồng thời Tống"},"F-a014":{"gender":"F","file":"a014.webp","pivot":[180,52.5],"angle":0,"slot":"dai-tran","name":"Dải buộc tóc lụa xanh hổ phách"},"F-a015":{"gender":"F","file":"a015.webp","pivot":[173.5,28.5],"angle":0,"slot":"dai-tran","name":"Dải buộc tóc lụa xanh thời Tống"},"F-a016":{"gender":"F","file":"a016.webp","pivot":[174,23.5],"angle":0,"slot":"dai-tran","name":"Dải buộc tóc màu mận Bắc Tống"},"F-a017":{"gender":"F","file":"a017.webp","pivot":[173.5,23.5],"angle":0,"slot":"dai-tran","name":"Dải búi tóc triều Tống đính citrine"},"F-a018":{"gender":"F","file":"a018.webp","pivot":[177.5,51],"angle":0,"slot":"dai-tran","name":"Dải gấm búi tóc nâu ngọc tím"},"F-a019":{"gender":"F","file":"a019.webp","pivot":[181,54],"angle":0,"slot":"dai-tran","name":"Dải lụa búi tóc Tống, ngọc peridot"},"M-a020":{"gender":"M","file":"a020.webp","pivot":[157.5,286.4],"angle":0,"slot":"mu-khan","name":"Dải quấn tóc đỏ đính hồng ngọc"},"F-a021":{"gender":"F","file":"a021.webp","pivot":[191,107.5],"angle":0,"slot":"dai-tran","name":"Dải tóc vàng đất, topaz mật ong"},"F-a022":{"gender":"F","file":"a022.webp","pivot":[31,29.5],"angle":0,"slot":"hoa-dien","name":"Hoa cài trán ngọc trai mộc tê"},"F-a023":{"gender":"F","file":"a023.webp","pivot":[31,27],"angle":0,"slot":"hoa-dien","name":"Hoa hải đường ngọc hồng viền vàng"},"F-a024":{"gender":"F","file":"a024.webp","pivot":[31,24],"angle":0,"slot":"hoa-dien","name":"Hoa ngọc lam khắc chim bói cá"},"F-a025":{"gender":"F","file":"a025.webp","pivot":[31,31.5],"angle":0,"slot":"hoa-dien","name":"Hoa ngọc trán nâu trà"},"F-a026":{"gender":"F","file":"a026.webp","pivot":[13.5,2],"angle":0,"slot":"hoa-tai","name":"Hoa tai mã não đỏ thời Tống"},"F-a027":{"gender":"F","file":"a027.webp","pivot":[13.7,2],"angle":0,"slot":"hoa-tai","name":"Hoa tai sapphire nụ sen"},"F-a028":{"gender":"F","file":"a028.webp","pivot":[11.2,2],"angle":0,"slot":"hoa-tai","name":"Hoa tai thạch anh tím thời Tống"},"F-a029":{"gender":"F","file":"a029.webp","pivot":[20.2,2],"angle":0,"slot":"hoa-tai","name":"Khuyên tai hồng ngọc triều Tống"},"F-a030":{"gender":"F","file":"a030.webp","pivot":[13.2,2],"angle":0,"slot":"hoa-tai","name":"Khuyên tai hổ phách lá phong"},"F-a031":{"gender":"F","file":"a031.webp","pivot":[13.7,2],"angle":0,"slot":"hoa-tai","name":"Khuyên tai ngọc bích xanh thời Tống"},"F-a032":{"gender":"F","file":"a032.webp","pivot":[10.7,2],"angle":0,"slot":"hoa-tai","name":"Khuyên tai ngọc lam triều Tống"},"F-a033":{"gender":"F","file":"a033.webp","pivot":[11.2,2],"angle":0,"slot":"hoa-tai","name":"Khuyên tai ngọc trai thời Tống"},"F-a034":{"gender":"F","file":"a034.webp","pivot":[13,2],"angle":0,"slot":"hoa-tai","name":"Khuyên tai thạch anh hồng thời Tống"},"M-a035":{"gender":"M","file":"a035.webp","pivot":[50,56.1],"angle":0,"slot":"quan-toc","name":"Khóa búi tóc đàn hương thời Tống"},"M-a036":{"gender":"M","file":"a036.webp","pivot":[179,241.8],"angle":0,"slot":"mu-khan","name":"Khăn chàm đính ngọc lam"},"M-a037":{"gender":"M","file":"a037.webp","pivot":[177.5,186],"angle":0,"slot":"mu-khan","name":"Khăn gấm nâu đính thạch anh tím"},"M-a038":{"gender":"M","file":"a038.webp","pivot":[226.5,211.1],"angle":0,"slot":"mu-khan","name":"Khăn gấm đỏ đính thạch anh hồng"},"M-a039":{"gender":"M","file":"a039.webp","pivot":[157,263.2],"angle":0,"slot":"mu-khan","name":"Khăn học giả vàng đất ngọc hồng"},"M-a040":{"gender":"M","file":"a040.webp","pivot":[137,306.9],"angle":0,"slot":"mu-khan","name":"Khăn học sĩ xanh lam cài hổ phách"},"M-a041":{"gender":"M","file":"a041.webp","pivot":[165.5,77.5],"angle":0,"slot":"mu-khan","name":"Khăn lụa tóc ngọc trai hoa quế"},"M-a042":{"gender":"M","file":"a042.webp","pivot":[186.5,200.9],"angle":0,"slot":"mu-khan","name":"Khăn lụa xanh nhạt thời Tống"},"M-a043":{"gender":"M","file":"a043.webp","pivot":[178.5,184.1],"angle":0,"slot":"mu-khan","name":"Khăn ru cân nâu trà họa thông"},"M-a044":{"gender":"M","file":"a044.webp","pivot":[194,208.3],"angle":0,"slot":"mu-khan","name":"Khăn ru jin chàm họa tiết tre"},"M-a045":{"gender":"M","file":"a045.webp","pivot":[225.5,211.1],"angle":0,"slot":"mu-khan","name":"Khăn ru jin lụa xanh thẫm"},"M-a046":{"gender":"M","file":"a046.webp","pivot":[207.5,186],"angle":0,"slot":"mu-khan","name":"Khăn ru jin xanh ngọc thời Tống"},"M-a047":{"gender":"M","file":"a047.webp","pivot":[312,600.8],"angle":0,"slot":"mu-khan","name":"Khăn sĩ tử Tống thắt mã não"},"M-a048":{"gender":"M","file":"a048.webp","pivot":[171.5,85],"angle":0,"slot":"mu-khan","name":"Khăn tóc gấm vàng đính đá citrine"},"M-a049":{"gender":"M","file":"a049.webp","pivot":[191,301.3],"angle":0,"slot":"mu-khan","name":"Khăn tóc học giả Tống đỏ mận"},"M-a050":{"gender":"M","file":"a050.webp","pivot":[166,82.5],"angle":0,"slot":"mu-khan","name":"Khăn tóc lụa xanh ngọc thời Tống"},"M-a051":{"gender":"M","file":"a051.webp","pivot":[161,83.5],"angle":0,"slot":"mu-khan","name":"Khăn vấn gấm đỏ ngọc hồng"},"M-a052":{"gender":"M","file":"a052.webp","pivot":[167.5,84.5],"angle":0,"slot":"mu-khan","name":"Khăn vấn tóc Tống khảm mã não"},"M-a053":{"gender":"M","file":"a053.webp","pivot":[220,253.9],"angle":0,"slot":"mu-khan","name":"Khăn vấn tóc học giả hổ phách"},"M-a054":{"gender":"M","file":"a054.webp","pivot":[167.5,87],"angle":0,"slot":"mu-khan","name":"Khăn vấn tóc lam ngọc thời Tống"},"M-a055":{"gender":"M","file":"a055.webp","pivot":[170.5,91],"angle":0,"slot":"mu-khan","name":"Khăn vấn tóc lụa nâu ngọc khói"},"M-a056":{"gender":"M","file":"a056.webp","pivot":[167.5,79.5],"angle":0,"slot":"mu-khan","name":"Khăn vấn tóc đỏ son vân mây"},"M-a057":{"gender":"M","file":"a057.webp","pivot":[161.5,216.7],"angle":0,"slot":"mu-khan","name":"Khăn đầu Tống gấm vàng cúc"},"M-a058":{"gender":"M","file":"a058.webp","pivot":[186.5,171.1],"angle":0,"slot":"mu-khan","name":"Khăn đầu Tống lụa xanh, hổ phách"},"M-a059":{"gender":"M","file":"a059.webp","pivot":[180,186.9],"angle":0,"slot":"mu-khan","name":"Khăn đầu học sinh Tống đỏ son"},"M-a060":{"gender":"M","file":"a060.webp","pivot":[200.5,173.9],"angle":0,"slot":"mu-khan","name":"Khăn đầu học sinh triều Tống"},"M-a061":{"gender":"M","file":"a061.webp","pivot":[212,177.6],"angle":0,"slot":"mu-khan","name":"Khăn đầu lụa kem ngọc trai"},"M-a062":{"gender":"M","file":"a062.webp","pivot":[163.5,249.2],"angle":0,"slot":"mu-khan","name":"Khăn đầu thư sinh xanh ngọc"},"F-a063":{"gender":"F","file":"a063.webp","pivot":[62.5,60],"angle":0,"slot":"hoa-cai","name":"Khảm hoa mơ mã não thời Tống"},"F-a064":{"gender":"F","file":"a064.webp","pivot":[61.5,62.5],"angle":0,"slot":"hoa-cai","name":"Kẹp tóc hoa lụa citrine triều Tống"},"F-a065":{"gender":"F","file":"a065.webp","pivot":[62.5,57.5],"angle":0,"slot":"hoa-cai","name":"Kẹp tóc hoa lụa peridot triều Tống"},"F-a066":{"gender":"F","file":"a066.webp","pivot":[95,36.5],"angle":0,"slot":"luoc","name":"Lược cài tóc trăng khuyết hồng ngọc"},"F-a067":{"gender":"F","file":"a067.webp","pivot":[95,38.5],"angle":0,"slot":"luoc","name":"Lược ngọc lam chạm chim bói cá"},"F-a068":{"gender":"F","file":"a068.webp","pivot":[95,38.5],"angle":0,"slot":"luoc","name":"Lược trăng khuyết hổ phách"},"F-a069":{"gender":"F","file":"a069.webp","pivot":[95,38.5],"angle":0,"slot":"luoc","name":"Lược trăng khuyết ngọc trai"},"F-a070":{"gender":"F","file":"a070.webp","pivot":[95,43.5],"angle":0,"slot":"luoc","name":"Lược tóc nguyệt khuyết ngọc lam"},"F-a071":{"gender":"F","file":"a071.webp","pivot":[95,36.5],"angle":0,"slot":"luoc","name":"Lược tóc ngọc bích trăng khuyết"},"F-a072":{"gender":"F","file":"a072.webp","pivot":[95,60.5],"angle":0,"slot":"luoc","name":"Lược tóc trăng khuyết ngọc citrine"},"F-a073":{"gender":"F","file":"a073.webp","pivot":[95,35.5],"angle":0,"slot":"luoc","name":"Lược tóc trăng khuyết ngọc peridot"},"F-a074":{"gender":"F","file":"a074.webp","pivot":[95,49.5],"angle":0,"slot":"luoc","name":"Lược tóc trăng khuyết thạch anh tím"},"M-a075":{"gender":"M","file":"a075.webp","pivot":[50,30.4],"angle":0,"slot":"quan-toc","name":"Mão tóc Bắc Tống đính ngọc lam"},"F-a076":{"gender":"F","file":"a076.webp","pivot":[95,26],"angle":0,"slot":"luoc","name":"Mão tóc ngọc bích triều Tống"},"M-a077":{"gender":"M","file":"a077.webp","pivot":[310,292],"angle":0,"slot":"mu-khan","name":"Mũ futou Tống chàm đính ngọc"},"M-a078":{"gender":"M","file":"a078.webp","pivot":[252.5,214.8],"angle":0,"slot":"mu-khan","name":"Mũ futou Tống gấm đỏ ngọc hồng"},"M-a079":{"gender":"M","file":"a079.webp","pivot":[251,206.5],"angle":0,"slot":"mu-khan","name":"Mũ futou Tống gấm đỏ đính ruby"},"M-a080":{"gender":"M","file":"a080.webp","pivot":[146,266],"angle":0,"slot":"mu-khan","name":"Mũ futou Tống nâu hổ phách"},"M-a081":{"gender":"M","file":"a081.webp","pivot":[265.5,224.1],"angle":0,"slot":"mu-khan","name":"Mũ futou Tống nâu khảm thạch anh"},"M-a082":{"gender":"M","file":"a082.webp","pivot":[273.5,261.3],"angle":0,"slot":"mu-khan","name":"Mũ futou Tống nâu mận, ngọc tím"},"M-a083":{"gender":"M","file":"a083.webp","pivot":[270,219.5],"angle":0,"slot":"mu-khan","name":"Mũ futou Tống vàng hoa cúc"},"M-a084":{"gender":"M","file":"a084.webp","pivot":[285,216.7],"angle":0,"slot":"mu-khan","name":"Mũ futou Tống xanh lam ngọc bích"},"M-a085":{"gender":"M","file":"a085.webp","pivot":[350,168.5],"angle":0,"slot":"mu-khan","name":"Mũ futou Tống đính ngọc trai"},"M-a086":{"gender":"M","file":"a086.webp","pivot":[259,221.3],"angle":0,"slot":"mu-khan","name":"Mũ futou lụa xanh ngọc hổ phách"},"M-a087":{"gender":"M","file":"a087.webp","pivot":[394,184.5],"angle":0,"slot":"mu-khan","name":"Mũ futou lụa xanh ngọc malachit"},"M-a088":{"gender":"M","file":"a088.webp","pivot":[222.5,282.7],"angle":0,"slot":"mu-khan","name":"Mũ futou ngà đính citrine"},"M-a089":{"gender":"M","file":"a089.webp","pivot":[259.5,210.2],"angle":0,"slot":"mu-khan","name":"Mũ futou nhà Tống xanh ngọc"},"M-a090":{"gender":"M","file":"a090.webp","pivot":[244.5,207.4],"angle":0,"slot":"mu-khan","name":"Mũ futou thời Tống khảm mã não"},"M-a091":{"gender":"M","file":"a091.webp","pivot":[305,155.5],"angle":0,"slot":"mu-khan","name":"Mũ futou triều Tống xanh ngọc"},"M-a092":{"gender":"M","file":"a092.webp","pivot":[259.5,215.8],"angle":0,"slot":"mu-khan","name":"Mũ phốc đầu Tống xanh chàm"},"M-a093":{"gender":"M","file":"a093.webp","pivot":[268.5,198.1],"angle":0,"slot":"mu-khan","name":"Mũ quan futou gấm nâu đá tím"},"M-a094":{"gender":"M","file":"a094.webp","pivot":[253,374.8],"angle":0,"slot":"mu-khan","name":"Mũ quan nhà Tống ngọc lam"},"F-a107":{"gender":"F","file":"a107.webp","pivot":[31,36],"angle":0,"slot":"hoa-dien","name":"Ngọc cài trán hoa cúc thời Tống"},"F-a108":{"gender":"F","file":"a108.webp","pivot":[31,29.5],"angle":0,"slot":"hoa-dien","name":"Ngọc cài trán mẫu đơn hồng"},"F-a109":{"gender":"F","file":"a109.webp","pivot":[31,24],"angle":0,"slot":"hoa-dien","name":"Nạm hoa ngọc bích thời Tống"},"M-a110":{"gender":"M","file":"a110.webp","pivot":[50,129.7],"angle":0,"slot":"quan-toc","name":"Quan tóc gỗ sơn mài thời Tống"},"M-a111":{"gender":"M","file":"a111.webp","pivot":[50,31.3],"angle":0,"slot":"quan-toc","name":"Quan tóc ngọc Bắc Tống"},"F-a112":{"gender":"F","file":"a112.webp","pivot":[31,23],"angle":0,"slot":"hoa-dien","name":"Trang sức hoa lan thạch anh tím"},"F-a113":{"gender":"F","file":"a113.webp","pivot":[31,30],"angle":0,"slot":"hoa-dien","name":"Trang sức trán hổ phách lá phong"},"F-a114":{"gender":"F","file":"a114.webp","pivot":[36,2],"angle":0,"slot":"bo-dieu","name":"Trâm buyao hổ phách lá phong"},"F-a115":{"gender":"F","file":"a115.webp","pivot":[45.5,2],"angle":0,"slot":"bo-dieu","name":"Trâm buyao mã não đỏ"},"F-a116":{"gender":"F","file":"a116.webp","pivot":[43,2],"angle":0,"slot":"bo-dieu","name":"Trâm buyao ngọc hồng hoa hải đường"},"F-a117":{"gender":"F","file":"a117.webp","pivot":[43.5,2],"angle":0,"slot":"bo-dieu","name":"Trâm buyao ngọc lam thời Tống"},"F-a118":{"gender":"F","file":"a118.webp","pivot":[41,2],"angle":0,"slot":"bo-dieu","name":"Trâm buyao ngọc lục bích tinh xảo"},"F-a119":{"gender":"F","file":"a119.webp","pivot":[47.5,2],"angle":0,"slot":"bo-dieu","name":"Trâm buyao ngọc trai hoa mộc"},"F-a120":{"gender":"F","file":"a120.webp","pivot":[45.5,2],"angle":0,"slot":"bo-dieu","name":"Trâm buyao sapphire hoa sen thời Tống"},"F-a121":{"gender":"F","file":"a121.webp","pivot":[46,2],"angle":0,"slot":"bo-dieu","name":"Trâm buyao thạch anh hồng thời Tống"},"F-a122":{"gender":"F","file":"a122.webp","pivot":[44.5,2],"angle":0,"slot":"bo-dieu","name":"Trâm buyao thạch anh tím thời Tống"},"F-a123":{"gender":"F","file":"a123.webp","pivot":[41.5,2],"angle":0,"slot":"bo-dieu","name":"Trâm buyao vàng citrine tinh xảo"},"F-a124":{"gender":"F","file":"a124.webp","pivot":[48.5,2],"angle":0,"slot":"bo-dieu","name":"Trâm buyao vàng cổ thạch anh trà"},"F-a125":{"gender":"F","file":"a125.webp","pivot":[47,2],"angle":0,"slot":"bo-dieu","name":"Trâm buyao vàng đính peridot xanh nhạt"},"F-a126":{"gender":"F","file":"a126.webp","pivot":[68,46.5],"angle":0,"slot":"tram","name":"Trâm gỗ Tống ngọc trai hoa mộc"},"M-a126":{"gender":"M","file":"a126.webp","pivot":[68,46.5],"angle":0,"slot":"tram-go","name":"Trâm gỗ Tống ngọc trai hoa mộc"},"F-a127":{"gender":"F","file":"a127.webp","pivot":[43.5,14],"angle":0,"slot":"tram","name":"Trâm gỗ gụ đính ngọc lam"},"M-a127":{"gender":"M","file":"a127.webp","pivot":[43.5,14],"angle":0,"slot":"tram-go","name":"Trâm gỗ gụ đính ngọc lam"},"F-a128":{"gender":"F","file":"a128.webp","pivot":[66,49],"angle":0,"slot":"tram","name":"Trâm gỗ son chạm mây, hồng ngọc"},"M-a128":{"gender":"M","file":"a128.webp","pivot":[66,49],"angle":0,"slot":"tram-go","name":"Trâm gỗ son chạm mây, hồng ngọc"},"F-a129":{"gender":"F","file":"a129.webp","pivot":[42.5,10.5],"angle":0,"slot":"tram","name":"Trâm gỗ óc chó đính hồng ngọc"},"M-a129":{"gender":"M","file":"a129.webp","pivot":[42.5,10.5],"angle":0,"slot":"tram-go","name":"Trâm gỗ óc chó đính hồng ngọc"},"F-a130":{"gender":"F","file":"a130.webp","pivot":[62.5,57],"angle":0,"slot":"hoa-cai","name":"Trâm hoa lụa Tống hổ phách"},"F-a131":{"gender":"F","file":"a131.webp","pivot":[62.5,55],"angle":0,"slot":"hoa-cai","name":"Trâm hoa lụa Tống thạch anh hồng"},"F-a132":{"gender":"F","file":"a132.webp","pivot":[62.5,58.5],"angle":0,"slot":"hoa-cai","name":"Trâm hoa lụa ngọc bích thời Tống"},"F-a133":{"gender":"F","file":"a133.webp","pivot":[62.5,49],"angle":0,"slot":"hoa-cai","name":"Trâm hoa lụa ngọc bích"},"F-a134":{"gender":"F","file":"a134.webp","pivot":[62.5,49.5],"angle":0,"slot":"hoa-cai","name":"Trâm hoa lụa ngọc hồng lựu"},"F-a135":{"gender":"F","file":"a135.webp","pivot":[62.5,56],"angle":0,"slot":"hoa-cai","name":"Trâm hoa lụa ngọc trai thời Tống"},"F-a136":{"gender":"F","file":"a136.webp","pivot":[62.5,46],"angle":0,"slot":"hoa-cai","name":"Trâm hoa lụa nhà Tống"},"F-a137":{"gender":"F","file":"a137.webp","pivot":[62.5,54],"angle":0,"slot":"hoa-cai","name":"Trâm hoa lụa thạch anh tím"},"F-a138":{"gender":"F","file":"a138.webp","pivot":[62.5,54],"angle":0,"slot":"hoa-cai","name":"Trâm hoa lụa vàng cổ Song"},"F-a139":{"gender":"F","file":"a139.webp","pivot":[62.5,61],"angle":0,"slot":"hoa-cai","name":"Trâm hoa lụa đá sapphire thời Tống"},"F-a140":{"gender":"F","file":"a140.webp","pivot":[67,42],"angle":0,"slot":"tram","name":"Trâm hoa sen ngọc lam thời Tống"},"F-a141":{"gender":"F","file":"a141.webp","pivot":[56.5,17.5],"angle":0,"slot":"tram","name":"Trâm hổ phách chạm mây thời Tống"},"F-a142":{"gender":"F","file":"a142.webp","pivot":[95,39],"angle":0,"slot":"luoc","name":"Trâm lược bán nguyệt vàng cổ"},"F-a143":{"gender":"F","file":"a143.webp","pivot":[70.5,34],"angle":0,"slot":"tram","name":"Trâm mai vàng đính hồng ngọc"},"F-a144":{"gender":"F","file":"a144.webp","pivot":[75,40],"angle":0,"slot":"tram","name":"Trâm mẫu đơn vàng, thạch anh hồng(1)"},"F-a145":{"gender":"F","file":"a145.webp","pivot":[74,52.5],"angle":0,"slot":"tram","name":"Trâm ngọc Tống đính đá mã não đỏ"},"F-a146":{"gender":"F","file":"a146.webp","pivot":[82,52],"angle":0,"slot":"tram","name":"Trâm ngọc bích cành liễu"},"F-a147":{"gender":"F","file":"a147.webp","pivot":[68,53],"angle":0,"slot":"tram","name":"Trâm ngọc bích hoa mộc thời Tống"},"F-a148":{"gender":"F","file":"a148.webp","pivot":[56,20.5],"angle":0,"slot":"tram","name":"Trâm ngọc bích viền vàng, hồng ngọc"},"F-a149":{"gender":"F","file":"a149.webp","pivot":[78,45.5],"angle":0,"slot":"tram","name":"Trâm ngọc bích đính thạch anh tím"},"F-a150":{"gender":"F","file":"a150.webp","pivot":[74,48.5],"angle":0,"slot":"tram","name":"Trâm ngọc bích đồng cổ họa sen"},"F-a151":{"gender":"F","file":"a151.webp","pivot":[71,55.5],"angle":0,"slot":"tram","name":"Trâm ngọc cổ Tống họa cúc"},"F-a152":{"gender":"F","file":"a152.webp","pivot":[78,54.5],"angle":0,"slot":"tram","name":"Trâm ngọc cổ khảm thạch anh khói"},"F-a153":{"gender":"F","file":"a153.webp","pivot":[80,52],"angle":0,"slot":"tram","name":"Trâm ngọc khảm hổ phách lá phong"},"F-a154":{"gender":"F","file":"a154.webp","pivot":[76.5,51.5],"angle":0,"slot":"tram","name":"Trâm ngọc lam họa tiết hạc"},"F-a155":{"gender":"F","file":"a155.webp","pivot":[75,53.5],"angle":0,"slot":"tram","name":"Trâm ngọc lam thời Tống"},"F-a156":{"gender":"F","file":"a156.webp","pivot":[82.5,42.5],"angle":0,"slot":"tram","name":"Trâm ngọc trai hoa mộc thời Tống"},"F-a157":{"gender":"F","file":"a157.webp","pivot":[67,30.5],"angle":0,"slot":"tram","name":"Trâm tóc Tống vàng cổ ngọc bích"},"F-a158":{"gender":"F","file":"a158.webp","pivot":[68.5,37],"angle":0,"slot":"tram","name":"Trâm tóc Tống vàng hoa hạnh"},"F-a159":{"gender":"F","file":"a159.webp","pivot":[64,34],"angle":0,"slot":"tram","name":"Trâm tóc Tống vàng hổ phách"},"F-a160":{"gender":"F","file":"a160.webp","pivot":[67,39.5],"angle":0,"slot":"tram","name":"Trâm tóc gỗ chạm hạc thời Tống"},"M-a160":{"gender":"M","file":"a160.webp","pivot":[67,39.5],"angle":0,"slot":"tram-go","name":"Trâm tóc gỗ chạm hạc thời Tống"},"F-a161":{"gender":"F","file":"a161.webp","pivot":[43.5,42],"angle":0,"slot":"tram","name":"Trâm tóc gỗ chạm liễu đính ngọc"},"M-a161":{"gender":"M","file":"a161.webp","pivot":[43.5,42],"angle":0,"slot":"tram-go","name":"Trâm tóc gỗ chạm liễu đính ngọc"},"F-a162":{"gender":"F","file":"a162.webp","pivot":[65,39],"angle":0,"slot":"tram","name":"Trâm tóc gỗ chạm mây, ngọc hồng"},"M-a162":{"gender":"M","file":"a162.webp","pivot":[65,39],"angle":0,"slot":"tram-go","name":"Trâm tóc gỗ chạm mây, ngọc hồng"},"F-a163":{"gender":"F","file":"a163.webp","pivot":[64,51.5],"angle":0,"slot":"tram","name":"Trâm tóc gỗ chạm sen ngọc lục"},"M-a163":{"gender":"M","file":"a163.webp","pivot":[64,51.5],"angle":0,"slot":"tram-go","name":"Trâm tóc gỗ chạm sen ngọc lục"},"F-a164":{"gender":"F","file":"a164.webp","pivot":[46,25.5],"angle":0,"slot":"tram","name":"Trâm tóc gỗ hồng, thạch anh hồng"},"M-a164":{"gender":"M","file":"a164.webp","pivot":[46,25.5],"angle":0,"slot":"tram-go","name":"Trâm tóc gỗ hồng, thạch anh hồng"},"F-a165":{"gender":"F","file":"a165.webp","pivot":[68,37.5],"angle":0,"slot":"tram","name":"Trâm tóc gỗ khắc lan tím"},"M-a165":{"gender":"M","file":"a165.webp","pivot":[68,37.5],"angle":0,"slot":"tram-go","name":"Trâm tóc gỗ khắc lan tím"},"F-a166":{"gender":"F","file":"a166.webp","pivot":[68.5,51.5],"angle":0,"slot":"tram","name":"Trâm tóc gỗ khắc, ngọc hổ phách"},"M-a166":{"gender":"M","file":"a166.webp","pivot":[68.5,51.5],"angle":0,"slot":"tram-go","name":"Trâm tóc gỗ khắc, ngọc hổ phách"},"F-a167":{"gender":"F","file":"a167.webp","pivot":[46,13],"angle":0,"slot":"tram","name":"Trâm tóc gỗ nâu đính topaz"},"M-a167":{"gender":"M","file":"a167.webp","pivot":[46,13],"angle":0,"slot":"tram-go","name":"Trâm tóc gỗ nâu đính topaz"},"F-a168":{"gender":"F","file":"a168.webp","pivot":[68.5,51],"angle":0,"slot":"tram","name":"Trâm tóc gỗ nâu, thạch anh khói"},"M-a168":{"gender":"M","file":"a168.webp","pivot":[68.5,51],"angle":0,"slot":"tram-go","name":"Trâm tóc gỗ nâu, thạch anh khói"},"F-a169":{"gender":"F","file":"a169.webp","pivot":[61,46.5],"angle":0,"slot":"tram","name":"Trâm tóc gỗ đỏ chạm mẫu đơn"},"M-a169":{"gender":"M","file":"a169.webp","pivot":[61,46.5],"angle":0,"slot":"tram-go","name":"Trâm tóc gỗ đỏ chạm mẫu đơn"},"F-a170":{"gender":"F","file":"a170.webp","pivot":[69,40.5],"angle":0,"slot":"tram","name":"Trâm tóc hoa lan thạch anh tím"},"F-a171":{"gender":"F","file":"a171.webp","pivot":[70.5,37],"angle":0,"slot":"tram","name":"Trâm tóc hoa quế ngọc trai"},"F-a172":{"gender":"F","file":"a172.webp","pivot":[77,57],"angle":0,"slot":"tram","name":"Trâm tóc lam ngọc chạm lá tre"},"F-a173":{"gender":"F","file":"a173.webp","pivot":[95,44.5],"angle":0,"slot":"luoc","name":"Trâm tóc nguyệt khuyết thạch anh hồng"},"F-a174":{"gender":"F","file":"a174.webp","pivot":[95,37.5],"angle":0,"slot":"luoc","name":"Trâm tóc nguyệt mã não đỏ"},"F-a175":{"gender":"F","file":"a175.webp","pivot":[76,58.5],"angle":0,"slot":"tram","name":"Trâm tóc ngọc bích hoa mẫu đơn"},"F-a176":{"gender":"F","file":"a176.webp","pivot":[73,57.5],"angle":0,"slot":"tram","name":"Trâm tóc ngọc bích đính hồng ngọc"},"F-a177":{"gender":"F","file":"a177.webp","pivot":[58,13.5],"angle":0,"slot":"tram","name":"Trâm tóc ngọc khắc mây Bắc Tống"},"F-a178":{"gender":"F","file":"a178.webp","pivot":[55,30.5],"angle":0,"slot":"tram","name":"Trâm tóc tre và hoa hổ phách"},"F-a179":{"gender":"F","file":"a179.webp","pivot":[79,39],"angle":0,"slot":"tram","name":"Trâm tóc vàng Tống đính ngọc lam"},"F-a180":{"gender":"F","file":"a180.webp","pivot":[82,41.5],"angle":0,"slot":"tram","name":"Trâm tóc vàng chạm cúc đính citrin"},"F-a181":{"gender":"F","file":"a181.webp","pivot":[67,38],"angle":0,"slot":"tram","name":"Trâm tóc vàng cổ khắc cành liễu"},"F-a182":{"gender":"F","file":"a182.webp","pivot":[86.5,94],"angle":0,"slot":"tram","name":"Trâm tóc vàng ngọc citrine chạm cúc"},"F-a183":{"gender":"F","file":"a183.webp","pivot":[71,34.5],"angle":0,"slot":"tram","name":"Trâm vàng cổ họa cúc citrin"},"F-a184":{"gender":"F","file":"a184.webp","pivot":[66,35],"angle":0,"slot":"tram","name":"Trâm vàng lá trúc, thạch anh khói"},"F-a185":{"gender":"F","file":"a185.webp","pivot":[44,12],"angle":0,"slot":"tram","name":"Trâm đàn hương nắp ngọc bích"},"M-a185":{"gender":"M","file":"a185.webp","pivot":[44,12],"angle":0,"slot":"tram-go","name":"Trâm đàn hương nắp ngọc bích"},"F-a186":{"gender":"F","file":"a186.webp","pivot":[43.5,12],"angle":0,"slot":"tram","name":"Trâm đồng thời Tống đầu ngọc như ý"},"M-a186":{"gender":"M","file":"a186.webp","pivot":[43.5,12],"angle":0,"slot":"tram-go","name":"Trâm đồng thời Tống đầu ngọc như ý"},"F-a199":{"gender":"F","file":"a199.webp","pivot":[125,2],"angle":0,"slot":"vong-co","name":"Vòng cổ ngọc lam hoa sen"},"F-a200":{"gender":"F","file":"a200.webp","pivot":[125,2],"angle":0,"slot":"vong-co","name":"Vòng ngọc citrine chạm cúc triều Tống"},"F-a214":{"gender":"F","file":"a214.webp","pivot":[49.5,62.5],"angle":0,"slot":"hoa-cai","name":"Đính hoa sen ngọc lam thời Tống"},"F-a215":{"gender":"F","file":"a215.webp","pivot":[62.5,61.5],"angle":0,"slot":"hoa-cai","name":"Đóa ngọc peridot hoa liễu"},"F-a216":{"gender":"F","file":"a216.webp","pivot":[93,63.5],"angle":0,"slot":"tram","name":"Đầu trâm Tống mạ vàng hổ phách"},"F-a217":{"gender":"F","file":"a217.webp","pivot":[82.5,55],"angle":0,"slot":"tram","name":"Đầu trâm Tống mạ vàng khảm peridot"},"F-a218":{"gender":"F","file":"a218.webp","pivot":[70,50.5],"angle":0,"slot":"tram","name":"Đầu trâm Tống đính mã não đỏ"},"F-a219":{"gender":"F","file":"a219.webp","pivot":[69,52.5],"angle":0,"slot":"tram","name":"Đầu trâm hoa ngọc bích thời Tống"},"F-a220":{"gender":"F","file":"a220.webp","pivot":[91,55],"angle":0,"slot":"tram","name":"Đầu trâm hoa sen ngọc lam"},"F-a221":{"gender":"F","file":"a221.webp","pivot":[76,46.5],"angle":0,"slot":"tram","name":"Đầu trâm ngọc tím hoa lan Tống"},"F-a222":{"gender":"F","file":"a222.webp","pivot":[88.5,49.5],"angle":0,"slot":"tram","name":"Đầu trâm vàng hồng ngọc thời Tống"},"F-a223":{"gender":"F","file":"a223.webp","pivot":[84,49],"angle":0,"slot":"tram","name":"Đầu trâm vàng ngọc lam thời Tống"},"F-a224":{"gender":"F","file":"a224.webp","pivot":[79,48.5],"angle":0,"slot":"tram","name":"Đầu trâm vàng đính thạch anh hồng"},"F-a225":{"gender":"F","file":"a225.webp","pivot":[83,58.5],"angle":0,"slot":"tram","name":"Đầu trâm vàng, đá thạch anh trà"}},"chars":{"F":[{"key":"f-01","name":"Búi tròn cao","file":"clean-f-01.webp","hair":"hair-f-01.webp","occl":"occl-f-01.webp","thumb":"thumb-hair-f-01.webp","core":"core-f-01.webp"},{"key":"f-02","name":"Búi xoắn thừng","file":"clean-f-02.webp","hair":"hair-f-02.webp","occl":"occl-f-02.webp","thumb":"thumb-hair-f-02.webp","core":"core-f-02.webp"},{"key":"f-03","name":"Búi chóp cao","file":"clean-f-03.webp","hair":"hair-f-03.webp","occl":"occl-f-03.webp","thumb":"thumb-hair-f-03.webp","core":"core-f-03.webp"},{"key":"f-04","name":"Búi tròn gọn","file":"clean-f-04.webp","hair":"hair-f-04.webp","occl":"occl-f-04.webp","thumb":"thumb-hair-f-04.webp","core":"core-f-04.webp"},{"key":"f-05","name":"Búi gợn sóng","file":"clean-f-05.webp","hair":"hair-f-05.webp","occl":"occl-f-05.webp","thumb":"thumb-hair-f-05.webp","core":"core-f-05.webp"},{"key":"f-06","name":"Tết vòng quanh đầu","file":"clean-f-06.webp","hair":"hair-f-06.webp","occl":"occl-f-06.webp","thumb":"thumb-hair-f-06.webp","core":"core-f-06.webp"},{"key":"f-07","name":"Búi bện tầng","file":"clean-f-07.webp","hair":"hair-f-07.webp","occl":"occl-f-07.webp","thumb":"thumb-hair-f-07.webp","core":"core-f-07.webp"},{"key":"f-08","name":"Búi mái chẻ","file":"clean-f-08.webp","hair":"hair-f-08.webp","occl":"occl-f-08.webp","thumb":"thumb-hair-f-08.webp","core":"core-f-08.webp"},{"key":"f-09","name":"Tết đôi thả thấp","file":"clean-f-09.webp","hair":"hair-f-09.webp","occl":"occl-f-09.webp","thumb":"thumb-hair-f-09.webp","core":"core-f-09.webp"},{"key":"f-10","name":"Song hoàn kết nơ","file":"clean-f-10.webp","hair":"hair-f-10.webp","occl":"occl-f-10.webp","thumb":"thumb-hair-f-10.webp","core":"core-f-10.webp"},{"key":"f-11","name":"Búi lệch bên vai","file":"clean-f-11.webp","hair":"hair-f-11.webp","occl":"occl-f-11.webp","thumb":"thumb-hair-f-11.webp","core":"core-f-11.webp"},{"key":"f-12","name":"Búi tết đỉnh","file":"clean-f-12.webp","hair":"hair-f-12.webp","occl":"occl-f-12.webp","thumb":"thumb-hair-f-12.webp","core":"core-f-12.webp"},{"key":"f-13","name":"Song búi nhỏ","file":"clean-f-13.webp","hair":"hair-f-13.webp","occl":"occl-f-13.webp","thumb":"thumb-hair-f-13.webp","core":"core-f-13.webp"},{"key":"f-14","name":"Búi gợn lệch","file":"clean-f-14.webp","hair":"hair-f-14.webp","occl":"occl-f-14.webp","thumb":"thumb-hair-f-14.webp","core":"core-f-14.webp"},{"key":"f-15","name":"Búi bện đỉnh","file":"clean-f-15.webp","hair":"hair-f-15.webp","occl":"occl-f-15.webp","thumb":"thumb-hair-f-15.webp","core":"core-f-15.webp"},{"key":"f-16","name":"Búi tầng cao","file":"clean-f-16.webp","hair":"hair-f-16.webp","occl":"occl-f-16.webp","thumb":"thumb-hair-f-16.webp","core":"core-f-16.webp"},{"key":"f-17","name":"Búi bện mảnh","file":"clean-f-17.webp","hair":"hair-f-17.webp","occl":"occl-f-17.webp","thumb":"thumb-hair-f-17.webp","core":"core-f-17.webp"},{"key":"f-18","name":"Nửa búi xõa dài","file":"clean-f-18.webp","hair":"hair-f-18.webp","occl":"occl-f-18.webp","thumb":"thumb-hair-f-18.webp","core":"core-f-18.webp"},{"key":"f-19","name":"Búi tết vương","file":"clean-f-19.webp","hair":"hair-f-19.webp","occl":"occl-f-19.webp","thumb":"thumb-hair-f-19.webp","core":"core-f-19.webp"}],"M":[{"key":"m-01","name":"Búi đỉnh gọn","file":"clean-m-01.webp","hair":"hair-m-01.webp","occl":"occl-m-01.webp","thumb":"thumb-hair-m-01.webp","core":"core-m-01.webp"},{"key":"m-02","name":"Búi đỉnh tròn","file":"clean-m-02.webp","hair":"hair-m-02.webp","occl":"occl-m-02.webp","thumb":"thumb-hair-m-02.webp","core":"core-m-02.webp"},{"key":"m-03","name":"Búi đỉnh tóc dài","file":"clean-m-03.webp","hair":"hair-m-03.webp","occl":"occl-m-03.webp","thumb":"thumb-hair-m-03.webp","core":"core-m-03.webp"},{"key":"m-04","name":"Búi vấn gọn","file":"clean-m-04.webp","hair":"hair-m-04.webp","occl":"occl-m-04.webp","thumb":"thumb-hair-m-04.webp","core":"core-m-04.webp"},{"key":"m-05","name":"Búi thấp dân dã","file":"clean-m-05.webp","hair":"hair-m-05.webp","occl":"occl-m-05.webp","thumb":"thumb-hair-m-05.webp","core":"core-m-05.webp"},{"key":"m-06","name":"Búi vòng","file":"clean-m-06.webp","hair":"hair-m-06.webp","occl":"occl-m-06.webp","thumb":"thumb-hair-m-06.webp","core":"core-m-06.webp"},{"key":"m-07","name":"Tóc buộc sau nông phu","file":"clean-m-07.webp","hair":"hair-m-07.webp","occl":"occl-m-07.webp","thumb":"thumb-hair-m-07.webp","core":"core-m-07.webp"},{"key":"m-08","name":"Chải ngược gọn","file":"clean-m-08.webp","hair":"hair-m-08.webp","occl":"occl-m-08.webp","thumb":"thumb-hair-m-08.webp","core":"core-m-08.webp"},{"key":"m-09","name":"Nửa buộc nửa thả","file":"clean-m-09.webp","hair":"hair-m-09.webp","occl":"occl-m-09.webp","thumb":"thumb-hair-m-09.webp","core":"core-m-09.webp"}]}}
```

## Phụ lục F — rebuild đã đọc

- [ROUND3.md](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/ROUND3.md) — 4696 ký tự
- [ROUND5.md](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/ROUND5.md) — 5287 ký tự
- [courtesans-data.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/courtesans-data.js) — 6593 ký tự
- [data.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/data.js) — 47613 ký tự
- [dynasty-data.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/dynasty-data.js) — 43535 ký tự
- [dynasty-ui.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/dynasty-ui.js) — 11228 ký tự
- [dynasty.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/dynasty.js) — 22205 ký tự
- [endings-data.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/endings-data.js) — 5489 ký tự
- [engine.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/engine.js) — 6488 ký tự
- [firebase-backend.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/firebase-backend.js) — 13965 ký tự
- [main.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/main.js) — 6136 ký tự
- [merchant-data.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/merchant-data.js) — 860 ký tự
- [portraits.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/portraits.js) — 331 ký tự
- [round3-tests.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/round3-tests.js) — 2601 ký tự
- [storage.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/storage.js) — 3050 ký tự
- [systems-ui.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/systems-ui.js) — 7906 ký tự
- [systems.js](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/js/systems.js) — 6806 ký tự
- [README.md](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/README.md) — 3826 ký tự
- [index.html](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/index.html) — 3103 ký tự
- [style.css](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/style.css) — 7995 ký tự
- [firestore.rules](https://github.com/wiisaymem/bach-the-phu-sinh/blob/main/firestore.rules) — 3172 ký tự

## Nhật ký triển khai sau audit

- Baseline trên được chốt trước commit tài liệu. Tại thời điểm soạn tài liệu này chưa thay code game hay Firebase. Các commit tiếp theo phải ghi rõ phạm vi thực làm, phần chưa làm, test và production URL; không thay baseline bằng lời hứa đã hoàn thành.

### Bàn giao 6A — nền đồng hồ đã triển khai, chưa hoàn tất nhóm (a)

Kiểm chứng production ngày 03-12-2026: https://hong-tran-ky.web.app/ . Đây là kết quả thực thi sau baseline, không phải tuyên bố toàn bộ 193 mục đã đạt parity. Giữ nguyên số đếm lịch sử: 3 tương đương / 74 khác biệt / 94 chưa có / 19 phụ thuộc server / 3 không rõ. Chưa tái phân loại toàn ma trận sau 6A.

#### Đã đưa vào game
- Module js/clock.js: nhập thế tuổi 4, stepInYear 0, lifetimeTurns 16; dưới 14 mỗi lượt 4 quý, từ 14 mỗi lượt 2 quý. AP 1 tới hết tuổi 14, AP 2 từ 15. Nhãn kỳ theo getPeriodLabel gốc. Nguồn gốc: createDefaultChar (core L2153, lifetimeTurns L2228), actionPointsForAge (L2009), getPeriodLabel (L2563), lifetimeTurnsFromAge và nextTurn; xem chỉ mục nguồn phía trên.
- Tăng trưởng nền được xét theo từng quý: xác suất 35%, trí tuệ 0.1..1, đức hạnh 0.5, sinh mệnh 0.3, hạnh phúc 0.5; lão hóa theo quý tuổi 55 (-1.5 sinh mệnh), tuổi 70 (-3.5). Đây là tích hợp logic có bằng chứng vào engine rebuild, không phải thay toàn bộ engine bằng mã gốc.
- Một lần xét rủi ro chung sau cả lượt; nhánh kỳ ngộ theo kỳ thay vì khóa năm; quy đổi đồng hồ khi kế nghiệp. Chưa sao chép toàn bộ thứ tự ưu tiên hàng đợi sự kiện gốc.
- Giữ tên khóa localStorage và schema 3, thêm clockVersion:1. Save nhân vật cũ không tương thích bị từ chối an toàn; không viết migration. Cloud lọc nhân vật không tương thích và giữ các bộ sưu tập khác; so tiến độ bằng lifetimeTurns. Hiển thị AP/kỳ và ghi rõ phạm vi 6A trên giao diện.

Commit mã (qua GitHub web):
- engine: 1ff6c44abd2b65ef882f8887f54a82d4560ba431
- storage: 798450904195e8f60c4d7912acd7eab38ee8f647
- main: 0e8d18cf9e56f6e9a69e142117f333686cfaf7a2
- firebase-backend: e1d9818f053bb98eb50defe1a586fe895bf2d2a2
- systems-ui: 03269cdd3127636c4811fa9aded6b444d202367a
- index: e40b411791e24488c8c0bb9e9df1927dc36ed990
- js/clock.js được thêm trước các commit tích hợp trên (không ghi SHA chưa thu thập).
- Workflow Hosting run 18 thành công: https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47076437538 ; các thay đổi systems-ui/index sau đó đã được xác nhận trực tiếp trên production bằng bộ đếm AP và tiêu đề REBUILD 6A.

#### Kiểm thử đã thực hiện
| Kiểm tra | Kết quả và giới hạn |
|---|---|
| Biên nhịp/AP | 4/AP1; 14 step0/AP1 → 14 step2/AP1 → 15 step0/AP2; lượt tiếp 15 step2/AP2, lifetimeTurns62. |
| Tiêu AP | Tuổi15: 2→1→0; nút chép sách thứ ba bị vô hiệu; hành động không tự tăng kỳ. |
| Reload local | Cùng lifeId, tuổi15 step0/AP0/lifetimeTurns60 sau tải lại. |
| Khôi phục cloud | Sau trạng thái đã lưu, tạm xóa riêng khóa save QA và tải lại: khôi phục đúng lifeId đời đầu, tuổi63, đã chết, clock252. Không xóa tài khoản hay bộ sưu tập server. |
| Ba đời chơi thật qua UI | Đời1 chết tự nhiên63 (10400 điểm); đời2 chết tự nhiên61 step2 (9804); đời3 chăm sóc/nghỉ bằng nút thật đạt trần95 step0, HP81.7, Bách Niên Trường Thọ (14209). Không bơm state để vượt tuổi. |
| BXH | Hiện cả ba đời; đời14209 đứng đầu danh sách quan sát. Nhãn năm92 là số năm nội bộ khi tuổi95, không phải tuổi92. Công thức BXH vẫn là rebuild. |
| 390px | Production thật trong iframe cùng origin 390×844 (không phải native phone emulation); innerWidth390, vùng nội dung375 do scrollbar, scrollWidth375: không tràn ngang ở các màn đã kiểm. |
| Chat | Mở/đóng popup được, rộng341 trong khung390, có ô nhập, quan sát0 tin. KHÔNG gửi/sửa/xóa tin và chưa xác minh giao nhận realtime/ảnh. |
| Lỗi JS | Bộ bắt error/unhandledrejection đời3 không ghi lỗi. Đây không chứng minh mọi nhánh đều không lỗi. |
| Bổ sung | Harness đồng hồ riêng8assertions PASS; kiểm tích hợp module12click PASS. Harness không đưa vào production/repo; không thay kiểm thử toàn bộ hệ. |

Ảnh bằng chứng đã lưu trong task: tuổi15/nửa cuối năm; kết thúc đời63; kết thúc95. Ảnh giao diện không thay cho kiểm thử toàn bộ nhánh nghề, hôn nhân hay thế sự.

#### Chưa làm — điểm bắt đầu vòng sau
1. **6B, độ phức tạp cao: hoàn tất nhóm (a)**. annualSystems vẫn quyết toán khi sang năm, chưa là bộ quyết toán theo quý gốc. Phải chuyển thu nhập/thuế/chi phí, merchant, gia đình/thai sản, khoa cử/quan trường, chính biến, y/nông/nghệ, tuổi thọ và thứ tự ưu tiên sự kiện theo tham số gốc; thế sự rebuild còn nhịp5năm. Không gọi 6A là hoàn tất nhóm(a). Cần fixture theo quý, kiểm tổng tiền/tuổi/AP/sự kiện từng mốc, rồi nhiều đời UI và local/cloud/BXH/chat.
2. **Nhóm(b), cao/rất cao:** chưa thêm Tú Bà, Đạo tặc, sĩ tử kiếm sống; nhà đất/sức chứa/thuê/giá; phương tiện/cổ vật; thuế/sinh hoạt/tang lễ đầy đủ; sinh sản/điều trị/nhận nuôi/nghỉ thai sản; hoàng hôn nhân; quà dung nhan theo kiếp; mục tiêu thưởng điểm. Chia commit/hệ và deploy/test trước hệ sau; chỉ chép dữ liệu và điều kiện có nguồn trong bảng.
3. **Nhóm(c), cao:** chưa làm ghép dung nhan/ảnh theo tuổi/gallery; perk đầy đủ; nghệ nhân; merchant theo quý/cơ sở/nợ/khế/thăng bậc và giá theo thế sự. Lưu ý 273 là số file WebP, KHÔNG phải bằng chứng đúng273tổ hợp.
4. **Nhóm(d), thiết kế chờ duyệt riêng:** shop/orders/credits/perms/poll/feedback/admin/chat ảnh/chống gian lận. Không thi công server ở vòng bàn giao này. Hợp đồng client không chứng minh ACL/validation phía Worker đã mất; không được tuyên bố chép verbatim backend.
5. Các mục KHÔNG RÕ trong baseline vẫn mở, gồm khả đạt đường Quyền Thần khi thiếu bằng chứng. Không tự bịa điều kiện để làm cho có.

Không đổi tên repo/project/khóa localStorage; không nâng gói, sửa Rules hay cấu hình Firebase; không sửa site gốc. Tái dùng tài khoản QA sẵn có, có ghi save cloud và ba bản ghi đời chơi/BXH do kiểm thử. Không gửi chat, đơn hàng, poll hay feedback.

## Bàn giao 6B-1 — thế sự theo quý (03-12-2026)

**Chỉ hoàn thành nhịp thế sự (yêu cầu 7 / ma trận 108) trong lượt này; KHÔNG tuyên bố hoàn tất 6B hay nhóm (a).** Baseline 193 mục và số đếm lịch sử phía trên giữ nguyên. Các hệ còn lại chưa bắt đầu sửa trong lượt này để không để dở một hệ.

### Mã đã triển khai và nguồn

- Commit engine: d5a43cc14ff7857c255df898ece9b01b63ba37ad — https://github.com/wiisaymem/bach-the-phu-sinh/commit/d5a43cc14ff7857c255df898ece9b01b63ba37ad
- Hosting #22 Success, 33s: https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47081616294 . Đã kiểm trực tiếp module và UI trên https://hong-tran-ky.web.app/ sau deploy, không chỉ test editor.
- Oracle hồi quy lưu trong js/world-quarter-tests.js, commit a59e23a7db8217d7df5986b87aac58dae2d38239. Không được import vào luồng chơi, không sửa save hay ghi cloud. Chạy thủ công bằng import('./js/world-quarter-tests.js').then(m=>m.runWorldQuarterTests()).
- Nguồn gốc chỉ đọc: https://bach-the-phu-sinh.violettt5504.workers.dev/ ; inline-8 = document.scripts[12], các dòng tính từ đầu script như quy ước kiểm toán.
- WORLD_PHASES L7893: giữ nguyên 7 id/tên/icon/desc/weight (24/17/12/12/14/10/11), bảng data.js đã cùng gốc, không viết lại bảng cân bằng.
- createWorldState L8175, sanitizeWorldState L8185, worldCurrent L8226, worldQuarter L8227–8250: giữ điều kiện từ 15 tuổi, xét mỗi quý nội bộ; đến nextChange thì rút trọng số (có thể rút lại cùng pha), lastChange=lifetimeTurns, nextChange=lifetimeTurns+6+floor(random*7), history tối đa15. Mặc định nextChange8 nên lần xét hợp lệ đầu ở tuổi15 đổi pha ngay như gốc.
- Giữ số liệu/công thức/điều kiện/lời log verbatim: chi phí mỗi quý mất mùa95/dịch80/biên chiến115/lũ90; trừ tối đa số tiền hiện có, thiếu tiền thì hạnh phúc−0.4; phồn vinh +170 khi có nghề/+60 khi không nghề. Dịch25%−1.5 HP; lũ25%−1 soil khi nghề nông. Log chi phí/thu nhập chỉ khi lifetimeTurns%4===0. Pha tăng thuế không tự trừ một khoản riêng trong worldQuarter gốc; thuế hộ gia đình vẫn thuộc hệ chưa chuyển, không tự bịa tiền thuế mới.
- expClamp/createRealmState L8173–8174: ổn định −7 ở mất mùa/tăng thuế, +5 ở hưng thịnh, −2 pha khác khi đổi vận; mặc định72. Soil mặc định76 từ trạng thái farm L1974. formatMoney L2070 giữ cách hiển thị các log này.

### Tích hợp REBUILD và giới hạn bắt buộc

engine.js nhận state/rng tường minh, ánh xạ merchant=>thuong khi cần; đồng bộ s.phase cho UI/quote cũ, dùng record của rebuild (có age, không có loại lucky/risk như gốc). Đây là adapter REBUILD, không phải toàn engine gốc verbatim. Thêm world/realm/soil vào trạng thái rebuild; chưa chạy realmQuarter, chưa ghép soil vào công thức mùa vụ cũ, chưa hoàn thiện hệ giá/thuế merchant hay tài sản. Sự thay đổi stability/soil đã được giữ trong save nhưng việc tiêu thụ đầy đủ thuộc các hệ tiếp theo.

Bỏ nhánh đổi thế sự mỗi5năm; worldQuarter chạy trong callback mỗi quý, trước settlement năm còn lại. Không gọi annualSystems bốn lần. **Thứ tự toàn engine chưa parity** vì rebellion/realm/career/family/event queues chưa chuyển; annualSystems vẫn chỉ chạy khi sang năm. Không đổi schema3, clockVersion1 hay tên khóa: save6A hợp lệ được bổ sung/sanitize riêng trường world mặc định khi bước tiếp, không thanh toán bù quá khứ; save trước6A vẫn bị validClock từ chối như trước. Lưu/tải không tự gọi settlement. Giao diện vẫn nhãn6A và cảnh báo kinh tế/nghề/gia đình còn rebuild; không nâng nhãn thành toàn6B hoàn tất.

### QA production thực tế ngày 03-12-2026

| Kiểm tra | Kết quả và giới hạn |
|---|---|
| Oracle | 2268 fixture so world/realm/farm/tiền/HP/hạnh phúc/text log với thân worldQuarter gốc, 0 sai lệch. Tuổi14/15/22;7 pha; nghề rỗng/nông/merchant; tiền0/50/1000;turn60/61/64;RNG0/.249/.25/.999. Log được chuẩn hóa text vì metadata rebuild khác. Chạy cả candidate trước commit và module production đã deploy. Không thay thế QA mọi nhánh game. |
| Biên tuổi/tiền UI | Đời1:13/turn52/AP1→14/56/AP1→14step2/58/AP1→15/60/AP2. Thế sự không chạy trước15; turn60 Biên chiến, tiền1620→1505 đúng115; click tới62 tiền1505→1275 đúng230 cho2quý. nextChange66 giữ qua lưu/tải. |
| Đời1 UI | Ngô QA Thế Sự Quý Một: thương nhân, kết hôn,1 thương đoàn (lãi40 theo engine cũ), chơi tới95/turn380, HP65.5, kết Bách Niên Trường Thọ. Quan sát đủ7 pha, đủ mọi khoảng đổi6,7,8,9,10,11,12quý; không bơm state/RNG cho đời chơi. |
| Đời2 UI | Bùi QA Thế Sự Quý Hai: nông dân, kết hôn, tới95/turn380, HP66.2; đủ7 pha; soil76→72 sau các quý lũ. Không có con trong hai đời này; KHÔNG tuyên bố đã QA sinh con/thai sản. |
| Local/cloud | Tải lại ở15/turn60 giữ lifeId/tiền/world, không trả hay trừ tiền hai lần. Sau lưu/cloud UI báo Đã sao lưu cloud, tạm xóa riêng khóa nhân vật QA rồi mở lại: phục hồi đúng cùng lifeId,15step2/turn62,1275,biên chiến,lastChange60,nextChange66,history; so tiến độ bằng lifetimeTurns. Không xóa bộ sưu tập hay tài khoản server. |
| BXH | Hiện đời1 13547 điểm và đời2 13512 điểm, cùng nhãn năm92 (tuổi95); quan sát ở vị trí2 và3 lúc kiểm. Công thức BXH vẫn rebuild. |
| 390px/chat | Production thật trong iframe cùng-origin390×844, không phải native phone emulation. innerWidth390, clientWidth/scrollWidth375 do scrollbar: không tràn ở màn kết đời, chơi/nông/dịch bệnh và popup chat đã kiểm. Mở/đóng popup, không gửi tin. |
| Lỗi | Bộ bắt error/unhandledrejection trong hai đời không ghi lỗi; không chứng minh mọi nhánh không lỗi. |

Ảnh đã lưu trong task: tuổi15/quý62; thương nhân kết đời95; nông dân thế sự Dịch bệnh ở390px; popup chat390px. File ảnh task không nằm trong repo. QA có ghi save cloud và2 bản ghi đời/BXH bằng tài khoản QA sẵn có; không tạo tài khoản, gửi chat hay thay Firebase Rules/config/gói. Không sửa site gốc.

### Phần 6B còn lại — không thay bằng lời hứa đã xong

1. Thu nhập nghề, thuế/sinh hoạt/tang lễ cơ bản đúng quý và oracle tổng tiền; phụ phí thế sự vừa làm không thay cho toàn bộ thuế/sinh hoạt.
2. Merchant: hạn hành động, mua/bán, giữ hàng, giá và chuyến hàng theo kỳ quý; không nhân4 thu nhập nhầm. Chuyến QA ở trên vẫn settlement năm cũ.
3. Gia đình: thụ thai/sinh sau3quý, nghỉ thai sản, tuổi con/người thân đúng mốc; chưa QA sinh nở.
4. Khoa cử/quan trường: nowMonths/chờ12tháng, lịch thi, thâm niên, thăng chức, khảo hạch/lương/đình chức; chưa QA thi/làm quan trong lượt này.
5. Chính biến/phe/elite: tiến độ và xác suất đúng quý; vài elite chỉ được bấm xử lý để đi tiếp đời chơi, không phải nghiệm thu parity hệ5.
6. Y/nông/nghệ/các nghề hiện có: thu nhập/tiến độ/mùa vụ đúng quý; soil đã lưu nhưng thu hoạch nông cũ chưa dùng soil.
8. Thứ tự hàng đợi ưu tiên: tang lễ→nhân quả→nợ→gia môn→chính biến→nghề→random; kỳ ngộ và rủi ro đúng điểm xét gốc. Không coi worldQuarter riêng lẻ là đã sửa toàn bộ thứ tự này.

Không làm nhóm b/c/d; các phần mở rộng sĩ tử/Công/Tú Bà/Đạo tặc/nhà đất/shop/server vẫn ngoài lượt này. Tiếp tục theo từng hệ hoàn chỉnh, deploy rồi oracle + nhiều đời UI/local/cloud/BXH/chat390px trước hệ kế.

## Bàn giao 6B-2 — thu nhập nền và ngân sách hộ theo quý (03-12-2026)

Kiểm chứng production đến 18:04 (Asia/Ho_Chi_Minh), 03-12-2026: https://hong-tran-ky.web.app/ . Lượt này chỉ triển khai hệ 1 trong yêu cầu 6B-2: **thu nhập nền của các nghề hiện có, thuế/sinh hoạt hộ và tang phí cơ bản**. Không tuyên bố hoàn tất 6B, toàn bộ kinh tế gốc hay nhóm (a). Các hệ 2–7 bên dưới chưa bắt đầu chuyển trong lượt này. Giữ nguyên baseline lịch sử 193 mục; không tái phân loại các hàng bằng việc thêm một mô đun.

### Mã triển khai và bằng chứng gốc

Nguồn gốc chỉ đọc: https://bach-the-phu-sinh.violettt5504.workers.dev/ ; inline-8 = document.scripts[12], dòng tính từ đầu script. Mã đích: js/economy-quarter.js, js/economy-quarter-tests.js; các adapter trong engine.js, systems.js, dynasty.js; sổ ngân sách/diễn giải trong dynasty-ui.js, systems-ui.js, main.js.

- **VERBATIM số liệu/thân công thức/điều kiện/lời ghi**: ECONOMY_TIERS L9282–9289; FUNERAL_BASE L9291; createEconomy/sanitizeEconomy L9292–9311; householdLivingTier L9378, economyPhaseMultiplier L9381, adultTaxHeads L9386, householdTaxRelief L9394, householdQuarterEstimate L9409, budgetWrite/budgetQuarter L9432–9475, funeralCost/funeralCharge L9476–9486, relativeDeath L9487–9505.
- Thu nhập nền từ nextTurn L12547–12583: trả trong từng quý nội bộ khi age>14; dùng pay của bậc nghề, không lấy thu nhập năm cũ rồi nhân4. CAREER_TRACKS đã nằm trong dynasty-data.js. Thương hiện tại bậc0:175/quý; Nông bậc0:125/quý; Y bậc0:125/quý; Sĩ chưa nhận chức:150/quý; Văn/Võ dùng OFFICE_TRACKS theo bậc hiện có. Thiên Tài Kinh Doanh: floor(pay*1.3) với Thương/Nông. Lương nghỉ hưu20%, đình chức0, giảm hạn đình chức và tăng thâm niên theo quý; nhánh tai tiếng/scandal trong chính đoạn nguồn này cũng theo quý. Đây không phải nghiệm thu toàn bộ công vụ/khảo hạch của hệ4.
- MEDICAL_CLINIC_INCOME L10703: [0,300,1000,2800], cộng riêng mỗi quý; giữ lời log Y quán trong nextTurn. NGHE_BRANCHES L11624 và NGHE_BASE_RANKS L11628–11636: lương Nghệ [50,150,400,900,1900], hai bậc cuối giangho3250/6500, giaophuong2750/5500. Thăng nghề/lưu diễn vẫn thuộc hệ6.
- Sinh hoạt theo tầng:45/65/95/150/270/450; trước15 miễn;15–17 nhân.55; nhân hệ số pha gốc. Thuế thân tính từng người18<=tuổi<60 và miễn giảm gốc; thuế ruộng18/mẫu/quý nhân hệ số pha. Nợ thuế tăng ceil(1%)/quý, nợ tang ceil(.8%)/quý; mỗi khoản trả bằng tối đa floor(8% tiền còn lại), theo đúng trình tự budgetQuarter. Phần thuế chưa nộp được ghi nợ; thiếu sinh hoạt tác động HP/hạnh phúc/gia hòa đúng thân hàm.
- Tang phí cơ bản: cha/mẹ320, phối400, tiểu250, con220, bản thân500 nhân hệ số tầng, tối thiểu60. Đã nối phí bản thân vào endLife một lần trước kết cục; giữ funeralHistory và nợ nếu thiếu. Không thêm tử vong người thân giả để có ảnh QA; bộ mortality và hàng đợi tang thân nhân còn phụ thuộc hệ3/7.

Các trích đoạn dưới đây giữ nguyên từ inline-8 (không phải lời diễn giải của rebuild):

```js
    const living=age<15?0:Math.max(1,Math.round(tier.living*(age<18?.55:1)*economyPhaseMultiplier()));
    const head=Math.round(tier.head*adultTaxHeads()*householdTaxRelief());
    const livingPaid=Math.min(state.money,c.living);
    state.money-=livingPaid;
    if(livingPaid<c.living){
      e.livingMisses++;
      state.hp=expClamp(state.hp-1.2);
      state.hap=expClamp(state.hap-2.5);
      state.family.harmony=expClamp(state.family.harmony-1);
      addLog('🍚 Không đủ nhu yếu phẩm sinh hoạt, sinh mệnh và hạnh phúc suy giảm.','risk');
  function funeralCost(role){
    return Math.max(60,Math.round((FUNERAL_BASE[role]||220)*householdLivingTier().funeral));
  }
  function funeralCharge(amount){
    const paid=Math.min(state.money,amount);
    state.money-=paid;
    const owed=amount-paid;
    if(owed)state.economy.funeralDebt=Math.min(1e9,state.economy.funeralDebt+owed);
    state.economy.paidFunerals+=paid;
    return {paid,owed};
  }
```

### Adapter REBUILD và giới hạn tích hợp bắt buộc

- Mô đun nhận state/log/RNG tường minh; ánh xạ merchant=>thuong, office.path/rank, medical.rank, nghe.rank; Nông/Thương hiện chưa có bộ rankIdx/thăng bậc tương đương gốc nên adapter đang dùng bậc0. Không tự suy diễn thăng nghề từ số ruộng hay tiền. Hệ2/6 phải nối đúng các bậc khi chuyển chúng. Đây là giới hạn schema rebuild, không phải bằng chứng gốc không có thăng bậc.
- Schema đang có không sở hữu estate units, workshop hoặc các licensed merchant businesses gốc. Trong adapter, các cơ sở tài sản đó là rỗng/0; không thêm nhà đất/xưởng/cơ sở thuộc nhóm ngoài phạm vi. Không gọi thuế của các tài sản chưa hiện hữu là đã nghiệm thu parity. Thuế ruộng hiện có vẫn tính theo land.
- maternity hiện chưa có, trạng thái tù/sĩ tử mưu sinh mở rộng cũng chưa có: stub maternity=null, imprisoned=false, siTuPayDeduct identity được ghi rõ tại mã. Hệ3 phải nối maternityStatus và điều chỉnh nghỉ thai sản theo nguồn; không tuyên bố lượt này đã QA thai sản. relativeDeath ánh xạ generation của rebuild và log sink; chưa nối mortality của thân nhân.
- engine gọi worldQuarter -> careerIncomeQuarter -> annualSystems(s,true) chỉ tại năm mới -> budgetQuarter -> tăng trưởng/lão hóa. Phần đã chuyển không bị gọi annualSystems4lần. Toàn bộ thứ tự gia đình/nghề/biến cố vẫn chưa parity cho tới các hệ sau.
- annualSystems/annualDynasty có cờ quarterIncome mặc định false để các commit dependency không cắt lương giữa chừng; engine là commit kích hoạt cờ. Khi cờ true, bỏ400/năm Thương, bỏ lương Y/y quán/Nghệ năm, bỏ lương/thâm niên/giảm hạn đình chức năm, và bỏ500 nền Nông năm đã thay bằng125/quý. Tiền tô đất land*180 và thu hoạch còn annual tới hệ6; chuyến hàng/tuổi kho còn annual tới hệ2; nuôi gia đình và công vụ vẫn legacy tới hệ3/4. Không giấu các khoản còn annual bằng nhãn kinh tế hoàn toàn quý.
- Log sink/metadata và sổ ngân sách hiển thị là REBUILD; giữ text gốc trong logic, không nhận là sao chép nguyên engine/UI. Giới hạn nhật ký chung200 của rebuild chưa đổi thành120 của gốc. Sổ ngân sách riêng history30 theo hàm gốc.
- Không đổi schema3/clockVersion1 hoặc tên khóa localStorage. Save6A thiếu economy được khởi tạo khi callback chạy, không truy thu/trả bù quá khứ; Save trước6A vẫn bị validClock từ chối như trước. Save/load không tự chạy settlement. Giữ nhãn6A và cảnh báo các phần chưa chuyển; sửa lời giới thiệu +400/năm lỗi thời thành175/quý, không gỡ cảnh báo toàn bộ rebuild.

### Commit và deploy

| Phần | Commit |
|---|---|
| Mô đun kinh tế | https://github.com/wiisaymem/bach-the-phu-sinh/commit/19bc2d1161e6b8cd773d61958e56ad6259f80d9f |
| Oracle85074 | https://github.com/wiisaymem/bach-the-phu-sinh/commit/4d1a585bf1462670bf3695971588ba535e4354a9 |
| Gate annualDynasty | https://github.com/wiisaymem/bach-the-phu-sinh/commit/60d18b816a93e032f6fe0d29f4441048f7e2ab6d |
| Gate annualSystems/tang phí | https://github.com/wiisaymem/bach-the-phu-sinh/commit/296cfd841ad9e9246c035637d2d1eebe25946dae |
| Bật engine quý | https://github.com/wiisaymem/bach-the-phu-sinh/commit/963ca2a642dd0e82e47966715941a056bba8a1c1 |
| Sổ ngân sách UI | https://github.com/wiisaymem/bach-the-phu-sinh/commit/fb7f0047aa223706392269c801af813e435f2de7 |
| Main/import/cảnh báo | https://github.com/wiisaymem/bach-the-phu-sinh/commit/b30ae001b92c23d3a70140d8b654b8127624481e |
| Diễn giải Thương | https://github.com/wiisaymem/bach-the-phu-sinh/commit/1fa2dc37e64d8a52ecdbe8a1e486de4843ec26e7 |

Firebase Hosting#25–32 đã thành công. Engine#29: https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47087598094 ; bản UI cuối#32: https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47088409568 . Đã đọc và chạy mô đun production sau deploy, không chỉ kiểm bản editor.

### Oracle và QA production thật

- **Trước sửa engine:** world-quarter-tests2268fixture,0sai lệch. Sau tích hợp và cuối QA:2268/0; không sửa oracle thế sự để hợp thức hóa thay đổi.
- **economy-quarter-tests85074/0:** đóng băng thân hàm gốc cho so ngân sách/ước tính/tang phí;6tầng,7pha, biên14/15/17/18/59/60, tiền/nợ/ruộng/người phụ thuộc. Thêm tổng4quý các nghề; Văn/Võ9bậc nghỉ hưu/đình chức/thâm niên;6bậcY×4cấpquán;2nhánh×7bậcNghệ; tang phí thiếu tiền/idempotency. Oracle không ghi save/cloud. Chạy thủ công import('./js/economy-quarter-tests.js').then(m=>m.runEconomyQuarterTests()). Đây không chứng minh mọi đường UI hay cả7hệ đã đúng.
- Chơi bằng nút UI, tự lưu bình thường, không bơm state/RNG cho hai đời dưới đây. Có tự động hóa việc bấm các nút đang hợp lệ (lựa chọn/copy/dưỡng sinh/qua kỳ); fixture tách riêng khỏi các đời chơi. Dùng tài khoản QA sẵn có; không tạo tài khoản hay gửi chat.

| Kiểm tra | Kết quả thực tế |
|---|---|
| Đời1/biên | Phạm QA Kinh Tế Quý Một, nam Mồ côi:14/turn56/AP1 ->14step2/58/AP1 ->15/60/AP2. Trước15 chưa trả sinh hoạt/thuế. |
| Thương/lương nền | Quý60–62 mất mùa:180 ->258 =2×175 lương−2×95 phụ phí thế sự−2×41 sinh hoạt. Quý62–64:618 ->696, không cộng lại400năm. Đây chỉ QA lương Thương, không QA đầy đủ mua/bán/chuyến hàng hệ2. |
| Local/cloud đời1 | Save/load tại62 giữ nguyên toàn state, tiền258/tổng sinh hoạt82. Cloud cùnglifeId/turn62 và economy giống local. Reload tại64 giữ tiền696/sinh hoạt164. |
| Đời1/kết đời | Chơi tới95/380,HP70.2,tiền82184; Bách Niên Trường Thọ. Tang phí250=.5×500, đúng1record/0nợ; tổng sinh hoạt17176. Không cưới/sinh con trong lượt QA này. |
| Đời2/biên | Hoàng QA Kinh Tế Quý Hai, nữ Bần hèn:14/56/AP1 ->14step2/58/AP1 ->15/60/AP2. Theo nghềY. Quý60–62:526 ->468 =2×125−2×95−2×59. |
| Thuế thân | Đời2 tuổi18/72: living107,head4=round(12×.5nghèo×.65mấtmùa), tiền1146. Tuổi60/240 head0 đúng biên18<=tuổi<60. |
| Y quán/năm mới | Bằng UI đạt rank1,skill60,cứu5,hỏng8,quán1 ở24step2/98. Quý98–100:3884 ->5286 =2×(450lương+300quán)+170phồnvinh−90lũ−72−86sinhhoạt−12−8thuế. Có2log yquán300; không trả trùng3000lương/quán năm cũ. Tiến độ y thuật chưa được coi đã parity hệ6. |
| Đời2/local/cloud | Cloud240 cùng đời/local và economy trùng. Reload sau kiểm390px giữ60/240/tiền123512. Cuối đời Save/load toàn state giữ nguyên; cloud380 cùnglifeId/economy, không settlement lại. |
| Đời2/kết đời | Tới95/380,HP76.5,tiền227952,Bách Niên Trường Thọ. Tang350=.7×500 đúng1record/0nợ; tổng sinh hoạt24690,thuế1908. |
| BXH | Cả2bản ghi đã hiện: đời2 15067điểm,đời1 14752điểm, vị trí1/2 lúc đọc; nhãn năm92 tương ứng tuổi95. Công thức BXH client rebuild không đổi, không nhận là chống gian lận gốc. |
|390px/chat | Production thật trong iframe cùngorigin390×844, không phải native phone emulation. innerWidth390,clientWidth/scrollWidth375/375 do scrollbar; không tràn ở sổ ngân sách/nghề. Popupchat width341,client/scroll339/339, trường nhập rỗng; mở/đóng thành công, không gửi. Ảnh là phần iframe khả kiến trong viewport desktop. |
| Lỗi | error/unhandledrejection của các đoạn chơi quan sát đều[]; không chứng minh mọi nhánh game hay toàn bộ lỗi tải ban đầu đều không lỗi. |

**Giới hạn cloud đã quan sát, không giấu:** trong QA đời1 đã có hộp chọn nhánh local95/quý380 vs cloud94/quý376. Chọn giữ local mới nhất, kiểm lại provider thấy cloud380/dead/economy trùng. Sau Save, bản ghi BXH xuất hiện14752. Lần đọc BXH quá sớm trước đó chưa có record, không coi là thất bại vĩnh viễn hoặc xác nhận sớm. Đời2 cuối cùng cloud380 và record15067 được kiểm riêng. Không sửa thuật toán merge/rules trong lượt này; không tuyên bố auto-merge mọi nhánh/capped-log là hoàn hảo.

Ảnh bằng chứng chụp production và đính kèm báo cáo task: tiền258/quý62; ngân sách62; thuế thân4/quý72; hồi kết đời1; nhật ký tang350/yquán300; BXH2đời; ngân sách390px và popupchat390px. Ảnh không đưa vào repo. Ảnh hồi kết bị hộp chọn cloud che đã loại, chụp lại ảnh sạch. Ảnh nhân vật quý62 được chụp trước khi refresh lời cảnh báo UI mới, không dùng nó để khẳng định phiên bản copy UI cuối.

### Còn lại — tiếp tục đúng ranh giới hệ, không coi là đã xong

2. **Merchant:** hành động/hạn kỳ, mua/bán/giá/giữ hàng/chuyến hàng còn settlement năm; phải chuyển theo nguồn merchantQuarter/stock/pricing/profit, kiểm đầy đủ mua→giữ→bán→chuyến hàng và tổng tiền. Lương nền175/quý vừa làm không thay cho hệ2.
3. **Gia đình/thai sản:** thụ thai, sinh sau3quý, nghỉ thai sản và tác động thu nhập, tuổi con/người thân, nuôi gia đình/tử vong còn phải nối; QA có phối ngẫu, có con, sinh thêm và nghỉ thai sản chưa làm.
4. **Khoa cử/quan trường:** nowMonths/chờ12tháng, lịch thi, công vụ/thăng chức/khảo hạch và quy trình đình chức còn phải chuyển. Lương nền/thâm niên/đếm hạn trong income đã theo quý; không thay cho QA đời thi đỗ/làm quan/thăng chức/đình chức.
5. **Chính biến/phe/elite:** tiến độ tuyến, faction và lịch/xác suất elite còn theo rebuild; các elite đã bấm để đi tiếp QA không phải nghiệm thu hệ5.
6. **Y/nông/nghệ/nghề hiện có:** nền lương/yquán đã theo quý, còn tiến độ/thăng bậc/thu nhập chuyên ngành, mùa vụ/tô đất; phải tiêu thụ soil/stability đang lưu. Chưa tự thiết kế rankNông/Thương để giả parity.
7. **Hàng đợi sự kiện:** còn tang lễ→nhân quả→nợ→gia môn→chính biến→nghề→random, ưu tiên/rủi ro/kỳ ngộ tại điểm xét gốc; không coi thứ tự vài callback trong hệ1 là toàn bộ thứ tự engine đã đúng.

Không bắt đầu một hệ tiếp theo rồi bỏ dở. Không làm nhóm b/c/d, không đổi tên repo/project/khóa lưu, không nâng Firebase Spark, không sửa Rules/config, không sửa site gốc. QA có ghi savecloud và2bản ghi đời/BXH; không gửi chat hay tạo tài khoản. Giữ nhãn6A/cảnh báo các settlement còn rebuild cho tới khi thật sự hoàn tất các hệ còn lại.

## Bàn giao 6B-2 tiếp — hệ 2: merchant theo quý (03-12-2026)

Phạm vi hoàn tất trong lát thi công này: **chuyển nhịp merchant hiện có** (hành động/AP, báo giá, mua/bán, giữ kho, hao hụt và phiên giao thương). Hệ1 giữ nguyên; hệ3–7 chưa bắt đầu sửa. Không tuyên bố hoàn tất toàn bộ Thương đạo mở rộng nhóm(c), bậc nghề hệ6 hay toàn bộ6B. Production: https://hong-tran-ky.web.app/ . Kiểm chứng ngày03-12-2026, sau Hosting#39/#42/#43.

### Nguồn gốc và nhãn port/rebuild

Nguồn CHỈ ĐỌC: https://bach-the-phu-sinh.violettt5504.workers.dev/ ; inline-8=document.scripts[12], số dòng tính từ đầu script. File đích js/merchant-quarter.js, js/merchant-quarter-tests.js; tích hợp trong systems.js, engine.js, systems-ui.js, main.js, dynasty-ui.js.

| Phần | Bằng chứng nguồn | Nội dung |
|---|---|---|
| Tiền hiển thị | formatMoney L2070–2081 | Giữ thân hàm và đơn vị Văn/Lượng bạc/Lượng vàng |
| Hàng/kho | MERCHANT_GOODS L2111–2115; createMerchant L2116–2126 | Gạo20/Trà60/Lụa120, lô10; metadata stockBought/stockAges/stockCost/quotes |
| Sổ thương | merchantLedger L6258–6263 | History35 và text tiền tố 💰; metadata addLog của rebuild |
| Giá/thế sự | merchantWorldFactor L6301–6304; merchantGoodsFactor L6305–6314; merchantQuarter L6442–6486 | Báo giá mới từng quý, drift .91+random*.18; hệ số hàng theo7pha gốc; không dùng hệ số địa phương tự đặt của rebuild cũ |
| Thuế | merchantTaxRate L6319–6322; merchantSettleProfit L6323–6342; merchantSettleMarket L6343–6354 | Lãi>=50000:5%,>=5000:3%, còn lại2%; chỉ lãi dương, không đánh lại doanh thu; phiên lỗ vẫn đếm chuyến, không đếm thành tích lãi |
| Mua/bán | merchantStockSpace L6355–6359; merchantStockAction L6391–6417 | 40+60/cơ sở trừ kho; lô10; bán từ lifetimeTurns kế; doanh thu .92+random*.16; giá vốn và thuế lãi đúng thân hàm |
| Giữ hàng | merchantQuarter L6442–6486 | Tuổi hàng tăng mỗi quý; gạo từ4quý hao max(1,floor(n*.06))/quý, giá vốn giảm tỷ lệ lượng còn |
| Chuyến/phiên chợ | MK_GOODS/MK_MARKETS/openMarket/runMarket/finishMarket L6053–6147 | 5hàng,3chợ,3ngày; mua/chở/bán trong phiên; vốn mẫu1000; vốn thật min(tiền,floor/round theo marketCapital); bán tháo70% |
| Tự động | openMarket L6078–6081; mgRnd L4496 | Một AP, pct=round(random[-14,16]+int*.32); dùng cùng finishMarket/thuế |
| Điểm gọi | nextTurn L12625 | merchantQuarter sau thu nhập, trước ngân sách hộ; gọi từng quý nội bộ |

Trích VERBATIM các đoạn nguồn quyết định (không phải thiết kế mới):

```js
  function merchantTaxRate(profit){
    return profit>=50000?.05:profit>=5000?.03:.02;
  }
  // Thuế đánh trên LÃI thực nhận, không đánh hai lần trên doanh thu.
  function merchantStockSpace(){
    const m=state.merchant;
    return 40+m.businesses.length*60-
      MERCHANT_GOODS.reduce((sum,g)=>sum+m.stock[g.id],0);
  }
  window.merchantStockAction=function(kind,id){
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
    const curr = CAREER_TRACKS.thuong.ranks[state.rankIdx];
    return Math.min(Math.floor(state.money), Math.round(curr.pay * 1.5));
  }
  function openMarket() {
  function runMarket(done) {
    const START = 1000;
    const noise = [0, 1, 2].map(() => MK_MARKETS.map(() => MK_GOODS.map(() => mgRnd(.8, 1.2))));
    const m = { day: 0, at: 0, cash: START, inv: MK_GOODS.map(() => 0), cap: 8 + Math.floor(state.hp / 10) };
    const nH = state.int >= 70 ? 2 : state.int >= 40 ? 1 : 0;
    const rumors = [0, 1].map(() => mgShuffle(MK_MARKETS.flatMap((_, mi) => MK_GOODS.map((_, gi) => [mi, gi]))).slice(0, nH));
    const price = (d, mi, gi) => Math.max(1, Math.round(MK_GOODS[gi].base *
      MK_MARKETS[mi].f[MK_GOODS[gi].k] * noise[d][mi][gi] *
      (merchantActive()?merchantGoodsFactor(MK_GOODS[gi].k):1)));
    const load = () => m.inv.reduce((a, b) => a + b, 0);
    render();
  }
  function finishMarket(capital, cash, auto) {
    const body = $id('mg-body'); body.onclick = null;
    const pct = Math.round((cash - 1000) / 10);
    let delta = Math.round(capital * pct / 100);
    if (delta > 0 && state.talent && state.talent.name === 'Thiên Tài Kinh Doanh') delta = Math.round(delta * 1.3);
    let paidTax=0;
    if(merchantActive()){
      const settled=merchantSettleMarket(delta,pct,capital);
      delta=settled.net;paidTax=settled.tax;
    }else state.money=Math.max(0,state.money+delta);
```

Các thân hàm được giữ trong factory state/log/RNG tường minh; tên nghề merchant của rebuild ánh xạ active tương đương thuong. Cùng merchantClamp gốc L6257. Công thức và text log kho/thuế/hao hụt giữ nguồn; snapshot metadata, callback journal và bố cục UI là **REBUILD**. Không nhận UI rebuild là sao nguyên engine gốc.

### Hành vi tích hợp và giới hạn rõ ràng

- Không còn gọi settlement merchant trong annualSystems. engine gọi merchantQuarter đúng mỗi quý nội bộ sau income/annual phần chưa chuyển và trước budget; lastSettledTurn là guard rebuild chống hạch toán trùng. Các hệ năm khác vẫn còn, không gọi annualSystems bốn lần.
- Kho trước đây tối đa100, bán từ năm sau, gạo4năm và giá địa phương tự đặt: đã thay bằng40 khi chưa có cơ sở, bán từ quý sau, gạo4quý và quotes từng quý gốc. Một nútQua6tháng đi2quý nên UI sau mua có thể thấy tuổi kho2/4; không phải tăng tuổi hai lần trong cùng quý.
- **Kế hoạch thương đoàn năm cũ là công thức rebuild** (lãi8–22%,8%rủi ro lỗ8%), không có bằng chứng là cơ chế chuyến gốc. Đã bỏ kế hoạch này, thay bằng phiên chợ ba miền gốc có thực hiện mua→chở→bán và đường tự động. Không chỉ đổi chữ năm thành quý cho công thức sai.
- Phiên chợ tiêu1AP lúc mở; thao tác hàng/ngày bên trong không trừ thêmAP. Vốn là cơ sở áp tỷ lệ, không trừ khỏi tiền thật lần đầu rồi cộng lại sai. Cuối phiên mới hạch toán lời/lỗ/tax/chuyến một lần. Xe hàng8+floor(hp/10), noise .8–1.2, tin đồn0/1/2 tại trí<40/40/70, bán tháo70%, ngưỡng kết quả40/15/0 giữ gốc. Tài năng kinh doanh chỉ nhân1.3 lãi dương.
- UI phiên chợ dùng card nhỏ thay bảng gốc; phiên đang chơi được lưu trong merchant.market để save/load an toàn. Đây là rebuild có chủ ý. Không choQuaKỳ hay hoạt động ở panel khác lúc phiên chưa khép; các nútDynasty cũng khóa. Hoàn tất phiên trước khi tiến đồng hồ. Không thêm phiên giả trong annual.
- Mở rộng cơ sở/khế ước/nợ nhóm(c) không thêm. MERCHANT_BUSINESSES trong port phạm vi này rỗng, nên không tuyên bố nghiệm thu doanh thu/vận hành/môn bài/khủng hoảng cơ sở; hàm quarter có thân công thức nguồn nhưng không sinh cơ sở mới. Lãi nợ kinh doanh2.5% trong thân quarter không đồng nghĩa đã có đầy đủ sản phẩm vay/trả/khủng hoảng.
- Bậc Thương hiện0/pay175, marketCapital tối đa round(175*1.5)=263; nối gate/thăng bậc thuộc hệ6 theo brief. Không tự nâng rank theo tiền/chuyến để giả parity. Các nút đi chợ địa phương phí20 và khai tuyến không đủ gate của UI cũ không còn được quảng bá như hành vi gốc; đi/chở trong phiên dùng MK_MARKETS gốc. Route sở hữu cũ vẫn được giữ trong save; tuyến/cơ sở và bonus cần gắn đúng tiến trình bậc/hệ mở rộng sau, không áp bonus tuyến vào công thức market gốc vốn không dùng nó.
- Mở rộng khác như5hàng trong phiên mẫu không tạo hàngngo/khoai mới trong kho đời; đây là hai lớp nguyên bản khác nhau (MERCHANT_GOODS3 và MK_GOODS5).
- Giữ schema3/clockVersion1 và khóa localStorage. ensureMerchant quarterVersion2 chuyển metadata cũ, re-link alias sauJSONload. Kho cũ đánh stockBought=lifetimeTurns hiện tại một lần (đợi ít nhất quý kế để bán, không suy diễn năm cũ thành quý). Tuổi giữ cũ được giữ số, không nhân4 để hồi tố hao hụt. Kế hoạchnăm còn treo được **hoàn vốn một lần**, xóa plan, ghi lịch sử migration; không trả lãi tự đặt. Không truy thu/settle lại quá khứ. Oracle kiểm hoàn vốn một lần.
- Nhãn6A/cảnh báo các hệ chưa xong vẫn giữ. Cảnh báo chung đã sửa không còn nói chuyến hàng vẫn quyết toán năm; gia đình/thi/công vụ/mùa vụ vẫn rebuild. Bậc/progress và toàn bộ hàng đợi chưa được nghiệm thu.

### Commit và Hosting đã quan sát

| Thay đổi | Commit |
|---|---|
| Mô đun merchant | https://github.com/wiisaymem/bach-the-phu-sinh/commit/1c7cbc0e6ee67c1651198df13d800d18baee9fc3 |
| Oracle1548 ban đầu | https://github.com/wiisaymem/bach-the-phu-sinh/commit/cccdc7f5ed45912cf9499f299aa8e84d1ba81547 |
| Gate annual/kho | https://github.com/wiisaymem/bach-the-phu-sinh/commit/bd674ec3ddebf368ea60c651d171015a8cfb962f |
| UI phiên thủ công | https://github.com/wiisaymem/bach-the-phu-sinh/commit/62cd0542c7f9cf2ae823a6e33810bf6d66637772 |
| Engine quarterly | https://github.com/wiisaymem/bach-the-phu-sinh/commit/b620d84227af180a281aabf113fc590a6a2ea391 |
| Main/khóa tiến kỳ | https://github.com/wiisaymem/bach-the-phu-sinh/commit/cc10f9fe1474e03b93e37951b3a78f8ac96709ab |
| Đường market tự động | https://github.com/wiisaymem/bach-the-phu-sinh/commit/2c2fb994732afd8a6203174735808d3851c90aa3 |
| Oracle2088 | https://github.com/wiisaymem/bach-the-phu-sinh/commit/c3b9a0551f26dae0b0ffef032ede2479f3f3fc00 |
| UI tự động | https://github.com/wiisaymem/bach-the-phu-sinh/commit/4abff8119e946276d1ee8f4f0c28b69c649b1eda |

Hosting#39 thành công: https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47095401749 ; #42 thêmauto thành công: https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47097037691 ; #43 cảnh báo/khóa liên panel thành công: https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47097861373 . Một sốrun trung gian bịcancel do bảnmới thay thế; không gọi đó là lỗi mã hay tuyên bố mọirun đều success.

### Oracle và QA thật

- Trước động engine lần này: productionworld2268/0, economy85074/0.
- Sau#39: world2268/0, economy85074/0, merchant1548/0.
- Sau bổ sungauto#42 và cuối kiểm: **world2268/0, economy85074/0, merchant2088/0**. Chạy trực tiếp module production, không chỉ candidate/editor. Không sửa haioracle nền để hợp thức hóa.
- merchant2088 gồm so thân frozen gốc cho quotes/hao hụt/stockCost/thuế/bán, cácpha/RNG/tuổikho/sốhàng, biên thuế5000/50000, thành tíchpct5/capital100, idempotency, mua/báncùngquý, phiênlưuJSON, subactions/AP, migration hoàn vốn, và auto theo trí/RNG/talent/capital. Không chứng minh mọi tổ hợp UI, rankcao, cơ sở hay hệ3–7.
- Đời chơi chỉ dùng nútUI thật; helper đọc localStorage và click enabled để đi nhanh, **không bơm state/RNG**. Fixture tách biệt không ghi save/cloud.

| QA | Bằng chứng quan sát |
|---|---|
| Đời 1 | Trịnh QA Thương Quý Một:14/turn56/AP1 →14step2/58/AP1 →15/60/AP2; kết đời95/380, HP72.1, tiền69199, Bách Niên Trường Thọ |
| Mua/giữ | Quý60 mua10 gạo:1351→1151, vốn200, AP0, bán cùng quý disabled. Quý62 tuổi kho2; quý64 tuổi kho4, còn9 gạo/vốn180, quote26, log hỏng1 |
| Bán | Quý64:1255→1494;9 gạo thu240, tax1, netprofit59; không trả trùng vốn và không thuế doanh thu |
| Chuyến thủ công | Vốn263,1AP. Ngày1 mua10 gạo, mẫu cash770; save/load toàn state khớp, turn64/kho10/ngày0/AP0/next disabled/0 nút Dynasty enabled. Đi Kinh thành, ngày2 bán cash1100; ngày3 close:1494→1519, pct10%, delta26−tax1=25, trips1/success1 |
| Phiên390 | Đời1 quý66 mua1 gạo, chuyển ngày2 lần, bỏ hàng để bán tháo, phiên khép/trips2; reload cha đúng turn66/sessionnull |
| Đời2 | Đỗ QA Thương Quý Hai, nữ Bần hèn:14/56/AP1 →14/58/AP1 →15/60/AP2; kết đời95/380, HP73.5, tiền53518, Bách Niên Trường Thọ |
| Trà | Quý60 mua10 trà1991→1391/vốn600; quý62 bán1433→2119, thu688, tax2, net86, quote65 |
| Phiên lỗ/bán tháo | Đời2 mua5 trà →Bến sông bán →ngày3 mua1 gạo ở chợ huyện để lại; cash951, gạo24, salvage17, cuối968, pct−3%, delta−8;2119→2111, trips1, lãi tổng78, tax giữ2, AP0 |
| Đời3/auto | Phạm QA Thương Tự Động:14/56 →14/58 →15/60; trước auto tiền174/AP1/int27/không talent; auto22% →delta38−tax1=37, tiền211/AP0/trips1/sessionnull; chơi tới95/380, HP74.7, tiền58970 |
| Local/cloud | Đời2 sau freshreload bấm load giữ nguyên toàn state. Cả3 đời cuối local380/cloud380, cùnglifeId, merchant/economy khớp. Lần đọc auth chưa ready ở đời3 đã đợi authStateReady rồi xác minh lại; không gọi là login thất bại |
| BXH | Đã thấy Đỗ14469/Trịnh14271/Phạm Tự Động14057, cả3 kết đời95/năm92; không chỉ suy ra từ hàm score |
|390px/chat | iframe production cùng origin390×844, không phải giả lập native; inner390/client-scroll375-375; card market không tràn ngang ở vùng kiểm; popupchat341px, ô nhập rỗng, mở/đóng, không gửi tin |
| Lỗi/giới hạn | error/unhandledrejection trong đoạn chơi quan sát đều[]; đời2 lúc chết còn elite event trade-18 của hàng đợi cũ, chưa được coi là parity hệ7. Không QA cưới/sinh con hay thi đỗ/làm quan trong lát merchant |


Ảnh production đã lưu task: kho gạo quý60, phiên ngày1 mua10, market390/chat390, hai hồi kết95, thống kê trà/phiên lỗ, auto thu37/tax1, BXH3 đời. Ảnh trước auto không dùng để chứng minh nút auto đã tồn tại lúc đó. Ảnh role Hoạt động bao gồm panel Dynasty nằm trong DOM; ảnh390 chỉ crop vùng nhìn thấy633px, không phải toàn iframe844px. Ảnh được nhìn lại trước giao, không đưa vào repo.


### Điểm dừng và checklist tiếp theo

Hệ2 đã chuyển nhịp và QA trong phạm vi merchant hiện có; không để hệ3 sửa dở. Các phụ thuộc rank/route của hệ6 và mở rộng nhóm(c) nêu trên không được nhận là đã xong. Lát tiếp theo bắt đầu **hệ3**, không chạy lại/chuyển ngược merchant về annual.

3. Gia đình/thai sản: thụ thai, sinh sau3 quý, nghỉ thai sản, tuổi con/người thân; nối tang thân nhân đã port và QA vợ con/sinh thêm/nghỉ/tang.
4. Khoa cử/quan trường: chờ12 tháng/lịch thi, công vụ/thăng chức/khảo hạch/đình chức; income đã quý không thay nghiệm thu toàn hệ.
5. Chính biến/phe/elite: tiến độ/tần suất/sự kiện theo quý.
6. Y/Nông/Nghệ: tiến độ/bậc, thu hoạch/tô đất/mùa vụ/soil/stability; nối Nông/Thương rank hiện0 đúng gate, không tự thiết kế.
7. Hàng đợi: ưu tiên biến cố/rủi ro/kỳ ngộ đúng điểm xét gốc.

Trước engine hệ3 chạy cả world/economy và merchant oracle; sau từng hệ chạy lại. Không đổi Firebase/Rules/gói, khóa lưu, repo/project, không tạo account/gửi chat/sửa site gốc. QA lát này có ghi3 savecloud và3 record đời/BXH, đúng phạm vi test được giao. Giữ6A cho đến khi3–7 thật sự xong.


## 6B-3 — hệ 2 merchant: cơ sở, bậc nghề và kết toán quý (03-12-2026)

### Phạm vi và điểm tiếp nối

Lát này hoàn tất hệ 2 rồi dừng trước hệ 3, theo quyền chia nhỏ khối lượng trong brief. KHÔNG tuyên bố hoàn tất toàn 6B hay nhóm(a). Baseline193 và các lịch sử phía trên giữ nguyên. Những câu lịch sử cuối 6B-2 nói Thương đang bậc0/cơ sở chưa có được thay thế về **trạng thái hiện tại** bởi mục này, không bị xóa khỏi lịch sử.

Trong lúc chuẩn bị đã phát hiện main có merchant-quarter.js của lượt6B-2 (2c2fb994732afd8a6203174735808d3851c90aa3), nên không ghi đè baseline cũ. Chủ game xác nhận6B-2 đã dừng và chọn phạm vi A: cho phép sáu cơ sở merchant cùng phụ thuộc gates trong6B-3; vẫn không làm nhà đất, shop vật phẩm, Tú Bà/Đạo tặc hoặc nhóm b/c/d khác. Mã tiếp tục từ main mới nhất, giữ API/oracle và phiên chợ đã chuyển ở6B-2.

Production đã kiểm: https://hong-tran-ky.web.app/ . Nguồn gốc chỉ đọc: https://bach-the-phu-sinh.violettt5504.workers.dev/ ; inline-8=document.scripts[12],1160740 ký tự, dòng tính từ đầu script. Không sửa gốc; telemetry khi mở được để nguyên.

### Nguồn verbatim và adapter rebuild

| Phần | Nguồn inline-8 | Đã nối trong runtime |
|---|---|---|
| Sáu cơ sở, ba tuyến, giá khai trương/khai tuyến, gates | L2085–2110 | Sạp/Cửa Hiệu/Thương Quán/Thương Đoàn/Tiền Trang/Tổng Hội; opening bảng×10/×15. Giá trị tài sản/thanh lý vẫn theo bảng gốc, không nhân theo vốn mở. |
| Schema merchant, metadata kho, quotes | L2116–2126; port6B-2 được giữ | Ba hàng kho đời; stockCost/stockBought/stockAges và alias sauJSONload. Không tạo ngô/khoai thành tài sản kho đời: chúng chỉ thuộc phiên mẫu5hàng gốc. |
| Tài sản ròng, tích lũy chuyến, gates và lời diễn giải | L6264–6300 | Có cơ sở/tuyến/caravan, nợ thương hội và nợ thuế; không suy diễn rank theo tiền đơn lẻ. |
| Hệ số thế sự riêng hàng/cơ sở; thuế lãi | L6301–6359 | Quotes theo hàng; tax2%, từ5000:3%, từ50000:5%; chỉ lãi dương, không đánh trùng doanh thu. |
| Mở/nhượng cơ sở, khai tuyến | L6360–6390 | Gates rank/AP/tiền; thanh lý65%giá bảng, không phải65%vốn khai trương. |
| Mua/bán kho | L6391–6417 | Mua theo unit10; chỉ bán khi stockBought<lifetimeTurns; revenue có hệ số .92+RNG*.16, trả doanh số trừ thuế và giữ lỗ thực. |
| Công phụ, vay/trả | L6418–6441 | Pay160/190/130+floor(int*.8); vay5000, chặn khi debt>=200000; trả tối đa5000/tiền/nợ. |
| Vận hành quý | L6442–6486 | Quotes/drift, tuổi hàng, hao gạo và giảm vốn tương ứng; gross/upkeep, thuế lãi, trust/badQuarters/debt/crisis theo thân gốc. |
| Khế ước và khủng hoảng | L6487–6568 | Ba khế ước, ba cách thực hiện; ba cách giải khủng hoảng. Công thức/xác suất/log port từ nguồn, không bịa hậu quả chờ nhiều năm. |
| Thăng bậc Thương | L6631–6641 | reqInt/reqFam và merchantMeetsGate; tiêu1AP kể cả chưa đạt, hap+7 khi đỗ. |
| Phiên chợ/auto/thu nhập nền | L6054–6141; CAREER_TRACKS đã có trong dynasty-data; nextTurn L12547–12583 | Giữ phiên3ngày và auto từ6B-2; vốn nay theo pay **bậc thực**, không còn hardcode175. Lương Thương [175,750,2500,7500,19000,47500]/quý. |
| Môn bài trong ngân sách hộ | L6315–6318; householdQuarterEstimate L9409 và lân cận | License cộng theo cơ sở rồi nhân1.3 khi tăng thuế/.8 mất mùa; không tạo thuế nhà đất mới. |

Trích nguyên văn từ nguồn để đối chiếu (tên state/rank trong trích dẫn là của gốc, không phải schema rebuild):

```js
  function merchantMeetsGate(index){
    const g=merchantGate(index);
    return !!g&&g.worth>=g.required.wealth&&g.trips>=g.required.trips&&
      g.businesses>=g.required.businesses&&g.routes>=g.required.routes&&
      (!g.required.caravan||g.caravan)&&(!g.required.clearTaxes||g.taxDebt===0)&&
      state.merchant.debt===0;
  }
  function merchantTaxRate(profit){
    return profit>=50000?.05:profit>=5000?.03:.02;
  }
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
```

**REBUILD được ghi nhãn rõ:** state/log/RNG truyền tường minh; career merchant ánh xạ thuong, rank lưu tại merchant.rank; UI thẻ/nút thay mgOpen/modal gốc; phiên chợ và mô tả quyết định được lưu dưới dạng dữ liệu, callback được dựng lại khi tải. Các công thức/điều kiện/log đã port không đồng nghĩa toàn UI hay hàng đợi gốc verbatim. Quyết định hợp đồng tiêuAP khi mở, tải lại/giải quyết không tiêuAP lần hai; khủng hoảng/phiên đang chơi chặn nút qua kỳ và hành động panel khác. Thứ tự toàn engine vẫn chưa parity cho tới hệ7.

Giữ schema3,clockVersion1,merchant.quarterVersion2 và tất cả khóa localStorage. Không hồi tố lãi hay suy diễn thành tích thăng bậc cho save cũ; thêm rank mặc định0 nếu thiếu. Alias kho/lợi nhuận/thuế được re-link sauJSONload. Migration vốn kế hoạch năm, timestamp kho cũ và guard lastSettledTurn của6B-2 được giữ, không thanh toán bù quá khứ. Không đổi quy tắc cloud merge trong lát này.

### Commit và deploy

| Phần | Commit |
|---|---|
| Merchant cơ sở/gates/quyết định | https://github.com/wiisaymem/bach-the-phu-sinh/commit/42f7fad5e8fde8bbbfb6f9c5bd62e70da5506f22 |
| Lương bậc và nối môn bài | https://github.com/wiisaymem/bach-the-phu-sinh/commit/530e5822e40936e16c76ac2286fe717c0e628db8 |
| Systems/UI | https://github.com/wiisaymem/bach-the-phu-sinh/commit/e1b8bb1e0f244781c884f91d99f074f87b38c790 ; https://github.com/wiisaymem/bach-the-phu-sinh/commit/cbf61179d6be9be71aa644ca3538dd8ecc88510d |
| Engine guard | https://github.com/wiisaymem/bach-the-phu-sinh/commit/235a743d28d7f8bd5a43419afc7371b8178fd758 |
| Main guard/cảnh báo | https://github.com/wiisaymem/bach-the-phu-sinh/commit/b98bee661fa6cc1932f2c66afbfb12bc8fa5e1b1 |
| Sửa alias môn bài tìm thấy khi QA thật | https://github.com/wiisaymem/bach-the-phu-sinh/commit/6393720f50b1dc7082e86bd6e46bd24bee0a1b7b |
| Oracle mở rộng9306 | https://github.com/wiisaymem/bach-the-phu-sinh/commit/5679861bc35c0f27e1805403c4da2c619b8d32f7 |

Hosting#54/#55 đã thành công; #56(commit5679861) Success,1m22s: https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47107911625 . Có warning actionNode20 bị runner épNode24; không phải deploy thất bại. Production đã đọc và chạy mô đun sau deploy, không chỉ kiểm editor.

### Oracle và QA thực sau deploy

Trước sửa engine: world2268/0,economy85074/0. Candidate rebase giữ merchant cũ2088/0, mở rộng9223/0; sau tìm lỗi alias thuế thêm kiểm tích hợp lên9306. **Bản production cuối: world2268/0,economy85074/0,merchant2088/0,merchant-extended9306/0.** Không sửa hai oracle nền để hợp thức hóa.

Chạy thủ công (không import oracle vào luồng chơi):

```js
import('./js/world-quarter-tests.js').then(m=>m.runWorldQuarterTests());
import('./js/economy-quarter-tests.js').then(m=>m.runEconomyQuarterTests());
import('./js/merchant-quarter-tests.js').then(m=>m.runMerchantQuarterTests());
import('./js/merchant-extended-tests.js').then(m=>m.runMerchantQuarterTests());
```

Oracle mở rộng đóng băng thân quarter/action gốc cho nhiều phase/RNG/kho/giá vốn/tiền/trust/nợ/cơ sở; kiểm gates1–5, pay6bậc, môn bài theo pha, hợp đồng lưu/tải và3nhánh crisis. Đây là **synthetic**, không ghi local/cloud, không thay cho đường chơi UI thực. Các bậc3–5, sáu cơ sở đầy đủ và khủng hoảng chưa được chơi hết bằng UI trong đời QA này.

| QA đời Phạm QA Merchant Ba | Bằng chứng thực |
|---|---|
| Biên đồng hồ/AP | 14/turn56/step0/AP1 →14/58/step2/AP1 →15/60/step0/AP2. Chỉ click UI, không bơm state/RNG. |
| Mua→giữ→bán | Quý60 mua10gạo/vốn200, tiền704→504, AP0; bán cùng quý disabled. Quý62 giữ2, quote23; bán thu239, lãi39−tax1=net38, tiền742→980. |
| Chuyến thủ công/save | Phiên3ngày vốn263,1AP. Mua gạo index0, chuyểnKinhthành, lưu/tải ngày1; next disabled. Hoàn tất cùngturn62, cash1014,pct1%,net3,tax0, tiền980→983; APkhông trừ thêm. |
| Bậc1 | Tuổi24/96,int40.1,fame29,2phiênlãi>=5%; xét gates lên Chủ Cửa Hiệu Phố Huyện. Không tự nâng theo tiền. |
| Khế ước | Mở guild AP1→0, next disabled; tải lại descriptor rồi chọn thận trọng585. Lãi975−tax20=955, tiền7589→8544; APvẫn0, dialog xóa/next mở. |
| Cơ sở | Tuổi29/116 mở Sạp Chợ20000, tiền23804→3804; quý118 gross185/upkeep90/net95. |
| Lỗi tìm và sửa | Quý118 môn bài0 do adapter household chỉ kiểm career thuong. Sửa6393720; freshproduction quý120 đã thu business30,head14,taxPaid44; gross193/upkeep90/net103. Oracle tích hợp thêm để bắt hồi quy. |
| Bậc2/phase tax | Tuổi36/144 đạt Chủ Thương Đoàn Vận Tải,8phiên/5thànhcông,SạpChợ, tiền32232. Môn bài39 khi tăngthuế;30 ở pha thường;24 ở mấtmùa được quan sát sau đó. |
| Local/cloud | Save/load giữa phiên và hợp đồng giữ dữ liệu/AP. Checkpoint cloud144: chơi UI lênlocal146 rồi sync, hộp xung đột xuất hiện; chọn Dùng nhân vật cloud khôi phục144/bậc2/SạpChợ/32232. Đây là round-trip qua UI thật, không phải suy ra từ nhãn. Không tuyên bố đã đọc trực tiếp document provider. Cuối đời Save/Sync thành công, local380. |
| Kết đời/BXH | 95/380, Bách Niên Trường Thọ,HP57.8,tiền635603,bậc2,8phiên/5thànhcông; paidTaxes12174,profitTax633. Archive95/trips8/profit387. BXH thực hiển thị Phạm QA Merchant Ba ·17436điểm ·năm92. |
|390px/chat/ảnh | iframe production390×600 (không giả lập native); inner390,client375,scroll375; không tràn ngang trong vùng kiểm. Popup chat mở, ô rỗng, không gửi. Ảnh merchantbậc2,chat,hồi kết95,BXH đã lưu task và nhìn lại; không đưa ảnh lên repo. |
| Lỗi quan sát | error/unhandledrejection=[] trong đoạn gameplay quan sát; không tuyên bố mọi nhánh/initialnetwork/console toàn game đều không lỗi. Có xử lý elite event qua UI cũ; không dùng đó để nhận nhịp elite đã parity. |

### Khác biệt bắt buộc và checklist tiếp theo

- UI, bộ lưu quyết định, mapping career/rank/log là rebuild; số liệu/thân hàm được đối chiếu theo nguồn trên. Giữ logchung200, logmerchant35; chưa quyết định200/120 thay hệ7.
- Nuôi gia đình vẫn thuộc lifecycle dùng chung chưa chuyển, không được nhận đã đúngquý nhờ merchant. Các công thức merchant đã đọc không gắn upkeep gia đình riêng vào merchantQuarter; hệ3 phải nối familyQuarterlyUpkeep/maternity/relativeDeath đúng điểm.
- Không tạo tài sản ngoài merchant. Nhà đất/thuế nhà/các nhóm b/c/d không được làm. Không nâng FirebaseSpark/đổiRules/config/tạoaccount/gửichat.
- Hệ2 khép kín trong lát này; **không để một hệ3 sửa dở**. Không gỡ cảnh báo toànsettlement rebuild hoặc gắn nhãn6Bhoàn tất.

3. **Gia đình/thai sản — chưa chuyển:** conception, sinh sau3quý, nghỉthai và ảnh hưởnglương, tuổi con/thânnhân; tích hợp tang thânnhân đãport, QA phối/người con/sinh thêm/nghỉ/tang.
4. **Khoa cử/quan trường — chưa chuyển:** nowMonths/chờ12tháng,lịchthi,côngvụ,thăngchức,khảohạch/đìnhchức; lương nền/thâmniên quý từ6B-2 không thay nghiệm thu toàn hệ.
5. **Chính biến — chưa chuyển:** realmQuarter,phe,tuyến vàelite đúng quý; QA chạm tuyến.
6. **Y/Nông/Nghệ — chưa chuyển:** progress/rank/mùavụ/tôđất/thuhoạch/thu nhậpchuyênngành, tiêu thụsoil/stability; bậcThương đã được nối trong hệ2 nên không còn đợi hệ6. Nông/Nghệ vẫn phải nối đúng nguồn, mỗi nghềQA một đời thăngbậc.
7. **Hàng đợi — chưa chuyển:** tang→nhânquả→nợ→giamôn→chínhbiến→nghề→random, rủiro/kỳngộ/sựkiệntuổi đúng điểm; chỉnh thứ tự tổng đang world→income→annualSystems(năm)→merchant→budget→growth, xét log200/120 rồi chạytoànoracle.

Lát tiếp theo bắt đầu hệ3 trên main hiện tại; trước chạmengine và sau từnghệ chạy lại world/economy cùng haioraclemerchant. Chỉ nâng nhãn6B hoàn tất sau khi3–7 thực sự được chuyển và QA, không dùng sự tồn tại module làm bằng chứng parity toàn game.


## 6B-4 — hệ 3 gia đình/thai sản: mã chờ QA production (03-12-2026)

**Đã kiểm trên nhánh; CHƯA chứng nhận deploy/QA. Hệ4–7 chưa chuyển.** Giữ nhãn6A và cảnh báo settlement chưa parity.

### Nguồn và phần verbatim

Nguồn chỉ đọc: https://bach-the-phu-sinh.violettt5504.workers.dev/ , inline-8 (dòng từ đầu script), đọc03-12-2026. Thân hàm nguồn nằm trong family-quarter.js với adapter rõ ràng, không gọi annualSystems bốn lần.

| Năng lực | Nguồn inline-8 | Giữ nguyên |
|---|---|---|
| Nuôi/cấp dưỡng | L7389–7392,7399–7411; familyAdvanceQuarter L7593–7621 | Chính phối130/quý; tiểu phòng upkeep hoặc140; con<18:85+min(14,tuổi)*6; ở rể80%; con xa90+min(14,tuổi)*4. Arrears, trả nợ15% tiền còn, bond/gia hòa/tín nhiệm nguyên thân hàm. |
| Thụ thai | familyConceptionChance/haveChild L7517–7555 | Mẹ18–44;.17/.15/.115/.07/.025 theo ngưỡng25/30/35/40; HP nữ và fertility1/.35/0; một draw/hành động, không annualize; dueTurn=lifetimeTurns+3. |
| Sinh | L7622–7656; CHILD_NAMES L9655–9659; childStats L7412–7441 | Đúng quý đến hạn;2% song thai; họ/đích-thứ,chỉ số/bond/custody,lời log nguồn. |
| Thai sản | maternityStatus L7558–7578; nextTurn L12535–12537,12570–12575 | dueTurn−1 tới trước dueTurn+3 (4quý), pending sau sinh; si/nong60%,y/nghe0%,Thương không áp dụng; y quán vẫn thu riêng; quan không cộng thâm niên khi nghỉ. |
| Thuê người chăm ruộng | nextTurn L12605–12613 | max(120,ceil(120+(land+rented)*18+fields.length*25)); thiếu thành nợ điền trang. |
| Tuổi thân nhân | nextTurn L12508–12524; childAdvanceYear L7448–7463; familyKinYear L9515–9518 | Loop quý nhưng tuổi nguyên chỉ tăng ranh năm, KHÔNG +1tuổi/quý. Chỉ số con theo tuổi/chăm sóc nguồn. |
| Tử vong/tang | mortalityChance/familyMortalityQuarter L9506–9550; relativeDeath L9487–9505 port6B-2; resolveFuneral L9551–9570 | Xét mỗi quý,hệ số dịch/chiến/thiếu dưỡng; dọn người chết/thai của mẹ chết; tang theo tầng,thiếu vào funeralDebt; ba lễ extra0/base/3base. |
| Phụ thuộc | createKin L9313–9342; fertilityProfile L9757–9777; fertilityFor L9791–9794; fertilityFactor L9801 | Bảng tên/hồ sơ normal/low/blocked và điều kiện nguồn. Chưa mở khám/điều trị/nhận nuôi7C. |

### Phần rebuild và khác biệt bắt buộc

- Context/RNG/log,M/F↔Nam/Nữ,thuong↔merchant,rootchildren↔family.children,spouse↔primary là adapter. ID/birthYear tương thích gia phả; guard mỗi lifetimeTurns.
- Hôn phối hiện có vẫn1600/tên đối tác rebuild/max2tiểu phòng; cầu tự giữ trần12con rebuild. Không port mai mối/ly hôn/ngự duyên/điều trị/nhận nuôi. Cờ royalCourt.releaseApproved không tồn tại nên bỏ riêng dòng đó, không thêm hệroyal.
- UI tang là rebuild,công thức/phí/log theo nguồn. Kế nghiệp ánh xạ cha/mẹ từ đời trước,không thu tang hồi tố.
- Farm chưa có rented/fields nên mặc định0; không bịa ruộng thuê/tài sản mới. Công và nghề mới ngoài phạm vi không thêm.
- family.quarterVersion=1 bắt buộc khi tải; save trước6B-4 từ chối an toàn,không đoán ngày thai. Giữ schema3,clockVersion1 và mọi khóa localStorage. Cloud compatibleSave kiểm validDynasty; không đổi Rules/config/Spark.
- Tám familyevent và hậu quả vẫn rebuild; nhịp/hàng đợi thuộc hệ7, không nhận đã parity. Tổng thứ tự tạm world→familyYear(năm)→income(maternity)→delegate→annualSystems(phần còn lại,năm)→merchant→familyQuarter→budget→mortality→growth. Thứ tự tổng/log200vs120 còn hệ7.

### Kiểm trước deploy

- Baseline production trước engine: world2268,economy85074,merchant2088,merchantExtended9306,failed0.
- Đọc lại12tệp nhánh exact. Sandbox chạy nội dung nhánh: bốn bộ trên failed0; family-quarter-tests8677/0. Đây là fixture biên/kỳ vọng, KHÔNG differential oracle độc lập toàn nguồn gia đình, KHÔNG QA production.
- Engine fixture14/56/step0/AP1→14/58/step2/AP1→15/60/AP2;validDynasty=true tới19. Sandbox không ghi local/cloud/livecharacter.
- ProductionQA/screenshot/cloudroundtrip/BXH/chat/390px/bốnoracle sau deploy: **chờ thực hiện**, bổ sung riêng sau deploy.

### Còn lại

4. Khoa cử/quan trường:nowMonths/chờ12tháng,lịchthi,côngvụ,thăngchức,khảohạch/đìnhchức;QA đỗ/nhậnchức/thăngchức/khảohạch.
5. Chính biến:realm/rebellion/phe/elite theo quý;QA chạm tuyến/elite.
6. Y/Nông/Nghệ:progress/rank/mùavụ/tôđất/thuhoạch/thu nhậpchuyênngành/soil/stability;mỗi nghề một đời thăngbậc.
7. Hàng đợi:tang→nhânquả→nợ→giamôn→chínhbiến→nghề→random;rủiro/kỳngộ/tuổi đúng điểm;chỉnhthứtựtổng/log200vs120,chạytoànoracle. Chỉ sau3–7QA mới nâng6Bhoàntất.


## 6B-4 — nghiệm thu production hệ 3 (03-12-2026, 20:53 ICT)

**Mục này thay trạng thái chờ QA ở mục trước: hoàn thành phạm vi chuyển nhịp hệ3; dừng trọn lát trước hệ4. KHÔNG hoàn thành toàn6B.** Hệ4–7 vẫn là checklist kế tiếp, không có mã dở dang của những hệ đó trong lát này.

### Commit / deploy / oracle

- PR https://github.com/wiisaymem/bach-the-phu-sinh/pull/1 squash thành **8da5d059077335539b252f508887ecf5885f93f7**. Firebase Hosting main#58 thành công: https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47117096447 . Production https://hong-tran-ky.web.app/ tải main.js?v=6b4-family.
- Trước sửa engine và sau deploy: world2268/0failed;economy85074/0;merchant2088/0;merchantExtended9306/0. Hai tệp merchant đều export runMerchantQuarterTests. Bộ mới family-quarter-tests8677/0. Không đổi oracle cũ để làm đẹp kết quả.
- Fixtures gia đình kiểm biên tuổi/HP/fertility/RNG/AP,thai3quý,leave4quý,tuổi năm,idempotence/JSON,nuôi/arrears,hai lần sinh,tang6tầng/ba lựa chọn/nợ,lương nghỉ và yquán,thuê chăm ruộng. Đây là expected-value fixtures, không tự nhận là differential oracle độc lập toàn nguồn.

### Hai đời QA bằng UI thật

Không bơm state,không sửa RNG/localStorage để ép nhánh. Đọc riêng save game để đối chiếu; click UI cho mọi hoạt động. Ba ứng viên nữ ngẫu nhiên ở tuổi4 được bỏ qua qua Đời mới trước khi chọn đời nam; không dùng ứng viên đó làm bằng chứng một đời QA.

| Kiểm | Bùi QA Gia Mon Bon — Nữ,Nông,Bần hèn | Phạm QA Gia Mon Nam — Nam,Nông,Mồ côi |
|---|---|---|
| Clock/AP |14/56/step0/AP1→14/58/step2/AP1→15/60/step0/AP2| Cùng ba mốc, còn kiểm15/62/AP2 |
| Hôn phối/con | Kết duyên Tạ Minh An tại74;thụ thai76,due79;UI78 chưacon,80 có Bùi Tử Hiên;thụ thai84,due87;88 có thêm Bùi Hoài Nam | Cưới Lâm Ngọc Lan tại72;thụ thai74,due77;76 chưacon,78 có Phạm Gia Bảo0tuổi |
| Thai sản |78–trước82 và86–trước90;log bắt đầu/thuê chăm ruộng120mỗiquý;return82/90,pending đã dọn | Vợ có thai nhưng nam không nghỉ;UI76/78 Không trong kỳ nghỉ,không tạo leavepending |
| Local | Save/load78 giữ thai/AP/quý;80giữcon;116giữtang/lịch sử/nợ,không thu lại | Save/load78 giữ con0tuổi/AP/quý |
| Cloud | Hai tab tạo nhánh thật: local88/cloud90,chọn Dùng nhân vật cloud→lifetimeTurns90,hai con và pendingrỗng. Sau đó giữcheckpoint116,cuối380 | Sync78 giữ78 và vợ/con;cuối đời Save/Sync380 thành công. Không nhận đời nam đã lặp lại phép cloudrollback hai tab |
| Tử vong/tang | Mẹ53tuổi/quý115,base224,paid0/owed224;quý116nợ226 do ceil(debt*.008) của budget,không phải thu trùng. Chọn Giản dị0,AP/quýkhông đổi,nextmở. Về sau con10tuổi/quý127base154;cha76/quý191base224đãtrả;phối70/quý282base280;player95base350 | Không tự sinh cha mẹ còn sống cho Mồ côi. Phối51tuổi/quý205base200đãtrả;player95base250. Tầng khác kiểm bằng fixture,không nói đã UI đủ6tầng |
| Hồi kết |95/380,HP89.4,tiền6774,Bách Niên Trường Thọ;archivehợp lệ,1con sống |95/380,HP83.3,tiền39536,cùngending,1con sống |
| BXH | Saucùng hiển thị12671điểm,năm92,hạng11 tại thời điểm đọc |13799điểm,năm92,hạng8 tại thời điểm đọc |
| Chat/390px |Popup mở,ôtrống,khônggửi;iframe sameorigin390×620,inner390/client375/scroll375/body375;giamôn/BXH khôngtràn |Popup mở/đóng,ôtrống,khônggửi;iframe390×620,client=scroll375;hồikết/BXH khôngtràn |

- 390px là iframe thật tải production cùng origin, **không phải** chứng nhận native iOS/Android. Ảnh crop thực từ trang; đã nhìn lại ảnh thai/hai con/tang/chat/gia môn390/hồi kết nam nữ/BXH, không đưa ảnh lên repo.
- error/unhandledrejection=[] trong vùng gameplay quan sát của hai đời và các đoạn iframe. Không nhận đã kiểm mọi console/network/nhánh. Lỗi selector/cú pháp ở công cụ QA đã sửa tại công cụ, không phải game crash.
- Thử hai tab/iframe gây xung đột revision cloud đúng dự kiến; chọn nhánh qua UI,không lách merge. Cuối mỗi đời đã Save/Sync thành công; BXH có cả hai nhân vật. Không gửi tin chat/không tạo tài khoản mới.

### Phần còn lại giữ nguyên phạm vi

Các khác biệt rebuild/nguồn dòng ở mục trước vẫn áp dụng: hôn phối1600/tên/cap,adapter/UI/kế nghiệp;không mở7Cđiều trị/nhậnnuôi/royal/tài sảnmới. Tám familyevent và hậuquả còn rebuild,nhịp thuộc hệ7;totalorder vàlog200 còn chưa parity. Nhãn6A/cảnh báo không bị nâng thành6Bhoàn tất.

4. Khoa cử/quan trường: chờ12tháng,lịchthi,côngvụ/thăngchức/khảohạch/đìnhchức và QA toàn hệ.
5. Chính biến: tiến độ/phe/elite theo quý và QA chạm tuyến.
6. Y/Nông/Nghệ: progress/rank/mùavụ/tô/thuhoạch/thu nhậpchuyênngành,soil/stability; mỗi nghề một đời thăngbậc.
7. Priorityqueue/tang→nhânquả→nợ→giamôn→chínhbiến→nghề→random;rủiro/kỳngộ/tuổi đúng điểm;thứtựtổng/log120vs200;rerun4oracle.

Không sửa gốc,FirebaseRules/config/Spark,khóa localStorage hay repo/project;không mua/gửi chat/tạoaccount. Đây là bàn giao hệ3 hoàn chỉnh trong phạm vi nhịp yêu cầu, không phải bàn giao hệ4–7.


## 6B-5 — hệ 4 khoa cử/quan trường: mã chờ QA production (03-12-2026)

**Chưa nghiệm thu production. Không hoàn thành toàn6B; hệ5–7 chưa chuyển.** Nhánh boba/6b5-office-quarter. Các kết quả dưới đây là sandbox, không phải đời chơi thật.

### Nguồn và phần verbatim

Nguồn chỉ đọc: https://bach-the-phu-sinh.violettt5504.workers.dev/ , inline-8 (script chứa examAllowed, dòng từ đầu script).

| Phần | Dòng/hàm gốc | Chuyển nhịp |
|---|---|---|
| Lịch thi/chờ |4618–4656 examAllowed0;4660 nowMonths;5422 waitMonths| Bỏ hạn rebuild mỗi năm một kỳ; Hội sau đủ12tháng từ Cử Nhân, Đình sau đủ12tháng từ Hội; mốc tháng age*12+stepInYear*3, không làm tròn year. |
| Phí/thi auto |4559–4579 examCost;5456–5485 runExam(auto);5539–5555 finishQuiz;5630–5654 autoPuzzle/finishHoi;5707–5736 autoVanSach/finishHuong;5846–5878 autoNoiTu/finishDinh;5997–6025 finishVo| Công thức điểm, thưởng, ngưỡng/log nguồn; có võ cử auto. Hương9/Hội5/Đình tổng điểm thay ngưỡng trí90/95 rebuild. |
| Học bổng/nợ học |4662–4670 siTu;4758–4776 siTuQuarter/PayDeduct/Pen|300/quý trong4quý; trợ cấp điện thí/phíĐình miễn đúng điều kiện; khấu trừ30%bổng nếu có nợ. Không thêm tài sản/nghề ngoài phạm vi; UI vay/mưu sinh mở rộng chưa có. |
| Bổ nhiệm |10506–10535| Văn từ Cử Nhân, Võ từ Võ Cử Nhân; phẩm theo kết quả thi, thâm niên reset và tối thiểu công/tín/võ theo nguồn. |
| Công vụ |247–618 dữ liệu216;10472–10504 styles/effects;10582–10655 cost/rate/outcome;10667–10698 chọncase|3lượt miễnAP/nửa năm, tag floor(lifetimeTurns/2), xem3119–3139; history100. 4lựa chọn/case cùngphẩm/path hoặc chung, ưu tiên chưa gặp. Công thức/ngưỡng/log verbatim, không dùng3nút tăngchỉsố chắcchắn cũ. |
| Thăng phẩm/khảo khóa |6655–6687|1AP kể cả chưa đạt; chance clamp(.50+trust*.003+integrity*.001-scandals*.045,.15,.95). Đỗ rank++,tenure0,trust+2,hap+8; trượt trust−1. |
| Lương/giám sát/đình chức/hưu |12547–12565;10569–10577| Tái dùng economy-quarter đã port6B-2/4: quý, hưu20%, đìnhchức0; tenure khi không nghỉthai; hạn giảmquý; scandals>=4 xét9%/quý, trust−6, đìnhchức>=2quý. Bỏ annual duty penalty/reset, không cộng lương lần2. |

Trích nguyên văn nguồn:

    const DUTIES_PER_HALF_YEAR = 3;
    function nowMonths() { return state.age * 12 + state.stepInYear * 3; }
    function waitMonths(at) { return Number.isFinite(at) ? Math.max(0, 12 - (nowMonths() - at)) : 0; }

### Adapter REBUILD và giới hạn

- Context/RNG/log sink, Proxy eduLevel/khoaScore/officePath/rankIdx sang edu/office; descriptor office.event JSON; UI kết quả/nút là rebuild. Fixture không sửa nhân vật sống/local/cloud.
- Chỉ đường thi **Để số phận định đoạt**. Thi thủ công, cướp đường siTuRoad4778–4810, mưu sinh/sự kiện sĩ tử mở rộng, minigame thực hành sau công vụ/hậu vận riêng chưa port. Không tự cấp thưởng thực hành, không nhận216case là đã đủ mọi minigame/hậu vận quan trường.
- quarterVersion1 bắt buộc edu/office; giữ schema3/clockVersion1/khóa localStorage. Save trước lát này từ chối an toàn, không đoán mốcđỗ; cloud/local cùng validDynasty. Cache imports đổi, Firebase config/Rules/Spark không đổi.
- Tổng thứ tự vẫn tạm world→siTu→familyYear(năm)→income/maternity→delegate→annualSystems(còn lại,năm)→merchant→familyQuarter→budget→mortality→growth. Familyevent/chínhbiến/nghề/random và log200 còn hệ7.

### Kiểm trước deploy

- Baseline production trước engine: world2268,economy85074,merchant2088,merchantExtended9306,family8677; failed0.
- Candidate sandbox: năm bộ trên failed0; **office-quarter-tests40779/0**. Expected boundaries và differential216data/case4lựa chọn theo paths,RNG/tiền, stats/history/log; quota0AP/JSON/cooldown12tháng/phí/auto/bổnhiệm/thăngphẩm/lương/đìnhchức/hưu/malformedsave. Không sửa oracle cũ để hợp thức hóa.
- UI mẫu iframe390px: scrollWidth=clientWidth371 (trừthanhcuộn), duty mở khiAP0, promote khóa. **Không phải QAproduction**.
- Trạng thái trước deploy; kết quả production thực tế được bổ sung ở mục dưới (2026-12-03).

### Còn lại

4. QAproduction nhịpquantrường; giữ công khai khoảngtrốngthi/thựchành/cướpđường ở trên, không nhậnfullparity vì module tồn tại.
5. Chínhbiến:realm/phe/tiếnđộtuyến/elite quý; QAđờichạmtuyến.
6. Y/Nông/Nghệ:progress/rank/mùa/tô/thuhoạch/thu nhậpchuyênngành,soil/stability;mỗi nghề mộtđờithăngbậc. Không mở tài sảnngoài phạmvi.
7. Priority/tang→nhânquả→nợ→giamôn→chínhbiến→nghề→random;8familyevent,rủiro/kỳngộ/tuổi đúngđiểm;thứtựtổng/log120vs200;rerun5oracle. Chỉ sau4–7vàQA mới nâng6Bhoàntất/gỡcảnhbáo nếu đúngthựctrạng.

## 6B-5 / hệ 4 — bằng chứng production ngày 2026-12-03 (ICT)

**Phạm vi nghiệm thử: lõi kết toán quý quan trường và đường thi tự động. Không tuyên bố hệ 4 full parity, không tuyên bố 6B hoàn tất. Hệ 5–7 chưa thi công trong lát cắt này.**

- Main squash commit: [a50b2008c77fe59b0e950c8a2ed73f2b77572080](https://github.com/wiisaymem/bach-the-phu-sinh/commit/a50b2008c77fe59b0e950c8a2ed73f2b77572080), PR #2 đã merged.
- Firebase Hosting run #60 [47130181054](https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47130181054): Success. Production https://hong-tran-ky.web.app/ tải main.js?v=6b5-office. Không đổi Rules/config/plan Firebase.
- Chạy native ES modules trên production sau deploy: world-quarter-tests **2268/0**, economy-quarter-tests **85074/0**, merchant-quarter-tests **2088/0**, merchant-extended-tests **9306/0**, family-quarter-tests **8677/0**, office-quarter-tests **40779/0** (tested/failed). Năm oracle cũ không chỉnh để hợp thức hoá kết quả. Baseline trước engine cũng đạt năm bộ cũ; xem mục trên.

### Đời UI thật: Bùi QA Quan Lo Sau

Không gán state/RNG để tạo kết quả; thao tác các nút UI, đọc snapshot để đối chiếu. Đời nữ/mồ côi, bắt đầu 4 tuổi.

- Clock: tuổi14/lifetimeTurns56/step0/AP1 → tuổi14/58/step2/AP1 → tuổi15/60/step0/AP2.
- Khảo Hạch đỗ đầu tuổi19, turn78; Hương Cử Nhân tuổi20, turn80 (cuAt240 tháng); Hội Nguyên tuổi29, turn118 (hoiAt354 tháng); Đình Trạng Nguyên tuổi30, turn122. Phí Hội4500 đã khóa nút khi thiếu tiền, phải chép sách dành tiền; không bỏ phí/chờ. Hội→Đình chờ tới turn122 đủ12 tháng. Khoảng Hương→Hội dài vì thiếu tiền, không phải lỗi cooldown.
- Nhận chức Văn quan Ngũ Phẩm Lang Trung; công vụ 0 ĐHĐ, hạn3/nửa năm; lịch sử ghi thành công/thất bại. Sau các lần tấu chưa được duyệt, tuổi32 vinh thăng Tứ Phẩm Tri Phủ sau khảo khóa công tích.
- Chọn các phương án tham nhũng có sẵn để kiểm tra nhánh xấu. Log tuổi36: “⚠️ Ngự sử điều tra tai tiếng, đình chức hai quý và trừ Triều Tín.” Tại tuổi37/turn148 còn1 quý đình chức; bổng UI0/quý; tai tiếng42. Không ép xác suất.
- Local save/load tại tuổi30/turn122/AP1: công vụ pending oq-van-5-7, phẩm4 và toàn bộ snapshot đối chiếu không đổi sau tải.
- Cloud: sau nút Lưu/Đồng bộ, đọc record saves của đúng tài khoản QA đang đăng nhập bằng Firebase SDK: local/cloud cùng lifeId, lifetimeTurns **148/148**, rank **5/5**, revision194. Không đưa UID/token/nội dung tài khoản vào tài liệu.
- BXH tải16 dòng hiện hữu. Chỉ kiểm tra đọc BXH; đời này chưa chết nên chưa có bản ghi BXH mới, không suy diễn đã publish đời.
- Chat popup mở/đóng, ô nhập trống; không gửi tin.
- Trang production thật được tải trong viewport iframe rộng390px: innerWidth390, clientWidth375, scrollWidth375 (15px thanh cuộn), không tràn ngang. Không phải thiết bị vật lý. Ảnh chụp viewport390, popup chat và bảng Trạng Nguyên/Tứ Phẩm/đình chức đã lưu trong kết quả QA.
- Listener lỗi JS/unhandled rejection trong vùng quan sát: qaErrors=[]; không khẳng định đã kiểm tra mọi lỗi ngoài vùng quan sát.
- Save cũ6B-4 bị từ chối an toàn về màn nhập thế. Không đổi tên khóa localStorage/schema3/clockVersion1; yêu cầu quarterVersion cho edu/office.

### Khoảng trống còn nguyên, không che bằng nhãn hoàn tất

- Hệ4: thi thủ công/minigame, siTuRoad/cướp đường, công việc/sự kiện sĩ tử mở rộng, thực hành nghề quan và kết quả trễ chưa port. UI/descriptors/adapters là rebuild, không phải nguyên xi runtime bản gốc. Các công thức/lời/case được chép có bảng hàm/dòng ở mục trước.
- Hệ5: tiến độ tuyến chính biến/phe/elite theo quý và đời QA chạm tuyến còn thiếu.
- Hệ6: tiến trình/thăng bậc Y/Nông/Nghệ, mùa/tô/thu hoạch/thu nhập chuyên ngành, soil/stability và mỗi nghề một đời thăng bậc còn thiếu.
- Hệ7: hàng đợi ưu tiên/rủi ro/kỳ ngộ/tuổi, tám sự kiện gia đình, thứ tự tích hợp tổng, quyết định log200/120 và chạy lại năm oracle sau tích hợp còn thiếu.
- Giữ nhãn6A/cảnh báo các settlement còn rebuild. Không mở tài sản/hệ ngoài phạm vi, không sửa site gốc, không tạo tài khoản, không gửi chat.

## 6B-9 lần 2 — C, nghiệm thu 2026-12-04 ICT

C đã deploy tới 26f0afe8955e7aaef86e9e1a4f431b8cd0176e64; Firebase run #146 47239512150 Success. Entry main.js?v=6b9-c3. Không tuyên bố 6B hoàn tất: U theo chỉ dẫn mới phải làm trước D; D chưa thi công.

### Nguồn và phân loại
- VERBATIM bảng/hàm inline-8 (document.scripts[12], 1160740 ký tự): Y L622–672 và L10701–10821; Nông L1870–2002, L10162–10467; Nghệ L11618–11943; xét bậc L6644–6654/L6688–6715; thưởng thực hành L3371–3462; ủy thác thai sản Nông L12605–12613.
- REBUILD: context/RNG tường minh, alias bậc nghề, adapter UI và thông điệp iframe, dialog/practice dạng dữ liệu lưu được, validator local/cloud. Rút thu hoạch/tô đất khỏi annualSystems, kết toán farm/art trước merchant theo điểm nguồn. Tiêu thụ soil. Không thêm công thức stability không thấy ở nguồn C; trật tự realm/toàn hệ vẫn thuộc D.
- Hotfix medicalPractice reset biến global thành s.professions.practice; bind nút không dùng inline handler bị CSP chặn; iframe cho phép y/nghe bên cạnh van/vo. Thưởng thực hành không tăng thêm số bệnh nhân/buổi diễn.
- Khác biệt: tạm đóng thực hành giữ pending để tiếp tục thay vì bỏ lượt như callback gốc; chưa nhận kết quả thì không qua kỳ. Đây là rebuild chống bỏ dở/lặp thưởng, không đổi công thức thưởng.

### Production QA
- Baseline và sau C: world 2268/0; economy 85074/0; merchant-quarter 2088/0; merchant-extended 9306/0; family 8677/0; office-quarter 40779/0; office-manual dom:true 2295/0; politics-quarter 5378/0. Tổng 155865/0. Không thay assertions oracle cũ. Bộ C 13567/0 trên document sạch.
- Y: đời Lê QA C Y, UI/nguồn tự nhiên, 10 y án (5 cứu/5 hỏng), minigame thật 5 vòng và real postMessage; lên Lang Y tuổi16/turn66. Không gán stats/rank. Tải local giữ rank1/turn66; đồng bộ UI giữ mốc.
- Nghệ: Lý QA C Nghe, UI tự nhiên từ4 tuổi; 14/AP1/turn56,58 →15/AP2/60. Ca nghệ, 6/10 diễn thành công; chơi minigame thật qua DOM (không giả message/điểm), lên Nghệ Công tuổi16/turn66. Tải local hợp lệ. Sau chọn giữ nhánh QA local trong hộp xung đột, đọc SDK đúng record QA: cùng lifeId, local/cloud lifetimeTurns66/66, rank1/1, revision303.
- Nông: Trần QA C Nong, driver dùng engine/hành động tự nhiên, không gán stats/rank; lên Tá Điền Canh Tác tuổi15/turn62. saveGame/loadSavedGame hợp lệ, tải UI đúng; SDK local/cloud cùng lifeId, turn62/62, rank1/1, revision302.
- Khung iframe thật viewport390: scrollWidth375=clientWidth375 cả khi mở nghề; không tràn ngang trong vùng quan sát. Chat popup mở/đóng, không gửi tin. Công Danh có ảnh chân dung tải được. Không có đời QA khép trong lát này, nên chưa có bản ghi BXH mới để nghiệm thu chân dung mới trên bục. Ảnh bằng chứng được lưu trong task. Không nhận QA console cả phiên: chỉ vùng có listener quan sát không ghi lỗi.

### Còn lại bắt buộc
- U: kiểm toán toàn UI home/chơi; đối chiếu tab/ngữ cảnh bản gốc; dọn chữ dev vào thông tin bản dựng; không sửa engine; commit/deploy/8 oracle/đời14–15/save-cloud/390/ảnh trước-sau.
- D: nguyên điểm xét sau quý L12672+, tuổi/đặt tên/mai mối/tử vong/chương; tang→nhân quả→khủng hoảng Thương→hậu vận Nông→chuyện→gia môn và các hàng đợi kế; tám family events còn năm; tổng thứ tự tích hợp và log200/120. Không che khoảng trống bằng nhãn hoàn tất.

## 6B-9 lần 2 — U: giao diện theo ngữ cảnh (2026-12-04 ICT)

### Kiểm toán trước sửa
Nguồn: DOM production https://hong-tran-ky.web.app/ và main.js trước U. Bản kiểm kê dưới đây là ảnh chụp chữ của đời QA đang mở, gồm cả nhãn và trạng thái nút, không phải danh sách tính năng mới.

#### Trang chủ — nhãn/nội dung đang hiển thị
```text
✦ Hồng Trần Ký
TRĂM KIẾP NHÂN GIAN
Lưu
Tải lại
Sẵn sàng nhập thế. Có thể Tải lại để trở về bản lưu cũ.
✥
LUÂN HỒI ĐÀI · MỘT KHỞI ĐẦU MỚI
Hồng Trần
Ký

Một đời người, trăm ngã rẽ.
Xuất thân do trời định — lựa chọn ở trong tay.

Đặt tên riêng cho kiếp này
✦ Nhập thế khởi đầu
54 xuất thân
16 quê quán
300 biến cố

Mỗi kiếp đời được lưu trên thiết bị này.
Đăng nhập để nối tiếp hành trình trên thiết bị khác.

Dữ liệu tham chiếu từ game gốc theo quyền chủ sở hữu cung cấp.
Vòng 6A · Clock quý gốc (4/2 quý mỗi kỳ). Gia đình/thai sản đã kết toán quý (6B-4); lịch thi/công vụ đã chuyển nhịp quý (6B-5); thi thủ công/đường thi/thực hành quan đã nối nguồn (6B-7 A), bộ nối UI/save là rebuild; chính biến đã chuyển nhịp quý (6B-8 B); nghề khác và thứ tự hàng đợi còn chờ C–D; xem js/PARITY.md.
Hồng Trần Ký · Kết nối

Đăng nhập để nối tiếp hành trình trên thiết bị khác. Bảng Công Danh và trò chuyện chung ai cũng có thể xem. Đừng chia sẻ chuyện riêng tư.

Đã đồng bộ toàn bộ tiến trình · QA Hồng Trần Ký

Đồng bộ cloud Đăng xuất
Bảng Công Danh
Bảng Công Danh · Toàn cõi
Công Danh

Những kiếp người đã lưu danh.

Hoàn tất một kiếp đời để ghi tên lên bảng.

17 kiếp lưu danh

Dung nhan chưa lưu
2
Phạm QA Merchant Ba · QA Hồng Trần Ký
17.436 Công Danh
2
Bách Niên Trường Thọ · Năm 92
1
Lê QA B fixture · QA Hồng Trần Ký
23.727 Công Danh
1
Thắng Trận Mất Ngôi · Năm 65
Dung nhan chưa lưu
3
Hoàng QA Kinh Tế Quý Hai · QA Hồng Trần Ký
15.067 Công Danh
3
Bách Niên Trường Thọ · Năm 92

Hạng · Nhân vật / kết cục · Công Danh / năm

4
Phạm QA Kinh Tế Quý Một · QA Hồng Trần Ký
Bách Niên Trường Thọ
14.752 Công Danh
Năm 92
5
Đỗ QA Thương Quý Hai · QA Hồng Trần Ký
Bách Niên Trường Thọ
14.469 Công Danh
Năm 92
6
Trịnh QA Thương Quý Một · QA Hồng Trần Ký
Bách Niên Trường Thọ
14.271 Công Danh
Năm 92
7
Ngô QA Thọ Chín Lăm · QA Hồng Trần Ký
Bách Niên Trường Thọ
14.209 Công Danh
Năm 92
8
Phạm QA Thương Tự Động · QA Hồng Trần Ký
Bách Niên Trường Thọ
14.057 Công Danh
Năm 92
9
Phạm QA Gia Mon Nam · QA Hồng Trần Ký
Bách Niên Trường Thọ
13.799 Công Danh
Năm 92
10
Ngô QA Thế Sự Quý Một · QA Hồng Trần Ký
Bách Niên Trường Thọ
13.547 Công Danh
Năm 92
11
Bùi QA Thế Sự Quý Hai · QA Hồng Trần Ký
Bách Niên Trường Thọ
13.512 Công Danh
Năm 92
12
Bùi QA Gia Mon Bon · QA Hồng Trần Ký
Bách Niên Trường Thọ
12.671 Công Danh
Năm 92
13
Nguyễn QA Kỳ Ngộ Một · QA Hồng Trần Ký
Bình Phàm Nhất Sinh
11.223 Công Danh
Năm 81
14
Lê QA Nhịp Quý Một · QA Hồng Trần Ký
Bình Phàm Nhất Sinh
10.400 Công Danh
Năm 60
15
Trần QA Nhịp Quý Hai · QA Hồng Trần Ký
Bình Phàm Nhất Sinh
9.804 Công Danh
Năm 58
16
Nguyễn QA Vòng Bốn · QA Hồng Trần Ký
Bình Phàm Nhất Sinh
9.370 Công Danh
Năm 64
17
Lý QA Kỳ Ngộ 3 · QA Hồng Trần Ký
Bình Phàm Nhất Sinh
8.748 Công Danh
Năm 60

Một số kiếp đời chưa lưu lại dung nhan.

Xem Thập kiệt →
💬 Chat chung
```

#### Trang chơi — nhãn/nội dung đang hiển thị
```text
✦ Hồng Trần Ký
TRĂM KIẾP NHÂN GIAN
Lưu
Tải lại
Đời mới
Đã lưu nhân vật, tuổi, chỉ số và biến cố đang chờ.
MỘT KIẾP NHÂN SINH

Nhịp quý gốc · Thu nhập nền và ngân sách hộ đã theo quý (6B-2). Thương nghiệp, cơ sở và bậc Thương đã theo quý (6B-3); gia đình/thai sản đã kết toán quý (6B-4); lịch thi/công vụ đã chuyển nhịp quý (6B-5); thi thủ công/đường thi và thực hành quan đã nối theo nguồn (6B-7 A), bộ nối giao diện/save là rebuild. Chính biến đã chuyển nhịp quý (6B-8 B); Y/Nông/Nghệ đã nối nguồn (6B-9 C); thứ tự hàng đợi toàn hệ còn chờ D; xem PARITY.

Lý QA C Nghe
16
tuổi · Nửa Cuối Năm (Thu – Đông) · Năm 13
Bần hèn
Nữ

Thợ vá giày đầu ngõ
Quê: Đào Nguyên thôn

Không có thiên phú bẩm sinh — cần cù bù đắp.
Năng khiếu: Kỳ

Sinh mệnh
66.5
Trí tuệ
25.5
Đức hạnh
43.4
Hạnh phúc
86.7
Danh vọng
45
Tài sản · đồng
16.586
⏳ QUA 6 THÁNG
📜
THẾ SỰ · SƯU THUẾ NẶNG
Triều đình thiếu ngân khố, dân chúng bất bình.
NHÂN SINH · DÒNG THỜI GIAN
Một kỳ đã qua

Lựa chọn đã được ghi vào niên ký. Hãy nghỉ ngơi trước một ngã rẽ mới.

✨ Kỳ ngộ

Ba cơ duyên từ bản gốc · Không tốn hành động. Nhịp gốc: một lần rút sau mỗi kỳ 4/2 quý, khi không có biến cố ưu tiên. Các hàng đợi ưu tiên còn thiếu được ghi trong PARITY. Xác suất 12%, ba kết quả đồng đều; không bảo đảm sẽ gặp.

Giữ nguyên lời kể gốc: Văn tương ứng quỹ tiền (đồng) đang dùng. Không thêm vật phẩm, NPC hay thiên phú. Chỉ số tối đa 100; thực nhận được ghi dưới đây.

🏮 Cứu giúp lão giả: 0 · 📖 Cổ thư thất truyền: 0 · ✨ Quý nhân tiến cử: 0

Sổ kỳ ngộ · 0 lần trong kiếp này
PHONG NHÃ & THƯƠNG LỘ
1/2 hành động/kỳ

Giải quyết biến cố trước khi hoạt động. Mỗi hoạt động tốn 1 hành động, làm mới mỗi kỳ (1 điểm tới hết 14 tuổi, 2 điểm từ 15 tuổi). Lầu Xanh mở từ 18 tuổi, nghề thương từ 15.

Kỹ nữ
Thương nghiệp
Dưỡng sinh
Lầu Xanh · Tri âm

Chỉ thưởng trà, nghe nhạc và giao lưu nghệ thuật giữa người trưởng thành. Không điều kiện xuất thân riêng trong bản gốc; mọi xuất thân đủ tuổi đều có thể tới. Hạng/giá giảm theo tuổi; nghệ nhân rời lầu sau 36 tuổi, người mới nhận chỗ.

Tài nghệ
Tất cả
Nhạc cụ
Ca múa
Ca hát
Thi họa
Trà & hoa
Nghệ nhân (35)
Mộ Dung Yên (48) · 24 tuổi · 0/100
Tô Uyển Nhi · 33 tuổi · 0/100
Tần Mộng Dao (46) · 23 tuổi · 0/100
Phó Tiểu Sương · 32 tuổi · 0/100
Đường Minh Châu · 36 tuổi · 0/100
Phùng Thái Vi (54) · 23 tuổi · 0/100
Mộ Dung Yên (38) · 30 tuổi · 0/100
Tần Mộng Dao · 34 tuổi · 0/100
Lưu Cúc Anh (42) · 26 tuổi · 0/100
Tần Mộng Dao (51) · 21 tuổi · 0/100
Liễu Thanh Yên (55) · 18 tuổi · 0/100
Phùng Thái Vi (44) · 27 tuổi · 0/100
Châu Huyền Ca · 36 tuổi · 0/100
Phùng Thái Vi (49) · 25 tuổi · 0/100
Lưu Cúc Anh · 35 tuổi · 0/100
Tần Mộng Dao (56) · 19 tuổi · 0/100
Lưu Cúc Anh (52) · 22 tuổi · 0/100
Tần Mộng Dao (41) · 26 tuổi · 0/100
Lưu Cúc Anh (47) · 24 tuổi · 0/100
Lạc Thanh Tiêu · 35 tuổi · 0/100
Tề Vân Ca · 31 tuổi · 0/100
Mộ Dung Yên · 34 tuổi · 0/100
Liễu Thanh Yên (40) · 26 tuổi · 0/100
Lưu Cúc Anh (57) · 20 tuổi · 0/100
Phạm Trà Mi · 36 tuổi · 0/100
Tần Mộng Dao (36) · 30 tuổi · 0/100
Giang Thư Dao · 30 tuổi · 0/100
Liễu Thanh Yên (50) · 21 tuổi · 0/100
Liễu Thanh Yên (45) · 23 tuổi · 0/100
Phùng Thái Vi (39) · 31 tuổi · 0/100
Bùi Nhược Hề · 32 tuổi · 0/100
Mộ Dung Yên (53) · 23 tuổi · 0/100
Mộ Dung Yên (43) · 27 tuổi · 0/100
Lưu Cúc Anh (37) · 30 tuổi · 0/100
Cố Ngọc Tình · 35 tuổi · 0/100
MÚA QUẠT XANH · 24 TUỔI
Mộ Dung Yên (48)

Quạt lụa sắc ngọc xoay nhẹ theo từng nhịp trống.

Thân mật 0/100

Đàm đạo, thưởng trà · 390 đồng · +2 thân mật
Thưởng riêng tài nghệ · 680 đồng · +6 thân mật
Dự yến nghệ thuật · 1420 đồng · +11 thân mật
Chuộc khế ước · 7900 đồng · cần 75 thân mật
Tri âm đã tự do (0)
Khoa bảng · Gia môn

6B-2 · 1/2 hành động/kỳ. Thu nhập nền, thuế thân, sinh hoạt và tang phí cơ bản theo quý. Kho/giá và phiên giao thương đã chuyển khỏi settlement năm. Gia đình kết toán quý (6B-4); lịch thi và công vụ theo quý (6B-5). Thi thủ công, đường thi và thực hành quan đã nối nguồn (6B-7 A); bộ nối UI/save là rebuild. Chính biến đã chuyển nhịp quý (6B-8 B); mùa vụ và thứ tự hàng đợi còn chờ C–D; xem PARITY. Lương nền không đòi công vụ. Xử lý hết biến cố trước khi qua kỳ.

Ngân sách hộ · theo quý

Kỳ thu gần nhất Quý 66 · nhu yếu 39 · thuế thân 0 · nhà 0 · ruộng 0 · môn bài 0

Đã nộp kỳ này Sinh hoạt 39 · thuế 0 · thuế còn thiếu 0

Nợ hiện tại Thuế 0 · tang lễ 0

Tổng thực chi Sinh hoạt 273 · thuế 0 · tang lễ 0

Sổ hiển thị rebuild từ bộ ngân sách quý gốc; chi phí nuôi gia đình và các hệ nghề mở rộng chưa chuyển không nằm trong tổng này.

Khoa cử & Quan trường · nhịp quý

Học vị Chưa đỗ Khảo Hạch

Lịch thi gốc Khảo Hạch từ 8 tuổi; Hương từ 15. Hội chờ đủ 12 tháng từ Cử Nhân; Đình chờ đủ 12 tháng từ Hội. Không có hạn mỗi năm chỉ được thi một lần. Mỗi thi tốn 1 ĐHĐ và phí gốc.

Kỳ tiếp theo Khảo Hạch · phí 230 · Chỉ sĩ tử hoặc quan theo khoa cử

Cách thi Thi thủ công hoặc số phận theo nguồn gốc; có cướp đường và sự kiện sĩ tử mở rộng. Thực hành quan đủ 5 vòng, điểm trung bình, miễn ĐHĐ sau công vụ. Bộ nối giao diện/save là rebuild (6B-7 A). Công việc sĩ tử vẫn là tác vụ rebuild hiện có.

Đèn sách · -30, trí +3
Chép sách · +180, trí +0,5
Việc thiện · đức +4, tiền +30
Dự thi · thủ công hoặc số phận
Luyện võ · võ +4
Nhận chức Văn quan · Cử Nhân
Nhận chức Võ quan · Võ Cử Nhân

Võ cử Chưa đỗ · phí 1430 · Chỉ sĩ tử hoặc quan theo khoa cử

Dự võ cử · thủ công hoặc số phận

Sĩ tử Học bổng còn 0 quý · nợ học 0

Gia đình & Gia phả · đời 1

Gia môn Chưa kết hôn

Gia hòa 60 · tín nhiệm 60 · thiếu dưỡng 0 quý · nợ 0

Quy tắc rebuild Hôn phối tự nguyện từ 18 tuổi, lễ cố định 1600; một chính thất/phu và tối đa 2 tiểu phòng. Nuôi mỗi quý: chính phối130, tiểu phòng140; con85+min(14,tuổi)×6. Cầu tự: mẹ18–44, xác suất gốc một lần/thao tác; sinh sau3quý. Tuổi thân nhân chỉ tăng ranh năm. Giới hạn cầu tự12con của rebuild. Không bán/vật hóa người phối ngẫu.

Thai kỳ Chưa có

Kết hôn · 1600
Kết duyên tiểu phòng · 1600
Cầu tự cùng chính phối
Chăm nhà, dạy con · 100

Thai sản Không trong kỳ nghỉ

Cha Lý Tử Kỳ · 51 tuổi · còn sống

Mẹ Trần Uyển Nhi · 45 tuổi · còn sống

Kế nghiệp rebuild Sau khi khép đời có thể nhập vai con ≥18 tuổi; nhận 70% tiền, giữ gia phả; không kế thừa phẩm chức. Chính biến đã khởi binh truyền di họa -10 danh vọng và -20% phần tiền nhận. Ending Gia Đạo Hưng Long: ≥60 tuổi, có phối ngẫu, con trưởng thành, gia hòa ≥80; nhường ưu tiên cho ending nghề/chính biến.

Y · Nông · Nghệ
Thế sự · Phe phái · Chính biến

Phe hiện tại Chưa theo phe

Đông Cung
Thanh Lưu
Võ Huân
Ngoại Thích
Dâng tấu · 1.200 Văn

Triều cục Đời vua 1 · tuổi vua 59 · ổn định 65.00 · ảnh hưởng 0 · triều tín 50 · nghi kỵ 0.00

Elite 80 tình huống gốc; từ 18 tuổi, quan/Thương bậc ≥1; ít nhất 8 quý giữa các đại biến cố. Xét sau kỳ, không rút lại mỗi quý. Đã gặp 0

Mưu sự Tuổi ≥18, trí ≥85; quý tộc thêm danh ≥70. Mốc chiến sự 12 quý =3 năm. 60 tình huống, bốn quyết sách và sáu hậu vận theo nguồn. Công thức điểm chiến lực và chọn 18 kết cục giữ gốc; không có nút chọn thẳng ending.

Cục thế idle · tuyến chưa có · chưa phân định

Bước vào mưu sự
Niên ký cuộc đời
16 TUỔI
🎭 Vinh thăng Nghệ Công nhờ tay nghề, danh tiếng và công lao thực diễn!
16 TUỔI
📜 Kỳ Biểu Diễn · Nhịp Phách Khai Thanh: 100/100. Hoàn thành kỳ nghề nghiệp, tăng danh vọng và kinh nghiệm nghề.
16 TUỔI
🪙 Thù lao Nghệ Đạo: 100/100 điểm, nhận 1,5 Lượng bạc (tối đa 1.500 Văn).
16 TUỔI
🎭 Người Thầy Bên Cây Đàn Cũ — Tập kỹ và bàn bạc công bằng cùng mọi người. Buổi diễn thành công, nhận 320 Văn.
16 TUỔI
Người thương giận dỗi — Bao dung và làm hòa. Đức hạnh +1.5 · Hạnh phúc +2 · Danh vọng +1
16 TUỔI
Qua 2 quý nội bộ · Giữa năm.
16 TUỔI
📜 Kỳ Biểu Diễn · Nhịp Phách Khai Thanh: 100/100. Hoàn thành kỳ nghề nghiệp, tăng danh vọng và kinh nghiệm nghề.
16 TUỔI
🪙 Thù lao Nghệ Đạo: 100/100 điểm, nhận 1,5 Lượng bạc (tối đa 1.500 Văn).
16 TUỔI
🎭 Tiếng Hát Giữa Chợ Xuân — Tập kỹ và bàn bạc công bằng cùng mọi người. Buổi diễn thành công, nhận 220 Văn.
16 TUỔI
📜 Kỳ Biểu Diễn · Nhịp Phách Khai Thanh: 100/100. Hoàn thành kỳ nghề nghiệp, tăng danh vọng và kinh nghiệm nghề.
16 TUỔI
🪙 Thù lao Nghệ Đạo: 100/100 điểm, nhận 1,5 Lượng bạc (tối đa 1.500 Văn).
16 TUỔI
🎭 Đồng Tiền Của Người Bán Rau — Tập kỹ và bàn bạc công bằng cùng mọi người. Buổi diễn thành công, nhận 220 Văn.
16 TUỔI
📜 Kỳ Biểu Diễn · Nhịp Phách Khai Thanh: 100/100. Hoàn thành kỳ nghề nghiệp, tăng danh vọng và kinh nghiệm nghề.
16 TUỔI
🪙 Thù lao Nghệ Đạo: 100/100 điểm, nhận 1,5 Lượng bạc (tối đa 1.500 Văn).
16 TUỔI
🎭 Tay Trống Xin Tiền Thuốc — Tập kỹ và bàn bạc công bằng cùng mọi người. Buổi diễn chưa như ý, nhận 25 Văn.
16 TUỔI
Kẻ lừa tiền ở chợ — Lên tiếng bảo vệ lẽ phải. Sinh mệnh -1 · Đức hạnh +2 · Danh vọng +1.5
16 TUỔI
Qua 2 quý nội bộ · Đầu năm.
15 TUỔI
Dưỡng sinh: -80 đồng, +8 sinh mệnh.
15 TUỔI
📜 Kỳ Biểu Diễn · Nhịp Phách Khai Thanh: 100/100. Hoàn thành kỳ nghề nghiệp, tăng danh vọng và kinh nghiệm nghề.
15 TUỔI
🪙 Thù lao Nghệ Đạo: 100/100 điểm, nhận 1,5 Lượng bạc (tối đa 1.500 Văn).
15 TUỔI
🎭 Gánh Hát Qua Đèo Sương — Tập kỹ và bàn bạc công bằng cùng mọi người. Buổi diễn thành công, nhận 320 Văn.
15 TUỔI
📜 Kỳ Biểu Diễn · Nhịp Phách Khai Thanh: 100/100. Hoàn thành kỳ nghề nghiệp, tăng danh vọng và kinh nghiệm nghề.
15 TUỔI
🪙 Thù lao Nghệ Đạo: 100/100 điểm, nhận 1,5 Lượng bạc (tối đa 1.500 Văn).
15 TUỔI
🎭 Bản Nhạc Chưa Trọn — Tập kỹ và bàn bạc công bằng cùng mọi người. Buổi diễn chưa như ý, nhận 25 Văn.
15 TUỔI
📜 Kỳ Biểu Diễn · Nhịp Phách Khai Thanh: 100/100. Hoàn thành kỳ nghề nghiệp, tăng danh vọng và kinh nghiệm nghề.
15 TUỔI
🪙 Thù lao Nghệ Đạo: 100/100 điểm, nhận 1,5 Lượng bạc (tối đa 1.500 Văn).
15 TUỔI
🎭 Khán Giả Nhí Ngồi Cuối Sân — Tập kỹ và bàn bạc công bằng cùng mọi người. Buổi diễn thành công, nhận 220 Văn.
15 TUỔI
Lễ mừng trưởng thành — Chu toàn lễ nghi. Hạnh phúc +2 · Danh vọng +1.5 · Tiền -40
15 TUỔI
Qua 2 quý nội bộ · Giữa năm.
15 TUỔI
Dưỡng sinh: -80 đồng, +8 sinh mệnh.
15 TUỔI
📜 Kỳ Biểu Diễn · Nhịp Phách Khai Thanh: 100/100. Hoàn thành kỳ nghề nghiệp, tăng danh vọng và kinh nghiệm nghề.
15 TUỔI
🪙 Thù lao Nghệ Đạo: 100/100 điểm, nhận 1,5 Lượng bạc (tối đa 1.500 Văn).
15 TUỔI
🎭 Đêm Trăng Trên Bến Nước — Tập kỹ và bàn bạc công bằng cùng mọi người. Buổi diễn chưa như ý, nhận 25 Văn.
15 TUỔI
📜 Kỳ Biểu Diễn · Nhịp Phách Khai Thanh: 100/100. Hoàn thành kỳ nghề nghiệp, tăng danh vọng và kinh nghiệm nghề.
15 TUỔI
🪙 Thù lao Nghệ Đạo: 100/100 điểm, nhận 1,5 Lượng bạc (tối đa 1.500 Văn).
15 TUỔI
🎭 Nghệ Công Cướp Màn Diễn — Tập kỹ và bàn bạc công bằng cùng mọi người. Buổi diễn chưa như ý, nhận 25 Văn.
15 TUỔI
📜 Kỳ Biểu Diễn · Nhịp Phách Khai Thanh: 100/100. Hoàn thành kỳ nghề nghiệp, tăng danh vọng và kinh nghiệm nghề.
15 TUỔI
🪙 Thù lao Nghệ Đạo: 100/100 điểm, nhận 1,5 Lượng bạc (tối đa 1.500 Văn).
15 TUỔI
🎭 Tấm Phông Sân Khấu Rách — Tập kỹ và bàn bạc công bằng cùng mọi người. Buổi diễn thành công, nhận 320 Văn.
15 TUỔI
🎭 Bái sư học Ca nghệ; chuyên tâm theo đường Nghệ Đạo.
15 TUỔI
Hoạt động: join · nghe.
15 TUỔI
Theo nghề nghe.
15 TUỔI
Bị kẻ gian trộm mất túi tiền trên đường (-500 Văn).
15 TUỔI
Qua 2 quý nội bộ · Đầu năm.
15 TUỔI
📜 Thiên hạ chuyển vận: Sưu thuế nặng. Triều đình thiếu ngân khố, dân chúng bất bình.
14 TUỔI
Buổi chia tay đồng môn — Dành thời gian lo việc nhà. Hạnh phúc -1 · Tiền +40
14 TUỔI
Qua 2 quý nội bộ · Giữa năm.
14 TUỔI
Bàn cờ gỗ — Ghi nhớ để học sau. Trí tuệ +0.3 · Hạnh phúc +1
14 TUỔI
Qua 4 quý nội bộ · Đầu năm.
13 TUỔI
Một khoảng nhân sinh bình lặng.
13 TUỔI
Qua 4 quý nội bộ · Đầu năm.
12 TUỔI
Một khoảng nhân sinh bình lặng.
12 TUỔI
Qua 4 quý nội bộ · Đầu năm.
11 TUỔI
Ngày đầu vào lớp — Ghi nhớ để học sau. Trí tuệ +0.3 · Hạnh phúc +1
11 TUỔI
Qua 4 quý nội bộ · Đầu năm.
10 TUỔI
Quyển nhật ký đầu tiên — Tĩnh tâm ngẫm nghĩ. Trí tuệ +1.3 · Hạnh phúc +1
10 TUỔI
Qua 4 quý nội bộ · Đầu năm.
9 TUỔI
Thăm người bệnh — Nghỉ ngơi và theo dõi. Sinh mệnh -1 · Hạnh phúc +1
9 TUỔI
Qua 4 quý nội bộ · Đầu năm.
8 TUỔI
Một khoảng nhân sinh bình lặng.
8 TUỔI
Qua 4 quý nội bộ · Đầu năm.
7 TUỔI
Bị kẻ gian trộm mất túi tiền trên đường (-500 Văn).
7 TUỔI
Qua 4 quý nội bộ · Đầu năm.
6 TUỔI
Một khoảng nhân sinh bình lặng.
6 TUỔI
Qua 4 quý nội bộ · Đầu năm.
5 TUỔI
Bát cháo ấm — Tận tình giúp đỡ. Đức hạnh +2 · Danh vọng +1 · Tiền -35
5 TUỔI
Qua 4 quý nội bộ · Đầu năm.
0 TUỔI
Chào đời tại Đào Nguyên thôn. Gia cảnh chật vật, kiếm từng đồng lẻ qua ngày.
LUÂN HỒI · NHỮNG KIẾP ĐÃ QUA
Họa quyển kết cục

3 kết cục đã mở · 18 đời đã hoàn tất

Nhất Phẩm Quyền Thần hiện chưa thể mở. Đăng nhập để giữ lại Họa quyển trên thiết bị khác.

◇ CHƯA MỞ
Phú Khả Địch Quốc

Tài sản ≥ 100.000.000 khi kết đời

◇ CHƯA MỞ
Hồng Nhan / Anh Tài Bạc Mệnh

Mất trước 18 tuổi

✦ ĐÃ MỞ
Bách Niên Trường Thọ

Kết đời từ 85 tuổi

✦ ĐÃ MỞ
Bình Phàm Nhất Sinh

Không thuộc kết cục khác

◇ CHƯA MỞ
Thương Lộ Lưu Danh

Rebuild: ≥ 3 chuyến, lãi tích lũy ≥ 500, danh vọng ≥ 10

◇ CHƯA MỞ
Tri Âm Một Đời

Rebuild: có tri âm ≥ 75 thân mật, hạnh phúc ≥ 60

◇ CHƯA MỞ
Tam Nguyên Liên Trúng

Đỗ đầu Thi Hương, Thi Hội, Thi Đình

◇ CHƯA MỞ
Thiên Hạ Đệ Nhất Nghệ

Nghề nghệ, bậc ≥6, giang hồ, renown ≥90

◇ CHƯA MỞ
Giáo Phường Tông Sư

Nghề nghệ, bậc ≥6, giáo phường

◇ CHƯA MỞ
Bách Hội Danh Nghệ

Nghề nghệ: shows ≥100, renown ≥85

◇ CHƯA MỞ
Nghệ Đạo Truân Chuyên

Nghề nghệ: failed ≥20 và > shows*2

◇ CHƯA MỞ
Thần Y Tế Thế

Y: saved ≥150, đức hạnh ≥80

◇ CHƯA MỞ
Y Tổ Lưu Danh

Y: bậc ≥5, skill ≥90

◇ CHƯA MỞ
Lang Băm Di Hận

Y: failed ≥25 và > saved*1.5

◇ CHƯA MỞ
Y Thương Cự Phú

Y: clinic ≥3, tiền ≥1.000.000

◇ CHƯA MỞ
Ngự Y Quyền Khuynh

Y: bậc ≥4

◇ CHƯA MỞ
Đại Điền Chủ Nhân Nghĩa

Nông: land ≥10, loyalty ≥80

◇ CHƯA MỞ
Điền Chủ Mang Tiếng Oán

Nông: land ≥10, loyalty <25

◇ CHƯA MỞ
Điền Trang Hưng Thịnh

Nông: land ≥8, grain ≥150

◇ CHƯA MỞ
Tham Quan Di Hận

Quan: scandals ≥8, integrity ≤20

◇ CHƯA MỞ
Thanh Thiên Minh Quan

Văn quan: integrity ≥80, merit ≥80

◇ CHƯA MỞ
Trấn Quốc Đại Tướng

Võ quan: glory ≥80, martial ≥80

◇ CHƯA MỞ
Nhất Phẩm Văn Thần

Văn quan nhất phẩm

◇ CHƯA MỞ
Nhất Phẩm Võ Thần

Võ quan nhất phẩm

◇ CHƯA MỞ
Khai Triều Tân Đế

Chính biến · win · Đoạt được hoàng quyền, nhưng phải giữ dân tâm và bảo vệ ngôi kế vị.

◇ CHƯA MỞ
Lập Vua Bù Nhìn

Chính biến · win · Đưa người khác lên ngai, tự nắm thực quyền.

◇ CHƯA MỞ
Nhiếp Chính Lâm Triều

Chính biến · win · Giữ triều chính bên một vị vua còn nhỏ tuổi.

◇ CHƯA MỞ
Phế Lập Triều Chính

Chính biến · win · Phế vua cũ, lập vua mới nhưng giữ quốc hiệu.

✦ ĐÃ MỞ
Thắng Trận Mất Ngôi

Chính biến · win · Đồng minh cướp quyền ngay sau ngày chiến thắng.

◇ CHƯA MỞ
Đăng Cơ Giữa Loạn Thế

Chính biến · win · Mới giành ngai vàng đã phải chống nhiều mũi phản loạn.

◇ CHƯA MỞ
Thiên Hạ Phân Tranh

Chính biến · stalemate · Hai chính quyền tồn tại song song sau nội chiến.

◇ CHƯA MỞ
Cát Cứ Một Phương

Chính biến · stalemate · Giữ được đất riêng nhưng chưa đoạt được kinh thành.

◇ CHƯA MỞ
Đổi Binh Quyền Lấy Đất Phong

Chính biến · stalemate · Giải giáp đổi lấy đất và lời bảo đảm của triều đình.

◇ CHƯA MỞ
Cải Cách Sau Chính Biến

Chính biến · stalemate · Triều đình chịu thương lượng và sửa chính sách hà khắc.

◇ CHƯA MỞ
Nội Chiến Dằng Dai

Chính biến · stalemate · Không bên nào đủ sức dứt điểm chiến cuộc.

◇ CHƯA MỞ
Chiêu An Có Điều Kiện

Chính biến · stalemate · Bị buộc giao quân và đặt người thân làm tín vật hòa giải.

◇ CHƯA MỞ
Phản Loạn Thất Bại

Chính biến · loss · Bị bắt, gia sản bị tịch thu, thanh danh suy sụp.

◇ CHƯA MỞ
Lưu Vong Chờ Phục Quốc

Chính biến · loss · Trốn khỏi quê hương và âm thầm tìm đường trở lại.

◇ CHƯA MỞ
Mai Danh Ẩn Tích

Chính biến · loss · Giả chết, đổi thân phận để tránh mật thám.

◇ CHƯA MỞ
Bị Đồng Minh Phản Bội

Chính biến · loss · Đồng minh bán đứng ngươi để đổi một chức tước.

◇ CHƯA MỞ
Quy Thuận Lập Công

Chính biến · loss · Nộp chứng cứ phản loạn, tìm đường chuộc tội.

◇ CHƯA MỞ
Gia Môn Liên Lụy

Chính biến · loss · Triều đình xử nặng và truy cứu quan hệ gia tộc.

◇ CHƯA MỞ
Gia Đạo Hưng Long

Rebuild: kết đời ≥60 tuổi, có phối ngẫu, con ≥18, gia hòa ≥80; sau ưu tiên kết nghề/chính biến

Điều kiện còn khóa · lý do
Sổ đời đã khép
Dữ liệu tham chiếu từ game gốc theo quyền chủ sở hữu cung cấp.
Vòng 6A · Clock quý gốc (4/2 quý mỗi kỳ). Gia đình/thai sản đã kết toán quý (6B-4); lịch thi/công vụ đã chuyển nhịp quý (6B-5); thi thủ công/đường thi/thực hành quan đã nối nguồn (6B-7 A), bộ nối UI/save là rebuild; chính biến đã chuyển nhịp quý (6B-8 B); nghề khác và thứ tự hàng đợi còn chờ C–D; xem js/PARITY.md.
Hồng Trần Ký · Kết nối

Đăng nhập để nối tiếp hành trình trên thiết bị khác. Bảng Công Danh và trò chuyện chung ai cũng có thể xem. Đừng chia sẻ chuyện riêng tư.

Đã đồng bộ toàn bộ tiến trình · QA Hồng Trần Ký

Đồng bộ cloud Đăng xuất
Bảng Công Danh
Bảng Công Danh · Toàn cõi
Công Danh

Những kiếp người đã lưu danh.

Hoàn tất một kiếp đời để ghi tên lên bảng.

17 kiếp lưu danh

Dung nhan chưa lưu
2
Phạm QA Merchant Ba · QA Hồng Trần Ký
17.436 Công Danh
2
Bách Niên Trường Thọ · Năm 92
1
Lê QA B fixture · QA Hồng Trần Ký
23.727 Công Danh
1
Thắng Trận Mất Ngôi · Năm 65
Dung nhan chưa lưu
3
Hoàng QA Kinh Tế Quý Hai · QA Hồng Trần Ký
15.067 Công Danh
3
Bách Niên Trường Thọ · Năm 92

Hạng · Nhân vật / kết cục · Công Danh / năm

4
Phạm QA Kinh Tế Quý Một · QA Hồng Trần Ký
Bách Niên Trường Thọ
14.752 Công Danh
Năm 92
5
Đỗ QA Thương Quý Hai · QA Hồng Trần Ký
Bách Niên Trường Thọ
14.469 Công Danh
Năm 92
6
Trịnh QA Thương Quý Một · QA Hồng Trần Ký
Bách Niên Trường Thọ
14.271 Công Danh
Năm 92
7
Ngô QA Thọ Chín Lăm · QA Hồng Trần Ký
Bách Niên Trường Thọ
14.209 Công Danh
Năm 92
8
Phạm QA Thương Tự Động · QA Hồng Trần Ký
Bách Niên Trường Thọ
14.057 Công Danh
Năm 92
9
Phạm QA Gia Mon Nam · QA Hồng Trần Ký
Bách Niên Trường Thọ
13.799 Công Danh
Năm 92
10
Ngô QA Thế Sự Quý Một · QA Hồng Trần Ký
Bách Niên Trường Thọ
13.547 Công Danh
Năm 92
11
Bùi QA Thế Sự Quý Hai · QA Hồng Trần Ký
Bách Niên Trường Thọ
13.512 Công Danh
Năm 92
12
Bùi QA Gia Mon Bon · QA Hồng Trần Ký
Bách Niên Trường Thọ
12.671 Công Danh
Năm 92
13
Nguyễn QA Kỳ Ngộ Một · QA Hồng Trần Ký
Bình Phàm Nhất Sinh
11.223 Công Danh
Năm 81
14
Lê QA Nhịp Quý Một · QA Hồng Trần Ký
Bình Phàm Nhất Sinh
10.400 Công Danh
Năm 60
15
Trần QA Nhịp Quý Hai · QA Hồng Trần Ký
Bình Phàm Nhất Sinh
9.804 Công Danh
Năm 58
16
Nguyễn QA Vòng Bốn · QA Hồng Trần Ký
Bình Phàm Nhất Sinh
9.370 Công Danh
Năm 64
17
Lý QA Kỳ Ngộ 3 · QA Hồng Trần Ký
Bình Phàm Nhất Sinh
8.748 Công Danh
Năm 60

Một số kiếp đời chưa lưu lại dung nhan.

Xem Thập kiệt →
💬 Chat chung
```

#### Nút trang chơi (nhãn và khóa)
- Lưu — mở
- Tải lại — mở
- Đời mới — mở
- ⏳ QUA 6 THÁNG — mở
- Kỹ nữ — mở
- Thương nghiệp — mở
- Dưỡng sinh — mở
- Đàm đạo, thưởng trà · 390 đồng · +2 thân mật — khóa
- Thưởng riêng tài nghệ · 680 đồng · +6 thân mật — khóa
- Dự yến nghệ thuật · 1420 đồng · +11 thân mật — khóa
- Chuộc khế ước · 7900 đồng · cần 75 thân mật — khóa
- Đèn sách · -30, trí +3 — mở
- Chép sách · +180, trí +0,5 — mở
- Việc thiện · đức +4, tiền +30 — mở
- Dự thi · thủ công hoặc số phận — khóa
- Luyện võ · võ +4 — mở
- Nhận chức Văn quan · Cử Nhân — khóa
- Nhận chức Võ quan · Võ Cử Nhân — khóa
- Dự võ cử · thủ công hoặc số phận — khóa
- Kết hôn · 1600 — khóa
- Kết duyên tiểu phòng · 1600 — khóa
- Cầu tự cùng chính phối — khóa
- Chăm nhà, dạy con · 100 — khóa
- Theo nghề Y — khóa
- Theo nghề Nông — khóa
- Theo nghề Nghệ — khóa
- 🎭 Nhận Suất Biểu Diễn · 2/3 lượt (0 ĐHĐ · 0 Văn) — mở
- Xin Xét Bậc Nghệ — khóa
- Thực Hiện (1 ĐHĐ) — mở
- Mở Sổ — mở
- Đông Cung — khóa
- Thanh Lưu — khóa
- Võ Huân — khóa
- Ngoại Thích — khóa
- Dâng tấu · 1.200 Văn — khóa
- Bước vào mưu sự — khóa
- Đồng bộ cloud — mở
- Đăng xuất — mở
- 💬 Chat chung — mở

### Đối chiếu gốc, không sửa gốc
- Nguồn https://bach-the-phu-sinh.violettt5504.workers.dev/ : renderUI inline-8 L2999–3089; study L3976–4019; career L4159+; showModal L13437+; xét sau lượt L12672–12747.
- Bản gốc dùng Hoạt Động / Học Vấn (đổi Nghề Nghiệp khi có nghề) / Gia Môn, các mục con gọn; không bày cả bảng nghề/chính biến/khoa cử lên màn chính. Khoa cử nằm trong học vấn và bị chặn theo tuổi/lộ học/nghề; bảng nghề theo nghề hiện tại. Kỳ ngộ ở nhánh rút sau lượt: tác động và log; các chuyện có lựa chọn dùng modal.
- Ảnh gốc: home thật; ảnh bố cục màn chơi là DOM template Vô Danh chưa khởi đời, chỉ tạm đổi lớp hiển thị trong tab rồi khôi phục. Không chơi/ghi save hay sửa mã/server gốc; không nhận ảnh template là đời đã chơi.

### Thi công U — toàn bộ là REBUILD trình bày
- Commit main 4eacb0ee6db1d2c6bb64bc8ea53aa85c37bd35ad, bổ sung chỉ hiện sổ kỳ ngộ sau khi gặp cee89df5cac7f396fd23c6dae767b1f42acd1eee; cache d81861a015252c03c51277942b1b236a00e988ef. Firebase #152 Success59s: https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47243929319 . Entry main.js?v=6b9-u2.
- Chính: nhân vật/chỉ số, thế sự, chuyện hiện tại, qua kỳ và hành động thường, niên ký. Chuyển nguyên nút/callback vào hành động chính; các bảng phụ thành menu đóng. Không sửa engine/công thức/điều kiện/khóa save.
- Chuyện nghề/công vụ/gia môn/chính biến/thương đang chờ tự mở đúng bảng và có nút dẫn; không giấu lựa chọn đang khóa lượt. Kỳ ngộ chỉ hiện khi có lịch sử, lần mới có lời báo; không thêm lần rút.
- Họa quyển, lưu trữ/kết nối/Công Danh gọn khi đang chơi; trang chủ vẫn mở toàn BXH. Chữ dev/cảnh báo chuyển vào Thông tin bản dựng đóng mặc định. Bảng gốc/ngưỡng chưa bị xóa. Hiển thị log bỏ chữ nội bộ, dữ liệu log không đổi.
- Khác gốc có lý do: dùng accordion thay tab, giữ các tác vụ học/võ đã port qua menu thay vì thêm gate engine mới; U không được đổi logic. Thứ tự xét chuyện chưa sửa ở U, vẫn thuộc D. Không đổi rank-ui.js, nhãn Công Danh, Rules/config/gói/khóa localStorage.

### Nghiệm thu production U
- Tám oracle trên document u2 sạch: world2268/0, economy85074/0, merchant2088/0, merchantExtended9306/0, family8677/0, officeQuarter40779/0, officeManual dom:true2295/0, politics5378/0; tổng155865/0.
- Đời Trần QA U Giao Dien đi bằng UI từ4 tuổi:14/AP1/turn56,58 →15/AP2/60. Nút Chép sách đã chuyển vị trí vẫn AP2→1, tiền+180, trí+.5. Tải local toàn snapshot JSON không đổi. SDK cùng lifeId, local/cloud turns60/60, AP1/1, revision317.
- Đời Nghệ có sự kiện: nhận suất qua nút thật, bảng nghề tự mở, có Chuyện nghề đang chờ, khóa qua kỳ; chọn chiến lược, chơi iframe5 vòng thật100/100 và nhận đúng kết quả. Không mất minigame/CSP handler.
- Menu sinh hoạt → Thương nghiệp bằng hai click UI thật giữ menu mở, có nút theo nghề, không nhân đôi nút chính. Popup chat mở/đóng, không gửi tin.
- Viewport iframe thật390px: scrollWidth375=clientWidth375, cả menu khoa cử mở; ảnh sau U và trước/sau lưu trong task. Listener error/unhandledrejection trong vùng QA ghi []; không tuyên bố toàn bộ startup console đã quan sát.
- Không có đời QA kết thúc trong lát U nên chưa có record BXH mới để kiểm chân dung trên bục. Không nhận 6B hoàn tất.

### D còn nguyên, chưa thi công
Điểm xét L12672+ (đặt tên/mai mối/tử vong/chương), hàng đợi tang→nhân quả→khủng hoảng Thương→hậu vận Nông→chuyện→gia môn và các tuyến sau, đưa8familyevents về nhịp gốc, tích hợp tổng/thứ tự và log200/120; sau đó chạy8oracle/QA toàn6B rồi mới đổi nhãn.

---

## 6B-10 — checkpoint trước engine, CHƯA thi công D (2026-12-04 ICT)

**Trạng thái: chưa hoàn tất 6B.** Lát này hoàn thành kiểm nền chín bộ và đối chiếu điểm xét D; không thay engine, không nối queue một phần, không nâng nhãn. Không được dùng bảng xanh dưới đây làm bằng chứng D đã port. Main đầu lượt: `ecfb51cadc1dc00934c48077d6bf41db7a983ee0`; production entry `main.js?v=6b9-u2`. Helper GitHub `api` vẫn rỗng/TypeError, nhưng GitHub web đọc và sửa được; đây không phải blocker thi công.

### Baseline production trước mọi thay đổi engine

Chạy native ES modules trên https://hong-tran-ky.web.app/ ngày 2026-12-04; từng suite trả `failures: []`. Không thay assertions, không import oracle vào luồng chơi, không sửa state đời chơi hay ghi cloud.

|Module js/*-tests.js|Hàm|tested|failed|
|---|---|---:|---:|
|world-quarter|runWorldQuarterTests|2268|0|
|economy-quarter|runEconomyQuarterTests|85074|0|
|merchant-quarter|runMerchantQuarterTests|2088|0|
|merchant-extended|runMerchantQuarterTests|9306|0|
|family-quarter|runFamilyQuarterTests|8677|0|
|office-quarter|runOfficeQuarterTests|40779|0|
|office-manual|runOfficeManualTests({dom:true})|2295|0|
|politics-quarter|runPoliticsQuarterTests|5378|0|
|professions-quarter|runProfessionsQuarterTests|13567|0|
|**Tổng**||**169432**|**0**|

Đây là fixture/oracle nền, không phải QA toàn hệ D hay chơi đến kết cục. Sau bất kỳ thay đổi engine nào phải chạy lại cả chín.

### Đối chiếu nguồn D đã đọc lại — không phải mã đã chuyển

Nguồn CHỈ ĐỌC https://bach-the-phu-sinh.violettt5504.workers.dev/ ; `document.scripts[12]` inline-8. Các dòng dưới tính từ đầu script. Không thao tác gameplay hay sửa site gốc.

1. `nextTurn` L12504+: số quý/bấm theo tuổi trước vòng; tăng tuổi/con/phối ngẫu và `familyKinYear` tại ranh năm, rồi lifetimeTurns; hậu vận hoạt động nghề đến hạn, trạng thái thai sản, `rebellionQuarter -> worldQuarter -> realmQuarter -> travelQuarter -> entAdvanceYear` (riêng ent ở ranh năm) -> `siTuQuarter -> ugQuarter` -> thu nhập nghề -> công xưởng/ủy quyền thai sản -> `farmQuarter -> ngheQuarter -> merchantQuarter` -> khoản vay con rể đến hạn -> `familyAdvanceQuarter -> royalMarriageQuarter -> fertilityQuarter -> estateQuarter -> budgetQuarter -> familyMortalityQuarter` -> tăng trưởng ngẫu nhiên/hao mòn tuổi già -> giảm hạn tù. Chỉ nối những hệ trong phạm vi; các hook ngoài phạm vi phải ghi rõ, không tự dựng no-op rồi nhận parity.
2. Sau vòng quý L12672+: đặt AP theo tuổi hiện tại; tên trẻ mới sinh khi HP>0; mai mối đúng age19/step0/chưa spouse; tử vong HP<=0 hoặc age>=95; tranh chuyển chương đúng step0 và tuổi8/15/25/40/60 (`STAGE_ART` L13351–13355). **Không dời death lên trước mọi guard rồi nhận là đúng nguồn.**
3. Chuỗi ưu tiên sau guard: tang -> nhân quả -> crisis Thương -> hậu vận Nông -> chương chuyện -> rạn nứt gia môn -> tám event gia đình -> royal marriage -> fertility pending -> expansion pending -> estate pending -> rebelAfterTurn -> ancestral -> expansion random -> estate random -> fertility random -> appearance gift -> Nghệ spontaneous -> elite -> sĩ tử -> ug -> random chung. Các nhóm royal/estate/appearance/ug ngoài phạm vi không được mở thêm trong D. Bảo toàn vị trí tương đối của những nhóm được port; ghi riêng những hook chưa port thay vì nhận đủ parity toàn game.
4. `triggerPendingConsequence` L10967+: lọc `dueTurn <= lifetimeTurns`, sort urgent trước, stage cao trước, dueTurn sớm trước; `triggerStoryChapter` L11152+: dọn target sai/quá tuổi/đã xem, ưu tiên urgent đã đến hạn và đủ minAge, kiểm appropriate rồi mới trình bày. Chỉ thay vị trí lời gọi không thay thế được việc port schema và các bộ lập lịch/resolve tương ứng (`scheduleConsequence` L10873, `resolveCausalEncounter` L10916, `scheduleStoryChapter` L11087).
5. `triggerFarmConsequence` L10423–10467 cũng sort urgent/stage/dueTurn như trên. Stage2 có effect, log và lời kết riêng; chọn phản hồi stage1 đặt stage2/dueTurn ngay hiện tại, đưa vào `queueImmediateOutcome`. Không được chỉ chờ lần bấm tiếp theo.
6. `rebelAfterTurn` L12325+: pending -> final khi warTurns>=12 -> xác suất .31 cho plot/war/aftermath. `rebelAncestralTurn` L12412+: có ancestralRebellion, age>=16, roll<.055, chỉ chọn episode chưa seen. Tám episode L12402–12411; truyền đời `rebelLegacyForChild` L12432+. Cần port dữ liệu và validator chứ không chỉ log một nhãn di họa.
7. `queueImmediateOutcome` L13417+: life unshift, nhóm khác push; `triggerImmediateEventConsequence` L13422+: không mở khi deathPending/practice/modal đang hiện; map life/farm/story/world/estate/rebel, drain tới handler đầu tiên mở được. Cần adapter lưu/load và UI theo ngữ cảnh U, không lưu closure.
8. Random L12726+: .08 risk; .08–.20 kỳ ngộ; .20–.68 life event; .68–.80 Nông có thêm farmEvent; còn lại nhật ký tuổi<=15 với nhánh gia đình35%/bản thân65%, người lớn lời bình yên. Death check lại sau tác động. Giữ một lần rút sau toàn lượt, không một lần/quý.

### Tám sự kiện gia đình: sai khác hiện tại cần sửa nguyên khối

Nguồn bảng `FAMILY_EVENTS` L7659–7691 và `applyFamilyEventEffect` ngay trước `triggerFamilyEvent` L7706. Tám id: female_husband, female_junior, matrilocal, male_consortrift, secondary_child, household_shortage, daughter_estate, heir_duty. Nguồn: spouse và age>=18; một lần xét **sau lượt bấm**, roll<.13; từng `when()` riêng; cooldown12 lifetimeTurns, riêng heir_duty chỉ một lần. Ghi seen bằng lifetimeTurns ngay khi mở. Chọn: effect gốc; affection cộng round(harmony*.55), bond con cùng nhà dưới18 cộng round(harmony*.2); riskChance clamp(.08,.85,(60-harmony)/100+(choiceIndex===2?.2:0)); branch=(risk?3:0)+floor(random*3). Lời hệ quả trong cùng lượt, không phải tự chế thêm dueTurn cho tám event này.

Hiện `annualDynasty` vẫn xét .45 ở ranh năm; `engine` gọi qua annualSystems. Không tương đương nguồn .13 sau lượt. Cần thay cả điểm xét, when/cooldown/seen/effect/nhánh chữ, giữ được event qua JSON và UI U; không chỉ chuyển annualDynasty sang chạy mỗi quý.

### Stability và độ dài log — kết luận kiểm toán, chưa thay code

Tìm toàn inline-8 theo chuỗi `stability`: có create/sanitize L8174/8181; world L8235; kế vị L8251; hồi phục realm L8257; expansion consequence L8368 và food L8375; hiển thị L8473; kế thừa L13155. **Không thấy công thức tiêu thụ trực tiếp stability trong nghề Y/Nông/Nghệ hoặc chuỗi nextTurn D đã đọc.** Chưa có bằng chứng để thêm công thức nghề; không tự chế. Expansion là hook ngoài phạm vi hiện tại, không dùng D để âm thầm mở hệ khác. Đây là kết luận trong snapshot inline-8, không suy rộng sang mọi tệp ngoài.

`addLog` L2607–2617: state.logs gồm age/period/text/type, unshift rồi pop nếu length>120. Rebuild `engine.record` dùng age/text và slice(0,200); nhiều log sink ở main/dynasty/professions cũng còn200. Khác biệt 200/120 đã xác nhận, **chưa giải quyết**. Nếu đổi phải đồng bộ tất cả sink liên quan, adapter/save/UI và test biên120/121, không chỉ thay một hằng số trong engine.

### Checklist bắt buộc còn mở sau checkpoint này

- [ ] D nguyên khối: trình tự quý/guard/scheduler toàn hệ trong phạm vi, hàng đợi immediate và dueTurn, ancestral và truyền đời, tám sự kiện gia đình, quyết định log120/200, validator/save/load; công thức/chữ verbatim, adapter ghi rebuild.
- [ ] Bộ kiểm D riêng cho collision nhiều queue, urgent/stage/dueTurn, không rút lại trong từng quý, một modal/lần, HP0/95, tên/mai mối/chương, nhánh gia đình/cooldown/heir; rerun cả chín suite trước/sau trên production.
- [ ] Commit D rõ ràng, nâng query main.js/dependency thay đổi engine, đợi Actions deploy xanh rồi nghiệm thu production. Checkpoint tài liệu này không phải commit D.
- [ ] Đời QA thật tới kết cục không sửa clock; bản ghi BXH mới và portraitId trên bục, trang chủ và bxh.html; không dùng record đời cũ làm bằng chứng lượt này.
- [ ] QA14/15; save/load local; cloud cùng lifeId/lifetimeTurns; chat chỉ mở;390px; console trong vùng quan sát; screenshot bằng chứng sau D.
- [ ] Chỉ nâng nhãn 6B hoàn tất và sửa Thông tin bản dựng khi đúng thực trạng. Giữ UI U và đầy đủ khoảng trống ngoài phạm vi, không gỡ cảnh báo D khi D chưa làm.

Lát này dừng tại checkpoint kiểm nền/đối chiếu có thể tái sử dụng, không để engine D nửa chừng. Không có QA đời kết thúc/BXH/portraitId hay screenshot sau D; không tuyên bố đã nghiệm thu toàn6B. Không thay Rules/config/gói/khóa localStorage, không tạo tài khoản và không gửi chat.


## 6B-11 — D nguyên khối và nghiệm thu toàn 6B (2026-12-04 ICT)

**Kết luận mới thay checkpoint 6B-10: 6B hoàn tất trong phạm vi đã chốt, không phải parity toàn bộ game gốc.** A/B/C đã có từ các lát trước; D đã triển khai và chạy production, giữ U. Các mục chưa làm của toàn game ở dưới vẫn là khoảng trống, không được hiểu nhãn này là đã chuyển chúng. Không sửa game gốc, Rules/config/gói Firebase hay khóa localStorage; không tạo tài khoản, không gửi chat.

### Phân loại mã và nguồn

Nguồn chỉ đọc: https://bach-the-phu-sinh.violettt5504.workers.dev/ , document.scripts[12] (inline-8, 1.160.740 ký tự). Dòng nguồn tính từ đầu script, như bản đồ 6B-10. Baseline repo 85c4553002b5f99ef94687fa00ebde1a84f856ac. GitHub web dùng để đọc/sửa/commit vì helper api rỗng; không coi lỗi helper là blocker.

| Hạng mục | VERBATIM từ nguồn | Phần REBUILD/tích hợp |
|---|---|---|
| Hậu vận | scheduleConsequence L10873, resolveCausalEncounter L10916, triggerPendingConsequence L10967; triggerFarmConsequence L10423–10467: dueTurn<=turn, urgent trước, stage cao trước, dueTurn sớm; stage2 có lời/effect riêng và kết cùng lượt | Adapter state và RNG, khung lựa chọn U; core L505+, L3686+, L3780+ |
| Chương chuyện | scheduleStoryChapter L11087, triggerStoryChapter L11152: minAge/appropriate/seen, dọn target sai/quá tuổi | Adapter modal/JSON; core L3964+ |
| Tám event gia đình | FAMILY_EVENTS L7659–7691, applyFamilyEventEffect L7693, triggerFamilyEvent L7706: điều kiện từng when, .13/lượt bấm, cooldown12 lifetimeTurns, heir_duty một lần, seen khi mở; affection round(harmony*.55), bond round(harmony*.2); risk clamp(.08,.85,(60-harmony)/100+(index===2?.2:0)), branch=(risk?3:0)+floor(random*3), lời hệ quả và effect | Không còn rút .45 theo năm; nguồn dùng qua adapter, core L3593+/L3606+. Không gọi annualDynasty mỗi quý để giả nhịp |
| Chính biến/di họa | rebelAfterTurn L12325, ancestral L12412 và8episode L12402–12411, rebelLegacyForChild L12432+; dữ liệu/schema và điều kiện nguồn | Nối vào vị trí sau các queue trong phạm vi; core L4028+/L4047+. Thay di sản tự chế cũ, không thêm -10 fame/-20% tiền |
| Immediate | queueImmediateOutcome L13417, triggerImmediateEventConsequence L13422: life unshift, nhóm khác push, không chồng modal/death/practice; drain tới handler mở được | Hàng đợi serializable, dispatch sau transaction commit; core L2214+/L4101+ |
| Nhịp tích hợp | Điểm xét nextTurn L12504+, guard L12672+, random L12726+; một lần rút sau lượt, không mỗi quý | Engine advance core L4212+ là REBUILD ghép các module đã port theo thứ tự tương đối nguồn, không tuyên bố chép nguyên nextTurn toàn game |
| Nhật ký | addLog L2607–2617: tối đa120 bản ghi age/period/text/type | queueLog core L2208+, các sink chia sẻ và normalization/save/UI theo cấu trúc mới; test120/121 |

Dữ liệu life event300 gốc +130 extra và280 causal ID được đưa vào bundle; các công thức/điều kiện/lời kể trong các hàm nguồn trên được giữ, tên biến/module và lớp adapter là rebuild. Không suy rộng nhãn VERBATIM sang toàn bộ bundle hay các hệ đã rebuild từ trước.

Thứ tự quý trong phạm vi: tăng tuổi/con/phối ngẫu ở ranh năm, familyKinYear, lifetimeTurns; hậu vận hoạt động nghề đến hạn/thai sản; rebellion -> world -> realm -> travel -> ent tại ranh năm -> sĩ tử; thu nhập -> công xưởng/ủy quyền -> Nông -> Nghệ -> Thương -> khoản vay con rể -> familyQuarter -> budget -> mortality -> tăng trưởng/hao mòn -> hạn tù. Bỏ các hook ngoài phạm vi được liệt kê dưới, không dựng no-op rồi nhận parity.

Sau vòng: AP -> tên trẻ nếu HP>0 -> mai mối19/step0 -> death HP<=0/age>=95 -> chương8/15/25/40/60 ởstep0; tiếp theo tang -> nhân quả -> crisis Thương -> hậu vận Nông -> chương chuyện -> rạn nứt gia môn ->8family -> rebelAfterTurn -> ancestral -> các tuyến Nghệ/elite/sĩ tử trong phạm vi -> random chung. Giữ vị trí tương đối những tuyến đã chuyển. Resolver giữ một modal, không để nhánh immediate rút lại hoặc mất dueTurn qua lưu.

### Schema và sai khác bắt buộc

- js/6b11-core.js là bundle REBUILD các namespace clock/professionsQuarter/politicsQuarter/dynasty/systems/eventQueue/engine/storage/officeUi/dynastyUi/systemsUi, tránh vòng import. Không nạp test trong gameplay.
- Lựa chọn nguồn được phát lại theo recipe cố định trên snapshot trước dialog với RNG tape/path; JSON chỉ lưu dữ liệu, không lưu code/closure. Validator D kiểm queue/modal/replay; save trước D từ chối an toàn, không đổi khóa localStorage.
- UI U vẫn dùng accordion, các hệ phụ gấp mặc định, sự kiện có lựa chọn trong ngữ cảnh; kỹ thuật ở Thông tin bản dựng đóng mặc định. Chuyện nguồn trình bày text-first; art ID giữ trong dữ liệu, không tái tạo toàn bộ modal/art UI gốc.
- Định giá hòa ly chỉ có tiền mặt: không thêm tài sản/nhà đất ngoài phạm vi. Metadata sính lễ được chuẩn hóa null để tránh NaN. Không có danh mục chân dung NPC; NPC cầu hôn dùng portraitId null. Đây không phải thiếu portraitId của nhân vật người chơi/BXH.
- Các hook royal marriage/royalCourt, fertility mở rộng, expansion/estate, appearance gift và ug ngoài phạm vi không được thêm; Tú Bà, Đạo tặc, nhà đất, shop, dung nhan vẫn chưa làm. Không nhận parity toàn game.
- Không thêm công thức stability cho Y/Nông/Nghệ: kiểm toán snapshot nguồn ở 6B-10 không thấy tiêu thụ trực tiếp. Không lấy expansion làm cớ mở thêm hệ.
- Công việc sĩ tử/hành động thường và renderer/save vốn là rebuild tiếp tục được ghi đúng; nhãn hoàn tất 6B không xóa những khác biệt này. Bỏ maternity delegation trùng lặp trong tích hợp.

### Commit và deploy

1. badcde438ef3c6ecd3b017e51dcfed9909471a2e: bộ D trước engine, js/event-queue-tests.js.
2. 582ebef8cd03a418c158345502e6c8f99903d939: js/6b11-regression-tests.js, chín bộ assertions không sửa; đổi đường import sang namespace core mới. Các file test cũ vẫn là snapshot baseline, không dùng chúng để giả nghiệm thu engine mới.
3. a0494a60b38c47ab2eca866b97732dac96f71601: js/6b11-core.js, D nguyên khối.
4. 48ec0affa583c151902a86b65a82090bb9da2732: js/main-6b11.js, U + adapter D.
5. a4a55bcd6155540338beeb58e3f20a541335f2f6: index kích hoạt main-6b11.js?v=6b11-d1.
6. 9a750fd: cập nhật nhãn phạm vi và khoảng trống trong Thông tin bản dựng; query entry cuối v=6b11-d2. Core vẫn v=6b11-d1 vì không đổi engine ở bước nhãn.

Actions core #157 Success: https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47257311613 ; entry #158 Success: https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47257391618 ; activation #159 Success đã quan sát. Nghiệm thu dưới chạy trên https://hong-tran-ky.web.app/ sau activation, không chỉ import data URL tạm.

### Chín bộ kiểm trước/sau và D

Baseline trước sửa engine và production sau D đều 169432/0, failures=[] từng bộ. Rerun sau QA kết đời lúc 10:25–10:27 ICT vẫn toàn bộ xanh:

| suite | tested | failed |
|---|---:|---:|
| world-quarter |2268|0|
| economy-quarter |85074|0|
| merchant-quarter |2088|0|
| merchant-extended |9306|0|
| family-quarter |8677|0|
| office-quarter |40779|0|
| office-manual (dom:true) |2295|0|
| politics-quarter |5378|0|
| professions-quarter |13567|0|
| Tổng chín |169432|0|
| event-queue D |3481|0|

D12nhóm: log120-all-shared-sinks48; eight-family-verbatim-effect-and-JSON2112; family-gates-cooldown-point11; urgent-stage-dueTurn-order1152; causal-immediate-two-stages-save84; collision-global-priority9; immediate-order-and-blockers9; age-name-death-stage-AP18; ancestral-and-transmission7; malformed-D-save-rejection6; story-minAge-appropriate-seen8; rupture-name-proposal-JSON17. Tất cả failed0. Fixture/oracle không thay thế bằng chứng UI sau đây.

### QA production đời thật và fixture chân dung

- Lê QA D 6B11, Nam, lifeId2355b050-3f99-4e73-ade0-338db31fc41e: chơi UI từ4 tới chết34, không sửa clock hay stats.14tuổi/AP1/turn56 và58;15tuổi/AP2/turn60. Chapter15, tang lễ mẹ và các causal2stage cùng lượt đều đi qua lựa chọn thật. Kết Bình Phàm Nhất Sinh, turn138, log120, score5549, năm31. Record mới có portraitId clean-m-07, hạng18 tại lúc kiểm; không giả rằng đời này nằm trên bục/top10.
- Save/load local ở15: toàn JSON trước/sau bằng nhau,31188bytes; lifeId/turn60/modal chương giữ nguyên. SDK đọc own cloud save có cùng lifeId/lifetimeTurns60/modal. Không đọc token/mật khẩu.
- Để kiểm đúng bục và bxh.html, tạo đời QA thứ hai Vũ QA D 6B11 podium fixture, Nữ portrait12, lifeIdb66395ae-7ed3-4404-970b-f82b2d9aaa81. Fixture duy nhất lúc4tuổi/turn16: money=100000000, hp=100; không đổi clock, tuổi, RNG, kết cục hoặc score/BXH. Sau đó bấm UI bình thường tới chết69/turn278, Bình Phàm Nhất Sinh, tiền99940703, score60835,năm66. Đây là record QA có fixture, không thành tích chơi tự nhiên.
- Record mới thứ hai lên hạng1 thật. Trên bục trang chủ và https://hong-tran-ky.web.app/bxh.html đều hiện đúng tên/60835, img ./assets/portraits/clean-f-12.png, complete=true,naturalWidth1086; screenshot từng trang. Không dùng ảnh của đời cũ làm bằng chứng.
- Iframe cùng origin cho QA390 đã tạo một cloud session đồng thời: phát hiện revision conflict, giữ local an toàn; sau gỡ iframe, chọn rõ Giữ nhân vật máy này trong dialog hòa giải, đồng bộ thành công. Không ghi đè âm thầm hoặc đổi revision bằng tay.
- Chat popup mở, input0 ký tự, đóng; không gửi. 390px là browsing-context viewport iframe thật innerWidth390/clientWidth375/scrollWidth375/body375, không tràn; không phải chỉ thu hẹp container. Quan sát listener error/unhandledrejection sau cài đặt đến cuối đời đầu và cuối đời fixture: []; không nhận đã quan sát mọi startup console.
- Screenshot task:14tuổi,15tuổi, chat mở, viewport390, bục trang chủ và bxh.html. Tài liệu không công khai ảnh/tài khoản riêng qua host khác.

### Checklist chốt 6B-10

- [x] D nguyên khối: tích hợp quý/guard/queues/dueTurn/immediate/ancestral/truyền đời/8family/log120/schema.
- [x] D riêng trước commit engine; chín suite trước/sau trên production,0 lỗi.
- [x] Commit D rõ và entry query mới, Actions activation xanh trước QA.
- [x] Đời UI tới kết cục không sửa clock; hai record mới, chân dung bục/home/bxh có fixture công khai ghi rõ.
- [x]14/15, local, cloud turns, chat chỉ mở,390px, vùng console và ảnh.
- [x] Nhãn 6B hoàn tất chỉ trong phạm vi; U giữ, không che các sai khác/hệ ngoài phạm vi.

Các section cũ là lịch sử tại thời điểm viết, kể cả cảnh báo D chưa làm ở checkpoint6B-10; trạng thái mới là section6B-11 này. Không còn hạng mục D mở trong phạm vi. Không suy rộng bộ kiểm hữu hạn thành chứng minh không thể còn bug.


### Hiệu đính nhãn cuối 6B-11

Entry cuối main-6b11.js?v=6b11-d3 (core vẫn v=6b11-d1). Sau QA phát hiện mô tả lịch sử trong archive vẫn nói di họa -10/-20%, nghề kết toán năm và queue còn thiếu; đã sửa riêng trình bày để khớp code D, không thay engine hay assertions. Index commit 5955cfb trước đó là query d2; d3 thay thế để tránh cache. PARITY commit c052283 chứa toàn bộ bằng chứng trên; hiệu đính này không thay các kết quả kiểm/QA.

## 6B-12 — chỉ ảnh/khuôn mặt theo tuổi (2026-12-04)

Phạm vi mới chỉ mở ảnh theo tuổi, KHÔNG mở chỉ số/shop/quà/sự kiện dung nhan. Bản gốc CÓ cơ chế ảnh trẻ em 6/10/15 và lão hóa35/45/50/60/65. Bằng chứng inline-8 L2822–2880 và creator-decoded L731/L771/L851–864; chi tiết, inventory, mapping, QA fixture và khác biệt: [PORTRAIT-AGE.md](./PORTRAIT-AGE.md).

Đã deploy main-6b11.js?v=portrait-age-2 (02d991c), Actions#174Success; core6b11-d1 không đổi. Trước/sau final production:10suite172913/0, portrait2698/0. Đời QA Lý QA Tuổi6B12 qua7/11/15/35 tự nhiên; từ35 có fixture HP/tiền để kiểm65/BXH, không đổi clock. Record mới134858,clean-m-06,home/bxh đềuhạng1. BXH giữ base portraitId, KHÔNG lưu/render composite lớp tuổi; không sửa Rules để mở metadata. Không suy rộng nghiệm thu này thành toàn hệ dung nhan hoặc toàngam

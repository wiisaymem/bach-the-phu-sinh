# Bách Thế Phù Sinh — rebuild vòng 3

Bản chơi: https://wiisaymem.github.io/bach-the-phu-sinh/

Đối chiếu và triển khai ngày 03-12-2026 (Asia/Ho_Chi_Minh). Thuần client, không đăng nhập game, không máy chủ lưu game.

## Kết quả phạm vi

- 36/37 bản ghi ending từng khóa đã có hệ và điều kiện thực thi; thêm **Gia Đạo Hưng Long** (rebuild), tổng **43 ending có đường chơi** gồm 6 từ vòng 2. Một điều kiện vẫn khóa: **Nhất Phẩm Quyền Thần**. Đây là khả năng mở qua gameplay, không phải tuyên bố đã tự chơi đủ 43 kết cục.
- Giữ CSS đỏ-vàng tetoiteta; thêm module dynasty, dữ liệu, UI và portraits-pack-dynasty.
- Khoa cử: Khảo Hạch từ 8 tuổi → Hương từ 15 → Hội sau Cử Nhân một năm → Đình sau Hội một năm. Giữ bảng lệ phí/lộ phí/tá túc gốc, có hệ số quê gần/xa kinh. Trượt vẫn mất phí, một kỳ mỗi năm. Đỗ ba kỳ Hương/Hội/Đình đứng đầu mở Tam Nguyên ngay, không phải chờ chết.
- Văn/Võ quan: 9 phẩm và ngưỡng thăng chính xác từ OFFICE_TRACKS gốc; công, liêm, tín, võ, quân công, sĩ khí, thâm niên, bê bối. Phải làm công vụ trong năm mới nhận lương năm sau; bỏ nhiệm sở mất tín và có thể giáng phẩm. Hối lộ có rủi ro đình chức/giáng phẩm. Elite gây tác động trực tiếp bằng hiệu ứng gốc.
- Gia môn: kết duyên chính phối và tiểu phòng, cầu tự theo tuổi mẹ, thai sinh năm sau, giới tính, tuổi, đích/thứ, cha mẹ, chỉ số con; chi phí nuôi, gia hòa, tín nhiệm, 8 FAMILY_EVENTS; dạy con và chỉ định kế vị. Kết đời có con trưởng thành cho nhập vai đời kế, lưu cây tổ tiên và con trong hồ sơ gia đình. Không cần quyền cloud/ticket; đây là thay thế client-only được ghi rebuild.
- Y/Nông/Nghệ: đủ hành động, tài nguyên và thăng tiến để thực thi ngưỡng ending, không chỉ đổi nhãn nghề. Nghệ giữ ngưỡng tuổi/kỹ năng/danh tiếng/số buổi gốc; Y giữ ngưỡng học vấn/danh vọng/y thuật/cứu người và chi phí y quán gốc.
- Chính biến: 4 tuyến Văn/Võ/Thương/Dân, ngưỡng khởi binh gốc (trí ≥85, quý tộc danh ≥70), quân lực/liên minh/tài chính/dân tâm/lương/tình báo, 60 cảnh gốc; 3 năm chiến sự tương đương 12 quý; giữ công thức điểm và bộ chọn 18 fate gốc (6 thắng, 6 hòa, 6 thua). Không có nút chọn trực tiếp ending. Khởi binh mới truyền di họa cho con. Bốn phe gốc có thể kết giao; mô phỏng ảnh hưởng phe còn đơn giản.

## Gốc và phần cân bằng rebuild

Nguồn gốc chỉ được đọc HTML/JS/ảnh, **không đăng nhập, không chơi, không thay đổi**:

- https://bach-the-phu-sinh.violettt5504.workers.dev/ — EXAM_COSTS, examAllowed0, OFFICE_TRACKS, CAREER_TRACKS, FAMILY_EVENTS, COURT_FACTIONS, CHILD_PORTRAITS, REBELLION_SCENES, rebellionRequirements, rebelPowerScore, rebelFinish, điều kiện kết đời.
- https://bach-the-phu-sinh.violettt5504.workers.dev/elite-intrigue-events.js — đủ 80 tình huống và 4 quyết sách mỗi tình huống.
- Ba ảnh gốc từ assets/childhood/child_00.webp, assets/events/end-tam-nguyen.webp, assets/events/home-rivalry.webp được nhúng data URI trong js/portraits-pack-dynasty.js, **không hotlink**. Tranh tuổi thơ là minh họa chung, chưa tách đầy đủ ảnh theo giới/nhóm tuổi.

**Các bổ sung/đơn giản hóa được gắn nhãn rebuild, không giả là dữ liệu gốc:**

- Thi chấm tự động: xác suất đỗ min(97%,25%+trí×0,7%); trí 90 đứng đầu Hương, 95 đứng đầu Hội/Đình khi đỗ. Chưa dựng lại quiz Khảo Hạch, văn sách 15 giây, ghép 16 mảnh Thi Hội, nối từ Thi Đình. Võ nhập chức bằng võ ≥60, chưa có hai minigame thi võ gốc.
- Nhịp năm thay quý: lương quan và một số nghề =4 kỳ; công vụ, học, y án, diễn, ruộng và tăng chỉ số/hành động cân bằng lại. Tần suất elite 32%/năm, tăng 50% khi biên chiến/tăng thuế; gia môn 45% năm nếu có sự kiện đủ điều kiện.
- Kết hôn ≥18 tuổi, người phối ngẫu sinh tên cố định từ cặp tên minh họa, lễ 1600; tối đa 2 tiểu phòng và 12 con. Xác suất thai tuổi gốc .17/.15/.115/.07/.025 (18–24/25–29/30–34/35–39/40–44) quy đổi 1−(1−p)^4, sinh năm tiếp. Chưa có đầy đủ mai mối/phẩm chất/ly hôn/khả năng sinh sản/tang lễ và hôn nhân hoàng gia gốc.
- Người kế nghiệp nhận 70% tiền, giữ quê và gia phả, không giữ chức/nghề/công trạng; di họa sau khởi binh trừ thêm 20% tiền nhận và 10 danh. Chưa phục dựng đầy đủ di họa nhiều thế hệ của gốc.
- Quyết sách 60 cảnh chính biến là hiệu ứng rebuild, tên/cốt cảnh gốc. Elite 80 tình huống dùng cả chữ và bảng hiệu ứng gốc. Đơn giản hóa hậu chiến: giữ số phận, đình chức/tịch thu nếu thua, chưa đủ chuỗi hậu chiến hay xử tử ngẫu nhiên và triều đại mô phỏng sâu.
- Thương tổng tài sản để dự chính biến hiện chỉ tính tiền + quỹ (không cộng tồn kho); bảo thủ hơn gốc, không nới ngưỡng 6 triệu.
- Rút quân giữ dân (Võ quan): giảm 15 quân công, tăng liêm/sĩ khí 3, chiếm hành động; bổ sung rebuild để có hậu vận mất quân công thay vì giả điều kiện Nhất Phẩm Võ Thần. Cần giảm quân công dưới 80 sau khi đạt nhất phẩm nếu muốn tránh ending Trấn Quốc ưu tiên cao hơn.

## Ma trận đầy đủ 37 điều kiện

Giữ thứ tự ưu tiên kết đời gốc theo nghề; chính biến đã có kết quả ưu tiên cao nhất. Ending Tam Nguyên được ghi ngay khi đạt, sau đó đời vẫn tiếp tục. Các ending nghề còn lại xét lúc chết/An hưởng (≥60 tuổi). Không nới ngưỡng để đếm đủ.

| Ending | Hệ cần | Điều kiện/diễn giải | Trạng thái |
|---|---|---|---|
| Tam Nguyên Liên Trúng | Khoa cử | Đỗ đầu Thi Hương, Thi Hội, Thi Đình | Đã tích hợp điều kiện; có đường chơi |
| Thiên Hạ Đệ Nhất Nghệ | Nghệ | Nghề nghệ, bậc ≥6, giang hồ, renown ≥90 | Đã tích hợp điều kiện; có đường chơi |
| Giáo Phường Tông Sư | Nghệ | Nghề nghệ, bậc ≥6, giáo phường | Đã tích hợp điều kiện; có đường chơi |
| Bách Hội Danh Nghệ | Nghệ | Nghề nghệ: shows ≥100, renown ≥85 | Đã tích hợp điều kiện; có đường chơi |
| Nghệ Đạo Truân Chuyên | Nghệ | Nghề nghệ: failed ≥20 và > shows*2 | Đã tích hợp điều kiện; có đường chơi |
| Thần Y Tế Thế | Y | Y: saved ≥150, đức hạnh ≥80 | Đã tích hợp điều kiện; có đường chơi |
| Y Tổ Lưu Danh | Y | Y: bậc ≥5, skill ≥90 | Đã tích hợp điều kiện; có đường chơi |
| Lang Băm Di Hận | Y | Y: failed ≥25 và > saved*1.5 | Đã tích hợp điều kiện; có đường chơi |
| Y Thương Cự Phú | Y | Y: clinic ≥3, tiền ≥1.000.000 | Đã tích hợp điều kiện; có đường chơi |
| Ngự Y Quyền Khuynh | Y | Y: bậc ≥4 | Đã tích hợp điều kiện; có đường chơi |
| Đại Điền Chủ Nhân Nghĩa | Nông | Nông: land ≥10, loyalty ≥80 | Đã tích hợp điều kiện; có đường chơi |
| Điền Chủ Mang Tiếng Oán | Nông | Nông: land ≥10, loyalty <25 | Đã tích hợp điều kiện; có đường chơi |
| Điền Trang Hưng Thịnh | Nông | Nông: land ≥8, grain ≥150 | Đã tích hợp điều kiện; có đường chơi |
| Tham Quan Di Hận | Quan trường | Quan: scandals ≥8, integrity ≤20 | Đã tích hợp điều kiện; có đường chơi |
| Thanh Thiên Minh Quan | Quan trường | Văn quan: integrity ≥80, merit ≥80 | Đã tích hợp điều kiện; có đường chơi |
| Trấn Quốc Đại Tướng | Quan trường | Võ quan: glory ≥80, martial ≥80 | Đã tích hợp điều kiện; có đường chơi |
| Nhất Phẩm Văn Thần | Quan trường | Văn quan nhất phẩm | Đã tích hợp điều kiện; có đường chơi |
| Nhất Phẩm Võ Thần | Quan trường | Võ quan nhất phẩm | Đã tích hợp điều kiện; có đường chơi |
| Nhất Phẩm Quyền Thần | Quan trường | Nghề khác đạt nhất phẩm · Vẫn khóa: bảng nghề gốc ngoài Văn/Võ không có nhất phẩm; không nới điều kiện. | KHÓA — bảng nghề ngoài Văn/Võ gốc cao nhất nhị phẩm, không có đường nhất phẩm |
| Khai Triều Tân Đế | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · win · Đoạt được hoàng quyền, nhưng phải giữ dân tâm và bảo vệ ngôi kế vị. | Đã tích hợp điều kiện; có đường chơi |
| Lập Vua Bù Nhìn | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · win · Đưa người khác lên ngai, tự nắm thực quyền. | Đã tích hợp điều kiện; có đường chơi |
| Nhiếp Chính Lâm Triều | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · win · Giữ triều chính bên một vị vua còn nhỏ tuổi. | Đã tích hợp điều kiện; có đường chơi |
| Phế Lập Triều Chính | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · win · Phế vua cũ, lập vua mới nhưng giữ quốc hiệu. | Đã tích hợp điều kiện; có đường chơi |
| Thắng Trận Mất Ngôi | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · win · Đồng minh cướp quyền ngay sau ngày chiến thắng. | Đã tích hợp điều kiện; có đường chơi |
| Đăng Cơ Giữa Loạn Thế | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · win · Mới giành ngai vàng đã phải chống nhiều mũi phản loạn. | Đã tích hợp điều kiện; có đường chơi |
| Thiên Hạ Phân Tranh | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · stalemate · Hai chính quyền tồn tại song song sau nội chiến. | Đã tích hợp điều kiện; có đường chơi |
| Cát Cứ Một Phương | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · stalemate · Giữ được đất riêng nhưng chưa đoạt được kinh thành. | Đã tích hợp điều kiện; có đường chơi |
| Đổi Binh Quyền Lấy Đất Phong | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · stalemate · Giải giáp đổi lấy đất và lời bảo đảm của triều đình. | Đã tích hợp điều kiện; có đường chơi |
| Cải Cách Sau Chính Biến | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · stalemate · Triều đình chịu thương lượng và sửa chính sách hà khắc. | Đã tích hợp điều kiện; có đường chơi |
| Nội Chiến Dằng Dai | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · stalemate · Không bên nào đủ sức dứt điểm chiến cuộc. | Đã tích hợp điều kiện; có đường chơi |
| Chiêu An Có Điều Kiện | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · stalemate · Bị buộc giao quân và đặt người thân làm tín vật hòa giải. | Đã tích hợp điều kiện; có đường chơi |
| Phản Loạn Thất Bại | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · loss · Bị bắt, gia sản bị tịch thu, thanh danh suy sụp. | Đã tích hợp điều kiện; có đường chơi |
| Lưu Vong Chờ Phục Quốc | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · loss · Trốn khỏi quê hương và âm thầm tìm đường trở lại. | Đã tích hợp điều kiện; có đường chơi |
| Mai Danh Ẩn Tích | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · loss · Giả chết, đổi thân phận để tránh mật thám. | Đã tích hợp điều kiện; có đường chơi |
| Bị Đồng Minh Phản Bội | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · loss · Đồng minh bán đứng ngươi để đổi một chức tước. | Đã tích hợp điều kiện; có đường chơi |
| Quy Thuận Lập Công | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · loss · Nộp chứng cứ phản loạn, tìm đường chuộc tội. | Đã tích hợp điều kiện; có đường chơi |
| Gia Môn Liên Lụy | Chính biến: mưu sự → khởi binh → 12 quý → công thức chiến lực + nhóm ngẫu nhiên | Chính biến · loss · Triều đình xử nặng và truy cứu quan hệ gia tộc. | Đã tích hợp điều kiện; có đường chơi |

Nhất Phẩm Quyền Thần giữ khóa vì nhánh ngoài Văn/Võ của CAREER_TRACKS gốc không có bậc nhất phẩm (Thương, Y, Công cao nhất nhị phẩm; Nông tam phẩm; Nghệ và Đạo/Tú Bà không có nhất phẩm). Không tự thêm một chức danh hay cho mọi nghề cấp cao ăn ending này.

## Save, gallery và bảo mật

- Envelope schema 3; version state 3; key save btps-rebuild-v3. Bộ đọc từ chối schema cũ và dữ liệu hỏng/thừa kiểu nguy hiểm, gợi ý Đời mới. Không chuyển cưỡng bức save cũ. Họa quyển/sổ đời v2 vẫn được giữ trên cùng thiết bị.
- Khoa bảng và chính biến có thể ghi thành tựu ngay; kết đời lưu thêm hồ sơ gia phả; reload khớp dữ liệu có kiểu kiểm tra. Ảnh nhúng module, không localStorage nên không phình save vì base64.
- CSP giữ connect-src 'none', script-src 'self', img-src 'self' data:. Không /api, Firebase hay service worker. Chỉ có tải tĩnh Pages và font giao diện như vòng trước.

## Kiểm thử trên Pages sau commit

Chơi tự động bằng chính hàm engine/hành động sản xuất từ tuổi 0, lựa chọn biến cố và hành động thật; không cộng tuổi/tiền/chỉ số hay đặt ending bằng tay. Ba đời riêng:

| Đường | Kết quả thực tế |
|---|---|
| Khoa cử/quan | 60 tuổi, cả Hương/Hội/Đình đứng đầu, Văn quan nhất phẩm; Thanh Thiên Minh Quan; công/liêm/tín 100; mở thêm Tam Nguyên Liên Trúng |
| Gia phả | 60 tuổi, chính phối, 1 con 41 tuổi, gia hòa/tín 100; Gia Đạo Hưng Long; có nút kế nghiệp |
| Chính biến | 41 tuổi, tuyến Văn, đủ ngưỡng khởi binh, qua 12 quý; Cát Cứ Một Phương được ghi gallery |

- Cả ba save/tải lại so sánh toàn bộ JSON state đều khớp; save schema 2 và save hỏng đều bị từ chối.
- Thử kế nghiệp trả state schema 3 hợp lệ, đời 2, một tổ tiên, con 41 tuổi.
- Khung iframe cùng trang Pages có viewport thật 390px: clientWidth 375 (trừ scrollbar), scrollWidth 375; không phần tử tràn ngang. Đây là đo viewport thật của iframe, không thu nhỏ ảnh desktop để giả mobile.
- Ảnh module khoa bảng/gia đạo tải thành công. Trên lượt chơi Pages không có fetch/XHR và không có resource /api/Firebase/service-worker; CSP connect-src none được đọc lại trực tiếp.
- Ảnh chụp kết quả và giao diện 390px được giao kèm báo cáo trong chat. Chưa tự chơi đủ mọi ending ngẫu nhiên; ma trận khả năng mở là đối chiếu code, không phải sổ đã sưu tầm đủ 36.

## Còn thiếu so với gốc

Shop/kinh tế tài sản đầy đủ, cloud/tài khoản/xếp hạng, ghép tóc–áo–phụ kiện, thương theo quý và toàn bộ cửa hiệu/tiền trang/hợp đồng, Công/Tú Bà/Đạo Tặc hoàn chỉnh, minigame thi văn/võ, nhiều bộ chân dung con, phả hệ hôn nhân mở rộng, cơ chế faction/triều đại/hoàng thất/hậu chiến đầy đủ và chuỗi nhân quả nhiều thế hệ. Không gắn nhãn những phần này là đã phục dựng.

# Hồng Trần Ký — rebuild vòng 3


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

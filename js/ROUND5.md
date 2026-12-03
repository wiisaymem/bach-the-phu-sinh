# Vòng 5 — Kỳ ngộ (2026-12-03)

## Nguồn đã đọc, không sửa
https://bach-the-phu-sinh.violettt5504.workers.dev/
Inline script: window.nextTurn, mảng lucks, function addLog.
Đọc thêm kit.js, elite-intrigue-events.js, leaderboard.js: không thấy nhánh kỳ ngộ khác theo tên này. Không truy cập quản trị, không thay dữ liệu gốc.

## Cơ chế bản gốc đã xác nhận
- nextTurn chạy 4 quý nội bộ khi age <14, 2 quý khi age >=14; sau đó mới rút một nhánh sự kiện. Không rút kỳ ngộ từng quý trong vòng lặp.
- Các ưu tiên (đặt tên con, mai mối, tử vong, chuyển giai đoạn, nhân quả, gia môn, chính biến, nghề nghiệp...) có thể return trước.
- Nếu tới lần rút chung: roll <.08 là rủi ro, .08 <= roll < .20 là kỳ ngộ, .20 <= roll < .68 thử sự kiện nhân sinh. Vì vậy 12% là xác suất có điều kiện khi tới nhánh này, không phải 12% mọi hành động.
- Chọn đều một trong ba phần tử lucks. Không có kiểm tra tuổi/nghề/thiên phú riêng trong nhánh kỳ ngộ. Không thấy nút chủ động đi tìm kỳ ngộ.
- Ghi addLog(text, 'lucky'), nhật ký giữ 120 dòng; nhánh này không mở modal/ảnh, không tạo NPC, inventory hay talent. Quý nhân/cổ thư là lời kể, không phải vật thể/nhân vật được thêm vào state.

## Sao chép verbatim
1. Tình cờ cứu giúp một vị lão giả, được tặng 1.500 Văn tạ ơn!
   money +=1500; vir=min(100,vir+2). Đức hạnh +2 không ghi trong lời kể gốc nhưng có trong code.
2. Nhặt được cuốn cổ thư thất truyền, ngộ ra nhiều đạo lý (+2.5 Trí Tuệ)!
   int=min(100,int+2.5).
3. Được quý nhân tiến cử, tiếng tăm lan xa (+4 Danh Vọng)!
   fam=min(100,fam+4).

Đây là dữ liệu và phép cộng client-side; không cần dựng một /api kỳ ngộ. Không thể khẳng định về nội dung server không được client công bố. Không giả lập shop/quyền/credits/admin API.

## Phần REBUILD, không gọi là luật nguyên bản
- Dùng nhịp năm sẵn có: một lần rút khi qua năm, sau kết toán, nhân vật còn sống, không pending/gia môn/chính trị/chính biến đang chờ.
- Giữ khoảng [.08,.20), chọn đều 3 kết quả. Nhánh này thay biến cố tuổi của năm đó, không cộng thêm một biến cố bắt buộc. Không chuyển toàn bộ lịch sự kiện/quý bản gốc sang rebuild.
- Văn trong lời kể gốc cộng vào cùng s.money mà UI hiện là đồng; không tạo loại tiền mới.
- Tiêu đề, icon emoji, bảng đỏ #7C141B/vàng #F5D061, bộ đếm, sổ theo kiếp, ghi thực nhận sau giới hạn là UI rebuild. Không thêm ảnh hay ảnh từ xa.
- engine.js: ENCOUNTERS, encounterState, rollEncounter, renderEncounters; main.js gọi UI. Không thêm global cheat/nút ép kỳ ngộ.
- state.encounters={version:1,lastRollYear,history,counts}; history tối đa 100 (mỗi năm <=1). Không đổi schema 3 hay tên khóa localStorage. Save cũ thiếu trường tự được khởi tạo khi chơi/hiển thị. Save/load và cloud lưu toàn state như vòng 4.
- Cộng đúng thuộc tính/quỹ tiền dùng bởi học vấn, quan trường, thương nhân, lầu xanh và BXH; không tạo thăng chức, tri âm hay tài năng miễn phí mà gốc không có.
- Đời mới/kế nghiệp lấy fresh state, sổ kỳ ngộ bắt đầu lại, không truyền số lần đã gặp từ đời trước.
- Không sửa Firebase config/rules, gói Spark, project ID, repo name, khóa localStorage, Auth/BXH/chat implementation.

## Kiểm thử trên Firebase Hosting sau deploy
https://hong-tran-ky.web.app/
Commit engine e762967; UI a3105b7. Firebase Actions #11: Success, 33s.
https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47043772991

- Dùng phiên QA có sẵn, không tạo tài khoản. Save schema 3 vòng 4 (63 tuổi) tải được và hiển thị sổ rỗng.
- Kiểm thử module deployed với RNG kiểm soát: elder 1000->2500 tiền, vir10->12; book int10->12.5; patron fam10->14. Gọi lại cùng năm trả false.
- Biên RNG: .07999 false; .08 true; .19999 true; .20 false.
- Từng chỉ số ở99 ->100, actual +1; các hiệu quả còn lại không bị cộng sai. Nhân vật chết, pending, gia môn/chính trị/chính biến: false, không gọi RNG.
- 5 mô phỏng module nhiều đời thêm; một số dừng ở biến cố ưu tiên, không giả vờ đã đi hết đời.
- 3 đời thực qua UI, giải quyết lựa chọn và biến cố ưu tiên: đời1 chết80 tuổi, 5 kỳ ngộ (3 elder/1 book/1 patron); đời2 chết70, 7 (4/1/2); đời3 chết59, 9 (2/3/4). RNG tự nhiên, không ép production state.
- Cloud revision20: đối chiếu state.encounters local/cloud bằng nhau, 5 lịch sử đời1. Xóa giá trị save local QA rồi bấm Đồng bộ: cloud khôi phục nguyên vẹn 5 lịch sử và bộ đếm; schema3 giữ nguyên.
- BXH snapshot hiển thị đời1 11223 điểm, đời3 8748 điểm. Chạy nhiều đời liên tục có thể coalesce cloud upload: không khẳng định mọi đời chết rất sát nhau đã có bản BXH riêng.
- Tiền kỳ ngộ dùng chung với thương nhân; joinMerchant thành công, tiền1500 đủ mua hàng, giá thưởng trà tính như trước. Không sửa công thức thi/tài năng/nghề.
- Khung iframe same-origin rộng390px chạy chính production page: innerWidth390, scrollWidth375 <=390; panel và popup chat nằm gọn. Đây là kiểm thử viewport trình duyệt, chưa phải iPhone/Safari vật lý.
- Popup chat mở/đóng được, input/button nằm gọn; không gửi tin công khai và không khẳng định send/receive end-to-end. Danh sách chat trống tại lúc xem.
- Ảnh bằng chứng được trả trong cuộc trò chuyện.

## Giới hạn
Không thêm các kỳ ngộ vật phẩm/tài năng/NPC chỉ vì tên gợi ý; chưa tìm thấy dữ liệu thuộc nhánh kỳ ngộ chứng minh chúng tồn tại. Không tuyên bố đã khôi phục server gốc. Chưa kiểm thử trên thiết bị iPhone thật; chưa test gửi/nhận chat công khai; không regression toàn bộ nghề và mọi ending vòng3/4.

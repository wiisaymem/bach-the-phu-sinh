# Bách Thế Phù Sinh — rebuild vòng 2

Chơi: https://wiisaymem.github.io/bach-the-phu-sinh/

Bản client-only theo quyền tham chiếu dữ liệu/ảnh do chủ dự án cung cấp. Nguồn: https://bach-the-phu-sinh.violettt5504.workers.dev/ (đọc chỉ đọc ngày 02/12/2026; không đăng nhập hay chơi bản gốc). Logic được viết lại thành module, không mang mã máy chủ gốc sang.

## Dữ liệu và phạm vi
- Giữ vòng 1: 54 xuất thân, 16 quê, 6 tài năng, 300 biến cố, 7 thế sự, 28 dung nhan, mỗi lượt một năm.
- COURTESANS: 35 nghệ nhân gốc, tuổi/tài nghệ/nhóm/tiểu sử; 35 ảnh WebP nguyên gốc nhúng data URI local trong 5 module portraits-pack (khoảng 3,09 triệu ký tự), không hotlink. js/portraits.js ghép bộ ảnh. Giao diện GitHub upload PNG trả job 404, vì vậy dùng gói ảnh được viết trực tiếp qua GitHub web, không phụ thuộc các upload chưa xác nhận.
- MERCHANT_GOODS: 3 hàng (gạo, trà, lụa); MERCHANT_ROUTES: 3 tuyến (Thủy Lộ Thương Cảng, Quan Đạo Kinh Thành, Biên Trấn Trà Mã). Giá nền, lô 10, thưởng tuyến, hệ số thế sự và mức phí khai tuyến gốc được giữ làm dữ liệu. Bản gốc không có bảng giá cố định theo từng quê: hệ số chợ/địa điểm là bổ sung rebuild, ghi rõ trong UI.
- ENDINGS: 41 tên/điều kiện hoặc mốc gốc (23 kết đời/nghề/mốc, gồm Tam Nguyên, và 18 kết cục chính biến), cộng 2 kết cục rebuild = 43 bản ghi. **Hiện chơi được 6 kết cục: 4 gốc + 2 bổ sung.** 37 mục phụ thuộc nghề/chính biến chưa dựng chỉ là dữ liệu tham khảo, UI ghi chưa thể mở; không phải 41 ending đã triển khai đầy đủ.

## Cách chơi hệ mới
Giải quyết biến cố trước khi hoạt động. Mỗi năm có 6 hành động, tương tác thường tốn 1 hành động.

### Kỹ nữ / Lầu Xanh
Mở từ 18 tuổi, không khóa xuất thân (không thấy điều kiện xuất thân riêng trong bản gốc). Chọn nhóm/nghệ nhân, thưởng trà, nghe tài nghệ hoặc dự yến. Giá phụ thuộc hạng và tuổi; tăng hạnh phúc, thân mật, có thể tăng trí tuệ/danh vọng như cơ chế gốc. Mỗi người có quan hệ riêng. Sau 36 tuổi có người mới nhận chỗ; sinh tên người thay thế được đơn giản hóa. Thân mật từ 75 và đủ tiền có thể tất toán khế ước, ghi người đã tự do vào Tri âm; không phải cưới hỏi. Chỉ giao lưu nghệ thuật giữa người trưởng thành.

### Thương nghiệp
Theo nghề từ 15 tuổi; +400 đồng thu nhập nghề mỗi năm ngoài thu nhập cơ bản. Mua lô 10, kho tối đa100; bán từ năm kế tiếp. Đổi nơi buôn mất20 đồng/1 hành động. Gửi vốn200/500/1000/3000 theo một trong3 tuyến, quyết toán khi Qua một năm: hoàn vốn và lãi8–22% + thưởng tuyến đã khai; 8% khả năng lỗ8%; thuế2% trên lãi dương. Mở tuyến vĩnh viễn theo phí cost×15 của gốc. Gạo giữ từ4 năm hao6%/năm. Đây là nhịp năm rút gọn, không phải toàn bộ sổ nợ/cơ sở/khế ước/thăng bậc theo quý của gốc.

### Kết đời / Họa quyển
Kết đời khi sinh mệnh cạn, đủ95 tuổi hoặc chủ động an hưởng từ60 (hai bước xác nhận). Gốc đang dùng: giàu >=100 triệu; mất trước18; thọ>=85; bình phàm dự phòng. Hai kết cục thêm: Thương Lộ Lưu Danh (>=3 chuyến, lãi>=500, danh vọng>=10); Tri Âm Một Đời (thân mật>=75, hạnh phúc>=60). Dưỡng sinh80 đồng/1 hành động: +8 sinh mệnh, +1 hạnh phúc.

Ending đã mở và số đời hoàn tất nằm trong localStorage riêng, giữ khi luân hồi. Lưu/tải schema2 có kiểm tra; save vòng1 hoặc dữ liệu hỏng được bỏ qua, không vỡ UI. Không bảo toàn save vòng1. Không có đồng bộ giữa thiết bị.

## Kiến trúc / riêng tư
- data.js: dữ liệu vòng1; courtesans-data.js / merchant-data.js / endings-data.js: dữ liệu vòng2.
- systems.js: nghiệp vụ, systems-ui.js: hoạt động và gallery; engine.js: vòng đời; storage.js: schema2; main.js: kết nối UI.
- Không API/Firebase, không đăng ký service worker; CSP connect-src 'none'. Ảnh chỉ từ repo hoặc data URI. Chạy bằng static server/Pages (module không chạy bằng file://).

## Kiểm thử trên Pages
Lượt Vân Du qua nút giao diện: gặp nghệ nhân tuổi18, vào nghề thương, mua/bán10 gạo, gửi tuyến river; save/tải khớp nguyên JSON gồm kho/vốn chờ. Đến60 tuổi:42 chuyến, lãi4904, danh vọng40,8, đạt Thương Lộ Lưu Danh; gallery ghi1 ending/1 đời. Luân hồi Thanh Hà: tuổi0, quan hệ mới, gallery vẫn giữ. JSON hỏng/schema1/schema2 thiếu trường đều bị từ chối an toàn. Khung iframe cùng nguồn390px đo được scrollWidth375px ở cả tab kỹ nữ và thương nghiệp sau làm mới CSS; nút dùng được. Tài nguyên có version thống nhất để tránh cache CSS vòng1.

## Chưa có so với gốc
Khoa cử/quan trường, các nghề y/nông/nghệ đầy đủ và ending liên quan; chính biến; gia phả/thừa kế; shop; cloud/tài khoản; trình ghép tóc–áo–phụ kiện; bộ tranh sự kiện gallery đầy đủ; cơ sở/nợ/khế ước/thăng bậc thương nghiệp theo quý. Các mục này không được quảng cáo là đã chơi được.

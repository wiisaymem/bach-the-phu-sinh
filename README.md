# Bách Thế Phù Sinh — Rebuild vòng 1

Chơi: https://wiisaymem.github.io/bach-the-phu-sinh/

Bản viết lại client-only theo yêu cầu chủ sở hữu. Dữ liệu và ảnh tham chiếu từ https://bach-the-phu-sinh.violettt5504.workers.dev/ theo quyền sử dụng do chủ sở hữu cung cấp. Không phải toàn bộ source gốc, không phải bản phục dựng đầy đủ. Không cấp thêm giấy phép đối với asset gốc.

## Phạm vi chơi

- 54 xuất thân, 16 quê quán, 6 tài năng, 5 năng khiếu; sinh ngẫu nhiên họ/giới tính/dung nhan.
- Tỷ lệ tầng lớp: Mồ côi 27%, Bần hèn 28%, Bình dân 28%, Trung lưu 8%, Thượng lưu 6%, Quý tộc 3%. Mỗi tầng có 9 gia cảnh. Thiên phú 15%, năng khiếu 10%.
- 300 LIFE_EVENTS gốc chia 6 lứa tuổi, mỗi biến cố có 2 lựa chọn và hệ quả từ 28 nhóm EVENT_ACTIONS. Không lặp trong nhóm trước khi đã gặp hết.
- Sinh mệnh, Trí tuệ, Đức hạnh, Hạnh phúc, Danh vọng, tiền; 7 trạng thái thế sự.
- Mỗi lượt một năm; thu nhập, chi phí, lão hóa và thế sự được đơn giản hóa, KHÔNG đồng nhất cân bằng bản gốc (bản gốc có lượt nửa năm/điểm hành động).
- Kết thúc khi sinh mệnh cạn hoặc 95 tuổi; tổng kết và luân hồi.
- Autosave và Lưu/Tải lại bằng localStorage. Tải lại phục hồi bản autosave gần nhất, không phải slot rollback riêng. Có giữ biến cố chưa chọn. Khác trình duyệt/thiết bị không chia sẻ save.
- 28 ảnh nền dung nhan (19 nữ/9 nam) tách từ pack gốc, lưu PNG trong assets/portraits. Chỉ cắt hiển thị phần khuôn mặt; chưa ghép tóc/trang phục/phụ kiện và chưa đổi dung nhan theo tuổi. Không nhập toàn bộ 273 mục của pack.
- Ba ảnh UI tải và upload vào assets/ui; không hotlink về game gốc. Tên bg-lobby.webp.webp giữ theo tên tệp công cụ lưu.

## Kiến trúc

index.html: khung trang, CSP, điểm vào module. style.css: CSS viết mới theo ngôn ngữ tetoiteta. js/data.js: dữ liệu tĩnh. js/engine.js: sinh nhân vật và vòng đời. js/storage.js: lưu trữ có phiên bản. js/main.js: render và tương tác.

Không giữ API shop/chat/leaderboard/perm/telemetry/poll/feedback; không Firebase, adapter cloud, service worker hay manifest. CSP connect-src 'none'. Fonts tải từ Google Fonts, còn gameplay và save chạy trong trình duyệt. Đây không phải cam kết offline/PWA: lần tải đầu vẫn cần mạng và Google Fonts có thể được tải riêng.

## Chuẩn thẩm mỹ mới — tetoiteta.io.vn

Nguồn https://www.tetoiteta.io.vn/; đo CSS variables/computed styles ngày 02/12/2026. CSS game viết mới, không dán stylesheet của website tham chiếu.

| Vai trò | Giá trị nguồn |
|---|---|
| Nền trang | #7c141b |
| Gradient nền | radial tại 50% 20%: #b91c1c 0%, #8f161d 38%, #630e14 72%, #3a070b 100% |
| Sơn mài sáng / vừa / tối | #3d0a0e / #2b0609 / #160305 |
| Panel | gradient rgba(61,10,14,.95), rgba(36,6,9,.96) 55%, rgba(20,3,5,.97) |
| Card | rgba(66,11,17,.85) |
| Chữ chính / phụ / tiêu đề | #fff7ed / #fed7aa / #fef08a |
| Vàng nhạt / đồng / nhấn | #f5d061 / #d49b35 / #f59e0b |
| Đỏ / đỏ nhấn / ngọc | #c22026 / #dc2626 / #2a7b76 |
| Kem | #fdf4e2 |
| Viền vàng / đồng | rgba(251,191,36,.85) / rgba(212,155,53,.72) |
| Viền vàng sáng | rgba(253,224,71,.85) |
| Nút chính | gradient #fde047 → #facc15 tại 52–55% → #eab308; chữ #1c0506; viền #fef08a |
| Nút thường tối | rgba(30,6,7,.9); chữ #fde68a; viền rgba(245,208,97,.65) |
| Nút giấy | rgba(255,253,247,.95); chữ #3b0c0e; viền #d49b35 |
| Nút đỏ | #8a1c1f; chữ #fef08a |
| Hover CTA đo trực tiếp | giữ gradient/chữ; brightness(1.06), translateY(-1px) |

Font nguồn: Be Vietnam Pro 400/500/600/700/800/900 cho thân trang; Playfair Display 600/800/900 (có italic700) cho một số tiêu đề trang trí; Space Mono400/700 cho chữ số. Nạp từ fonts.googleapis.com và fonts.gstatic.com, không thấy cần tải font local cho nhóm font này. Body nguồn16px400, tiêu đề trang trí đã đo24px900; nút11–12px700–900. Font heading variable có lúc là Be Vietnam Pro nên không coi mọi heading nguồn đều dùng Playfair.

Panel bento nguồn: radius24px, padding24px, gap16px, viền2px rgba(212,155,53,.75), shadow0 18px 40px rgba(0,0,0,.42), nền giấy gradient #fffbf2 → #faf0da55% → #f3e1bd. Khối lớn có bo góc trên56px, padding48px 0 56px, gradient #8f1920 → #701218 → #4c0b0f → #240507. Nhóm sơn mài dùng shadow0 18px 42px rgba(0,0,0,.58), glow0 0 24px rgba(250,204,21,.22).

Nút pill radius9999px; padding nhóm nhỏ2px10px hoặc6px14px; gap4–6px. Transition nút .15s cubic-bezier(.4,0,.2,1), header .3s, nền/chữ body .4s, font .25s. Nút cuộn có bounce1s lặp. Trang có hình trang trí mây/đèn/hoa; game không sao chép các asset trang trí đó.

Áp dụng trong game: nền đỏ radial, panel sơn mài viền vàng đôi radius24/padding24/gap20; typography Be Vietnam Pro14px, Playfair20/26/clamp32–56px, Space Mono cho tuổi/tiền; nút pill tối và CTA vàng; hover đúng1.06/-1px; animation xuất hiện .35s, hỗ trợ prefers-reduced-motion. Texture giấy gốc được hòa nhẹ4%, không quay lại bảng màu giấy của UI cũ.

## Tài liệu riêng — bảng màu và HUD BẢN GỐC

Nguồn HTML/CSS https://bach-the-phu-sinh.violettt5504.workers.dev/ đọc ngày02/12/2026, chỉ đọc. Không chơi game gốc. HUD gameplay bên dưới phân tích từ mã, không phải screenshot đã chơi.

| Vai trò gốc | Hex |
|---|---|
| Nền ngoài | #14110f |
| Giấy / giấy tối | #f6efe2 / #eadcc5 |
| Panel | #fffaf0 |
| Chữ / chữ phụ | #2b2118 / #6b5744 |
| Vàng / vàng sáng | #c6923a / #e5b863 |
| Đỏ son / ngọc | #9e2a2b / #2a6f5b |
| Viền | #c5b08e |
| Nút | nền #332419; chữ #e5b863; viền #c6923a |
| Header | gradient #2b1d14 → #1c130d |
| Nền avatar / rãnh chỉ số | #efe3ce / #dfd1b8 |
| Thanh Trí / Đức / Hạnh phúc / Danh | #2980b9 / #27ae60 / #f39c12 / #8e44ad |

Lưu ý: bảng trên là bộ biến cơ sở đầu stylesheet, đã bị theme cuối file ghi đè; KHÔNG phải toàn bộ màu đang hiển thị. Bảng computed bên dưới mới mô tả theme hiện hành.

Font gốc: Times New Roman, Times, Liberation Serif, Nimbus Roman, serif. Khung app max1120px, viền vàng3px, radius10px; panel padding14/radius8. Layout320px +1fr/gap16, xếp một cột dưới820px. HUD có hero chân dung, thanh chỉ số, biển tên/đời, nút Dung nhan; mở rộng tuổi/nửa năm/thân phận/xuất thân/quê/nơi sống/hôn phối; trait tags; tab Hoạt Động/Học Vấn/Gia Môn; nút qua6tháng và AP trái; hành động/niên ký phải; BXH/chat/cài đặt ở đầu trang. UI mới chỉ giữ chức năng thông tin cần cho slice, không sao chép HUD nguyên trạng.

## Chưa có so với bản gốc

Kỹ nữ, merchant/thương hội chuyên sâu, nghề nghiệp/khoa cử/quan trường hoàn chỉnh, sự kiện elite và chuỗi nhân quả đặc thù, hôn nhân/con cái/gia phả, endings/gallery gốc, shop, cloud save, chat/BXH/quyền/feedback. Kết thúc hiện tại chỉ là tổng kết cơ bản. Chưa có trình ghép273layer dung nhan, childhood theo tuổi, phụ kiện/trang phục. Một số văn bản sự kiện gốc nhắc gia đình/nghề nghiệp nhưng vòng1 chưa có hệ thống trạng thái đầy đủ cho các điều kiện đó. Tài năng hiện áp bonus khởi đầu, chưa tái hiện mọi perk nghề riêng trong mô tả.


### Theme gốc đang hiển thị — computed styles cuối cascade

Đo lại trực tiếp cùng ngày để phân biệt với bảng CSS cơ sở. --bg-dark #16161E, --bg-paper #F7F4EE, --bg-paper-dark #E9E4F6, --ink #16161E, --ink-muted #5C5872, --gold #F28C28, --gold-light #FFC58A, --crimson #2F6FD6, --jade #7A5BC7, --border #C9B8F0. Tên biến gold/crimson không còn phản ánh đúng nghĩa màu trong theme ghi đè.

Body thực tế dùng ảnh bg-lobby trên gradient160deg #1B3A6B → #2F6FD6 55% → #7A5BC7. App giấy #F7F4EE + bg-paper, radius18px, shadow0 12px 40px rgba(22,22,30,.55). Card nhập tên trắng #FFFFFF, radius16px, shadow0 4px18px rgba(27,58,107,.08). Tiêu đề Luân Hồi Đài #1B3A6B,31.2px ở khung desktop đã đo. Nút Nhập Thế gradient #5C93E6 → #2F6FD6 55% → #1B3A6B, chữ trắng, pill999px. Nút giới tính thường trắng/chữ#1B3A6B/viền#D8CBEA/radius12; ngẫu nhiên được chọn gradient#FFF4D6→#FFE7AE,viền#C98A1E. Font vẫn Times New Roman.

## Kiểm thử nghiệm thu ngày 02/12/2026

Nguồn kiểm thử: https://wiisaymem.github.io/bach-the-phu-sinh/ (không phải bản gốc).

- Tạo Vũ Minh Nguyệt, chơi35năm bằng nút UI và xử lý35biến cố. Tuổi35: Sinh mệnh56,Trí21.5,Đức35.5,Hạnh phúc68.5,Danh7.5,tiền2076.
- Bấm Lưu, mở lại trang, Tải lại: chuỗi JSON khôi phục khớp100% bản lưu trước; HUD tuổi35.
- Qua tuổi36, biến cố Tiệc mừng tân gia chưa chọn; mở lại và Tải lại: JSON khớp,2lựa chọn còn nguyên,nút qua năm khóa đúng.
- Tiếp tục UI đến95tuổi: dead=true,hp1.5,bản tổng kết hiện,qua năm bị khóa;niên ký ghi An nhiên tuổi hạc. Không ép tuổi/chỉ số để tạo kết quả này.
- Trong lượt kiểm thử cuối không ghi nhận error event hay vi phạm CSP; ảnh đang dùng tải thành công. Resource Timing chỉ ghi tài nguyên cùng host Pages và Google Fonts CSS; không thấy /api/ hay host game gốc trong lượt đó. Đây là bằng chứng phiên kiểm thử, không phải chứng minh mọi trình duyệt hoặc mọi nhánh.
- Tạo đời mới Trần Tử Hiên:tuổi0,nam,dung nhan7; ảnh assets/portraits/clean-m-07.png tải được.
- Kiểm tra khung nhìn iframe cùng origin rộng390px/cao844px,không phải điện thoại vật lý:layout1cột351px,scrollWidth375<=390;chơi3năm và mở biến cố tuổi4,có2nút lựa chọn.
- Ảnh nghiệm thu được giao trong chat:biến cố36tuổi,kết thúc95tuổi,khung390px,website tham chiếu và lobby bản gốc.

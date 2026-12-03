# Hồng Trần Ký — rebuild vòng 4


Game thuần client, giao diện đỏ–vàng, kiến trúc ES modules trong js/. Đây là bản rebuild, không phải server gốc.


## Chơi và tài khoản
- GitHub Pages cũ: https://wiisaymem.github.io/bach-the-phu-sinh/ (giữ nguyên).
- Firebase Hosting đích: https://hong-tran-ky.web.app/ (URL chính thức).
- Không cần đăng nhập để chơi. Save schema 3 và các khoá btps-rebuild-* được giữ nguyên.
- Trong mục **Hồng Trần Ký · Trực tuyến**, nhập email, mật khẩu ít nhất 6 ký tự và tên hiển thị tuỳ chọn; chọn Đăng ký. Lần sau chọn Đăng nhập; Quên mật khẩu gửi email khôi phục.
- Đăng nhập hợp nhất họa quyển, endings và sổ đời theo ID. Nhánh nhân vật khác nhau có hộp chọn local/cloud/huỷ; không cộng chỉ số hai nhân vật. Bản trước đồng bộ giữ tại btps-round4-before-sync.
- Đồng bộ cloud tùy chọn, local là nền. Bấm Lưu để đẩy cloud ngay, thao tác thường được debounce 4 giây, kết đời đẩy ngay. Nếu báo lỗi, local vẫn còn; bấm Đồng bộ trước khi đóng trang. Không cam kết lưu mạng khi đóng tab ngay lập tức.
- LocalStorage tách theo domain: để chuyển từ Pages sang web.app, đăng nhập cùng tài khoản trên Pages và đồng bộ trước, sau đó đăng nhập trên web.app. Không xoá local cũ trước khi kiểm tra cloud.


## Backend
Firebase JS SDK modular 13.4.0 từ CDN gstatic theo tài liệu chính thức tại thời điểm triển khai. firebase-config.js là cấu hình web công khai, không phải bí mật; không đưa service-account key vào client/repo.


js/firebase-backend.js: Auth email/password, reset password, saves/{uid}, lives, chat_messages, listeners onSnapshot. js/storage.js phát sự kiện sau khi local ghi thành công; js/main.js tải module online độc lập để lỗi mạng không chặn game.


## Security Rules
- saves/{uid}: chỉ chính UID đọc/ghi/xoá, schema 3, payload tối đa 700000 ký tự, revision tăng từng bước, timestamp máy chủ. JSON bên trong là dữ liệu riêng của người dùng, không phải nguồn điểm đáng tin.
- chat_messages: đọc công khai; đăng nhập mới ghi, UID của mình, tên <=40, tin 1–400 ký tự; timestamp máy chủ; chỉ chủ tin được sửa nội dung/xoá. Sửa tối thiểu 3 giây/lần.
- lives: đọc công khai, tạo khi đăng nhập; ID uid_lifeId, trường bắt buộc và giới hạn kiểu/độ dài/điểm; không ai được sửa bản đã gửi. Chủ tài khoản có thể xoá bản của mình.
- limits/{uid}: chủ tài khoản đọc/ghi các mốc server time; getAfter trong batch bắt buộc tối thiểu 3 giây giữa tin mới và 5 giây giữa bản ghi đời mới. Không phải chống spam toàn hệ thống; người dùng vẫn có thể tạo nhiều tài khoản.
- Mặc định mọi collection khác bị từ chối. Không có quyền admin trong client.
- Chỉ mở CSP cho module gstatic/firebasejs và endpoint identitytoolkit, securetoken, firestore, firebaseinstallations; không mở wildcard googleapis.


## BXH rebuild
Điểm = round(tuổi × 100 + (danh vọng + đức hạnh + trí tuệ + hạnh phúc) × 10 + sqrt(tài sản) × 5), chặn khoảng 0–1 tỷ. Hiển thị ending, năm, tên nhân vật + tên tài khoản tuỳ chọn; top 30. Nhãn rebuild-v4. Điểm do client tính: Rules không thể xác minh một đời được chơi thật; không có công thức/chống gian lận server gốc.


## Spark và chi phí
Nguồn: https://firebase.google.com/pricing (kiểm tra 03/12/2026).
Firestore Standard: 1 GiB lưu trữ, 10 GiB egress/tháng, 50000 lượt đọc/ngày, 20000 ghi/ngày, 20000 xoá/ngày. Hosting: 10 GB lưu trữ, 360 MB truyền/ngày. Listener chat/BXH phát sinh đọc mỗi khi có cập nhật; giới hạn 40 tin/30 hàng trên client không xoá lịch sử cũ. Gói Spark không tự chuyển sang tính phí; vượt quota có thể gián đoạn. Backup lịch Firestore yêu cầu Blaze và không bật trong vòng này. Không bật Analytics, Gemini hay nâng gói.


## Triển khai
firebase.json và .firebaserc định nghĩa Hosting static + Firestore rules. Chạy Firebase CLI với project bach-the-phu-sinh: firebase deploy --only hosting,firestore:rules. Kiểm tra release và authorized domain hong-tran-ky.web.app trong Auth. Auto-deploy GitHub cần cấu hình quyền Google Cloud/GitHub trước khi workflow chạy được; không thêm khoá riêng tư vào git.


## Giữ nguyên / ngoài phạm vi
Repo wiisaymem/bach-the-phu-sinh, project bach-the-phu-sinh và khoá localStorage không đổi. Đổi tên hiển thị title, meta description, header, màn mở và UI online thành Hồng Trần Ký. Tài sản/ảnh và các module dữ liệu vòng 3 giữ nguyên.
Chưa làm chat ảnh, shop online, poll, feedback, admin panel, quyền server/chống gian lận authoritative.



## Auto-deploy và domain vòng 4
Workflow .github/workflows/firebase-hosting.yml tự deploy khi push main, dùng GitHub OIDC và service account htky-deploy (không có private key trong repo). Provider chỉ chấp nhận repo wiisaymem/bach-the-phu-sinh và refs/heads/main. firebase.json triển khai game vào site hong-tran-ky, site cũ chuyển hướng HTTP 301 toàn bộ về URL chính thức. Project ID nội bộ bach-the-phu-sinh giữ nguyên. GitHub Pages cũ vẫn giữ nguyên.

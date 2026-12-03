# Hồng Trần Ký — rebuild vòng 4

Game ES modules đỏ–vàng, localStorage schema 3. Repo và các khóa btps-rebuild-* giữ nguyên.

## Chơi
- URL chính thức: https://hong-tran-ky.web.app/
- GitHub Pages giữ nguyên: https://wiisaymem.github.io/bach-the-phu-sinh/
- Hosting cũ bach-the-phu-sinh.web.app redirect 301 mọi đường dẫn sang URL chính thức.
- Không cần tài khoản để chơi/lưu local. Mục Trực tuyến: email + mật khẩu ít nhất 6 ký tự + tên tùy chọn, chọn Đăng ký; lần sau Đăng nhập. Quên mật khẩu gửi email khôi phục.
- Họa quyển và sổ đời chỉ hiện trong màn chơi, không còn khối luân hồi trên trang chủ. BXH công khai; Chat chung mở từ nút nổi thành popup hỗ trợ 390px, đóng bằng nút hoặc Escape.
- Save local là nền; Lưu đẩy cloud, thao tác thường debounce 4 giây, kết đời đẩy ngay. Khi lỗi mạng local vẫn giữ; bấm Đồng bộ trước khi đóng. Không hứa lưu mạng nếu đóng tab ngay.
- Cloud saves/{uid} chứa nhân vật + endings + gallery + sổ đời. Hợp nhất bộ sưu tập theo ID; nhánh nhân vật xung đột hỏi local/cloud/hủy. Backup trước hợp nhất: btps-round4-before-sync.
- LocalStorage tách theo domain. Để chuyển Pages sang web.app, đăng nhập và đồng bộ trên Pages trước, rồi cùng tài khoản trên domain mới; chưa kiểm tra cloud thì không xóa local.

## Backend và bảo mật
Firebase project ID bach-the-phu-sinh giữ nguyên; Firestore Standard production asia-southeast1 (Singapore), Spark. SDK modular 13.4.0 từ gstatic; firebase-config.js là cấu hình client công khai, không có private key.
- saves/{uid}: chỉ chủ đọc/ghi/xóa, schema3, payload <=700000 ký tự, revision tăng1, timestamp máy chủ.
- chat_messages: đọc công khai; đăng nhập mới ghi; UID mình, tên <=40, nội dung1–400; chỉ chủ sửa/xóa. Mốc limits/{uid} bắt buộc batch, tối thiểu3 giây giữa tin mới; sửa tối thiểu3 giây.
- lives: đọc công khai, tạo bởi chủ UID, ID uid_lifeId, trường bắt buộc và giới hạn kiểu/độ dài/điểm; không sửa, chủ có thể xóa; ít nhất5 giây giữa hai đời mới. Mọi collection khác mặc định chặn.
- Không phải chống spam toàn hệ thống hay chống gian lận: điểm do client gửi. Điểm rebuild-v4 = round(tuổi*100+(danh vọng+đức hạnh+trí tuệ+hạnh phúc)*10+sqrt(tài sản)*5), giới hạn0..1 tỷ; top30.
- CSP chỉ mở script gstatic/firebasejs và connect self + identitytoolkit.googleapis.com, securetoken.googleapis.com, firestore.googleapis.com, firebaseinstallations.googleapis.com.

## Deploy
.github/workflows/firebase-hosting.yml tự deploy main bằng GitHub OIDC, không dùng service-account key. Trust chỉ repo wiisaymem/bach-the-phu-sinh nhánh main. firebase.json deploy site hong-tran-ky và site redirect cũ, kèm firestore.rules; Auth authorized domains giữ cũ và thêm hong-tran-ky.web.app.

## QA ngày 03/12/2026
Một tài khoản test: qa.htky.20261203@example.com (QA Hồng Trần Ký). Có thể xóa trong Firebase Authentication; email example.com không nhận thư. Không ghi mật khẩu vào repo.
Đã đăng ký, chơi4 tuổi, lưu, đăng xuất; credentialless context390px ban đầu không có local save tải lại đúng cùng lifeId/9 log và JSON khớp. Chơi đến63 tuổi, kết Bình Phàm Nhất Sinh năm64, BXH9370 điểm. Đăng nhập lại khôi phục gallery ordinary + sổ đời1. Chat gửi/sửa được, ngữ cảnh thứ hai nhận realtime không reload; popup đóng/mở, không tràn ngang. Truy cập save UID khác và ghi chat/lives sai bị permission-denied. Chưa kiểm thử email recovery thực nhận hoặc chống gian lận server.

## Spark
Theo https://firebase.google.com/pricing (03/12/2026): Firestore1GiB, egress10GiB/tháng,50K reads/ngày,20K writes/ngày,20K deletes/ngày. Hosting10GB storage,360MB transfer/ngày. onSnapshot phát sinh reads; giới hạn40 tin/30 hàng không tự xóa dữ liệu cũ. Spark không tự nâng trả phí; vượt quota có thể gián đoạn. Backup lịch cần Blaze, không bật.

## Chưa làm
Chat ảnh, shop, poll, feedback, admin panel, quyền server/chống gian lận authoritative; không có source server gốc.

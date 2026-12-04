# Chân dung theo tuổi — nghiệm thu 6B-12 (2026-12-04 ICT)

## Phạm vi
Chỉ ảnh/khuôn mặt theo tuổi đời. Không port chỉ số nhan sắc, quà/sự kiện dung nhan, shop, editor tùy chỉnh, quan phục hay các nhóm ngoài phạm vi 6B. Không sửa site gốc, Rules/config, gói Spark hoặc khóa localStorage. Giữ U, màu đã chốt và BXH Công Danh.

## Đối chiếu gốc: CÓ, dùng ảnh chứ không chỉ chữ
Nguồn CHỈ ĐỌC https://bach-the-phu-sinh.violettt5504.workers.dev/ . document.scripts[12] inline-8 đúng 1.160.740 ký tự; dòng tính từ đầu script. Đã quét portrait/face/chân dung/khuôn mặt/dung nhan, đọc các cụm tuổi liên quan, không thực thi script lấy từ nguồn.
- L2181 createDefaultChar: portraitSeed=Math.floor(Math.random()*1000000).
- L2822–2835 CHILD_PORTRAITS, portraitSeedFromName, getChildPortrait: ảnh WebP theo giới/pool và seed%length; tuổi<=6 young,<=10 child,còn lại teen.
- L2837–2852 renderCharacterPortrait: age<15 dùng ảnh trẻ em, từ15 chuyển người lớn. L2861 stage 35/45/50/60/65; L2878 truyền age vào iframe creator. L2922 giải thích: “Lão hóa tự nhiên: từ 35 tuổi có nếp nhăn nhẹ, 45 tuổi rõ dần; từ 50 tuổi tóc điểm bạc, từ 65 tuổi bạc nhiều.”
- Creator nằm trong chuỗi __creatorHTML ở document.scripts[7], dòng tính sau giải mã chuỗi: L731–735 portraitAgeInGame; L771 mặt nạ tóc gradient black0–12%,transparent33%; L851–852 tint tóc #eee4d5,opacity.42 từ50,.78 từ65; L855–864 lớp nhăn nhe35/vua45/ro60. L854 dựng lớp với mix-blend-mode:color, mặt nạ intersect alpha nền.
- Script7 còn nhúng30 wrinkle assets(5 dáng mặt×2giới×3mức). Renderer SVG cũ inline-8 L2717+ có nhóm tuổi riêng, không dùng nó thay renderer active L2837. NPC có danh mục riêng; không coi cơ chế NPC là ảnh người chơi.
- Editor, sở hữu/mua đồ, quà và quan phục được ghi nhận nhưng KHÔNG thi công. Không có kết luận âm tính về lão hóa.

## Kiểm kê trước và sau
1. assets/portraits/clean-m-01.png…clean-m-09.png:9; clean-f-01.png…clean-f-19.png:19. Tổng28, tất cả1086×1448, ảnh đầu trưởng thành nền trong, không có naming biến thể tuổi. Không chia28 ảnh thành nhóm già/trẻ vì chúng không phải biến thể tuổi và sẽ làm đổi người.
2. assets/ky_nu/ky_nu_01.webp.png…ky_nu_30.webp.png:30, tất cả453×640. js/portraits-pack-1.js…5.js qua portraits.js:35 ảnh NPC IDs1…35, tất cả453×640. Không dùng làm khuôn mặt người chơi.
3. portraits-pack-dynasty.js: child600×800, exam1536×1024,family960×720; hai ảnh sau là tranh sự kiện, không phải biến thể khuôn mặt. assets/ui chỉ bg-lobby.webp.webp,bg-paper.webp,icon-turn.png; root assets có10tranh hoi_01…10.webp, không phải tuổi chân dung.
4. Mới: portrait-child-0/1/2/3.js chứa đúng40WebP nguồn child_00…39, chia10ảnh/gói.39ảnh600×800; child_18 là600×818, giữ nguyên không resize file. Sáu lớp wrinkle-{m,f}-01-{nhe,vua,ro}.png nhúng trong portrait-age.js,1086×1448. So sánh chuỗi dataURL production với byte nguồn:40/40 child và6/6 wrinkle giống hoàn toàn. Không tự vẽ hoặc chế file ảnh game mới, không hotlink runtime.

## Ánh xạ và phân loại mã
VERBATIM giá trị/pool/hash/ngưỡng/tint/mask/byte ảnh từ nguồn; DOM, save adapter, asset packaging và chuyển tiếp U là REBUILD. Không nhận đã port toàn editor.
|Tuổi|Kết quả|
|---|---|
|4–6|young pool theo giới|
|7–10|child pool|
|11–14|teen pool|
|15–34|base clean-* giữ nguyên theo đời|
|35–44|base + wrinkle nhe|
|45–49|base + wrinkle vua|
|50–59|vua + tint tóc .42|
|60–64|ro + tint .42|
|65+|ro + tint .78|

Pools nguồn, chỉ số ảnh0-based:
- F young[3,7,8,14,15],child[0,1,2,4,6,9,10,16,29],teen[5,13,18,19,27,28].
- M young[12,21,22,23,30,35],child[11,17,31,33,37,38],teen[20,24,25,26,32,34,36,39].
Chọn list[uint32(seed)%list.length]. Base sinh đời vẫn random1..9Nam/1..19Nữ của engine; nguồn birth seed random0..999999 được nối trong main. Kế nghiệp/tải save thiếu seed dùng hash tên như fallback nguồn; không đổi giới/tên/clock để ép ảnh. Adapter chỉ dùng head01 vì không mở chọn5dáng mặt. Nếp nhăn và tint theo nguồn khá nhẹ trên ảnh đầu nhỏ/tóc đen; không tự tăng độ già khác nguồn. Chưa nghiệm thu thủ công nét phủ trên mọi28base, đời UI bằng chứng là Nam06.

## Save và BXH
Giữ schema3/stateversion3 và các khóa cũ. Lưu portraitSeed,portraitAgeVersion1 cùng portrait hiện có; tuổi đã có trong save quyết định stage, không lưu ảnh base64 vào save/cloud. Save6B-D cũ thiếu seed được bổ sung hash xác định, không mất đời; validator hiện có vẫn từ chối save trước D không hợp lệ. Không nâng schema nên không cố ý từ chối mọi saveD cũ.
Màn nhân vật lấy portraitMarkup; fade.35s và reduced-motion. Save/load/cloud giữ cùng seed,không rút lại portrait qua năm.
Hợp đồng publishLife/portraitId và rank-ui KHÔNG thay đổi: base clean-* trong lives vẫn là định danh lúc kết đời. Home podium,bxh.html dùng base asset đó; lớp trẻ em/nhăn/tint của khung nhân vật KHÔNG được đóng gói vào portraitId hay render trên BXH. Rules lives hiện chỉ cho ID clean-* cũ và không có trường age; không sửa Rules hoặc giấu metadata vào tên để lách. Đây là giới hạn rõ, không nhận đã lưu composite tuổi lên BXH.

## Kiểm production trước/sau
Trước sửa và sau final entry portrait-age-2 đều failures[] từng suite:
|Bộ|tested|failed|
|---|---:|---:|
|world-quarter|2268|0|
|economy-quarter|85074|0|
|merchant-quarter|2088|0|
|merchant-extended|9306|0|
|family-quarter|8677|0|
|office-quarter|40779|0|
|office-manual dom:true|2295|0|
|politics-quarter|5378|0|
|professions-quarter|13567|0|
|event-queue|3481|0|
|Tổng10|172913|0|
Thêm runPortraitAgeTests2698/0: biên tuổi,base identity,JSON,local child bytes,tint/wrinkle. Bộ kiểm hữu hạn không chứng minh không còn bug. Không sửa assertions/core để lấy kết quả.

## QA UI và fixture công khai
Lý QA Tuổi6B12,Nam06,seed1343333399,lifeId c0b43e98-f7a5-411e-a380-4af9997e9ee7. Chơi UI thật4→35,không sửa clock/stats/RNG: tuổi4 child35/turn16;7 child38/28;11 child39/44;15 base06/60;35 nhe/140. Đây là đời tạo trên bản age1 dùng fallbackhash; age2 đã sửa seed cho đời sinh mới đúng nguồn, không đổi seed các đời đã lưu.
Tại35 mới áp fixture hp100,money1000000000(từ21.6/0) để kiểm tuổi già và bục. Không đổi tuổi,turn,RNG,score hay trực tiếp ghi BXH. Tiếp tục UI tới45,50,65 và chết69/turn278/năm66,tiền619945117,kết Phú Khả Địch Quốc. Điểm134858/hạng1 là kết quả fixture,không thành tích chơi tự nhiên.
Save/load11 và65: toàn bộ chuỗi save bằng nhau trước/sau. Cloud15/turn60 và65/turn260: toàn JSON state bằng local,đúnglifeId/seed/base. Iframe viewport390 thực:innerWidth390,client/scroll/body375,age65,ảnh tải đầy đủ; gỡ iframe rồi sync lại thành công. Listener error/unhandledrejection từ vùng QA quan sát:[],không nhận toàn bộ startupconsole.
Bản ghi lives MỚI được SDK đọc lại:lifeId trên,portraitId clean-m-06,score134858. Cả home podium và https://hong-tran-ky.web.app/bxh.html đều đúnghạng1/tên/ảnh complete,naturalWidth1086. Screenshot riêng4/7/11/15/35/45/50/65,390,home,bxh lưu trong task và giao qua chat; không đưa ảnh riêng lên host khác.

## Commit và deploy
Gói ảnh source00–39 tách4commit;20–29:77c5be0,30–39:8cb530e. Renderer ac7bb8e;main e0ee3d2;activation0daa36c. Actions#172Success https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47265289252 .
Seedbirth e103305;activation02d991c,entry cuối main-6b11.js?v=portrait-age-2;portrait-age.js?v=age1,core vẫn6b11-d1 vì không thay engine. Actions#174Success https://github.com/wiisaymem/bach-the-phu-sinh/actions/runs/47266955771 . Production kiểm bằng query QA tránh index cache cũ,không chỉ xem mã repo.

## Chủ game có thể quyết định sau
Không cần vẽ thêm để chạy các mốc nguồn hiện tại. Nếu muốn lão hóa rõ hơn/tuyến già riêng, cung cấp biến thể cùng identity và điểm neo,nền trong1086×1448,phong cách tranh hiện có,ví dụ clean-m-06-age35.png/-age45/-age50/-age60/-age65 và tương ứng từngbase nam/nữ. Không tự tạo bộ này trong lượt. Lưu composite tuổi công khai trên BXH cần thiết kế metadata/contract riêng nếu muốn vượt giới hạn baseID; không tự mở Rules hay sửa schemaBXH trong lượt này.

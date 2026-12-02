// Điều kiện kết đời được biểu diễn bằng dữ liệu, không chép hàm gốc.
// priority càng nhỏ càng được xét trước. Các nghề chưa dựng không thể mở.
export const ENDINGS=[
{id:'rich',title:'Phú Khả Địch Quốc',rule:'Tài sản ≥ 100.000.000 khi kết đời',priority:10,min:{money:100000000}},
{id:'young',title:'Hồng Nhan / Anh Tài Bạc Mệnh',rule:'Mất trước 18 tuổi',priority:20,maxAge:17},
{id:'long',title:'Bách Niên Trường Thọ',rule:'Kết đời từ 85 tuổi',priority:30,min:{age:85}},
{id:'ordinary',title:'Bình Phàm Nhất Sinh',rule:'Không thuộc kết cục khác',priority:100},
{id:'trade',title:'Thương Lộ Lưu Danh',rule:'Rebuild: ≥ 3 chuyến, lãi tích lũy ≥ 500, danh vọng ≥ 10',priority:40,min:{trips:3,profit:500,fam:10},adapted:true},
{id:'friend',title:'Tri Âm Một Đời',rule:'Rebuild: có tri âm ≥ 75 thân mật, hạnh phúc ≥ 60',priority:45,min:{bond:75,hap:60},adapted:true},
...[["Tam Nguyên Liên Trúng","Đỗ đầu Thi Hương, Thi Hội, Thi Đình"],["Thiên Hạ Đệ Nhất Nghệ","Nghề nghệ, bậc ≥6, giang hồ, renown ≥90"],["Giáo Phường Tông Sư","Nghề nghệ, bậc ≥6, giáo phường"],["Bách Hội Danh Nghệ","Nghề nghệ: shows ≥100, renown ≥85"],["Nghệ Đạo Truân Chuyên","Nghề nghệ: failed ≥20 và > shows*2"],["Thần Y Tế Thế","Y: saved ≥150, đức hạnh ≥80"],["Y Tổ Lưu Danh","Y: bậc ≥5, skill ≥90"],["Lang Băm Di Hận","Y: failed ≥25 và > saved*1.5"],["Y Thương Cự Phú","Y: clinic ≥3, tiền ≥1.000.000"],["Ngự Y Quyền Khuynh","Y: bậc ≥4"],["Đại Điền Chủ Nhân Nghĩa","Nông: land ≥10, loyalty ≥80"],["Điền Chủ Mang Tiếng Oán","Nông: land ≥10, loyalty <25"],["Điền Trang Hưng Thịnh","Nông: land ≥8, grain ≥150"],["Tham Quan Di Hận","Quan: scandals ≥8, integrity ≤20"],["Thanh Thiên Minh Quan","Văn quan: integrity ≥80, merit ≥80"],["Trấn Quốc Đại Tướng","Võ quan: glory ≥80, martial ≥80"],["Nhất Phẩm Văn Thần","Văn quan nhất phẩm"],["Nhất Phẩm Võ Thần","Võ quan nhất phẩm"],["Nhất Phẩm Quyền Thần","Nghề khác đạt nhất phẩm"]].map(([title,rule],i)=>({id:'future-'+i,title,rule,unavailable:i===18}))
];

// 18 kết cục chính biến gốc: dữ liệu tham khảo, chờ hệ chính biến.
export const REBELLION_FATES=[
  {
    "name": "Khai Triều Tân Đế",
    "group": "win",
    "role": "Hoàng đế khai triều",
    "legacy": "Đoạt được hoàng quyền, nhưng phải giữ dân tâm và bảo vệ ngôi kế vị."
  },
  {
    "name": "Lập Vua Bù Nhìn",
    "group": "win",
    "role": "Quyền thần nhiếp chính",
    "legacy": "Đưa người khác lên ngai, tự nắm thực quyền."
  },
  {
    "name": "Nhiếp Chính Lâm Triều",
    "group": "win",
    "role": "Nhiếp chính",
    "legacy": "Giữ triều chính bên một vị vua còn nhỏ tuổi."
  },
  {
    "name": "Phế Lập Triều Chính",
    "group": "win",
    "role": "Công thần phế lập",
    "legacy": "Phế vua cũ, lập vua mới nhưng giữ quốc hiệu."
  },
  {
    "name": "Thắng Trận Mất Ngôi",
    "group": "win",
    "role": "Công thần thất thế",
    "legacy": "Đồng minh cướp quyền ngay sau ngày chiến thắng."
  },
  {
    "name": "Đăng Cơ Giữa Loạn Thế",
    "group": "win",
    "role": "Tân đế loạn thế",
    "legacy": "Mới giành ngai vàng đã phải chống nhiều mũi phản loạn."
  },
  {
    "name": "Thiên Hạ Phân Tranh",
    "group": "stalemate",
    "role": "Chủ một phương",
    "legacy": "Hai chính quyền tồn tại song song sau nội chiến."
  },
  {
    "name": "Cát Cứ Một Phương",
    "group": "stalemate",
    "role": "Thủ lĩnh cát cứ",
    "legacy": "Giữ được đất riêng nhưng chưa đoạt được kinh thành."
  },
  {
    "name": "Đổi Binh Quyền Lấy Đất Phong",
    "group": "stalemate",
    "role": "Phiên hầu được phong",
    "legacy": "Giải giáp đổi lấy đất và lời bảo đảm của triều đình."
  },
  {
    "name": "Cải Cách Sau Chính Biến",
    "group": "stalemate",
    "role": "Công thần cải cách",
    "legacy": "Triều đình chịu thương lượng và sửa chính sách hà khắc."
  },
  {
    "name": "Nội Chiến Dằng Dai",
    "group": "stalemate",
    "role": "Lãnh tụ nội chiến",
    "legacy": "Không bên nào đủ sức dứt điểm chiến cuộc."
  },
  {
    "name": "Chiêu An Có Điều Kiện",
    "group": "stalemate",
    "role": "Quan được chiêu an",
    "legacy": "Bị buộc giao quân và đặt người thân làm tín vật hòa giải."
  },
  {
    "name": "Phản Loạn Thất Bại",
    "group": "loss",
    "role": "Tội thần thất thế",
    "legacy": "Bị bắt, gia sản bị tịch thu, thanh danh suy sụp."
  },
  {
    "name": "Lưu Vong Chờ Phục Quốc",
    "group": "loss",
    "role": "Người lưu vong",
    "legacy": "Trốn khỏi quê hương và âm thầm tìm đường trở lại."
  },
  {
    "name": "Mai Danh Ẩn Tích",
    "group": "loss",
    "role": "Ẩn sĩ vô danh",
    "legacy": "Giả chết, đổi thân phận để tránh mật thám."
  },
  {
    "name": "Bị Đồng Minh Phản Bội",
    "group": "loss",
    "role": "Tội thần bị phản bội",
    "legacy": "Đồng minh bán đứng ngươi để đổi một chức tước."
  },
  {
    "name": "Quy Thuận Lập Công",
    "group": "loss",
    "role": "Người quy thuận",
    "legacy": "Nộp chứng cứ phản loạn, tìm đường chuộc tội."
  },
  {
    "name": "Gia Môn Liên Lụy",
    "group": "loss",
    "role": "Gia tộc mang tội",
    "legacy": "Triều đình xử nặng và truy cứu quan hệ gia tộc."
  }
];
ENDINGS.push(...REBELLION_FATES.map((f,i)=>({id:"rebellion-"+i,title:f.name,rule:"Chính biến · "+f.group+" · "+f.legacy,unavailable:false})));

ENDINGS.find(e=>e.id==='future-18').rule+=' · Vẫn khóa: bảng nghề gốc ngoài Văn/Võ không có nhất phẩm; không nới điều kiện.';
ENDINGS.push({id:'family-rebuild',title:'Gia Đạo Hưng Long',rule:'Rebuild: kết đời ≥60 tuổi, có phối ngẫu, con ≥18, gia hòa ≥80; sau ưu tiên kết nghề/chính biến',adapted:true});

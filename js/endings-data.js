// Điều kiện kết đời được biểu diễn bằng dữ liệu, không chép hàm gốc.
// priority càng nhỏ càng được xét trước. Các nghề chưa dựng không thể mở.
export const ENDINGS=[
{id:'rich',title:'Phú Khả Địch Quốc',rule:'Tài sản ≥ 100.000.000 khi kết đời',priority:10,min:{money:100000000}},
{id:'young',title:'Hồng Nhan / Anh Tài Bạc Mệnh',rule:'Mất trước 18 tuổi',priority:20,maxAge:17},
{id:'long',title:'Bách Niên Trường Thọ',rule:'Kết đời từ 85 tuổi',priority:30,min:{age:85}},
{id:'ordinary',title:'Bình Phàm Nhất Sinh',rule:'Không thuộc kết cục khác',priority:100},
{id:'trade',title:'Thương Lộ Lưu Danh',rule:'Rebuild: ≥ 3 chuyến, lãi tích lũy ≥ 500, danh vọng ≥ 10',priority:40,min:{trips:3,profit:500,fam:10},adapted:true},
{id:'friend',title:'Tri Âm Một Đời',rule:'Rebuild: có tri âm ≥ 75 thân mật, hạnh phúc ≥ 60',priority:45,min:{bond:75,hap:60},adapted:true},
...[["Tam Nguyên Liên Trúng","Đỗ đầu Thi Hương, Thi Hội, Thi Đình"],["Thiên Hạ Đệ Nhất Nghệ","Nghề nghệ, bậc ≥6, giang hồ, renown ≥90"],["Giáo Phường Tông Sư","Nghề nghệ, bậc ≥6, giáo phường"],["Bách Hội Danh Nghệ","Nghề nghệ: shows ≥100, renown ≥85"],["Nghệ Đạo Truân Chuyên","Nghề nghệ: failed ≥20 và > shows*2"],["Thần Y Tế Thế","Y: saved ≥150, đức hạnh ≥80"],["Y Tổ Lưu Danh","Y: bậc ≥5, skill ≥90"],["Lang Băm Di Hận","Y: failed ≥25 và > saved*1.5"],["Y Thương Cự Phú","Y: clinic ≥3, tiền ≥1.000.000"],["Ngự Y Quyền Khuynh","Y: bậc ≥4"],["Đại Điền Chủ Nhân Nghĩa","Nông: land ≥10, loyalty ≥80"],["Điền Chủ Mang Tiếng Oán","Nông: land ≥10, loyalty <25"],["Điền Trang Hưng Thịnh","Nông: land ≥8, grain ≥150"],["Tham Quan Di Hận","Quan: scandals ≥8, integrity ≤20"],["Thanh Thiên Minh Quan","Văn quan: integrity ≥80, merit ≥80"],["Trấn Quốc Đại Tướng","Võ quan: glory ≥80, martial ≥80"],["Nhất Phẩm Văn Thần","Văn quan nhất phẩm"],["Nhất Phẩm Võ Thần","Võ quan nhất phẩm"],["Nhất Phẩm Quyền Thần","Nghề khác đạt nhất phẩm"]].map(([title,rule],i)=>({id:'future-'+i,title,rule,unavailable:true}))
];

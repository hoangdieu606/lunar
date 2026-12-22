// Five-element correspondences from doanguyen/lasotuvi, Sao.py (MIT).
// The app uses Nhật Nguyệt's names: Thiên Diêu = Thiên Riêu,
// Lưu Niên Văn Tinh = Văn Tinh, and Quan Phủ is the Bác Sỹ ring entry.
export const elementSource =
  "https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/Sao.py#L69";
// Hóa Khoa is an explicit exception to Sao.py line 192 (Thủy).
export const khoaSource =
  "https://tuvivietnam.vn/sao-hoa-khoa-de-nhat-giai-than-tuvivietnam/";
export const khoaNote = `<p><b>Vì sao có hai cách ghi?</b> <a href="${khoaSource}" target="_blank" rel="noopener">Tử Vi Việt Nam</a> ghi “Mộc đới Thủy” và nhắc đến cách xếp Dương Thủy. <a href="${elementSource.split("#")[0]}#L192" target="_blank" rel="noopener">Bảng lasotuvi</a> dùng Thủy. Ứng dụng xếp Hóa Khoa vào hành Mộc và dùng màu xanh lá. Quy ước này không làm thay đổi vị trí các sao.</p>`;
const byElement = {
  Kim: "Vũ Khúc|Thất Sát|Tử Phù|Bạch Hổ|Trực Phù|Tấu Thư|Quan Đới|Lâm Quan|Đế Vượng|Đà La|Kình Dương|Văn Xương|Thai Phụ|Hoa Cái",
  Mộc: "Thiên Cơ|Thiên Lương|Tang Môn|Tướng Quân|Dưỡng|Tam Thai|Ân Quang|Đường Phù|Đào Hoa|Giải Thần|Hóa Lộc|Hóa Khoa",
  Thủy: "Thiên Đồng|Thái Âm|Tham Lang|Cự Môn|Thiên Tướng|Phá Quân|Thiếu Âm|Long Đức|Bác Sỹ|Thanh Long|Tràng Sinh|Mộc Dục|Suy|Văn Khúc|Long Trì|Bát Tọa|Thiên Khốc|Thiên Hư|Thiên Diêu|Thiên Y|Hồng Loan|Thiên Hỷ|Thiên Sứ|Hóa Quyền|Hóa Kỵ|Lưu Hà|Thiên Không",
  Hỏa: "Liêm Trinh|Thái Dương|Thái Tuế|Thiếu Dương|Quan Phù|Tuế Phá|Điếu Khách|Lực Sĩ|Tiểu Hao|Phi Liêm|Hỷ Thần|Đại Hao|Phục Binh|Quan Phủ|Bệnh|Tử|Địa Không|Địa Kiếp|Linh Tinh|Hỏa Tinh|Thiên Khôi|Thiên Việt|Thiên Đức|Nguyệt Đức|Thiên Hình|Thiên Giải|Thiên Mã|Phá Toái|Thiên Quan|Thiên Phúc|Kiếp Sát|Lưu Niên Văn Tinh|Đẩu Quân",
  Thổ: "Tử Vi|Thiên Phủ|Phúc Đức|Lộc Tồn|Bệnh Phù|Mộ|Tuyệt|Thai|Tả Phù|Hữu Bật|Phượng Các|Thiên Quý|Quốc Ấn|Địa Giải|Phong Cáo|Thiên Tài|Thiên Thọ|Thiên Thương|Thiên La|Địa Võng|Cô Thần|Quả Tú|Thiên Trù",
};
export const elements = Object.keys(byElement);
const lookup = new Map(
  elements.flatMap((element) =>
    byElement[element].split("|").map((name) => [name, element]),
  ),
);
export function elementOf(name) {
  return lookup.get(name.normalize("NFC")) ?? "Chưa xác định";
}

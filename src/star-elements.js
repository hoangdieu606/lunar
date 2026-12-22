// Five-element correspondences from doanguyen/lasotuvi, Sao.py (MIT).
// The app uses Nhật Nguyệt's names: Thiên Diêu = Thiên Riêu,
// Lưu Niên Văn Tinh = Văn Tinh, and Quan Phủ is the Bác Sỹ ring entry.
export const elementSource =
  "https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/Sao.py#L69";
const byElement = {
  Kim: "Vũ Khúc|Thất Sát|Tử Phù|Bạch Hổ|Trực Phù|Tấu Thư|Quan Đới|Lâm Quan|Đế Vượng|Đà La|Kình Dương|Văn Xương|Thai Phụ|Hoa Cái",
  Mộc: "Thiên Cơ|Thiên Lương|Tang Môn|Tướng Quân|Dưỡng|Tam Thai|Ân Quang|Đường Phù|Đào Hoa|Giải Thần|Hóa Lộc",
  Thủy: "Thiên Đồng|Thái Âm|Tham Lang|Cự Môn|Thiên Tướng|Phá Quân|Thiếu Âm|Long Đức|Bác Sỹ|Thanh Long|Tràng Sinh|Mộc Dục|Suy|Văn Khúc|Long Trì|Bát Tọa|Thiên Khốc|Thiên Hư|Thiên Diêu|Thiên Y|Hồng Loan|Thiên Hỷ|Thiên Sứ|Hóa Khoa|Hóa Quyền|Hóa Kỵ|Lưu Hà|Thiên Không",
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

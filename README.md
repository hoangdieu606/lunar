# Lịch Việt

Web di động, dùng Node 22+ và Python 3. Chạy tại http://localhost:3000 sau các lệnh sau.

```sh
npm ci
npm test
npm run build
npm start
```

Sau khi sửa JS cần build lại. Có thể phục vụ riêng thư mục web sau khi build. Không cần API. Font số Be Vietnam Pro (OFL.txt).

## Dữ liệu và kiểm tra

- [Vạn Niên 0.2.0](https://www.npmjs.com/package/@pockrew/vannien/v/0.2.0) dùng bảng Astronomy Engine, UTC+7 kể cả trước 1968. Thay lunar-date-vn để đồng nhất chuyển đổi, can chi, tiết khí và giờ. Ngày hoàng đạo và trực dùng tháng tiết khí thay cho cách tính tháng âm trước đây. Không tái hiện lịch sử thay đổi múi giờ.
- Chạy `node audit.js > AUDIT.md` để tái tạo [báo cáo](AUDIT.md). Thêm `--full` để chạy đánh giá 8 việc trên 73.049 ngày. Kiểm tra này xác nhận bộ quy tắc chạy được, không chứng minh tác động tốt xấu hay tính đúng của mọi bảng.
- Kiểm tra độc lập bằng `python -m pip install pysweph==2.10.3.6` rồi `python verify_moons.py` từ thư mục gốc. Script tìm thời điểm Mặt Trăng và Mặt Trời đồng kinh độ trong cửa sổ ±2 ngày quanh mỗi mùng một bằng Swiss Ephemeris, mô hình Moshier. 2.473/2.474 mốc cùng ngày. Mốc 21/6/1944 theo app rơi vào 23:59:32 ngày 20/6 theo mô hình đối chiếu. Kiểm tra này không xác nhận tên tháng nhuận.
- Với ba khoảng khác Nhật Nguyệt, mô hình trên cho Thu phân 23/9/1938 khoảng 23:59:28, trước sóc 24/9. Hai sóc sau vào 9/12/2072 khoảng 23:59:43 và 19/10/2085 khoảng 00:00:58. Khác biệt rất nhỏ gần nửa đêm có thể đổi ngày. Các giờ tương lai phụ thuộc ước lượng ΔT. Giữ nguyên một bảng xuyên suốt, không vá từng ngày.

## Chọn ngày

- Trực, 28 tú, sao, việc và hướng theo phiên bản [Vạn Niên](https://pockrew.github.io/vannien/). Thư viện diễn giải [Hiệp Kỷ Biện Phương Thư](https://ctext.org/wiki.pl?if=gb&res=455082) quyển 10–11. Chưa kiểm chứng trực tiếp từng điều trong nguyên bản. Tên hoạt động tương ứng nằm ở src/almanac.js. Không kết luận chỉ từ tổng số sao cát/hung.
- Đối chiếu [17/2/2026](https://www.xemlicham.com/am-lich/nam/2026/thang/2/ngay/17) và [18/2/2026](https://www.xemlicham.com/am-lich/nam/2026/thang/2/ngay/18). Ngọc Hạp có sao Thụ Tử ngày 17 trong khi bảng Thọ Tử v1 của bộ lọc không đánh dấu ngày đó. Không gộp dị bản. Mọi ngày đều có bảng Ngọc Hạp 11 sao theo [dị bản Lịch Việt Nam](https://github.com/bangluutru/lichvietnam/blob/8e639533194f6a8c7796e7977d13e6376701487e/src/lib/almanac.ts#L565-L587). Bỏ hai giá trị mặc định khi không có quy tắc khớp. Đây là nguồn thứ cấp, không phải toàn văn Ngọc Hạp. Đường dẫn tra XemLichAm theo ngày cần mạng.
- [Bảng VN v1](https://github.com/mnoyd/amlich/blob/4023aeb46123201defbe7a3abf0f938ca3e3918c/docs/almanac/taboo-v1-table-freeze.md) cho Sát Chủ, Thọ Tử, Tam Nương, Nguyệt Kỵ. Tháng nhuận dùng cùng số tháng. Dương Công theo Vạn Niên 0.2.0, gồm 8 và 29 tháng 7. Khác một số dị bản.
- Bộ lọc riêng yêu cầu hoàng đạo, trực trong bảng jobs, không kiêng theo Hiệp Kỷ, không vướng ngày kỵ (kể cả Thọ Tử vốn là cảnh báo ở VN v1), không trực xung với tuổi nhập. Lục hợp và tam hợp không xóa điều kỵ. Quan hệ hai tuổi và tú chỉ tham khảo. Không có phần trăm dự đoán.
- [Quy tắc tuổi](https://github.com/mnoyd/amlich/tree/4023aeb46123201defbe7a3abf0f938ca3e3918c/docs/reference) cho Kim Lâu cô dâu, Tam Tai, Cửu Diệu và tên sáu cung Hoang Ốc. App đếm từ mốc chục cho Hoang Ốc thay vì rút gọn chữ số. Mượn tuổi gợi ý 21–90 tuổi mụ. [Bát Trạch](https://www.npmjs.com/package/@nhatnguyet/fengshui/v/0.4.0) theo năm sinh âm lịch, tra từ 1900. Các tập tục này chỉ để tham khảo.
- 31 câu luân phiên. Nhắc lịch một lần hoặc ngày giỗ âm lịch hằng năm, lưu trong localStorage. Tờ lịch nhắc giỗ trước 7 ngày, 1 ngày và đúng ngày. Chọn tháng thường hoặc ưu tiên tháng nhuận, ngày 30 chuyển về 29 khi thiếu. Tệp .ics xuất từng ngày đến hết 2099, kèm báo lúc 9 giờ sáng hôm trước theo giờ địa phương nếu ứng dụng lịch hỗ trợ. Sau khi xoá lời nhắc trên web cần xoá riêng các mục đã nhập vào lịch thiết bị.
- Lịch tháng có đổi lịch hai chiều, danh sách ngày lễ và lịch nghỉ Tết công chức, viên chức 2025–2027. Liên kết Báo Chính phủ từng năm trong src/planner.js. Các năm khác chỉ tính ngày lễ, không suy diễn ngày nghỉ bù. Các mốc kỷ niệm lặp hằng năm theo lịch hiện đại, không tái hiện quy định lịch sử.

## Tử vi và tra ngày

- Lịch ngày → Chi tiết ngày & tìm ngày tốt mở chung một màn hình, mặc định xét ngày đang hiển thị. Chọn khoảng ngày để so sánh hoặc vuốt sang ngày bên cạnh.
- Tử vi dùng [Nhật Nguyệt 0.4.0](https://www.npmjs.com/package/@nhatnguyet/tu-vi/v/0.4.0), UTC+7, giữ ngày sinh lúc 23 giờ. Khi nhập ngày âm, chuyển sang dương theo cùng hệ rồi kiểm tra ngược cả cờ nhuận. Nếu bảng lịch chính khác với ngày âm dùng để an sao, ứng dụng hiển thị cảnh báo.
- Phần đọc Mệnh, Thân, chính tinh và Tứ Hóa là diễn giải biểu tượng do ứng dụng biên soạn. Không dùng để dự báo hay quyết định y tế, tài chính. Biểu mẫu sinh chỉ nằm trong bộ nhớ của trang.

Lá số tương tác hiển thị 12 cung, các vòng sao, đại vận và dấu Tuần, Triệt theo Nhật Nguyệt. Chạm vào ô giữa, kể cả dòng họ tên, để mở tổng quan Mệnh, Thân, Mệnh–Cục, Thiên Di, công việc, tài chính, tình cảm và Tứ Hóa năm sinh. Chạm nền hoặc tiêu đề từng cung để xem luận giải, chọn tên sao để tra cứu. Nút Quay lại giữ vị trí đang đọc. Bản phóng to dùng cùng dữ liệu và thao tác. Màu chữ hỗ trợ phân biệt tên sao. Phần giải nghĩa ngắn trong src/stars.js do ứng dụng biên soạn, không phải nguyên văn sách cổ.

Lá số dùng Inter Variable có hỗ trợ tiếng Việt, kèm giấy phép trong web/Inter-LICENSE.txt. Cột trái xếp cát tinh rồi đến sao trung tính, cột phải là hung tinh. Ưu tiên nhóm auspicious/malefic của Nhật Nguyệt, sau đó tra bảng bổ sung trong src/tuvi.js. Hóa Kỵ nằm bên phải, ba hóa còn lại bên trái. Chính tinh ở đầu cung và vòng Tràng Sinh ở chân cung. Đây là quy ước trình bày để tra cứu.

### Cách luận và nguồn tham khảo

- `src/palace-text.js` chứa lời giải riêng theo cung cho 14 chính tinh và 4 hóa, cùng nhận xét cho 24 cặp chính tinh và 39 kết hợp giữa Tứ Hóa với sao mang hóa theo bảng năm sinh của Nhật Nguyệt. `src/tuvi-reading.js` chọn lời giải dựa trên dữ liệu lá số, độ sáng, một số phụ tinh và bộ sao đồng cung, Tuần, Triệt. Phần Mệnh–Cục so hành cuối của nạp âm năm sinh với hành đầu của tên cục theo vòng Kim → Thủy → Mộc → Hỏa → Thổ → Kim.
- Mỗi cung được đọc cùng hai cung tam hợp và cung xung chiếu (cách 4, 8, 6 vị trí trên vòng 12 địa chi). Khi cung vô chính diệu, chỉ tham khảo chính tinh từ đối cung, giữ nguyên phụ tinh, độ sáng gốc và vị trí Tứ Hóa. Bản tổng quan và lời giải lá số gốc được tạo tại máy, không gửi dữ liệu sinh tới các trang tham khảo.
- Tham khảo biểu tượng sao trong [Tử Vi Đẩu Số Toàn Thư, quyển I](https://zh.wikisource.org/wiki/紫微斗數全書/卷一), khái niệm [cung Thân](https://tracuutuvi.com/cung-than-trong-tu-vi.html), [tam phương tứ chính](https://tracuutuvi.com/tam-phuong-tu-chinh.html), [Mệnh vô chính diệu](https://tracuutuvi.com/menh-vo-chinh-dieu.html) và [Tuần, Triệt](https://tracuutuvi.com/tuan-triet.html) trên Tra Cứu Tử Vi. Ví dụ đời sống và lời gợi ý là phần biên soạn của ứng dụng. Kiểm thử xác nhận việc ghép dữ liệu và hiển thị, không xác nhận khả năng dự báo của tử vi.

### Màu sao và trường hợp Hóa Khoa

Màu của 109 tên sao và mục Tứ Hóa dựa trên [bảng ngũ hành của doanguyen/lasotuvi](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/Sao.py#L69) (MIT, xem web/THIRD-PARTY.txt). Kim dùng xám bạc, Mộc xanh lá, Thủy xanh đen, Hỏa đỏ và Thổ vàng đất. Tên sao được chuẩn hóa trong `src/star-elements.js` để khớp dữ liệu Nhật Nguyệt.

Riêng Hóa Khoa, [Sao.py dòng 192](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/Sao.py#L192) và [Tra Cứu Tử Vi](https://tracuutuvi.com/sao-hoa-khoa.html) xếp Thủy. [Tử Vi Việt Nam](https://tuvivietnam.vn/sao-hoa-khoa-de-nhat-giai-than-tuvivietnam/) ghi “Mộc đới Thủy” và nhắc đến cách xếp Dương Thủy. Ứng dụng dùng Mộc làm hành chính khi hiển thị Hóa Khoa. Quy ước này chỉ ảnh hưởng đến tên hành và màu chữ, không đổi hành của sao mang Hóa Khoa, cách an sao hay phân loại cát, hung.

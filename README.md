# Lịch Việt

Dùng **Node.js 24 LTS** phiên bản 24.3 trở lên và npm. Nếu chưa có mã nguồn, chạy `git clone https://github.com/hoangdieu606/lunar.git` rồi vào thư mục `lunar`. Nếu đã có, mở terminal trong thư mục gốc của repo và cập nhật nhánh `main`.

```sh
git switch main
git pull --ff-only origin main
npm ci
npm test
```

`npm test` chạy kiểm thử tự động. Để mở giao diện, chọn một trong hai cách dưới đây. Lịch, lá số và toàn bộ lời luận chạy trên thiết bị. Không cần nhập khóa, gọi dịch vụ AI hay cài cơ sở dữ liệu.

## Thử trên điện thoại bằng Expo Go

Cài **Expo Go** tương thích Expo SDK 58 trên điện thoại. Kết nối máy tính và điện thoại vào cùng mạng Wi-Fi riêng có cho phép các thiết bị liên lạc với nhau. Tại thư mục gốc, chạy hai lệnh sau.

```sh
npm ci --prefix mobile
npm run expo
```

- Quét mã QR trong terminal bằng Expo Go trên Android hoặc Camera trên iPhone. Cho phép truy cập mạng cục bộ nếu điện thoại hỏi. Giữ terminal mở trong lúc thử và nhấn Ctrl+C khi xong.
- Lần sau chỉ cần `npm run expo` nếu các gói phụ thuộc chưa đổi. Lệnh này tự build và gọi Expo Metro. Không cần chạy máy chủ lịch riêng.
- Expo Go dùng mạng để nhận gói thử từ Metro. Sau khi tải xong, WebView dùng bản HTML, JavaScript, CSS và phông chữ nhúng trong `mobile/calendar.generated.js`. Có thể ngắt mạng để lập và luận lá số. Muốn mở liên kết nguồn hoặc tải lại gói phát triển cần có mạng. Bản Expo Go chưa phải bộ cài phân phối trên cửa hàng.
- Khi đổi mã, chạy lại `npm run build` ở thư mục gốc. Tệp sinh tự động được bỏ qua trong Git. Build trước khi xuất ứng dụng từ thư mục `mobile`.
- Bản di động dùng địa chỉ nội bộ cố định `https://lich-viet.invalid/` cho kho lưu trữ của WebView, không kết nối đến địa chỉ này. Lời nhắc và cài đặt đã lưu ở địa chỉ LAN trước đây có thể không hiện trong bản nhúng. Kho cũ không bị xóa.

## Thử trên web

```sh
npm run build
npm start
```

Mở [http://localhost:3000](http://localhost:3000). Sau khi sửa mã giao diện, build lại rồi tải lại trang. Có thể phục vụ riêng thư mục `web` sau khi build để dùng lịch, lập lá số và đọc luận giải sẵn có. Máy chủ chỉ phục vụ tệp tĩnh. Để dùng trên web cần tải trang và tài nguyên ban đầu.

## Câu mỗi ngày

- Kho có **366 câu** gồm 117 danh ngôn, 109 châm ngôn, 109 ngạn ngữ, 16 câu ca dao và 15 câu tục ngữ. Các câu cũ được giữ nguyên thứ tự lưu. Bản mới bổ sung 327 câu trong `src/world-quotes.js`.
- Lật từng ngày hoặc vuốt ngang. Tên tác giả hiện ngay dưới câu. Nếu không rõ tác giả, tờ lịch chỉ ghi thể loại. Trên máy tính có thể rê chuột lên câu để xem tên tác phẩm hoặc nguồn khi có. Các câu quốc tế là bản dịch ý ngắn. Địa danh hoặc ngôn ngữ của ngạn ngữ chỉ truyền thống lưu truyền, nhiều câu có dị bản ở nhiều nơi.
- Lịch luân phiên theo số ngày liên tục, cùng một ngày luôn hiện cùng một câu. Chu kỳ dài 366 ngày, đi qua ngày 29/2, Tết và đầu năm dương lịch mà không quay về câu đầu. Không gọi API để lấy câu.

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
- Tờ lịch đổi màu theo thứ, có chế độ sáng và tối. Các câu đã lưu từ phiên bản cũ vẫn nằm trong mục Cá nhân.
- Nhắc lịch một lần hoặc ngày giỗ âm lịch hằng năm, lưu trong localStorage. Tờ lịch nhắc giỗ trước 7 ngày, 1 ngày và đúng ngày. Chọn tháng thường hoặc ưu tiên tháng nhuận, ngày 30 chuyển về 29 khi thiếu. Tệp .ics xuất từng ngày đến hết 2099, kèm báo lúc 9 giờ sáng hôm trước theo giờ địa phương nếu ứng dụng lịch hỗ trợ. Sau khi xoá lời nhắc trên web cần xoá riêng các mục đã nhập vào lịch thiết bị.
- Chạm một ô trong lịch tháng để chọn ngày, sau đó bấm Xem ngày hoặc chạm lại ô đã chọn để mở tờ lịch. Lịch tháng có đổi lịch hai chiều, danh sách ngày lễ và lịch nghỉ Tết công chức, viên chức 2025–2027. Liên kết Báo Chính phủ từng năm trong src/planner.js. Các năm khác chỉ tính ngày lễ, không suy diễn ngày nghỉ bù. Các mốc kỷ niệm lặp hằng năm theo lịch hiện đại, không tái hiện quy định lịch sử.

## Tử vi và tra ngày

- Lịch ngày → Chi tiết ngày & tìm ngày tốt mở chung một màn hình, mặc định xét ngày đang hiển thị. Chọn khoảng ngày để so sánh hoặc vuốt sang ngày bên cạnh.
- Tử vi dùng [Nhật Nguyệt 0.4.0](https://www.npmjs.com/package/@nhatnguyet/tu-vi/v/0.4.0), UTC+7, giữ ngày sinh lúc 23 giờ. Khi nhập ngày âm, chuyển sang dương theo cùng hệ rồi kiểm tra ngược cả cờ nhuận. Nếu bảng lịch chính khác với ngày âm dùng để an sao, ứng dụng hiển thị cảnh báo.
- Phần đọc Mệnh, Thân, chính tinh và Tứ Hóa là diễn giải biểu tượng do ứng dụng biên soạn. Không dùng để dự báo hay quyết định y tế, tài chính. Biểu mẫu sinh chỉ nằm trong bộ nhớ của trang.

Lá số tương tác hiển thị 12 cung, các vòng sao, đại vận và dấu Tuần, Triệt theo Nhật Nguyệt. Chạm vào ô giữa, kể cả dòng họ tên, để mở tổng quan Mệnh, Thân, Mệnh–Cục, Thiên Di, công việc, tài chính, tình cảm và Tứ Hóa năm sinh. Chạm nền hoặc tiêu đề từng cung để xem luận giải, chọn tên sao để tra cứu. Nút Quay lại giữ vị trí đang đọc. Bản phóng to dùng cùng dữ liệu và thao tác. Màu chữ hỗ trợ phân biệt tên sao. Phần giải nghĩa ngắn trong src/stars.js do ứng dụng biên soạn, không phải nguyên văn sách cổ.

Giao diện Thiên Bàn dùng Be Vietnam Pro và Noto Serif, có bộ ký tự tiếng Việt lưu tại máy. Xem giấy phép trong OFL.txt, web/NotoSerif-LICENSE.txt và web/Inter-LICENSE.txt. Cột trái xếp cát tinh rồi đến sao trung tính, cột phải là hung tinh. Ưu tiên nhóm auspicious/malefic của Nhật Nguyệt, sau đó tra bảng bổ sung trong src/tuvi.js. Hóa Kỵ nằm bên phải, ba hóa còn lại bên trái. Chính tinh ở đầu cung và vòng Tràng Sinh ở chân cung. Đây là quy ước trình bày để tra cứu.

### Cách luận và nguồn tham khảo

- `src/palace-text.js` chứa lời giải riêng theo cung cho 14 chính tinh và 4 hóa, cùng nhận xét cho 24 cặp chính tinh và 39 kết hợp giữa Tứ Hóa với sao mang hóa theo bảng năm sinh của Nhật Nguyệt. `src/tuvi-reading.js` chọn lời giải dựa trên dữ liệu lá số, độ sáng, một số phụ tinh và bộ sao đồng cung, Tuần, Triệt. Phần Mệnh–Cục so hành cuối của nạp âm năm sinh với hành đầu của tên cục theo vòng Kim → Thủy → Mộc → Hỏa → Thổ → Kim.
- Mỗi cung được đọc cùng hai cung tam hợp và cung xung chiếu (cách 4, 8, 6 vị trí trên vòng 12 địa chi). Khi cung vô chính diệu, chỉ tham khảo chính tinh từ đối cung, giữ nguyên phụ tinh, độ sáng gốc và vị trí Tứ Hóa. Bản tổng quan và lời giải lá số gốc được tạo trên thiết bị. Không gửi dữ liệu sinh hay lá số đến máy chủ. Phần giải thích về mỗi sao được mở ngay trên lá số.
- Tham khảo biểu tượng sao trong [Tử Vi Đẩu Số Toàn Thư, quyển I](https://zh.wikisource.org/wiki/紫微斗數全書/卷一), khái niệm [cung Thân](https://tracuutuvi.com/cung-than-trong-tu-vi.html), [tam phương tứ chính](https://tracuutuvi.com/tam-phuong-tu-chinh.html), [Mệnh vô chính diệu](https://tracuutuvi.com/menh-vo-chinh-dieu.html) và [Tuần, Triệt](https://tracuutuvi.com/tuan-triet.html) trên Tra Cứu Tử Vi. Ví dụ đời sống và lời gợi ý là phần biên soạn của ứng dụng. Kiểm thử xác nhận việc ghép dữ liệu và hiển thị, không xác nhận khả năng dự báo của tử vi.

### Màu sao và trường hợp Hóa Khoa

Màu của 109 tên sao và mục Tứ Hóa dựa trên [bảng ngũ hành của doanguyen/lasotuvi](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/Sao.py#L69) (MIT, xem web/THIRD-PARTY.txt). Kim dùng xám bạc, Mộc xanh lá, Thủy xanh đen, Hỏa đỏ và Thổ vàng đất. Tên sao được chuẩn hóa trong `src/star-elements.js` để khớp dữ liệu Nhật Nguyệt.

Riêng Hóa Khoa, [Sao.py dòng 192](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/Sao.py#L192) và [Tra Cứu Tử Vi](https://tracuutuvi.com/sao-hoa-khoa.html) xếp Thủy. [Tử Vi Việt Nam](https://tuvivietnam.vn/sao-hoa-khoa-de-nhat-giai-than-tuvivietnam/) ghi “Mộc đới Thủy” và nhắc đến cách xếp Dương Thủy. Ứng dụng dùng Mộc làm hành chính khi hiển thị Hóa Khoa. Quy ước này chỉ ảnh hưởng đến tên hành và màu chữ, không đổi hành của sao mang Hóa Khoa, cách an sao hay phân loại cát, hung.

## Giao diện Thiên Bàn

Trong thẻ **Tử vi**, nhập dữ liệu rồi chọn **Xem lá số**. Chuyển giữa Huyền Mực và Cổ Thư, bật hoặc tắt đường tam hợp và xung chiếu, thu gọn phụ tinh, chọn dạng thẻ, phóng to hoặc in một trang A4. Giao diện ghi nhớ lựa chọn sáng, tối trong trình duyệt. Nút **Sửa thông tin** giữ các ô đã nhập.

- Bấm ô giữa để đọc tổng quan. Chọn cung hoặc nút chọn nhanh để xem điểm sáng, điều cần lưu ý và lời khuyên. Chọn mốc tuổi để xem đại vận, chọn năm trong đại vận hoặc bấm **Vận năm** để xem chi tiết. Trên điện thoại, phần đọc mở trong hộp thoại.
- Chọn một hành để làm nổi các sao tương ứng, chọn lại để bỏ lọc. Tỷ lệ đếm số sao trên cả 12 cung, gồm Tứ Hóa, trừ vòng Tràng Sinh. Đây là thống kê số lượng, không phải thước đo vận may.
- Phần trình bày dựa trên mẫu HTML người dùng cung cấp. Dữ liệu mẫu và 12 bài viết cố định của file không được đưa vào ứng dụng.

## Luận giải trên thiết bị

### Cách dùng

- **Ô giữa** mở phần tổng quan liên kết Mệnh, Thân, Cục, Thiên Di, tam hợp Mệnh – Tài – Quan và Tứ Hóa năm sinh. Mở **Cách cục trên lá số** để xem điều kiện khớp, vị trí cung và dị bản nếu có.
- **Một cung** cho biết chính tinh tọa thủ hoặc nguồn mượn, độ sáng tại cung gốc, bộ sao, Tuần, Triệt, gợi ý ứng dụng và các cung chiếu. Mở **Căn cứ của cung** rồi **Tra sao trong cung** để kiểm tra từng vị trí. Có thể bấm trực tiếp tên sao trên bàn.
- **Đại vận** khởi tại Mệnh từ tuổi mụ bằng số Cục, qua 12 cung mỗi chặng 10 năm. Dương Nam, Âm Nữ đi thuận. Âm Nam, Dương Nữ đi nghịch. Đây là cách đọc chủ đề của cung gốc trong chặng đó.
- **Vận năm** mặc định theo năm âm tại Việt Nam, đổi ở Tết. Chọn từ năm sinh âm đến 2099. Tuổi mụ bằng năm xem trừ năm sinh âm cộng một. Lưu niên an theo chi năm xem. Tiểu vận lấy tuổi 1 theo nhóm chi sinh, Thân Tý Thìn khởi Tuất, Dần Ngọ Tuất khởi Thìn, Tỵ Dậu Sửu khởi Mùi, Hợi Mão Mùi khởi Sửu. Nam thuận, nữ nghịch, khác quy tắc đại vận. Lưu Tứ Hóa lấy can năm xem và giữ vị trí sao trên lá số gốc. Bảng 12 số tháng âm khởi theo lưu Đẩu Quân, không lập tháng nhuận riêng.
- Ví dụ kiểm tra với nam sinh 06/06/1993 dương lịch, 12 giờ tại Việt Nam. Mệnh tại Hợi, Thân cư Mệnh, Thiên Tướng đắc. Chọn 2026 Bính Ngọ sẽ thấy 34 tuổi mụ, đại vận 32–41 ở Tử Tức, tiểu vận Nô Bộc và lưu niên Tật Ách. Hóa Khoa năm sinh đi với Thái Âm, lưu Hóa Khoa năm 2026 đi với Văn Xương.

### Biên soạn và đối chiếu

| Phần | Dữ liệu và phạm vi |
| --- | --- |
| An sao | [Nhật Nguyệt 0.4.0](https://www.npmjs.com/package/@nhatnguyet/tu-vi/v/0.4.0), mã MIT. Dữ liệu của [Nhật Nguyệt](https://nhatnguyet.org). Xem thông báo bản quyền trong `web/THIRD-PARTY.txt`. |
| Tên và điều kiện cách cục | [Quy tắc nhận diện](https://unpkg.com/@nhatnguyet/tu-vi@0.4.0/src/cach-cuc.ts) và [các bảng Toàn Thư](https://unpkg.com/@nhatnguyet/tu-vi@0.4.0/src/cach-cuc-toan-thu.ts). `src/tuvi-patterns.js` có lời giải cho 37 tên mà gói nhận diện, gồm cả nhóm chính tinh. Chú văn do thư viện cung cấp. Một số tên nhóm chỉ cần một sao tại Mệnh. |
| Văn bản cổ | [Tử Vi Đẩu Số Toàn Thư, quyển I, Chư tinh vấn đáp luận](https://zh.wikisource.org/wiki/紫微斗數全書/卷一#諸星問答論). `src/tuvi-classics.js` lưu trích đoạn ngắn và liên kết đến mục tương ứng của 14 chính tinh và 4 Hóa. Giải thích tiếng Việt và ví dụ hiện đại do ứng dụng biên soạn. |
| Sao tại cung | `src/stars.js` và `src/tuvi-themes.js` kết hợp nghĩa riêng của 91 sao ngoài chính tinh, gồm cả các vòng, với 10 nhóm ví dụ theo 12 cung. Ví dụ cùng chủ đề có thể dùng chung. |
| Luận kết hợp | `src/tuvi-context.js` xét điều kiện thực tế như Thiên Mã gặp lực cản, Lộc gặp Hao, sao trợ lực cùng sát tinh. `src/tuvi-interactions.js` đối chiếu chính tinh với sao hỗ trợ, nguồn lực và trở ngại. Ưu tiên trong cung, rồi tam hợp và xung chiếu. Đây là quy tắc biên soạn, không tự đặt thêm tên cách cục hoặc chấm điểm vận may. |
| Vận | `src/tuvi-periods.js` dùng [đại vận và cung chiếu](https://unpkg.com/@nhatnguyet/tu-vi@0.4.0/src/chieu-sau.ts), [hạn năm và tháng](https://unpkg.com/@nhatnguyet/tu-vi@0.4.0/src/luu-nien.ts), [năm sao lưu](https://unpkg.com/@nhatnguyet/tu-vi@0.4.0/src/luu-sao.ts). |

Ứng dụng không nhập các bộ lời luận hay kho tri thức có điều kiện phi thương mại. Xem [điều khoản dữ liệu Nhật Nguyệt](https://github.com/Nhat-Nguyet/nhatnguyet-lunar-ziwei-bazi-numerology/blob/main/DATA-LICENSE). Các liên kết tham khảo chỉ mở khi người đọc chọn. Tử Vi là hệ thống truyền thống, không có giá trị chẩn đoán hay dự báo đã được khoa học xác nhận.

### Cập nhật từ bản cũ

Mỗi lần mở cung, ứng dụng tính lại từ dữ liệu trên máy. Cùng cấu trúc lá số và phiên bản quy tắc cho cùng lời luận gốc. Các phần theo tuổi và vận còn phụ thuộc năm sinh âm, giới tính và năm xem. Không cần tạo trước hàng triệu lời luận. Có thể đếm cấu trúc gốc bằng `node scripts/count-charts.js 1900-01-31` với ngày cuối tùy chọn.

Máy chủ không đọc khóa hay mở SQLite nữa. Bản cập nhật không xóa tệp `.env`, cơ sở dữ liệu và bản lưu trên máy cũ. Nếu từng tạo khóa chỉ dùng cho dự án này, có thể thu hồi khóa tại nhà cung cấp. Dừng máy chủ cũ, build và khởi động lại để dùng phiên bản mới.

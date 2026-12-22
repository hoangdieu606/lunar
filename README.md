# Lịch Việt

Dùng **Node.js 24 LTS** phiên bản 24.3 trở lên và npm. Nếu chưa có mã nguồn, chạy `git clone https://github.com/hoangdieu606/lunar.git` rồi vào thư mục `lunar`. Nếu đã có, mở terminal trong thư mục gốc của repo và cập nhật nhánh `main`.

```sh
git switch main
git pull --ff-only origin main
npm ci
npm test
```

`npm test` chạy kiểm thử tự động. Để mở giao diện, chọn một trong hai cách dưới đây. Phần lịch và kho câu chạy được khi chưa cấu hình khóa AI.

## Thử trên điện thoại bằng Expo Go

Cài **Expo Go** tương thích Expo SDK 58 trên điện thoại. Kết nối máy tính và điện thoại vào cùng mạng Wi-Fi riêng có cho phép các thiết bị liên lạc với nhau. Tại thư mục gốc, chạy hai lệnh sau.

```sh
npm ci --prefix mobile
npm run expo
```

- Quét mã QR trong terminal bằng Expo Go trên Android hoặc Camera trên iPhone. Cho phép truy cập mạng cục bộ nếu điện thoại hỏi. Giữ terminal mở trong lúc thử và nhấn Ctrl+C khi xong.
- Lần sau chỉ cần `npm run expo` nếu các gói phụ thuộc chưa đổi. Lệnh này tự build giao diện và chạy cả máy chủ lịch lẫn Expo Metro. Không cần chạy thêm `npm start`.
- Đây là bản thử dùng WebView trong Expo Go. Điện thoại lấy địa chỉ máy tính từ mã QR và tải lịch qua mạng nội bộ. Cổng mặc định của Metro là 8081 và của lịch là 3001. Nếu máy báo lỗi kết nối, thử địa chỉ hiện trên màn hình lỗi bằng trình duyệt điện thoại, kiểm tra Wi-Fi, VPN và quyền truy cập mạng riêng của Node.js trên máy tính. Nếu cổng 3001 đã được dùng, đặt `CALENDAR_PORT=3002` trong `.env` ở thư mục gốc và chạy lại.
- Dữ liệu cục bộ như lời nhắc phụ thuộc vào thiết bị, trình duyệt và địa chỉ máy chủ. Dùng mạng tin cậy, nhất là nếu đã bật tính năng AI. Chỉ cấu hình khóa AI ở máy chủ.

## Thử trên web

```sh
npm run build
npm start
```

Mở [http://localhost:3000](http://localhost:3000). Sau khi sửa mã giao diện, build lại rồi tải lại trang. Có thể phục vụ riêng thư mục `web` sau khi build để dùng lịch, lập lá số và đọc luận giải sẵn có. Chức năng AI sử dụng máy chủ Node trong `server.js`.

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
- Mỗi cung được đọc cùng hai cung tam hợp và cung xung chiếu (cách 4, 8, 6 vị trí trên vòng 12 địa chi). Khi cung vô chính diệu, chỉ tham khảo chính tinh từ đối cung, giữ nguyên phụ tinh, độ sáng gốc và vị trí Tứ Hóa. Bản tổng quan và lời giải lá số gốc được tạo trên thiết bị. Chỉ khi người dùng yêu cầu AI, cấu trúc lá số mới được gửi đi như mô tả bên dưới.
- Tham khảo biểu tượng sao trong [Tử Vi Đẩu Số Toàn Thư, quyển I](https://zh.wikisource.org/wiki/紫微斗數全書/卷一), khái niệm [cung Thân](https://tracuutuvi.com/cung-than-trong-tu-vi.html), [tam phương tứ chính](https://tracuutuvi.com/tam-phuong-tu-chinh.html), [Mệnh vô chính diệu](https://tracuutuvi.com/menh-vo-chinh-dieu.html) và [Tuần, Triệt](https://tracuutuvi.com/tuan-triet.html) trên Tra Cứu Tử Vi. Ví dụ đời sống và lời gợi ý là phần biên soạn của ứng dụng. Kiểm thử xác nhận việc ghép dữ liệu và hiển thị, không xác nhận khả năng dự báo của tử vi.

### Màu sao và trường hợp Hóa Khoa

Màu của 109 tên sao và mục Tứ Hóa dựa trên [bảng ngũ hành của doanguyen/lasotuvi](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/Sao.py#L69) (MIT, xem web/THIRD-PARTY.txt). Kim dùng xám bạc, Mộc xanh lá, Thủy xanh đen, Hỏa đỏ và Thổ vàng đất. Tên sao được chuẩn hóa trong `src/star-elements.js` để khớp dữ liệu Nhật Nguyệt.

Riêng Hóa Khoa, [Sao.py dòng 192](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/Sao.py#L192) và [Tra Cứu Tử Vi](https://tracuutuvi.com/sao-hoa-khoa.html) xếp Thủy. [Tử Vi Việt Nam](https://tuvivietnam.vn/sao-hoa-khoa-de-nhat-giai-than-tuvivietnam/) ghi “Mộc đới Thủy” và nhắc đến cách xếp Dương Thủy. Ứng dụng dùng Mộc làm hành chính khi hiển thị Hóa Khoa. Quy ước này chỉ ảnh hưởng đến tên hành và màu chữ, không đổi hành của sao mang Hóa Khoa, cách an sao hay phân loại cát, hung.

## Giao diện Thiên Bàn

Trong thẻ **Tử vi**, nhập dữ liệu rồi chọn **Xem lá số**. Chuyển giữa Huyền Mực và Cổ Thư, bật hoặc tắt đường tam hợp và xung chiếu, thu gọn phụ tinh, chọn dạng thẻ, phóng to hoặc in một trang A4. Giao diện ghi nhớ lựa chọn sáng, tối trong trình duyệt. Nút **Sửa thông tin** giữ các ô đã nhập.

- Bấm ô giữa để đọc tổng quan. Chọn cung, mốc đại vận hoặc nút chọn nhanh để xem điểm sáng, điều cần lưu ý và lời khuyên. Trên điện thoại, phần đọc mở trong hộp thoại.
- Chọn một hành để làm nổi các sao tương ứng, chọn lại để bỏ lọc. Tỷ lệ đếm số sao trên cả 12 cung, gồm Tứ Hóa, trừ vòng Tràng Sinh. Đây là thống kê số lượng, không phải thước đo vận may.
- Phần trình bày dựa trên mẫu HTML người dùng cung cấp. Dữ liệu mẫu và 12 bài viết cố định của file không được đưa vào ứng dụng.

## Luận giải AI tùy chọn

### Nhập khóa trên Windows

Các lệnh sau dùng PowerShell tại thư mục chứa `package.json` và `server.js`. Cả `npm test` lẫn việc lập lá số đều chạy được khi chưa có khóa. Bài kiểm thử dùng phản hồi giả lập và cơ sở dữ liệu tạm.

1. Vào [OpenAI API Platform](https://platform.openai.com/), chọn đúng tổ chức và dự án. Kiểm tra [thanh toán API](https://platform.openai.com/settings/organization/billing/overview). Thuê bao ChatGPT và phí API được tính riêng.
2. Trong [API keys](https://platform.openai.com/api-keys), tạo khóa bí mật riêng cho dự án Lịch Việt. Nếu giới hạn quyền, cần cho phép gửi yêu cầu tới Responses API và dùng mô hình đã chọn. Giữ khóa kín.
3. Tạo tệp `.env` ở gốc repo nếu chưa có. Các lệnh này giữ nguyên tệp có sẵn.

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

4. Ở dòng `OPENAI_API_KEY=`, dán khóa ngay sau dấu bằng, lưu tệp rồi đóng Notepad. Kiểm tra tên tệp là `.env`, tránh đuôi `.txt`. Chỉ sửa bản `.env` trên máy. Đừng nhập khóa vào tệp mẫu, thư mục `web`, `mobile`, biến `EXPO_PUBLIC_*`, dòng lệnh, Git hay tin nhắn. Nếu đã lộ, thu hồi khóa và tạo khóa khác.
5. Dừng tiến trình cũ bằng Ctrl+C. Chạy `npm run expo` hoặc chạy `npm run build` rồi `npm start`. Máy chủ đọc `.env` khi khởi động. Nếu Windows đã có biến môi trường cùng tên, giá trị của biến đó được ưu tiên. Mặc định dùng `gpt-4.1-mini`. Tùy chọn `OPENAI_MODEL` cần mô hình hỗ trợ Responses API và Structured Outputs.
6. Mở [trạng thái Expo](http://localhost:3001/api/reading) hoặc [trạng thái web](http://localhost:3000/api/reading) trên máy tính. `enabled: true` nghĩa là đã đọc được giá trị khóa. Việc này chưa xác nhận quyền, số dư hoặc mô hình. `hasSaved: true` nghĩa là SQLite có ít nhất một bản ghi.
7. Muốn thử thật, vào **Tử vi → Xem lá số → ô giữa → Luận giải thêm bằng AI → Xem luận giải AI**. Lần tạo mới có thể tốn phí. Xem [Usage](https://platform.openai.com/usage) để kiểm soát chi phí. Để thử chỉ đọc cache, bỏ chọn **Lưu thêm trên thiết bị này** trước lần tạo, sau đó xóa giá trị khóa trong `.env`, khởi động lại cùng máy chủ và mở lại đúng mục. Chọn **Tìm bản đã lưu** nếu được hỏi.

### Dùng thêm Gemini

Bản hiện tại chỉ gọi OpenAI. Việc thêm `GEMINI_API_KEY` vào tệp sẽ không bật thêm nhà cung cấp. Khuyến nghị dùng một nhà cung cấp trước và giữ lại phần luận giải sẵn nếu máy chủ không tạo được nội dung mới. Khi có nhà cung cấp dự phòng, cần thông báo rõ dữ liệu được gửi đi đâu, có sự đồng ý của người dùng và giới hạn chi phí chung. Chỉ cân nhắc chuyển khi có sự cố tạm thời. Không tự chuyển để vượt ngân sách, hạn mức, lỗi xác thực hoặc từ chối an toàn.

### Luồng xử lý

1. Trình duyệt an sao bằng Nhật Nguyệt. Mở **Luận giải thêm bằng AI** sẽ tìm bản lưu trên thiết bị trước. Nếu đã có bản hợp lệ, không phát sinh yêu cầu mạng cho mục đó. Nếu chưa có, ứng dụng kiểm tra trạng thái qua `GET /api/reading`. Chỉ khi người dùng bấm **Xem luận giải AI** hoặc **Tìm bản đã lưu**, ứng dụng mới gửi JSON đến `POST /api/reading` trên cùng máy chủ.
2. `src/ai-contract.js` chỉ trích xuất mục cần đọc, hành Mệnh và Cục, dữ liệu 12 cung, chính tinh và độ sáng, phụ tinh, vòng Tràng Sinh, Tứ Hóa, Tuần, Triệt và vị trí Thân. Dữ liệu không kèm họ tên, ngày giờ sinh hay giới tính, nhưng cấu trúc lá số vẫn có thể tiết lộ thông tin cá nhân.
3. Máy chủ kiểm tra trường dữ liệu, tên cung, sao và các giá trị cho phép rồi tra cứu SQLite. Chỉ khi chưa có kết quả hợp lệ, `server/reading.js` mới gọi OpenAI Responses API với `store: false`, yêu cầu JSON đúng cấu trúc `tag, overview, strength, caution, advice`. Ứng dụng kiểm tra kiểu, độ dài và trường bắt buộc trước khi lưu, hiển thị dưới dạng văn bản thuần. Cấu trúc đúng không đảm bảo diễn giải chính xác. Xem thêm [chính sách xử lý dữ liệu API](https://platform.openai.com/docs/guides/your-data).
4. Mỗi lá số có tối đa 13 mục riêng, gồm tổng quan và 12 cung. Mỗi mục được tạo theo yêu cầu. Máy chủ ghi kết quả đạt kiểm tra vào SQLite trước khi trả về. Các yêu cầu trùng trong lúc chờ dùng chung một cuộc gọi trong cùng tiến trình. Không lưu phản hồi lỗi, thiếu hoặc bị từ chối.
5. Nếu không có khóa, máy chủ vẫn trả bản đã lưu. Khi không có bản lưu và AI không khả dụng, phần luận giải sẵn trên thiết bị vẫn hoạt động. Chạy `npm test` để kiểm tra hợp đồng dữ liệu, API và lưu trữ bằng phản hồi giả lập, không cần khóa.

### Lưu và dùng lại kết quả

- Khóa tra cứu là SHA-256 của phiên bản định dạng, mục đang xem và vị trí sao đã chuẩn hóa trong `readingIdentity`. Đổi tên, thứ tự hiển thị sao, đổi mô hình AI hay nhập ngày âm và dương tương ứng vẫn dùng lại câu trả lời đầu tiên cho cùng dữ liệu. Thay đổi vị trí sao hoặc chọn mục khác tạo khóa riêng. Nếu cần thay đổi quy tắc luận giải và làm mới các bản cũ, tăng phiên bản trong `src/ai-contract.js` rồi build lại. Các bản đã lưu không tự hết hạn.
- Trình duyệt lưu thêm bản sao trong `localStorage` khi người dùng giữ lựa chọn **Lưu thêm trên thiết bị này**. Trên máy dùng chung nên bỏ chọn. Nút **Xóa bản trên thiết bị** chỉ xóa bản cục bộ của mục đó. Nếu trình duyệt chặn lưu trữ hoặc không hỗ trợ Web Crypto, ứng dụng vẫn tra cứu trên máy chủ.
- Máy chủ lưu mã băm và nội dung JSON trong `data/readings.sqlite`, bên ngoài thư mục web và không đưa vào Git. Không lưu biểu mẫu sinh hoặc JSON đầu vào. Trên máy chủ triển khai, gắn ổ đĩa bền vào thư mục `data` hoặc đặt `READING_DB_PATH` đến tệp trên ổ đĩa đó. Nếu mất tệp và không còn bản cục bộ thì cần tạo lại. Quản trị viên có thể sao lưu và dọn tệp SQLite khi máy chủ dừng. Không đưa dữ liệu riêng của người dùng vào nội dung dùng chung.
- Máy chủ mẫu phù hợp để thử riêng, giới hạn toàn tiến trình tối đa 3 cuộc gọi đồng thời và 30 cuộc gọi mới mỗi giờ. Việc đọc bản lưu không trừ hạn mức. Nếu mở ra Internet cần bổ sung xác thực, hạn mức theo tài khoản và kiểm soát chi phí tại nhà cung cấp trước khi bật khóa. Khi chạy nhiều máy chủ, cần dùng kho lưu trữ chung và phối hợp các yêu cầu đang chờ giữa các máy.

### Có bao nhiêu lá số để lưu?

Một ngày dương có 12 khung giờ địa chi và 2 lựa chọn giới tính. Cùng giờ địa chi, phút sinh khác nhau cho cùng cách an sao. Ngày âm và ngày dương tương ứng chỉ tính một lần. Tên và ngày sinh khác nhau cũng có thể cho cùng cấu trúc mà AI nhận.

| Từ 01/01/1900 đến | Tổ hợp ngày, giờ, giới tính | Cấu trúc khác nhau theo khóa lưu | Số bản nếu tạo đủ 13 mục |
| --- | ---: | ---: | ---: |
| 22/12/2026 | 1.113.048 | 454.372 | 5.906.836 |
| 31/12/2099 | 1.753.176 | 455.376 | 5.919.888 |

Mẫu nhập chỉ nhận ngày sinh đến hôm nay. Dòng cuối là phép đếm mở rộng đến hết phạm vi lịch. Chạy `node scripts/count-charts.js` để đếm toàn bộ hoặc `node scripts/count-charts.js 2026-12-22` để giới hạn ngày cuối. Lệnh có thể mất vài phút. Lệnh này dùng Nhật Nguyệt 0.4.0 và khóa `reading-v1` của ứng dụng, không đọc dữ liệu cá nhân, không gọi AI và không tạo nội dung trong SQLite.

Mỗi cấu trúc có 1 tổng quan và 12 cung. Mở một mục chỉ tạo bản cho mục đó. Nếu đã có đủ các bản hợp lệ, máy chủ có thể trả toàn bộ từ SQLite mà không gọi AI. Điều này chỉ đúng khi giữ nguyên quy tắc và phiên bản khóa, giữ được tệp dữ liệu và mọi người dùng truy cập cùng kho lưu trữ. Bản lưu trong SQLite của máy cá nhân không đi theo `git pull`.

Với giới hạn mặc định 30 lượt tạo mới mỗi giờ, một tiến trình chạy liên tục cần khoảng 22,5 năm để tạo trước 5.919.888 mục nếu mọi lần gọi đều thành công. Nên tạo theo nhu cầu và theo dõi số lần dùng lại. Có thể tắt tạo mới bằng cách bỏ khóa và khởi động lại, đồng thời giữ nguyên SQLite để đọc các mục đã có.

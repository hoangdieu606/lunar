# Lịch Việt

Dùng **Node.js 24 LTS** phiên bản 24.3 trở lên và npm. Nếu chưa có mã nguồn, chạy `git clone https://github.com/hoangdieu606/lunar.git` rồi vào thư mục `lunar`. Nếu đã có, mở terminal trong thư mục gốc của repo và cập nhật nhánh `main`.

```sh
git switch main
git pull --ff-only origin main
npm ci
npm test
```

`npm test` chạy kiểm thử tự động. Để mở giao diện, chọn một trong hai cách dưới đây. Lịch, lá số, các bài viết và công cụ đều dùng được không cần khóa. Riêng bản tin ngày và tuần có tùy chọn bổ sung Gemini trên máy chủ.

## Thử trên điện thoại bằng Expo Go

Cài **Expo Go** tương thích Expo SDK 58 trên điện thoại. Kết nối máy tính và điện thoại vào cùng mạng Wi-Fi riêng có cho phép các thiết bị liên lạc với nhau. Tại thư mục gốc, chạy hai lệnh sau.

```sh
npm ci --prefix mobile
npm run expo
```

- Quét mã QR trong terminal bằng Expo Go trên Android hoặc Camera trên iPhone. Cho phép truy cập mạng cục bộ nếu điện thoại hỏi. Giữ terminal mở trong lúc thử và nhấn Ctrl+C khi xong.
- Lần sau chỉ cần `npm run expo` nếu các gói phụ thuộc chưa đổi. Lệnh này tự build và gọi Expo Metro. Không cần chạy máy chủ lịch riêng.
- Expo Go dùng mạng để nhận gói thử từ Metro. Sau khi tải xong, WebView dùng bản HTML, JavaScript, CSS và phông chữ nhúng trong `mobile/calendar.generated.js`. Có thể ngắt mạng để lập và luận lá số. Cần mạng để tải lại gói phát triển hoặc nhận bản tin chung khi đã cấu hình. Bản Expo Go chưa phải bộ cài phân phối trên cửa hàng.
- Khi đổi mã, chạy lại `npm run build` ở thư mục gốc. Tệp sinh tự động được bỏ qua trong Git. Build trước khi xuất ứng dụng từ thư mục `mobile`.
- Bản di động dùng địa chỉ nội bộ cố định `https://lich-viet.invalid/` cho kho lưu trữ của WebView, không kết nối đến địa chỉ này. Lời nhắc và cài đặt đã lưu ở địa chỉ LAN trước đây có thể không hiện trong bản nhúng. Kho cũ không bị xóa.

## Thử trên web

```sh
npm run build
npm start
```

Mở [http://localhost:3000](http://localhost:3000). Sau khi sửa mã giao diện, build lại rồi tải lại trang. Có thể phục vụ riêng thư mục `web` sau khi build để dùng lịch, lập lá số và đọc luận giải sẵn có. Máy chủ Node phục vụ thêm bản tin dùng chung tại `/van.json` nếu có. Để dùng trên web cần tải trang và tài nguyên ban đầu.

## Danh mục Tử vi

Lịch và Tử vi dùng cùng nút sáng/tối, phông chữ và thanh điều hướng. Trên điện thoại, nền thanh điều hướng chạm đáy màn hình. Các nút chừa khoảng trống cho vùng cử chỉ của hệ điều hành.

Năm mẫu HTML được cung cấp cho dự án gồm 12 cung hoàng đạo, 12 con giáp, Bài Tarot, Bói quẻ Khổng Minh và Bản đồ sao cá nhân. Nội dung, biểu tượng và hình vẽ được đóng gói trong `src/content/`, `src/ritual-art.js` và `src/sky-reading.js`. Năm mục này dùng được ngoại tuyến trên Expo Go sau khi tải ứng dụng. Web cần tải trang trước. Không tải mã từ các file mẫu hay mở trang ngoài khi sử dụng.

- **Phương Tây** gồm Tử vi hằng ngày, 12 cung hoàng đạo, Thần số học, Bài Tarot và Bản đồ sao cá nhân.
- **Phương Đông** gồm Tử vi hằng ngày, 12 con giáp, Lá số tử vi và Bói quẻ Khổng Minh.
- **12 cung hoàng đạo** và **12 con giáp** gồm 24 bài viết. Chọn tên để xem biểu tượng, thơ, tính cách, tình cảm, công việc, tài lộc và lời khuyên. Khoảng ngày của cung Mặt Trời có thể xê dịch theo năm và giờ. Con giáp Việt Nam dùng năm âm lịch, đổi ở Tết. Hai thư viện hoạt động ngoại tuyến và không cần nhập ngày sinh.
- **Thần số học** theo quy ước Pythagoras trong `src/profiles.js`. Ngày sinh dương lịch cho ba chỉ số. Nhập thêm tên để tính Sứ mệnh, Linh hồn và Nhân cách nếu có các nhóm chữ tương ứng. Bỏ dấu, quy Đ về D, coi Y là nguyên âm, dùng A–Z lần lượt 1–9. Cộng các chữ số, giữ 11, 22, 33 trừ năm cá nhân.
- **Tarot** có 22 lá Ẩn chính và 56 lá Ẩn phụ theo thứ tự Rider–Waite–Smith. Chọn trải một hoặc ba lá, có thể bật chiều ngược. Mỗi lá có thơ và hai bộ lời giải theo chiều xuôi, ngược về tổng quan, tình cảm, công việc và tài chính. Theo mẫu, mỗi lá Ẩn chính có một hình riêng, các lá Ẩn phụ dùng chung hình theo bộ.
- **Bản đồ sao cá nhân** hiển thị vòng sao, các vị trí, góc hợp và luận giải 12 nhà theo mẫu. Ứng dụng dùng [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) tính kinh độ hoàng đạo địa tâm của 10 thiên thể. Tính cung Mọc và Thiên Đỉnh từ tọa độ, giờ sao và độ nghiêng hoàng đạo, dùng hệ nhiệt đới và nhà nguyên cung. Năm góc 0°, 60°, 90°, 120°, 180° lấy sai số tối đa 5°. Nhập giờ địa phương và độ lệch UTC tại thời điểm sinh, ứng dụng không tự tra lịch sử múi giờ. Tọa độ thành phố là số gần đúng. Trong `destiny.test.js`, đối chiếu mẫu 06/06/1993 lúc 12 giờ Hà Nội (UTC+7) với Swiss Ephemeris qua `calc_ut` và `houses`. Dung sai 0,01° áp dụng cho mẫu này.
- **Quẻ Khổng Minh** cho gieo ngẫu nhiên hoặc nhập số 1–384. Mỗi quẻ có thơ, lời khuyên và bốn phần luận về công danh, tài lộc, tình duyên và xuất hành. Số quẻ theo mẫu mới, mỗi nhóm sáu số liên tiếp ứng với sáu hào từ dưới lên của một quẻ gốc. Ứng dụng đảo hào động để xác định quẻ biến. Ví dụ quẻ số 1 là Thuần Càn, hào 1 động, biến thành Thiên Phong Cấu. Khi tra lại số đã xem ở bản cũ, bạn có thể gặp quẻ khác do đổi bảng đánh số.

## Bản tin hằng ngày và hằng tuần

Chọn **Tử vi hằng ngày** của một nhóm rồi chọn **Hôm nay** hoặc **Tuần này**. Mốc thời gian theo Việt Nam, tuần từ thứ Hai tới Chủ nhật. Khi chưa có bản tin đúng kỳ, ứng dụng hiển thị gợi ý có sẵn trên máy. Các gợi ý này luân phiên theo ngày hoặc tuần và có thể lặp lại. Bản tin chỉ mang tính giải trí.

### Bật Gemini trên máy chủ nếu cần

1. Dùng một máy chủ Node có thư mục lưu trữ bền vững. Chọn một mô hình Gemini hỗ trợ `generateContent` và đầu ra JSON theo lược đồ. Kiểm tra hạn mức và bảng giá trong tài khoản trước khi bật. Số lượt gọi ít không bảo đảm miễn phí.
2. Tại thư mục gốc cạnh `server.js`, tạo tệp `.env` cục bộ và thay cả hai giá trị mẫu dưới đây. Nhập mã mô hình không kèm tiền tố `models/`. Có thể đặt hai biến trong phần quản lý bí mật của máy chủ. Không đưa khóa vào Git, mã giao diện hay biến `EXPO_PUBLIC_*`.

```dotenv
GEMINI_API_KEY=thay_bang_khoa_cua_ban
GEMINI_MODEL=thay_bang_ma_mo_hinh
```

3. Chạy `npm run build` và `npm start`. Máy chủ cần chạy thường xuyên. Khi có đủ hai biến, tác vụ chạy vào khoảng **05:00 giờ Việt Nam** hoặc chạy bù khi máy chủ khởi động sau 05:00 cùng ngày. Để tắt, bỏ các biến rồi khởi động lại. Máy chủ vẫn đọc được bản tin đã lưu.
4. Mở `/van.json` trên chính máy chủ để kiểm tra. Khi chưa có dữ liệu, HTTP 204 là bình thường. Khi có dữ liệu, JSON gồm `west` và/hoặc `east`, mỗi nhóm có `day` và `week` ghi ngày bắt đầu cùng 12 nội dung theo thứ tự trong ứng dụng. Kiểm tra ngày trong JSON khi một lần tạo mới gặp lỗi.
5. Web tự đọc cùng máy chủ. Với Expo, đặt `EXPO_PUBLIC_FORECAST_ORIGIN` trong `mobile/.env` thành địa chỉ HTTPS của máy chủ Lịch Việt do bạn quản lý, chỉ gồm giao thức và tên miền, sau đó khởi động lại Metro hoặc xuất gói mới. Nếu bỏ trống, ứng dụng nhúng chỉ dùng nội dung trên máy.

Máy chủ tạo tối đa hai yêu cầu Gemini mỗi ngày cho một thư mục dữ liệu bền vững. Mỗi nhóm dùng một yêu cầu cho cả 12 tên, kèm nội dung tuần khi tuần đó chưa có. Chỉ gửi tên cung hoặc con giáp và mốc thời gian cùng yêu cầu viết. Không gửi tên người dùng, ngày sinh, vị trí, lá số hoặc lịch sử xem. Việc mở một mục trong app chỉ đọc JSON dùng chung, có thể lưu đệm 5 phút.

Tệp `data/forecast/current.json` được thay thế sau khi kiểm tra dữ liệu từng nhóm. Tệp `YYYY-MM-DD.lock` đánh dấu lượt chạy trước khi gọi dịch vụ. Không tự thử lại trong ngày, kể cả khi API lỗi hoặc máy chủ bị dừng giữa chừng. Nếu triển khai lại, giữ nguyên thư mục `data/forecast/`. Dùng một tiến trình tạo và phục vụ bản tin, có thể thêm bộ nhớ đệm HTTP phía trước. Nhiều máy chủ có ổ đĩa độc lập sẽ có hạn mức riêng. Thư mục tạm mất sau mỗi lần triển khai sẽ không duy trì được giới hạn này.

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
- Đối chiếu [17/2/2026](https://www.xemlicham.com/am-lich/nam/2026/thang/2/ngay/17) và [18/2/2026](https://www.xemlicham.com/am-lich/nam/2026/thang/2/ngay/18). Ngọc Hạp có sao Thụ Tử ngày 17 trong khi bảng Thọ Tử v1 của bộ lọc không đánh dấu ngày đó. Không gộp dị bản. Mọi ngày đều có bảng Ngọc Hạp 11 sao theo [dị bản Lịch Việt Nam](https://github.com/bangluutru/lichvietnam/blob/8e639533194f6a8c7796e7977d13e6376701487e/src/lib/almanac.ts#L565-L587). Bỏ hai giá trị mặc định khi không có quy tắc khớp. Đây là nguồn thứ cấp, không phải toàn văn Ngọc Hạp.
- [Bảng VN v1](https://github.com/mnoyd/amlich/blob/4023aeb46123201defbe7a3abf0f938ca3e3918c/docs/almanac/taboo-v1-table-freeze.md) cho Sát Chủ, Thọ Tử, Tam Nương, Nguyệt Kỵ. Tháng nhuận dùng cùng số tháng. Dương Công theo Vạn Niên 0.2.0, gồm 8 và 29 tháng 7. Khác một số dị bản.
- Bộ lọc riêng yêu cầu hoàng đạo, trực trong bảng jobs, không kiêng theo Hiệp Kỷ, không vướng ngày kỵ (kể cả Thọ Tử vốn là cảnh báo ở VN v1), không trực xung với tuổi nhập. Lục hợp và tam hợp không xóa điều kỵ. Quan hệ hai tuổi và tú chỉ tham khảo. Không có phần trăm dự đoán.
- [Quy tắc tuổi](https://github.com/mnoyd/amlich/tree/4023aeb46123201defbe7a3abf0f938ca3e3918c/docs/reference) cho Kim Lâu cô dâu, Tam Tai, Cửu Diệu và tên sáu cung Hoang Ốc. App đếm từ mốc chục cho Hoang Ốc thay vì rút gọn chữ số. Mượn tuổi gợi ý 21–90 tuổi mụ. [Bát Trạch](https://www.npmjs.com/package/@nhatnguyet/fengshui/v/0.4.0) theo năm sinh âm lịch, tra từ 1900. Các tập tục này chỉ để tham khảo.
- Tờ lịch đổi màu theo thứ, có chế độ sáng và tối. Các câu đã lưu từ phiên bản cũ vẫn nằm trong mục Cá nhân.
- Nhắc lịch một lần hoặc ngày giỗ âm lịch hằng năm, lưu trong localStorage. Tờ lịch nhắc giỗ trước 7 ngày, 1 ngày và đúng ngày. Chọn tháng thường hoặc ưu tiên tháng nhuận, ngày 30 chuyển về 29 khi thiếu. Tệp .ics xuất từng ngày đến hết 2099, kèm báo lúc 9 giờ sáng hôm trước theo giờ địa phương nếu ứng dụng lịch hỗ trợ. Sau khi xoá lời nhắc trên web cần xoá riêng các mục đã nhập vào lịch thiết bị.
- Chạm một ô trong lịch tháng để chọn ngày, sau đó bấm Xem ngày hoặc chạm lại ô đã chọn để mở tờ lịch. Lịch tháng có đổi lịch hai chiều, danh sách ngày lễ và lịch nghỉ Tết công chức, viên chức 2025–2027. Đối chiếu Báo Chính phủ các năm [2025](https://baochinhphu.vn/tet-nguyen-dan-at-ty-2025-thu-tuong-dong-y-nghi-9-ngay-lien-tuc-102241126202134613.htm), [2026](https://baochinhphu.vn/bo-noi-vu-thong-bao-lich-nghi-tet-am-lich-va-nghi-le-quoc-khanh-nam-2026-102251017095507785.htm), [2027](https://baochinhphu.vn/nghi-tet-am-lich-2027-keo-dai-7-ngay-nghi-quoc-khanh-4-ngay-102261010095648278.htm). Các năm khác chỉ tính ngày lễ, không suy diễn ngày nghỉ bù. Các mốc kỷ niệm lặp hằng năm theo lịch hiện đại, không tái hiện quy định lịch sử.

## Tử vi và tra ngày

- Lịch ngày → Chi tiết ngày & tìm ngày tốt mở chung một màn hình, mặc định xét ngày đang hiển thị. Chọn khoảng ngày để so sánh hoặc vuốt sang ngày bên cạnh.
- Tử vi dùng [Nhật Nguyệt 0.4.0](https://www.npmjs.com/package/@nhatnguyet/tu-vi/v/0.4.0), UTC+7, giữ ngày sinh lúc 23 giờ. Khi nhập ngày âm, chuyển sang dương theo cùng hệ rồi kiểm tra ngược cả cờ nhuận. Nếu bảng lịch chính khác với ngày âm dùng để an sao, ứng dụng hiển thị cảnh báo.
- Phần đọc Mệnh, Thân, chính tinh và Tứ Hóa là diễn giải biểu tượng do ứng dụng biên soạn. Không dùng để dự báo hay quyết định y tế, tài chính. Biểu mẫu sinh chỉ nằm trong bộ nhớ của trang.

Lá số tương tác hiển thị 12 cung, các vòng sao, đại vận và dấu Tuần, Triệt theo Nhật Nguyệt. Chạm vào ô giữa, kể cả dòng họ tên, để đọc tóm tắt bốn chủ đề tính cách, công việc, tiền bạc và tình cảm. Bấm **Xem thêm** để mở phần đầy đủ. Chạm nền hoặc tiêu đề từng cung để xem luận giải, chọn tên sao để tra cứu. Nút Quay lại giữ vị trí đang đọc. Bản phóng to dùng cùng dữ liệu và thao tác. Màu chữ hỗ trợ phân biệt tên sao. Phần giải nghĩa ngắn trong src/stars.js do ứng dụng biên soạn, không phải nguyên văn sách cổ.

Giao diện Thiên Bàn dùng Be Vietnam Pro và Noto Serif, có bộ ký tự tiếng Việt lưu tại máy. Xem giấy phép trong OFL.txt, web/NotoSerif-LICENSE.txt và web/Inter-LICENSE.txt. Cột trái xếp cát tinh rồi đến sao trung tính, cột phải là hung tinh. Ưu tiên nhóm auspicious/malefic của Nhật Nguyệt, sau đó tra bảng bổ sung trong src/tuvi.js. Hóa Kỵ nằm bên phải, ba hóa còn lại bên trái. Chính tinh ở đầu cung và vòng Tràng Sinh ở chân cung. Đây là quy ước trình bày để tra cứu.

### Cách luận và nguồn tham khảo

- `src/palace-text.js` chứa lời giải riêng theo cung cho 14 chính tinh và 4 hóa, cùng nhận xét cho 24 cặp chính tinh và 39 kết hợp giữa Tứ Hóa với sao mang hóa theo bảng năm sinh của Nhật Nguyệt. `src/tuvi-reading.js` chọn lời giải dựa trên dữ liệu lá số, độ sáng, một số phụ tinh và bộ sao đồng cung, Tuần, Triệt. Phần Mệnh–Cục so hành cuối của nạp âm năm sinh với hành đầu của tên cục theo vòng Kim → Thủy → Mộc → Hỏa → Thổ → Kim.
- Mỗi cung được đọc cùng hai cung tam hợp và cung xung chiếu (cách 4, 8, 6 vị trí trên vòng 12 địa chi). Khi cung vô chính diệu, chỉ tham khảo chính tinh từ đối cung, giữ nguyên phụ tinh, độ sáng gốc và vị trí Tứ Hóa. Bản tổng quan và lời giải lá số gốc được tạo trên thiết bị. Không gửi dữ liệu sinh hay lá số đến máy chủ. Phần giải thích về mỗi sao được mở ngay trên lá số.
- Tham khảo biểu tượng sao trong [Tử Vi Đẩu Số Toàn Thư, quyển I](https://zh.wikisource.org/wiki/紫微斗數全書/卷一), khái niệm [cung Thân](https://tracuutuvi.com/cung-than-trong-tu-vi.html), [tam phương tứ chính](https://tracuutuvi.com/tam-phuong-tu-chinh.html), [Mệnh vô chính diệu](https://tracuutuvi.com/menh-vo-chinh-dieu.html) và [Tuần, Triệt](https://tracuutuvi.com/tuan-triet.html) trên Tra Cứu Tử Vi. Ví dụ đời sống và lời gợi ý là phần biên soạn của ứng dụng. Kiểm thử xác nhận việc ghép dữ liệu và hiển thị, không xác nhận khả năng dự báo của tử vi.

### Màu sao và trường hợp Hóa Khoa

Màu của 109 tên sao và mục Tứ Hóa dựa trên [bảng ngũ hành của doanguyen/lasotuvi](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/Sao.py#L69) (MIT, xem web/THIRD-PARTY.txt). Kim dùng xám bạc, Mộc xanh lá, Thủy xanh đen, Hỏa đỏ và Thổ vàng đất. Tên sao được chuẩn hóa trong `src/star-elements.js` để khớp dữ liệu Nhật Nguyệt.

Riêng Hóa Khoa, [Sao.py dòng 192](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/Sao.py#L192) và [Tra Cứu Tử Vi](https://tracuutuvi.com/sao-hoa-khoa.html) xếp Thủy. [Tử Vi Việt Nam](https://tuvivietnam.vn/sao-hoa-khoa-de-nhat-giai-than-tuvivietnam/) ghi “Mộc đới Thủy” và nhắc đến cách xếp Dương Thủy. Ứng dụng dùng Mộc làm hành chính khi hiển thị Hóa Khoa. Quy ước này chỉ ảnh hưởng đến tên hành và màu chữ, không đổi hành của sao mang Hóa Khoa, cách an sao hay phân loại cát, hung.

## Giao diện Thiên Bàn

Mở **Tử vi → Tử vi phương Đông → Lá số tử vi**, nhập dữ liệu rồi chọn **Xem lá số**. Chọn **Tuỳ chọn** để mở các công cụ trình bày. Bạn có thể bật hoặc tắt đường tam hợp và xung chiếu, thu gọn phụ tinh, chọn dạng thẻ, phóng to hoặc in một trang A4. Lá số theo chế độ sáng hoặc tối đã chọn trên lịch. Nút **Sửa thông tin** giữ các ô đã nhập.

- Bấm ô giữa để đọc tổng quan. Chọn cung hoặc nút chọn nhanh để xem điểm sáng, điều cần lưu ý và lời khuyên. Chọn mốc tuổi để xem đại vận, chọn năm trong đại vận hoặc bấm **Vận năm** để xem chi tiết. Trên điện thoại, phần đọc mở trong hộp thoại.
- Chọn một hành để làm nổi các sao tương ứng, chọn lại để bỏ lọc. Tỷ lệ đếm số sao trên cả 12 cung, gồm Tứ Hóa, trừ vòng Tràng Sinh. Đây là thống kê số lượng, không phải thước đo vận may.
- Lá số dùng bố cục từ mẫu Thiên Bàn. Dữ liệu sinh và phần luận 12 cung được tạo theo thông tin bạn nhập.

## Luận giải trên thiết bị

### Cách dùng phần Xem thêm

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
| Văn bản cổ | [Tử Vi Đẩu Số Toàn Thư, quyển I, Chư tinh vấn đáp luận](https://zh.wikisource.org/wiki/紫微斗數全書/卷一#諸星問答論). `src/tuvi-classics.js` lưu trích đoạn ngắn và tên mục tương ứng của 14 chính tinh và 4 Hóa. Giải thích tiếng Việt và ví dụ hiện đại do ứng dụng biên soạn. |
| Sao tại cung | `src/stars.js` và `src/tuvi-themes.js` kết hợp nghĩa riêng của 91 sao ngoài chính tinh, gồm cả các vòng, với 10 nhóm ví dụ theo 12 cung. Ví dụ cùng chủ đề có thể dùng chung. |
| Luận kết hợp | `src/tuvi-context.js` xét điều kiện thực tế như Thiên Mã gặp lực cản, Lộc gặp Hao, sao trợ lực cùng sát tinh. `src/tuvi-interactions.js` đối chiếu chính tinh với sao hỗ trợ, nguồn lực và trở ngại. Ưu tiên trong cung, rồi tam hợp và xung chiếu. Đây là quy tắc biên soạn, không tự đặt thêm tên cách cục hoặc chấm điểm vận may. |
| Vận | `src/tuvi-periods.js` dùng [đại vận và cung chiếu](https://unpkg.com/@nhatnguyet/tu-vi@0.4.0/src/chieu-sau.ts), [hạn năm và tháng](https://unpkg.com/@nhatnguyet/tu-vi@0.4.0/src/luu-nien.ts), [năm sao lưu](https://unpkg.com/@nhatnguyet/tu-vi@0.4.0/src/luu-sao.ts). |

Ứng dụng không nhập các bộ lời luận hay kho tri thức có điều kiện phi thương mại. Xem [điều khoản dữ liệu Nhật Nguyệt](https://github.com/Nhat-Nguyet/nhatnguyet-lunar-ziwei-bazi-numerology/blob/main/DATA-LICENSE). Các liên kết tham khảo được lưu trong tài liệu dự án. Giao diện không có liên kết dẫn ra ngoài. Tử Vi là hệ thống truyền thống, không có giá trị chẩn đoán hay dự báo đã được khoa học xác nhận.

### Cập nhật từ bản cũ

Mỗi lần mở cung, ứng dụng tính lại từ dữ liệu trên máy. Cùng cấu trúc lá số và phiên bản quy tắc cho cùng lời luận gốc. Các phần theo tuổi và vận còn phụ thuộc năm sinh âm, giới tính và năm xem. Không cần tạo trước hàng triệu lời luận. Có thể đếm cấu trúc gốc bằng `node scripts/count-charts.js 1900-01-31` với ngày cuối tùy chọn.

Phần luận lá số đã bỏ API và SQLite. Cấu hình Gemini tùy chọn chỉ phục vụ bản tin chung. Bản cập nhật không xóa tệp `.env`, cơ sở dữ liệu và bản lưu trên máy cũ. Nếu từng dùng khóa cho dịch vụ luận lá số cũ, hãy kiểm tra và gỡ các biến không còn dùng trước khi khởi động lại. Dừng máy chủ cũ, build và khởi động lại để dùng phiên bản mới.

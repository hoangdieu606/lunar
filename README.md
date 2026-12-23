# Lịch Việt

Dùng **Node.js 24 LTS** phiên bản 24.3 trở lên và npm. Nếu chưa có mã nguồn, chạy `git clone https://github.com/hoangdieu606/lunar.git` rồi vào thư mục `lunar`. Nếu đã có, mở terminal trong thư mục gốc của repo và cập nhật nhánh `main`.

```sh
git switch main
git pull --ff-only origin main
npm ci
npm test
```

`npm test` chạy kiểm thử tự động. Để mở giao diện, chọn một trong hai cách dưới đây. Lịch, các bài viết và công cụ đều dùng được không cần khóa. Riêng bản tin ngày và tuần có tùy chọn bổ sung Gemini trên máy chủ.

## Thử trên điện thoại bằng Expo Go

Cài **Expo Go** tương thích Expo SDK 58 trên điện thoại. Kết nối máy tính và điện thoại vào cùng mạng Wi-Fi riêng có cho phép các thiết bị liên lạc với nhau. Tại thư mục gốc, chạy hai lệnh sau.

```sh
npm ci --prefix mobile
npm run expo
```

- Quét mã QR trong terminal bằng Expo Go trên Android hoặc Camera trên iPhone. Cho phép truy cập mạng cục bộ nếu điện thoại hỏi. Giữ terminal mở trong lúc thử và nhấn Ctrl+C khi xong.
- Lần sau chỉ cần `npm run expo` nếu các gói phụ thuộc chưa đổi. Lệnh này tự build và gọi Expo Metro. Không cần chạy máy chủ lịch riêng.
- Expo Go dùng mạng để nhận gói thử từ Metro. Sau khi tải xong, WebView dùng bản HTML, JavaScript, CSS và phông chữ nhúng trong `mobile/calendar.generated.js`. Có thể ngắt mạng để tra lịch và dùng các công cụ. Cần mạng để tải lại gói phát triển hoặc nhận bản tin chung khi đã cấu hình. Bản Expo Go chưa phải bộ cài phân phối trên cửa hàng.
- Khi đổi mã, chạy lại `npm run build` ở thư mục gốc. Tệp sinh tự động được bỏ qua trong Git. Build trước khi xuất ứng dụng từ thư mục `mobile`.
- Bản di động dùng địa chỉ nội bộ cố định `https://lich-viet.invalid/` cho kho lưu trữ của WebView, không kết nối đến địa chỉ này. Lời nhắc và cài đặt đã lưu ở địa chỉ LAN trước đây có thể không hiện trong bản nhúng. Kho cũ không bị xóa.

## Thử trên web

```sh
npm run build
npm start
```

Mở [http://localhost:3000](http://localhost:3000). Sau khi sửa mã giao diện, build lại rồi tải lại trang. Có thể phục vụ riêng thư mục `web` sau khi build để dùng lịch và các công cụ ngoại tuyến. Máy chủ Node phục vụ thêm bản tin dùng chung tại `/van.json` nếu có. Để dùng trên web cần tải trang và tài nguyên ban đầu.

## Danh mục Tử vi

Lịch và Tử vi dùng cùng nút sáng/tối, phông chữ và thanh điều hướng. Expo đặt nội dung trong vùng an toàn của Android và iOS. Màn hình Ngày và Tháng tự điều chỉnh theo phần còn trống giữa thanh đầu và menu dưới. Nhấn phím quay lại của Android để đóng bộ chọn hoặc trở về trang trước.

Nội dung và hình vẽ được tích hợp từ các mẫu HTML cung cấp cho dự án. Các công cụ hoạt động trên máy và dùng chung giao diện của lịch. Chỉ bản tin tổng quan ngày hoặc tuần mới có thể tải thêm dữ liệu chung từ máy chủ.

- **Phương Tây** gồm Tử vi hằng ngày, 12 cung hoàng đạo, Thần số học, Bài Tarot và Bản đồ sao cá nhân.
- **Phương Đông** gồm Tử vi hằng ngày, 12 con giáp và Bói quẻ Khổng Minh.
- **12 cung hoàng đạo** và **12 con giáp** gồm 24 bài viết. Chọn tên để xem biểu tượng, thơ, tính cách, tình cảm, công việc, tài lộc và lời khuyên. Khoảng ngày của cung Mặt Trời có thể xê dịch theo năm và giờ. Con giáp Việt Nam dùng năm âm lịch, đổi ở Tết. Hai thư viện hoạt động ngoại tuyến và không cần nhập ngày sinh.
- **Thần số học** có tra cứu riêng 1–9, 11, 22, 33. Đường đời rút gọn từng phần ngày, tháng, năm rồi cộng và rút gọn, giữ 11, 22, 33. Số Ngày sinh rút gọn từ ngày. Số Thái độ tính từ ngày cộng tháng. Năm cá nhân dùng ngày, tháng và năm xem. Hai chỉ số sau rút về 1–9. Nhập tên để xem thêm Sứ mệnh, Linh hồn, Nhân cách. Theo bảng Pythagoras, bỏ dấu, đổi Đ thành D, quy A–Z về các giá trị 1–9 lặp lại. Y là nguyên âm khi không đứng cạnh A, E, I, O, U. Khi thiếu một nhóm chữ, ứng dụng bỏ qua chỉ số tương ứng.
- **Tarot** có 22 lá Ẩn chính và 56 lá Ẩn phụ theo thứ tự Rider–Waite–Smith. Chọn một lá hoặc trải ba lá theo thứ tự Quá khứ, Hiện tại, Tương lai. Có thể bật chiều ngược. Mỗi lá có thơ và hai bộ lời giải theo chiều xuôi, ngược về tổng quan, tình cảm, công việc và tài chính. Theo mẫu, mỗi lá Ẩn chính có một hình riêng, các lá Ẩn phụ dùng chung hình theo bộ.
- **Bản đồ sao cá nhân** hiển thị vòng sao, các vị trí, góc hợp và luận giải 12 nhà theo mẫu. Ứng dụng dùng [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) tính kinh độ hoàng đạo địa tâm của 10 thiên thể. Tính cung Mọc và Thiên Đỉnh từ tọa độ, giờ sao và độ nghiêng hoàng đạo, dùng hệ nhiệt đới và nhà nguyên cung. Năm góc 0°, 60°, 90°, 120°, 180° lấy sai số tối đa 5°. Nhập giờ địa phương và độ lệch UTC tại thời điểm sinh, ứng dụng không tự tra lịch sử múi giờ. Tọa độ thành phố là số gần đúng. Trong `destiny.test.js`, đối chiếu mẫu 06/06/1993 lúc 12 giờ Hà Nội (UTC+7) với Swiss Ephemeris qua `calc_ut` và `houses`. Dung sai 0,01° áp dụng cho mẫu này.
- **Quẻ Khổng Minh** cho gieo ngẫu nhiên hoặc nhập số 1–384. Mỗi quẻ có thơ, lời khuyên và bốn phần luận về công danh, tài lộc, tình duyên và xuất hành. Số quẻ theo mẫu mới, mỗi nhóm sáu số liên tiếp ứng với sáu hào từ dưới lên của một quẻ gốc. Ứng dụng đảo hào động để xác định quẻ biến. Ví dụ quẻ số 1 là Thuần Càn, hào 1 động, biến thành Thiên Phong Cấu. Khi tra lại số đã xem ở bản cũ, bạn có thể gặp quẻ khác do đổi bảng đánh số.

## Cá nhân và Nhắc

Hồ sơ, danh sách tra hộ và lời nhắc được lưu trên thiết bị trong `localStorage.vietCalendar`. Chọn ngày và giờ bằng bánh xe. Hồ sơ đã lưu điền sẵn vào Thần số học và Bản đồ sao. Năm sinh âm lịch dùng cho tra ngày, tuổi làm nhà. Con giáp lấy theo năm âm lịch tại Việt Nam. Cung hoàng đạo dùng khoảng ngày trong mẫu.

Trong **Nhắc**, có thể lọc ngày lễ, lịch âm hoặc ngày cá nhân. Thêm ngày lặp hằng năm theo âm hoặc dương lịch, hoặc nhắc một lần theo dương lịch. Ngày 29/2 dương chỉ lặp vào năm nhuận. Lời nhắc âm ngày 30 chuyển về 29 nếu tháng thiếu. Mặc định dùng tháng thường, có thể ưu tiên tháng nhuận. Rằm và mùng 1 tính cả tháng nhuận.

- Trên điện thoại, bật chuông để nhận thông báo cục bộ vào 7 giờ sáng hôm trước theo giờ thiết bị. Hãy cấp quyền thông báo khi bật lần đầu. Ứng dụng đặt tối đa 60 kỳ sự kiện sắp tới và cập nhật khi mở lại hoặc thay đổi cài đặt. Giờ nhận thực tế phụ thuộc hệ điều hành.
- Expo Go trên Android hỗ trợ thông báo cục bộ. Ứng dụng ưu tiên kênh **Lịch Việt**. Nếu Expo báo `ERR_UNEXPECTED` khi tạo kênh, ứng dụng kiểm tra lại kênh vừa tạo rồi dùng kênh mặc định của Expo khi cần. Nếu máy không hỏi quyền, vào **Cài đặt → Ứng dụng → Expo Go → Thông báo** để kiểm tra quyền và kênh đang sử dụng. Android 12 trở xuống không có hộp thoại xin quyền thông báo như Android 13 trở lên. Với bản cài riêng, chọn **Lịch Việt** thay cho **Expo Go**. Nếu quyền hoặc kênh bị chặn, dùng nút **Mở cài đặt** trong ứng dụng rồi quay lại và bật chuông lần nữa.
- Để kiểm tra, vào **Nhắc** và tạo một sự kiện một lần vào ngày kia. Nếu đã cấp quyền, chuông của sự kiện sẽ bật và điện thoại sẽ có lịch nhắc vào 7 giờ sáng mai. Khi nâng cấp, ứng dụng tự hủy các lịch nhắc tử vi buổi sáng cũ.
- Trên web, thông báo hiện khi trang đang mở. Có thể tải tệp `.ics` cho sự kiện cá nhân và nhập vào ứng dụng lịch để nhận nhắc khi đóng trang. Các kỳ lặp được xuất đến hết năm 2099, kèm nhắc lúc 9 giờ sáng hôm trước nếu ứng dụng lịch hỗ trợ. Sau khi xóa trên web cần xóa riêng những sự kiện đã nhập vào lịch thiết bị.

## Bản tin hằng ngày và hằng tuần

Chọn **Tử vi hằng ngày** của một nhóm rồi chọn **Hôm qua**, **Hôm nay**, **Ngày mai** hoặc **Tuần này**. Mốc thời gian theo Việt Nam, tuần từ thứ Hai tới Chủ nhật. Khi chưa có bản tin đúng kỳ, ứng dụng hiển thị gợi ý có sẵn trên máy. Các gợi ý này luân phiên theo ngày hoặc tuần và có thể lặp lại. Bản tin chỉ mang tính giải trí.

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

Máy chủ tạo tối đa hai yêu cầu Gemini mỗi ngày cho một thư mục dữ liệu bền vững. Mỗi nhóm dùng một yêu cầu cho cả 12 tên, kèm nội dung tuần khi tuần đó chưa có. Chỉ gửi tên cung hoặc con giáp và mốc thời gian cùng yêu cầu viết. Không gửi tên người dùng, ngày sinh, vị trí hoặc lịch sử xem. Việc mở một mục trong app chỉ đọc JSON dùng chung, có thể lưu đệm 5 phút.

Tệp `data/forecast/current.json` được thay thế sau khi kiểm tra dữ liệu từng nhóm. Tệp `YYYY-MM-DD.lock` đánh dấu lượt chạy trước khi gọi dịch vụ. Không tự thử lại trong ngày, kể cả khi API lỗi hoặc máy chủ bị dừng giữa chừng. Nếu triển khai lại, giữ nguyên thư mục `data/forecast/`. Dùng một tiến trình tạo và phục vụ bản tin, có thể thêm bộ nhớ đệm HTTP phía trước. Nhiều máy chủ có ổ đĩa độc lập sẽ có hạn mức riêng. Thư mục tạm mất sau mỗi lần triển khai sẽ không duy trì được giới hạn này.

## Câu mỗi ngày

- Vào ngày lễ, tờ lịch hiện ngày và tên lễ. Chạm vào tên lễ để xem tất cả sự kiện và lời nhắc cùng ngày. Những ngày khác, dòng **Nên làm** dùng cùng danh sách công việc với **Chi tiết ngày**. Chạm vào dòng để xem chi tiết hoặc vào chuông bên cạnh để đọc lời nhắc nếu có.
- Kho có **366 câu** gồm 117 danh ngôn, 109 châm ngôn, 109 ngạn ngữ, 16 câu ca dao và 15 câu tục ngữ. Các câu cũ được giữ nguyên thứ tự lưu. Bản mới bổ sung 327 câu trong `src/world-quotes.js`.
- Lật từng ngày hoặc vuốt ngang. Nhãn bên dưới ghi thể loại kèm tên tác giả khi có, ví dụ “Danh ngôn - Nguyễn Du”. Chạm vào câu để đọc lời giải nghĩa ngắn ngay cả khi ngoại tuyến. Trên máy tính có thể rê chuột lên câu để xem tên tác phẩm hoặc nguồn khi có. Các câu quốc tế là bản dịch ý ngắn. Địa danh hoặc ngôn ngữ của ngạn ngữ chỉ truyền thống lưu truyền, nhiều câu có dị bản ở nhiều nơi.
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
- Chạm một ô trong lịch tháng để chọn ngày, sau đó bấm Xem ngày hoặc chạm lại ô đã chọn để mở tờ lịch. Trong **Tháng**, chạm ngày trong ô Đổi ngày để cuộn chọn ngày dương hoặc âm. Tháng có hai kỳ sẽ hiện ô chọn tháng nhuận. Vào **Nhắc → Lễ Tết → Ngày lễ và lịch nghỉ Tết** để xem danh sách theo năm và lịch nghỉ Tết của công chức, viên chức 2025–2027. Đối chiếu Báo Chính phủ các năm [2025](https://baochinhphu.vn/tet-nguyen-dan-at-ty-2025-thu-tuong-dong-y-nghi-9-ngay-lien-tuc-102241126202134613.htm), [2026](https://baochinhphu.vn/bo-noi-vu-thong-bao-lich-nghi-tet-am-lich-va-nghi-le-quoc-khanh-nam-2026-102251017095507785.htm), [2027](https://baochinhphu.vn/nghi-tet-am-lich-2027-keo-dai-7-ngay-nghi-quoc-khanh-4-ngay-102261010095648278.htm). Các năm khác chỉ tính ngày lễ, không suy diễn ngày nghỉ bù. Các mốc kỷ niệm lặp hằng năm theo lịch hiện đại, không tái hiện quy định lịch sử.

## Tra ngày

- Lịch ngày → Chi tiết ngày & tìm ngày tốt mở chung một màn hình, mặc định xét ngày đang hiển thị. Chọn khoảng ngày để so sánh hoặc vuốt sang ngày bên cạnh.

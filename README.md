# Lịch Việt

Dùng **Node.js 24 LTS** phiên bản 24.3 trở lên và npm. Nếu chưa có mã nguồn, chạy `git clone https://github.com/hoangdieu606/lunar.git` rồi vào thư mục `lunar`. Nếu đã có, mở terminal trong thư mục gốc của repo và cập nhật nhánh `main`.

```sh
git switch main
git pull --ff-only origin main
npm ci
npm test
```

`npm test` chạy kiểm thử tự động. Để mở giao diện, chọn một trong hai cách dưới đây. Lịch, các bài viết và công cụ đều dùng được không cần khóa. Ứng dụng lấy bản tin ngày và tuần đã tạo sẵn bằng Gemini khi có mạng, không cần khóa trên điện thoại.

## Thử trên điện thoại bằng Expo Go

Cài **Expo Go** tương thích Expo SDK 58 trên điện thoại. Kết nối máy tính và điện thoại vào cùng mạng Wi-Fi riêng có cho phép các thiết bị liên lạc với nhau. Tại thư mục gốc, chạy hai lệnh sau.

```sh
npm ci --prefix mobile
npm run expo
```

- Quét mã QR trong terminal bằng Expo Go trên Android hoặc Camera trên iPhone. Cho phép truy cập mạng cục bộ nếu điện thoại hỏi. Giữ terminal mở trong lúc thử và nhấn Ctrl+C khi xong.
- Lần sau chỉ cần `npm run expo` nếu các gói phụ thuộc chưa đổi. Lệnh này tự build và gọi Expo Metro. Không cần chạy máy chủ lịch riêng.
- Expo Go dùng mạng để nhận gói thử từ Metro. Sau khi tải xong, WebView dùng bản HTML, JavaScript, CSS và phông chữ nhúng trong `mobile/calendar.generated.js`. Có thể ngắt mạng để tra lịch và dùng các công cụ. Cần mạng để tải lại gói phát triển hoặc nhận bản tin chung mới. Bản Expo Go chưa phải bộ cài phân phối trên cửa hàng.
- Khi đổi mã, chạy lại `npm run build` ở thư mục gốc. Tệp sinh tự động được bỏ qua trong Git. Build trước khi xuất ứng dụng từ thư mục `mobile`.
- Bản di động dùng địa chỉ nội bộ cố định `https://lich-viet.invalid/` cho kho lưu trữ của WebView, không kết nối đến địa chỉ này. Lời nhắc và cài đặt đã lưu ở địa chỉ LAN trước đây có thể không hiện trong bản nhúng. Kho cũ không bị xóa.

## Xuất Android App Bundle cho Google Play

Ứng dụng **Lịch Việt** dùng mã gói `com.hoquocdieu.lichviet`. Trước mỗi lần tải bản mới lên Google Play, tăng `expo.android.versionCode` trong `mobile/app.json`. Bản 1.0.0 dùng mã 1. Giữ khóa tải lên và mật khẩu bên ngoài repo, sao lưu riêng từng tệp.

Dùng JDK 21 và Android SDK có nền tảng 37.0. Từ thư mục gốc, sau khi chạy `npm ci` và `npm ci --prefix mobile`, thực hiện các lệnh sau. Trên Windows dùng `.\gradlew.bat` thay cho `./gradlew`.

```sh
npm run build
cd mobile
npx expo prebuild --platform android --no-install
cd android
./gradlew :app:bundleRelease
```

Bản release dùng R8 để tối ưu mã và loại tài nguyên thừa. Gradle tạo AAB chưa ký để tránh dùng khóa thử nghiệm của Expo. Vẫn trong thư mục `mobile/android`, thay đường dẫn đến khóa của bạn rồi nhập mật khẩu khi được hỏi.

```sh
jarsigner -keystore "/duong-dan-rieng/lich-viet-upload.p12" -storetype PKCS12 -signedjar Lich-Viet.aab app/build/outputs/bundle/release/app-release.aab lichviet-upload
jarsigner -verify Lich-Viet.aab
```

Tải `Lich-Viet.aab` đã ký lên kênh thử nghiệm nội bộ trong Play Console. Các lần cập nhật tiếp theo dùng lại khóa tải lên này.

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

Trong **Cá nhân**, nút **Danh sách tra hộ** hiển thị số hồ sơ người thân đã lưu. Chạm nút để thêm hoặc xóa hồ sơ. Khi mở **Thần số học** hoặc **Bản đồ sao cá nhân**, chạm **Hồ sơ của tôi** để chọn một người trong danh sách.

Phần **Ứng dụng & hỗ trợ** có hướng dẫn đọc được khi ngoại tuyến. **App cùng tác giả** mở trang nhà phát triển trên Google Play. **Góp ý & Báo lỗi** mở ứng dụng email để bạn soạn và tự gửi thư. Lịch Việt chỉ điền sẵn địa chỉ nhận và tiêu đề thư.

Trong **Nhắc → Lễ Tết**, mỗi dịp lễ và ngày kỷ niệm trong lịch đều có chuông riêng, mặc định tắt. Ngày của Mẹ là Chủ nhật thứ hai của tháng 5, Ngày của Cha là Chủ nhật thứ ba của tháng 6.

Trong **Tất cả** và **Âm lịch**, trăng khuyết màu tím là mùng 1, trăng tròn màu vàng là rằm 15. Mỗi loại hiển thị 12 kỳ tính từ hôm nay, bao gồm tháng nhuận và giới hạn đến hết năm 2099. Bật hoặc tắt chuông ở một dòng sẽ đổi cho tất cả các kỳ của loại đó. Hai loại có chuông độc lập.

Trong **Tất cả** hoặc **Cá nhân**, thêm ngày lặp hằng năm theo âm hoặc dương lịch, hoặc nhắc một lần theo dương lịch. Ngày 29/2 dương chỉ lặp vào năm nhuận. Lời nhắc âm ngày 30 chuyển về 29 nếu tháng thiếu. Mặc định dùng tháng thường, có thể ưu tiên tháng nhuận. Rằm và mùng 1 tính cả tháng nhuận.

- Trên điện thoại, bật chuông để nhận thông báo cục bộ vào 7 giờ sáng hôm trước theo giờ thiết bị. Hãy cấp quyền thông báo khi bật lần đầu. Ứng dụng đặt tối đa 60 kỳ sự kiện sắp tới và cập nhật khi mở lại hoặc thay đổi cài đặt. Giờ nhận thực tế phụ thuộc hệ điều hành.
- Expo Go trên Android hỗ trợ thông báo cục bộ. Ứng dụng ưu tiên kênh **Lịch Việt**. Nếu Expo báo `ERR_UNEXPECTED` khi tạo kênh, ứng dụng kiểm tra lại kênh vừa tạo rồi dùng kênh mặc định của Expo khi cần. Nếu máy không hỏi quyền, vào **Cài đặt → Ứng dụng → Expo Go → Thông báo** để kiểm tra quyền và kênh đang sử dụng. Android 12 trở xuống không có hộp thoại xin quyền thông báo như Android 13 trở lên. Với bản cài riêng, chọn **Lịch Việt** thay cho **Expo Go**. Nếu quyền hoặc kênh bị chặn, dùng nút **Mở cài đặt** trong ứng dụng rồi quay lại và bật chuông lần nữa.
- Để kiểm tra, vào **Nhắc** và tạo một sự kiện một lần vào ngày kia. Nếu đã cấp quyền, chuông của sự kiện sẽ bật và điện thoại sẽ có lịch nhắc vào 7 giờ sáng mai. Khi nâng cấp, ứng dụng tự hủy các lịch nhắc tử vi buổi sáng cũ.
- Trên web, thông báo hiện khi trang đang mở. Có thể tải tệp `.ics` cho sự kiện cá nhân và nhập vào ứng dụng lịch để nhận nhắc khi đóng trang. Các kỳ lặp được xuất đến hết năm 2099, kèm nhắc lúc 9 giờ sáng hôm trước nếu ứng dụng lịch hỗ trợ. Sau khi xóa trên web cần xóa riêng những sự kiện đã nhập vào lịch thiết bị.

## Thời tiết

Trong **Ngày → Thời tiết**, chọn một trong 34 tỉnh, thành. Chạm vào nhiệt độ để xem dự báo 7 ngày hoặc đổi địa điểm. Mỗi tỉnh dùng một điểm đại diện, ghi rõ trong bảng dự báo. Nhiệt độ là khoảng thấp nhất đến cao nhất trong ngày, cột Mưa là xác suất mưa cao nhất. **Chi tiết ngày** vẫn có Ngũ hành và tuổi xung.

- GitHub Actions chạy [Thời tiết Việt Nam](.github/workflows/thoi-tiet.yml) lúc 05:17 và 16:17 giờ Việt Nam. GitHub có thể khởi chạy trễ. Mỗi đợt lấy tất cả tọa độ trong một yêu cầu HTTP tới [Open-Meteo](https://open-meteo.com/en/docs) rồi lưu `weather.json` ở nhánh `thoi-tiet`. Không cần khóa Gemini. Nếu lỗi, tệp đã xuất vẫn được giữ. Có thể thử lại bằng **Run workflow**. Một kỳ đã xuất thành công sẽ được bỏ qua khi chạy lại.
- Thiết bị lưu lựa chọn riêng, không dùng GPS hoặc nơi sinh. Khi đã chọn địa điểm, ứng dụng tải cùng một tệp công khai cho tất cả địa điểm. Chỉ hiển thị dự báo khớp ngày đang xem từ hôm nay trở đi, với bản tin tối đa 36 giờ tuổi.
- Dữ liệu của [Open-Meteo](https://open-meteo.com/) theo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã làm tròn nhiệt độ và dịch mã thời tiết. API miễn phí dành cho mục đích phi thương mại. Hãy kiểm tra [điều khoản dịch vụ](https://open-meteo.com/en/terms) trước khi thêm quảng cáo, thu phí hoặc sử dụng vì mục đích thương mại.

## Tử vi hằng ngày với Gemini

### Chạy tự động trên GitHub Actions

1. Đăng nhập [Google AI Studio](https://aistudio.google.com/apikey). Nếu tài khoản mới đã có dự án mặc định, có thể dùng luôn dự án này. Để chọn một dự án Google Cloud có sẵn, vào **Dashboard → Projects → Import projects**. Kiểm tra hạn mức và gói giá của dự án trước khi dùng.
2. Trong **API Keys**, chọn **Create API key**, đặt tên `Lich Viet`, chọn dự án rồi chọn **Create key** và sao chép khóa. Khóa mới có thể mất một phút để có hiệu lực.
3. Vào [Settings → Secrets and variables → Actions](https://github.com/hoangdieu606/lunar/settings/secrets/actions) của repo. Chọn **New repository secret**, nhập `GEMINI_API_KEY` ở ô **Name**, dán khóa vào **Secret** và chọn **Add secret**. Không đưa khóa vào Git, tin nhắn, biến `EXPO_PUBLIC_*` hoặc bản cài điện thoại.
4. Vào [Actions → Tử vi hằng ngày](https://github.com/hoangdieu606/lunar/actions/workflows/tu-vi.yml), chọn **Run workflow**, nhánh `main`, bỏ trống tùy chọn **Chỉ kiểm tra khóa và mô hình** rồi bấm **Run workflow**. Nếu tích tùy chọn trên, GitHub chỉ kiểm tra khả năng truy cập mô hình, không tạo nội dung. Trong bước tạo bản tin, kiểm tra dòng **24/24 bản tin cập nhật**. Khi thiếu khóa, tác vụ chỉ báo cảnh báo và chưa tính lượt tạo.
5. Chạy `npm run expo`, mở **Tử vi → Tử vi hằng ngày** ở từng nhóm và bấm **Làm mới dữ liệu**. Nhãn **Gemini** cho biết nội dung đúng kỳ đã tải về. GitHub có thể mất vài phút để cập nhật tệp. Không cần máy chủ riêng hoặc cấu hình `mobile/.env`.

Tác vụ được hẹn lúc **05:07 giờ Việt Nam** mỗi sáng, có thể chạy muộn nếu GitHub bận. GitHub có thể tạm dừng lịch sau 60 ngày repo công khai không hoạt động. Nếu thấy bị tắt, chọn **Enable workflow**. Mô hình mặc định là `gemini-3.5-flash-lite`. Có thể chọn mô hình hỗ trợ `generateContent` và JSON có cấu trúc qua **Settings → Secrets and variables → Actions → Variables → New repository variable** với tên `GEMINI_MODEL`. Hạn mức miễn phí phụ thuộc vào dự án và mô hình.

Thông thường cả repo dùng hai yêu cầu tạo bản tin mỗi ngày, một cho 12 cung hoàng đạo và một cho 12 con giáp. Khi Gemini trả HTTP 500, 502, 503 hoặc 504, GitHub Actions chỉ thử lại yêu cầu lỗi tối đa hai lần, mặc định sau 10 và 30 giây. Nếu Google yêu cầu chờ lâu hơn qua `Retry-After`, tác vụ chờ theo chỉ dẫn tối đa 60 giây mỗi lần và bỏ qua lần thử nếu cần chờ lâu hơn. Các lần thử lại có thể dùng thêm hạn mức. Tác vụ chỉ gửi tên cung, tên con giáp, mốc thời gian và yêu cầu viết. Không gửi hồ sơ, giờ sinh hoặc vị trí. Nội dung gồm tổng quan, tình cảm, công việc, tài chính, sức khỏe và lời nhắn. Điểm số, màu sắc, con số và các chỉ số khác do ứng dụng tính. Bản tin chỉ mang tính giải trí.

Nhánh `tu-vi` chỉ chứa [van.json](https://raw.githubusercontent.com/hoangdieu606/lunar/tu-vi/van.json) công khai và `last-run.txt` đánh dấu ngày trước khi gọi API. Lịch tự động không chạy lại trong cùng ngày. Nếu vẫn thiếu, nhật ký ghi rõ nhóm và kỳ cần bổ sung. Chọn **Run workflow** trên `main` để tạo phần còn thiếu bằng mã mới nhất. Với tác vụ đã dùng bản sửa này, **Re-run failed jobs** cũng có thể chạy bù. Thay đổi tệp tác vụ trên `main` cũng kích hoạt bước này. Khi đã đủ 24 bản tin, chạy lại không gọi thêm Gemini. Nếu gặp HTTP 401/403 hãy kiểm tra khóa và quyền của dự án, HTTP 404 kiểm tra mô hình, HTTP 429 kiểm tra hạn mức. Sau khi khắc phục, chọn **Run workflow** hoặc chờ lượt tự động tiếp theo. Nhánh này cần được phép ghi bằng `GITHUB_TOKEN` của tác vụ.

Lần đầu tạo nội dung cho hôm nay, ngày mai và tuần hiện tại. Các lần sau dùng lại nội dung đã có, giữ hôm qua và tạo kỳ còn thiếu. Tuần bắt đầu thứ Hai, mốc ngày tính theo giờ Việt Nam. Điện thoại lưu bản tin để đọc khi mất mạng. Nếu chưa có bản tin đúng kỳ, nhãn **Có sẵn** cho biết ứng dụng dùng nội dung ngoại tuyến. Việc mở màn hình hoặc bấm làm mới chỉ tải tệp chung.

### Tùy chọn máy chủ riêng

`npm start` mặc định phục vụ tệp GitHub qua `/van.json` và dùng bộ nhớ đệm 5 phút. Nếu muốn tự tạo bản tin trên máy chủ riêng, tắt tác vụ GitHub để tránh tốn thêm lượt, đặt `GEMINI_API_KEY` và `GEMINI_MODEL` trong `.env` cục bộ cạnh `server.js` và chạy `npm run build` rồi `npm start`. Giữ một tiến trình với thư mục bền vững `data/forecast/`. Máy chủ tạo bản tin lúc 05:00 giờ Việt Nam hoặc chạy bù khi khởi động sau giờ này. Để chuyển điện thoại sang máy chủ riêng, đặt `EXPO_PUBLIC_FORECAST_ORIGIN` trong `mobile/.env` thành địa chỉ HTTPS của máy chủ rồi khởi động lại Metro hoặc xuất gói mới.

## Câu mỗi ngày

- Tờ lịch ưu tiên ngày lễ, tiếp theo là ngày Rằm và mùng 1 âm lịch, kể cả tháng nhuận và khi tắt chuông. Chạm vào dòng này để xem tất cả sự kiện và lời nhắc cùng ngày. Những ngày khác, dòng **Nên làm** dùng cùng danh sách công việc với **Chi tiết ngày**. Chạm vào dòng để xem chi tiết hoặc vào chuông bên cạnh để đọc lời nhắc nếu có.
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

## Web tại iqviet.net/lich-am

Worker `lunar` độc lập với website IQViet. Hai **Workers Routes** trong `wrangler.jsonc` chỉ áp dụng cho `iqviet.net/lich-am` và `iqviet.net/lich-am/*`. Giữ nguyên DNS đang bật proxy và Worker của trang chủ. Không đặt `iqviet.net` làm Custom Domain của Lunar. Cloudflare so khớp cả chuỗi truy vấn, nên dùng URL chuẩn không kèm tham số khi chia sẻ.

Trong tài khoản Cloudflare quản lý tên miền, vào **Workers & Pages → Create application → Import a repository**. Chọn `hoangdieu606/lunar`, nhánh `main`, tên Worker `lunar`, thư mục gốc repo. Để trống Build command và đặt Deploy command là `npx wrangler deploy`. Wrangler tự gọi `npm run build:cloudflare`. Token triển khai cần quyền sửa Workers Scripts và Workers Routes cho vùng iqviet.net. Sau khi triển khai, kiểm tra hai Routes ở **Settings → Domains & Routes**, mở trang lịch và kiểm tra trang chủ vẫn hiện bài test IQ.

Chạy thử với Node 24, `npm ci`, `npx wrangler dev`, mở `http://localhost:8787/lich-am`. Kiểm tra gói bằng `npx wrangler deploy --dry-run`. HTML ngày theo UTC+7 được tạo tại Worker. Các tệp giao diện được đặt tên theo nội dung và phục vụ bằng Static Assets. Dữ liệu tử vi và thời tiết lấy từ hai nhánh công khai của Lunar. Không cần khóa Gemini trong Worker.

Để Google tìm thấy trang mới khi chưa liên kết từ website chính, có thể gửi URL `https://iqviet.net/lich-am` trong mục kiểm tra URL của Google Search Console.

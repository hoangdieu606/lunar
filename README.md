# Lịch Việt

Web di động, dùng Node 22+ và Python 3. Chạy tại http://localhost:3000 sau các lệnh sau.

```sh
npm ci
npm test
npm run build
npm start
```

Sau khi sửa JS cần build lại. Có thể phục vụ riêng thư mục web sau khi build. Không cần API. Font số Be Vietnam Pro (OFL.txt).

## Dữ liệu và giới hạn

- [lunar-date-vn](https://www.npmjs.com/package/lunar-date-vn) tính âm lịch, can chi, tiết khí và giờ hoàng đạo. Ngày hiện tại dùng UTC+7. Kiểm thử tính liên tục không thay thế đối chiếu lịch chính thức.
- src/calendar.js tính vị trí Thanh Long từ chi Tý cho tháng Giêng rồi tiến hai chi mỗi tháng âm. Tháng nhuận dùng cùng số tháng. Trực Kiến bắt đầu ở chi tháng theo tiết khí, tính theo ngày. Xung theo cặp chi cách nhau 6 vị trí.
- Bảng jobs là quy ước gợi ý của ứng dụng, chưa thẩm định theo sách cổ. Với việc làm nhà và năm sinh âm lịch, bộ lọc chỉ giữ ngày thuộc năm không phạm Kim Lâu, Hoang Ốc hoặc Tam Tai. Quy tắc trong src/house.js chỉ để tham khảo theo dân gian. Chưa tính nhị thập bát tú hoặc hệ sao tốt xấu mở rộng.
- 31 câu luân phiên. Lời nhắc một lần theo ngày dương hiển thị trong ứng dụng. Không gửi thông báo nền. Dữ liệu lưu trong localStorage của trình duyệt.

- Khi gia chủ phạm hạn, cả báo cáo xem tuổi và kết quả tìm ngày động thổ gợi ý người từ 21 đến 90 tuổi mụ không phạm cả ba hạn trong năm âm lịch tương ứng. Khoảng tuổi này là giới hạn hiển thị của ứng dụng. Gợi ý không thay đổi năm sinh gia chủ hoặc bộ lọc ngày.

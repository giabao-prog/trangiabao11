# Bài thực hành 02 - HTTP Server

- Họ tên: Trần Gia Bảo
- Mã sinh viên: CD-CNTT18A06

## Mục tiêu
Sử dụng module http có sẵn của Node.js để tạo máy chủ tại cổng 3000, trả về HTML chứa họ tên và mã sinh viên khi truy cập trang chủ.

## Cách chạy
1. Cài Node.js nếu chưa có.
2. Mở Terminal tại thư mục chứa server.js.
3. Chạy `node server.js` hoặc `npm start`. Không cần npm install.
4. Truy cập http://localhost:3000.
5. Nhấn Ctrl+C để dừng máy chủ.

## Vai trò mã nguồn
- `require('http')`: nạp module HTTP.
- `http.createServer()`: tạo máy chủ và xử lý yêu cầu.
- `res.writeHead()`: thiết lập trạng thái HTTP và kiểu nội dung UTF-8.
- `res.end()`: gửi nội dung HTML về trình duyệt.
- `server.listen()`: lắng nghe tại cổng 3000.
- HTML/CSS: hiển thị và trang trí hồ sơ sinh viên.

## Nộp bài
Sao chép thư mục Bt02 vào Bai01 của repository NodeJS cá nhân, rồi chạy git add, git commit và git push tại thư mục gốc repository. Nộp liên kết GitHub thực tế của thư mục bài tập.

## Minh chứng
Chụp ảnh Terminal và giao diện localhost sau khi chạy trên máy cá nhân. Có thể bổ sung ảnh vào thư mục images.

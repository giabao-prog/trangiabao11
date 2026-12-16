# Bài 03 – Bt02: Web Server HTTP

- Sinh viên: Trần Gia Bảo
- Mã sinh viên: CD-CNTT18A06

## Cách chạy
Mở terminal tại thư mục Bt02, chạy `node bai02.js`. Không cần cài thư viện.

| Đường dẫn | Kết quả | HTTP |
|---|---|---|
| http://localhost:3000/ | Lời chào và mã sinh viên | 200 |
| http://localhost:3000/about | Giới thiệu bản thân | 200 |
| http://localhost:3000/khong-ton-tai | Trang không tồn tại | 404 |

## Vai trò mã nguồn
- `require('http')`: nạp module HTTP.
- `createServer`: tiếp nhận yêu cầu và phân tuyến theo pathname.
- `writeHead`: thiết lập mã trạng thái và kiểu nội dung HTML UTF-8.
- `end`: gửi HTML về trình duyệt.
- `listen(3000)`: mở cổng 3000.

## Ảnh minh chứng cần bổ sung sau khi chạy
- Ảnh 1: Terminal chạy `node bai02.js` (images/anh01.png).
- Ảnh 2: Trang chủ (images/anh02.png).
- Ảnh 3: Trang giới thiệu (images/anh03.png).
- Ảnh 4: Trang 404 và mã HTTP 404 trong Network (images/anh04.png).

## Nộp bài
Đưa Bai03/Bt02 vào repository NodeJS cá nhân. Tại thư mục gốc repository chạy `git add .`, `git commit -m "Hoan thanh Bai03 Bt02"`, `git push`.

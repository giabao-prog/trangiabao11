# Bài 01 – HTTP Server Node.js

- Sinh viên: Gia Bảo
- Công nghệ: Node.js thuần, HTML, CSS.

## Mục tiêu
Tạo máy chủ HTTP tại cổng 3000, trả về trang HTML chứa tên sinh viên mà không sử dụng Express hay thư viện ngoài.

## Cách chạy
Cài Node.js nếu chưa có. Mở Terminal tại thư mục chứa server.js và chạy:

```bash
node server.js
```

Truy cập http://localhost:3000. Nhấn Ctrl+C để dừng máy chủ.

## Vai trò mã nguồn
- `require('http')`: nạp module HTTP tích hợp.
- `http.createServer()`: tạo máy chủ và xử lý yêu cầu.
- `res.writeHead()`: thiết lập trạng thái 200 và kiểu nội dung HTML UTF-8.
- `res.end()`: trả nội dung HTML.
- `server.listen()`: lắng nghe tại cổng 3000.
- HTML/CSS: hiển thị tên Gia Bảo và thiết kế giao diện.

## Minh chứng
Sau khi chạy, chụp ảnh mã nguồn, Terminal và giao diện trình duyệt. Lưu vào thư mục images rồi bổ sung ảnh vào README nếu cần.

## Nộp GitHub
Sao chép thư mục Bai01/Bt01 vào repository NodeJS cá nhân. Tại thư mục gốc repository đã kết nối GitHub, chạy:

```bash
git add Bai01/Bt01
git commit -m "Gia Bao - HTTP Server"
git push
```
Nộp liên kết GitHub của thư mục bài tập.

# Bai03 - Bt07: HTTP và URL
Sinh viên: Trần Gia Bảo — CD-CNTT18A06

## Cách chạy
Cài Node.js, mở Terminal tại Bai03/Bt07, chạy `node bai07.js`. Không cần npm install.

## Chức năng
- http.createServer(): tạo máy chủ cổng 3001.
- new URL() và searchParams.get(): đọc đường dẫn và tham số.
- Number.isFinite(): kiểm tra số; trả HTTP 400 nếu thiếu hoặc sai tham số.
- HTTP 404 cho đường dẫn không tồn tại.

## Kiểm thử và ảnh minh chứng
Chụp ảnh thực tế rồi lưu theo tên dưới đây:

1. Terminal chạy server: ![Terminal](images/anh01.png)
2. http://localhost:3001/hello?name=Minh — Xin chào Minh: ![Hello](images/anh02.png)
3. http://localhost:3001/sum?a=10&b=20 — Tổng = 30: ![Sum](images/anh03.png)
4. http://localhost:3001/sum?a=abc&b=20 — HTTP 400: ![Lỗi](images/anh04.png)
5. http://localhost:3001/hello — HTTP 400: ![Thiếu tên](images/anh05.png)

## Nộp GitHub
Từ thư mục gốc repo NodeJS đã kết nối GitHub:
```bash
git add Bai03/Bt07
git commit -m "Tran Gia Bao - Bai03 Bt07"
git push
```

# Bài 03 – Bt03: Module File System

- Sinh viên: Trần Gia Bảo
- Mã sinh viên: CD-CNTT18A06
- Lớp: Chưa cung cấp (cập nhật biến `lop` trong bai03.js trước khi nộp).

## Mục tiêu
Sử dụng module fs của Node.js để tạo, đọc và ghi nối tập tin văn bản.

## Cách chạy
Từ thư mục gốc chứa Bai03:

```powershell
cd Bai03/Bt03
node bai03.js
```

Không cần npm install. Tập tin thongtin.txt được tạo tự động. Mỗi lần chạy, nội dung ban đầu được ghi lại để tránh trùng dòng lớp.

## Vai trò các lệnh
- `require('fs')`: nạp module xử lý tập tin.
- `path.join(__dirname, 'thongtin.txt')`: xác định vị trí tập tin cạnh mã nguồn.
- `fs.writeFile()`: tạo tập tin chứa họ tên và mã sinh viên.
- `fs.readFile()`: đọc và hiển thị nội dung ban đầu.
- `fs.appendFile()`: ghi nối tên lớp vào cuối tập tin.
- `fs.readFile()`: đọc lại nội dung đã cập nhật.
- `console.log()`: hiển thị kết quả trên Terminal.
- Các callback đảm bảo thao tác thực hiện đúng thứ tự và xử lý lỗi.

## Hình ảnh minh chứng
Sau khi cập nhật tên lớp, chạy chương trình và lưu ảnh thực tế vào thư mục images với tên sau:

### 1. Mã nguồn
![Mã nguồn](images/anh01.png)

### 2. Terminal hiển thị bốn bước
![Terminal](images/anh02.png)

### 3. Nội dung tập tin sau cập nhật
![Tập tin](images/anh03.png)

## Nộp bài
Đưa thư mục Bai03/Bt03 vào repository NodeJS. Từ thư mục gốc repository chạy:

```bash
git add Bai03/Bt03
git commit -m "Tran Gia Bao - Bai03 Bt03"
git push
```

## Kết luận
Chương trình tạo, đọc, ghi nối và đọc lại tập tin bằng module fs của Node.js.

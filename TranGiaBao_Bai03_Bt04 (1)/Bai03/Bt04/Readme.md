# Bài 03 – Bt04: MongoDB
Sinh viên: Trần Gia Bảo — CD-CNTT18A06

## Cách chạy
Cài Node.js và MongoDB Community Server, khởi động dịch vụ MongoDB tại cổng 27017.
Mở Terminal tại Bai03/Bt04:
```bash
npm install
node bai04.js
```
## Vai trò mã nguồn
- MongoClient: kết nối MongoDB cục bộ.
- db('qlsinhvien').collection('students'): chọn cơ sở dữ liệu và collection.
- insertMany(): thêm ba sinh viên mẫu gồm masv, hoten, tuoi, diem.
- find().toArray(): đọc danh sách; console.table(): hiển thị Terminal.
- finally và close(): đóng kết nối kể cả khi có lỗi.

Tuổi, điểm và hai sinh viên còn lại là dữ liệu minh họa. Mỗi lần chạy sẽ thêm ba bản ghi mới.

## Hình ảnh minh chứng
Bổ sung ảnh thực tế sau khi chạy:

![Cài thư viện](images/anh01.png)

![Kết quả Terminal](images/anh02.png)

![Dữ liệu MongoDB Compass](images/anh03.png)

## Nộp bài
Từ thư mục gốc NodeJS:
```bash
git add Bai03/Bt04
git commit -m "Tran Gia Bao - Bai03 Bt04"
git push
```

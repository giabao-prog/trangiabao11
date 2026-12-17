# Bài 03 - Bt05: Truy vấn và cập nhật MongoDB

- Sinh viên: Trần Gia Bảo
- Mã sinh viên: CD-CNTT18A06

## Yêu cầu và vai trò mã nguồn
- MongoClient: kết nối MongoDB cục bộ, database qlsinhvien, collection students của Bt04.
- find({ diem: { $gte: 7 } }): lọc điểm từ 7 trở lên.
- sort({ diem: -1 }): sắp xếp điểm giảm dần.
- updateOne({ masv }, { $set: { diem: 9.5 } }): cập nhật điểm Gia Bảo.
- findOne(): kiểm tra trước và sau cập nhật.
- finally và close(): đóng kết nối kể cả khi lỗi.

## Cách chạy
Khởi động MongoDB Community Server. Chạy Bt04 trước nếu chưa có dữ liệu. Từ thư mục chứa Bai03, chạy:

```powershell
cd Bai03/Bt05
npm.cmd install
node bai05.js
```

Kiểm tra MongoDB Compass bằng URI `mongodb://127.0.0.1:27017`.
Điểm mẫu của Gia Bảo thay đổi từ 9 thành 9.5. Nếu chạy lại, modifiedCount có thể bằng 0 vì điểm đã đúng.

## Hình ảnh minh chứng
Bổ sung ảnh thực tế vào thư mục images trước khi nộp.

### 1. Cài thư viện
![Cài thư viện](images/anh01.png)

### 2. Terminal lọc, sắp xếp và cập nhật
![Kết quả Terminal](images/anh02.png)

### 3. Dữ liệu sau cập nhật trong Compass
![MongoDB](images/anh03.png)

## Nộp bài
Sao chép Bai03/Bt05 vào repo NodeJS. Tại thư mục gốc repo:

```bash
git add Bai03/Bt05
git commit -m "Tran Gia Bao - Bai03 Bt05"
git push
```

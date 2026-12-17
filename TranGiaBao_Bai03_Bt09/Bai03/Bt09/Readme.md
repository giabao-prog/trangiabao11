# Bai03 - Bt09: Xóa dữ liệu MongoDB

Sinh viên: Trần Gia Bảo — CD-CNTT18A06.

## Cách chạy
Cài Node.js và MongoDB Community Server, khởi động MongoDB tại mongodb://127.0.0.1:27017. Từ thư mục Bt09 chạy:

```powershell
npm.cmd install
node bai09.js
```

## Vai trò mã nguồn
- MongoClient: kết nối database qlsinhvien, collection students_test.
- insertMany(): thêm 5 sinh viên mẫu.
- deleteOne(): xóa BT09-03.
- deleteMany(): xóa mọi sinh viên có điểm dưới 5 bằng $lt.
- find(): hiển thị danh sách; deletedCount cho biết số bản ghi đã xóa.
- finally: đóng kết nối.

Chương trình làm mới các mã sinh viên mẫu trước mỗi lần chạy. Chỉ dùng collection thử nghiệm, vì thao tác xóa điểm dưới 5 áp dụng cho toàn bộ students_test.

## Kết quả dự kiến với collection thử nghiệm trống
Thêm 5, xóa theo mã 1, xóa theo điểm 2, còn 2 sinh viên (Trần Gia Bảo và Nguyễn Minh An). Tuổi và điểm là dữ liệu mẫu.

## Ảnh minh chứng (bổ sung ảnh thực tế)
![Cài thư viện](images/anh01.png)
![Kết quả Terminal](images/anh02.png)
![MongoDB Compass](images/anh03.png)

## Nộp GitHub
Từ thư mục gốc repository NodeJS:

```bash
git add Bai03/Bt09
git commit -m "Tran Gia Bao - Bai03 Bt09"
git push
```

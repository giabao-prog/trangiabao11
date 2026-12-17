# Bai03 - Bt10: Liên kết sinh viên và khoa
Sinh viên: Trần Gia Bảo — CD-CNTT18A06

## Cách chạy
Khởi động MongoDB Community Server tại localhost:27017. Mở terminal tại Bai03/Bt10.

```bash
npm install
node bai10.js
```
Trên PowerShell nếu npm bị chặn, dùng `npm.cmd install`.

## Nội dung
Tạo dữ liệu mẫu trong qlsinhvien: departments (2 khoa), students_join (4 sinh viên). Dùng updateOne với upsert để tránh thêm trùng khi chạy lại. Dùng aggregate, $lookup theo makhoa, $unwind và $project để hiển thị masv, hoten, makhoa, tenkhoa.

## Kết quả dự kiến
4 sinh viên mẫu có tên khoa Công nghệ thông tin hoặc Kinh tế. Nếu collection đã có dữ liệu khác, kết quả có thể nhiều hơn.

## Ảnh minh chứng
Bổ sung ảnh thực tế sau khi chạy:

![Cài thư viện](images/anh01.png)
![Danh sách khoa](images/anh02.png)
![Danh sách sinh viên](images/anh03.png)
![Kết quả liên kết](images/anh04.png)

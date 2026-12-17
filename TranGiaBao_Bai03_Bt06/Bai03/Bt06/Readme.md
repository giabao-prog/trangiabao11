# Bài 03 - Bt06: Module xử lý điểm

- Sinh viên: Trần Gia Bảo
- Mã sinh viên: CD-CNTT18A06

## Mục tiêu
Tách các hàm tính điểm trung bình và xếp loại thành module riêng, xuất bằng module.exports và nhập bằng require().

## Cách chạy
Cài Node.js nếu chưa có. Mở Terminal tại thư mục gốc chứa Bai03:

```powershell
cd Bai03/Bt06
node bai06.js
```

Nếu đã ở Bt06, chỉ cần chạy `node bai06.js`. Không cần npm install.

## Vai trò các tập tin
- xulyDiem.js: tính trung bình cộng 3 môn, xếp loại Giỏi từ 8, Khá từ 6.5, Trung bình từ 5, Yếu dưới 5; xuất hai hàm bằng module.exports.
- bai06.js: dùng require() nhập hai hàm, tạo 3 sinh viên mẫu và hiển thị kết quả bằng console.table(). Xếp loại dựa trên điểm chưa làm tròn.

## Kết quả dự kiến
| Họ tên | Điểm trung bình | Xếp loại |
|---|---:|---|
| Trần Gia Bảo | 9.00 | Giỏi |
| Nguyễn Minh An | 7.00 | Khá |
| Lê Hoàng Nam | 6.00 | Trung bình |

Điểm và hai sinh viên còn lại là dữ liệu giả lập.

## Ảnh minh chứng
Chụp ảnh thực tế và lưu vào images với các tên sau:

### Ảnh 1: Module xử lý điểm
![Module](images/anh01.png)

### Ảnh 2: Chương trình chính
![Chuong trinh](images/anh02.png)

### Ảnh 3: Kết quả Terminal
![Ket qua](images/anh03.png)

## Nộp GitHub
Sao chép Bai03/Bt06 vào repository NodeJS đã kết nối GitHub. Tại thư mục gốc NodeJS:

```bash
git add Bai03/Bt06
git commit -m "Tran Gia Bao - Bai03 Bt06"
git push
```

Nộp liên kết thư mục Bai03/Bt06 trên GitHub.

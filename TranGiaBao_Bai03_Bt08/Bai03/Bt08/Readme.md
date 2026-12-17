# Bai03 - Bt08: Quản lý tập tin

- Sinh viên: Trần Gia Bảo
- Mã sinh viên: CD-CNTT18A06

## Cách chạy
Cài Node.js, mở Terminal tại NodeJS và chạy:

```powershell
cd Bai03/Bt08
node bai08.js
```

Không cần npm install.

## Vai trò mã nguồn
- mkdir: tạo thư mục data.
- writeFile: tạo ghichu.txt với 3 dòng và tạo tam.txt.
- fs.rename (qua promisify): đổi tên ghichu.txt thành ghichu_moi.txt.
- readFile: đọc nội dung sau đổi tên.
- fs.unlink (qua promisify): xóa tam.txt.
- async/await: đảm bảo thao tác đúng thứ tự; catch xử lý lỗi.

## Kết quả
Thư mục data chứa ghichu_moi.txt với 3 dòng. ghichu.txt và tam.txt không còn tồn tại. Terminal thông báo từng thao tác.

## Ảnh minh chứng (bổ sung ảnh thực tế)
![Mã nguồn](images/anh01.png)
![Terminal](images/anh02.png)
![Tập tin kết quả](images/anh03.png)

## Nộp GitHub
Tại thư mục gốc repository NodeJS đã kết nối GitHub:

```bash
git add Bai03/Bt08
git commit -m "Tran Gia Bao - Bai03 Bt08"
git push
```

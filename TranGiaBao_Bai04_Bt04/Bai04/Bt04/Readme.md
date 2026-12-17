# Bài 04 – Bt04 | Tính điểm học phần bằng Express và Pug

**Trần Gia Bảo · CD-CNTT18A06**

## Phần 1. Chạy và kiểm tra trên localhost

### 1. Cài đặt

Dùng Node.js từ 20 trở lên. Sau khi giải nén, mở thư mục chứa Bai04 trong VS Code và chạy lần lượt trong PowerShell.

```powershell
Set-Location Bai04/Bt04
npm.cmd ci
npm.cmd test
npm.cmd start
```

Nếu đang ở Bt04, bỏ lệnh đầu. Lệnh ci cài các thư viện đã khóa phiên bản. Lệnh test tự kiểm tra trên cổng tạm rồi dừng. Lệnh start chạy node app.js. Giữ Terminal mở, vào [http://localhost:3000](http://localhost:3000) và nhấn Ctrl+C khi cần dừng. Nếu cổng đang bận, dừng server bài cũ trước.

### 2. Thiết kế và luồng xử lý

- `app.js` chọn Pug làm view engine. GET / hiển thị biểu mẫu. POST /tinh-diem dùng express.urlencoded() để nhận hoten, tx, gk và ck.
- `views/layout.pug` là khung chung. `views/index.pug` dựng biểu mẫu, thông báo cạnh từng ô và kết quả. `views/error.pug` hiển thị lỗi trang.
- `grading.js` kiểm tra họ tên và các điểm, tính kết quả và xếp loại. Điểm từ 0 đến 10, cho phép hai chữ số sau dấu phẩy hoặc chấm. Họ tên tối đa 100 ký tự, chấp nhận chữ tiếng Việt.
- Dữ liệu sai được chuyển bằng next(error) đến middleware bốn tham số. HTTP 400 giữ giá trị đã nhập để sửa. Trang không tồn tại trả 404, nội dung quá lớn trả 413 và lỗi nội bộ trả 500.
- `public/style.css` định dạng giao diện. `public/form.js` điền ví dụ. Phép tính do máy chủ thực hiện, ứng dụng không ghi dữ liệu cá nhân vào cơ sở dữ liệu.

### 3. Công thức và quy ước xếp loại

**Điểm trung bình = Thường xuyên × 20% + Giữa kỳ × 30% + Cuối kỳ × 50%.**

Ví dụ 8 × 20% + 7 × 30% + 9 × 50% = 1,60 + 2,10 + 4,50 = **8,20 (Giỏi)**.

Đề không chỉ định ngưỡng xếp loại nên bài dùng thang của Bai03/Bt06. Xếp loại trước khi làm tròn. Mã nguồn quy đổi điểm sang số nguyên để tránh sai số ở ngưỡng.

| Điểm trung bình | Xếp loại |
|---|---|
| Từ 8 đến 10 | Giỏi |
| Từ 6,5 đến dưới 8 | Khá |
| Từ 5 đến dưới 6,5 | Trung bình |
| Từ 0 đến dưới 5 | Yếu |

### 4. Các bước chạy thử và ảnh kết quả

Ảnh bên dưới chụp từ Chromium khi chạy Express trên máy kiểm thử tại 127.0.0.1:3000. [Kết quả kiểm thử tự động](images/kiem-thu.txt) gồm các mốc xếp loại, giá trị biên, điểm sai và đường dẫn không hợp lệ.

**Bước 1. Mở trang chủ phiên bản 1.0.**

![Biểu mẫu](images/anh01.png)

**Bước 2. Bấm Điền mẫu hoặc nhập Trần Gia Bảo với điểm 8, 7 và 9.**

![Điền mẫu](images/anh02.png)

**Bước 3. Bấm Tính kết quả.** Trình duyệt gửi POST /tinh-diem. Máy chủ trả 200 và hiển thị kết quả 8,20 – Giỏi.

![Kết quả](images/anh03.png)

**Bước 4. Kiểm tra dữ liệu sai.** Nhập 11, để trống giữa kỳ và nhập abc ở cuối kỳ. HTTP 400 hiển thị ba thông báo riêng.

![Thông báo lỗi](images/anh04.png)

**Bước 5. Kiểm tra bố cục màn hình hẹp.**

<img src="images/anh05.png" width="320" alt="Giao diện trên màn hình 375 px">

<!-- Chèn ảnh Terminal trên máy cá nhân sau khi chạy. Ví dụ ![Terminal](images/terminal.png) -->

## Phần 2. Triển khai trên Render và cập nhật qua GitHub

**Liên kết ứng dụng trên Render** — Chưa có URL công khai. Thay dòng này bằng URL thật sau khi triển khai.

**Liên kết GitHub** — Bổ sung liên kết đến thư mục Bai04/Bt04 trong repo NodeJS.

### 1. Đưa bản 1.0 lên GitHub

Sao chép Bt04 vào Bai04 trong repo NodeJS đã clone. Kiểm tra đường dẫn NodeJS/Bai04/Bt04/package.json. Mở Terminal tại thư mục gốc repo và chạy các lệnh sau. Chưa chạy update-demo ở bước này.

```powershell
git status
git add Bai04/Bt04
git commit -m "Bai04 Bt04 v1.0 - Bieu mau Pug va tinh diem"
git push
```

### 2. Triển khai bản đầu

Mở [Render Dashboard](https://dashboard.render.com/), chọn New → Web Service, kết nối GitHub và chọn repo NodeJS. Chọn nhánh chứa commit vừa đẩy.

| Mục | Giá trị |
|---|---|
| Name | giabao-bai04-bt04 hoặc tên còn trống |
| Runtime | Node |
| Root Directory | Bai04/Bt04 |
| Build Command | npm ci |
| Start Command | npm start |
| Instance Type | Free |
| Auto-Deploy | On Commit |

Chọn Deploy Web Service. Ứng dụng đọc process.env.PORT và lắng nghe trên 0.0.0.0. Khi dịch vụ Live, mở URL thật do Render cấp, nhập mẫu và kiểm tra cuối trang có Phiên bản 1.0. Chụp màn hình có thanh địa chỉ và số phiên bản.

### 3. Cập nhật mã nguồn qua GitHub

Chỉ thực hiện sau khi bản 1.0 hoạt động trên hosting. Từ thư mục gốc repository NodeJS, chạy lần lượt các lệnh sau.

```powershell
Set-Location Bai04/Bt04
npm.cmd ci
npm.cmd run update-demo
npm.cmd test
git diff -- views/index.pug release.json
git add views/index.pug release.json
git commit -m "Bai04 Bt04 v1.1 - Them bang diem thanh phan"
git push
```

Lệnh update-demo dùng scripts/update.js để chèn bảng điểm thành phần vào views/index.pug và đổi release.json sang 1.1. Chạy lại lệnh không chèn trùng. Để xem trên máy cá nhân, dừng tiến trình cũ rồi chạy npm.cmd start.

Mở trang Deploys của dịch vụ Render. Đối chiếu mã commit với GitHub. Đợi lần triển khai thứ hai thành công. Truy cập lại cùng URL, bấm Điền mẫu và Tính kết quả. Kiểm tra số phiên bản 1.1 cùng ba phần điểm 1,60, 2,10 và 4,50. Nếu dịch vụ không tự triển khai, kiểm tra đúng nhánh và Auto-Deploy, sau đó dùng Manual Deploy → Deploy latest commit khi cần.

**Ảnh bản 1.1 chạy thử ở localhost**

![Bảng điểm thành phần sau khi chạy script cập nhật cục bộ](images/anh06.png)

### 4. Minh chứng cần bổ sung khi nộp

- Ảnh Terminal khởi động chương trình trên máy cá nhân.
- Ảnh trang Render bản 1.0 có thanh địa chỉ.
- Ảnh danh sách Deploys cho thấy hai commit khác nhau triển khai thành công.
- Ảnh trang Render bản 1.1 có bảng điểm thành phần và URL.
- Thay liên kết ở đầu phần 2, chèn ảnh thực tế đã lưu vào images và đẩy thay đổi lên GitHub.

<!--
![Render phiên bản 1.0](images/render-v1.png)
![Lịch sử triển khai](images/deploys.png)
![Render phiên bản 1.1](images/render-v2.png)
-->

Tài liệu tham khảo · [Web Service](https://render.com/docs/web-services) · [Triển khai qua Git](https://render.com/docs/deploys)

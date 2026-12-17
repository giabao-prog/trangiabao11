# Bài 04 – Bt03: Express Middleware
**Bảo Nhật Báo — Trần Gia Bảo — CD-CNTT18A06**

## Phần 1. Thực hiện và chạy trên localhost

### 1. Mục tiêu

Xây dựng website tin tức với các trang /, /news, /admin và /stats bằng Express. Tạo middleware đếm yêu cầu, ghi nhật ký truy cập và kiểm soát quyền quản trị. Trả đúng mã HTTP 200, 403 và 404.

### 2. Cài đặt và chạy

Nếu khởi tạo dự án từ đầu, dùng `npm init -y` và `npm install express`. Dự án này đã có package.json và package-lock.json. Cài Node.js phiên bản 20 trở lên (nên dùng bản LTS còn hỗ trợ). Giải nén ZIP và mở thư mục gốc trong Visual Studio Code. Chạy từng lệnh trong PowerShell:

```powershell
cd Bai04/Bt03
npm.cmd ci
npm.cmd test
node app.js
```

Nếu Terminal đã ở Bt03, bỏ qua lệnh cd. Lệnh test kiểm tra 8 yêu cầu HTTP liên tiếp cùng số đếm và nội dung; dùng cổng tạm và tự đóng server kiểm thử. Dừng bài trước nếu cổng 3000 đang được sử dụng.

Truy cập http://localhost:3000. Dừng server bằng Ctrl+C.

### 3. Cấu trúc và vai trò mã nguồn

- **app.js** – Khởi tạo Express, cấu hình middleware, route và mã HTTP.
- **views.js** – HTML các trang, menu, biểu mẫu mã truy cập và bảng nhật ký.
- **public/style.css** – Giao diện tiếng Việt, hỗ trợ điện thoại.
- **test.js** – Kiểm thử route, quyền truy cập và tính chính xác của bộ đếm.
- **images/** – Ảnh chạy thử và file nhật ký thực tế.
- **package.json / package-lock.json** – Thư viện Express và phiên bản đã cài.
- **.gitignore** – Loại node_modules và tệp môi trường khỏi bài nộp.

### 4. Các middleware

1. Bộ đếm được đặt trước tài nguyên tĩnh và các route, tăng stats.total cho mỗi yêu cầu, bao gồm cả CSS, lỗi 403, lỗi 404, yêu cầu kiểm tra từ hosting và /stats.
2. Bộ ghi nhật ký lưu thời điểm tiếp nhận theo UTC, phương thức HTTP và req.path. Khi phản hồi hoàn tất (sự kiện finish), ghi mã trạng thái bằng console.log và lưu tối đa 15 bản ghi gần đây. Không ghi query string có mã truy cập.
3. requireAdmin kiểm tra req.query.code. Sai hoặc thiếu mã trả res.status(403). Mã đúng gọi next() để chuyển đến trang quản trị.
4. Middleware cuối trả res.status(404) cho đường dẫn không tồn tại.

Bộ đếm nằm trong RAM của từng tiến trình Node.js. Số liệu đặt lại khi khởi động lại server, và có thể tăng thêm do CSS hoặc health check. Tổng số yêu cầu bao gồm chính yêu cầu /stats đang xử lý, trong khi bộ đếm theo mã chỉ tính các phản hồi đã hoàn tất. Vì vậy tổng có thể lớn hơn tổng các mã 200, 403, 404; màn hình giải thích số đang xử lý và số mã khác.

Mã truy cập giả lập mặc định là **1234**, có thể ghi đè bằng biến môi trường ADMIN_CODE. Đây là mô phỏng phục vụ học tập, không dùng mã truyền trong URL cho hệ thống đăng nhập thực tế. Không nhập mật khẩu cá nhân thật.

### 5. Kiểm tra đường dẫn

| Đường dẫn | Kết quả | HTTP |
|---|---|---|
| / | Trang chủ | 200 |
| /news | Tin tức | 200 |
| /admin | Từ chối truy cập, biểu mẫu mã | 403 |
| /admin?code=wrong | Mã sai | 403 |
| /admin?code=1234 | Quản trị | 200 |
| /khong-ton-tai | Trang lỗi | 404 |
| /stats | Tổng yêu cầu và nhật ký | 200 |

Đã kiểm thử bằng Node.js và Chromium trên môi trường cục bộ. Nội dung tin tức là bài viết minh họa cho môn học. Các ảnh dưới đây là ảnh chụp thật khi chạy thử ở 127.0.0.1:3000 trong môi trường kiểm thử, không phải ảnh chụp máy cá nhân của sinh viên.

#### Ảnh 1 – Trang chủ
![Trang chủ](images/anh01.png)

#### Ảnh 2 – Tin tức
![Tin tức](images/anh02.png)

#### Ảnh 3 – Truy cập /admin không có mã
![HTTP 403](images/anh03.png)

#### Ảnh 4 – Truy cập /admin với mã 1234
![Quản trị](images/anh04.png)

#### Ảnh 5 – Truy cập /khong-ton-tai
![HTTP 404](images/anh05.png)

#### Ảnh 6 – Thống kê yêu cầu
![Thống kê](images/anh06.png)

### 6. Nhật ký máy chủ

[Nhật ký được lưu trong lần chạy thử](images/localhost-logs.txt).

Mỗi dòng log gồm id, time, method, path, status. Có thể quan sát trực tiếp trong Terminal. Để làm minh chứng trên máy cá nhân, chụp Terminal sau khi chạy server và truy cập các route. Lưu thành images/anh07.png và chèn vào README. Có thể dùng F12 → Network → tải lại /admin hoặc /khong-ton-tai để chụp rõ mã trạng thái HTTP thực tế.

## Phần 2. Triển khai miễn phí trên Render

### 1. Đẩy mã nguồn lên GitHub

Tạo repository NodeJS nếu chưa có. Sao chép Bai04/Bt03 vào thư mục gốc repo đã clone và không xóa các bài còn lại. Kiểm tra package.json nằm ở NodeJS/Bai04/Bt03. Tại thư mục gốc repo chạy:

```powershell
git status
git add Bai04/Bt03
git commit -m "Tran Gia Bao - Bai04 Bt03 - Express Middleware"
git push
```

Không đưa node_modules lên GitHub.

### 2. Tạo Web Service

Vào https://dashboard.render.com/ → New → Web Service, kết nối GitHub, chọn repository đã đưa mã lên. Cấu hình:

| Mục | Giá trị |
|---|---|
| Name | giabao-bai04-bt03 (hoặc tên còn trống) |
| Runtime | Node |
| Region | Ohio nếu khả dụng |
| Branch | main (hoặc nhánh thực tế) |
| Root Directory | Bai04/Bt03 |
| Build Command | npm ci |
| Start Command | npm start |
| Instance Type | Free |
| Health Check Path | / |

Không cần MongoDB. Máy chủ nhận cổng từ process.env.PORT trên Render, mặc định 3000 ở localhost, lắng nghe 0.0.0.0. Mã giả lập mặc định 1234; nếu đổi ADMIN_CODE trên Render, dùng mã mới khi kiểm tra.

Nhấn Deploy Web Service và đợi trạng thái Live. Mở URL thật được Render cấp và kiểm tra từng route. Gói Free có giới hạn và có thể khởi động chậm khi dịch vụ không hoạt động trong một thời gian.

### 3. Quan sát Server Logs

Mở dịch vụ Bt03 trong Render Dashboard, chọn **Logs** ở thanh bên. Chọn **Live tail** trong phạm vi thời gian nếu có. Ở tab trình duyệt khác, mở URL Render thật rồi truy cập lần lượt /, /news, /admin, /admin?code=1234 và /khong-ton-tai; cuối cùng mở /stats.

Quay lại Logs. Tìm các dòng JSON do console.log của ứng dụng ghi (có time, method, path, status). Đây là runtime logs của ứng dụng, có thể xem trên gói Free. Quan sát mã 200, 403 và 404. Không cần tính năng HTTP request logs nâng cao của nền tảng. Nếu thấy thêm các yêu cầu CSS hoặc health check, đó là hành vi dự kiến.

Chụp và lưu ảnh thực tế:
- images/anh08.png – Cấu hình và trạng thái triển khai thành công.
- images/anh09.png – Website online với URL thật và trang /stats.
- images/anh10.png – Render Logs có các nhật ký GET và mã 200, 403, 404.

Chèn ảnh tương ứng vào Readme.md sau khi thực hiện. Cập nhật link dưới đây rồi commit và push lại.

**URL GitHub bài nộp:** Chưa cập nhật.

**URL ứng dụng Render đã triển khai:** Chưa triển khai — điền URL thật sau khi dịch vụ Live và kiểm tra thành công.

Tài liệu chính thức: [Web Services](https://render.com/docs/web-services), [Logs](https://render.com/docs/logging), [Free hosting](https://render.com/docs/free).

## Kết luận

Mã nguồn đã đáp ứng các chức năng và vượt qua kiểm thử cục bộ. Cần bổ sung ảnh Terminal của máy cá nhân, triển khai Render, quan sát logs online và cập nhật liên kết thật để hoàn thành bài nộp.

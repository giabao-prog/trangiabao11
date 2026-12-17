# Bai04 – Bt01: Website cá nhân bằng Express

- Sinh viên: **Trần Gia Bảo**
- Mã sinh viên: **CD-CNTT18A06**
- Môn học: Node.js
- Công nghệ: Node.js, Express, HTML, CSS

## Phần 1. Thực hiện và chạy trên localhost

### 1. Khởi tạo dự án
Các lệnh tạo dự án từ đầu là `npm init -y` và `npm install express`.
File package.json và package-lock.json đã được cung cấp trong bài này, nên khi tải về không cần khởi tạo lại.

### 2. Cài đặt và khởi chạy
Cài Node.js phiên bản 18 trở lên (khuyến nghị bản LTS còn được hỗ trợ). Giải nén ZIP, mở thư mục gốc vừa giải nén trong VS Code, sau đó:

```powershell
cd Bai04/Bt01
npm.cmd ci
npm.cmd start
```

Nếu đã mở trực tiếp Bt01, bỏ qua lệnh cd. Có thể khởi động bằng `node app.js`. Trên macOS/Linux dùng npm thay npm.cmd. Truy cập http://localhost:3000. Nhấn Ctrl+C để tắt server.

### 3. Giải thích các tập tin
- app.js: khởi tạo Express, xây dựng 5 route, menu, HTML và middleware 404.
- public/style.css: định dạng bố cục và giao diện tương thích điện thoại.
- package.json: khai báo Express và lệnh start.
- package-lock.json: cố định phiên bản thư viện đã cài.
- .gitignore: không đưa node_modules và .env lên GitHub.
- images: chứa ảnh minh chứng thực tế.

`express.static()` cung cấp CSS; `app.get()` định tuyến GET; `res.send()` gửi HTML; `res.status(404)` đặt đúng mã lỗi; `app.listen()` khởi động server. PORT lấy từ biến môi trường khi chạy hosting, mặc định 3000.

### 4. Kiểm thử
| Đường dẫn | Nội dung | HTTP mong đợi |
|---|---|---|
| / | Trang chủ | 200 |
| /about | Giới thiệu | 200 |
| /skills | Kỹ năng | 200 |
| /hobbies | Sở thích mẫu | 200 |
| /contact | Liên hệ | 200 |
| /khong-ton-tai | Trang lỗi | 404 |
| /style.css | CSS | 200 |

Thông tin sở thích là minh họa, chưa xác nhận với sinh viên. Không điền email hoặc số điện thoại khi chưa có thông tin thực tế.

### 5. Ảnh chạy localhost
Sau khi chạy trên máy cá nhân, chụp ảnh thật và lưu vào images đúng tên:
1. Terminal cài đặt và khởi chạy: ![Terminal](images/anh01.png)
2. Trang chủ: ![Trang chủ](images/anh02.png)
3. Trang giới thiệu: ![Giới thiệu](images/anh03.png)
4. Trang kỹ năng: ![Kỹ năng](images/anh04.png)
5. Trang sở thích: ![Sở thích](images/anh05.png)
6. Trang liên hệ: ![Liên hệ](images/anh06.png)
7. Trang 404: ![404](images/anh07.png)

Ở ảnh 7, mở F12 → Network, tải lại trang /khong-ton-tai và để thấy status 404.

## Phần 2. Khảo sát free hosting và triển khai

### 1. Khảo sát (17/12/2026)
| Nền tảng | Hỗ trợ Node.js / Express | Gói miễn phí và lưu ý |
|---|---|---|
| Render | Web Service chạy Node.js | Free dành cho thử nghiệm; có thể ngủ sau 15 phút không hoạt động, thời gian khởi động lại chậm. |
| Koyeb | Web Service triển khai Express | Có Free Instance; tài nguyên hạn chế, tối đa một free instance mỗi organization. |
| Vercel | Express chạy dạng Function | Hobby miễn phí cho dự án cá nhân phi thương mại; có hạn mức và phục vụ tài nguyên tĩnh theo cơ chế khác. |

Nguồn chính thức:
- Render: https://render.com/docs/free và https://render.com/docs/web-services
- Koyeb: https://www.koyeb.com/docs/reference/instances và https://www.koyeb.com/docs/deploy/express
- Vercel: https://vercel.com/docs/plans/hobby và https://vercel.com/docs/frameworks/backend/express

Điều kiện miễn phí có thể thay đổi. Lựa chọn **Render Free** vì phù hợp với ứng dụng Express chạy server thông thường, tích hợp GitHub và cấp URL HTTPS công khai.

### 2. Đưa mã lên GitHub
Sao chép thư mục Bai04/Bt01 vào repository NodeJS đã clone. Tại thư mục gốc repository:

```bash
git add Bai04/Bt01
git commit -m "Tran Gia Bao - Bai04 Bt01"
git push
```

Nếu chưa có repository, tạo NodeJS trên GitHub và clone về máy trước, sau đó sao chép bài. Không upload node_modules. Nếu repository hiện tại có tên trangiabao11, dùng đúng repo đó hoặc đổi tên thành NodeJS theo đề bài. Kiểm tra lại đường dẫn Bai04/Bt01 nằm ngay dưới gốc repository.

### 3. Triển khai Render Free
1. Vào https://dashboard.render.com và đăng nhập.
2. Chọn New → Web Service, kết nối GitHub và chọn repository đã đẩy mã.
3. Nhập thông số:
   - Name: giabao-express-bt01 (đổi nếu tên đã được dùng).
   - Language/Runtime: Node.
   - Branch: main (hoặc nhánh thực tế của repo).
   - Region: Ohio nếu có; nếu không, chọn vùng khả dụng.
   - Root Directory: Bai04/Bt01.
   - Build Command: npm ci.
   - Start Command: npm start.
   - Instance Type: Free.
4. Chọn Deploy Web Service. Đợi trạng thái Live/Deploy succeeded.
5. Mở URL onrender.com mà Render cấp, kiểm tra 5 trang và đường dẫn sai.
6. Cập nhật URL thật bên dưới; lưu ảnh Render và website đã triển khai vào images, commit và push lại README.

### 4. Ảnh minh chứng hosting
- Cấu hình Render: ![Cấu hình](images/anh08.png)
- Deploy thành công: ![Deploy](images/anh09.png)
- Website online có URL thật: ![Hosting](images/anh10.png)

### 5. Liên kết bài nộp
- GitHub: CHƯA CÓ — bổ sung URL thư mục Bai04/Bt01 thực tế.
- Website Render: CHƯA TRIỂN KHAI — bổ sung URL thật sau khi deploy thành công.

Không sử dụng URL minh họa làm bằng chứng deploy thành công.

## Kết luận
Website hoàn thành phần mã nguồn Express, 5 route điều hướng, giao diện HTML/CSS và xử lý 404. Cần bổ sung ảnh thực tế trên máy cá nhân, triển khai Render và cập nhật liên kết trước khi nộp.

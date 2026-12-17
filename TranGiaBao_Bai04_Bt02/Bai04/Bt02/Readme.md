# Bài 04 · Bt02 — Mộc Books
**Trần Gia Bảo · CD-CNTT18A06**

Website danh mục sách minh họa bằng Express. Dữ liệu gồm 12 đầu sách giả lập, mỗi sản phẩm có mã, tên, giá bằng đồng, danh mục và mô tả. Bìa được vẽ bằng CSS.

## Phần 1. Chạy và kiểm tra trên localhost

### Khởi tạo và cài đặt
Khi làm từ đầu, dùng `npm init -y` để tạo package.json và `npm install express @fontsource/be-vietnam-pro` để cài Express và bộ chữ tiếng Việt. Dự án đã có package.json cùng tệp khóa phiên bản.

Cài Node.js từ phiên bản 20 trở lên. Mở PowerShell trong VS Code tại thư mục chứa Bai04. Chạy lần lượt các lệnh sau.

```powershell
Set-Location Bai04/Bt02
npm.cmd ci
npm.cmd test
npm.cmd start
```

Nếu đang ở Bt02 thì bỏ lệnh đầu. Lệnh ci cài thư viện theo package-lock.json. Lệnh test kiểm tra 13 tình huống trên cổng tạm và tự dừng. Lệnh start gọi `node app.js`. Giữ Terminal mở, truy cập [danh mục](http://localhost:3000/products). Nhấn Ctrl+C để dừng. Nếu cổng 3000 đang chạy Bt01, dừng Bt01 trước.

### Cách hoạt động
- products.js lưu mảng sản phẩm. app.js nhận yêu cầu và trả về HTML do view.js tạo. public/style.css định dạng giao diện.
- GET / chuyển sang /products. Mỗi thẻ sách dẫn đến /products/:id. find() tìm đúng mã và trả HTTP 404 khi không có sách.
- /search đọc req.query.name. filter() và includes() tìm một phần tên, bỏ dấu tiếng Việt và không phân biệt chữ hoa.
- /filter đọc req.query.maxPrice. Giá tối đa là số nguyên không âm, nhập liền không có dấu phân cách. Phép so sánh <= giữ cả sản phẩm bằng mức giá đã nhập.
- Tìm kiếm và lọc là hai biểu mẫu độc lập. Không có kết quả thì danh sách trống kèm thông báo và liên kết quay về. Tham số sai hoặc thiếu trả về HTTP 400.

### Ảnh chạy thử và kết quả
Các ảnh dưới đây được chụp bằng Chromium khi chạy ứng dụng trên máy kiểm thử cục bộ ở 127.0.0.1:3000. Khi chạy trên máy cá nhân, chụp thêm Terminal hiển thị lệnh và địa chỉ máy chủ, lưu vào images/terminal.png rồi chèn ảnh vào đây.

#### 1. [Danh sách 12 cuốn sách](http://localhost:3000/products)
![Danh mục](images/anh01.png)

#### 2. [Chọn cuốn Mùa gió biển để xem chi tiết](http://localhost:3000/products/1)
![Chi tiết](images/anh02.png)

#### 3. [Tìm từ bien](http://localhost:3000/search?name=bien)
Kết quả có Mùa gió biển và Biển sâu.
![Tìm kiếm](images/anh03.png)

#### 4. [Lọc giá tối đa 100.000 đồng](http://localhost:3000/filter?maxPrice=100000)
Có 6 sản phẩm, bao gồm Khu vườn nhỏ giá đúng 100.000 đồng.
![Lọc giá](images/anh04.png)

#### 5. [Mã 999 không tồn tại](http://localhost:3000/products/999)
![404](images/anh05.png)

#### 6. [Tìm tên không khớp](http://localhost:3000/search?name=zzz)
![Không có kết quả](images/anh06.png)

#### 7. [Giá âm không hợp lệ](http://localhost:3000/filter?maxPrice=-1)
![400](images/anh07.png)

## Phần 2. Đưa lên GitHub và triển khai miễn phí trên Render

### Đưa mã nguồn vào repo NodeJS
Nếu chưa có repo NodeJS, tạo repo trên tài khoản GitHub cá nhân và clone về máy. Sao chép thư mục Bt02 vào Bai04 của repo, giữ nguyên các bài khác. Mở Terminal tại thư mục gốc NodeJS và chạy lần lượt.

```powershell
git status
git add Bai04/Bt02
git commit -m "Tran Gia Bao - Bai04 Bt02 - Danh muc sach"
git push
```

Kiểm tra trên GitHub phải thấy Bai04/Bt02/package.json. Không thêm lớp thư mục mang tên tệp ZIP. .gitignore loại node_modules khỏi bài nộp.

### Cấu hình Render
1. Đăng nhập [Render Dashboard](https://dashboard.render.com/), chọn New → Web Service, kết nối GitHub và chọn repo NodeJS.
2. Chọn nhánh đã đẩy bài và điền cấu hình dưới đây.

| Mục | Giá trị |
|---|---|
| Name | giabao-bai04-bt02 hoặc tên còn trống |
| Runtime | Node |
| Root Directory | Bai04/Bt02 |
| Build Command | npm ci |
| Start Command | npm start |
| Instance Type | Free |
| Health Check Path | /products |

3. Chọn Deploy Web Service. Express dùng process.env.PORT và lắng nghe trên 0.0.0.0. Không cần cấu hình cơ sở dữ liệu.
4. Đợi trạng thái Live, mở URL Render cấp. Kiểm tra /products, /products/1, /search?name=bien, /filter?maxPrice=100000 và /products/999 bằng URL công khai.
5. Dán URL thực tế ở mục dưới, chèn ảnh triển khai và chạy lại git add, git commit, git push để cập nhật bài.

**Link ứng dụng đã triển khai** — Chưa có. Cập nhật sau khi kiểm tra URL công khai.

Tham khảo [Triển khai Web Service](https://render.com/docs/web-services) và [giới hạn gói Free](https://render.com/docs/free).

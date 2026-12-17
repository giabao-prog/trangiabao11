const escape = value => String(value).replace(/[&<>"']/g, c =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const links = [['/', 'Trang chủ'], ['/news','Tin tức'], ['/admin','Quản trị'], ['/stats','Thống kê']];
function layout(title, active, body) {
  return `<!doctype html>
<html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | Bảo Nhật Báo</title><link rel="stylesheet" href="/style.css"><link rel="icon" href="data:,"></head>
<body><header><div class="wrap top"><a class="brand" href="/"><span class="logo">B.</span><span>BẢO NHẬT BÁO<small>Trần Gia Bảo · CD-CNTT18A06</small></span></a><span class="online">● Máy chủ Express</span></div>
<nav><div class="wrap nav">${links.map(([href, label]) => `<a href="${href}"${active === href ? ' class="active" aria-current="page"' : ''}>${label}</a>`).join('')}</div></nav></header>
<main class="wrap">${body}</main><footer><div class="wrap foot"><b>BẢO NHẬT BÁO</b><span>Trần Gia Bảo · Bài 04 / Bt03 · Node.js & Express</span></div></footer></body></html>`;
}
const articles = [
  {category:'Công nghệ', title:'Bắt đầu với Node.js và Express', text:'Express giúp xây dựng các đường dẫn, xử lý yêu cầu và trả về nội dung HTML dễ dàng. Việc tách middleware giúp tổ chức mã nguồn rõ ràng hơn.'},
  {category:'Học tập', title:'Tìm hiểu ba mã trạng thái HTTP', text:'HTTP 200 cho biết yêu cầu thành công, 403 thể hiện quyền truy cập bị từ chối và 404 báo rằng tài nguyên không tồn tại.'},
  {category:'Lập trình', title:'Theo dõi hoạt động máy chủ', text:'Nhật ký ghi lại thời điểm, phương thức và đường dẫn của từng yêu cầu. Số lượt truy cập giúp quan sát sự thay đổi khi người dùng mở các trang.'}
];
function articleCards() {
  return articles.map(a=>`<article class="article"><span class="category">${a.category}</span><h2>${a.title}</h2><p>${a.text}</p></article>`).join('');
}
function home() {
  return layout('Trang chủ','/',`<section class="hero"><div><span class="eyebrow">Bản tin học lập trình</span><h1>Hiểu cách máy chủ<br>hoạt động.</h1><p>Khám phá Express qua các trang tin tức, kiểm soát quyền truy cập và theo dõi yêu cầu HTTP.</p><div class="actions"><a class="button primary" href="/news">Đọc bản tin →</a><a class="button ghost" href="/stats">Xem thống kê</a></div></div>
  <div class="http-visual"><div><span>200</span><b>Thành công</b></div><div><span>403</span><b>Từ chối truy cập</b></div><div><span>404</span><b>Không tìm thấy</b></div></div></section>
  <section><div class="section-head"><h2>Bản tin nổi bật</h2><a href="/news">Tất cả tin tức →</a></div><div class="three">${articleCards()}</div></section>`);
}
function news() {
  return layout('Tin tức','/news',`<div class="heading"><div><h1>Tin tức</h1><p>Bản tin minh họa về Express và kiến thức lập trình web.</p></div><span class="tag success">HTTP 200</span></div><div class="news-list">${articleCards()}</div>`);
}
function denied() {
  return layout('Từ chối truy cập','/admin',`<section class="auth panel"><div class="error-code">403</div><span class="tag danger">HTTP 403 · Forbidden</span><h1>Truy cập bị từ chối</h1><p>Vui lòng nhập mã truy cập giả lập để mở trang quản trị.</p>
  <form action="/admin" method="get"><label for="code">Mã truy cập</label><div class="form-row"><input id="code" name="code" type="password" autocomplete="off" required placeholder="Nhập mã"><button class="button primary">Truy cập</button></div></form><a class="return" href="/">← Về trang chủ</a></section>`);
}
function admin() {
  return layout('Quản trị','/admin',`<div class="heading"><div><h1>Trang quản trị</h1><p>Mã truy cập hợp lệ. Bạn đã được phép xem trang này.</p></div><span class="tag success">HTTP 200</span></div>
  <section class="panel admin"><div class="check">✓</div><div><h2>Xác thực thành công</h2><p>Đây là trang mô phỏng quyền quản trị trong bài thực hành Middleware.</p><div class="actions"><a href="/stats" class="button primary">Xem thống kê</a><a href="/admin" class="button outline">Thoát trang quản trị</a></div><small>Quyền truy cập được kiểm tra theo từng yêu cầu, không lưu phiên đăng nhập.</small></div></section>`);
}
function stats(data) {
  const counts = [['Tổng yêu cầu',data.total,'total'],['HTTP 200',data.statuses[200],'success'],['HTTP 403',data.statuses[403],'danger'],['HTTP 404',data.statuses[404],'warn']];
  const entries = data.recent.map(r=>`<tr><td>#${r.id}</td><td class="time">${escape(r.time.replace('T',' ').replace('Z',' UTC'))}</td><td>${escape(r.method)}</td><td class="path">${escape(r.path)}</td><td><span class="tag ${r.status===200?'success':r.status===403?'danger':'warn'}">${r.status}</span></td></tr>`).join('');
  return layout('Thống kê','/stats',`<div class="heading"><div><h1>Thống kê truy cập</h1><p>Đếm mọi yêu cầu HTTP gửi đến máy chủ trong phiên chạy hiện tại.</p></div><a class="button outline" href="/stats">↻ Làm mới</a></div>
  <div class="metrics">${counts.map(([label,value,style])=>`<div class="metric ${style}"><span>${label}</span><strong>${value}</strong></div>`).join('')}</div>
  <div class="note">Đã hoàn tất: ${data.completed} · Đang xử lý: ${data.total-data.completed} · Mã HTTP khác: ${data.other}. Yêu cầu mở chính trang này cũng được tính.</div>
  <section class="panel logs"><div class="section-head"><h2>Nhật ký gần đây</h2><small>Tối đa 15 phản hồi</small></div><div class="scroll"><table><thead><tr><th>STT</th><th>Thời gian</th><th>HTTP</th><th>Đường dẫn</th><th>Trạng thái</th></tr></thead><tbody>${entries || '<tr><td colspan="5">Chưa có phản hồi hoàn tất.</td></tr>'}</tbody></table></div></section><p class="hint">Số liệu lưu trong RAM, tự đặt lại khi tiến trình Node.js khởi động lại. Nhật ký chỉ ghi đường dẫn, không ghi tham số mã truy cập.</p>`);
}
function notFound() {
  return layout('Không tìm thấy','',`<section class="auth panel"><div class="error-code">404</div><span class="tag warn">HTTP 404 · Not Found</span><h1>Trang không tồn tại</h1><p>Đường dẫn bạn yêu cầu không có trên máy chủ.</p><a class="button primary" href="/">Về trang chủ</a></section>`);
}
module.exports = {home,news,denied,admin,stats,notFound};

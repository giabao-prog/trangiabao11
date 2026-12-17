const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static(path.join(__dirname, 'public')));
const student = { name: 'Trần Gia Bảo', id: 'CD-CNTT18A06' };
const menu = [['/', 'Trang chủ'], ['/about', 'Giới thiệu'], ['/skills', 'Kỹ năng'], ['/hobbies', 'Sở thích'], ['/contact', 'Liên hệ']];
function layout(title, current, content) {
  return `<!DOCTYPE html>
<html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Trần Gia Bảo</title><link rel="stylesheet" href="/style.css"></head>
<body><header><a class="brand" href="/"><span class="mark">GB</span> Gia Bảo</a><nav aria-label="Điều hướng chính">${menu.map(([url, label]) => `<a href="${url}" ${current === url ? 'class="active" aria-current="page"' : ''}>${label}</a>`).join('')}</nav></header>
<main>${content}</main><footer><strong>Trần Gia Bảo</strong><span>CD-CNTT18A06 · Bài 04 / Bt01 · Express</span></footer></body></html>`;
}
function cards(items) {
  return '<div class="grid">' + items.map(([title, description]) => `<article class="card"><h3>${title}</h3><p>${description}</p></article>`).join('') + '</div>';
}
app.get('/', (req, res) => res.send(layout('Trang chủ', '/', `
<section class="hero"><div><p class="eyebrow">SINH VIÊN CÔNG NGHỆ THÔNG TIN</p><h1>Xin chào,<br>tôi là <em>Gia Bảo.</em></h1><p>Website cá nhân của Trần Gia Bảo, được xây dựng bằng Node.js và Express Framework.</p><div class="actions"><a class="button" href="/about">Giới thiệu bản thân</a><a class="button secondary" href="/skills">Xem kỹ năng</a></div></div><aside class="identity"><div class="monogram">GB<span>.</span></div><div><h2>${student.name}</h2><p>Mã sinh viên</p><strong>${student.id}</strong></div></aside></section>
<section><h2>Khám phá website</h2>${cards([['<a href="/skills">Kỹ năng →</a>','Các công nghệ thực hành trong môn học.'],['<a href="/hobbies">Sở thích →</a>','Thông tin sở thích minh họa của sinh viên.'],['<a href="/contact">Liên hệ →</a>','Kênh liên hệ và mã sinh viên.']])}</section>`)));
app.get('/about', (req,res) => res.send(layout('Giới thiệu','/about',`<section class="page"><h1>Giới thiệu bản thân</h1><p>Xin chào, tôi là Trần Gia Bảo. Đây là website cá nhân phục vụ bài thực hành xây dựng web với Express.</p><dl class="details"><dt>Họ và tên</dt><dd>${student.name}</dd><dt>Mã sinh viên</dt><dd>${student.id}</dd><dt>Bài thực hành</dt><dd>Node.js — Bai04 / Bt01</dd></dl><a class="button" href="/skills">Khám phá kỹ năng</a></section>`)));
app.get('/skills', (req,res) => res.send(layout('Kỹ năng','/skills',`<section class="page"><h1>Kỹ năng</h1><p>Những nội dung được thực hành trong dự án này.</p>${cards([['HTML & CSS','Xây dựng bố cục, menu và giao diện tương thích màn hình nhỏ.'],['JavaScript & Node.js','Xử lý yêu cầu HTTP và tổ chức mã nguồn.'],['Express','Định tuyến, cung cấp tài nguyên tĩnh và xử lý lỗi 404.'],['Git & GitHub','Quản lý phiên bản và chuẩn bị triển khai website.']])}</section>`)));
app.get('/hobbies', (req,res) => res.send(layout('Sở thích','/hobbies',`<section class="page"><h1>Sở thích</h1><p>Danh sách sở thích mẫu để minh họa trang cá nhân, có thể chỉnh sửa theo thực tế.</p>${cards([['Tìm hiểu công nghệ','Khám phá công cụ và kiến thức lập trình mới.'],['Nghe nhạc','Thư giãn sau thời gian học tập.'],['Thể thao','Rèn luyện sức khỏe và tinh thần.']])}</section>`)));
app.get('/contact', (req,res) => res.send(layout('Liên hệ','/contact',`<section class="page"><h1>Liên hệ</h1><p>Thông tin sinh viên và liên kết GitHub.</p><dl class="details"><dt>Họ tên</dt><dd>${student.name}</dd><dt>Mã sinh viên</dt><dd>${student.id}</dd><dt>GitHub</dt><dd><a href="https://github.com/giabao-prog" target="_blank" rel="noopener noreferrer">giabao-prog</a></dd></dl><p>Email và số điện thoại chưa được cung cấp.</p></section>`)));
app.use((req,res) => res.status(404).send(layout('Không tìm thấy trang','',`<section class="page error"><p class="code">404</p><h1>Không tìm thấy trang</h1><p>Đường dẫn bạn yêu cầu không tồn tại.</p><a class="button" href="/">Quay về trang chủ</a></section>`)));
app.listen(PORT, '0.0.0.0', () => console.log(`Trần Gia Bảo - Express server: http://localhost:${PORT}`));

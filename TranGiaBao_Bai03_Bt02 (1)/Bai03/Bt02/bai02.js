const http = require('http');
const name = 'Trần Gia Bảo';
const code = 'CD-CNTT18A06';
function page(title, content) {
 return `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><style> *{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;background:linear-gradient(135deg,#fff1e6,#fbcfe8);color:#431407;min-height:100vh}nav{background:#431407;padding:22px;text-align:center}nav a{color:white;margin:0 15px;text-decoration:none}main{max-width:700px;margin:70px auto;padding:40px;background:white;border-radius:24px;box-shadow:0 20px 60px #9a341233}h1{font-size:42px;color:#c2410c}p{line-height:1.8}small{color:#9a3412}a{color:#c2410c}footer{margin-top:30px;border-top:1px solid #fed7aa;padding-top:20px}</style></head><body><nav><a href="/">Trang chủ</a><a href="/about">Giới thiệu</a><a href="/khong-ton-tai">Kiểm tra 404</a></nav><main><small>NODE.JS / BÀI 03 / BT02</small><h1>${title}</h1>${content}<footer>${name} · ${code}</footer></main></body></html>`;
}
const server = http.createServer((req,res)=>{
 const path = new URL(req.url,'http://localhost:3000').pathname;
 let status=200, title, content;
 if(path==='/'){title='Xin chào!';content=`<p>Chào mừng bạn đến với website của <strong>${name}</strong>.</p><p>Mã sinh viên: <strong>${code}</strong></p><p><a href="/about">Xem giới thiệu bản thân</a></p>`;}
 else if(path==='/about'){title='Giới thiệu bản thân';content=`<p>Họ tên: <strong>${name}</strong></p><p>Mã sinh viên: ${code}</p><p>Đây là bài thực hành xây dựng Web Server bằng Node.js và module HTTP.</p>`;}
 else{status=404;title='404 – Không tìm thấy trang';content='<p>Đường dẫn bạn yêu cầu không tồn tại.</p><a href="/">Quay về trang chủ</a>';}
 res.writeHead(status,{'Content-Type':'text/html; charset=utf-8'});res.end(page(title,content));
});
server.listen(3000,()=>console.log('Server: http://localhost:3000'));

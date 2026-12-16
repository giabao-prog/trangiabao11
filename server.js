const http = require('http');
const PORT = 3000;
const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
  res.end(`<!DOCTYPE html>
<html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Gia Bảo | HTTP Server</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:Arial,sans-serif;background:radial-gradient(circle at top right,#312e81,#0f172a 55%,#020617);color:white}.card{width:90%;max-width:650px;padding:55px 30px;text-align:center;background:#ffffff0d;border:1px solid #6366f1;border-radius:28px;box-shadow:0 0 60px #6366f140}.avatar{width:100px;height:100px;margin:0 auto 25px;border-radius:25px;display:grid;place-items:center;background:linear-gradient(135deg,#6366f1,#a855f7);font-size:38px;font-weight:bold}.label{color:#a5b4fc;letter-spacing:4px;font-size:13px}h1{font-size:clamp(32px,8vw,52px);margin:18px 0;color:#c4b5fd}p{color:#cbd5e1;line-height:1.8}.status{display:inline-block;margin:15px 0;padding:12px 22px;background:#22c55e20;color:#4ade80;border:1px solid #22c55e;border-radius:30px}.info{margin-top:15px;padding:15px;background:#020617;border-radius:15px}footer{margin-top:30px;font-size:13px;color:#94a3b8}
</style></head><body><main class="card"><div class="avatar">GB</div><div class="label">BÀI THỰC HÀNH NODE.JS</div><h1>GIA BẢO</h1><p>Xin chào! Đây là HTTP Server đầu tiên của tôi.</p><div class="status">● Máy chủ đang hoạt động</div><div class="info"><p>Công nghệ: Node.js thuần</p><p>Địa chỉ: localhost:3000</p><p>Trạng thái HTTP: 200 OK</p></div><footer>Thiết kế và thực hiện bởi Gia Bảo</footer></main></body></html>`);
});
server.listen(PORT, () => console.log('Gia Bao - Server: http://localhost:3000'));

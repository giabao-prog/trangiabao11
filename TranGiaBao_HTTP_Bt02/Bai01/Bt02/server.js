const http = require('http');
const PORT = 3000;
const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Trần Gia Bảo | Hồ sơ sinh viên</title><style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(circle at top right,#f59e0b55,transparent 45%),linear-gradient(135deg,#052e2b,#0f172a);font-family:Arial,sans-serif;color:#fff;padding:24px}.card{width:min(720px,100%);background:#102e32;border:1px solid #5eead455;border-radius:28px;padding:clamp(24px,6vw,56px);box-shadow:0 25px 80px #0005}.tag{color:#5eead4;letter-spacing:3px;font-size:12px}.avatar{background:#fbbf24;color:#052e2b;width:76px;height:76px;border-radius:20px;display:grid;place-items:center;font-size:28px;font-weight:bold;margin:28px 0}h1{font-size:clamp(30px,6vw,54px);margin:12px 0}p{color:#cbd5e1;line-height:1.6}.info{background:#082326;padding:20px;border-radius:16px;margin:24px 0}.info strong{display:block;color:#fbbf24;font-size:24px;margin-top:8px;overflow-wrap:anywhere}.status{color:#5eead4}footer{border-top:1px solid #ffffff22;padding-top:20px;color:#94a3b8;font-size:13px}</style></head><body><main class="card"><div class="tag">NODE.JS / BÀI THỰC HÀNH 02</div><div class="avatar">GB</div><p>HỒ SƠ SINH VIÊN</p><h1>Trần Gia Bảo</h1><div class="info">Mã sinh viên<strong>CD-CNTT18A06</strong></div><p class="status">● Máy chủ HTTP đang hoạt động</p><p>Node.js thuần · Cổng 3000 · HTTP 200 OK</p><footer>Thực hiện bởi Trần Gia Bảo</footer></main></body></html>`;
const server = http.createServer((req,res)=>{
  if(req.method === 'GET' && req.url === '/') {
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
    return res.end(html);
  }
  res.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'});
  res.end('Không tìm thấy trang');
});
server.listen(PORT,()=>console.log('Server dang chay tai http://localhost:3000'));

const http = require('http');
const { URL } = require('url');
const PORT = 3001;
const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const server = http.createServer((req, res) => {
  let status = 200, message = '';
  try {
    const url = new URL(req.url, 'http://localhost:3001');
    if (url.pathname === '/') message = 'Chào mừng đến bài thực hành 07';
    else if (url.pathname === '/hello') {
      const name = url.searchParams.get('name');
      if (!name || !name.trim()) { status = 400; message = 'Lỗi: Thiếu tên hợp lệ.'; }
      else message = 'Xin chào ' + name.trim();
    } else if (url.pathname === '/sum') {
      const a = url.searchParams.get('a'), b = url.searchParams.get('b');
      if (a === null || b === null || !a.trim() || !b.trim() || !Number.isFinite(Number(a)) || !Number.isFinite(Number(b)) || !Number.isFinite(Number(a)+Number(b))) {
        status = 400; message = 'Lỗi: a và b phải là số hợp lệ.';
      } else message = 'Tổng = ' + (Number(a) + Number(b));
    } else { status = 404; message = 'Không tìm thấy trang.'; }
  } catch { status = 400; message = 'Đường dẫn không hợp lệ.'; }
  res.writeHead(status, {'Content-Type':'text/html; charset=utf-8'});
  res.end(`<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Gia Bảo | Bt07</title><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#172554,#581c87);font:18px Arial;color:#fff}main{width:min(90%,720px);padding:40px;background:#ffffff15;border:1px solid #ffffff44;border-radius:24px}h1{color:#fde68a}a,button{display:inline-block;background:#fde68a;color:#172554;padding:12px;border:0;border-radius:10px;margin:5px;text-decoration:none;font:inherit}input{padding:12px;border-radius:8px;border:0;width:120px;margin:5px}small{color:#ddd}</style></head><body><main><small>NODE.JS / BAI03 / BT07</small><h1>${escape(message)}</h1><p>Trần Gia Bảo · CD-CNTT18A06</p><p>HTTP ${status} · Cổng 3001</p><a href="/">Trang chủ</a><a href="/hello?name=Minh">Thử lời chào</a><a href="/sum?a=10&b=20">Thử tính tổng</a><form action="/hello"><input name="name" placeholder="Nhập tên"><button>Chào</button></form><form action="/sum"><input name="a" placeholder="Số a"><input name="b" placeholder="Số b"><button>Tính tổng</button></form></main></body></html>`);
});
server.listen(PORT, () => console.log('Trần Gia Bảo - Server: http://localhost:3001'));

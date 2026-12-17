const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { createApp } = require('./app');
test('Middleware, phân quyền và thống kê', async t => {
  process.env.ADMIN_CODE = '1234';
  const server = createApp().listen(0, '127.0.0.1');
  await once(server,'listening');
  t.after(() => server.close());
  const base = 'http://127.0.0.1:' + server.address().port;
  for (const [url,status,keyword] of [
    ['/',200,'Bản tin nổi bật'],
    ['/news',200,'Tin tức'],
    ['/admin',403,'Truy cập bị từ chối'],
    ['/admin?code=wrong',403,'Truy cập bị từ chối'],
    ['/admin?code=1234',200,'Xác thực thành công'],
    ['/khong-ton-tai',404,'Trang không tồn tại'],
    ['/style.css',200,'--text']
  ]) {
    const res = await fetch(base+url);
    assert.equal(res.status,status,url);
    assert.ok((await res.text()).includes(keyword),url);
  }
  const res = await fetch(base+'/stats');
  assert.equal(res.status,200);
  const html = await res.text();
  for (const [label,value] of [['Tổng yêu cầu',8],['HTTP 200',4],['HTTP 403',2],['HTTP 404',1]]) {
    assert.ok(html.includes('<span>'+label+'</span><strong>'+value+'</strong>'),label);
  }
  assert.ok(html.includes('Đã hoàn tất: 7 · Đang xử lý: 1'));
  assert.ok(html.includes('/khong-ton-tai'));
  assert.ok(!html.includes('code=1234'));
  console.log('PASS: 7 yêu cầu đầu + /stats; bộ đếm và nhật ký chính xác.');
});

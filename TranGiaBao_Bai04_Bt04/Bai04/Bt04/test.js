const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { createApp } = require('./app');

test('Biểu mẫu và middleware qua HTTP', async t => {
  const server = createApp().listen(0, '127.0.0.1');
  await once(server,'listening');
  t.after(() => server.close());
  const base = 'http://127.0.0.1:' + server.address().port;
  const sample = {hoten:'Trần Gia Bảo', tx:'8', gk:'7', ck:'9'};
  async function send(data) {
    const response = await fetch(base+'/tinh-diem', {method:'POST', body:new URLSearchParams(data)});
    return [response.status, await response.text()];
  }
  await t.test('Mở trang chủ', async () => {
    const res = await fetch(base);
    assert.equal(res.status,200);
    assert.match(await res.text(),/method="post"/i);
  });
  for(const [tx,gk,ck,average,rank] of [
    ['8','7','9','8,20','Giỏi'], ['8','8','8','8,00','Giỏi'],
    ['6,5','6.5','6,5','6,50','Khá'], ['5','5','5','5,00','Trung bình'],
    ['4.99','4.99','4.99','4,99','Yếu'], ['0','0','0','0,00','Yếu'],
    ['10','10','10','10,00','Giỏi'], ['7.99','8','8','7,998','Khá'],
    ['10','0','0','2,00','Yếu'],['0','10','0','3,00','Yếu'],['0','0','10','5,00','Trung bình']
  ]) {
    await t.test(tx+' / '+gk+' / '+ck+' → '+average+' '+rank,async () => {
      const [status,html] = await send({...sample,tx,gk,ck});
      assert.equal(status,200);
      assert.ok(html.includes('>'+average+'</strong>'));
      assert.ok(html.includes('>'+rank+'</b>'));
    });
  }
  for (const change of [{hoten:' '},{hoten:'123'},{hoten:'<b>Bảo</b>'},{tx:''},{gk:'abc'},{ck:'-1'},{tx:'10.01'},{gk:'8,777'},{ck:'1e1'}]) {
    await t.test('Từ chối '+JSON.stringify(change),async () => {
      const [status,html] = await send({...sample,...change});
      assert.equal(status,400);
      assert.ok(html.includes('aria-invalid="true"'));
      assert.ok(!html.includes('<b>Bảo</b>'));
    });
  }
  await t.test('Dữ liệu quá lớn',async()=>assert.equal((await send({...sample,hoten:'a'.repeat(9000)}))[0],413));
  await t.test('Đường dẫn sai',async()=>assert.equal((await fetch(base+'/sai')).status,404));
});

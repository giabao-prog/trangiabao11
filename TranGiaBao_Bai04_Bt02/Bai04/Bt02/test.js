const {test} = require('node:test');
const assert = require('node:assert/strict');
const app = require('./app');
test('Kiểm thử danh mục sách', async t => {
  const server = app.listen(0,'127.0.0.1');
  await require('node:events').once(server,'listening');
  t.after(() => server.close());
  const cases = [
    ['/products',200,'Tủ sách của Bảo',12],
    ['/products/1',200,'Mùa gió biển'],
    ['/products/999',404,'Không tìm thấy sản phẩm'],
    ['/search?name=BIEN',200,'Biển sâu',2],
    ['/search?name=đêm',200,'Đêm đầy sao',1],
    ['/search?name=zzz',200,'Không tìm thấy sản phẩm phù hợp',0],
    ['/search',400,'Hãy nhập tên'],
    ['/filter?maxPrice=100000',200,'Khu vườn nhỏ',6],
    ['/filter?maxPrice=0',200,'Không tìm thấy sản phẩm phù hợp',0],
    ['/filter?maxPrice=-1',400,'Giá tối đa'],
    ['/filter?maxPrice=abc',400,'Giá tối đa'],
    ['/filter',400,'Giá tối đa'],
    ['/khong-ton-tai',404,'Trang này không tồn tại']
  ];
  for(const [url,code,content,count] of cases) {
    const response = await fetch('http://127.0.0.1:'+server.address().port+url);
    const html = await response.text();
    assert.equal(response.status,code,url);
    assert.ok(html.includes(content),url);
    if(count !== undefined) assert.equal(html.split('class="tile"').length-1,count,url);
    console.log(url,code,'OK');
  }
});

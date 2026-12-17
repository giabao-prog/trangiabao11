const express = require('express');
const path = require('node:path');
const products = require('./products');
const view = require('./view');
const app = express();

app.use(express.static(path.join(__dirname,'public')));
app.use('/fonts',express.static(path.join(__dirname,'node_modules/@fontsource/be-vietnam-pro/files')));
app.get('/', (req,res) => res.redirect('/products'));
app.get('/products', (req,res) => res.send(view.list(products)));
app.get('/products/:id', (req,res) => {
  const product = products.find(p => String(p.id) === req.params.id);
  if (!product) return res.status(404).send(view.error(404,'Không tìm thấy sản phẩm'));
  res.send(view.detail(product));
});

// Bỏ dấu và chuẩn hóa khoảng trắng để tìm tên tiếng Việt.
function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/đ/g,'d').trim().replace(/\s+/g,' ');
}
app.get('/search', (req,res) => {
  const name = req.query.name;
  if (typeof name !== 'string' || !normalize(name) || name.length > 100)
    return res.status(400).send(view.error(400,'Hãy nhập tên sách từ 1 đến 100 ký tự'));
  const result = products.filter(p => normalize(p.name).includes(normalize(name)));
  res.send(view.list(result, name.trim()));
});
app.get('/filter', (req,res) => {
  const value = req.query.maxPrice;
  if (typeof value !== 'string' || !/^\d+$/.test(value.trim()) || !Number.isSafeInteger(Number(value)))
    return res.status(400).send(view.error(400,'Giá tối đa phải là số nguyên không âm'));
  const result = products.filter(p => p.price <= Number(value));
  res.send(view.list(result,'',String(Number(value))));
});
app.use((req,res) => res.status(404).send(view.error(404,'Trang này không tồn tại')));
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port,'0.0.0.0', () => console.log('Trần Gia Bảo | http://localhost:' + port + '/products'));
}
module.exports = app;

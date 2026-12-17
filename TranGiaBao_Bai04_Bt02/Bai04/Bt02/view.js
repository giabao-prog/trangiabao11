const price = n => n.toLocaleString('vi-VN') + ' ₫';
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  .replaceAll('"','&quot;').replaceAll("'",'&#39;');

function layout(title, body) {
  return `<!doctype html><html lang="vi"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Mộc Books</title><link rel="stylesheet" href="/style.css"></head>
  <body><header><div class="wrap bar"><a class="logo" href="/products"><i></i>Mộc Books</a>
  <span>Trần Gia Bảo <small>CD-CNTT18A06</small></span></div></header>
  <main class="wrap">${body}</main>
  <footer class="wrap">Trần Gia Bảo · CD-CNTT18A06 · Node.js và Express</footer></body></html>`;
}
function cover(p) {
  return `<div aria-hidden="true" class="shelf" style="--bg:${p.paper};--ink:${p.ink};--accent:${p.accent}">
    <div class="book art${p.id%4}"><b>${p.name}</b><i></i><small>MỘC BOOKS</small></div></div>`;
}
const back = '<a class="back" href="/products">← Tất cả sản phẩm</a>';
function list(items, name='', max='') {
  const title = name ? 'Kết quả tìm kiếm' : max ? 'Sách theo giá' : 'Tủ sách của Bảo';
  const cards = items.map(p => `<a class="tile" href="/products/${p.id}">
    ${cover(p)}<small>${p.category}</small><h2>${p.name}</h2><strong>${price(p.price)}</strong></a>`).join('');
  return layout(title,`<div class="heading"><h1>${title}</h1><span>${items.length} sản phẩm</span></div>
  <div class="tools"><form action="/search" method="get"><input aria-label="Tên sách" name="name"
  placeholder="Tìm theo tên sách" maxlength="100" required value="${escape(name)}"><button>Tìm kiếm</button></form>
  <form action="/filter" method="get"><input aria-label="Giá tối đa" name="maxPrice" type="number"
  min="0" step="1" required placeholder="Giá tối đa (đ)" value="${max}"><button>Lọc giá</button></form></div>
  ${name || max ? back : ''}
  ${items.length ? '<section class="grid">'+cards+'</section>' : '<section class="empty"><h2>Không tìm thấy sản phẩm phù hợp</h2><p>Thử tên sách khác hoặc tăng mức giá tối đa.</p></section>'}`);
}
function detail(p) {
  return layout(p.name, back + `<section class="detail">${cover(p)}<div>
    <small>${p.category} · Mã sản phẩm ${p.id}</small><h1>${p.name}</h1>
    <strong>${price(p.price)}</strong><p>${p.description}</p></div></section>`);
}
function error(code, message) {
  return layout(String(code),`<section class="empty"><strong>HTTP ${code}</strong><h1>${message}</h1>${back}</section>`);
}
module.exports = {list,detail,error};

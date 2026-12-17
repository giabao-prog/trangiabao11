const express = require('express');
const path = require('node:path');
const views = require('./views');

function createApp() {
  const app = express();
  const adminCode = process.env.ADMIN_CODE || '1234';
  const stats = { total: 0, completed: 0, statuses: { 200: 0, 403: 0, 404: 0 }, other: 0, recent: [] };

  // Middleware 1: đếm mọi yêu cầu HTTP, kể cả CSS, lỗi và /stats.
  app.use((req, res, next) => {
    stats.total += 1;
    res.locals.requestId = stats.total;
    next();
  });

  // Middleware 2: ghi nhật ký khi phản hồi hoàn tất.
  app.use((req, res, next) => {
    const entry = {
      id: res.locals.requestId,
      time: new Date().toISOString(),
      method: req.method,
      path: req.path
    };
    res.on('finish', () => {
      entry.status = res.statusCode;
      stats.completed++;
      if (Object.hasOwn(stats.statuses, entry.status)) stats.statuses[entry.status]++;
      else stats.other++;
      stats.recent.unshift(entry);
      stats.recent = stats.recent.slice(0, 15);
      // Không ghi query string để tránh ghi mã quản trị.
      console.log(JSON.stringify(entry));
    });
    next();
  });

  app.use(express.static(path.join(__dirname, 'public'), { etag: false, lastModified: false }));
  // Middleware 3: xác thực bằng mã truy cập giả lập.
  function requireAdmin(req, res, next) {
    const code = req.query.code;
    res.set('Cache-Control', 'no-store');
    if (typeof code !== 'string' || code !== adminCode) {
      return res.status(403).send(views.denied());
    }
    next();
  }

  app.get('/', (req, res) => res.status(200).send(views.home()));
  app.get('/news', (req, res) => res.status(200).send(views.news()));
  app.get('/admin', requireAdmin, (req, res) => res.status(200).send(views.admin()));
  app.get('/stats', (req, res) => {
    res.set('Cache-Control', 'no-store');
    res.status(200).send(views.stats(stats));
  });

  // Đặt cuối danh sách route để xử lý mọi đường dẫn không tồn tại.
  app.use((req, res) => res.status(404).send(views.notFound()));
  return app;
}

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  createApp().listen(PORT, '0.0.0.0', () => {
    console.log('Trần Gia Bảo | Bài 04 - Bt03 | http://localhost:' + PORT);
  });
}
module.exports = { createApp };

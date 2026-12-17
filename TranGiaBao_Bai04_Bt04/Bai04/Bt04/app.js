const express = require('express');
const path = require('node:path');
const { fields, calculate } = require('./grading');
const release = require('./release.json');

function createApp(config = release) {
  const app = express();
  app.disable('x-powered-by');
  app.set('view engine', 'pug');
  app.set('views', path.join(__dirname, 'views'));
  app.locals.fields = fields;
  app.locals.release = config;
  app.use(express.static(path.join(__dirname, 'public')));
  app.use('/fonts', express.static(path.join(__dirname, 'node_modules/@fontsource/be-vietnam-pro/files')));
  app.use(express.urlencoded({extended: false, limit: '8kb', parameterLimit: 12}));

  app.get('/', (req, res) => {
    res.render('index', { values: {}, errors: {}, result: null });
  });

  app.post('/tinh-diem', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    try {
      const data = calculate(req.body);
      res.render('index', { ...data, errors: {} });
    } catch (error) {
      next(error);
    }
  });

  app.use((req, res) => {
    res.status(404).render('error', { code: 404, message: 'Không tìm thấy trang' });
  });

  // Middleware xử lý lỗi luôn đặt sau các route và nhận đủ 4 tham số.
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.status === 400 && err.errors) {
      return res.status(400).render('index', { values: err.values, errors: err.errors, result: null });
    }
    const messages = {
      400: 'Dữ liệu gửi lên không hợp lệ',
      413: 'Dữ liệu gửi lên quá lớn',
      415: 'Định dạng dữ liệu không được hỗ trợ',
      500: 'Máy chủ gặp lỗi. Vui lòng thử lại.'
    };
    const code = Object.hasOwn(messages, err.status) ? err.status : 500;
    if (code === 500) console.error(err.message);
    res.status(code).render('error', { code, message: messages[code] });
  });
  return app;
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createApp().listen(port, '0.0.0.0', () => {
    console.log('Trần Gia Bảo | Bài 04 - Bt04 | Phiên bản ' + release.version);
    console.log('Mở trang tính điểm tại http://localhost:' + port);
  });
}
module.exports = { createApp };

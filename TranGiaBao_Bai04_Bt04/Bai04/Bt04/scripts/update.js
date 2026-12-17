// Áp dụng bản 1.1 trên máy cá nhân. Lệnh này không tự commit hoặc đẩy mã.
const fs = require('node:fs');
const path = require('node:path');
const config = path.join(__dirname, '..', 'release.json');
const page = path.join(__dirname, '..', 'views', 'index.pug');
const release = JSON.parse(fs.readFileSync(config, 'utf8'));
const template = fs.readFileSync(page, 'utf8');
const marker = '  section.guide';
if (release.version === '1.1' && template.includes('h3 Điểm thành phần')) {
  console.log('Phiên bản 1.1 đã được bật.');
} else if (release.version === '1.0' && template.includes(marker) && !template.includes('h3 Điểm thành phần')) {
  const block = fs.readFileSync(path.join(__dirname, 'breakdown.txt'), 'utf8');
  const updated = template.replace(marker, block.trimEnd() + '\n' + marker);
  // Kiểm tra cú pháp mẫu Pug trước khi lưu.
  require('pug').compile(updated, {filename:page});
  fs.writeFileSync(page, updated);
  fs.writeFileSync(config, '{"version":"1.1"}\n');
  console.log('Đã cập nhật views/index.pug và release.json lên 1.1. Khởi động lại máy chủ để xem kết quả.');
} else {
  throw new Error('Tệp mẫu hoặc phiên bản đã thay đổi. Hãy kiểm tra trước khi cập nhật.');
}

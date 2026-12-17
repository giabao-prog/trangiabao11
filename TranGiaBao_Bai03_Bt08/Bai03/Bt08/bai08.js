const fs = require('fs');
const path = require('path');
const { promisify } = require('util');
const rename = promisify(fs.rename);
const unlink = promisify(fs.unlink);
const data = path.join(__dirname, 'data');
const oldFile = path.join(data, 'ghichu.txt');
const newFile = path.join(data, 'ghichu_moi.txt');
const temp = path.join(data, 'tam.txt');

async function main() {
    console.log('BÀI 03 - BT08 | Trần Gia Bảo | CD-CNTT18A06');
    await fs.promises.mkdir(data, { recursive: true });
    console.log('1. Đã tạo thư mục data.');
    await fs.promises.writeFile(oldFile, 'Họ tên: Trần Gia Bảo\nMã sinh viên: CD-CNTT18A06\nBài thực hành: Quản lý tập tin Node.js\n', 'utf8');
    console.log('2. Đã tạo ghichu.txt và ghi 3 dòng.');
    await rename(oldFile, newFile);
    console.log('3. Đã đổi tên thành ghichu_moi.txt.');
    console.log('4. Nội dung sau khi đổi tên:');
    console.log(await fs.promises.readFile(newFile, 'utf8'));
    await fs.promises.writeFile(temp, 'Tập tin tạm', 'utf8');
    console.log('5. Đã tạo tam.txt.');
    await unlink(temp);
    console.log('6. Đã xóa tam.txt.');
    console.log('Hoàn thành tất cả thao tác!');
}
main().catch(error => { console.error('Lỗi:', error.message); process.exitCode = 1; });

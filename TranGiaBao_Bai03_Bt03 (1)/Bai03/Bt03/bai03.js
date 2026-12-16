const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'thongtin.txt');
const lop = 'CHUA_CAP_NHAT'; // Thay bang ten lop chinh xac

fs.writeFile(file, 'Họ tên: Trần Gia Bảo\nMã sinh viên: CD-CNTT18A06\n', 'utf8', (err) => {
    if (err) return console.error('Lỗi tạo tập tin:', err);
    console.log('BƯỚC 1: Đã tạo thongtin.txt');
    fs.readFile(file, 'utf8', (err, data) => {
        if (err) return console.error('Lỗi đọc:', err);
        console.log('\nBƯỚC 2: Nội dung ban đầu:\n' + data);
        fs.appendFile(file, 'Lớp: ' + lop + '\n', 'utf8', (err) => {
            if (err) return console.error('Lỗi ghi nối:', err);
            console.log('BƯỚC 3: Đã ghi nối tên lớp bằng appendFile()');
            fs.readFile(file, 'utf8', (err, updated) => {
                if (err) return console.error('Lỗi đọc lại:', err);
                console.log('\nBƯỚC 4: Nội dung sau cập nhật:\n' + updated);
            });
        });
    });
});

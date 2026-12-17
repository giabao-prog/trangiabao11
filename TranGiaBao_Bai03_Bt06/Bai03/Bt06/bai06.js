const { tinhDiemTrungBinh, xepLoai } = require('./xulyDiem');

const sinhVien = [
    { hoten: 'Trần Gia Bảo', mon1: 9, mon2: 8, mon3: 10 },
    { hoten: 'Nguyễn Minh An', mon1: 7, mon2: 8, mon3: 6 },
    { hoten: 'Lê Hoàng Nam', mon1: 5, mon2: 6, mon3: 7 }
];

console.log('========================================');
console.log('BÀI 03 - BT06: XỬ LÝ ĐIỂM SINH VIÊN');
console.log('Trần Gia Bảo - CD-CNTT18A06');
console.log('========================================');
console.table(sinhVien.map(sv => {
    const dtb = tinhDiemTrungBinh(sv.mon1, sv.mon2, sv.mon3);
    return {
        'Họ tên': sv.hoten,
        'Môn 1': sv.mon1,
        'Môn 2': sv.mon2,
        'Môn 3': sv.mon3,
        'Điểm trung bình': dtb.toFixed(2),
        'Xếp loại': xepLoai(dtb)
    };
}));

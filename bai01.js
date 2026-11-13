class Student {
    constructor(ma, hoTen, tuoi, diem) {
        this.ma = ma;
        this.hoTen = hoTen;
        this.tuoi = tuoi;
        this.diem = diem;
    }
}

const danhSachSinhVien = [
    new Student('SV001', 'Trần Gia Bảo', 20, 7.5),
    new Student('SV002', 'Trần Thị Bình', 19, 4.0),
    new Student('SV003', 'Lê Văn Cường', 21, 8.0),
    new Student('SV004', 'Phạm Thị Dung', 20, 4.5),
    new Student('SV005', 'Hoàng Văn Em', 19, 6.5)
];


const sinhVienDat = danhSachSinhVien.filter(sv => sv.diem >= 5);

console.log('=== DANH SÁCH SINH VIÊN ĐẠT (Điểm >= 5) ===');
console.log('Mã'.padEnd(8) + 'Họ và tên'.padEnd(20) + 'Tuổi'.padEnd(8) + 'Điểm');
console.log('-'.repeat(50));

sinhVienDat.forEach(sv => {
    console.log(
        sv.ma.padEnd(8) +
        sv.hoTen.padEnd(20) +
        String(sv.tuoi).padEnd(8) +
        sv.diem
    );
});
function tinhDiemTrungBinh(mon1, mon2, mon3) {
    return (mon1 + mon2 + mon3) / 3;
}

function xepLoai(diem) {
    if (diem >= 8) return 'Giỏi';
    if (diem >= 6.5) return 'Khá';
    if (diem >= 5) return 'Trung bình';
    return 'Yếu';
}

module.exports = { tinhDiemTrungBinh, xepLoai };

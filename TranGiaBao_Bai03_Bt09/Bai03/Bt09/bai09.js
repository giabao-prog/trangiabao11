const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://127.0.0.1:27017', { serverSelectionTimeoutMS: 5000 });
const students = [
  { masv: 'CD-CNTT18A06', hoten: 'Trần Gia Bảo', tuoi: 20, diem: 9 },
  { masv: 'BT09-02', hoten: 'Nguyễn Minh An', tuoi: 19, diem: 8 },
  { masv: 'BT09-03', hoten: 'Lê Hoàng Nam', tuoi: 20, diem: 6 },
  { masv: 'BT09-04', hoten: 'Phạm Minh Khang', tuoi: 19, diem: 4 },
  { masv: 'BT09-05', hoten: 'Võ Thanh Bình', tuoi: 21, diem: 3.5 }
];
async function main() {
  try {
    await client.connect();
    console.log('Kết nối MongoDB thành công!');
    const collection = client.db('qlsinhvien').collection('students_test');
    // Chỉ làm mới các bản ghi mẫu của bài này khi chạy lại.
    await collection.deleteMany({ masv: { $in: students.map(s => s.masv) } });
    const inserted = await collection.insertMany(students.map(s => ({ ...s })));
    console.log('1. Số sinh viên vừa thêm:', inserted.insertedCount);
    console.table(await collection.find({}, { projection: { _id: 0 } }).toArray());
    const one = await collection.deleteOne({ masv: 'BT09-03' });
    console.log('2. Số bản ghi xóa theo mã BT09-03:', one.deletedCount);
    const many = await collection.deleteMany({ diem: { $lt: 5 } });
    console.log('3. Số bản ghi xóa do điểm dưới 5:', many.deletedCount);
    console.log('Tổng số bản ghi đã xóa ở bước 2 và 3:', one.deletedCount + many.deletedCount);
    const remaining = await collection.find({}, { projection: { _id: 0 } }).toArray();
    console.log('4. Danh sách còn lại:', remaining.length);
    console.table(remaining);
  } catch (error) {
    console.error('Lỗi:', error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
    console.log('Đã đóng kết nối MongoDB.');
  }
}
main();

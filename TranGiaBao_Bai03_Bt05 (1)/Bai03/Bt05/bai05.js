const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://127.0.0.1:27017', { serverSelectionTimeoutMS: 5000 });
const masv = 'CD-CNTT18A06';
const diemMoi = 9.5;
async function main() {
  try {
    await client.connect();
    console.log('Kết nối MongoDB thành công!');
    const students = client.db('qlsinhvien').collection('students');
    const projection = { _id: 0 };
    console.log('\nBƯỚC 1: Sinh viên có điểm từ 7 trở lên, giảm dần:');
    console.table(await students.find({ diem: { $gte: 7 } }, { projection }).sort({ diem: -1 }).toArray());
    const before = await students.findOne({ masv }, { projection });
    if (!before) throw new Error('Chưa có sinh viên cần cập nhật. Hãy chạy Bt04 trước.');
    console.log('\nBƯỚC 2: Thông tin trước cập nhật:');
    console.table([before]);
    const result = await students.updateOne({ masv }, { $set: { diem: diemMoi } });
    console.log('Số bản ghi tìm thấy:', result.matchedCount, '| Số bản ghi thay đổi:', result.modifiedCount);
    console.log('\nBƯỚC 3: Thông tin sau cập nhật:');
    console.table([await students.findOne({ masv }, { projection })]);
    console.log('\nBƯỚC 4: Danh sách sau cập nhật:');
    console.table(await students.find({ diem: { $gte: 7 } }, { projection }).sort({ diem: -1 }).toArray());
  } catch (err) {
    console.error('Lỗi:', err.message);
    process.exitCode = 1;
  } finally {
    await client.close();
    console.log('Đã đóng kết nối MongoDB.');
  }
}
main();

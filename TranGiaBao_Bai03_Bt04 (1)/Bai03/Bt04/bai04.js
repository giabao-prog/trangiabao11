const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://127.0.0.1:27017');
async function main() {
  try {
    await client.connect();
    console.log('Kết nối MongoDB thành công!');
    const students = client.db('qlsinhvien').collection('students');
    const data = [
      { masv: 'CD-CNTT18A06', hoten: 'Trần Gia Bảo', tuoi: 20, diem: 9 },
      { masv: 'SV002', hoten: 'Nguyễn Minh An', tuoi: 19, diem: 8.5 },
      { masv: 'SV003', hoten: 'Lê Hoàng Nam', tuoi: 21, diem: 8 }
    ];
    const result = await students.insertMany(data);
    console.log('Số sinh viên vừa thêm:', result.insertedCount);
    console.log('Danh sách sinh viên:');
    console.table(await students.find({}, { projection: { _id: 0 } }).toArray());
  } catch (err) {
    console.error('Lỗi:', err.message);
    process.exitCode = 1;
  } finally {
    await client.close();
    console.log('Đã đóng kết nối MongoDB.');
  }
}
main();

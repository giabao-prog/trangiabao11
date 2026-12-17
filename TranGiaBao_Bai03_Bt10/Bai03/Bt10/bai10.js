const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://127.0.0.1:27017');
async function main() {
  try {
    await client.connect();
    const db = client.db('qlsinhvien');
    const departments = db.collection('departments');
    const students = db.collection('students_join');
    const khoa = [{makhoa:'CNTT',tenkhoa:'Công nghệ thông tin'},{makhoa:'KT',tenkhoa:'Kinh tế'}];
    const sv = [{masv:'CD-CNTT18A06',hoten:'Trần Gia Bảo',makhoa:'CNTT'},{masv:'BT10-02',hoten:'Nguyễn Minh An',makhoa:'CNTT'},{masv:'BT10-03',hoten:'Lê Hoàng Nam',makhoa:'KT'},{masv:'BT10-04',hoten:'Phạm Minh Khang',makhoa:'KT'}];
    console.log('Kết nối MongoDB thành công!');
    for (const k of khoa) await departments.updateOne({makhoa:k.makhoa},{$set:k},{upsert:true});
    for (const s of sv) await students.updateOne({masv:s.masv},{$set:s},{upsert:true});
    console.log('Đã tạo dữ liệu mẫu: 2 khoa và 4 sinh viên.');
    const result = await students.aggregate([
      {$lookup:{from:'departments',localField:'makhoa',foreignField:'makhoa',as:'khoa'}},
      {$unwind:{path:'$khoa',preserveNullAndEmptyArrays:true}},
      {$project:{_id:0,masv:1,hoten:1,makhoa:1,tenkhoa:{$ifNull:['$khoa.tenkhoa','Chưa xác định']}}}
    ]).toArray();
    console.log('Danh sách sinh viên kèm tên khoa:');
    console.table(result);
  } catch (err) { console.error('Lỗi:',err.message); process.exitCode=1; }
  finally { await client.close(); console.log('Đã đóng kết nối MongoDB.'); }
}
main();

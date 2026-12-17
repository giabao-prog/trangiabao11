// Mã, tên, giá (đồng), danh mục và thông tin minh họa cho bìa sách.
const products = [
  [1,'Mùa gió biển',85000,'Văn học','Một mùa hè trở về làng chài, nơi những lá thư cũ hé lộ câu chuyện của gia đình.','#124758','#ffbf57','#dfeae7'],
  [2,'Sắc màu đô thị',145000,'Nghệ thuật','Khám phá nhịp sống thành phố qua màu sắc của mái nhà, biển hiệu và những con phố.','#f75832','#46253d','#f6e3d8'],
  [3,'Khu vườn nhỏ',100000,'Đời sống','Hướng dẫn trồng rau thơm và chăm sóc cây trong những ban công ít nắng.','#365944','#dfeb75','#e6ebd8'],
  [4,'Đêm đầy sao',119000,'Khoa học','Học cách nhận ra các chòm sao và quan sát chuyển động của bầu trời đêm.','#392f70','#e8a7cc','#e9e3f4'],
  [5,'Bên hiên nhà',69000,'Văn học','Tản văn về những buổi chiều bên ấm trà và ký ức tuổi thơ.','#9b3c30','#ffcc78','#f4e2de'],
  [6,'Góc nhìn mới',158000,'Nghệ thuật','Các bài tập bố cục giúp người mới học nhiếp ảnh tìm được góc máy thú vị.','#17448e','#a1e6dc','#dae7ef'],
  [7,'Dòng sông xanh',95000,'Khoa học','Theo dòng nước từ thượng nguồn đến cửa biển để tìm hiểu hệ sinh thái ven sông.','#106b72','#f6c962','#d7ece8'],
  [8,'Bếp nhà mùa hạ',135000,'Đời sống','Những công thức đơn giản từ nguyên liệu quen thuộc trong mùa hè.','#cc4e38','#f9df99','#f6e5d1'],
  [9,'Chuyến tàu xa',78000,'Văn học','Câu chuyện về những người xa lạ cùng đi trên một chuyến tàu về quê.','#3b445e','#ff9985','#e2e5ee'],
  [10,'Nét chữ đẹp',110000,'Nghệ thuật','Bài tập viết chữ từ đường nét cơ bản đến sắp xếp một trang chữ hoàn chỉnh.','#683757','#f3bfd7','#f4e3ed'],
  [11,'Biển sâu',165000,'Khoa học','Khám phá cách các loài sinh vật sống ở vùng biển thiếu ánh sáng.','#144361','#7bd6db','#d9e8ee'],
  [12,'Ngày thong thả',89000,'Đời sống','Gợi ý sắp xếp góc làm việc và dành thời gian cho những thói quen nhỏ.','#845124','#ffdc7b','#eee4d6']
].map(([id,name,price,category,description,ink,accent,paper]) =>
  ({ id,name,price,category,description,ink,accent,paper }));
module.exports = products;

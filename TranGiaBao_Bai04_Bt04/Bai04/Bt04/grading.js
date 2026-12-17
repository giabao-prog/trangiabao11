// Nhân điểm với 100 trước khi tính để tránh sai lệch ở các mốc xếp loại.
const fields = [
  { id: 'tx', label: 'Thường xuyên', weight: 20 },
  { id: 'gk', label: 'Giữa kỳ', weight: 30 },
  { id: 'ck', label: 'Cuối kỳ', weight: 50 }
];

function calculate(body = {}) {
  const values = {};
  const errors = {};
  const get = key => typeof body[key] === 'string' ? body[key].trim() : '';
  values.hoten = get('hoten').normalize('NFC').replace(/\s+/gu, ' ');
  if (!values.hoten) errors.hoten = 'Vui lòng nhập họ tên.';
  else if (values.hoten.length > 100 || !/^\p{L}[\p{L}\p{M}]*(?:[ .'’\-][\p{L}][\p{L}\p{M}]*)*$/u.test(values.hoten))
    errors.hoten = 'Nhập tên bằng chữ, tối đa 100 ký tự.';

  let total = 0;
  const parts = [];
  for (const { id, label, weight } of fields) {
    const raw = get(id);
    values[id] = raw;
    if (!raw) {
      errors[id] = 'Vui lòng nhập điểm.';
      continue;
    }
    if (!/^\d{1,2}(?:[.,]\d{1,2})?$/.test(raw)) {
      errors[id] = 'Nhập số từ 0 đến 10, tối đa 2 chữ số thập phân.';
      continue;
    }
    const [whole, decimal = ''] = raw.replace(',', '.').split('.');
    const units = Number(whole) * 100 + Number(decimal.padEnd(2, '0'));
    if (units > 1000) {
      errors[id] = 'Điểm không được vượt quá 10.';
      continue;
    }
    total += units * weight;
    parts.push({ label, weight, input: raw, contribution: format(units * weight) });
  }
  if (Object.keys(errors).length) {
    const error = new Error('Dữ liệu chưa hợp lệ');
    error.status = 400;
    error.errors = errors;
    error.values = values;
    throw error;
  }
  const rank = total >= 80000 ? 'Giỏi' : total >= 65000 ? 'Khá'
    : total >= 50000 ? 'Trung bình' : 'Yếu';
  return { values, result: { name: values.hoten, average: format(total), rank, percent: total / 1000, parts } };
}

// Hiển thị ít nhất hai chữ số, giữ tối đa bốn chữ số để không làm tròn nhầm mốc.
function format(total) {
  return (total / 10000).toLocaleString('vi-VN', {minimumFractionDigits: 2, maximumFractionDigits: 4});
}
module.exports = { fields, calculate };

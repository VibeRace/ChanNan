/**
 * Lưới an toàn cho mọi ô tự viết: gặp câu nói về tự hại thì trang thôi đùa, không ra ảnh, và đưa lời nhắn thật. Không có DOM.
 * Bắt thừa ("mệt muốn chết") còn hơn bỏ sót: nhầm thì người đọc chỉ thấy một lời nhắn tử tế. Danh sách này gồm mọi cụm từ của Chán Đú (kham.js) và ba trang kia, cộng thêm các cách nói “làm đau mình”.
 */
const NGUY_HIEM = ['tự tử', 'tự sát', 'tự hại', 'rạch tay', 'cắt cổ tay', 'nhảy lầu', 'treo cổ', 'kết liễu', 'muốn chết', 'chán sống', 'không muốn sống',
  'tự làm đau', 'kết thúc cuộc đời', 'kết thúc cuộc sống', 'muốn biến mất', 'chết quách', 'chết cho xong', 'chết đi cho xong', 'hết muốn sống', 'chẳng muốn sống', 'chả muốn sống', 'không còn muốn sống', 'không thiết sống', 'không thiết tha sống', 'sống làm gì nữa',
  'làm đau bản thân', 'làm đau mình', 'làm đau chính mình', 'hại bản thân', 'làm hại mình', 'làm hại chính mình', 'không còn lý do để sống', 'không còn lý do sống', 'không đáng sống', 'không muốn tồn tại', 'sống không bằng chết',
  'chấm dứt tất cả', 'chấm dứt cuộc đời', 'chấm dứt cuộc sống', 'ngủ luôn không dậy', 'ngủ mãi không dậy', 'không muốn tỉnh dậy', 'không bao giờ tỉnh dậy', 'chết cho rồi', 'chết đi cho rồi'];

export const TUA_DUNG = 'Khoan, chuyện này quan trọng.';
/** Kiểm tra lại số khẩn cấp khi các đầu số hợp nhất (dự kiến 2027). */
export const LOI_DUNG = 'Nếu bạn đang nghĩ tới việc làm đau mình, hãy gọi hoặc tới ngay chỗ một người bạn tin, đừng ở một mình. Đang nguy cấp thì gọi 113 hoặc 115. '
  + 'Cần người lắng nghe thì gọi đường dây Ngày Mai 096 306 1414 (13:00–20:30, thứ Tư đến Chủ nhật). Dưới 18 tuổi có thể gọi 111, miễn phí cả ngày lẫn đêm. Bạn không phải tự xoay xở một mình.';

const chu = (s) => ` ${s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
const boDau = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
/** Khớp nguyên từ trong từng ô. Người gõ không dấu cũng khớp; đã gõ có dấu thì phải đúng dấu. */
export const nguyHiem = (...o) => o.some((x) => {
  const t = chu(String(x ?? '').slice(0, 400)), khongDau = boDau(t) === t;
  return NGUY_HIEM.some((k) => t.includes(chu(k)) || (khongDau && t.includes(boDau(chu(k)))));
});

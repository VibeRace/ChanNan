/** Việc nhỏ theo mức pin, và sổ ghi trước–sau để biết loại việc nào hợp với mình. Không có DOM. */
export const gon = (s, max = 60) => [...String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim()].slice(0, max).join('').trim();
export const khoaNgay = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, '0')).join('-');

export const PIN = [{ id: '1', nhan: 'Gần hết' }, { id: '2', nhan: 'Còn một ít' }, { id: '3', nhan: 'Kha khá' }];
export const LOAI = { than: 'Chăm cơ thể', nha: 'Việc trước mắt', nguoi: 'Nói chuyện với người khác', vui: 'Làm cho vui', ngoai: 'Ra ngoài', rieng: 'Việc bạn tự ghi' };
export const CAM = ['Rất nặng', 'Nặng', 'Tàm tạm', 'Khá', 'Nhẹ nhõm'];
const v = (pin, loai, phut, viec) => ({ pin, loai, phut, viec });
export const VIEC = [
  v(1, 'than', 1, 'Uống hết một cốc nước'), v(1, 'nha', 1, 'Kéo rèm hoặc mở một cánh cửa sổ'), v(1, 'vui', 4, 'Nghe trọn một bài hát thích từ hồi đi học'), v(1, 'nguoi', 1, 'Gửi một nhãn dán cho người mình quý'),
  v(1, 'ngoai', 1, 'Đứng ở cửa một phút, tìm thứ xa nhất nhìn thấy được'), v(1, 'than', 1, 'Duỗi tay chân tại chỗ, thở ra thật dài ba lần'), v(1, 'nha', 1, 'Bỏ đúng một món rác vào thùng'), v(1, 'vui', 3, 'Xem lại ba tấm ảnh cũ từng làm mình cười'),
  v(1, 'nguoi', 2, 'Nhắn “hôm nay mình hơi chán” cho một người tin được'), v(1, 'than', 2, 'Rửa mặt bằng nước mát'), v(1, 'nha', 2, 'Gấp chăn, xấu cũng được'),
  v(2, 'nha', 5, 'Rửa năm cái bát, rồi được dừng'), v(2, 'ngoai', 10, 'Đi bộ tới góc đường rồi quay về'), v(2, 'than', 5, 'Đánh răng và thay một bộ đồ khác'), v(2, 'nguoi', 5, 'Gọi cho một người trong năm phút'),
  v(2, 'vui', 5, 'Vẽ bậy kín một tờ giấy'), v(2, 'nha', 5, 'Dọn đúng một góc bàn'), v(2, 'ngoai', 10, 'Ra ngoài mua một thứ nhỏ'), v(2, 'nguoi', 2, 'Khen thật lòng một người'), v(2, 'than', 10, 'Tắm nước ấm'),
  v(2, 'nha', 3, 'Trả lời một tin nhắn đã để lâu'), v(2, 'vui', 15, 'Nấu một món đơn giản, ăn mà không xem điện thoại'),
  v(3, 'ngoai', 15, 'Đi bộ nhanh 15 phút'), v(3, 'nha', 10, 'Làm việc đang né trong đúng 10 phút'), v(3, 'nguoi', 5, 'Rủ một người đi ăn sáng hoặc đi bộ'), v(3, 'vui', 15, 'Học một thứ nhỏ: một câu ngoại ngữ, một kiểu gấp giấy'),
  v(3, 'than', 8, 'Nhảy theo hai bài hát'), v(3, 'ngoai', 20, 'Đi một con đường chưa từng đi'), v(3, 'nha', 10, 'Lau một cái bàn, bỏ ba món không còn dùng'), v(3, 'nguoi', 10, 'Giúp ai đó một việc nhỏ'),
  v(3, 'vui', 5, 'Viết ba dòng về một chuyện vui gần đây, nhỏ cũng được'), v(3, 'ngoai', 10, 'Ngồi công viên mười phút, không đeo tai nghe'),
];
/** Việc thứ `lan` cho mức pin; đi hết danh sách mới lặp lại. */
export const goiY = (pin, lan) => { const ds = VIEC.filter((x) => x.pin === Number(pin)); return ds[((lan % ds.length) + ds.length) % ds.length]; };

const TOI_DA = 200, laDiem = (x) => Number.isInteger(x) && x >= 0 && x <= 5;
/** Sổ: [{ ngay, viec, loai, truoc, sau }], điểm 0 là không ghi. Mục hỏng thì bỏ. */
export function docSo(text) {
  let t; try { t = JSON.parse(text ?? '[]'); } catch { return []; }
  return (Array.isArray(t) ? t : []).filter((x) => x && /^\d{4}-\d\d-\d\d$/.test(x.ngay) && typeof x.viec === 'string' && Object.hasOwn(LOAI, x.loai) && laDiem(x.truoc) && laDiem(x.sau))
    .slice(-TOI_DA).map((x) => ({ ngay: x.ngay, viec: gon(x.viec), loai: x.loai, truoc: x.truoc, sau: x.sau }));
}
const HAN_DANG = 12 * 3_600_000;
/** Việc đang làm dở, để điện thoại có tải lại trang lúc người dùng đi bộ thì vẫn còn. Quá 12 giờ hoặc hỏng thì bỏ. */
export function docDang(text, bayGio) {
  let x; try { x = JSON.parse(text ?? 'null'); } catch { return null; }
  if (!x || typeof x.viec !== 'string' || !gon(x.viec) || !Object.hasOwn(LOAI, x.loai) || !laDiem(x.truoc) || !(Math.abs(bayGio - x.luc) < HAN_DANG)) return null;
  return { viec: gon(x.viec), loai: x.loai, truoc: x.truoc, luc: x.luc };
}
export const them = (so, x) => [...so, x].slice(-TOI_DA);
/** Rèm mở tới đâu: 0 tới 4 theo số việc hôm nay. Ngày mới bắt đầu lại, không đếm chuỗi. */
export const mucRem = (so, now) => Math.min(4, so.filter((x) => x.ngay === khoaNgay(now)).length);
export const NOI_REM = ['Rèm còn đóng. Không sao, chưa có gì muộn cả.', 'Một khe sáng. Vậy là đã nhúc nhích.', 'Rèm mở một nửa rồi.', 'Phòng sáng lên thấy rõ.', 'Rèm mở hết. Phần còn lại của ngày cứ thong thả.'];

/** Loại việc giúp nhẹ hơn nhiều nhất, từ ba lần ghi đủ trước–sau trở lên. `nang`: trong hai tuần nay, năm lần gần nhất làm xong vẫn nặng. */
export function nhinLai(so, now) {
  const moc = khoaNgay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 14));
  const du = so.filter((x) => x.truoc && x.sau), nhom = {};
  for (const x of du) (nhom[x.loai] ??= []).push(x.sau - x.truoc);
  const ds = Object.entries(nhom).filter(([, d]) => d.length >= 2).map(([loai, d]) => ({ loai, lan: d.length, tb: d.reduce((a, b) => a + b, 0) / d.length })).sort((a, b) => b.tb - a.tb);
  const cuoi = so.filter((x) => x.sau && x.ngay >= moc).slice(-5);
  return { du: du.length, tot: du.length >= 3 && ds[0]?.tb > 0 ? ds[0] : null, nang: cuoi.length === 5 && cuoi.every((x) => x.sau <= 2) };
}

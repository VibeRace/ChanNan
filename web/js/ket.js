/** Vòng lặp chán nản, tám chỗ kẹt và nguồn. Không có DOM. Nội dung là thông tin chung, không chẩn đoán. */

/** Bốn chặng của vòng lặp. `y`: chuyện gì xảy ra; `cat`: cách cắt ở chặng này. */
export const VONG = [
  { ten: 'Chán', y: 'Người nặng, việc gì cũng nhạt. Cảm giác này là tín hiệu, giống đèn báo xăng: nó cho biết đang thiếu một thứ gì đó.', cat: 'Gọi tên nó ra: mệt, sợ, nhạt hay cô đơn? Mỗi thứ cần một cách khác nhau.' },
  { ten: 'Né', y: 'Việc nào gợi cảm giác khó chịu thì mình tránh việc đó. Thứ mình tránh thật ra là cảm giác đi kèm.', cat: 'Làm đúng hai phút đầu tiên. Chưa cần làm xong, chỉ cần chạm vào.' },
  { ten: 'Nhẹ một lúc', y: 'Nằm xuống, mở điện thoại, và dễ chịu thật. Đầu óc ghi nhớ: lần sau cứ né tiếp.', cat: 'Vẫn nghỉ, nhưng hẹn giờ đứng dậy trước khi cầm điện thoại.' },
  { ten: 'Dồn lại', y: 'Việc còn nguyên, thêm phần tự trách. Ngày bớt đi những chuyện vui nhỏ, nên lại càng chán.', cat: 'Nói với mình như nói với bạn thân, rồi thêm lại một chuyện vui nhỏ vào hôm nay.' },
];

/** `chac`: bằng chứng tới đâu, nói cho người đọc biết. */
export const NGUON = {
  ne: { ten: 'Sirois và Pychyl, 2013', link: 'https://doi.org/10.1111/spc3.12011', y: 'Trì hoãn thường là cách chữa tâm trạng trong chốc lát, còn phần trả giá để lại cho mình của ngày mai.', chac: 'Bài tổng quan lý thuyết, dựa trên nhiều nghiên cứu nhỏ.' },
  lam: { ten: 'Ekers và cộng sự, 2014', link: 'https://doi.org/10.1371/journal.pone.0100100', y: 'Kích hoạt hành vi, tức là đưa lại các việc có ý nghĩa vào ngày, giúp giảm triệu chứng trầm cảm.', chac: 'Gộp 26 thử nghiệm với 1.524 người. Tác giả ghi rõ phần lớn thử nghiệm chất lượng thấp và theo dõi ngắn.' },
  ngu: { ten: 'Palmer và cộng sự, 2024', link: 'https://doi.org/10.1037/bul0000410', y: 'Mọi kiểu thiếu ngủ đều làm cảm xúc vui giảm đi và lo âu tăng lên.', chac: 'Gộp 154 thí nghiệm với 5.717 người khỏe mạnh.' },
  viec: { ten: 'Steel, 2007', link: 'https://doi.org/10.1037/0033-2909.133.1.65', y: 'Người ta dễ trì hoãn khi việc khó chịu, kết quả còn xa, hoặc không tin mình làm được.', chac: 'Gộp 691 mối tương quan. Tương quan chưa phải nguyên nhân.' },
  neu: { ten: 'Gollwitzer và Sheeran, 2006', link: 'https://doi.org/10.1016/S0065-2601(06)38002-1', y: 'Viết sẵn kế hoạch “nếu… thì…” giúp người ta làm được điều đã định.', chac: 'Phân tích gộp. Riêng với trì hoãn chuyện học, có nghiên cứu sau này không thấy hiệu quả rõ.' },
  nhat: { ten: 'Westgate và Wilson, 2018', link: 'https://doi.org/10.1037/rev0000097', y: 'Chán xuất hiện khi việc quá dễ hoặc quá khó so với sức chú ý, hoặc khi việc không gắn với điều mình coi trọng.', chac: 'Mô hình lý thuyết có thí nghiệm đi kèm.' },
  chon: { ten: 'Ryan và Deci, 2000', link: 'https://doi.org/10.1037/0003-066X.55.1.68', y: 'Con người cần được tự chọn, thấy mình làm được việc và gắn bó với người khác. Thiếu những thứ này, động lực giảm.', chac: 'Lý thuyết được kiểm tra trong nhiều lĩnh vực.' },
  nguoi: { ten: 'Holt-Lunstad và cộng sự, 2010', link: 'https://doi.org/10.1371/journal.pmed.1000316', y: 'Người có quan hệ gắn bó sống lâu hơn, ở mọi độ tuổi được khảo sát.', chac: 'Gộp 148 nghiên cứu theo dõi với hơn 308.000 người. Đây là tương quan.' },
  dong: { ten: 'Noetel và cộng sự, 2024', link: 'https://doi.org/10.1136/bmj-2023-075847', y: 'Vận động, gồm cả đi bộ, giúp giảm triệu chứng trầm cảm.', chac: 'Gộp 218 thử nghiệm với hơn 14.000 người. Tác giả đánh giá độ tin cậy còn thấp, vì chỉ một thử nghiệm đạt chuẩn ít sai lệch.' },
  tot: { ten: 'Breines và Chen, 2012', link: 'https://doi.org/10.1177/0146167212445599', y: 'Sau khi làm hỏng bài thi đầu, nhóm được nhắc tử tế với bản thân học lâu hơn cho bài sau.', chac: 'Bốn thí nghiệm trong một nghiên cứu.' },
  hoi: { ten: 'Dazzi và cộng sự, 2014', link: 'https://doi.org/10.1017/S0033291714001299', y: 'Hỏi thẳng về ý nghĩ tự tử không làm ý nghĩ đó tăng lên.', chac: 'Tổng quan các nghiên cứu đã công bố, gồm cả người lớn và thanh thiếu niên.' },
};

/** `dau`: hai dấu hiệu để đánh dấu; `vi`: vì sao; `nam`: làm trong năm phút; `tuan`: thử trong tuần này. */
export const KET = [
  { id: 'pin', ten: 'Cạn pin', hinh: 'pin', dau: ['Ngủ dậy vẫn mệt, hoặc thiếu ngủ nhiều hôm liền', 'Lâu rồi chưa có một ngày nghỉ thật sự'], vi: 'Thiếu ngủ làm niềm vui nhạt đi, kể cả ở người khỏe mạnh. Khi đó việc gì cũng có vẻ vô nghĩa, dù bản thân việc đó không đổi.', nam: 'Sạc điện thoại ở chỗ xa giường, và hẹn tối nay ngủ sớm hơn 30 phút.', tuan: 'Thức dậy gần cùng một giờ trong bảy ngày, kể cả cuối tuần.', nguon: ['ngu'] },
  { id: 'ne', ten: 'Đang né một việc', hinh: 'luot', dau: ['Có một việc cứ nghĩ tới là muốn làm việc khác', 'Dọn bàn, lướt điện thoại, làm đủ thứ trừ việc cần làm'], vi: 'Việc đó gợi ra cảm giác khó chịu: sợ sai, sợ dở, sợ bị chê. Né đi thì nhẹ ngay, nên lần sau lại càng dễ né.', nam: 'Viết ra việc đang né và cảm giác nó gây ra. Rồi làm đúng hai phút.', tuan: 'Mỗi sáng chạm vào việc đó 10 phút, trước khi mở mạng xã hội.', nguon: ['ne', 'viec'] },
  { id: 'to', ten: 'Việc quá to, quá mờ', hinh: 'nui', dau: ['Biết là phải làm nhưng không biết bắt đầu từ đâu', 'Danh sách việc dài tới mức không muốn mở ra'], vi: 'Khi không thấy bước đầu tiên, đầu óc chỉ thấy cả ngọn núi. Càng ít tin mình làm được, càng dễ để đó.', nam: 'Đổi việc thành một động tác nhìn thấy được: “làm báo cáo” thành “mở file, gõ ba gạch đầu dòng”.', tuan: 'Viết một câu nếu–thì, ví dụ: “Nếu pha xong cà phê sáng, thì mình mở file đó”.', nguon: ['viec', 'neu'] },
  { id: 'nhat', ten: 'Mọi thứ nhạt', hinh: 'dongho', dau: ['Ngày nào cũng giống ngày nào', 'Việc quá dễ hoặc quá khó, nên đầu óc cứ trôi đi'], vi: 'Chú ý cần một độ khó vừa tay và một lý do để quan tâm. Thiếu một trong hai là thấy chán, dù đang rất bận.', nam: 'Chỉnh độ khó: quá dễ thì bấm giờ đua với chính mình, quá khó thì cắt đôi việc.', tuan: 'Thử một thứ chưa từng làm, nhỏ và rẻ: một món ăn, một con đường, một buổi học thử.', nguon: ['nhat'] },
  { id: 'ep', ten: 'Không được tự chọn', hinh: 'khoa', dau: ['Gần như cả ngày làm việc người khác muốn', 'Không nhớ lần cuối tự chọn làm gì cho mình'], vi: 'Làm vì bị ép lâu ngày thì cạn động lực, kể cả khi việc đó từng thích. Được tự quyết một phần nhỏ cũng đã khác.', nam: 'Chọn một phần được tự quyết hôm nay: làm gì trước, ngồi ở đâu, nghe nhạc gì.', tuan: 'Giữ một tiếng không ai được xếp việc vào, và báo trước cho mọi người.', nguon: ['chon'] },
  { id: 'le', ten: 'Lẻ loi', hinh: 'hop', dau: ['Cả tuần chưa nói chuyện thật lòng với ai', 'Có chuyện vui cũng không biết kể cho ai'], vi: 'Gắn bó với người khác là nhu cầu, như ăn và ngủ. Lúc chán lại hay thu mình, nên càng thiếu.', nam: 'Nhắn cho một người: “Tự nhiên nhớ ra bạn, dạo này sao rồi?”', tuan: 'Hẹn một cuộc gặp có sẵn việc để làm: đi bộ, đi chợ, ăn sáng.', nguon: ['nguoi', 'chon'] },
  { id: 'ngoi', ten: 'Ngồi lì một chỗ', hinh: 'ghe', dau: ['Cả ngày gần như chỉ ở một chỗ', 'Mấy hôm rồi chưa ra ngoài lúc trời còn sáng'], vi: 'Cơ thể đứng yên thì tâm trạng cũng dễ đứng yên. Vận động nhẹ như đi bộ đã có ích, không cần tập nặng.', nam: 'Ra khỏi cửa, đi tới góc đường rồi quay về.', tuan: 'Đi bộ 15 phút trong bốn ngày. Đang có bệnh thì hỏi bác sĩ trước khi tập nặng hơn.', nguon: ['dong'] },
  { id: 'trach', ten: 'Tự trách quá tay', hinh: 'mua', dau: ['Chưa làm được việc là tự mắng mình tệ', 'Xem người khác trên mạng xong thấy mình thua cả thế giới'], vi: 'Tự mắng tưởng là động lực, nhưng nó gắn thêm cảm giác xấu vào việc, nên lại càng muốn né.', nam: 'Viết lại câu vừa tự mắng thành câu bạn sẽ nói với bạn thân.', tuan: 'Ẩn ba tài khoản hay làm bạn thấy tệ, thử trong một tuần.', nguon: ['tot', 'ne'] },
];

/**
 * @param {string[]} chon các dấu hiệu dạng "pin-0"
 * @param {{ lau?: boolean, nguy?: boolean }} that hai câu hỏi thật
 * → { muc: 'dung' } nếu có ý nghĩ tự hại, ngược lại { muc: 'trong' | 'co', lau, ket: tối đa hai chỗ kẹt nhiều dấu hiệu nhất }
 */
export function timKet(chon, { lau = false, nguy = false } = {}) {
  if (nguy) return { muc: 'dung' };
  const co = new Set(chon);
  const ds = KET.map((k, i) => ({ k, i, n: k.dau.filter((_, j) => co.has(`${k.id}-${j}`)).length })).filter((x) => x.n).sort((a, b) => b.n - a.n || a.i - b.i);
  return { muc: ds.length ? 'co' : 'trong', lau, ket: ds.slice(0, 2).map((x) => x.k), con: ds.slice(2).map((x) => x.k.ten) };
}

export const HIEU_LAM = [
  ['Phải có động lực rồi mới làm được', 'Thường thì ngược lại. Làm một việc nhỏ trước, cảm giác muốn làm tới sau. Liệu pháp kích hoạt hành vi dựa trên đúng điều này.', 'lam'],
  ['Cứ nghỉ thêm là sẽ hết', 'Đúng khi bạn cạn pin. Còn khi đang né một việc, nghỉ thêm chỉ làm vòng lặp chặt hơn. Vì vậy nên biết mình kẹt ở đâu.', 'ne'],
  ['Tại mình thiếu ý chí', 'Bản thân công việc cũng góp phần lớn: nó khó chịu, kết quả còn xa, hoặc bước đầu quá mờ. Sửa việc thường dễ hơn sửa người.', 'viec'],
];

import { LOI_DUNG, TUA_DUNG, nguyHiem } from './an-toan.js';
import { HIEU_LAM, KET, NGUON, VONG, timKet } from './ket.js';
import { CAM, LOAI, NOI_REM, PIN, docDang, docSo, goiY, gon, khoaNgay, mucRem, nhinLai, them } from './nhich.js';
import { HINH_LOAI, svg, svgPhong } from './hinh.js';
import { giamChuyenDong, phaoGiay, rung } from './hieu-ung.js';
import { taoFile, veNhich, veVong } from './anh.js';

const $ = (id) => document.getElementById(id);
function h(the, thuoc = {}, ...con) {
  const e = document.createElement(the);
  for (const [k, v] of Object.entries(thuoc)) {
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v != null && v !== false) e.setAttribute(k, v);
  }
  e.append(...con.filter((x) => x != null));
  return e;
}
const chu = (id, s) => { const e = $(id); if (e.textContent !== s) e.textContent = s; };
const DIA_CHI = location.href.split(/[?#]/)[0];
const doc = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const ghi = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };
const bo = (k) => { try { localStorage.removeItem(k); } catch { /* không có gì để bỏ */ } };
const PHAO = ['#ffcf6b', '#d2553f', '#3f8f7a', '#7cc0e4', '#fffdf5'];
const chon = (ten, ds) => ds.map((x) => h('label', {}, h('input', { type: 'radio', name: ten, value: x.id }), h('span', {}, x.hinh ? svg(x.hinh) : null, x.nhan)));
const dangChon = (o) => o.querySelector('input:checked')?.value;

let hen;
function bao(s, lam) {
  $('bao').hidden = false; // hiện trước rồi mới đổi chữ, trình đọc màn hình mới đọc
  $('bao').replaceChildren(h('span', {}, s)); if (lam) $('bao').append(h('button', { type: 'button', onclick: () => { $('bao').hidden = true; lam.viec(); } }, lam.nhan));
  clearTimeout(hen); hen = setTimeout(() => { $('bao').hidden = true; }, lam ? 8000 : 4500);
}

// ---------- Trang: mỗi trang một hash để nút Back của điện thoại hoạt động ----------

const TUA = { sao: document.title, ket: 'Mình đang kẹt ở đâu? · Chán Nản', nhich: 'Nhích một chút · Chán Nản', nguoi: 'Khi nào cần thêm một người? · Chán Nản' };
const HASH = { '#cho-ket': 'ket', '#ket-qua': 'ket', '#nhich': 'nhich', '#can-nguoi': 'nguoi' };
let coKet = false, ketDung = false;
function doiTrang({ dau = false } = {}) {
  const trang = HASH[location.hash] ?? 'sao', ra = coKet && location.hash === '#ket-qua';
  for (const k of Object.keys(TUA)) { $(`trang-${k}`).hidden = k !== trang; if (k === trang) $(`tab-${k}`).setAttribute('aria-current', 'page'); else $(`tab-${k}`).removeAttribute('aria-current'); }
  $('f-ket').hidden = ra; $('kq').hidden = !ra; $('ca-tam').hidden = ra && ketDung;
  if ($('hop-anh').open) $('hop-anh').close();
  document.title = TUA[trang];
  if (dau) return;
  $('bao').hidden = true; vePhong();
  scrollTo(0, 0);
  if (trang === 'nhich' && !$('n-lam').hidden) { $('n-dang').focus({ preventScroll: true }); $('n-lam').scrollIntoView({ block: 'nearest' }); }
  else (ra ? $('kq-tua') : $(`trang-${trang}`).querySelector('h1')).focus({ preventScroll: true });
}
/** Đang ở đúng hash đó (tải lại trang, hoặc bấm Back về) thì không có hashchange, nên phải tự đổi trang. */
const toi = (hash) => { if (location.hash === hash) doiTrang(); else location.hash = hash; };
addEventListener('hashchange', () => doiTrang());

// ---------- Ảnh: gửi hoặc lưu ----------

async function guiLink(o) {
  try { if (navigator.share) { await navigator.share({ title: 'Chán Nản', text: 'Vì sao mình cứ ì ra, và nhích thế nào cho vừa sức.', url: DIA_CHI }); return; } }
  catch (e) { if (e?.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(DIA_CHI); o('Đã sao chép link.'); } catch { o(DIA_CHI); }
}
/** Ảnh kèm nút. `lop`: { giay, dau } để đóng dấu trước mắt người xem. File tạo sẵn vì Safari chỉ cho mở bảng chia sẻ ngay trong lúc bấm nút. */
async function oAnh(canvas, tenFile, moTa, lop) {
  const f = await taoFile(canvas, tenFile), dong = h('p', { class: 'mo nho', role: 'status' });
  const luu = () => {
    const url = URL.createObjectURL(f); h('a', { href: url, download: f.name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    dong.textContent = 'Đã tải ảnh về máy. Không thấy ảnh thì nhấn giữ vào ảnh để lưu.';
  };
  const gui = async () => { try { await navigator.share({ files: [f] }); } catch (e) { if (e?.name !== 'AbortError') luu(); } };
  const co = !!navigator.canShare?.({ files: [f] }), dongDau = lop && !giamChuyenDong();
  // Dùng data URL để nhấn giữ lưu được cả trong trình duyệt của Facebook, Zalo.
  const du = canvas.toDataURL('image/png');
  const anh = h('img', { src: dongDau ? lop.giay.toDataURL('image/png') : du, alt: moTa, width: canvas.width, height: canvas.height });
  const dau = dongDau ? h('img', { class: 'dong-dau', src: lop.dau.toDataURL('image/png'), alt: '' }) : null;
  if (dau) setTimeout(() => { rung(40); anh.src = du; anh.decode().catch(() => {}).then(() => dau.remove()); }, 750);
  return h('div', { class: 'o-anh' }, h('div', { class: 'khung-anh' }, anh, dau),
    h('div', { class: 'nut-hang' },
      co ? h('button', { class: 'nut chinh', type: 'button', onclick: gui }, 'Gửi ảnh') : null,
      h('button', { class: co ? 'nut' : 'nut chinh', type: 'button', onclick: luu }, 'Lưu ảnh'),
      h('button', { class: 'nut', type: 'button', onclick: () => guiLink((t) => { dong.textContent = t; }) }, 'Gửi link')), dong);
}
async function moAnh(canvas, tenFile, tua, moTa, lop) {
  try { $('hop-anh-than').replaceChildren(await oAnh(canvas, tenFile, moTa, lop)); } catch (e) { bao(e.message); return; }
  chu('hop-anh-tua', tua); $('hop-anh').showModal(); $('hop-anh-tua').focus({ preventScroll: true });
}
/** Lời nhắn thật, số nào cũng bấm gọi được. */
const loiDung = () => h('p', { class: 'that-long' }, ...LOI_DUNG.split(/(096 306 1414|11[135])/).map((x, i) => (i % 2 ? h('a', { href: `tel:${x.replaceAll(' ', '')}` }, x) : x)));
/** Trong ô tự viết có câu nói về tự hại: không làm phiếu, chỉ còn lời nhắn. */
function moLoiDung() {
  $('hop-anh-than').replaceChildren(loiDung());
  chu('hop-anh-tua', TUA_DUNG); $('hop-anh').showModal(); $('hop-anh-tua').focus({ preventScroll: true });
}
$('hop-anh').addEventListener('click', (e) => { if (e.target === $('hop-anh') || e.target.closest('[data-dong]')) $('hop-anh').close(); });

// ---------- Vì sao: vòng lặp ----------

let chang = 0;
$('vong').append(...VONG.map((v, i) => h('button', { type: 'button', 'aria-pressed': 'false', onclick: () => { chang = i; veVongLap(); } }, `${i + 1}. ${v.ten}`)), ...VONG.map((_, i) => h('i', { class: `t${i}`, 'aria-hidden': 'true' })));
/** Mũi tên đi ra từ chặng đang chọn bị cắt đứt. */
function veVongLap() {
  [...$('vong').querySelectorAll('button')].forEach((b, i) => b.setAttribute('aria-pressed', String(i === chang)));
  [...$('vong').querySelectorAll('i')].forEach((b, i) => b.classList.toggle('dut', i === chang));
  chu('vong-y', VONG[chang].y); chu('vong-cat', VONG[chang].cat);
}
$('khoe-vong').addEventListener('click', () => moAnh(veVong(), 'vong-lap-chan-nan.png', 'Vì sao mình cứ ì ra?', VONG.map((v) => `${v.ten}. Cắt ở đây: ${v.cat}`).join(' ')));
const dan = (k) => h('a', { href: NGUON[k].link, target: '_blank', rel: 'noopener noreferrer' }, NGUON[k].ten);
$('hieu-lam').append(...HIEU_LAM.map(([cau, y, k]) => h('div', { class: 'lam' }, h('p', {}, cau), h('p', {}, y), h('p', { class: 'nho mo' }, 'Nguồn: ', dan(k)))));
$('nguon').append(...Object.keys(NGUON).map((k) => h('li', {}, dan(k), `: ${NGUON[k].y} `, h('i', {}, NGUON[k].chac))));

// ---------- Chỗ kẹt: câu trả lời không được lưu ----------

$('dau-hieu').append(...[0, 1].flatMap((j) => KET.map((k) => h('label', { class: 'gat' }, h('input', { type: 'checkbox', name: 'dau', value: `${k.id}-${j}` }), h('span', {}, k.dau[j])))));
const theKet = (k) => [h('p', {}, k.vi), h('dl', {}, h('div', {}, h('dt', {}, 'Trong năm phút'), h('dd', {}, k.nam)), h('div', {}, h('dt', {}, 'Thử trong tuần này'), h('dd', {}, k.tuan))), h('p', { class: 'nho mo' }, 'Nguồn: ', ...k.nguon.flatMap((x, i) => (i ? [', ', dan(x)] : [dan(x)])))];
$('tam-ds').append(...KET.map((k) => h('details', {}, h('summary', {}, svg(k.hinh), k.ten), h('div', { class: 'ket' }, ...theKet(k)))));
// Đánh dấu là thấy số gọi ngay, không phải bấm thêm gì.
$('nguy').addEventListener('change', () => $('nguy-noi').replaceChildren(...($('nguy').checked ? [loiDung()] : [])));
$('f-ket').addEventListener('submit', (e) => {
  e.preventDefault();
  const r = timKet([...$('dau-hieu').querySelectorAll('input:checked')].map((x) => x.value), { lau: $('lau').checked, nguy: $('nguy').checked }), ra = [];
  if (r.muc === 'dung') { chu('kq-tua', 'Chuyện này quan trọng hơn mọi thứ khác.'); ra.push(loiDung()); }
  else {
    chu('kq-tua', r.muc === 'trong' ? (r.lau ? 'Hai tuần là khá lâu rồi' : 'Chưa thấy chỗ kẹt nào rõ') : r.ket.length > 1 ? `${r.ket[0].ten}, và ${r.ket[1].ten.toLowerCase()}` : r.ket[0].ten);
    if (r.lau) ra.push(h('div', { class: 'that-long' }, h('p', {}, 'Buồn hoặc mất hứng gần như cả ngày, từ hai tuần trở lên, có thể là dấu hiệu của trầm cảm. Trang này không chẩn đoán được, nên bạn hãy gặp bác sĩ. Trầm cảm có cách điều trị, và không phải do bạn yếu.'), h('a', { href: '#can-nguoi' }, 'Xem cách tìm người giúp'), h('p', { class: 'nho mo' }, 'Nguồn: ', dan('nimh'))));
    if (r.muc === 'trong' && !r.lau) ra.push(h('p', { class: 'the' }, 'Có thể hôm nay chỉ là một ngày chán bình thường, và ngày như vậy được phép có. Cứ chọn một việc nhỏ, hoặc nghỉ cho đã.'));
    ra.push(...r.ket.map((k) => h('div', { class: 'the ket' }, h('div', { class: 'ket-dau' }, svg(k.hinh), h('h2', {}, k.ten)), ...theKet(k), h('button', { class: 'nut chinh', type: 'button', onclick: () => { batDau({ viec: k.lam[1], loai: k.lam[0] }); toi('#nhich'); } }, 'Nhích việc này ngay'))));
    if (r.con.length) ra.push(h('p', { class: 'mo' }, `Bạn cũng đánh dấu ${r.ngang ? 'nhiều ngang vậy' : 'vài điều'} ở: ${r.con.join(', ').toLowerCase()}. ${r.ngang ? 'Thấy chỗ nào giống mình hơn thì mở trong danh sách bên dưới.' : 'Gỡ một, hai chỗ trước đã.'}`));
  }
  ketDung = r.muc === 'dung'; $('kq-nhich').hidden = ketDung;
  chu('kq-nhich', r.muc === 'co' ? 'Chọn việc khác' : 'Nhích ngay'); $('kq-nhich').classList.toggle('chinh', r.muc !== 'co');
  $('kq-than').replaceChildren(...ra); coKet = true; toi('#ket-qua');
});
$('kq-lai').addEventListener('click', () => { $('f-ket').reset(); $('nguy-noi').replaceChildren(); coKet = false; $('kq-than').replaceChildren(); toi('#cho-ket'); });

// ---------- Nhích ----------

const K_SO = 'chan_nan_so', K_DANG = 'chan_nan_dang';
let so = docSo(doc(K_SO)), lan = new Date().getDate(), viec = null, dang = null, remCu = -1;
const luuSo = () => { if (!ghi(K_SO, JSON.stringify(so))) bao('Trình duyệt không cho lưu. Sổ sẽ mất khi đóng trang.'); };
$('n-pin').append(...chon('pin', PIN)); $('n-pin').querySelector('input').checked = true;
for (const [o, ten] of [['n-truoc', 'truoc'], ['n-cam', 'sau']]) $(o).append(...chon(ten, CAM.map((nhan, i) => ({ id: String(i + 1), nhan, hinh: `m${i + 1}` }))));

function vePhong() {
  const t = mucRem(so, new Date());
  if (t !== remCu) { for (const o of ['phong-dau', 'phong-nhich']) { $(o).replaceChildren(svgPhong(t)); if (remCu >= 0) $(o).firstChild.classList.add('moi'); } remCu = t; }
  chu('phong-noi', NOI_REM[t]);
}
function veViec() { viec = goiY(dangChon($('n-pin')), lan); $('n-hinh').replaceChildren(svg(HINH_LOAI[viec.loai])); chu('n-viec', viec.viec); chu('n-phut', `Khoảng ${viec.phut} phút. ${LOAI[viec.loai]}.`); }
function buoc(b) { for (const k of ['n-chon', 'n-lam', 'n-sau']) $(k).hidden = k !== b; }
const luuDang = () => ghi(K_DANG, JSON.stringify(dang));
function hienDang() {
  for (const x of document.querySelectorAll('#n-truoc input, #n-cam input')) x.checked = x.name === 'truoc' && Number(x.value) === dang.truoc;
  chu('n-dang', dang.viec); buoc('n-lam');
}
/** Về lại bước chọn; nút vừa bấm đã ẩn nên phải đưa tiêu điểm đi cùng. */
function veChon() { dang = null; bo(K_DANG); buoc('n-chon'); $('n-chon').querySelector('[type=submit]').focus({ preventScroll: true }); $('n-chon').scrollIntoView({ block: 'nearest' }); }
function batDau(v) {
  dang = { viec: v.viec, loai: v.loai, truoc: 0, luc: Date.now() }; luuDang(); hienDang(); $('n-dang').focus({ preventScroll: true }); $('n-lam').scrollIntoView({ block: 'nearest' });
}
$('n-pin').addEventListener('change', () => { lan = 0; veViec(); });
$('n-khac').addEventListener('click', () => { lan++; veViec(); });
$('n-chon').addEventListener('submit', (e) => { e.preventDefault(); batDau(viec); });
function dungTu() { const t = $('n-tu').value; if (nguyHiem(t)) moLoiDung(); else if (gon(t)) batDau({ viec: gon(t), loai: 'rieng' }); else $('n-tu').focus(); }
$('n-dung').addEventListener('click', dungTu);
$('n-tu').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); dungTu(); } });
$('n-thoi').addEventListener('click', veChon);
$('n-truoc').addEventListener('change', () => { dang.truoc = Number(dangChon($('n-truoc'))); luuDang(); });
$('n-xong').addEventListener('click', () => {
  so = them(so, { ngay: khoaNgay(new Date()), viec: dang.viec, loai: dang.loai, truoc: dang.truoc, sau: 0 }); luuSo(); bo(K_DANG);
  vePhong(); veSo(); veLoi(); buoc('n-sau'); $('n-sau-tua').focus({ preventScroll: true }); $('trang-nhich').scrollIntoView();
  if (dang.truoc !== 1) { phaoGiay(PHAO, document.body, 90); rung([40, 60, 90]); } // đang rất nặng thì không bắn pháo
});
$('n-cam').addEventListener('change', () => { so = [...so.slice(0, -1), { ...so.at(-1), sau: Number(dangChon($('n-cam'))) }]; luuSo(); veSo(); veLoi(); });
/** Lời theo cảm giác vừa ghi; chưa khá hơn cũng không phải lỗi của người dùng. */
function veLoi() { const x = so.at(-1); chu('n-loi', x?.truoc && x.sau > x.truoc ? 'Nhẹ hơn lúc đầu một chút. Nhớ việc này cho lần sau nhé.' : 'Chưa thấy khá hơn cũng bình thường. Cảm giác thường tới sau việc làm một đoạn.'); }
$('n-phieu').addEventListener('click', () => {
  const d = new Date(`${so.at(-1).ngay}T12:00`), t = mucRem(so, d), p = { viec: dang.viec, hinh: HINH_LOAI[dang.loai], noi: 'Một việc nhỏ. Vẫn tính.', rem: t, ngay: [d.getDate(), d.getMonth() + 1, d.getFullYear()].map((x) => String(x).padStart(2, '0')).join('/') };
  moAnh(veNhich(p), 'phieu-da-nhich.png', 'Phiếu đã nhích', `Hôm nay mình đã: ${p.viec}. ${p.noi} Con dấu: ĐÃ NHÍCH.`, { giay: veNhich(p, 'giay'), dau: veNhich(p, 'dau') });
});
const xongLuot = () => { lan++; $('n-tu').value = ''; veViec(); veChon(); };
$('n-tiep').addEventListener('click', xongLuot);
$('n-nghi').addEventListener('click', () => { xongLuot(); bao('Nghỉ cho đã. Hôm nay vậy là được rồi.'); });
function veSo() {
  const r = nhinLai(so, new Date()); $('so').hidden = !so.length; $('n-nang').hidden = !r.nang;
  chu('so-tot', r.tot ? `Tới giờ, nhóm “${LOAI[r.tot.loai]}” giúp bạn nhẹ hơn nhiều nhất (${r.tot.lan} lần ghi).` : r.du >= 3 ? 'Chưa thấy loại việc nào giúp rõ hơn hẳn. Thử đổi loại khác xem sao.' : 'Ghi cảm giác trước và sau vài lần, trang sẽ chỉ ra loại việc hợp với bạn.');
  $('so-ds').replaceChildren(...so.slice(-10).reverse().map((x) => h('li', {}, h('span', { class: 'mo nho' }, x.ngay.slice(5).split('-').reverse().join('/')), h('span', {}, x.viec), h('span', { role: 'img', 'aria-label': `Trước: ${CAM[x.truoc - 1] ?? 'không ghi'}. Sau: ${CAM[x.sau - 1] ?? 'không ghi'}.` }, x.truoc ? svg(`m${x.truoc}`) : null, x.truoc && x.sau ? ' → ' : null, x.sau ? svg(`m${x.sau}`) : null))));
}
$('xoa').addEventListener('click', () => { const cu = so; so = []; luuSo(); vePhong(); veSo(); if (!$('n-sau').hidden) xongLuot(); else $('trang-nhich').querySelector('h1').focus({ preventScroll: true }); bao('Đã xóa sổ.', { nhan: 'Hoàn tác', viec: () => { so = cu; luuSo(); vePhong(); veSo(); } }); });
addEventListener('storage', (e) => { if (e.key === K_SO || e.key === null) { so = docSo(doc(K_SO)); if (!$('n-sau').hidden) xongLuot(); vePhong(); veSo(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden) vePhong(); });

// ---------- Cần người ----------

const MO_LOI = ['Dạo này mình không ổn lắm. Bạn có rảnh nghe mình nói một chút không, không cần khuyên gì đâu.', 'Con thấy mệt và chán kéo dài mấy tuần rồi. Ba mẹ đi khám cùng con được không?', 'Em đang hơi quá sức. Em xin gặp riêng anh chị mười phút để sắp lại việc ạ.'];
$('mo-loi').append(...MO_LOI.map((c) => { const o = h('p', {}, c); return h('div', {}, o, h('button', { class: 'nut', type: 'button', 'aria-label': `Chép câu: ${c}`, onclick: async () => { try { await navigator.clipboard.writeText(c); bao('Đã chép. Sửa lại cho giống giọng bạn rồi gửi.'); } catch { getSelection().selectAllChildren(o); bao('Máy không cho chép tự động. Câu đã được bôi đen, bạn chép tay nhé.'); } } }, 'Chép')); }));

for (const x of document.querySelectorAll('section > h1, form > h1')) x.tabIndex = -1;
$('nguon-lau').append('Nguồn: ', dan('nimh'));
veVongLap(); vePhong(); veViec(); veSo(); buoc('n-chon');
dang = docDang(doc(K_DANG), Date.now()); if (dang) hienDang();
doiTrang({ dau: true });

import test from 'node:test';
import assert from 'node:assert/strict';
import { LOI_DUNG, nguyHiem } from '../web/js/an-toan.js';
import { HIEU_LAM, KET, NGUON, VONG, timKet } from '../web/js/ket.js';
import { LOAI, NOI_REM, PIN, VIEC, docDang, docSo, goiY, gon, khoaNgay, mucRem, nhinLai, them } from '../web/js/nhich.js';
import { HINH, HINH_LOAI, phong } from '../web/js/hinh.js';

test('chỗ kẹt: nhiều dấu hiệu hơn đứng trước, tối đa hai, còn lại vẫn được nhắc tên', () => {
  const r = timKet(['pin-0', 'le-0', 'le-1', 'trach-1']);
  assert.deepEqual([r.muc, r.ket.map((k) => k.id), r.con], ['co', ['le', 'pin'], ['Tự trách quá tay']]);
  assert.deepEqual(timKet(KET.flatMap((k) => [`${k.id}-0`, `${k.id}-1`])).ket.length, 2);
  assert.deepEqual([timKet([]).muc, timKet([], { lau: true }).lau, timKet(['la-0', 'pin-9']).muc], ['trong', true, 'trong']);
});
test('các chỗ kẹt ngang dấu hiệu nhau thì nói ra, không giả vờ hai chỗ đầu nặng hơn', () => {
  assert.equal(timKet(['pin-0', 'ne-0', 'to-0']).ngang, true); assert.equal(timKet(['pin-0', 'pin-1', 'ne-0', 'ne-1', 'to-0']).ngang, false); assert.equal(timKet(['pin-0', 'ne-0']).ngang, false);
});
test('có ý nghĩ tự hại thì không ra chỗ kẹt nào, chỉ dừng lại', () => {
  assert.deepEqual(timKet(['pin-0', 'ne-1'], { lau: true, nguy: true }), { muc: 'dung' });
});
test('mỗi chỗ kẹt đủ dấu hiệu, việc nhỏ, việc tuần, hình và nguồn; nguồn nào cũng có ghi chú bằng chứng', () => {
  assert.equal(KET.length, 8); assert.equal(new Set(KET.map((k) => k.id)).size, 8); assert.equal(VONG.length, 4);
  for (const k of KET) { assert.equal(k.dau.length, 2); assert.ok(k.vi && k.nam && k.tuan && HINH[k.hinh], k.id); assert.ok(LOAI[k.lam[0]] && gon(k.lam[1]) === k.lam[1] && !nguyHiem(k.lam[1]), k.id); assert.ok(k.nguon.length); for (const n of k.nguon) assert.ok(NGUON[n], n); }
  for (const n of Object.values(NGUON)) { assert.match(n.link, /^https:\/\/(doi\.org\/10\.\d{4,}\/|www\.nimh\.nih\.gov\/)/); assert.ok(n.ten && n.y && n.chac); }
  for (const x of HIEU_LAM) assert.ok(NGUON[x[2]]);
});
test('việc nhỏ: mức nào cũng đủ loại, pin càng ít việc càng ngắn, đi hết mới lặp', () => {
  assert.equal(new Set(VIEC.map((v) => v.viec)).size, VIEC.length);
  for (const { id } of PIN) {
    const ds = VIEC.filter((v) => v.pin === Number(id)); assert.ok(ds.length >= 10); assert.deepEqual([...new Set(ds.map((v) => v.loai))].sort(), ['ngoai', 'nguoi', 'nha', 'than', 'vui']);
    assert.equal(new Set(ds.map((_, i) => goiY(id, i))).size, ds.length); assert.ok(goiY(id, -3) && goiY(id, 999));
  }
  assert.ok(VIEC.every((v) => v.phut <= [0, 5, 15, 20][v.pin] && gon(v.viec) === v.viec));
  for (const l of Object.keys(LOAI)) assert.ok(HINH[HINH_LOAI[l]], l);
});
test('sổ: mục hỏng bị bỏ, giữ tối đa 200, sổ hỏng thì thành rỗng', () => {
  const m = { ngay: '2026-12-23', viec: 'Rửa bát', loai: 'nha', truoc: 2, sau: 0 };
  assert.deepEqual(docSo(JSON.stringify([m, null, { ...m, loai: 'toString' }, { ...m, sau: 9 }, { ...m, ngay: 'x' }, { ...m, viec: 5 }])), [m]);
  for (const x of [null, '', '{', '{}', '5']) assert.deepEqual(docSo(x), []);
  assert.equal(them(Array(200).fill(m), { ...m, viec: 'mới' }).length, 200); assert.equal(gon('  ợ  '.repeat(80)).length <= 60, true);
});
test('rèm mở theo số việc hôm nay, tối đa bốn, sang ngày thì đóng lại mà không trách', () => {
  const now = new Date(2026, 11, 23, 23, 50), m = { ngay: khoaNgay(now) };
  assert.deepEqual([0, 1, 3, 4, 9].map((n) => mucRem(Array(n).fill(m), now)), [0, 1, 3, 4, 4]);
  assert.equal(mucRem([m, m], new Date(2026, 11, 24, 0, 1)), 0); assert.equal(NOI_REM.length, 5);
  for (let t = 0; t < 5; t++) for (const x of phong(t)) assert.doesNotMatch(`${x[0]}${x[1]}`, /undefined|NaN/);
});
test('việc đang làm dở: còn khi tải lại trang, quá 12 giờ hoặc hỏng thì bỏ', () => {
  const t = Date.UTC(2026, 11, 23), x = { viec: 'Đi bộ', loai: 'ngoai', truoc: 2, luc: t };
  assert.deepEqual(docDang(JSON.stringify(x), t + 3_600_000), x);
  assert.equal(docDang(JSON.stringify(x), t + 13 * 3_600_000), null);
  for (const y of [null, '', '{', '5', JSON.stringify({ ...x, loai: 'toString' }), JSON.stringify({ ...x, viec: ' ' }), JSON.stringify({ ...x, truoc: 9 }), JSON.stringify({ ...x, luc: 'a' })]) assert.equal(docDang(y, t), null);
});
test('nhìn lại: chỉ kết luận khi đủ lần ghi; năm lần liền vẫn nặng thì gợi ý tìm người', () => {
  const now = new Date(2026, 11, 23, 9), nhin = (so) => nhinLai(so, now), m = (loai, truoc, sau) => ({ ngay: '2026-12-23', viec: 'x', loai, truoc, sau });
  assert.equal(nhin([m('nha', 1, 5)]).tot, null);
  assert.equal(nhin([m('nha', 2, 3), m('ngoai', 2, 4), m('ngoai', 1, 4), m('nha', 2, 2)]).tot.loai, 'ngoai');
  assert.equal(nhin([m('nha', 3, 2), m('nha', 3, 3), m('nha', 3, 2)]).tot, null);
  assert.equal(nhin(Array(5).fill(m('nha', 0, 2))).nang, true); assert.equal(nhin([...Array(4).fill(m('nha', 1, 1)), m('vui', 1, 3)]).nang, false);
});
test('sổ cũ không làm trang nhắc “mấy lần gần đây”', () => {
  const so = Array(5).fill({ ngay: '2026-08-01', viec: 'x', loai: 'nha', truoc: 1, sau: 1 });
  assert.equal(nhinLai(so, new Date(2026, 11, 23)).nang, false); assert.equal(nhinLai(so, new Date(2026, 7, 15)).nang, true); assert.equal(nhinLai(so, new Date(2026, 7, 16)).nang, false);
});
test('nhận ra câu nói về tự hại ở ô tự ghi; việc gợi ý sẵn không bị bắt nhầm', () => {
  for (const s of ['không muốn sống nữa', 'khong muon song nua', 'Tự Tử', 'muốn biến mất', 'chết cho xong', 'làm đau bản thân', 'muon lam hai minh', 'ngủ luôn không dậy nữa', 'không còn lý do để sống']) assert.ok(nguyHiem(s), s);
  for (const v of [...VIEC.map((x) => x.viec), 'Sáng ngủ mãi không dậy nổi']) assert.ok(!nguyHiem(v), v);
  for (const so of ['111', '113', '115', '096 306 1414']) assert.ok(LOI_DUNG.includes(so), so);
});

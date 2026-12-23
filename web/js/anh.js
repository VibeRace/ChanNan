/** Vẽ phiếu đã nhích và ảnh giải thích vòng lặp bằng Canvas, không cần thư viện. */
import { VONG } from './ket.js';
import { veHinh, vePhong } from './hinh.js';

/** Người nhận ảnh gõ địa chỉ này là tự dùng được. */
export const LINK = 'viberace.github.io/ChanNan';
const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const DO = '#c4472f', GIAY = '#fffdf8', MUC = '#1b2c40', PHU = '#536577', CHINH = '#2f5478', VANG = '#ffcf6b';

/** Xuống dòng theo bề rộng; từ quá dài thì cắt giữa từ, quá số dòng thì thêm dấu ba chấm. */
export function xuongDong(ctx, text, rong, toiDa = 9) {
  const ds = [];
  let cur = '';
  for (let tu of String(text).split(/\s+/).filter(Boolean)) {
    const thu = cur ? `${cur} ${tu}` : tu;
    if (ctx.measureText(thu).width <= rong) { cur = thu; continue; }
    if (cur) ds.push(cur);
    while (ctx.measureText(tu).width > rong) {
      const kt = [...tu];
      let n = kt.length;
      while (n > 1 && ctx.measureText(kt.slice(0, n).join('')).width > rong) n--;
      ds.push(kt.slice(0, n).join(''));
      tu = kt.slice(n).join('');
      if (!tu) break;
    }
    cur = tu;
  }
  if (cur) ds.push(cur);
  if (ds.length <= toiDa) return ds;
  const giu = ds.slice(0, toiDa);
  let cuoi = [...giu[toiDa - 1]];
  while (cuoi.length > 1 && ctx.measureText(`${cuoi.join('')}…`).width > rong) cuoi = cuoi.slice(0, -1);
  giu[toiDa - 1] = `${cuoi.join('').trimEnd()}…`;
  return giu;
}
function viet(ctx, text, x, y, rong, cao, toiDa) {
  for (const d of xuongDong(ctx, text, rong, toiDa)) { ctx.fillText(d, x, y); y += cao; }
  return y;
}
function khung(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}
function hop(ctx, x, y, w, h, r) {
  const [a, b] = Array.isArray(r) ? r : [r, r]; // [góc trên, góc dưới]
  ctx.beginPath();
  ctx.moveTo(x + a, y);
  ctx.arcTo(x + w, y, x + w, y + h, a);
  ctx.arcTo(x + w, y + h, x, y + h, b);
  ctx.arcTo(x, y + h, x, y, b);
  ctx.arcTo(x, y, x + w, y, a);
  ctx.closePath();
}

/** Con dấu nghiêng: khung kép, mỗi phần tử của `dong` một dòng. */
function dongDau(ctx, dong, x, y, { mau = DO, co = 38, nghieng = -0.12, nen = null } = {}) {
  const cao = co * 1.26;
  ctx.save();
  ctx.translate(x, y); ctx.rotate(nghieng); ctx.font = `800 ${co}px ${SANS}`;
  const w = Math.max(...dong.map((d) => ctx.measureText(d).width)) + co * 1.7, h = dong.length * cao + co * 1.25;
  if (nen) { ctx.fillStyle = nen; hop(ctx, -w / 2, -h / 2, w, h, 14); ctx.fill(); }
  ctx.strokeStyle = ctx.fillStyle = mau;
  ctx.lineWidth = 7; hop(ctx, -w / 2, -h / 2, w, h, 14); ctx.stroke();
  ctx.lineWidth = 2; hop(ctx, -w / 2 + 11, -h / 2 + 11, w - 22, h - 22, 8); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  dong.forEach((d, i) => ctx.fillText(d, 0, (i - (dong.length - 1) / 2) * cao + 2));
  ctx.restore();
}
const phong = (ctx) => (w, sz) => { ctx.font = `${w} ${sz}px ${SANS}`; };
/** Phiếu đã nhích 1080×1350. @param p { viec, hinh, noi, ngay, rem: 0–4 }. `phan`: 'giay' chưa đóng dấu, 'dau' chỉ con dấu. */
export function veNhich(p, phan) {
  const [c, ctx] = khung(1080, 1350), font = phong(ctx);
  if (phan === 'dau') { dongDau(ctx, ['ĐÃ NHÍCH'], 772, 1120, { co: 64 }); return c; }
  ctx.fillStyle = GIAY; ctx.fillRect(0, 0, 1080, 1350); vePhong(ctx, p.rem, 0, 0, 1080, 640);
  ctx.fillStyle = PHU; font(650, 38); ctx.fillText('Hôm nay mình đã', 80, 738);
  veHinh(ctx, p.hinh, 80, 772, 104);
  ctx.fillStyle = MUC; font(850, 60); viet(ctx, p.viec, 212, 826, 788, 72, 3);
  ctx.fillStyle = PHU; font(500, 36); viet(ctx, p.noi, 80, 1064, 440, 48, 4);
  if (phan !== 'giay') dongDau(ctx, ['ĐÃ NHÍCH'], 772, 1120, { co: 64 });
  ctx.fillStyle = PHU; font(600, 28); ctx.fillText(LINK, 80, 1290); ctx.textAlign = 'right'; ctx.fillText(p.ngay, 1000, 1290);
  return c;
}

/** Ảnh giải thích vòng lặp 1080×1350: bốn chặng và cách cắt từng chặng. */
export function veVong() {
  const [c, ctx] = khung(1080, 1350), font = phong(ctx);
  ctx.fillStyle = CHINH; ctx.fillRect(0, 0, 1080, 1350);
  ctx.fillStyle = '#fff'; font(850, 74); viet(ctx, 'Vì sao mình cứ ì ra?', 72, 134, 936, 80, 1);
  ctx.fillStyle = '#d3e1ee'; font(500, 36); viet(ctx, 'Chán chạy theo vòng. Cắt chặng nào cũng được.', 72, 194, 936, 46, 2);
  VONG.forEach((v, i) => {
    const y = 270 + i * 246;
    ctx.fillStyle = GIAY; hop(ctx, 72, y, 936, 212, 20); ctx.fill();
    ctx.fillStyle = MUC; font(850, 44); ctx.fillText(v.ten, 108, y + 62);
    ctx.fillStyle = PHU; font(700, 29); ctx.fillText('Cắt ở đây:', 108, y + 112);
    ctx.fillStyle = MUC; font(600, 33); viet(ctx, v.cat, 108, y + 156, 864, 40, 2);
    if (i < 3) { ctx.fillStyle = VANG; ctx.beginPath(); ctx.moveTo(516, y + 217); ctx.lineTo(564, y + 217); ctx.lineTo(540, y + 241); ctx.fill(); }
  });
  ctx.fillStyle = VANG; font(700, 30); ctx.fillText('↻ rồi lại từ đầu', 72, 1300); ctx.textAlign = 'right'; ctx.fillStyle = '#d3e1ee'; font(600, 28); ctx.fillText(LINK, 1008, 1300);
  return c;
}

/** Ảnh xem trước khi dán link, 1200×630. */
export function veMau() {
  const [c, ctx] = khung(1200, 630), font = phong(ctx);
  vePhong(ctx, 2, 480, 0, 720, 630); ctx.fillStyle = CHINH; ctx.fillRect(0, 0, 520, 630);
  ctx.fillStyle = VANG; font(750, 34); ctx.fillText('Chán Nản', 56, 96);
  ctx.fillStyle = '#fff'; font(850, 70); viet(ctx, 'Vì sao mình cứ ì ra thế này?', 56, 206, 420, 80, 4);
  ctx.fillStyle = '#d3e1ee'; font(500, 30); viet(ctx, 'Tìm chỗ kẹt, rồi nhích một chút.', 56, 530, 420, 40, 2);
  return c;
}

export async function taoFile(canvas, ten) {
  const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/png'));
  if (!blob) throw new Error('Không tạo được ảnh, thử lại giúp nhé.');
  return new File([blob], ten, { type: 'image/png' });
}

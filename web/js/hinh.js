/**
 * Hình vẽ của trang, dùng chung cho SVG trên trang và Canvas trên ảnh. Biểu tượng nằm trong khung 64×64.
 * Nét: [màu, d] là tô; [màu, d, độ dày] là vẽ đường; phần tử thứ tư [x, y, tỉ lệ] để đặt biểu tượng vào cảnh.
 */
const E = (x, y, a, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${a * 2} 0a${a} ${b} 0 1 0 ${-a * 2} 0Z`;
const R = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
const DA = '#f4c9a1', NET = '#33302a', HONG = '#f2957f', DO = '#d2553f', VANG = '#ffcf6b', TIM = '#2f5478', XANH = '#3f8f7a', XAM = '#aebdca';

const mat = (nen, mieng, mat2) => [[nen, E(32, 32, 27)], [NET, mat2 ?? E(22, 28, 3, 3.6) + E(42, 28, 3, 3.6)], [NET, mieng, 3.2]];
export const HINH = {
  luot: [['#33303a', R(17, 5, 30, 54, 5)], ['#eaf5fa', R(20.5, 10, 23, 41, 1.5)], ['#d2553f', 'M32 29q-3-6-7-3t0 8l7 7 7-7q4-5 0-8t-7 3Z'], ['#fff', E(32, 55, 1.7)]],
  dongho: [[NET, 'M18 52l-5 7M46 52l5 7', 4], [DO, E(16, 14, 8) + E(48, 14, 8)], [DO, E(32, 34, 23)], ['#fffdf5', E(32, 34, 17.5)], [NET, 'M32 23v11l8 5', 3]],
  hop: [['#cfdcd4', R(4, 9, 38, 26, 7)], ['#cfdcd4', 'M12 33v11l11-11Z'], [XANH, R(20, 25, 40, 25, 7)], [XANH, 'M52 48v11L41 48Z'], ['#fff', E(31, 37.5, 2.6) + E(40, 37.5, 2.6) + E(49, 37.5, 2.6)]],
  mua: [['#9fb4cf', 'M18 40Q6 40 6 29T17 18Q21 7 33 8t14 12q11 0 11 10T47 40Z'], ['#4a9cc4', 'M18 46l-3 9M29 46l-3 11M40 46l-3 9M50 46l-3 9', 3]],
  nhac: [[TIM, 'M22 48V14l30-7v34', 4], [TIM, 'M22 22l30-7V7L22 14Z'], [TIM, E(15.5, 48.5, 8.5, 6.5) + E(45.5, 41.5, 8.5, 6.5)]],
  meo: [['#fffdf5', R(5, 42, 54, 14, 2)], [XAM, R(5, 42, 54, 14, 2), 1.4], ['#e59a4b', 'M10 45q0-17 20-17h13q14 0 14 12 0 7-8 7H16q-6 0-6-2Z'], ['#e59a4b', 'M12 33L13 17l8 5h7l8-5 1 16q0 9-12.5 9T12 33Z'], ['#c97c2f', 'M44 30q3 5 0 10M50 32q3 4 0 8M21 22v5M25 21.5v5M29 22v5', 2.2], [NET, 'M17 32q2 2 4 0M28 32q2 2 4 0', 1.7], [HONG, 'M23 34.5h3l-1.5 2Z'], [NET, 'M24.5 36.5q-2 2.5-4 .5M24.5 36.5q2 2.5 4 .5', 1.2]],
  pin: [[NET, R(6, 19, 46, 27, 6)], ['#eef3f7', R(10, 23, 38, 19, 3)], [DO, R(13, 26, 8, 13, 2)], [NET, R(53, 27, 6, 11, 2)]],
  nui: [['#8fa6bb', 'M2 54L25 14l14 22 7-10 16 28Z'], ['#fff', 'M25 14l8 13-5 3-4-4-5 4-2-3Z'], [DO, 'M25 14V4l9 3-9 3'], ['#f4c9a1', E(9, 45, 3)], [TIM, 'M9 48v6', 4]],
  khoa: [[NET, 'M20 29v-9q0-12 12-12t12 12v9', 5], [VANG, R(12, 28, 40, 29, 6)], [NET, E(32, 40, 4) + 'M30.4 41h3.2l1.4 9h-6Z']],
  ghe: [[TIM, R(9, 14, 46, 28, 8)], ['#4f7ba5', R(14, 32, 36, 14, 4)], [TIM, R(3, 27, 13, 24, 6) + R(48, 27, 13, 24, 6)], [NET, 'M12 51v6M52 51v6', 4]],
  nuoc: [['#dff1fa', 'M15 9h34l-5 46q0 3-4 3H24q-4 0-4-3Z'], ['#7cc0e4', 'M17.5 25q7-4 14.500 0t14.500 0l-3.300 29q0 2-3 2H24q-3 0-3-2Z'], ['#8fb3c9', 'M15 9h34l-5 46q0 3-4 3H24q-4 0-4-3Z', 2]],
  cua: [['#bfe2f5', R(9, 6, 46, 46, 3)], [VANG, E(42, 20, 7)], ['#a97350', 'M9 29h46M32 6v46', 3.4], ['#a97350', R(9, 6, 46, 46, 3), 4], ['#a97350', R(4, 51, 56, 7, 2)]],
  cay: [['#8a5a3c', R(28, 36, 8, 23, 2)], [XANH, E(32, 20, 16) + E(19, 31, 12) + E(45, 31, 12)], ['#5fae96', E(27, 15, 5) + E(43, 27, 4)]],
  but: [[HONG, 'M46 5l13 13-5 5L41 10Z'], [VANG, 'M41 10l13 13-33 33L8 43Z'], [DA, 'M8 43l13 13-17 4Z'], [NET, 'M6 52l6 6-8 2Z']],
  m1: mat('#9fb0c4', 'M22 47q10-9 20 0', 'M17 26l9 4-9 3ZM47 26l-9 4 9 3Z'), m2: mat('#b4c6d6', 'M23 45q9-5 18 0'), m3: mat('#e6dcc0', 'M23 43h18'), m4: mat('#ffdc93', 'M22 40q10 8 20 0'), m5: mat('#ffcf6b', 'M20 39q12 14 24 0'),
};
export const HINH_LOAI = { than: 'nuoc', nha: 'cua', nguoi: 'hop', vui: 'nhac', ngoai: 'cay', rieng: 'but' };

/** Căn phòng trong khung 360×230; `t` 0–4 là rèm mở tới đâu. Rèm càng mở, phòng càng sáng và người càng nhúc nhích. */
export const RONG = 360, CAO = 230;
export function phong(t) {
  const net = [], tuong = ['#2b3953', '#3d5273', '#6c87a6', '#bfd3dc', '#f6e7cb'][t], san = ['#1e283d', '#2b3b55', '#4d627f', '#a08466', '#c4935f'][t], troi = ['#40537a', '#7698c4', '#9cc8e8', '#bde3f7', '#ffe7b0'][t], w = [66, 54, 39, 25, 17][t];
  net.push([tuong, 'M-400 0H760V196H-400Z'], [san, 'M-400 184H760V240H-400Z']);
  net.push([troi, R(194, 26, 126, 116, 2)]);
  if (t) net.push([VANG, E(262, [0, 124, 100, 78, 66][t], 17)]);
  if (t >= 2) net.push(['#ffffff', E(228, 62, 14, 5) + E(240, 57, 10, 6) + E(300, 88, 12, 4)]);
  net.push(['#7fa38f', 'M194 142v-16q22-14 44-3 24-13 46 0 20-8 36 2v17Z'], ['#f7efe2', 'M257 26v116M194 84h126', 4], ['#f7efe2', R(194, 26, 126, 116, 2), 6], ['#f7efe2', R(184, 141, 146, 8, 2)]);
  const rem = (x, k) => { net.push(['#c96f55', `M${x} 18h${k * w}q${-k * 5} 66 ${k * 2} 134h${-k * (w + 2)}Z`]); for (let i = 1; i < 4; i++) net.push(['#a9543d', `M${x + (k * w * i) / 4} 20q${-k * 3} 64 0 130`, 1.8]); };
  rem(184, 1); rem(330, -1); net.push(['#8a5a3c', 'M174 17h166', 5], ['#8a5a3c', E(173, 17, 5) + E(341, 17, 5)]);
  if (t) net.push([`rgb(255 226 150 / ${[0, 0.07, 0.15, 0.22, 0.3][t]})`, `M${184 + w} 149H${330 - w}l-34 81H${120 + w / 2}Z`]);
  // cây trong chậu: rủ khi tối, vươn lên khi sáng
  const la = t < 2 ? 'M346 176q-14-12-20 6M346 176q12-14 20 4M346 178q-2-14-12-18' : 'M346 176q-16-10-14-28M346 176q16-10 14-30M346 176v-38';
  net.push([t < 2 ? '#62806f' : '#4f9b72', la, 6], ['#b5654a', 'M334 176h24l-4 24h-16Z']);
  // ghế dài và mèo
  net.push(['#1b2436', E(98, 209, 92, 5)], ['#4f7ba5', R(18, 112, 160, 60, 14)], ['#6a96bf', R(30, 152, 136, 30, 7)], ['#40688e', R(8, 138, 28, 62, 10) + R(160, 138, 28, 62, 10)], ['#35506c', 'M20 198v9M176 198v9', 5]);
  for (const x of HINH.meo.slice(2)) net.push([x[0], x[1], x[2] ?? 0, [122, 81, 0.62]]);
  const toc = (x, y) => ['#2f2420', `M${x - 16} ${y}q-3-20 16-20t17 19q-4-8-9-11-8 5-19 3-3 3-5 9Z`], dau = (x, y, m) => net.push([DA, E(x, y, 15, 16)], toc(x, y), m === 'cuoi' ? [NET, `M${x - 8} ${y + 2}q2-3 4 0M${x + 4} ${y + 2}q2-3 4 0M${x - 5} ${y + 8}q5 4 10 0`, 1.8] : [NET, `M${x - 8} ${y + 2}h5M${x + 4} ${y + 2}h5M${x - 3} ${y + 9}h6`, 1.8]);
  const chan = '#e7b66b', chan2 = '#cf9845';
  if (t === 0) net.push([chan, 'M34 172q-2-42 38-46 42-4 66 18 18 10 18 28Z'], [chan2, 'M70 128q10 20 4 44M108 128q12 18 10 44', 2.4], [NET, E(56, 150, 13, 9)], ['#fff', E(51, 150, 3.4, 2.6) + E(61, 150, 3.4, 2.6)], [NET, E(51, 151, 1.5) + E(61, 151, 1.5)]);
  if (t === 1) { dau(56, 134); net.push([chan, 'M34 172q0-24 26-24 22-16 62-6 34 6 36 30Z'], [chan2, 'M88 142q8 14 6 30M120 146q8 12 6 26', 2.4]); }
  if (t === 2) { net.push(['#35506c', 'M84 162v38M104 162v38', 13], ['#fff', R(76, 197, 18, 8, 4) + R(98, 197, 18, 8, 4)], [chan, 'M66 172q-4-52 28-54 32 2 28 54Z'], [chan2, 'M94 120v52M80 130q-6 20-4 42', 2.4]); dau(94, 104); }
  if (t >= 3) {
    net.push([chan, 'M34 172q0-14 14-14h34q12 0 12 14Z'], [chan2, 'M36 165h56', 2.4], ['#35506c', 'M196 152l-4 50M210 152l4 50', 12], ['#fff', R(180, 199, 18, 8, 4) + R(208, 199, 18, 8, 4)]);
    net.push([XANH, 'M188 106q15-8 30 0l2 52h-34Z'], [XANH, t === 4 ? 'M191 110q-14-16-13-36M215 110q14-16 13-36' : 'M191 110q-12 14-8 34M215 110q18 2 24-14', 9], [DA, t === 4 ? E(178, 70, 5.5) + E(228, 70, 5.5) : E(183, 146, 5.5) + E(240, 93, 5.500)]); dau(203, 88, 'cuoi');
  }
  return net;
}

const NS = 'http://www.w3.org/2000/svg';
function dung(net, khung, lop, giu = 'xMidYMid slice') {
  const s = document.createElementNS(NS, 'svg');
  for (const [k, v] of Object.entries({ viewBox: khung, class: lop, 'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: giu })) s.setAttribute(k, v);
  for (const [mau, d, day, dat] of net) {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d); p.setAttribute('fill', day ? 'none' : mau);
    if (dat) p.setAttribute('transform', `translate(${dat[0]} ${dat[1]}) scale(${dat[2]})`);
    if (day) for (const [k, v] of Object.entries({ stroke: mau, 'stroke-width': day, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) p.setAttribute(k, v);
    s.append(p);
  }
  return s;
}
export const svg = (ten) => dung(HINH[ten], '0 0 64 64', 'hinh');
export const svgPhong = (t) => dung(phong(t), `0 0 ${RONG} ${CAO}`, 'canh-ve');
function to(ctx, net) {
  ctx.lineCap = ctx.lineJoin = 'round';
  for (const [mau, d, day, dat] of net) {
    const p = new Path2D(d);
    ctx.save(); if (dat) { ctx.translate(dat[0], dat[1]); ctx.scale(dat[2], dat[2]); }
    if (day) { ctx.strokeStyle = mau; ctx.lineWidth = day; ctx.stroke(p); } else { ctx.fillStyle = mau; ctx.fill(p); }
    ctx.restore();
  }
}
/** Vẽ lên Canvas, (x, y) là góc trên bên trái. */
export function veHinh(ctx, ten, x, y, co) { ctx.save(); ctx.translate(x, y); ctx.scale(co / 64, co / 64); to(ctx, HINH[ten]); ctx.restore(); }
export function vePhong(ctx, t, x, y, w, h) {
  const k = Math.max(w / RONG, h / CAO);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x + (w - RONG * k) / 2, y + (h - CAO * k) / 2); ctx.scale(k, k); to(ctx, phong(t)); ctx.restore();
}

'use strict';
/**
 * THEME KHỦNG LONG (DINO JUNGLE) cho toàn bộ ảnh canvas của bot.
 *
 * Cách dùng trong bot.js:
 *   const dino = require('./theme');
 *   dino.paintBg(ctx, width, height);                     // nền rừng + núi lửa + khủng long
 *   dino.paintBg(ctx, width, height, { tint: 'night' });  // đổi tông: morning | noon | afternoon | night
 *
 * Toàn bộ màu sắc lấy từ bảng C bên dưới, nên muốn đổi tone chỉ sửa 1 chỗ.
 */

const C = {
  lime: '#a3e635',       // xanh lá chủ đạo (xương rồng / lá non)
  limeSoft: '#d9f99d',
  moss: '#2f7d52',
  jungle: '#0b3320',
  jungleDeep: '#04120b',
  amber: '#fbbf24',      // hổ phách (hóa thạch)
  lava: '#fb923c',       // dung nham
  text: '#f4fbf6',
  muted: '#9ec4a9',
  dim: '#6b8f79',
  dark: '#06170f',
  panel: 'rgba(8, 44, 28, 0.62)',
  panelAlt: 'rgba(4, 28, 18, 0.66)',
  line: '#1d5136',
  lineSoft: '#276a47'
};

/* 4 tông nền — mỗi tông là 1 bộ rừng khác nhau */
const TINTS = {
  morning: {
    bg: ['#062117', '#0d4a2c', '#04170f'],
    stops: [0, 0.5, 1],
    glow: 'rgba(251, 191, 36, 0.20)',
    glow2: 'rgba(249, 115, 22, 0.06)',
    glowX: 0.78, glowY: 0.12,
    ridge: 'rgba(10, 62, 38, 0.62)',
    fern: 'rgba(88, 178, 116, 0.30)',
    dino: 'rgba(30, 110, 72, 0.95)',
    dinoGlow: 'rgba(163, 230, 53, 0.22)'
  },
  noon: {
    bg: ['#093a22', '#12683c', '#062a18'],
    stops: [0, 0.5, 1],
    glow: 'rgba(217, 249, 157, 0.16)',
    glow2: 'rgba(163, 230, 53, 0.05)',
    glowX: 0.8, glowY: 0.1,
    ridge: 'rgba(7, 48, 28, 0.6)',
    fern: 'rgba(120, 200, 140, 0.26)',
    dino: 'rgba(34, 120, 78, 0.95)',
    dinoGlow: 'rgba(163, 230, 53, 0.24)'
  },
  afternoon: {
    bg: ['#231607', '#4a2a10', '#140c04'],
    stops: [0, 0.5, 1],
    glow: 'rgba(251, 146, 60, 0.28)',
    glow2: 'rgba(217, 119, 6, 0.08)',
    glowX: 0.75, glowY: 0.14,
    ridge: 'rgba(58, 32, 10, 0.62)',
    fern: 'rgba(180, 150, 60, 0.22)',
    dino: 'rgba(120, 72, 28, 0.95)',
    dinoGlow: 'rgba(251, 146, 60, 0.22)'
  },
  night: {
    bg: ['#04140d', '#0a2a1e', '#020c07'],
    stops: [0, 0.5, 1],
    glow: 'rgba(163, 230, 53, 0.14)',
    glow2: 'rgba(45, 212, 191, 0.05)',
    glowX: 0.82, glowY: 0.1,
    ridge: 'rgba(6, 38, 24, 0.66)',
    fern: 'rgba(70, 150, 100, 0.20)',
    dino: 'rgba(24, 92, 62, 0.95)',
    dinoGlow: 'rgba(163, 230, 53, 0.16)'
  }
};
TINTS.dawn = TINTS.morning;
TINTS.day = TINTS.noon;
TINTS.dusk = TINTS.afternoon;

/* ------------------------------------------------------------------ */
/*  helper vẽ                                                          */
/* ------------------------------------------------------------------ */

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

/** Dãy núi lửa xa xa ở đáy ảnh */
function ridge(ctx, w, h, color) {
  const baseY = h - Math.max(46, h * 0.10);
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-10, h);
  ctx.lineTo(-10, baseY + 34);
  ctx.lineTo(w * 0.08, baseY - 6);
  ctx.lineTo(w * 0.16, baseY + 26);
  ctx.lineTo(w * 0.27, baseY - 26);
  ctx.lineTo(w * 0.34, baseY + 18);
  ctx.lineTo(w * 0.46, baseY + 2);
  ctx.lineTo(w * 0.57, baseY + 30);
  ctx.lineTo(w * 0.69, baseY - 14);
  ctx.lineTo(w * 0.78, baseY + 22);
  ctx.lineTo(w * 0.88, baseY - 2);
  ctx.lineTo(w + 10, baseY + 30);
  ctx.lineTo(w + 10, h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Lá dương xỉ ở góc ảnh */
function fern(ctx, x, y, size, color, dir = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.035);
  ctx.lineCap = 'round';

  for (let i = 0; i < 5; i++) {
    const angle = -Math.PI / 2 + (i - 2) * 0.34;
    const len = size * (0.72 + 0.1 * (2 - Math.abs(i - 2)));
    const ex = Math.cos(angle) * len;
    const ey = Math.sin(angle) * len;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(ex * 0.5, ey * 0.75, ex, ey);
    ctx.stroke();

    // lá nhỏ 2 bên
    for (let k = 1; k <= 4; k++) {
      const t = k / 5;
      const px = ex * t * 0.9;
      const py = ey * t * 0.9;
      const leafLen = size * 0.16 * (1 - t * 0.5);
      ctx.beginPath();
      ctx.ellipse(px, py, leafLen, leafLen * 0.42, angle + Math.PI / 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(px, py, leafLen, leafLen * 0.42, angle - Math.PI / 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** Khủng long bọc giáp (stegosaurus) — hướng sang phải */
function stego(ctx, x, y, s, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = color;

  // chân
  roundRect(ctx, -30, -32, 12, 32, 5); ctx.fill();
  roundRect(ctx, -6, -30, 12, 30, 5); ctx.fill();
  roundRect(ctx, 16, -30, 11, 30, 5); ctx.fill();

  // đuôi
  ctx.beginPath();
  ctx.moveTo(-18, -58);
  ctx.quadraticCurveTo(-58, -52, -84, -30);
  ctx.quadraticCurveTo(-56, -34, -20, -34);
  ctx.closePath();
  ctx.fill();

  // thân
  ctx.beginPath();
  ctx.ellipse(0, -50, 34, 21, -0.05, 0, Math.PI * 2);
  ctx.fill();

  // cổ + đầu
  ctx.beginPath();
  ctx.moveTo(24, -60);
  ctx.quadraticCurveTo(42, -66, 46, -82);
  ctx.quadraticCurveTo(50, -92, 62, -90);
  ctx.quadraticCurveTo(70, -84, 60, -76);
  ctx.quadraticCurveTo(52, -66, 44, -52);
  ctx.quadraticCurveTo(38, -44, 26, -42);
  ctx.closePath();
  ctx.fill();

  // gai trên lưng
  const plates = [[-20, 14], [-8, 22], [5, 24], [18, 16]];
  for (const [px, ph] of plates) {
    ctx.beginPath();
    ctx.moveTo(px - 7, -68);
    ctx.lineTo(px, -68 - ph);
    ctx.lineTo(px + 7, -68);
    ctx.closePath();
    ctx.fill();
  }

  // đuôi gai
  for (const [dx, dy, ang] of [[-80, -30, -0.9], [-78, -22, -0.2]]) {
    ctx.beginPath();
    ctx.moveTo(dx, dy);
    ctx.lineTo(dx - 14, dy - 14 * Math.cos(ang));
    ctx.lineTo(dx - 6, dy - 2);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

/** Khủng long ăn thịt (T-Rex) — hướng sang phải */
function trex(ctx, x, y, s, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = color;

  // đuôi
  ctx.beginPath();
  ctx.moveTo(-16, -56);
  ctx.quadraticCurveTo(-64, -58, -96, -38);
  ctx.quadraticCurveTo(-62, -44, -18, -34);
  ctx.closePath();
  ctx.fill();

  // chân
  roundRect(ctx, -14, -44, 13, 44, 6); ctx.fill();
  roundRect(ctx, 6, -38, 12, 38, 6); ctx.fill();
  // bàn chân
  roundRect(ctx, -20, -9, 22, 9, 4); ctx.fill();
  roundRect(ctx, 4, -8, 20, 8, 4); ctx.fill();

  // thân
  ctx.beginPath();
  ctx.ellipse(-2, -58, 26, 20, -0.12, 0, Math.PI * 2);
  ctx.fill();

  // cổ + đầu
  ctx.beginPath();
  ctx.moveTo(6, -72);
  ctx.quadraticCurveTo(22, -84, 26, -98);
  ctx.quadraticCurveTo(30, -110, 48, -110);
  ctx.lineTo(60, -110);
  ctx.quadraticCurveTo(68, -102, 58, -96);
  ctx.quadraticCurveTo(44, -92, 38, -84);
  ctx.quadraticCurveTo(32, -66, 20, -56);
  ctx.closePath();
  ctx.fill();

  // tay nhỏ
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(14, -62);
  ctx.quadraticCurveTo(26, -58, 24, -48);
  ctx.stroke();

  // mắt (đốm sáng)
  ctx.fillStyle = 'rgba(163, 230, 53, 0.85)';
  ctx.beginPath();
  ctx.arc(52, -103, 2.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/** Dấu chân khủng long chạy dọc đáy ảnh */
function footprints(ctx, w, h, color) {
  ctx.save();
  ctx.fillStyle = color;
  const y = h - Math.max(18, h * 0.035);
  const step = Math.max(70, w * 0.11);
  for (let i = 0, x = w * 0.30; x < w * 0.72; i++, x += step) {
    const yy = y + (i % 2 ? -6 : 4);
    ctx.beginPath();
    ctx.ellipse(x, yy, 6, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + 9, yy - 3, 3.4, 2.4, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + 9, yy + 3, 3.4, 2.4, 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/*  public                                                             */
/* ------------------------------------------------------------------ */

/**
 * Vẽ nền khủng long cho 1 canvas.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} w
 * @param {number} h
 * @param {{tint?:string, dinos?:boolean, ferns?:boolean}} [opts]
 */
function paintBg(ctx, w, h, opts = {}) {
  const pal = TINTS[String(opts.tint || 'day')] || TINTS.noon;

  // nền gradient rừng
  const g = ctx.createLinearGradient(0, 0, w * 0.55, h);
  pal.bg.forEach((c, i) => g.addColorStop(pal.stops[i], c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // quầng sáng (mặt trời / núi lửa)
  const cx = w * pal.glowX;
  const cy = h * pal.glowY;
  const r = Math.max(w, h) * 0.62;
  const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  rg.addColorStop(0, pal.glow);
  rg.addColorStop(0.45, pal.glow2);
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, w, h);

  // núi lửa xa
  ridge(ctx, w, h, pal.ridge);

  // dải đất đáy
  const ground = ctx.createLinearGradient(0, h - Math.max(70, h * 0.16), 0, h);
  ground.addColorStop(0, 'rgba(0,0,0,0)');
  ground.addColorStop(1, 'rgba(2, 16, 10, 0.85)');
  ctx.fillStyle = ground;
  ctx.fillRect(0, h * 0.6, w, h * 0.4);

  const scale = Math.max(0.55, Math.min(1.6, w / 850));

  // khủng long (silhouette)
  if (opts.dinos !== false) {
    const feetY = h - Math.max(24, h * 0.05);
    // quầng sáng nhẹ quanh khủng long để silhouette nổi khỏi nền
    ctx.save();
    ctx.shadowColor = pal.dinoGlow || 'rgba(163, 230, 53, 0.2)';
    ctx.shadowBlur = Math.round(12 * scale);
    // đặt sát 2 mép để không bao giờ đè lên dòng chữ footer ở giữa
    stego(ctx, w * 0.09, feetY, scale * 0.9, pal.dino);
    trex(ctx, w * 0.93, feetY, scale * 0.85, pal.dino);
    ctx.restore();
    footprints(ctx, w, h, pal.dino);
  }

  // sương mờ ở đáy: giữ dòng chữ footer luôn rõ, không bị khủng long đè lên
  const mist = ctx.createLinearGradient(0, h - Math.max(80, h * 0.18), 0, h);
  mist.addColorStop(0, 'rgba(2, 16, 10, 0)');
  mist.addColorStop(1, 'rgba(2, 14, 9, 0.9)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, h - Math.max(80, h * 0.18), w, Math.max(80, h * 0.18));

  // lá dương xỉ hai góc
  if (opts.ferns !== false) {
    fern(ctx, -14, h + 16, Math.max(90, scale * 150), pal.fern, 1);
    fern(ctx, w + 14, h + 16, Math.max(80, scale * 130), pal.fern, -1);
  }
}

/** Khung viền kiểu "vuốt khủng long" cho ảnh */
function frame(ctx, w, h, color = C.lime, thickness = 3) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = thickness;
  ctx.strokeRect(16, 16, w - 32, h - 32);

  // 4 góc vuốt nhọn
  const c = 26;
  ctx.lineWidth = thickness + 1;
  const corners = [
    [16, 16, 1, 1],
    [w - 16, 16, -1, 1],
    [16, h - 16, 1, -1],
    [w - 16, h - 16, -1, -1]
  ];
  for (const [x, y, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x + sx * c, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * c);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
  ctx.lineWidth = 1;
  ctx.strokeRect(26, 26, w - 52, h - 52);
  ctx.restore();
}

module.exports = { C, TINTS, paintBg, frame, stego, trex, fern, ridge, roundRect };

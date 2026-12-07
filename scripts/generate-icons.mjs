import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const outDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(outDir, { recursive: true });

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([len, combined, crcBuf]);
}

function encodePNG(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0;
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idat),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

function renderIcon(size, maskable = false) {
  const buf = Buffer.alloc(size * size * 4);
  const bg = [154, 52, 18, 255]; // #9A3412 Terracotta Crimson
  const cream = [251, 249, 245, 255]; // #FBF9F5 Alabaster

  const scale = maskable ? 0.68 : 0.88;
  const cornerR = maskable ? 0 : size * 0.22;

  function insideRoundedRect(x, y, w, h, r) {
    if (r <= 0) return true;
    const dx = Math.max(r - x, 0, x - (w - 1 - r));
    const dy = Math.max(r - y, 0, y - (h - 1 - r));
    return dx * dx + dy * dy <= r * r;
  }

  function insideDrop(nx, ny) {
    // Normalized coords around center (0,0), drop from y = -0.38 to +0.34
    const sx = nx / scale;
    const sy = ny / scale;
    const cy = 0.08;
    const r = 0.23;
    const distCircle = Math.hypot(sx, sy - cy);
    if (distCircle <= r) return true;
    // Upper triangle-like smooth cusp from (0, -0.34) tangent to circle
    if (sy < cy && sy >= -0.35) {
      const t = (sy - (-0.35)) / (cy - (-0.35));
      const halfW = r * Math.pow(t, 0.82);
      return Math.abs(sx) <= halfW;
    }
    return false;
  }

  function insideCross(nx, ny) {
    const sx = nx / scale;
    const sy = ny / scale - 0.07;
    const armHalf = 0.036;
    const armLen = 0.115;
    return (
      (Math.abs(sx) <= armHalf && Math.abs(sy) <= armLen) ||
      (Math.abs(sy) <= armHalf && Math.abs(sx) <= armLen)
    );
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      if (!insideRoundedRect(x, y, size, size, cornerR)) {
        buf[idx] = 0;
        buf[idx + 1] = 0;
        buf[idx + 2] = 0;
        buf[idx + 3] = 0;
        continue;
      }

      // 2x2 supersampling for crisp anti-aliased edges
      let creamHits = 0;
      for (let sy = 0.25; sy < 1; sy += 0.5) {
        for (let sx = 0.25; sx < 1; sx += 0.5) {
          const nx = (x + sx) / size - 0.5;
          const ny = (y + sy) / size - 0.5;
          if (insideDrop(nx, ny) && !insideCross(nx, ny)) {
            creamHits++;
          }
        }
      }

      const alpha = creamHits / 4;
      buf[idx] = Math.round(bg[0] * (1 - alpha) + cream[0] * alpha);
      buf[idx + 1] = Math.round(bg[1] * (1 - alpha) + cream[1] * alpha);
      buf[idx + 2] = Math.round(bg[2] * (1 - alpha) + cream[2] * alpha);
      buf[idx + 3] = 255;
    }
  }
  return encodePNG(size, size, buf);
}

fs.writeFileSync(path.join(outDir, 'pwa-192x192.png'), renderIcon(192, false));
fs.writeFileSync(path.join(outDir, 'pwa-512x512.png'), renderIcon(512, false));
fs.writeFileSync(path.join(outDir, 'pwa-maskable-512x512.png'), renderIcon(512, true));
fs.writeFileSync(path.join(outDir, 'apple-touch-icon.png'), renderIcon(180, true));
console.log('Generated PWA PNG icons in public/');

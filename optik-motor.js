/* Optik okuma motoru: köşe işaretlerini bulur, perspektifi düzeltir, kabarcıkları okur.
   Tarayıcıda window.OptikMotor olarak, Node'da module.exports olarak kullanılır. */
(function (kok) {
  'use strict';

  // ---------- Yardımcılar ----------
  function griYap(rgba, w, h) {
    const g = new Uint8Array(w * h);
    for (let i = 0, j = 0; i < g.length; i++, j += 4) g[i] = (rgba[j] * 77 + rgba[j + 1] * 150 + rgba[j + 2] * 29) >> 8;
    return g;
  }

  function kucult(g, w, h, hedefW) {
    const f = Math.max(1, Math.ceil(w / hedefW));
    const dw = Math.floor(w / f), dh = Math.floor(h / f);
    const d = new Uint8Array(dw * dh), ff = f * f;
    for (let y = 0; y < dh; y++) for (let x = 0; x < dw; x++) {
      let s = 0;
      for (let yy = 0; yy < f; yy++) { const o = (y * f + yy) * w + x * f; for (let xx = 0; xx < f; xx++) s += g[o + xx]; }
      d[y * dw + x] = s / ff;
    }
    return { d, dw, dh, f };
  }

  // 4 nokta eşlemesinden homografi (kaynak -> hedef)
  function homografi(kaynak, hedef) {
    const A = [], b = [];
    for (let i = 0; i < 4; i++) {
      const [x, y] = kaynak[i], [u, v] = hedef[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
    }
    const n = 8;
    for (let c = 0; c < n; c++) {
      let p = c;
      for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      if (Math.abs(A[p][c]) < 1e-12) return null;
      [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]];
      for (let r = 0; r < n; r++) if (r !== c) {
        const k = A[r][c] / A[c][c];
        for (let cc = c; cc < n; cc++) A[r][cc] -= k * A[c][cc];
        b[r] -= k * b[c];
      }
    }
    const h = b.map((v, i) => v / A[i][i]);
    return [h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], 1];
  }
  function yansit(H, x, y) {
    const z = H[6] * x + H[7] * y + H[8];
    return [(H[0] * x + H[1] * y + H[2]) / z, (H[3] * x + H[4] * y + H[5]) / z];
  }

  // ---------- Köşe işareti adayları ----------
  function adaylar(k) {
    const { d, dw, dh } = k;
    // integral görüntü ile uyarlamalı eşik
    const W = dw + 1, I = new Float64Array(W * (dh + 1));
    for (let y = 0; y < dh; y++) { let s = 0; for (let x = 0; x < dw; x++) { s += d[y * dw + x]; I[(y + 1) * W + x + 1] = I[y * W + x + 1] + s; } }
    const r = Math.max(7, Math.round(dw / 18));
    const koyu = new Uint8Array(dw * dh);
    for (let y = 0; y < dh; y++) {
      const y0 = Math.max(0, y - r), y1 = Math.min(dh, y + r + 1);
      for (let x = 0; x < dw; x++) {
        const x0 = Math.max(0, x - r), x1 = Math.min(dw, x + r + 1);
        const ort = (I[y1 * W + x1] - I[y0 * W + x1] - I[y1 * W + x0] + I[y0 * W + x0]) / ((x1 - x0) * (y1 - y0));
        koyu[y * dw + x] = d[y * dw + x] < ort * 0.72 && d[y * dw + x] < 150 ? 1 : 0;
      }
    }
    // bağlı bileşenler
    const etiket = new Int32Array(dw * dh), yigin = new Int32Array(dw * dh);
    const minS = Math.max(3, dw * 0.006), maxS = dw * 0.1, out = [];
    let no = 0;
    for (let i = 0; i < koyu.length; i++) {
      if (!koyu[i] || etiket[i]) continue;
      no++; let n = 0, top = 0, sx = 0, sy = 0, x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
      yigin[top++] = i; etiket[i] = no;
      while (top) {
        const p = yigin[--top], px = p % dw, py = (p - px) / dw;
        n++; sx += px; sy += py;
        if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
        if (px > 0 && koyu[p - 1] && !etiket[p - 1]) { etiket[p - 1] = no; yigin[top++] = p - 1; }
        if (px < dw - 1 && koyu[p + 1] && !etiket[p + 1]) { etiket[p + 1] = no; yigin[top++] = p + 1; }
        if (py > 0 && koyu[p - dw] && !etiket[p - dw]) { etiket[p - dw] = no; yigin[top++] = p - dw; }
        if (py < dh - 1 && koyu[p + dw] && !etiket[p + dw]) { etiket[p + dw] = no; yigin[top++] = p + dw; }
      }
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
      if (bw < minS || bh < minS || bw > maxS || bh > maxS) continue;
      const oran = bw / bh, dol = n / (bw * bh);
      if (oran < 0.55 || oran > 1.8 || dol < 0.62) continue;
      out.push({ x: (sx / n + 0.5) * k.f, y: (sy / n + 0.5) * k.f, s: Math.sqrt(n) * k.f, dol });
    }
    return out;
  }

  // ---------- Örnekleme (mm uzayında, görüntüye yansıtarak) ----------
  function ornekleyici(g, w, h, H) {
    const deger = (mx, my) => {
      const [x, y] = yansit(H, mx, my);
      const xi = Math.round(x), yi = Math.round(y);
      if (xi < 0 || yi < 0 || xi >= w || yi >= h) return -1;
      return g[yi * w + xi];
    };
    // dairesel bölgenin koyuluğu: iç ortalama / dış halka (kâğıt beyazı) referansı
    function koyuluk(cx, cy, R) {
      let s = 0, n = 0;
      for (const rr of [0, 0.22, 0.42, 0.6]) {
        const adim = rr === 0 ? 1 : Math.round(6 + rr * 20);
        for (let a = 0; a < adim; a++) {
          const t = a / adim * Math.PI * 2, v = deger(cx + Math.cos(t) * rr * R, cy + Math.sin(t) * rr * R);
          if (v < 0) return null; s += v; n++;
        }
      }
      const halka = [];
      for (let a = 0; a < 20; a++) {
        const t = a / 20 * Math.PI * 2, v = deger(cx + Math.cos(t) * 1.28 * R, cy + Math.sin(t) * 1.28 * R);
        if (v >= 0) halka.push(v);
      }
      if (halka.length < 8) return null;
      halka.sort((p, q) => p - q);
      const beyaz = Math.max(40, halka[Math.floor(halka.length * 0.7)]);
      return Math.max(0, Math.min(1, 1 - (s / n) / beyaz));
    }
    return { deger, koyuluk };
  }

  // ---------- Sayfayı bul ----------
  function sayfaBul(g, w, h, L) {
    const k = kucult(g, w, h, 960);
    const ad = adaylar(k);
    if (ad.length < 4) return null;
    const M = L[0].marker, kaynak = [M.tl, M.tr, M.br, M.bl].map(p => [p[0], p[1]]);
    const yon = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const en = yon.map(([a, b]) => ad.map((c, i) => ({ i, p: a * c.x + b * c.y })).sort((p, q) => q.p - p.p).slice(0, 4).map(o => ad[o.i]));
    const denemeler = [];
    for (let a = 0; a < en[0].length; a++) for (let b = 0; b < en[1].length; b++) for (let c = 0; c < en[2].length; c++) for (let d = 0; d < en[3].length; d++)
      denemeler.push([a + b + c + d, [en[0][a], en[1][b], en[2][c], en[3][d]]]);
    denemeler.sort((p, q) => p[0] - q[0]);
    for (const [, q] of denemeler.slice(0, 60)) {
      if (new Set(q).size < 4) continue;
      const boy = q.map(c => c.s), bmax = Math.max(...boy), bmin = Math.min(...boy);
      if (bmax / bmin > 2.4) continue;
      // dışbükey ve yeterince büyük mü
      let alan = 0, isaret = 0, dis = true;
      for (let i = 0; i < 4; i++) {
        const p = q[i], r = q[(i + 1) % 4], s = q[(i + 2) % 4];
        const cr = (r.x - p.x) * (s.y - r.y) - (r.y - p.y) * (s.x - r.x);
        if (isaret === 0) isaret = Math.sign(cr); else if (Math.sign(cr) !== isaret) dis = false;
        alan += p.x * r.y - r.x * p.y;
      }
      if (!dis || Math.abs(alan) / 2 < w * h * 0.08) continue;
      const H = homografi(kaynak, q.map(c => [c.x, c.y]));
      if (!H) continue;
      const o = ornekleyici(g, w, h, H);
      // yüz kimliği kareleri: biri dolu biri boş olmalı
      const S = L[0].side, k0 = o.koyuluk(S[0][0], S[0][1], 2.4), k1 = o.koyuluk(S[1][0], S[1][1], 2.4);
      if (k0 == null || k1 == null) continue;
      let yuz = -1;
      if (k0 > 0.45 && k1 < 0.3) yuz = 0; else if (k1 > 0.45 && k0 < 0.3) yuz = 1;
      if (yuz < 0) continue;
      const pikselMm = Math.hypot(q[1].x - q[0].x, q[1].y - q[0].y) / Math.hypot(kaynak[1][0] - kaynak[0][0], kaynak[1][1] - kaynak[0][1]);
      return { H, yuz, kose: q.map(c => [c.x, c.y]), pikselMm, o };
    }
    return null;
  }

  // ---------- Grup kararı ----------
  function karar(koyu, esik) {
    let i1 = -1, i2 = -1;
    koyu.forEach((v, i) => { if (i1 < 0 || v > koyu[i1]) { i2 = i1; i1 = i; } else if (i2 < 0 || v > koyu[i2]) i2 = i; });
    if (koyu[i1] < esik) return -1;                                   // boş
    if (i2 >= 0 && koyu[i2] >= esik && koyu[i1] - koyu[i2] < 0.16) return -2; // çift işaret
    return i1;
  }

  // ---------- Bir yüzü oku ----------
  function oku(g, w, h, L) {
    const s = sayfaBul(g, w, h, L);
    if (!s) return null;
    const sayfa = L[s.yuz], B = sayfa.bub, o = s.o;
    const ham = {};
    for (const key in B) { const [x, y, d] = B[key]; const v = o.koyuluk(x, y, d / 2); if (v == null) return null; ham[key] = v; }
    const tum = Object.values(ham).sort((a, b) => a - b);
    const taban = tum[Math.floor(tum.length * 0.25)];
    const esik = Math.min(0.62, Math.max(0.34, taban + 0.2));
    const sonuc = { yuz: s.yuz, kose: s.kose, H: s.H, esik, taban, ham };
    const grup = (onek, adet, sec) => Array.from({ length: adet }, (_, i) => karar(sec.map(c => ham[`${onek}-${i}-${c}`]), esik));
    if (s.yuz === 0) {
      sonuc.mc = grup('mc', 16, ['A', 'B', 'C', 'D']);
      const hane = B['kno-0-0'] ? grup('kno', 3, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) : [];
      sonuc.kursHane = hane;
      let k = '', bas = true, gecersiz = false;
      for (const v of hane) {
        if (v === -1 && bas) continue;
        bas = false;
        if (v < 0) gecersiz = true; else k += v;
      }
      sonuc.kursNo = gecersiz || !k ? '' : String(parseInt(k, 10));
    } else {
      sonuc.b2 = grup('b2', 12, [0, 1]); sonuc.b3 = grup('b3', 12, [0, 1]); sonuc.b4 = grup('b4', 12, [0, 1]);
    }
    return sonuc;
  }

  // ---------- Puanla ----------
  function puanla(okuma, anahtar) {
    const harf = 'ABCD';
    if (okuma.yuz === 0) {
      let dogru = 0, yanlis = 0, bos = 0;
      const durum = okuma.mc.map((v, i) => {
        const dc = harf.indexOf(anahtar.mc[i]);
        if (v === -1) { bos++; return 'bos'; }
        if (v === dc) { dogru++; return 'dogru'; }
        yanlis++; return v === -2 ? 'cift' : 'yanlis';
      });
      return { dogru, yanlis, bos, puan: dogru * 4, durum, cevap: okuma.mc.map(v => v >= 0 ? harf[v] : v === -2 ? '*' : '') };
    }
    const bol = {}, durum = {}; let puan = 0;
    for (const b of ['b2', 'b3', 'b4']) {
      durum[b] = okuma[b].map((v, i) => v === -1 ? 'bos' : v === anahtar[b][i] ? 'dogru' : v === -2 ? 'cift' : 'yanlis');
      bol[b] = durum[b].filter(x => x === 'dogru').length; puan += bol[b];
    }
    return { ...bol, puan, durum, cevap: { b2: okuma.b2, b3: okuma.b3, b4: okuma.b4 } };
  }

  // ---------- Bölgeyi düzleştirip kes (isim alanı için) ----------
  function bolgeKes(rgba, w, h, H, rect, outW) {
    const [rx, ry, rw, rh] = rect, outH = Math.round(outW * rh / rw);
    const out = new Uint8ClampedArray(outW * outH * 4);
    for (let y = 0; y < outH; y++) for (let x = 0; x < outW; x++) {
      const [ix, iy] = yansit(H, rx + (x + 0.5) / outW * rw, ry + (y + 0.5) / outH * rh);
      const xi = Math.min(w - 1, Math.max(0, Math.round(ix))), yi = Math.min(h - 1, Math.max(0, Math.round(iy)));
      const s = (yi * w + xi) * 4, d = (y * outW + x) * 4;
      out[d] = rgba[s]; out[d + 1] = rgba[s + 1]; out[d + 2] = rgba[s + 2]; out[d + 3] = 255;
    }
    return { data: out, width: outW, height: outH };
  }

  const api = { griYap, oku, puanla, yansit, bolgeKes };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else kok.OptikMotor = api;
})(typeof window !== 'undefined' ? window : this);

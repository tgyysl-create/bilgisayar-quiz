/* Optik okuma motoru (köşe işareti gerektirmez).
   Görüntüdeki optik daireleri bulur, kâğıt düzenine (mm) eşler, perspektifi çözer, işaretleri okur.
   Tarayıcıda window.OptikMotor, Node'da module.exports. */
(function (kok) {
  'use strict';

  function griYap(rgba, w, h) {
    const g = new Uint8Array(w * h);
    for (let i = 0, j = 0; i < g.length; i++, j += 4) g[i] = (rgba[j] * 77 + rgba[j + 1] * 150 + rgba[j + 2] * 29) >> 8;
    return g;
  }
  function kucult(g, w, h, hedefW) {
    const f = Math.max(1, Math.round(Math.max(w, h) / hedefW));
    const dw = Math.floor(w / f), dh = Math.floor(h / f), d = new Uint8Array(dw * dh), ff = f * f;
    for (let y = 0; y < dh; y++) for (let x = 0; x < dw; x++) {
      let s = 0;
      for (let yy = 0; yy < f; yy++) { const o = (y * f + yy) * w + x * f; for (let xx = 0; xx < f; xx++) s += g[o + xx]; }
      d[y * dw + x] = s / ff;
    }
    return { d, dw, dh, f };
  }

  // ---------- Homografi ----------
  function coz(A, b) {
    const n = b.length;
    for (let c = 0; c < n; c++) {
      let p = c;
      for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      if (Math.abs(A[p][c]) < 1e-12) return null;
      [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const k = A[r][c] / A[c][c]; for (let cc = c; cc < n; cc++) A[r][cc] -= k * A[c][cc]; b[r] -= k * b[c]; }
    }
    return b.map((v, i) => v / A[i][i]);
  }
  function normalize(P) {
    let mx = 0, my = 0; P.forEach(p => { mx += p[0]; my += p[1]; }); mx /= P.length; my /= P.length;
    let s = 0; P.forEach(p => { s += Math.hypot(p[0] - mx, p[1] - my); }); s = (s / P.length) / Math.SQRT2 || 1;
    return { mx, my, s, P: P.map(p => [(p[0] - mx) / s, (p[1] - my) / s]) };
  }
  // en küçük kareler homografi (kaynak -> hedef), n >= 4
  function homografiLS(kaynak, hedef) {
    const a = normalize(kaynak), b = normalize(hedef);
    const M = Array.from({ length: 8 }, () => new Float64Array(8)), v = new Float64Array(8);
    const ekle = (row, rhs) => { for (let i = 0; i < 8; i++) { v[i] += row[i] * rhs; for (let j = 0; j < 8; j++) M[i][j] += row[i] * row[j]; } };
    for (let i = 0; i < a.P.length; i++) {
      const [x, y] = a.P[i], [u, w] = b.P[i];
      ekle([x, y, 1, 0, 0, 0, -u * x, -u * y], u);
      ekle([0, 0, 0, x, y, 1, -w * x, -w * y], w);
    }
    const h = coz(M.map(r => Array.from(r)), Array.from(v));
    if (!h) return null;
    const Hn = [[h[0], h[1], h[2]], [h[3], h[4], h[5]], [h[6], h[7], 1]];
    const Ta = [[1 / a.s, 0, -a.mx / a.s], [0, 1 / a.s, -a.my / a.s], [0, 0, 1]];
    const Tbi = [[b.s, 0, b.mx], [0, b.s, b.my], [0, 0, 1]];
    const mul = (X, Y) => X.map(r => Y[0].map((_, j) => r[0] * Y[0][j] + r[1] * Y[1][j] + r[2] * Y[2][j]));
    const H = mul(Tbi, mul(Hn, Ta)), z = H[2][2];
    return [H[0][0] / z, H[0][1] / z, H[0][2] / z, H[1][0] / z, H[1][1] / z, H[1][2] / z, H[2][0] / z, H[2][1] / z, 1];
  }
  function yansit(H, x, y) {
    const z = H[6] * x + H[7] * y + H[8];
    return [(H[0] * x + H[1] * y + H[2]) / z, (H[3] * x + H[4] * y + H[5]) / z];
  }

  // ---------- Daire adaylarını bul ----------
  // küçük görüntüyü 2 kat büyüt (düşük çözünürlüklü kamerada daireler birbirine karışmasın)
  function buyut2(g, w, h) {
    const W = w * 2, H = h * 2, d = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) {
      const fy = Math.min(h - 1.001, Math.max(0, (y - 0.5) / 2)), y0 = Math.floor(fy), ty = fy - y0;
      for (let x = 0; x < W; x++) {
        const fx = Math.min(w - 1.001, Math.max(0, (x - 0.5) / 2)), x0 = Math.floor(fx), tx = fx - x0, i = y0 * w + x0;
        d[y * W + x] = (g[i] * (1 - tx) + g[i + 1] * tx) * (1 - ty) + (g[i + w] * (1 - tx) + g[i + w + 1] * tx) * ty;
      }
    }
    return d;
  }
  function daireler(g, w, h) {
    const P = daireler0(g, w, h, 1500);
    const orta = P.length ? P.map(p => p.s).sort((a, b) => a - b)[P.length >> 1] : 0;
    // daireler çok küçük görünüyorsa (uzaktan / düşük çözünürlük) bir de 2 kat büyütüp dene
    if ((P.length < 20 || orta < 22) && Math.max(w, h) <= 2000) {
      const P2 = daireler0(buyut2(g, w, h), w * 2, h * 2, 4000);
      if (P2.length >= 20) return P2.map(p => ({ x: p.x / 2, y: p.y / 2, s: p.s / 2 }));
    }
    return P;
  }
  function daireler0(g, w, h, hedef) {
    const k = kucult(g, w, h, hedef), { d, dw, dh } = k;
    const W = dw + 1, I = new Float64Array(W * (dh + 1));
    for (let y = 0; y < dh; y++) { let s = 0; for (let x = 0; x < dw; x++) { s += d[y * dw + x]; I[(y + 1) * W + x + 1] = I[y * W + x + 1] + s; } }
    const r = Math.max(6, Math.round(Math.max(dw, dh) / 45));
    const koyu = new Uint8Array(dw * dh);
    for (let y = 0; y < dh; y++) {
      const y0 = Math.max(0, y - r), y1 = Math.min(dh, y + r + 1);
      for (let x = 0; x < dw; x++) {
        const x0 = Math.max(0, x - r), x1 = Math.min(dw, x + r + 1);
        const ort = (I[y1 * W + x1] - I[y0 * W + x1] - I[y1 * W + x0] + I[y0 * W + x0]) / ((x1 - x0) * (y1 - y0));
        koyu[y * dw + x] = d[y * dw + x] < ort * 0.8 ? 1 : 0;
      }
    }
    const etiket = new Int32Array(dw * dh), yigin = new Int32Array(dw * dh), out = [];
    const minS = Math.max(6, Math.max(dw, dh) * 0.006), maxS = Math.max(dw, dh) * 0.12;
    let no = 0;
    for (let i = 0; i < koyu.length; i++) {
      if (!koyu[i] || etiket[i]) continue;
      no++; let n = 0, top = 0, x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
      yigin[top++] = i; etiket[i] = no;
      while (top) {
        const p = yigin[--top], px = p % dw, py = (p - px) / dw; n++;
        if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
        if (px > 0 && koyu[p - 1] && !etiket[p - 1]) { etiket[p - 1] = no; yigin[top++] = p - 1; }
        if (px < dw - 1 && koyu[p + 1] && !etiket[p + 1]) { etiket[p + 1] = no; yigin[top++] = p + 1; }
        if (py > 0 && koyu[p - dw] && !etiket[p - dw]) { etiket[p - dw] = no; yigin[top++] = p - dw; }
        if (py < dh - 1 && koyu[p + dw] && !etiket[p + dw]) { etiket[p + dw] = no; yigin[top++] = p + dw; }
      }
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
      if (bw < minS || bh < minS || bw > maxS || bh > maxS) continue;
      const oran = bw / bh; if (oran < 0.7 || oran > 1.43) continue;
      const dol = n / (bw * bh);
      if (dol < 0.12 || dol > 0.95) continue;   // boş daire (çerçeve) ya da dolu daire
      out.push({ x: (x0 + x1 + 1) / 2 * k.f, y: (y0 + y1 + 1) / 2 * k.f, s: (bw + bh) / 2 * k.f });
    }
    if (out.length < 12) return [];
    // en kalabalık boyut grubu = optik daireler
    // en az 20 benzer boyutlu aday olan gruplardan EN BÜYÜĞÜ = optik daireler (yazı harfleri daha küçük)
    const sirali = out.slice().sort((a, b) => b.s - a.s);
    let en = null;
    for (const c of sirali) {
      let say = 0; for (const e of out) if (Math.abs(e.s - c.s) <= c.s * 0.15) say++;
      if (say >= 20) { en = c; break; }
    }
    if (!en) return [];
    const grup = out.filter(c => Math.abs(c.s - en.s) <= en.s * 0.22);
    const ort = grup.reduce((a, c) => a + c.s, 0) / grup.length;
    return out.filter(c => Math.abs(c.s - ort) <= ort * 0.22);
  }

  // ---------- Düzen ile eşleştir (kaba hizalama + yinelemeli en yakın nokta) ----------
  function enYakin(P, x, y) {
    let bi = -1, bd = 1e18;
    for (let i = 0; i < P.length; i++) { const dx = P[i].x - x, dy = P[i].y - y, dd = dx * dx + dy * dy; if (dd < bd) { bd = dd; bi = i; } }
    return [bi, Math.sqrt(bd)];
  }
  function medyan(a) { if (!a.length) return 0; const b = a.slice().sort((p, q) => p - q); return b[Math.floor(b.length / 2)]; }

  function kumele(P, esik) {
    const kume = new Int32Array(P.length).fill(-1); let kno = 0;
    for (let i = 0; i < P.length; i++) {
      if (kume[i] >= 0) continue;
      const yig = [i]; kume[i] = kno;
      while (yig.length) { const a = yig.pop(); for (let j = 0; j < P.length; j++) if (kume[j] < 0 && Math.hypot(P[j].x - P[a].x, P[j].y - P[a].y) < esik) { kume[j] = kno; yig.push(j); } }
      kno++;
    }
    return Array.from({ length: kno }, (_, k) => P.filter((_, i) => kume[i] === k));
  }
  // her kümenin 4 uç noktası (sol-üst, sağ-üst, sağ-alt, sol-alt)
  function uclar(K) {
    const sec = f => K.reduce((a, b) => f(b) > f(a) ? b : a);
    return [sec(p => -(p.x + p.y)), sec(p => p.x - p.y), sec(p => p.x + p.y), sec(p => p.y - p.x)];
  }
  // Kâğıttaki daire kümeleri (ör. arka yüzdeki 3 tablo) görüntüdeki kümelerle aynı sayıdaysa, köşelerinden perspektifli başlangıç kur
  function kumeBaslangic(P, Lp, gruplar, sp) {
    const Lpts = Lp.map(p => ({ x: p[0], y: p[1] }));
    const nnL = medyan(Lpts.map((p, i) => Math.min(...Lpts.filter((_, j) => j !== i).map(q => Math.hypot(q.x - p.x, q.y - p.y)))));
    const LK = kumele(Lpts, nnL * 2.4).filter(k => k.length >= 4).sort((a, b) => a.reduce((s, p) => s + p.x, 0) / a.length - b.reduce((s, p) => s + p.x, 0) / b.length);
    const GK = gruplar.filter(k => k.length >= 4).slice(0, LK.length);
    if (LK.length < 1 || GK.length !== LK.length) return null;
    GK.sort((a, b) => a.reduce((s, p) => s + p.x, 0) / a.length - b.reduce((s, p) => s + p.x, 0) / b.length);
    const src = [], dst = [];
    for (let i = 0; i < LK.length; i++) {
      if (GK[i].length < LK[i].length * 0.6) return null;
      uclar(LK[i]).forEach(p => src.push([p.x, p.y])); uclar(GK[i]).forEach(p => dst.push([p.x, p.y]));
    }
    const H = homografiLS(src, dst);
    return H ? icp(H, P, Lp, sp) : null;
  }
  // Yakın adayları kümele; en büyük kümelerden başlayarak birkaç başlangıç dene, en iyi oturanı seç.
  function eslestir(P, B) {
    const Lp = Object.values(B);
    if (P.length < Lp.length * 0.5) return null;
    const nn = P.map((p, i) => { let bd = 1e18; P.forEach((q, j) => { if (i !== j) bd = Math.min(bd, (q.x - p.x) ** 2 + (q.y - p.y) ** 2); }); return Math.sqrt(bd); });
    const sp = medyan(nn), kume = new Int32Array(P.length).fill(-1);
    let kno = 0;
    for (let i = 0; i < P.length; i++) {
      if (kume[i] >= 0) continue;
      const yig = [i]; kume[i] = kno;
      while (yig.length) { const a = yig.pop(); for (let j = 0; j < P.length; j++) if (kume[j] < 0 && Math.hypot(P[j].x - P[a].x, P[j].y - P[a].y) < sp * 2.4) { kume[j] = kno; yig.push(j); } }
      kno++;
    }
    const gruplar = Array.from({ length: kno }, (_, k) => P.filter((_, i) => kume[i] === k)).sort((a, b) => b.length - a.length);
    const adaylar = [kumeBaslangic(P, Lp, gruplar, sp)];
    for (let k = 1; k <= Math.min(4, gruplar.length); k++) {
      const alt = [].concat(...gruplar.slice(0, k));
      if (alt.length < Lp.length * 0.4) continue;
      adaylar.push(eslestirIc(alt, P, Lp));
    }
    // önce hatası küçük olanlar, sonra en çok daireyi eşleyen
    const gecerli = adaylar.filter(e => e && e.hata < 0.18);
    const havuz = gecerli.length ? gecerli : adaylar.filter(Boolean);
    return havuz.reduce((a, b) => (!a || b.oran > a.oran) ? b : a, null);
  }
  function eslestirIc(P0, P, Lp) {
    const nnP = P0.map((p, i) => { let bd = 1e18, v = null; P0.forEach((q, j) => { if (i !== j) { const dd = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (dd < bd) { bd = dd; v = [q.x - p.x, q.y - p.y]; } } }); return { d: Math.sqrt(bd), v }; });
    const spP = medyan(nnP.map(o => o.d));
    const P1 = P0.filter((p, i) => nnP[i].d < spP * 1.8), P2 = P;
    if (P1.length < 8) return null;
    const acilar = nnP.map(o => o.v && Math.atan2(o.v[1], o.v[0])).filter(a => a != null)
      .map(a => { let t = a; while (t > Math.PI / 2) t -= Math.PI; while (t < -Math.PI / 2) t += Math.PI; return t; })
      .filter(t => Math.abs(t) < Math.PI / 5);
    const th = acilar.length ? medyan(acilar) : 0, ct = Math.cos(th), st = Math.sin(th);
    let cx = 0, cy = 0; P1.forEach(p => { cx += p.x; cy += p.y; }); cx /= P1.length; cy /= P1.length;
    const don = P1.map(p => [ct * (p.x - cx) + st * (p.y - cy), -st * (p.x - cx) + ct * (p.y - cy)]);
    const qx = don.map(q => q[0]), qy = don.map(q => q[1]);
    const lx = Lp.map(p => p[0]), ly = Lp.map(p => p[1]);
    const Lminx = Math.min(...lx), Lmaxx = Math.max(...lx), Lminy = Math.min(...ly), Lmaxy = Math.max(...ly);
    const qminx = Math.min(...qx), qmaxx = Math.max(...qx), qminy = Math.min(...qy), qmaxy = Math.max(...qy);
    const sx = (qmaxx - qminx) / (Lmaxx - Lminx), sy = (qmaxy - qminy) / (Lmaxy - Lminy);
    if (!(sx > 0 && sy > 0) || sx / sy > 1.6 || sy / sx > 1.6) return null;
    const ilk = (x, y) => { const a = qminx + (x - Lminx) * sx, b = qminy + (y - Lminy) * sy; return [cx + ct * a - st * b, cy + st * a + ct * b]; };
    const kos = [[Lminx, Lminy], [Lmaxx, Lminy], [Lmaxx, Lmaxy], [Lminx, Lmaxy]];
    let H = homografiLS(kos, kos.map(([x, y]) => ilk(x, y)));
    if (!H) return null;
    return icp(H, P2, Lp, spP);
  }
  function icp(H, P2, Lp, spP) {
    for (let it = 0; it < 9; it++) {
      const yar = spP * (it < 2 ? 0.5 : it < 5 ? 0.38 : 0.3);
      const src = [], dst = [];
      Lp.forEach(p => { const [x, y] = yansit(H, p[0], p[1]); const [bi, bd] = enYakin(P2, x, y); if (bi >= 0 && bd < yar) { src.push([p[0], p[1]]); dst.push([P2[bi].x, P2[bi].y]); } });
      if (src.length < 8) return null;
      const Hn = homografiLS(src, dst); if (!Hn) return null; H = Hn;
    }
    const art = [];
    Lp.forEach(p => { const [x, y] = yansit(H, p[0], p[1]); const [, bd] = enYakin(P2, x, y); if (bd < spP * 0.3) art.push(bd); });
    return { H, oran: art.length / Lp.length, hata: medyan(art) / spP };
  }

  // ---------- Örnekleme ----------
  function ornekleyici(g, w, h, H) {
    const deger = (mx, my) => {
      const [x, y] = yansit(H, mx, my), xi = Math.round(x), yi = Math.round(y);
      if (xi < 0 || yi < 0 || xi >= w || yi >= h) return -1;
      return g[yi * w + xi];
    };
    // iç bölgenin ortancası / dış halka (kâğıt beyazı). Ortanca; daire içindeki harfi ve üstünden geçen ince çizgiyi yok sayar.
    function koyuluk(cx, cy, R) {
      const ic = [];
      for (const rr of [0, 0.2, 0.38, 0.55]) {
        const adim = rr === 0 ? 1 : Math.round(8 + rr * 24);
        for (let a = 0; a < adim; a++) { const t = a / adim * Math.PI * 2 + rr, v = deger(cx + Math.cos(t) * rr * R, cy + Math.sin(t) * rr * R); if (v < 0) return null; ic.push(v); }
      }
      const halka = [];
      for (let a = 0; a < 24; a++) { const t = a / 24 * Math.PI * 2, v = deger(cx + Math.cos(t) * 1.3 * R, cy + Math.sin(t) * 1.3 * R); if (v >= 0) halka.push(v); }
      if (halka.length < 10) return null;
      ic.sort((p, q) => p - q); halka.sort((p, q) => p - q);
      const beyaz = Math.max(40, halka[Math.floor(halka.length * 0.75)]);
      return Math.max(0, Math.min(1, 1 - ic[Math.floor(ic.length * 0.65)] / beyaz));
    }
    // daire çerçevesi gerçekten burada mı? (çizgi bandındaki en koyu nokta / dışarısı)
    function cerceve(cx, cy, R) {
      let top = 0, n = 0;
      const dis = [];
      for (let a = 0; a < 16; a++) { const t = a / 16 * Math.PI * 2, v = deger(cx + Math.cos(t) * 1.35 * R, cy + Math.sin(t) * 1.35 * R); if (v >= 0) dis.push(v); }
      if (dis.length < 8) return 0;
      dis.sort((p, q) => p - q);
      const beyaz = Math.max(40, dis[Math.floor(dis.length * 0.75)]);
      for (let a = 0; a < 16; a++) {
        const t = a / 16 * Math.PI * 2; let mn = 255;
        for (const rr of [0.8, 0.9, 1.0, 1.1]) { const v = deger(cx + Math.cos(t) * rr * R, cy + Math.sin(t) * rr * R); if (v >= 0 && v < mn) mn = v; }
        top += 1 - mn / beyaz; n++;
      }
      return top / n;
    }
    return { koyuluk, cerceve };
  }

  function karar(koyu, esik) {
    let i1 = -1, i2 = -1;
    koyu.forEach((v, i) => { if (i1 < 0 || v > koyu[i1]) { i2 = i1; i1 = i; } else if (i2 < 0 || v > koyu[i2]) i2 = i; });
    if (koyu[i1] < esik) return -1;
    if (i2 >= 0 && koyu[i2] >= esik && koyu[i1] - koyu[i2] < 0.18) return -2;
    return i1;
  }

  // ---------- Bir yüzü oku ----------
  // tercih: beklenen yüz (0 ön, 1 arka). Önce onu dener, olmazsa diğerini.
  function oku(g, w, h, L, tercih) {
    const P = daireler(g, w, h);
    if (P.length < 20) return null;
    const sira = (tercih === 1 ? [1, 0] : [0, 1]).filter(y => L[y] && Object.keys(L[y].bub).length);
    let iyi = null;
    for (const yuz of sira) {
      const e = eslestir(P, L[yuz].bub);
      if (e && e.oran >= 0.55 && e.hata < 0.18 && (!iyi || e.oran > iyi.e.oran)) { iyi = { yuz, e }; if (yuz === sira[0]) break; }
    }
    if (!iyi) return null;
    const { yuz, e } = iyi, B = L[yuz].bub, o = ornekleyici(g, w, h, e.H), ham = {};
    let cerceveVar = 0, toplam = 0;
    for (const key in B) {
      const [x, y, d] = B[key]; const v = o.koyuluk(x, y, d / 2); if (v == null) return null; ham[key] = v;
      toplam++; if (v > 0.35 || o.cerceve(x, y, d / 2) > 0.25) cerceveVar++;
    }
    // hizalama kaymışsa (ör. bir sütun yana) bazı dairelerin çerçevesi beklenen yerde olmaz: okumayı reddet
    if (cerceveVar / toplam < 0.97) return null;
    var cerceveOran = cerceveVar / toplam;
    const tum = Object.values(ham).sort((a, b) => a - b);
    const taban = tum[Math.floor(tum.length * 0.25)];
    const esik = Math.min(0.6, Math.max(0.3, taban + 0.22));
    const grup = (onek, adet, sec) => Array.from({ length: adet }, (_, i) => karar(sec.map(c => ham[`${onek}-${i}-${c}`]), esik));
    const xs = Object.values(B).map(b => b[0]), ys = Object.values(B).map(b => b[1]);
    const x0 = Math.min(...xs) - 5, x1 = Math.max(...xs) + 5, y0 = Math.min(...ys) - 5, y1 = Math.max(...ys) + 5;
    const sonuc = { yuz, H: e.H, esik, taban, ham, eslesme: e.oran, cerceve: cerceveOran, kose: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => yansit(e.H, x, y)) };
    if (yuz === 0) sonuc.mc = grup('mc', Object.keys(B).filter(k => k.startsWith('mc-')).length / 4, ['A', 'B', 'C', 'D']);
    else { sonuc.b2 = grup('b2', 12, [0, 1]); sonuc.b3 = grup('b3', 12, [0, 1]); sonuc.b4 = grup('b4', 12, [0, 1]); }
    return sonuc;
  }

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

  function bolgeKes(rgba, w, h, H, rect, outW) {
    const [rx, ry, rw, rh] = rect, outH = Math.round(outW * rh / rw), out = new Uint8ClampedArray(outW * outH * 4);
    for (let y = 0; y < outH; y++) for (let x = 0; x < outW; x++) {
      const [ix, iy] = yansit(H, rx + (x + 0.5) / outW * rw, ry + (y + 0.5) / outH * rh);
      const d = (y * outW + x) * 4;
      if (ix < 0 || iy < 0 || ix >= w || iy >= h) { out[d] = out[d + 1] = out[d + 2] = out[d + 3] = 255; continue; }
      const s = (Math.round(iy) * w + Math.round(ix)) * 4;
      out[d] = rgba[s]; out[d + 1] = rgba[s + 1]; out[d + 2] = rgba[s + 2]; out[d + 3] = 255;
    }
    return { data: out, width: outW, height: outH };
  }

  const api = { griYap, oku, puanla, yansit, bolgeKes, _daireler: daireler };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else kok.OptikMotor = api;
})(typeof window !== 'undefined' ? window : this);

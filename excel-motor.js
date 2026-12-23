/* Türkçe Excel formül motoru: ; ayırıcı, virgüllü ondalık, Türkçe fonksiyon adları. */
(function (G) {
'use strict';
class Hata { constructor(k) { this.k = k; } toString() { return this.k; } }
class Yazim extends Error {}
const H = { bol: '#SAYI/0!', ad: '#AD?', deger: '#DEĞER!', basv: '#BAŞV!', dongu: '#DÖNGÜ!' };
const buyut = s => s.toLocaleUpperCase('tr');
// Telefon klavyesinde MIN / MİN farkı sorun çıkarmasın
const anahtar = s => buyut(s).replace(/İ/g, 'I');
const kucult = s => String(s).toLocaleLowerCase('tr');
const sutunNo = h => { let n = 0; for (const c of h) n = n * 26 + c.charCodeAt(0) - 64; return n - 1; };
const sutunAd = n => { let s = ''; for (n++; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };
const coz = a => { const m = /^\$?([A-Z]{1,2})\$?(\d{1,3})$/.exec(a); return m && { c: sutunNo(m[1]), r: +m[2] }; };
const adres = (c, r) => sutunAd(c) + r;
function aralik(t) {
  const [a, b] = t.replace(/\$/g, '').split(':').map(coz), e = b || a, l = [];
  for (let r = Math.min(a.r, e.r); r <= Math.max(a.r, e.r); r++)
    for (let c = Math.min(a.c, e.c); c <= Math.max(a.c, e.c); c++) l.push(adres(c, r));
  return l;
}
const temizle = s => s.replace(/[“”„‟″]/g, '"').replace(/[≥]/g, '>=').replace(/[≤]/g, '<=').replace(/≠/g, '<>').replace(/\u00a0/g, ' ');

function parcala(s) {
  const out = []; let i = 0;
  while (i < s.length) {
    const q = s.slice(i); let m;
    if ((m = /^\s+/.exec(q))) { i += m[0].length; continue; }
    if (q[0] === '"') {
      m = /^"((?:[^"]|"")*)"/.exec(q);
      if (!m) throw new Yazim('Açılan çift tırnak kapanmamış. Metnin iki yanına da " koy.');
      out.push({ t: 's', v: m[1].replace(/""/g, '"'), i, n: m[0].length });
    } else if ((m = /^\d+\.\d+/.exec(q))) throw new Yazim('Ondalık sayıyı virgülle yaz: ' + m[0].replace('.', ','));
    else if ((m = /^\d+(?:,\d+)?/.exec(q))) out.push({ t: 'n', v: parseFloat(m[0].replace(',', '.')), i, n: m[0].length });
    else if ((m = /^\$?[A-Za-z]{1,2}\$?\d{1,3}(?![\wÇĞİÖŞÜçğıöşü(])/.exec(q))) out.push({ t: 'r', v: m[0].toUpperCase(), i, n: m[0].length });
    else if ((m = /^[A-Za-zÇĞİÖŞÜçğıöşü_][\wÇĞİÖŞÜçğıöşü.]*/.exec(q))) out.push({ t: 'a', v: m[0], i, n: m[0].length });
    else if ((m = /^(=>|=<|><)/.exec(q))) throw new Yazim('İşaretin sırası ters: ' + ({ '=>': '>=', '=<': '<=', '><': '<>' })[m[0]] + ' olmalı.');
    else if ((m = /^(<=|>=|<>|[-+*\/^&=<>();:%])/.exec(q))) out.push({ t: m[0], i, n: m[0].length });
    else if (q[0] === ',') throw new Yazim('Bölümleri virgülle değil noktalı virgülle ( ; ) ayır.');
    else if (q[0] === "'" || q[0] === '‘' || q[0] === '’') throw new Yazim('Tek tırnak değil çift tırnak ( " ) kullan.');
    else throw new Yazim('Burada kullanılamayan bir işaret var: ' + q[0]);
    i += m ? m[0].length : 0;
  }
  return out;
}
function agac(metin) {
  const p = parcala(metin); let k = 0;
  const bak = () => p[k] && p[k].t, al = () => p[k++];
  const ONC = [['=', '<>', '<', '>', '<=', '>='], ['&'], ['+', '-'], ['*', '/'], ['^']];
  function ikili(d) {
    if (d === ONC.length) return tekli();
    let sol = ikili(d + 1);
    while (ONC[d].includes(bak())) { const o = al().t; sol = { o, a: sol, b: ikili(d + 1) }; }
    return sol;
  }
  function tekli() {
    if (bak() === '-' || bak() === '+') { const o = al().t; return { o: 'u' + o, a: tekli() }; }
    let x = temel();
    while (bak() === '%') { al(); x = { o: '%', a: x }; }
    return x;
  }
  function temel() {
    const x = al();
    if (!x) throw new Yazim('Formül yarım kalmış, devamını yaz.');
    if (x.t === 'n' || x.t === 's') return { v: x.v };
    if (x.t === 'r') {
      if (bak() === ':') { al(); const y = al(); if (!y || y.t !== 'r') throw new Yazim('İki noktadan sonra aralığın son hücresini yaz. Örnek: B2:B6'); return { ar: x.v + ':' + y.v }; }
      return { h: x.v };
    }
    if (x.t === '(') { const y = ikili(0); if (bak() !== ')') throw new Yazim('Parantez kapanmamış.'); al(); return y; }
    if (x.t === 'a') {
      if (bak() === '(') {
        al(); const arg = [];
        if (bak() === ')') { al(); return { f: x.v, arg }; }
        for (;;) {
          arg.push(bak() === ';' || bak() === ')' ? { bos: 1 } : ikili(0));
          if (bak() === ';') { al(); continue; }
          if (bak() === ')') { al(); break; }
          throw new Yazim(p[k] ? 'Bölümlerin arasına noktalı virgül ( ; ) koymayı unutmuş olabilirsin.' : 'Parantez kapanmamış.');
        }
        return { f: x.v, arg };
      }
      const b = anahtar(x.v);
      if (b === 'DOĞRU') return { v: true };
      if (b === 'YANLIŞ') return { v: false };
      return { yok: x.v };
    }
    if (x.t === ';') throw new Yazim('Noktalı virgül fazla ya da yanlış yerde.');
    if (x.t === ')') throw new Yazim('Parantez fazla ya da içi boş.');
    throw new Yazim('“' + x.t + '” işaretinden önce bir şey eksik.');
  }
  if (!p.length) throw new Yazim('Eşittir işaretinden sonra formülü yaz.');
  const s = ikili(0);
  if (k < p.length) throw new Yazim(p[k].t === ')' ? 'Parantez fazla.' : 'Formülün sonunda fazladan bir şey var. ; ve " işaretlerini kontrol et.');
  return s;
}

const sayi = v => {
  if (v instanceof Hata) throw v;
  if (v === null || v === '' && false) return 0;
  if (typeof v === 'boolean') return v ? 1 : 0;
  if (typeof v === 'number') return v;
  const t = String(v).trim();
  if (/^-?\d+(,\d+)?$/.test(t)) return parseFloat(t.replace(',', '.'));
  throw new Hata(H.deger);
};
const mantik = v => { if (v instanceof Hata) throw v; if (typeof v === 'string') throw new Hata(H.deger); return !!v; };
const metin = v => v === null ? '' : typeof v === 'boolean' ? (v ? 'DOĞRU' : 'YANLIŞ') : typeof v === 'number' ? String(+v.toPrecision(12)).replace('.', ',') : String(v);
function kiyas(a, b) {
  if (a === null) a = typeof b === 'string' ? '' : typeof b === 'boolean' ? false : 0;
  if (b === null) b = typeof a === 'string' ? '' : typeof a === 'boolean' ? false : 0;
  const tip = v => typeof v === 'number' ? 0 : typeof v === 'string' ? 1 : 2;
  if (tip(a) !== tip(b)) return tip(a) - tip(b);
  if (typeof a === 'string') return kucult(a).localeCompare(kucult(b), 'tr');
  return a - b;
}
function olcut(k) {
  if (k instanceof Hata) throw k;
  let o = '=', d = k;
  if (typeof k === 'string') { const m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(k); o = m[1] || '='; d = m[2]; if (/^\s*-?\d+(,\d+)?\s*$/.test(d)) d = parseFloat(d.replace(',', '.')); }
  if (typeof d === 'number') return v => typeof v !== 'number' ? o === '<>' : ({ '=': v === d, '<>': v !== d, '<': v < d, '>': v > d, '<=': v <= d, '>=': v >= d })[o];
  d = metin(d);
  const re = new RegExp('^' + kucult(d).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');
  return v => { const e = typeof v === 'string' && re.test(kucult(v)); return o === '=' ? e : o === '<>' ? !e : typeof v === 'string' && ({ '<': kiyas(v, d) < 0, '>': kiyas(v, d) > 0, '<=': kiyas(v, d) <= 0, '>=': kiyas(v, d) >= 0 })[o]; };
}

function sayfa(hucre) { // hucre: {A1: ham metin}
  const hafiza = {}, yolda = new Set();
  function deger(a) {
    if (a in hafiza) return hafiza[a];
    if (yolda.has(a)) return new Hata(H.dongu);
    yolda.add(a);
    let v;
    const h = hucre[a];
    if (h === undefined || h === '') v = null;
    else if (typeof h === 'number') v = h;
    else if (h[0] === '=') { try { v = hesap(agac(temizle(h).slice(1))); if (v && v.dizi) v = v.dizi.length === 1 ? v.dizi[0] : new Hata(H.deger); if (v === null) v = 0; } catch (e) { v = e instanceof Hata ? e : new Hata(e instanceof Yazim ? H.ad : H.deger); } }
    else v = /^-?\d+(,\d+)?$/.test(h.trim()) ? parseFloat(h.trim().replace(',', '.')) : h;
    yolda.delete(a);
    return (hafiza[a] = v);
  }
  const tek = n => { let v = hesap(n); if (v && v.dizi) { if (v.dizi.length !== 1) throw new Hata(H.deger); v = v.dizi[0]; } if (v instanceof Hata) throw v; return v; };
  const sayilar = arg => { const l = []; for (const n of arg) { const v = hesap(n); if (v && v.dizi) { for (const x of v.dizi) { if (x instanceof Hata) throw x; if (typeof x === 'number') l.push(x); } } else if (n.h) { if (v instanceof Hata) throw v; if (typeof v === 'number') l.push(v); } else if (!n.bos) l.push(sayi(v)); } return l; };
  const mantiklar = arg => { const l = []; for (const n of arg) { const v = hesap(n); if (v && v.dizi) v.dizi.forEach(x => { if (x !== null && typeof x !== 'string') l.push(mantik(x)); }); else l.push(mantik(v)); } if (!l.length) throw new Hata(H.deger); return l; };
  const dizi = n => { const v = hesap(n); return v && v.dizi ? v.dizi : [v]; };
  const topla = l => l.reduce((a, b) => a + b, 0);
  const kosullu = a => { const f = olcut(tek(a[1])), k = dizi(a[0]), t = a[2] ? dizi(a[2]) : k; return t.filter((x, i) => i < k.length && f(k[i]) && typeof x === 'number'); };
  const F = {
    'TOPLA': a => topla(sayilar(a)),
    'ORTALAMA': a => { const l = sayilar(a); if (!l.length) throw new Hata(H.bol); return topla(l) / l.length; },
    'MAK': a => { const l = sayilar(a); return l.length ? Math.max(...l) : 0; },
    'MIN': a => { const l = sayilar(a); return l.length ? Math.min(...l) : 0; },
    'EĞER': a => { arg(a, 2, 3); return mantik(tek(a[0])) ? (a[1].bos ? 0 : tek(a[1])) : a[2] ? (a[2].bos ? 0 : tek(a[2])) : false; },
    'VE': a => mantiklar(a).every(Boolean),
    'YADA': a => mantiklar(a).some(Boolean),
    'DEĞIL': a => { arg(a, 1, 1); return !mantik(tek(a[0])); },
    'EĞERSAY': a => { arg(a, 2, 2); return dizi(a[0]).filter(olcut(tek(a[1]))).length; },
    'ETOPLA': a => { arg(a, 2, 3); return topla(kosullu(a)); },
    'EĞERORTALAMA': a => { arg(a, 2, 3); const l = kosullu(a); if (!l.length) throw new Hata(H.bol); return topla(l) / l.length; },
    'BAĞ_DEĞ_SAY': a => sayilar(a).length,
    'BAĞ_DEĞ_DOLU_SAY': a => a.reduce((n, x) => n + dizi(x).filter(v => v !== null).length, 0),
    'ÇARPIM': a => sayilar(a).reduce((x, y) => x * y, 1),
    'YUVARLA': a => { arg(a, 2, 2); const x = tek(a[0]), k = 10 ** sayi(tek(a[1])); return Math.sign(sayi(x)) * Math.round(Math.abs(sayi(x)) * k + 1e-9) / k; }
  };
  const arg = (a, en, cok) => { if (a.length < en || a.length > cok) throw new Hata(H.deger); };
  function hesap(n) {
    if ('v' in n) return n.v;
    if (n.bos) return null;
    if (n.yok) throw new Hata(H.ad);
    if (n.h) { const v = deger(n.h.replace(/\$/g, '')); return v; }
    if (n.ar) return { dizi: aralik(n.ar).map(deger) };
    if (n.f) { const f = F[anahtar(n.f)]; if (!f) throw new Hata(H.ad); return f(n.arg); }
    const a = tek(n.a);
    if (n.o === 'u-') return -sayi(a);
    if (n.o === 'u+') return a;
    if (n.o === '%') return sayi(a) / 100;
    const b = tek(n.b);
    switch (n.o) {
      case '+': return sayi(a) + sayi(b);
      case '-': return sayi(a) - sayi(b);
      case '*': return sayi(a) * sayi(b);
      case '/': { const y = sayi(b); if (!y) throw new Hata(H.bol); return sayi(a) / y; }
      case '^': return sayi(a) ** sayi(b);
      case '&': return metin(a) + metin(b);
    }
    const c = kiyas(a, b);
    return ({ '=': c === 0, '<>': c !== 0, '<': c < 0, '>': c > 0, '<=': c <= 0, '>=': c >= 0 })[n.o];
  }
  return deger;
}
const BILINEN = ['TOPLA', 'ORTALAMA', 'MAK', 'MİN', 'EĞER', 'VE', 'YADA', 'DEĞİL', 'EĞERSAY', 'ETOPLA', 'EĞERORTALAMA', 'BAĞ_DEĞ_SAY', 'BAĞ_DEĞ_DOLU_SAY', 'ÇARPIM', 'YUVARLA'];
const INGILIZCE = { SUM: 'TOPLA', AVERAGE: 'ORTALAMA', MAX: 'MAK', IF: 'EĞER', AND: 'VE', OR: 'YADA', COUNTIF: 'EĞERSAY', SUMIF: 'ETOPLA', NOT: 'DEĞİL', COUNT: 'BAĞ_DEĞ_SAY', ROUND: 'YUVARLA' };
const sade = s => anahtar(s).replace(/Ğ/g, 'G').replace(/Ş/g, 'S').replace(/Ü/g, 'U').replace(/Ö/g, 'O').replace(/Ç/g, 'C');
// Kaydetmeden önce: tırnakları düzelt, eksik parantezi kapat, fonksiyon adlarını büyüt. Yazım hatasında Yazim fırlatır.
function duzelt(ham) {
  let s = temizle(ham).trim();
  if (s[0] !== '=') return s;
  const p = parcala(s.slice(1));
  const fark = p.filter(x => x.t === '(').length - p.filter(x => x.t === ')').length;
  if (fark > 0) s += ')'.repeat(fark);
  agac(s.slice(1));
  let out = '=', son = 0; const g = s.slice(1);
  p.forEach((x, k) => {
    if (x.t !== 'a' && x.t !== 'r') return;
    let y = x.v;
    if (x.t === 'a') y = p[k + 1] && p[k + 1].t === '(' ? (BILINEN.find(b => anahtar(b) === anahtar(x.v)) || buyut(x.v)) : x.v;
    out += g.slice(son, x.i) + y; son = x.i + x.n;
  });
  return out + g.slice(son);
}
function fonksiyonlar(f) { try { const p = parcala(temizle(f).slice(1)); return p.filter((x, k) => x.t === 'a' && p[k + 1] && p[k + 1].t === '(').map(x => anahtar(x.v)); } catch (e) { return []; } }
function adIpucu(f) {
  let p; try { p = parcala(temizle(f).slice(1)); } catch (e) { return ''; }
  for (let k = 0; k < p.length; k++) if (p[k].t === 'a') {
    const a = p[k].v, fn = p[k + 1] && p[k + 1].t === '(';
    if (!fn) { if (!/^(DOĞRU|YANLIŞ)$/.test(anahtar(a))) return '“' + a + '” bir metinse çift tırnak içine yaz: "' + a + '"'; continue; }
    if (BILINEN.some(b => anahtar(b) === anahtar(a))) continue;
    const y = BILINEN.find(b => sade(b) === sade(a)) || INGILIZCE[buyut(a)] || INGILIZCE[a.toUpperCase()];
    return y ? 'Türkçe Excel’de bu formülün adı ' + y + '.' : '“' + a + '” diye bir formül yok, yazımını kontrol et.';
  }
  return '';
}
function baslar(f) { // formüldeki hücre başvuruları (renklendirme için), yarım formülde de çalışır
  const l = [], s = temizle(f).replace(/"[^"]*("|$)/g, x => ' '.repeat(x.length)), re = /\$?[A-Za-z]{1,2}\$?\d{1,3}(?:\s*:\s*\$?[A-Za-z]{1,2}\$?\d{1,3})?(?![\wÇĞİÖŞÜçğıöşü(])/g; let m;
  while ((m = re.exec(s))) { if (m.index && /[\wÇĞİÖŞÜçğıöşü$]/.test(s[m.index - 1])) continue; l.push({ t: m[0].replace(/\s/g, '').toUpperCase(), i: m.index, n: m[0].length }); }
  return l;
}
function kaydir(f, dc, dr) {
  if (typeof f !== 'string' || f[0] !== '=') return f;
  return f.split(/("(?:[^"]|"")*")/).map((s, i) => i % 2 ? s : s.replace(/(^|[^\wÇĞİÖŞÜçğıöşü$])(\$?)([A-Z]{1,2})(\$?)(\d{1,3})(?![\wÇĞİÖŞÜçğıöşü(])/g, (m, o, d1, c, d2, r) => {
    const C = d1 ? sutunNo(c) : sutunNo(c) + dc, R = d2 ? +r : +r + dr;
    return o + (C < 0 || R < 1 ? '#BAŞV!' : d1 + sutunAd(C) + d2 + R);
  })).join('');
}
const goster = v => v === null ? '' : v instanceof Hata ? v.k : typeof v === 'number' ? (Math.round((v + Number.EPSILON) * 100) / 100).toString().replace('.', ',') : metin(v);

/* ---- görev kontrolü ---- */
function ilk(g) { const h = {}; g.satir.forEach((s, r) => s.forEach((v, c) => { if (v !== '') h[adres(c, r + 1)] = v; })); return h; }
function hedefler(a) { return aralik(a.h); }
function cevaplar(a) { const l = hedefler(a), b = coz(l[0]), o = {}; l.forEach(x => { const y = coz(x); o[x] = kaydir(a.f, y.c - b.c, y.r - b.r); }); return o; }
function esit(a, b) { if (a instanceof Hata || b instanceof Hata) return false; if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 1e-6; return typeof a === typeof b && (typeof a === 'string' ? kucult(a.trim()) === kucult(b.trim()) : a === b); }
function kontrol(g, a, ogr) { // {d:'bos'|'yanlis'|'kismi'|'tamam', m}
  const hedef = hedefler(a), dolu = hedef.filter(x => ogr[x] !== undefined && ogr[x] !== '');
  if (!dolu.length) return { d: 'bos' };
  const T = ilk(g), butun = {}; g.adim.forEach(x => Object.assign(butun, cevaplar(x)));
  const ref = Object.assign({}, T, butun), ben = Object.assign({}, ogr, T);
  g.adim.forEach(x => { if (x !== a) Object.assign(ben, cevaplar(x)); });
  hedef.forEach(x => { ben[x] = ogr[x]; });
  const R = sayfa(ref), B = sayfa(ben), y = (m, h) => ({ d: 'yanlis', m, h });
  for (const x of dolu) {
    const f = String(ogr[x]);
    if (f[0] !== '=') return y(x + ' hücresine sonucu elle yazmışsın. Formül = ile başlar, hesabı Excel yapsın.', x);
    const kul = fonksiyonlar(f), ist = (a.g || []).slice();
    for (const w of ist) { const say = ist.filter(z => z === w).length; if (kul.filter(z => z === anahtar(w)).length < say) { const ip = adIpucu(f); return y(ip || (say > 1 ? x + ' için iç içe ' + say + ' tane ' + w + ' gerekiyor.' : 'Bu adımda ' + w + ' formülünü kullan.'), x); } }
    const v = B(x), d = R(x);
    if (v instanceof Hata) return y(x + ' hatası ' + v.k + ': ' + ({ [H.ad]: adIpucu(f) || 'Formül adını ve tırnakları kontrol et.', [H.deger]: 'Yazı olan bir hücreyle hesap yapıyor ya da bölüm sayısı yanlış.', [H.bol]: 'Sıfıra ya da boş hücrelere bölüyor.', [H.dongu]: 'Formül kendi hücresini kullanıyor, başka hücre seç.' }[v.k] || 'Hücre adreslerini kontrol et.'), x);
    if (!esit(v, d)) {
      if (typeof d === 'number' && typeof v === 'string') return y(x + ' metin yazıyor, sayı olmalı. Sayıları tırnaksız yaz.', x);
      if (x !== hedef[0] && esit(B(hedef[0]), R(hedef[0]))) return y(hedef[0] + ' doğru ama ' + x + ' yanlış: “' + goster(v) + '” yerine “' + goster(d) + '” olmalı.' + (/\$/.test(a.f) ? ' Aralık kaymış, $ ile sabitle.' : ''), x);
      return y(x + ' şu an “' + goster(v) + '” gösteriyor, “' + goster(d) + '” olmalı.', x);
    }
  }
  // Aynı formül başka sayılarla da doğru mu? (elle yazılmış sonuçları ve sınır hatalarını yakalar)
  let tohum = 7; const rast = n => (tohum = (tohum * 16807) % 2147483647) % n;
  for (let t = 0; t < 25; t++) {
    const K = {};
    for (const k in T) { const c = k.replace(/\d+/, ''), p = (g.havuz || {})[c]; if (p && coz(k).r > 1 && !(k in butun) && typeof T[k] === typeof p[0] && T[k][0] !== '=') K[k] = p[rast(p.length)]; }
    const R2 = sayfa(Object.assign({}, ref, K)), B2 = sayfa(Object.assign({}, ben, K));
    for (const x of dolu) if (!esit(B2(x), R2(x))) return y('Bu tabloda doğru görünüyor ama sayılar değişince yanlış çıkıyor. Hücre adreslerini' + (/[<>]=/.test(a.f) ? ' ve >= / <= işaretini' : '') + ' kontrol et.', x);
  }
  if (dolu.length < hedef.length) return { d: 'kismi', m: dolu[0] + ' doğru. Şimdi formülü ' + hedef[hedef.length - 1] + ' hücresine kadar aşağı çek.' };
  return { d: 'tamam', m: 'Doğru!' };
}
G.XL = { Hata, Yazim, sayfa, duzelt, kaydir, goster, aralik, coz, adres, sutunAd, baslar, kontrol, ilk, hedefler, cevaplar };
})(globalThis);

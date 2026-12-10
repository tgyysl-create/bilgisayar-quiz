/**
 * Bilgisayar Quiz — Sonuç kaydedici (Google Apps Script)
 * Bu kodu sonuçların tutulacağı Google E-Tablo'da:
 * Uzantılar > Apps Script içine yapıştır. Kurulum için KURULUM.md'ye bak.
 */

// Öğretmen panelinde sonuçları görmek için gereken şifre. MUTLAKA DEĞİŞTİR.
const OGRETMEN_SIFRESI = 'degistir-1234';

const SAYFA = 'Sonuclar';
const BASLIK = ['Oturum', 'Ad Soyad', 'Sınav', 'Durum', 'Başlama', 'Bitiş', 'Süre (sn)',
  'Doğru', 'Yanlış', 'Boş', 'Puan', 'Sayfadan Çıkma', 'Cihaz', 'Cevaplar'];

function sayfa_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SAYFA);
  if (!sh) {
    sh = ss.insertSheet(SAYFA);
    sh.appendRow(BASLIK);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, BASLIK.length).setFontWeight('bold');
  }
  return sh;
}

// Öğrenci sayfası buraya iki kez yazar: "Başla"ya basınca ve "Bitir"e basınca.
function doPost(e) {
  const kilit = LockService.getScriptLock();
  kilit.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!d.oturum || !d.ad) return metin_('eksik');
    const sh = sayfa_();
    const simdi = new Date();
    const son = sh.getLastRow();
    const veriler = son > 1 ? sh.getRange(2, 1, son - 1, BASLIK.length).getValues() : [];
    const i = veriler.findIndex(r => r[0] === d.oturum);
    const eski = i >= 0 ? veriler[i] : null;

    // Bitirmiş bir kaydın üzerine tekrar "başladı" yazılmasın.
    if (eski && eski[3] === 'Bitirdi' && d.durum !== 'Bitirdi') return metin_('ok');

    // Başlama saati sunucuya ilk ulaştığı an kabul edilir (telefon saatine güvenilmez).
    const baslama = eski && eski[4] instanceof Date ? eski[4] : simdi;
    const bitti = d.durum === 'Bitirdi';
    const bitis = bitti ? (eski && eski[3] === 'Bitirdi' ? eski[5] : simdi) : '';
    let sure = '';
    if (bitti) {
      const sunucuSure = Math.round((bitis - baslama) / 1000);
      // Başlangıç kaydı internet yüzünden gelmediyse telefonun ölçtüğü süre kullanılır.
      sure = eski ? sunucuSure : Math.round((d.sureMs || 0) / 1000);
    }

    const satir = [d.oturum, String(d.ad).slice(0, 60), String(d.sinav || '').slice(0, 80),
      bitti ? 'Bitirdi' : 'Başladı', baslama, bitis, sure,
      bitti ? d.dogru : '', bitti ? d.yanlis : '', bitti ? d.bos : '', bitti ? d.puan : '',
      d.cikis || 0, String(d.cihaz || '').slice(0, 120),
      bitti ? JSON.stringify(d.cevaplar || []).slice(0, 45000) : ''];

    if (i >= 0) sh.getRange(i + 2, 1, 1, satir.length).setValues([satir]);
    else sh.appendRow(satir);
    return metin_('ok');
  } finally {
    kilit.releaseLock();
  }
}

// Öğretmen paneli sonuçları buradan okur (şifre ister).
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.sifre !== OGRETMEN_SIFRESI) return json_({ hata: 'Şifre yanlış' });
  const sh = sayfa_();
  const son = sh.getLastRow();
  const veriler = son > 1 ? sh.getRange(2, 1, son - 1, BASLIK.length).getValues() : [];
  const tarih = v => (v instanceof Date ? v.toISOString() : '');
  const kayitlar = veriler.map(r => ({
    oturum: r[0], ad: r[1], sinav: r[2], durum: r[3], baslama: tarih(r[4]), bitis: tarih(r[5]),
    sure: r[6], dogru: r[7], yanlis: r[8], bos: r[9], puan: r[10], cikis: r[11], cihaz: r[12],
    cevaplar: (() => { try { return JSON.parse(r[13] || '[]'); } catch (x) { return []; } })()
  }));
  return json_({ kayitlar: kayitlar, zaman: new Date().toISOString() });
}

function metin_(s) { return ContentService.createTextOutput(s); }
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

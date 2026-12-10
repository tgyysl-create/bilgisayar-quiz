# Bilgisayar Quiz — Kurulum (yaklaşık 10 dakika, bir kez yapılır)

## Dosyalar
- `index.html` — öğrencilerin telefondan açacağı quiz sayfası
- `ogretmen.html` — senin sonuçları gördüğün panel (şifreli)
- `Kod.gs` — sonuçları Google E-Tablo'ya yazan kod

## 1. Sonuç tablosunu hazırla (Google E-Tablolar)
1. sheets.new adresinden boş bir Google E-Tablo aç, adını "Quiz Sonuçları" yap.
2. Menüden **Uzantılar > Apps Script**'e gir.
3. Oradaki kodu sil, `Kod.gs` içeriğini yapıştır.
4. `OGRETMEN_SIFRESI = 'degistir-1234'` satırındaki şifreyi kendine göre değiştir. Kaydet.

## 2. Kodu yayınla
1. Sağ üstte **Dağıt > Yeni dağıtım** → tür olarak **Web uygulaması** seç.
2. "Şu kullanıcı olarak çalıştır": **Ben**
3. "Erişimi olanlar": **Herkes** (öğrencilerin Google hesabı gerekmesin diye)
4. **Dağıt**'a bas, Google hesabına izin ver ("Gelişmiş > güvenli değil sayfasına git" çıkarsa kendi kodun olduğu için devam edebilirsin).
5. Verilen **Web uygulaması URL'sini** kopyala (`https://script.google.com/macros/s/.../exec`).

## 3. Adresi iki dosyaya yapıştır
`index.html` ve `ogretmen.html` içinde `BURAYA_APPS_SCRIPT_ADRESINI_YAPISTIR` yazan yere bu URL'yi yapıştır.

## 4. Sayfayı internete koy (GitHub Pages, ücretsiz)
1. GitHub'da yeni bir depo aç (ör. `bilgisayar-quiz`, Public).
2. `index.html` ve `ogretmen.html` dosyalarını yükle. (`Kod.gs`'yi yükleme.)
3. Depo **Settings > Pages** → Branch: `main`, klasör: `/ (root)` → Save.
4. 1-2 dakika sonra adresler hazır:
   - Öğrenci: `https://tgyysl-create.github.io/bilgisayar-quiz/`
   - Öğretmen: `https://tgyysl-create.github.io/bilgisayar-quiz/ogretmen.html`
5. Öğrenci adresini tahtaya yaz ya da QR koda çevirip göster.

## Kullanırken
- Sınavdan önce kendin bir kez çöz; panelde ve E-Tablo'da göründüğünü kontrol et.
- **Yeni sınav / yeni sorular:** `index.html` içindeki `SORULAR` listesini değiştir ve `SINAV_ADI`'nı yeni bir ad yap (ör. "... - 2"). Panelde sınavlar arasında seçim yapabilirsin.
- **Kod.gs'yi değiştirirsen** (ör. şifre): Dağıt > Dağıtımları yönet > kalem > Sürüm: **Yeni sürüm** > Dağıt. Adres aynı kalır.

## Neler kaydediliyor
- Ad soyad, sınav adı, durum (Başladı / Bitirdi)
- Başlama ve bitiş saati, **süre** — Google'ın sunucu saatiyle ölçülür, öğrenci ekranında görünmez
- Doğru, yanlış, boş, puan (100 üzerinden), her sorudaki cevabı
- **Uygulamadan çıkış**: sınav sırasında başka uygulamaya/sekmeye geçme sayısı (3+ ise panelde kırmızı)
- Sayfa yenilenirse öğrenci kaldığı yerden devam eder; süre sıfırlanmaz.

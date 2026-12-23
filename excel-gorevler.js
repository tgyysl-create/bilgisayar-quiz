/* Çalışmalar. satir: tablo, adim.h: doldurulacak hücreler, adim.f: ilk hücrenin cevabı, g: kullanılması gereken formüller,
   i: ipucu, havuz: kontrolde denenen başka değerler (sınır değerleri dahil). Kimlikler (id) kayıtlarda kullanılır, değiştirme. */
globalThis.GOREVLER = [
{ id: 'temel', ad: 'Pazar satışı', konu: 'TOPLA, ORTALAMA, MAK, MİN', kalip: '=TOPLA(ilk hücre:son hücre)',
  anlat: 'Dört formülün de yazılışı aynıdır, sadece adı değişir. Aralığı iki nokta ( : ) ile yaz.',
  fn: ['TOPLA', 'ORTALAMA', 'MAK', 'MİN'], w: [120, 90],
  satir: [['Gün', 'Satış'], ['Pazartesi', 240], ['Salı', 180], ['Çarşamba', 310], ['Perşembe', 150], ['Cuma', 420], ['Toplam', ''], ['Ortalama', ''], ['En yüksek', ''], ['En düşük', '']],
  havuz: { B: [100, 150, 220, 305, 410, 90] },
  adim: [
    { h: 'B7', s: 'Beş günün toplam satışını bul.', f: '=TOPLA(B2:B6)', g: ['TOPLA'], i: 'İlk satış B2’de, son satış B6’da. Aralık B2:B6.' },
    { h: 'B8', s: 'Satışların ortalamasını bul.', f: '=ORTALAMA(B2:B6)', g: ['ORTALAMA'], i: 'Toplam satırını aralığa katma, B6’da bitir.' },
    { h: 'B9', s: 'En yüksek satışı bul.', f: '=MAK(B2:B6)', g: ['MAK'], i: 'En büyük değeri MAK bulur.' },
    { h: 'B10', s: 'En düşük satışı bul.', f: '=MİN(B2:B6)', g: ['MİN'], i: 'En küçük değeri MİN bulur.' }] },

{ id: 'gecti', ad: 'Geçti mi, kaldı mı?', konu: 'EĞER', kalip: '=EĞER(koşul; doğruysa; yanlışsa)',
  anlat: 'EĞER bir soru sorar. Cevap evetse ikinci bölümü, hayırsa üçüncü bölümü yazar. Metinler çift tırnak içinde olur.',
  fn: ['EĞER', 'ORTALAMA'], w: [90, 76, 76, 88, 80],
  satir: [['Öğrenci', '1. Sınav', '2. Sınav', 'Ortalama', 'Durum'], ['Ayşe', 70, 80, '', ''], ['Mehmet', 40, 45, '', ''], ['Zeynep', 90, 95, '', ''], ['Ali', 50, 50, '', ''], ['Fatma', 30, 60, '', '']],
  havuz: { B: [20, 40, 50, 60, 90], C: [40, 50, 60, 80] },
  adim: [
    { h: 'D2:D6', s: 'İki sınavın ortalamasını bul, sonra aşağı çek.', f: '=ORTALAMA(B2:C2)', g: ['ORTALAMA'], i: 'Ayşe’nin notları B2 ve C2’de.' },
    { h: 'E2:E6', s: 'Ortalama 50 veya üzerindeyse “Geçti”, değilse “Kaldı” yazdır.', f: '=EĞER(D2>=50;"Geçti";"Kaldı")', g: ['EĞER'], i: 'Koşul: D2>=50. Bölümleri ; ile ayır, metinleri " içine al.' }] },

{ id: 'personel', ad: 'Personel satış tablosu', konu: 'Hepsi bir arada', kalip: '=EĞER(koşul; 1000; 0)',
  anlat: 'Öğrendiğin formülleri tek tabloda kullan. EĞER’in sonucu sayıysa tırnak konmaz.',
  fn: ['TOPLA', 'ORTALAMA', 'EĞER', 'MAK', 'MİN'], w: [104, 60, 60, 60, 72, 84, 112, 72],
  satir: [['Personel', 'Ocak', 'Şubat', 'Mart', 'Toplam', 'Ortalama', 'Durum', 'Prim'], ['Ahmet', 60, 50, 70, '', '', '', ''], ['Elif', 30, 40, 35, '', '', '', ''], ['Murat', 80, 75, 85, '', '', '', ''], ['Selin', 50, 50, 50, '', '', '', ''], ['Hasan', 45, 40, 50, '', '', '', ''], ['En yüksek', '', '', '', '', '', '', ''], ['En düşük', '', '', '', '', '', '', '']],
  havuz: { B: [30, 50, 80], C: [40, 50, 75], D: [35, 50, 60, 85] },
  adim: [
    { h: 'E2:E6', s: 'Üç ayın toplamını bul, aşağı çek.', f: '=TOPLA(B2:D2)', g: ['TOPLA'], i: 'Ocak B2’de, Mart D2’de.' },
    { h: 'F2:F6', s: 'Üç ayın ortalamasını bul, aşağı çek.', f: '=ORTALAMA(B2:D2)', g: ['ORTALAMA'], i: 'Toplam sütununu aralığa katma.' },
    { h: 'G2:G6', s: 'Toplam 150 veya üzerindeyse “Hedef Tamam”, değilse “Hedef Altı” yazdır.', f: '=EĞER(E2>=150;"Hedef Tamam";"Hedef Altı")', g: ['EĞER'], i: 'Toplam E sütununda. Koşul: E2>=150.' },
    { h: 'H2:H6', s: 'Toplam 150 veya üzerindeyse prim 1000, değilse 0 olsun.', f: '=EĞER(E2>=150;1000;0)', g: ['EĞER'], i: '1000 ve 0 sayıdır, tırnak koyma.' },
    { h: 'E7', s: 'En yüksek toplamı bul.', f: '=MAK(E2:E6)', g: ['MAK'], i: 'Aralık E2:E6.' },
    { h: 'E8', s: 'En düşük toplamı bul.', f: '=MİN(E2:E6)', g: ['MİN'], i: 'E7’yi aralığa katma.' }] },

{ id: 'icinde', ad: 'Ortalama sütunu olmadan', konu: 'EĞER içinde ORTALAMA', kalip: '=EĞER(ORTALAMA(aralık)>=50; doğruysa; yanlışsa)',
  anlat: 'Koşulun içine başka formül yazılabilir. Excel önce içteki ORTALAMA’yı hesaplar, sonra EĞER’e bakar.',
  fn: ['EĞER', 'ORTALAMA'], w: [90, 80, 80, 90],
  satir: [['Öğrenci', '1. Sınav', '2. Sınav', 'Durum'], ['Ayşe', 70, 80, ''], ['Mehmet', 40, 45, ''], ['Ali', 50, 50, ''], ['Fatma', 30, 60, '']],
  havuz: { B: [20, 40, 50, 60, 90], C: [40, 50, 60, 80] },
  adim: [{ h: 'D2:D5', s: 'Tek formülle: ortalama 50 veya üzerindeyse “Geçti”, değilse “Kaldı”.', f: '=EĞER(ORTALAMA(B2:C2)>=50;"Geçti";"Kaldı")', g: ['EĞER', 'ORTALAMA'], i: 'D2>=50 yerine ORTALAMA(B2:C2)>=50 yaz.' }] },

{ id: 'indirim', ad: 'İndirim hesabı', konu: 'EĞER ile hesap', kalip: '=EĞER(koşul; hesap; değer)',
  anlat: '%10 indirim, tutarın %90’ını ödemek demektir: B2*0,9. Ondalık sayıyı virgülle yaz.',
  fn: ['EĞER'], w: [100, 84, 110, 130],
  satir: [['Müşteri', 'Tutar', '%10 indirimli', '%20 indirimli'], ['Ahmet', 1200, '', ''], ['Elif', 800, '', ''], ['Murat', 1000, '', ''], ['Selin', 2500, '', '']],
  havuz: { B: [400, 800, 999, 1000, 1200, 2500] },
  adim: [
    { h: 'C2:C5', s: 'Tutar 1000 veya üzerindeyse %10 indirim yap, değilse tutarı aynen yaz.', f: '=EĞER(B2>=1000;B2*0,9;B2)', g: ['EĞER'], i: 'Doğruysa B2*0,9, yanlışsa B2.' },
    { h: 'D2:D5', s: 'Şimdi indirimi %20 yap.', f: '=EĞER(B2>=1000;B2*0,8;B2)', g: ['EĞER'], i: '%20 indirimde tutarın %80’i ödenir.' }] },

{ id: 've', ad: 'Belge alır mı?', konu: 'EĞER içinde VE', kalip: '=EĞER(VE(şart 1; şart 2); doğruysa; yanlışsa)',
  anlat: 'VE, bütün şartlar doğruysa doğru olur. Biri bile tutmazsa sonuç yanlıştır.',
  fn: ['EĞER', 'VE'], w: [94, 70, 100, 90],
  satir: [['Kursiyer', 'Sınav', 'Devamsızlık', 'Belge'], ['Ayşe', 80, 2, ''], ['Mehmet', 70, 8, ''], ['Ali', 45, 1, ''], ['Fatma', 50, 5, '']],
  havuz: { B: [30, 49, 50, 80], C: [0, 4, 5, 6, 9] },
  adim: [{ h: 'D2:D5', s: 'Sınav en az 50 ve devamsızlık en fazla 5 ise “Alır”, değilse “Alamaz”.', f: '=EĞER(VE(B2>=50;C2<=5);"Alır";"Alamaz")', g: ['EĞER', 'VE'], i: 'En az: >=, en fazla: <=. İki şart VE’nin parantezi içinde.' }] },

{ id: 'yada', ad: 'Müze girişi', konu: 'EĞER içinde YADA', kalip: '=EĞER(YADA(şart 1; şart 2); doğruysa; yanlışsa)',
  anlat: 'YADA için şartlardan birinin doğru olması yeter.',
  fn: ['EĞER', 'YADA'], w: [100, 70, 100],
  satir: [['Ziyaretçi', 'Yaş', 'Giriş'], ['Can', 5, ''], ['Derya', 30, ''], ['Hatice', 65, ''], ['Emre', 7, '']],
  havuz: { B: [3, 6, 7, 30, 64, 65, 80] },
  adim: [{ h: 'C2:C5', s: '7 yaşından küçükler ile 65 yaş ve üzeri “Ücretsiz”, diğerleri “Ücretli”.', f: '=EĞER(YADA(B2<7;B2>=65);"Ücretsiz";"Ücretli")', g: ['EĞER', 'YADA'], i: '7’den küçük: B2<7. 65 ve üzeri: B2>=65.' }] },

{ id: 'derece', ad: 'Not derecesi', konu: 'İç içe EĞER', kalip: '=EĞER(koşul; sonuç; EĞER(koşul; sonuç; EĞER(…)))',
  anlat: 'İkiden fazla sonuç varsa “yanlışsa” bölümüne yeni bir EĞER yazılır. En büyük nottan başla, çünkü Excel ilk doğru koşulda durur.',
  fn: ['EĞER'], w: [100, 70, 100],
  satir: [['Öğrenci', 'Not', 'Derece'], ['Zeynep', 92, ''], ['Ayşe', 75, ''], ['Ali', 50, ''], ['Mehmet', 40, '']],
  havuz: { B: [20, 49, 50, 69, 70, 84, 85, 100] },
  adim: [{ h: 'C2:C5', s: '85 ve üzeri “Pekiyi”, 70 ve üzeri “İyi”, 50 ve üzeri “Orta”, altı “Zayıf”.', f: '=EĞER(B2>=85;"Pekiyi";EĞER(B2>=70;"İyi";EĞER(B2>=50;"Orta";"Zayıf")))', g: ['EĞER', 'EĞER', 'EĞER'], i: 'Üç EĞER açılır, sonda üç parantez kapanır: )))' }] },

{ id: 'stok', ad: 'Stok takibi', konu: 'İç içe EĞER', kalip: '=EĞER(koşul; sonuç; EĞER(koşul; sonuç; sonuç))',
  anlat: 'Üç durum için iki EĞER yeter. Önce stokun sıfır olup olmadığına bak.',
  fn: ['EĞER'], w: [100, 70, 110],
  satir: [['Ürün', 'Stok', 'Durum'], ['Kalem', 45, ''], ['Defter', 8, ''], ['Silgi', 0, ''], ['Cetvel', 10, '']],
  havuz: { B: [0, 1, 8, 10, 11, 45] },
  adim: [{ h: 'C2:C5', s: 'Stok 0 ise “Bitti”, 10 veya altındaysa “Sipariş ver”, değilse “Yeterli”.', f: '=EĞER(B2=0;"Bitti";EĞER(B2<=10;"Sipariş ver";"Yeterli"))', g: ['EĞER', 'EĞER'], i: 'İlk koşul B2=0, ikinci koşul B2<=10.' }] },

{ id: 'birinci', ad: 'Ayın birincisi', konu: 'EĞER içinde MAK ve MİN', kalip: '=EĞER(hücre=MAK($B$2:$B$5); doğruysa; yanlışsa)',
  anlat: 'Aşağı çekerken aralık kaymasın diye $ ile sabitlenir. Hücre adresi yazılıyken $ düğmesine (klavyede F4) bas.',
  fn: ['EĞER', 'MAK', 'MİN'], w: [100, 80, 90, 90],
  satir: [['Personel', 'Satış', 'En çok', 'En az'], ['Ahmet', 120, '', ''], ['Elif', 180, '', ''], ['Murat', 150, '', ''], ['Selin', 90, '', '']],
  havuz: { B: [60, 90, 120, 150, 180, 210] },
  adim: [
    { h: 'C2:C5', s: 'En çok satana “Birinci”, diğerlerine “-” yazdır.', f: '=EĞER(B2=MAK($B$2:$B$5);"Birinci";"-")', g: ['EĞER', 'MAK'], i: 'Koşul: B2=MAK($B$2:$B$5).' },
    { h: 'D2:D5', s: 'En az satana “Sonuncu”, diğerlerine “-” yazdır.', f: '=EĞER(B2=MİN($B$2:$B$5);"Sonuncu";"-")', g: ['EĞER', 'MİN'], i: 'Aynı formül, MAK yerine MİN.' }] },

{ id: 'say', ad: 'Kumluca mı, Finike mi?', konu: 'EĞERSAY ve ETOPLA', kalip: '=EĞERSAY(aralık; ölçüt)   =ETOPLA(aralık; ölçüt; toplanacak aralık)',
  anlat: 'EĞERSAY koşula uyanları sayar, ETOPLA koşula uyanların değerlerini toplar. ">=100" gibi ölçütler tırnak içinde yazılır.',
  fn: ['EĞERSAY', 'ETOPLA'], w: [170, 90, 74],
  satir: [['Personel', 'İlçe', 'Satış'], ['Ahmet', 'Kumluca', 100], ['Elif', 'Finike', 80], ['Murat', 'Kumluca', 150], ['Selin', 'Finike', 60], ['Hasan', 'Kumluca', 50], ['Kumluca kişi sayısı', '', ''], ['Kumluca satışı', '', ''], ['100 ve üzeri satan', '', ''], ['Finike satışı', '', '']],
  havuz: { B: ['Kumluca', 'Finike', 'Demre'], C: [50, 99, 100, 150, 80] },
  adim: [
    { h: 'C7', s: 'Kumluca’da kaç personel var?', f: '=EĞERSAY(B2:B6;"Kumluca")', g: ['EĞERSAY'], i: 'İlçeler B2:B6 aralığında.' },
    { h: 'C8', s: 'Kumluca’nın toplam satışını bul.', f: '=ETOPLA(B2:B6;"Kumluca";C2:C6)', g: ['ETOPLA'], i: 'Önce ilçe aralığı, sonra "Kumluca", en son satış aralığı.' },
    { h: 'C9', s: 'Satışı 100 ve üzeri olan kaç kişi var?', f: '=EĞERSAY(C2:C6;">=100")', g: ['EĞERSAY'], i: 'Ölçüt tırnak içinde: ">=100"' },
    { h: 'C10', s: 'Finike’nin toplam satışını bul.', f: '=ETOPLA(B2:B6;"Finike";C2:C6)', g: ['ETOPLA'], i: 'Kumluca formülünün aynısı, ilçe farklı.' }] },

{ id: 'kasa', ad: 'Kırtasiye kasası', konu: 'Genel tekrar', kalip: 'Uygun formülü kendin seç',
  anlat: 'Son çalışma: hangi formülün gerektiğine sen karar ver.',
  fn: ['TOPLA', 'EĞER', 'EĞERSAY', 'ETOPLA', 'MAK'], w: [130, 60, 66, 76, 104],
  satir: [['Ürün', 'Adet', 'Fiyat', 'Tutar', 'Not'], ['Defter', 10, 45, '', ''], ['Kalem', 24, 15, '', ''], ['Çanta', 1, 750, '', ''], ['Silgi', 6, 10, '', ''], ['Boya', 3, 120, '', ''], ['Genel toplam', '', '', '', ''], ['Kargo ücreti', '', '', '', ''], ['Toplu alım sayısı', '', '', '', '']],
  havuz: { B: [1, 3, 9, 10, 24], C: [10, 15, 45, 120, 400] },
  adim: [
    { h: 'D2:D6', s: 'Adet ile fiyatı çarpıp tutarı bul, aşağı çek.', f: '=B2*C2', g: [], i: 'Çarpma işareti * yıldızdır.' },
    { h: 'E2:E6', s: 'Adet 10 veya üzerindeyse “Toplu”, değilse “Tek” yazdır.', f: '=EĞER(B2>=10;"Toplu";"Tek")', g: ['EĞER'], i: 'Adetler B sütununda.' },
    { h: 'D7', s: 'Bütün tutarların toplamını bul.', f: '=TOPLA(D2:D6)', g: ['TOPLA'], i: 'Tutarlar D2:D6 aralığında.' },
    { h: 'D8', s: 'Genel toplam 1500 veya üzerindeyse kargo 0, değilse 90 olsun.', f: '=EĞER(D7>=1500;0;90)', g: ['EĞER'], i: 'Genel toplam D7’de. Sayılara tırnak koyma.' },
    { h: 'D9', s: 'Kaç üründe “Toplu” yazıyor?', f: '=EĞERSAY(E2:E6;"Toplu")', g: ['EĞERSAY'], i: 'Notlar E2:E6 aralığında.' }] },

{ id: 'serbest', ad: 'Serbest sayfa', konu: 'Kendi tablonu kur', kalip: '', anlat: 'Boş sayfa. İstediğin tabloyu kur, öğrendiğin formülleri dene. Yazdıkların kaydedilir.',
  fn: ['TOPLA', 'ORTALAMA', 'EĞER', 'MAK', 'MİN', 'EĞERSAY', 'ETOPLA'], w: [90, 76, 76, 76, 76, 76], satir: Array.from({ length: 14 }, () => ['', '', '', '', '', '']), adim: [] }
];

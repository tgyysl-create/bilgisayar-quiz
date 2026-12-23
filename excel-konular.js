/* Konu anlatımı. Adım türleri: bul (hücreye dokun), deney (değeri değiştir), sec (boşluğu ▢ doldur), sirala (parçaları diz),
   cek (aşağı çek), yaz (formülü yaz). v(adres) hücrenin değerini verir. */
(function () {
const e = (d) => d ? 'DOĞRU' : 'YANLIŞ';
const NOT = [['Öğrenci', 'Not', 'Durum'], ['Ayşe', 45, '=EĞER(B2>=50;"Geçti";"Kaldı")']];
const ILCE = [['Personel', 'İlçe', 'Satış'], ['Ahmet', 'Kumluca', 100], ['Elif', 'Finike', 80], ['Murat', 'Kumluca', 150], ['Selin', 'Finike', 60], ['Hasan', 'Kumluca', 50], ['Sonuç', '', '']];
const satirlar = (v, f) => [2, 3, 4, 5, 6].filter(r => f(v('B' + r), v('C' + r)));
globalThis.KONULAR = [
{ id: 'temel', ad: 'Formül nasıl yazılır?', oz: 'Hücre adresi, TOPLA, ORTALAMA, MAK, MİN', uyg: ['temel'], adim: [
  { t: 'bul', b: 'Her hücrenin bir adresi var', s: 'Önce sütunun harfi, sonra satırın numarası söylenir. B sütunu ile 3. satırın kesiştiği yer B3’tür.', w: [110, 90],
    satir: [['Gün', 'Satış'], ['Pazartesi', 240], ['Salı', 180], ['Çarşamba', 310]], hedef: ['B3', 'A4', 'B2'] },
  { t: 'deney', b: 'Formül = ile başlar', s: 'Formülde sayının kendisini değil adresini yazarız. Sayıları değiştir, sonuç kendiliğinden yenilenir.', w: [110, 90],
    satir: [['Gün', 'Satış'], ['Pazartesi', 240], ['Salı', 180], ['Toplam', '=B2+B3']], f: 'B4', ayar: [['B2', 0, 500, 10], ['B3', 0, 500, 10]],
    iz: v => ['B2 yerine ' + v('B2') + ', B3 yerine ' + v('B3') + ' konur.', v('B2') + ' + ' + v('B3') + ' = ' + v('B4')] },
  { t: 'deney', b: 'Çok hücre varsa aralık yaz', s: 'B2:B5, “B2’den B5’e kadar” demektir. TOPLA bu aralıktaki bütün sayıları toplar.', w: [110, 90],
    satir: [['Gün', 'Satış'], ['Pazartesi', 100], ['Salı', 200], ['Çarşamba', 150], ['Perşembe', 50], ['Toplam', '=TOPLA(B2:B5)']], f: 'B6', ayar: [['B3', 0, 500, 10], ['B5', 0, 500, 10]],
    iz: v => [[2, 3, 4, 5].map(r => v('B' + r)).join(' + ') + ' = ' + v('B6')] },
  { t: 'sec', b: 'Doğru formülü seç', s: 'Dört formülün yazılışı aynı, işi farklı. En yüksek satışı hangisi bulur?', w: [110, 90],
    satir: [['Gün', 'Satış'], ['Pazartesi', 100], ['Salı', 200], ['Çarşamba', 150], ['Perşembe', 50], ['Sonuç', '']], h: 'B6', f: '=▢(B2:B5)',
    sec: [['TOPLA', 0, 'TOPLA hepsini toplar: 500.'], ['ORTALAMA', 0, 'ORTALAMA toplamı sayı adedine böler: 125.'], ['MAK', 1, 'MAK en büyük değeri bulur: 200.'], ['MİN', 0, 'MİN en küçük değeri bulur: 50.']] },
  { t: 'yaz', b: 'Sıra sende', s: 'Notların ortalamasını bulan formülü yaz.', w: [110, 90], satir: [['Ders', 'Not'], ['Word', 80], ['Excel', 90], ['Donanım', 70], ['Ortalama', '']],
    havuz: { B: [40, 55, 70, 85, 100] }, h: 'B5', f: '=ORTALAMA(B2:B4)', g: ['ORTALAMA'], i: 'Notlar B2’de başlıyor, B4’te bitiyor.' }] },

{ id: 'eger', ad: 'EĞER: Excel’e soru sor', oz: 'Koşul, doğruysa, yanlışsa', uyg: ['gecti', 'personel'], adim: [
  { t: 'deney', b: 'Evet mi, hayır mı?', s: 'EĞER bir soru sorar: B2, 50 veya daha büyük mü? Notu değiştir, cevabın nasıl değiştiğine bak.', w: [100, 80, 100], satir: NOT, f: 'C2', ayar: [['B2', 0, 100, 5]],
    iz: v => ['Soru: ' + v('B2') + ' >= 50', 'Cevap: ' + e(v('B2') >= 50), v('B2') >= 50 ? 'Doğruysa bölümü yazılır: Geçti' : 'Yanlışsa bölümü yazılır: Kaldı'] },
  { t: 'sirala', b: 'Formülü sen kur', s: 'Parçalara sırayla dokun: önce koşul, sonra doğruysa, en son yanlışsa.', w: [100, 80, 100], satir: [['Öğrenci', 'Not', 'Durum'], ['Ayşe', 70, '']], h: 'C2',
    parca: ['=EĞER(', 'B2>=50', ';', '"Geçti"', ';', '"Kaldı"', ')'] },
  { t: 'sec', b: 'Sınırdaki not', s: '50 alan öğrenci de geçsin istiyoruz. Hangi işaret doğru?', w: [100, 80, 100], satir: [['Öğrenci', 'Not', 'Durum'], ['Ali', 50, ''], ['Ayşe', 80, ''], ['Can', 30, '']], h: 'C2:C4', f: '=EĞER(B2▢50;"Geçti";"Kaldı")',
    sec: [['>', 0, '50, 50’den büyük değildir. Ali kalır.'], ['>=', 1, '“Büyük veya eşit” demektir. Ali geçer.'], ['=', 0, 'Sadece tam 50 alan geçer. 80 alan Ayşe kalır.'], ['<', 0, 'Küçük olanı sorar. 30 alan geçer, 80 alan kalır.']] },
  { t: 'sec', b: 'Tırnak ne zaman?', s: 'Hücreye yazı yazdıracaksan nasıl yazmalısın?', w: [100, 80, 100], satir: [['Öğrenci', 'Not', 'Durum'], ['Ayşe', 70, '']], h: 'C2', f: '=EĞER(B2>=50;▢;"Kaldı")',
    sec: [['Geçti', 0, 'Excel bunu bir ad sanır ve #AD? hatası verir.'], ['"Geçti"', 1, 'Metinler çift tırnak içinde yazılır. Sayılar tırnaksız kalır.']] },
  { t: 'yaz', b: 'Sıra sende', s: 'Yaş 18 veya üzerindeyse “Girebilir”, değilse “Giremez” yazdır.', w: [100, 70, 110], satir: [['Kişi', 'Yaş', 'Giriş'], ['Derya', 25, ''], ['Emre', 18, ''], ['Can', 12, '']],
    havuz: { B: [5, 17, 18, 19, 40] }, h: 'C2:C4', f: '=EĞER(B2>=18;"Girebilir";"Giremez")', g: ['EĞER'], i: '=EĞER(B2>=18; … ; … )' }] },

{ id: 'hesap', ad: 'EĞER içinde hesap ve formül', oz: 'İndirim, kargo, EĞER ile ORTALAMA', uyg: ['icinde', 'indirim'], adim: [
  { t: 'deney', b: 'Sonuç bir hesap da olabilir', s: '1000 TL ve üzerine %10 indirim var. Tutarı değiştir, hangi bölümün çalıştığına bak.', w: [100, 80, 100], satir: [['Müşteri', 'Tutar', 'Ödenecek'], ['Ahmet', 800, '=EĞER(B2>=1000;B2*0,9;B2)']], f: 'C2', ayar: [['B2', 100, 2000, 100]],
    iz: v => ['Soru: ' + v('B2') + ' >= 1000', 'Cevap: ' + e(v('B2') >= 1000), v('B2') >= 1000 ? 'İndirim yapılır: ' + v('B2') + ' × 0,9 = ' + XL.goster(v('C2')) : 'İndirim yok, tutar aynen yazılır: ' + v('C2')] },
  { t: 'sec', b: '%10 indirim nasıl yazılır?', s: 'Müşteri 1000 TL’nin %90’ını ödeyecek. Doğru hesap hangisi?', w: [100, 80, 100], satir: [['Müşteri', 'Tutar', 'Ödenecek'], ['Murat', 1000, '']], h: 'C2', f: '=EĞER(B2>=1000;▢;B2)',
    sec: [['B2*0,1', 0, 'Bu, indirimin kendisi: 100 TL. Müşteri bu kadar ödemez.'], ['B2*0,9', 1, '1000 TL’nin %90’ı: 900 TL.'], ['B2-10', 0, 'Yüzde değil, 10 TL düşer: 990.'], ['B2*0.9', 0, 'Türkçe Excel’de ondalık sayı virgülle yazılır.']] },
  { t: 'deney', b: 'Koşulun içine formül koy', s: 'Excel önce içteki ORTALAMA’yı hesaplar, sonra EĞER’in sorusunu cevaplar.', w: [80, 72, 72, 80], satir: [['Öğrenci', '1. Sınav', '2. Sınav', 'Durum'], ['Fatma', 30, 60, '=EĞER(ORTALAMA(B2:C2)>=50;"Geçti";"Kaldı")']], f: 'D2', ayar: [['B2', 0, 100, 5], ['C2', 0, 100, 5]],
    iz: v => { const o = (v('B2') + v('C2')) / 2; return ['Önce: ORTALAMA(' + v('B2') + '; ' + v('C2') + ') = ' + XL.goster(o), 'Sonra: ' + XL.goster(o) + ' >= 50 → ' + e(o >= 50), 'Sonuç: ' + v('D2')]; } },
  { t: 'yaz', b: 'Sıra sende', s: 'Sipariş 500 TL veya üzerindeyse kargo 0, değilse 60 olsun.', w: [100, 80, 80], satir: [['Sipariş', 'Tutar', 'Kargo'], ['1001', 750, ''], ['1002', 500, ''], ['1003', 320, '']],
    havuz: { B: [100, 499, 500, 501, 900] }, h: 'C2:C4', f: '=EĞER(B2>=500;0;60)', g: ['EĞER'], i: '0 ve 60 sayıdır, tırnak koyma.' }] },

{ id: 'veyada', ad: 'VE ile YADA', oz: 'Birden fazla şart', uyg: ['ve', 'yada'], adim: [
  { t: 'deney', b: 'VE: hepsi tutmalı', s: 'Belge için sınav en az 50 ve devamsızlık en fazla 5 gün olmalı. İkisini de değiştirerek dene.', w: [70, 66, 90, 80], satir: [['Kursiyer', 'Sınav', 'Devamsızlık', 'Belge'], ['Ayşe', 70, 8, '=EĞER(VE(B2>=50;C2<=5);"Alır";"Alamaz")']], f: 'D2', ayar: [['B2', 0, 100, 5], ['C2', 0, 12, 1]],
    iz: v => ['1. şart: ' + v('B2') + ' >= 50 → ' + e(v('B2') >= 50), '2. şart: ' + v('C2') + ' <= 5 → ' + e(v('C2') <= 5), 'VE sonucu: ' + e(v('B2') >= 50 && v('C2') <= 5) + ' → ' + v('D2')] },
  { t: 'deney', b: 'YADA: biri yeter', s: 'Müzeye 7 yaşından küçükler ya da 65 yaş ve üzeri ücretsiz girer.', w: [100, 70, 100], satir: [['Ziyaretçi', 'Yaş', 'Giriş'], ['Can', 5, '=EĞER(YADA(B2<7;B2>=65);"Ücretsiz";"Ücretli")']], f: 'C2', ayar: [['B2', 1, 90, 1]],
    iz: v => ['1. şart: ' + v('B2') + ' < 7 → ' + e(v('B2') < 7), '2. şart: ' + v('B2') + ' >= 65 → ' + e(v('B2') >= 65), 'YADA sonucu: ' + e(v('B2') < 7 || v('B2') >= 65) + ' → ' + v('C2')] },
  { t: 'sec', b: 'VE mi, YADA mı?', s: 'Geçmek için iki sınavdan da en az 50 almak gerekiyor.', w: [80, 72, 72, 80], satir: [['Öğrenci', '1. Sınav', '2. Sınav', 'Durum'], ['Ayşe', 70, 80, ''], ['Ali', 90, 30, ''], ['Can', 20, 40, '']], h: 'D2:D4', f: '=EĞER(▢(B2>=50;C2>=50);"Geçti";"Kaldı")',
    sec: [['VE', 1, 'İki şart birden arandığı için VE. Ali’nin ikinci sınavı düşük, kalır.'], ['YADA', 0, 'Ali tek sınavla geçmiş oldu. YADA’da biri yeter.']] },
  { t: 'yaz', b: 'Sıra sende', s: 'Yaş 18 veya üzeri ve puan 70 veya üzeriyse “Uygun”, değilse “Uygun değil”.', w: [80, 60, 60, 100], satir: [['Aday', 'Yaş', 'Puan', 'Sonuç'], ['Derya', 22, 85, ''], ['Emre', 17, 90, ''], ['Selin', 30, 60, '']],
    havuz: { B: [16, 17, 18, 40], C: [50, 69, 70, 95] }, h: 'D2:D4', f: '=EĞER(VE(B2>=18;C2>=70);"Uygun";"Uygun değil")', g: ['EĞER', 'VE'], i: 'İki şart VE’nin parantezi içinde: VE(B2>=18;C2>=70)' }] },

{ id: 'icice', ad: 'İç içe EĞER', oz: 'İkiden fazla sonuç', uyg: ['derece', 'stok'], adim: [
  { t: 'deney', b: 'Cevap hayırsa yeni soru sor', s: 'Excel soruları soldan sağa sorar, ilk doğruda durur. Notu değiştir, nerede durduğunu izle.', w: [100, 70, 100], satir: [['Öğrenci', 'Not', 'Derece'], ['Ayşe', 75, '=EĞER(B2>=85;"Pekiyi";EĞER(B2>=70;"İyi";EĞER(B2>=50;"Orta";"Zayıf")))']], f: 'C2', ayar: [['B2', 0, 100, 5]],
    iz: v => { const n = v('B2'), l = []; for (const [k, a] of [[85, 'Pekiyi'], [70, 'İyi'], [50, 'Orta']]) { l.push(n + ' >= ' + k + ' → ' + e(n >= k)); if (n >= k) return l.concat('Durdu: ' + a); } return l.concat('Hiçbiri doğru değil: Zayıf'); } },
  { t: 'sec', b: 'Hangi soru önce gelmeli?', s: 'Aynı sorular farklı sırayla sorulursa sonuç değişir. İkisini de dene.', w: [100, 70, 100], satir: [['Öğrenci', 'Not', 'Derece'], ['Zeynep', 92, ''], ['Ayşe', 75, ''], ['Ali', 55, '']], h: 'C2:C4', f: '=EĞER(▢;"Zayıf")))',
    sec: [['Önce 50’yi sor', 0, '92 de 50’den büyük, Excel ilk soruda durur. Herkes “Orta” olur.', 'B2>=50;"Orta";EĞER(B2>=70;"İyi";EĞER(B2>=85;"Pekiyi"'], ['Önce 85’i sor', 1, 'Büyükten küçüğe gidince her not doğru yerde durur.', 'B2>=85;"Pekiyi";EĞER(B2>=70;"İyi";EĞER(B2>=50;"Orta"']] },
  { t: 'sec', b: 'Kaç parantez kapanır?', s: 'Her EĞER kendi parantezini açar. Burada kaç tane kapatmalısın?', w: [100, 70, 110], satir: [['Ürün', 'Stok', 'Durum'], ['Defter', 8, '']], h: 'C2', f: '=EĞER(B2=0;"Bitti";EĞER(B2<=10;"Sipariş ver";"Yeterli"▢',
    sec: [[')', 0, 'Bir parantez açık kaldı.'], ['))', 1, 'İki EĞER açıldı, iki parantez kapandı.'], [')))', 0, 'Bir parantez fazla.']] },
  { t: 'yaz', b: 'Sıra sende', s: 'Sıcaklık 30 ve üzeri “Sıcak”, 15 ve üzeri “Ilık”, altı “Soğuk” olsun.', w: [100, 80, 90], satir: [['Gün', 'Sıcaklık', 'Hava'], ['Temmuz', 34, ''], ['Nisan', 18, ''], ['Ocak', 9, '']],
    havuz: { B: [0, 14, 15, 16, 29, 30, 38] }, h: 'C2:C4', f: '=EĞER(B2>=30;"Sıcak";EĞER(B2>=15;"Ilık";"Soğuk"))', g: ['EĞER', 'EĞER'], i: 'Önce 30’u sor. Yanlışsa bölümüne ikinci EĞER’i yaz.' }] },

{ id: 'sabit', ad: 'Aşağı çekme ve $ işareti', oz: 'Adres kayması ve sabitleme', uyg: ['birinci'], adim: [
  { t: 'cek', b: 'Aşağı çekince adresler kayar', s: 'Formülü bir satır aşağı kopyalayınca adresler de bir satır iner. Çoğu zaman istediğimiz budur.', w: [84, 60, 60, 74], satir: [['Ürün', 'Adet', 'Fiyat', 'Tutar'], ['Defter', 10, 45, ''], ['Kalem', 24, 15, ''], ['Silgi', 6, 10, '']], h: 'D2:D4', f: '=B2*C2', son: 'Her satır kendi adedi ile kendi fiyatını çarptı.' },
  { t: 'cek', b: 'Bazen kayması sorun olur', s: 'En çok satanı arıyoruz. Aşağı çek ve MAK’ın içindeki aralığa dikkat et.', w: [90, 70, 100], satir: [['Personel', 'Satış', 'Sonuç'], ['Ahmet', 120, ''], ['Elif', 180, ''], ['Murat', 150, ''], ['Selin', 90, '']], h: 'C2:C5', f: '=EĞER(B2=MAK(B2:B5);"Birinci";"-")', son: 'Üç birinci çıktı! Aralık kaydığı için Murat ve Selin sadece kendilerinden sonrakilerle yarıştı.' },
  { t: 'sec', b: '$ aralığı yerine çiviler', s: 'Aralığın kaymaması için hangisi yazılmalı?', w: [90, 70, 100], satir: [['Personel', 'Satış', 'Sonuç'], ['Ahmet', 120, ''], ['Elif', 180, ''], ['Murat', 150, ''], ['Selin', 90, '']], h: 'C2:C5', f: '=EĞER(B2=MAK(▢);"Birinci";"-")',
    sec: [['B2:B5', 0, 'Aralık her satırda kayıyor, üç birinci çıkıyor.'], ['$B$2:$B$5', 1, 'Aralık her satırda aynı kalıyor, tek birinci Elif.']] },
  { t: 'yaz', b: 'Sıra sende', s: 'Her fiyatı E1’deki 0,9 ile çarp. Formül C4’e kadar çekilecek, E1 kaymasın.', w: [66, 54, 78, 68, 44], satir: [['Ürün', 'Fiyat', 'İndirimli', 'Çarpan', 0.9], ['Çanta', 700, '', '', ''], ['Defter', 50, '', '', ''], ['Kalem', 20, '', '', '']],
    havuz: { B: [20, 50, 100, 700] }, h: 'C2:C4', f: '=B2*$E$1', g: [], i: 'B2 kaysın, E1 sabit kalsın: $E$1' }] },

{ id: 'say', ad: 'EĞERSAY ve ETOPLA', oz: 'Koşula uyanları say ve topla', uyg: ['say', 'kasa'], adim: [
  { t: 'sec', b: 'EĞERSAY: kaç tane var?', s: 'İlçe değiştir, yeşil satırların sayıldığını gör.', w: [100, 90, 80], satir: ILCE, h: 'C7', f: '=EĞERSAY(B2:B6;"▢")', isaret: (v, o) => satirlar(v, b => b === o),
    sec: [['Kumluca', null, 'Kumluca yazan 3 hücre sayıldı.'], ['Finike', null, 'Finike yazan 2 hücre sayıldı.'], ['Demre', null, 'Demre hiç geçmiyor, sonuç 0.']] },
  { t: 'sec', b: 'ETOPLA: toplamı ne?', s: 'Bu sefer yeşil satırların satışı toplanıyor. Üçüncü bölüm, toplanacak sayıların aralığıdır.', w: [100, 90, 80], satir: ILCE, h: 'C7', f: '=ETOPLA(B2:B6;"▢";C2:C6)', isaret: (v, o) => satirlar(v, b => b === o),
    sec: [['Kumluca', null, '100 + 150 + 50 = 300'], ['Finike', null, '80 + 60 = 140']] },
  { t: 'sec', b: 'Ölçüt nasıl yazılır?', s: 'Satışı 100 ve üzeri olanları saymak istiyoruz.', w: [100, 90, 80], satir: ILCE, h: 'C7', f: '=EĞERSAY(C2:C6;▢)', isaret: (v, o) => o === '">=100"' ? satirlar(v, (b, c) => c >= 100) : o === '100' ? satirlar(v, (b, c) => c === 100) : [],
    sec: [['>=100', 0, 'Bu formüllerde işaretli ölçüt tırnaksız yazılamaz.'], ['">=100"', 1, 'Ölçüt tırnak içinde. 100 ve 150 sayıldı.'], ['100', 0, 'Sadece tam 100 olanı sayar.']] },
  { t: 'yaz', b: 'Sıra sende', s: 'Meyvelerin toplam kilosunu bul.', w: [110, 90, 80], satir: [['Ürün', 'Tür', 'Kilo'], ['Portakal', 'Meyve', 40], ['Domates', 'Sebze', 70], ['Nar', 'Meyve', 25], ['Biber', 'Sebze', 30], ['Meyve toplamı', '', '']],
    havuz: { B: ['Meyve', 'Sebze'], C: [10, 25, 40, 75] }, h: 'C6', f: '=ETOPLA(B2:B5;"Meyve";C2:C5)', g: ['ETOPLA'], i: 'Tür aralığı; "Meyve"; kilo aralığı' }] }
];
})();

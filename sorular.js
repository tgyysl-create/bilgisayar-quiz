/* =============== SINAVLAR =============== */
// Öğrencilerin şu an çözeceği sınav (aşağıdaki adlardan biri).
// Ana link (…/bilgisayar-quiz/) bu sınavı açar. Her sınav ayrıca kendi koduyla açılır: …/bilgisayar-quiz/?s=word
const AKTIF_SINAV = 'Birimler, Harici-Dahili ve Yazılım-Donanım - 2';

// Her sınav: alt başlık + sorular. "d" doğru şıkkın sırasıdır (0 = ilk şık).
// Yeni sınav eklerken eskileri silme: öğretmen paneli şık analizini buradan yapar.
const SINAVLAR = {
  'Pratik Bilgisayar Bilgisi - 1': {
    kod: 'pratik',
    altBaslik: '15 soru · Kendi bildiğinle cevapla',
    sorular: [
    {s:'Yanlışlıkla sildiğin bir yazıyı geri getirmek için hangi kısayolu kullanırsın?', c:['Ctrl + Z','Ctrl + C','Ctrl + V','Ctrl + P'], d:0},
    {s:'Seçtiğin bir metni kopyalamak için hangi kısayol kullanılır?', c:['Ctrl + C','Ctrl + X','Ctrl + A','Ctrl + S'], d:0},
    {s:'Aşağıdaki şifrelerden hangisi en güvenlidir?', c:['Kedi.Mavi!42Yaz','123456','ayse2012','sifre'], d:0},
    {s:'Bir web sitesine şifre girmeden önce adres çubuğunda neye bakmalısın?', c:['Adresin https:// ile başlamasına ve kilit simgesine','Sitenin renkli olmasına','Sayfada çok reklam olmasına','Sitenin hızlı açılmasına'], d:0},
    {s:'"Hesabın kapatılacak! Hemen bu bağlantıya tıklayıp şifreni gir" diye bir mesaj geldi. Ne yapmalısın?', c:['Bağlantıya tıklamam, şifremi girmem, bir büyüğüme haber veririm','Hemen tıklayıp şifremi girerim','Mesajı arkadaşlarıma da gönderirim','Şifremi cevap olarak yazarım'], d:0},
    {s:'1 GB (gigabayt) yaklaşık kaç MB (megabayt) eder?', c:['1024 MB','10 MB','100 MB','1 MB'], d:0},
    {s:'"tatil.jpg" adlı dosya büyük ihtimalle nedir?', c:['Bir fotoğraf','Bir şarkı','Bir video oyunu','Bir Word belgesi'], d:0},
    {s:'Bilgisayar kapanınca içindeki bilgiler silinen geçici bellek hangisidir?', c:['RAM','Sabit disk (HDD/SSD)','USB bellek','DVD'], d:0},
    {s:'Önemli dosyalarını kaybetmemek için en doğru yol hangisidir?', c:['Başka bir yere de kopyasını (yedeğini) almak','Dosyayı masaüstünde tutmak','Dosyanın adını değiştirmek','Bilgisayarı hiç kapatmamak'], d:0},
    {s:'Telefonuna uygulama indirmenin en güvenli yolu hangisidir?', c:['Resmi mağaza (Play Store / App Store)','Tanımadığım bir sitedeki indirme linki','Bir reklamdaki "ücretsiz indir" butonu','Mesajla gelen dosya'], d:0},
    {s:'Windows\'ta ekranın bir bölümünün görüntüsünü almak için hangi kısayol kullanılır?', c:['Windows + Shift + S','Ctrl + Alt + Delete','Alt + F4','Ctrl + N'], d:0},
    {s:'"İki adımlı doğrulama" ne işe yarar?', c:['Şifren çalınsa bile ek bir kodla hesabını korur','İnterneti hızlandırır','Şifreni unutmanı engeller','Telefonun şarjını uzatır'], d:0},
    {s:'Bir web sayfasında belirli bir kelimeyi hızlıca bulmak için hangi kısayol kullanılır?', c:['Ctrl + F','Ctrl + B','Ctrl + K','Ctrl + Y'], d:0},
    {s:'Kafede herkese açık Wi-Fi\'a bağlandın. Hangisini YAPMAMALISIN?', c:['Banka veya şifre gerektiren önemli işlemler','Hava durumuna bakmak','Haber okumak','Bir sözlükte kelime aramak'], d:0},
    {s:'Açık pencereler arasında hızlıca geçiş yapmak için hangi kısayol kullanılır?', c:['Alt + Tab','Ctrl + Z','Shift + Enter','Ctrl + T'], d:0}
  ]
  },
  'Donanım Birimleri - 1': {
    kod: 'donanim',
    altBaslik: '20 soru · RAM, işlemci, anakart, BIOS, giriş-çıkış birimleri',
    sorular: [
    {s:'Bilgisayarın "beyni" olarak bilinen, tüm hesaplama ve işlemleri yapan donanım hangisidir?', c:['İşlemci (CPU)','RAM','Anakart','Güç kaynağı'], d:0},
    {s:'Elektrik kesildiğinde ya da bilgisayar kapandığında içindeki bilgiler silinen geçici bellek hangisidir?', c:['RAM','Harddisk','SSD','USB bellek'], d:0},
    {s:'Fotoğraf, ödev, oyun gibi dosyalarımız bilgisayar kapansa bile hangi donanımda kalıcı olarak saklanır?', c:['Harddisk (HDD / SSD)','RAM','İşlemci','Ekran kartı'], d:0},
    {s:'İşlemci, RAM ve ekran kartı gibi parçaların üzerine takıldığı, hepsini birbirine bağlayan ana devre kartı hangisidir?', c:['Anakart','İşlemci','RAM','Ses kartı'], d:0},
    {s:'Bilgisayar açılır açılmaz ilk çalışan, donanımları kontrol edip işletim sistemini başlatan yazılım hangisidir?', c:['BIOS','Windows','Word','Antivirüs programı'], d:0},
    {s:'BIOS yazılımı bilgisayarın neresinde bulunur?', c:['Anakart üzerindeki bir çipte','RAM\'in içinde','Masaüstündeki bir klasörde','Monitörün içinde'], d:0},
    {s:'Bilgisayarın tarih-saat ayarı ve hangi diskten açılacağı (açılış sırası) nereden ayarlanır?', c:['BIOS ayarlarından','Klavyenin üzerinden','Hoparlörden','Yazıcı ayarlarından'], d:0},
    {s:'Aşağıdakilerden hangisi bir GİRİŞ birimidir?', c:['Klavye','Monitör','Hoparlör','Yazıcı'], d:0},
    {s:'Aşağıdakilerden hangisi bir ÇIKIŞ birimidir?', c:['Yazıcı','Fare','Mikrofon','Tarayıcı'], d:0},
    {s:'Hem giriş hem çıkış birimi olarak çalışan donanım hangisidir?', c:['Dokunmatik ekran','Klavye','Hoparlör','Fare'], d:0},
    {s:'Mikrofon hangi tür birimdir?', c:['Giriş birimi','Çıkış birimi','Depolama birimi','İşlem birimi'], d:0},
    {s:'Projeksiyon cihazı hangi tür birimdir?', c:['Çıkış birimi','Giriş birimi','Depolama birimi','İşlem birimi'], d:0},
    {s:'Tarayıcı (scanner) ne işe yarar?', c:['Kâğıttaki belge ve resimleri bilgisayara aktarır','Belgeleri kâğıda basar','Sesleri dışarı verir','Bilgisayarı soğutur'], d:0},
    {s:'Aşağıdakilerden hangisi kasanın İÇİNE takılan (dahili) bir donanımdır?', c:['RAM','Fare','USB bellek','Yazıcı'], d:0},
    {s:'Aşağıdakilerden hangisi kasanın DIŞINDAN bağlanan (harici) bir donanımdır?', c:['Web kamerası','İşlemci','Anakart','RAM'], d:0},
    {s:'SSD\'nin eski tip harddiske (HDD) göre en önemli üstünlüğü nedir?', c:['Çok daha hızlı çalışması','Daha fazla ses çıkarması','Daha çok hareketli parçası olması','Elektriksiz çalışabilmesi'], d:0},
    {s:'İşlemcinin hızı hangi birimle ifade edilir?', c:['GHz (gigahertz)','GB (gigabayt)','Watt','Piksel'], d:0},
    {s:'"8 GB RAM" ifadesindeki GB neyi gösterir?', c:['RAM\'in kapasitesini (ne kadar bilgi tutabildiğini)','RAM\'in hızını','RAM\'in fiyatını','RAM\'in rengini'], d:0},
    {s:'Aynı anda birçok program açınca bilgisayar takılıyor. Hangi donanımı artırmak en çok işe yarar?', c:['RAM','Fare','Hoparlör','Monitörün boyutu'], d:0},
    {s:'Aşağıdakilerden hangisi bir depolama birimi DEĞİLDİR?', c:['İşlemci','Harddisk','SSD','USB bellek'], d:0}
  ]
  },
  'Word Giriş - 1': {
    kod: 'word',
    altBaslik: '20 soru · Word sekmeleri ve temel işlemler',
    sorular: [
      {s:'Microsoft Word ne tür bir programdır?', c:['Kelime işlemci (yazı yazma) programı','Tablo hesaplama programı','Sunu hazırlama programı','Resim düzenleme programı'], d:0},
      {s:'Word belgelerinin dosya uzantısı nedir?', c:['.docx','.xlsx','.pptx','.jpg'], d:0},
      {s:'Belgeyi kâğıda basmak için hangi komut kullanılır?', c:['Yazdır','Kaydet','Aç','Yeni'], d:0},
      {s:'Bir kelimeyi fareyle hızlıca seçmek için ne yapılır?', c:['Kelimenin üzerine çift tıklanır','Kelimenin üzerine sağ tıklanır','Klavyede Enter\'a basılır','Fare tekerleği çevrilir'], d:0},
      {s:'Kaydet ve Geri Al gibi sık kullanılan düğmelerin bulunduğu küçük çubuk hangisidir?', c:['Hızlı Erişim Araç Çubuğu','Durum çubuğu','Cetvel','Kaydırma çubuğu'], d:0},
      {s:'Kaydetmediğin bir belgeyi kapatmak istediğinde Word ne yapar?', c:['Kaydetmek isteyip istemediğini sorar','Belgeyi kendiliğinden siler','Bilgisayarı kapatır','Belgeyi yazdırır'], d:0},
      {s:'Yazının nereye yazılacağını gösteren yanıp sönen dik çizgiye ne denir?', c:['İmleç','Cetvel','Kenar boşluğu','Sekme'], d:0},
      {s:'Yeni, Aç, Kaydet ve Yazdır komutları hangi menüdedir?', c:['Dosya','Giriş','Ekle','Görünüm'], d:0},
      {s:'Kayıtlı bir belgeyi başka bir adla ya da başka bir yere kaydetmek için hangisi seçilir?', c:['Farklı Kaydet','Kaydet','Yazdır','Kapat'], d:0},
      {s:'Yazı tipi, yazı boyutu, kalın ve italik ayarları hangi sekmededir?', c:['Giriş','Ekle','Görünüm','Düzen'], d:0},
      {s:'Belgeye resim veya tablo eklemek için hangi sekme kullanılır?', c:['Ekle','Giriş','Görünüm','Gözden Geçir'], d:0},
      {s:'Cetveli göstermek veya gizlemek için hangi sekmeye girilir?', c:['Görünüm','Ekle','Giriş','Tasarım'], d:0},
      {s:'Yanlışlıkla yaptığın son işlemi geri almak için hangi kısayol kullanılır?', c:['Ctrl + Z','Ctrl + C','Ctrl + V','Ctrl + X'], d:0},
      {s:'İmlecin SOLUNDAKİ harfi silen tuş hangisidir?', c:['Backspace','Delete','Enter','Shift'], d:0},
      {s:'İmlecin SAĞINDAKİ harfi silen tuş hangisidir?', c:['Delete','Backspace','Enter','Tab'], d:0},
      {s:'Yeni bir paragrafa (alt satıra) geçmek için hangi tuşa basılır?', c:['Enter','Shift','Ctrl','Esc'], d:0},
      {s:'Bir yazının rengini veya boyutunu değiştirmeden önce ne yapmalısın?', c:['Önce yazıyı seçmeliyim','Belgeyi kapatmalıyım','Yeni sayfa açmalıyım','Belgeyi yazdırmalıyım'], d:0},
      {s:'Başlığı sayfanın tam ortasına almak için hangi hizalama seçilir?', c:['Ortala','Sola hizala','Sağa hizala','İki yana yasla'], d:0},
      {s:'Yazdığın bir kelimenin altında kırmızı dalgalı çizgi çıktı. Bu ne anlama gelir?', c:['Kelimede yazım hatası olabilir','Kelime kalın yapılmış','Kelimeye bağlantı eklenmiş','Kelime silinecek'], d:0},
      {s:'Yazının boyutunu değiştirmeden sayfayı ekranda büyük veya küçük görmek için ne kullanılır?', c:['Yakınlaştırma (Yakınlaştır / Uzaklaştır)','Yazı tipi boyutu','Cetvel','Kenar boşlukları'], d:0}
    ]
  },
  'Birimler ve Yazılım-Donanım - 1': {
    kod: 'birimler',
    sikKaristir: false,
    altBaslik: '25 soru · Giriş-çıkış birimleri, yazılım ve donanım',
    sorular: [
      {s:'Klavye hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:0},
      {s:'Fare hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:0},
      {s:'Monitör hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:1},
      {s:'Yazıcı hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:1},
      {s:'Hoparlör hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:1},
      {s:'Mikrofon hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:0},
      {s:'Tarayıcı (scanner) hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:0},
      {s:'Web kamerası hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:0},
      {s:'Dokunmatik ekran hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:2},
      {s:'Kulaklık hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:1},
      {s:'Projeksiyon cihazı hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:1},
      {s:'Mikrofonlu kulaklık hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:2},
      {s:'Oyun kolu (joystick) hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:0},
      {s:'Windows yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:0},
      {s:'RAM yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:1},
      {s:'Microsoft Word yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:0},
      {s:'İşlemci yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:1},
      {s:'Google Chrome yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:0},
      {s:'Anakart yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:1},
      {s:'Antivirüs programı yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:0},
      {s:'Harddisk yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:1},
      {s:'Android yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:0},
      {s:'Klavye yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:1},
      {s:'Bilgisayarın elle dokunabildiğimiz fiziksel parçalarına ne denir?', c:['Donanım','Yazılım'], d:0},
      {s:'Bilgisayara ne yapacağını söyleyen, elle dokunamadığımız programlara ne denir?', c:['Donanım','Yazılım'], d:1}
    ]
  },
  'Birimler, Harici-Dahili ve Yazılım-Donanım - 2': {
    kod: 'birimler2',
    sikKaristir: false,
    altBaslik: '25 soru · Giriş-çıkış, dahili-harici, yazılım-donanım',
    sorular: [
      {s:'Barkod okuyucu hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:0},
      {s:'Grafik tablet (çizim tableti) hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:0},
      {s:'Akıllı tahta hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:2},
      {s:'Hoparlör hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:1},
      {s:'Mikrofon hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:0},
      {s:'Yazıcı hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:1},
      {s:'Monitör hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:1},
      {s:'Fare hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:0},
      {s:'Dokunmatik ekran hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:2},
      {s:'Kulaklık hangi birimdir?', c:['Giriş birimi','Çıkış birimi','Hem giriş hem çıkış birimi'], d:1},
      {s:'RAM dahili mi, harici mi?', c:['Dahili (iç) birim','Harici (dış) birim'], d:0},
      {s:'Ekran kartı dahili mi, harici mi?', c:['Dahili (iç) birim','Harici (dış) birim'], d:0},
      {s:'Güç kaynağı dahili mi, harici mi?', c:['Dahili (iç) birim','Harici (dış) birim'], d:0},
      {s:'Anakart dahili mi, harici mi?', c:['Dahili (iç) birim','Harici (dış) birim'], d:0},
      {s:'USB bellek dahili mi, harici mi?', c:['Dahili (iç) birim','Harici (dış) birim'], d:1},
      {s:'Yazıcı dahili mi, harici mi?', c:['Dahili (iç) birim','Harici (dış) birim'], d:1},
      {s:'Web kamerası dahili mi, harici mi?', c:['Dahili (iç) birim','Harici (dış) birim'], d:1},
      {s:'Fare dahili mi, harici mi?', c:['Dahili (iç) birim','Harici (dış) birim'], d:1},
      {s:'Microsoft Excel yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:0},
      {s:'Monitör yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:1},
      {s:'YouTube uygulaması yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:0},
      {s:'Windows yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:0},
      {s:'USB bellek yazılım mıdır, donanım mıdır?', c:['Yazılım','Donanım'], d:1},
      {s:'Kasanın İÇİNE takılan birimlere ne denir?', c:['Dahili birim','Harici birim'], d:0},
      {s:'Kasaya DIŞARIDAN kablo veya USB ile bağlanan birimlere ne denir?', c:['Dahili birim','Harici birim'], d:1}
    ]
  }
};

# Bilgisayar Quiz

- Öğrenci sayfası: `index.html` — https://tgyysl-create.github.io/bilgisayar-quiz/
- Öğretmen paneli: `ogretmen.html` — https://tgyysl-create.github.io/bilgisayar-quiz/ogretmen.html

Sonuçlar Supabase'deki `quiz_sonuclar` tablosuna kaydedilir (proje: oajewkkrhwoosjbrfgkj).
Tablo ve fonksiyonlar `isletme-yonetici/supabase/quiz.sql` içinde; "Quiz veritabanını kur" iş akışıyla kurulur.
Öğrenciler tabloyu doğrudan okuyamaz; sonuçlar sadece öğretmen şifresiyle panelden görülür.

Yeni sınav: `index.html` içindeki `SORULAR` listesini ve `SINAV_ADI`'nı değiştir.

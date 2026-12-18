# Kelime Avı

İngilizce kelime öğrenmek için kelime avı bulmacası. Oyuncuya yalnızca Türkçe anlam verilir; İngilizce karşılığını hatırlayıp harf tablosunda bulur.

- Üç seviye: Başlangıç (A2), Orta (B1), Sınav (YDS)
- Kademeli ipucu: harf sayısı, ilk harf, tablodaki yer
- İpucuyla bulunan kelimeler tekrar listesine girer ve sonraki bulmacalarda yeniden çıkar
- Telefona "ana ekrana ekle" ile uygulama gibi yüklenir, internetsiz çalışır
- Test kullanıcıları için isimsiz kullanım raporu: Google E-Tablolar'a otomatik gönderim (kapatılabilir) ve kopyalanabilir rapor. Kurulum: `KURULUM.md`

## Dosyalar

- `index.html`: oyun
- `words.js`: kelime listeleri (`İNGİLİZCE|Türkçe anlam|Örnek cümle`, her satırda bir kelime)
- `manifest.webmanifest`, `sw.js`, `icons/`: yüklenebilir web uygulaması dosyaları

Yeni bir sürüm yayınlandığında telefonlara gelmesi için `sw.js` içindeki `V` değerini artırın.

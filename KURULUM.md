# Test verilerini Google E-Tablolar'a toplama

Oyun, isimsiz test kayıtlarını (rastgele kod, seçilen grup, oyun sayıları) bir Google Tablosuna gönderebilir. Kurulum bir kez yapılır, yaklaşık 5 dakika sürer.

## 1. Tabloyu oluştur

1. sheets.google.com adresinde yeni, boş bir tablo aç. Adını "Kelime Avı test verileri" yap.
2. Menüden **Uzantılar → Apps Komut Dosyası**'nı seç. Yeni bir sekmede kod düzenleyici açılır.

## 2. Kodu yapıştır

1. Düzenleyicide duran örnek kodun hepsini sil.
2. Bu depodaki `google/Kod.gs` dosyasının içeriğini olduğu gibi yapıştır.
3. Üstteki disket simgesiyle kaydet.

## 3. Kurulumu dene

1. Üstteki fonksiyon listesinden `deneme`'yi seç ve **Çalıştır**'a bas.
2. Google izin isteyecek: hesabını seç. "Google bu uygulamayı doğrulamadı" uyarısı çıkarsa **Gelişmiş → (güvenli değil) sayfasına git → İzin ver** de. Bu uyarı, kodu senin yazdığın ve Google'ın incelemediği anlamına gelir, normaldir.
3. Tabloya dön: **Veriler** ve **Testçiler** adlı iki sayfa oluşmuş ve T-0000 kodlu bir deneme satırı eklenmiş olmalı. Bu satırları silebilirsin.

## 4. Web uygulaması olarak yayınla

1. Düzenleyicide sağ üstten **Dağıt → Yeni dağıtım**.
2. Tür olarak dişli simgesinden **Web uygulaması**'nı seç.
3. **Yürüten:** Ben. **Erişimi olan kişiler:** Herkes.
4. **Dağıt**'a bas ve çıkan **Web uygulaması URL'sini** kopyala (`https://script.google.com/macros/s/.../exec` biçiminde).
5. Bu adresi oyunun `index.html` dosyasındaki `SHEET_URL` değerine yaz (ya da Claude'a ver).

"Herkes" ayarı, oyuncuların Google'a giriş yapmadan veri gönderebilmesi içindir. Tablonun kendisi yalnızca sana açıktır.

## Kodu değiştirirsen

**Dağıt → Dağıtımları yönet → düzenle (kalem) → Sürüm: Yeni sürüm → Dağıt.** Böylece adres aynı kalır.

## Tablodaki sayfalar

- **Testçiler:** her testçi için tek satır. Grup, ilk ve son gün, kaç farklı günde oynadığı, biten bulmaca, ipucu, tekrarla öğrenilen kelime, toplam süre.
- **Veriler:** her olay için bir satır (günün ilk açılışı, grup seçimi, biten bulmaca).

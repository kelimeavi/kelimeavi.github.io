// Kelime Avı test verileri: oyundan gelen isimsiz kayıtları bu tabloya yazar.
// Kurulum adımları için depodaki KURULUM.md dosyasına bakın.

const VERI = 'Veriler';
const OZET = 'Testçiler';
const VERI_BASLIK = ['Kayıt zamanı', 'Kod', 'Grup', 'Tür', 'Tarih', 'Saat', 'Seviye', 'Bulmaca no',
  'Bulunan kelime', 'İpucu', 'Tekrarla öğrenilen', 'Süre (sn)', 'Toplam bulmaca', 'Oynanan gün', 'Sürüm'];
const OZET_BASLIK = ['Kod', 'Grup', 'İlk gün', 'Son gün', 'Oynanan gün', 'Biten bulmaca', 'Bulunan kelime',
  'İpucu', 'Tekrarla öğrenilen', 'Toplam süre (dk)', 'Oynadığı günler'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return cevap('mesgul');
  try {
    const d = JSON.parse(e.postData.contents);
    if (!/^T-\d{4}$/.test(d.kod || '')) return cevap('gecersiz');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d.tarih || '')) return cevap('gecersiz');
    const tur = metin(d.tur);
    const veri = sayfa(VERI, VERI_BASLIK);
    veri.appendRow([new Date(), d.kod, metin(d.grup), tur, d.tarih, metin(d.saat), metin(d.seviye),
      sayi(d.bulmaca_no), sayi(d.kelime), sayi(d.ipucu), sayi(d.ogrenilen), sayi(d.sure_sn),
      sayi(d.toplam_bulmaca), sayi(d.oynanan_gun), sayi(d.surum)]);
    ozetGuncelle(d, tur);
    return cevap('ok');
  } catch (err) {
    console.error(err);
    return cevap('hata');
  } finally {
    lock.releaseLock();
  }
}

function ozetGuncelle(d, tur) {
  const sh = sayfa(OZET, OZET_BASLIK);
  const bul = sh.getRange('A:A').createTextFinder(d.kod).matchEntireCell(true).findNext();
  const satir = bul ? bul.getRow() : sh.getLastRow() + 1;
  const eski = bul ? sh.getRange(satir, 1, 1, OZET_BASLIK.length).getValues()[0]
                   : [d.kod, '', d.tarih, d.tarih, 0, 0, 0, 0, 0, 0, ''];
  const gunler = String(eski[10] || '').split(', ').filter(String);
  if (gunler.indexOf(d.tarih) < 0) gunler.push(d.tarih);
  gunler.sort();
  const bulmaca = tur === 'bulmaca';
  const yeni = [
    d.kod,
    metin(d.grup) || eski[1],
    gunler[0],
    gunler[gunler.length - 1],
    gunler.length,
    Number(eski[5]) + (bulmaca ? 1 : 0),
    Number(eski[6]) + (bulmaca ? sayi(d.kelime) || 0 : 0),
    Number(eski[7]) + (bulmaca ? sayi(d.ipucu) || 0 : 0),
    Number(eski[8]) + (bulmaca ? sayi(d.ogrenilen) || 0 : 0),
    Math.round((Number(eski[9]) + (bulmaca ? (sayi(d.sure_sn) || 0) / 60 : 0)) * 10) / 10,
    gunler.join(', ')
  ];
  sh.getRange(satir, 1, 1, yeni.length).setNumberFormat('@').setValues([yeni.map(String)]);
  sh.getRange(satir, 5, 1, 6).setNumberFormat('0.##').setValues([yeni.slice(4, 10)]);
}

function sayfa(ad, baslik) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ad);
  if (!sh) sh = ss.insertSheet(ad);
  if (sh.getLastRow() === 0) {
    sh.appendRow(baslik);
    sh.getRange(1, 1, 1, baslik.length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Tabloya yazılan metinlerin formül gibi çalışmasını önler ve uzunluğu sınırlar.
function metin(v) {
  const s = String(v == null ? '' : v).slice(0, 60);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function sayi(v) {
  const n = Number(v);
  return isFinite(n) && n >= 0 && n < 1e6 ? n : '';
}

function cevap(t) {
  return ContentService.createTextOutput(t);
}

// Kurulumu denemek için: düzenleyicide bu fonksiyonu seçip Çalıştır'a basın.
// Tabloya T-0000 kodlu bir deneme satırı eklenir; sonra silebilirsiniz.
// Sonucu Görünüm > Günlükler (Yürütme günlüğü) bölümünde görürsünüz.
function deneme() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    Logger.log('UYARI: Bu komut dosyası bir tabloya bağlı değil. Tabloyu açıp Uzantılar > Apps Script menüsünden kodu oraya yapıştırın.');
    return;
  }
  Logger.log('Bağlı tablo: ' + ss.getName() + ' (' + ss.getUrl() + ')');
  const tarih = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const veri = { kod: 'T-0000', grup: 'Deneme', tur: 'bulmaca', tarih: tarih,
    saat: '12:00', seviye: 'A2', bulmaca_no: 1, kelime: 8, ipucu: 2, ogrenilen: 1, sure_sn: 240,
    toplam_bulmaca: 1, oynanan_gun: 1, surum: 1 };
  try {
    const sonuc = doPost({ postData: { contents: JSON.stringify(veri) } }).getContent();
    Logger.log('doPost yanıtı: ' + sonuc);
    if (sonuc !== 'ok') Logger.log('UYARI: Kayıt yazılamadı. Ayrıntı için yürütme günlüğündeki hata kaydına bakın.');
  } catch (err) {
    Logger.log('HATA: ' + err + (err && err.stack ? '\n' + err.stack : ''));
  }
}

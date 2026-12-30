# Çırak'ın Atölyesi

5\. sınıf Bilişim Teknolojileri ve Yazılım dersi, 7-16. hafta konuları için "hata yaparak öğrenme" oyunu.

Çırak adlı robot işleri karıştırır, öğrenci onun ustası olur. Yanlış karar kırmızı çarpıyla kesilmez: sonucu görülür, zaman geri alınır, tamir edilir. Her tamir, Çırak'ın üstünde altın bir çizgi olarak kalır.

## GitHub'da yayınlama

1. Yeni bir depo açın.
2. **Add file › Upload files** deyip bu klasörün **içindekileri** (index.html, css, js, fonts, README.md) sürükleyin, **Commit changes** deyin.
3. **Settings › Pages › Deploy from a branch › main › / (root) › Save**.
4. Birkaç dakika sonra oyun `https://KULLANICIADI.github.io/DEPOADI/` adresinde açılır.

İnternetsiz kullanmak için `index.html` dosyasına çift tıklamak yeterlidir. Kurulum ve dış bağlantı yoktur.

## Oyunda neler var?

| Oda | Hafta | Görevler |
|---|---|---|
| Dosya Deposu | 7 | İşletim sistemi, biçimlendirme, uzantı, çöp kutusu |
| Piksel Atölyesi | 8 | Bitmap/vektörel, piksel, çözünürlük, çizim-resim-fotoğraf |
| Format Fabrikası | 9 | PNG şeffaflığı, GIF, PSD katmanları, 2B/3B/YZ araçları |
| Yazı Bürosu | 10 | YZ bilgisini doğrulama, PDF/DOCX, yazım denetimi, ortak belge |
| Matbaa | 11 | Sayfa Sonu, hizalama, alt/üst simge, Kaydet/Farklı Kaydet |
| **2. kat:** Sunum Sahnesi | 12 | Slaytlara bölme, grafik, YZ sunumu, .pptx/.odp/.key |
| Işık Masası | 13 | Geçiş/animasyon, Tümüne Uygula, Slaydı Gizle, Sunu/Gösteri |
| Ağ Merkezi | 14 | Ağ kurma, sunucu/istemci/yönlendirici, LAN/MAN/WAN, iletişim tarihi |
| Kablo Atölyesi | 15 | Modemin yeri, kablolu/kablosuz, Wi-Fi şifresi, fiber/DSL |
| İnternet İstasyonu | 16 | Site adresi, uzantılar, istemci-sunucu, güvenilir haber |

1. kat 7-11. haftayı, 2. kat 12-16. haftayı içerir. Katlar bağımsızdır, istediğinizden başlayabilirsiniz.

- **40 görev (her hafta 4):** Gözlemle, tahmin et, iz sür, düzelt, yeniden test et (27. haftadaki hata ayıklama adımları).
- **10 Bant Vardiyası:** Her odada hızlı sınıflandırma oyunu.
- **Büyük Sipariş:** 8 görevden sonra açılır. Çırak'ın karışık ayarlarındaki 4 hata, sonuca bakılarak bulunur. Sonunda Kalfalık Belgesi verilir. 2. katta bunun yerine **Büyük Gösteri** vardır, sonunda Ustalık Belgesi verilir.
- **Hata Defteri:** "Böyle sanıyordum, şunu gördüm, artık biliyorum."
- **Eski müşteri:** Tamir edilen hata, başka bir odada yeni bir örnekle geri gelir.

- **Oyun Hakkında:** Amaç, nasıl oynanır, faydaları ve dikkat edilecekler, resimli olarak.

## Tahta modu (öğretmen)

Giriş ekranından ya da atölyedeki tahta simgesinden açılır.

1. Öğrenciler Hata Defteri'ndeki **Usta Kodu**'nu söyler, siz girersiniz. Her katın kodu ayrıdır, 2. katınki `2-` ile başlar. Kodda isim yoktur.
2. Sınıfın en çok hata yaptığı iş en üste çıkar.
3. Konuya dokunun, parmak kaldırarak oylayın, "Görelim" deyin, birlikte düzeltin.

## Kayıt

İlerleme yalnızca o tarayıcıda saklanır, hiçbir yere gönderilmez. Bilgisayarlarda dondurma programı varsa yeniden başlatınca kayıt silinir. Öğrenci Usta Kodu'nu not alırsa kaldığı görevden devam eder (Hata Defteri'ndeki yazılar kodla taşınmaz).

## İçeriği değiştirme

1. katın görev metinleri `js/gorevler.js`, 2. katın görevleri, sahneleri ve resimleri `js/kat2.js` içindedir. `kural` ve `donus.sec` listelerinde **ilk satır doğru cevaptır**, oyun sırayı kendisi karıştırır. Görevlerin resimleri aynı sırayla `js/resimli.js` içindeki `G` listesindedir.

```
index.html
css/stil.css
js/cizim.js      çizimler          js/gorevler.js   görevler ve metinler
js/ses.js        ses efektleri     js/app.js        ekranlar ve görev akışı
js/kayit.js      kayıt, Usta Kodu  js/final.js      Büyük Sipariş, belge
js/sahneler.js   tezgâh oyunları   js/tahta.js      tahta modu
js/resimli.js    simgeler, resimli anlatım   js/hakkinda.js   Oyun Hakkında
js/kat2.js       2. kat: 12-16. hafta
fonts/           yazı tipleri (SIL OFL ve Atkinson Hyperlegible lisansları klasörde)
```

Konu sırası Bilişimci Ali 5. sınıf TYMM ders notlarına (bilisimciali.blogspot.com) göredir.

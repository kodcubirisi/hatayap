/* OYUN HAKKINDA: resimli tanıtım sayfası */
var Hakkinda = (function () {
  function kare(no, sahne, ad, renk) { return '<li style="background:' + renk + '"><div class="ksahne">' + sahne + '</div><p><b>' + no + '</b>' + ad + '</p></li>'; }
  function balon(d) { return '<div class="kbalon">' + Res.ciz(d) + '</div>'; }
  function daire(s, ad) { return '<li><span class="madalya">' + Res.ciz(s) + '</span><b>' + ad + '</b></li>'; }
  function dik(s, ad, iyi) { return '<li class="' + (iyi ? 'iyi' : 'kotu') + '">' + Res.ciz(s) + '<b>' + ad + '</b><span class="isaret">' + Res.ciz(iyi ? 'onay' : 'hayir') + '</span></li>'; }
  function ac() {
    var u = Kayit.usta();
    App.ekran(App.ust('Oyun Hakkında', u ? 'atolye' : 'giris') + '<div class="hak">' +
      '<section class="hk1"><h1>Hata yap, gör, tamir et!</h1><div class="uccirak"><figure>' + Ciz.cirak('mutlu', 0) + '<figcaption>Denedi</figcaption></figure><i class="ok"></i><figure>' + Ciz.cirak('saskin', 0) + '<figcaption>Bozdu</figcaption></figure><i class="ok"></i><figure class="altinf">' + Ciz.cirak('mutlu', 12) + '<figcaption>Tamir etti</figcaption></figure></div><p class="hsoz">Çırak işleri karıştıran bir robot. Sen onun ustasısın.</p></section>' +
      '<section class="hk2"><h2>Konular neler?</h2><ul class="hodalar">' + Object.keys(ODALAR).map(function (h) { return '<li>' + Ciz.oda(h) + '<b>' + ODALAR[h].ad + '</b>' + Res.ciz({ 7: 'os klasor cop', 8: 'piksel vektor foto', 9: 't:PNG t:GIF katman', 10: 'kagit yz buyutec', 11: 'sayfason ortala kaydet', 12: 'slayt grafik yz', 13: 'donus nesne oynat', 14: 'ag sunucu dunya', 15: 'kablo wifi anahtarlik', 16: 'websayfa okul buyutec' }[h]) + '<small>' + h + '. hafta</small></li>'; }).join('') + '</ul></section>' +
      '<section class="hk3"><h2>Nasıl oynanır?</h2><ol class="cizgiroman">' +
        kare(1, Ciz.kisi('elif') + balon('usb > oyun cop'), 'Müşteriyi dinle', '#7cc4bd') +
        kare(2, Ciz.cirak('dusun', 0) + balon('usb + supurge'), 'Çırak’ın planına bak', '#ffc53d') +
        kare(3, '<div class="kiki">' + Res.ciz('onay') + '<em>Tutar</em></div><div class="kiki">' + Res.ciz('hayir') + '<em>Tutmaz</em></div>', 'Tahmin et', '#c9a6d3') +
        kare(4, S.tisort(true) + '<span class="hop">Hop!</span>', 'Dene, sonucu gör', '#f6a58a') +
        kare(5, '<div class="donensaat">' + Ciz.ik('zaman') + '</div>', 'Zamanı geri al', '#8ec9e8') +
        kare(6, S.tisort(false) + '<span class="altinr">' + Res.ciz('altin') + '</span>', 'Tamir et, kuralı öğret', '#b5d49a') + '</ol></section>' +
      '<section class="hk4"><h2>Neden bu oyun?</h2><p class="hsoz">Hata yapmak ayıp değil, öğrenmenin yolu.</p><ul class="madalyalar">' +
        daire('simsek > gulen', 'Hatadan korkmazsın') + daire('buyutec', 'Sebebini bulursun') + daire('anahtar', 'Kendin düzeltirsin') + daire('tekkisi > yz', 'Öğreterek öğrenirsin') + daire('kitap > onay', 'Bilgiyi kontrol edersin') + daire('defter', 'Dersi tekrar edersin') + '</ul></section>' +
      '<section class="hk5"><h2>Nelere dikkat etmeli?</h2><ul class="dikkat">' +
        dik('isim', 'Gerçek adını yazma', 0) + dik('maske', 'Usta adı bul', 1) + dik('simsek simsek', 'Rastgele basma', 0) + dik('goz', 'Sonucu izle', 1) + dik('pc > cop', 'Kodunu almadan çıkma', 0) + dik('kalem > t:KOD', 'Usta Kodu’nu not al', 1) + dik('pc goz saat', 'Saatlerce oynama', 0) + dik('oturus', 'Dik otur, ara ver', 1) + '</ul></section>' +
      '<section class="hk6"><h2>Öğretmen için</h2><ol class="ogret">' + [['defter > t:KOD', 'Kodları topla'], ['grafik', 'Ortak hatayı gör'], ['parmak', 'Parmak kaldırarak oyla'], ['tahta > anahtar', 'Birlikte düzeltin']].map(function (x, i) { return '<li>' + Res.ciz(x[0]) + '<b>' + (i + 1) + '. ' + x[1] + '</b></li>'; }).join('') + '</ol><p class="hsoz">İsim toplanmaz. Kayıtlar yalnız bu cihazda kalır.</p><div class="araclar"><button class="arac" data-git="tahta">Tahta modunu aç</button><button class="ana buyuk" data-git="' + (u ? 'atolye' : 'giris') + '">Oyuna başla</button></div></section></div>', 'e-hak');
  }
  return { ac: ac };
})();

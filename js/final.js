/* BÜYÜK SİPARİŞ (1. kat) ve BÜYÜK GÖSTERİ (2. kat): Çırak her şeyi hazırlamış ama ayarların bazıları yanlış.
   Oyun hangi ayarın yanlış olduğunu söylemez. Bas, sonuca bak, sebebini bul, düzelt. */
var Final = (function () {
  var q = S.q, A, kat = 1, A1 = [
    { k: 'usb', ad: 'USB’de yer aç', sec: ['Eski oyunu sil', 'USB’yi biçimlendir'] },
    { k: 'logo', ad: 'Dev afişin logosu', sec: ['Vektörel logo.ai', 'Küçük logo.jpg'] },
    { k: 'tis', ad: 'Tişört logosunu kaydet', sec: ['PNG olarak', 'JPG olarak'] },
    { k: 'yz', ad: 'Davetiye metni (yapay zekâ taslağı)', sec: ['Okul duyurusuyla karşılaştır', 'Olduğu gibi kullan'] },
    { k: 'son', ad: 'Programı 2. sayfaya geçir', sec: ['Sayfa Sonu ekle', '30 kez Enter’a bas'] },
    { k: 'gon', ad: 'Müdür Bey’e gönder', sec: ['.pdf olarak', '.docx olarak'] }], v, sira, baski;
  var A2 = [
    { k: 'bol', ad: 'Sunum metni', sec: ['Slaytlara böl', 'Hepsini tek slayta yaz'] },
    { k: 'gec', ad: 'Geçiş efekti', sec: ['Tümüne Uygula', 'Yalnız 1. slayta ver'] },
    { k: 'tur', ad: 'Sunumu kaydet', sec: ['Gösteri olarak', 'Sunu olarak'] },
    { k: 'mod', ad: 'Modemin yeri', sec: ['Salonun ortası', 'Kiler dolabı'] },
    { k: 'sif', ad: 'Wi-Fi şifresi', sec: ['Güçlü şifre', 'Şifresiz'] },
    { k: 'adr', ad: 'Davetiyedeki site adresi', sec: ['okulumuz.k12.tr', 'k12.tr.okulumuz'] }];
  var M = {
    1: { ad: 'Büyük Sipariş', emir: 'İş emri: Okul Kermesi', not: '5 Mayıs, okul bahçesi. Fotoğraflı dev afiş, yıldızlı kırmızı tişört, iki sayfalık davetiye.', dugme: 'Hepsini bas', bos: 'Baskı makinesi hazır. “Hepsini bas” de, ürünler buraya çıksın.', son: 'Sanırım artık kalfa oluyorum!', belge: 'Kalfalık Belgesi' },
    2: { ad: 'Büyük Gösteri', emir: 'İş emri: Bilişim Şenliği', not: 'Sunum tam ekran başlasın, her slayt efektle geçsin. Konukların tabletleri bağlansın, site açılsın.', dugme: 'Provayı başlat', bos: 'Sahne hazır. “Provayı başlat” de, sonucu burada gör.', son: 'Artık ben de usta oluyorum!', belge: 'Ustalık Belgesi' }
  };
  function bozuk() { return A.filter(function (a) { return v[a.k]; }).length; }
  function ac(k) {
    kat = k; A = k === 2 ? A2 : A1;
    v = {}; sira = {}; baski = 0; S.kaydir(A).forEach(function (a, i) { v[a.k] = i < 4 ? 1 : 0; }); A.forEach(function (a) { sira[a.k] = Math.random() < .5 ? [0, 1] : [1, 0]; });
    App.ekran(App.ust(M[kat].ad, 'atolye') + '<div class="final"><div class="fsol"><div class="kon usak"><div id="cr">' + Ciz.cirak('mutlu', App.altinSay(), App.rutbe()) + '</div><div class="balon robot"><p id="cb"></p></div></div><div class="emir"><h2>' + M[kat].emir + '</h2><p class="ince">' + M[kat].not + '</p>' +
      A.map(function (a) { return '<fieldset><legend>' + a.ad + '</legend>' + sira[a.k].map(function (i) { return '<button class="arac cip" data-ay="' + a.k + '" data-i="' + i + '">' + a.sec[i] + '</button>'; }).join('') + '</fieldset>'; }).join('') + '<button class="ana buyuk tek" id="bas">' + M[kat].dugme + '</button></div></div><div class="fsag" id="cik"></div></div>', 'e-final');
    isaret(); cikti(false); App.konus(q(document, '#cb'), 'Ayarları ben yaptım ama emin değilim. Dene, bak, bozuk olanın sebebini bul!', true);
    S.dinle(q(document, '.emir'), '[data-ay]', function (b) { v[b.dataset.ay] = +b.dataset.i; isaret(); });
    q(document, '#bas').addEventListener('click', function () {
      baski++; Ses.koy(); var c = q(document, '#cik'); c.classList.add('basiliyor');
      App.bekle(function () {
        c.classList.remove('basiliyor'); cikti(true); var n = bozuk(), cr = q(document, '#cr');
        if (!n) { Kayit.usta()[kat === 2 ? 'final2' : 'final'] = 1; Kayit.yaz(); Ses.bayram(); App.konfeti(); cr.innerHTML = Ciz.cirak('mutlu', App.altinSay(), App.rutbe()); App.konus(q(document, '#cb'), 'Hepsi kusursuz! ' + baski + ' denemede bulduk. ' + M[kat].son, true); q(document, '#bas').outerHTML = '<button class="ana buyuk tek" data-git="belge:' + kat + '">' + M[kat].belge + '</button>'; }
        else { Ses.hop(); cr.innerHTML = Ciz.cirak('saskin', App.altinSay(), App.rutbe()); App.konus(q(document, '#cb'), (n === 1 ? 'Çok yaklaştık! Bir şey hâlâ tuhaf.' : n + ' şey ters gitmiş.') + ' Sonuca bak: hangi ayar buna yol açmış olabilir?', true); if (innerWidth < 900) c.scrollIntoView({ behavior: 'smooth' }); }
      }, 900);
    });
  }
  function isaret() { S.qa(document, '[data-ay]').forEach(function (b) { var s = v[b.dataset.ay] === +b.dataset.i; b.classList.toggle('secili', s); b.setAttribute('aria-pressed', s); }); }
  function cikti(var_) {
    var c = q(document, '#cik'); if (!var_) { c.innerHTML = '<div class="bosc"><p>' + M[kat].bos + '</p></div>'; return; }
    if (kat === 2) { cikti2(c); return; }
    var foto = v.usb ? '<div class="yokfoto">Fotoğraf bulunamadı</div>' : '<div class="varfoto">' + Ciz.tezgah + '</div>';
    c.innerHTML = '<figure class="uafis">' + '<div class="afisk"><b>OKUL KERMESİ</b>' + foto + '<canvas id="fl"></canvas><span>5 Mayıs, okul bahçesi</span></div><figcaption>Dev afiş</figcaption></figure>' +
      '<figure>' + S.tisort(!!v.tis) + '<figcaption>Tişört</figcaption></figure>' +
      '<figure class="udav"><div class="sayfalar"><div class="sayfa"><b>Davetiye</b><p>Kermesimiz <strong>' + (v.yz ? '32 Mayıs’ta, okulun çatısında' : '5 Mayıs’ta, okul bahçesinde') + '</strong>. Bekleriz!</p>' + (v.son ? '<div class="enterler">' + new Array(6).join('<i>¶</i>') + '</div>' : '') + '</div><div class="sayfa">' + (v.son ? '<i class="para">¶</i><i class="para">¶</i><i class="para">¶</i>' : '') + '<b class="' + (v.son ? 'kaydi' : '') + '">Program</b><p>10.00 Açılış</p><p>11.00 Yarışma</p></div></div><figcaption>Davetiye</figcaption></figure>' +
      '<figure><div class="monitor kucukm"><div class="ekran"><div class="belgeac ' + (v.gon ? 'bozuk' : '') + '"><b>Kermes davetiyesi</b><p></p><p></p><div class="tb"><i></i><i></i><i></i><i></i></div><p></p><em>İmza</em></div></div></div><figcaption>Müdür Bey’in ekranı</figcaption></figure>';
    var f = q(c, '#fl'), n = v.logo ? 18 : 300; f.width = f.height = n; S.logoCiz(f.getContext('2d'), n); f.style.imageRendering = v.logo ? 'pixelated' : 'auto';
  }
  function cikti2(c) {
    var ic = v.bol ? '<div class="slayt dolus">' + new Array(9).join('<span>Bilişim hayatımızda çok önemli bir yere sahiptir</span>') + '</div>' : '<div class="slayt acik3"><span>Bilişim Şenliği</span>' + Res.ciz('pc dunya') + '</div>', m = v.mod ? 1 : 4;
    c.innerHTML = '<figure><div class="monitor kucukm"><div class="ekran ' + (v.tur ? 'duzen' : 'tamek2') + '">' + (v.tur ? '<div class="menuc"><i></i><i></i><i></i><i></i></div><div class="solc"><i></i><i></i><i></i></div>' : '') + ic + '</div></div><figcaption>Sahne ekranı</figcaption></figure>' +
      '<figure><div class="serit5 dort">' + [1, 2, 3, 4].map(function (i) { var e = !v.gec || i === 1; return '<div class="slayt ' + (e ? 'gecti' : 'dur') + '" style="animation-delay:' + i * .25 + 's"><b>' + i + '</b>' + (e ? '<i class="yil">★</i>' : '') + '</div>'; }).join('') + '</div><figcaption>Slaytlar geçerken</figcaption></figure>' +
      '<figure><div class="konuklar">' + ['tablet', 'telefon', 'pc'].map(function (x) { return '<span>' + Res.ciz(x) + S.k2.cubuk(m) + '</span>'; }).join('') + '</div>' + (v.sif ? '<div class="yabanci">' + ['can', 'usta', 'teyze'].map(function (x) { return Ciz.kisi(x); }).join('') + '<b>Ağda 3 yabancı var</b></div>' : '<div class="yabanci iyi">' + Res.ciz('anahtarlik') + '<b>Ağda yalnız konuklar var</b></div>') + '<figcaption>Konukların Wi-Fi’ı</figcaption></figure>' +
      '<figure><div class="tarayici"><p>' + A2[5].sec[v.adr] + '</p>' + Res.ciz(v.adr ? 'webyok' : 'websayfa') + '<b>' + (v.adr ? 'Siteye ulaşılamıyor' : 'Hoş geldiniz!') + '</b></div><figcaption>Şenlik sitesi</figcaption></figure>';
  }
  function belge(k) {
    kat = k;
    var u = Kayit.usta(), t = new Date(), d = u.defter.filter(function (x) { return x.o && (kat === 2) === (x.no > 19); }).length;
    App.ekran(App.ust(M[kat].belge, 'atolye') + '<div class="belgew"><div class="belge"><p>Çavuşoğlu İsmail Yeşilyurt İmam Hatip Ortaokulu</p><h1>' + M[kat].belge + '</h1><div class="brob">' + Ciz.cirak('mutlu', App.altinSay(), kat) + '</div><p><strong>Çırak</strong>, ustası <strong>' + App.kac(u.ad) + '</strong> yanında ' + (kat === 2 ? 'sunumları, bilgisayar ağlarını ve interneti öğrenerek <strong>usta</strong>' : 'dosyaları, pikselleri, formatları ve belgeleri öğrenerek <strong>kalfa</strong>') + ' olmuştur.</p><p class="altinp">' + (d ? 'Ustası ' + d + ' hata yaptı ve ' + (d > 1 ? 'hepsini' : 'onu') + ' tamir etti.' : 'Ustası her işte sebebini gösterdi.') + '</p><p class="ince">' + ('0' + t.getDate()).slice(-2) + '.' + ('0' + (t.getMonth() + 1)).slice(-2) + '.' + t.getFullYear() + '</p></div>' + (window.self === window.top ? '<button class="ana buyuk yazdir" id="yz">Yazdır</button>' : '') + '</div>', 'e-belge');
    if (q(document, '#yz')) q(document, '#yz').addEventListener('click', function () { try { window.print(); } catch (e) { } });
  }
  return { ac: ac, belge: belge };
})();

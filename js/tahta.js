/* TAHTA MODU: sınıfın ortak hataları ve parmak kaldırarak oylama. İnternet gerekmez, isim görünmez. */
var Tahta = (function () {
  var q = S.q;
  function dokum() { var t = GOREVLER.map(function () { return 0; }), y = { 1: 0, 2: 0 }; Kayit.v.sinif.forEach(function (k) { var r = Kayit.coz(k); if (!r) return; y[r.kat]++; for (var i in r.hata) t[i]++; }); return { t: t, k: y, n: y[1] + y[2] }; }
  var kat = 0;
  function ac() {
    var d = dokum(), l = GOREVLER.filter(function (g) { return !kat || App.katNo(g.h) === kat; }).map(function (g) { var m = d.k[App.katNo(g.h)]; return { g: g, n: d.t[g.no], m: m, o: m ? d.t[g.no] / m : 0 }; }); if (d.n) l.sort(function (a, b) { return b.o - a.o || a.g.no - b.g.no; });
    App.ekran(App.ust('Tahta modu', Kayit.usta() ? 'atolye' : 'giris') + '<div class="tahta"><section class="kodlar"><h2>Sınıfın en değerli hatası</h2><p>Öğrencilerin Usta Kodlarını girin. Kodlarda isim yoktur.</p><form id="kf"><div class="satir"><input id="kk" autocomplete="off" placeholder="XXXXX-XXXXX" aria-label="Usta Kodu"><button class="ana">Ekle</button></div></form><p id="kn" aria-live="polite">' + (d.n ? d.n + ' kod girildi.' : 'Henüz kod girilmedi. Kod girmeden de aşağıdan konu seçebilirsiniz.') + '</p>' + (d.n ? '<button class="duzyazi" id="tm">Yeni sınıf: kodları temizle</button>' : '') + '</section>' +
      '<section><div class="katlar" role="group" aria-label="Kat seç">' + ['Hepsi', '1. kat: 7-11', '2. kat: 12-16'].map(function (x, i) { return '<button data-tk="' + i + '" aria-pressed="' + (i === kat) + '" class="' + (i === kat ? 'secili' : '') + '"><b>' + x + '</b></button>'; }).join('') + '</div><div class="tlist">' + l.map(function (x, i) { var h = x.g.hatalar, s = h[Object.keys(h)[0]][0]; return '<button class="tk ' + (d.n && i === 0 && x.n ? 'birinci' : '') + '" data-tg="' + x.g.no + '" style="--r:' + ODALAR[x.g.h].renk + '"><small>' + x.g.h + '. hafta, ' + x.g.ad + '</small>' + Res.ciz(Res.G[x.g.no].p) + '<b>“' + s + '”</b>' + (x.m ? '<span class="cub"><i style="width:' + Math.round(x.o * 100) + '%"></i></span><small>' + x.m + ' ustadan ' + x.n + ' kişi</small>' : '') + '</button>'; }).join('') + '</div></section></div>', 'e-tahta');
    S.dinle(q(document, '.tahta .katlar'), '[data-tk]', function (b) { kat = +b.dataset.tk; ac(); });
    q(document, '#kf').addEventListener('submit', function (e) { e.preventDefault(); var k = q(document, '#kk').value.trim().toUpperCase(); if (!Kayit.coz(k)) { q(document, '#kn').textContent = 'Bu kod tutmadı, harfleri kontrol edin.'; return; } Kayit.v.sinif.push(k); Kayit.yaz(); Ses.koy(); ac(); q(document, '#kk').focus(); });
    var t = q(document, '#tm'); if (t) t.addEventListener('click', function () { Kayit.v.sinif = []; Kayit.yaz(); ac(); });
    S.dinle(q(document, '.tlist'), '[data-tg]', function (b) { konu(GOREVLER[b.dataset.tg]); });
  }
  function konu(g) {
    App.kur(g, 'tahta'); document.getElementById('app').className = 'e-gorev e-sinif'; q(document, '.adimlar').remove(); App.robot('dusun'); App.sahne(g, {}); q(document, '.sahne').classList.add('dur');
    App.konus(q(document, '#mb'), g.siparis, false, function () { App.konus(q(document, '#cb'), g.plan, true, null, Res.G[g.no].p); }, Res.G[g.no].s);
    var o = [0, 0];
    App.alt('<div class="soru oy"><b>Parmak kaldıralım: Çırak’ın planı tutar mı?</b><div class="araclar">' + ['Tutar', 'Tutmaz'].map(function (x, i) { return '<div class="oyk"><span>' + x + '</span><button class="yuvar" data-o="' + i + '" data-d="-1" aria-label="' + x + ' azalt">−</button><output>0</output><button class="yuvar" data-o="' + i + '" data-d="1" aria-label="' + x + ' artır">+</button></div>'; }).join('') + '<button class="arac ana" data-gor="1">Görelim</button></div></div>');
    S.dinle(q(document, '.oy'), '[data-o]', function (b) { var i = +b.dataset.o; o[i] = Math.max(0, o[i] + +b.dataset.d); S.qa(document, '.oyk output')[i].textContent = o[i]; });
    S.dinle(q(document, '.oy'), '[data-gor]', function () {
      App.alt(''); App.robot('mutlu'); var s = App.sahne(g, { hata: function (a) {
        App.robot('saskin'); App.konus(q(document, '#cb'), 'Hop! Sizce neden böyle oldu?', true);
        App.alt('<div class="sonuc bozuk"><div><b>Ne oldu?</b><p>' + g.hatalar[a][1] + '</p></div><button class="arac" data-kr="1">Kuralı göster</button><button class="ana buyuk" data-dn="1">Birlikte düzeltelim</button></div>');
        S.dinle(q(document, '.sonuc'), '[data-kr]', function (b) { b.outerHTML = '<div class="kuralp resk">' + Res.ciz(Res.G[g.no].k[0]) + '<span>' + g.kural[0][0] + '</span></div>'; });
        S.dinle(q(document, '.sonuc'), '[data-dn]', dene);
      }, oldu: function () { } }); q(document, '.sahne').classList.add('dur'); App.bekle(function () { s.demo(); }, 600);
    });
    function dene() { Ses.geri(); App.alt(''); App.robot('normal'); App.konus(q(document, '#cb'), 'Tahtaya bir usta gelsin!', true); App.sahne(g, { hata: function (a) { App.robot('saskin'); App.alt('<div class="sonuc bozuk"><div><b>Ne oldu?</b><p>' + g.hatalar[a][1] + '</p></div><button class="ana buyuk" data-dn="1">Bir daha deneyelim</button></div>'); S.dinle(q(document, '.sonuc'), '[data-dn]', dene); }, oldu: function () { Ses.oldu(); App.robot('mutlu'); App.konus(q(document, '#cb'), 'Oldu! Teşekkürler ustalar.', true); App.alt('<div class="sonuc"><div class="kuralp resk">' + Res.ciz(Res.G[g.no].k[0]) + '<span>' + g.kural[0][0] + '</span></div><button class="ana buyuk" data-git="tahta">Başka hata seç</button></div>'); } }); }
  }
  return { ac: ac };
})();

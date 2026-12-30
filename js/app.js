/* Uygulama: ekranlar ve görev akışı */
var App = (function () {
  var kok = document.getElementById('app'), q = S.q, qa = S.qa, tur = 0, TANIT = 8;
  function kac(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function u() { return Kayit.usta(); }
  function say(o) { return Object.keys(o).length; }
  function katNo(h) { return h < 12 ? 1 : 2; }
  function rutbe() { var k = u(); return k ? k.final2 ? 2 : k.final ? 1 : 0 : 0; }
  function katBitti(k) { return GOREVLER.filter(function (g) { return katNo(g.h) === k && u().bitti[g.no]; }).length; }
  function altinSay() { return GOREVLER.filter(function (g) { return u() && u().bitti[g.no] === 'altin'; }).length; }
  function bekle(f, ms) { var t = tur; setTimeout(function () { if (t === tur) f(); }, ms); }
  function ekran(html, cls) { tur++; qa(document, '.konfeti,.zamanm').forEach(function (x) { x.remove(); }); kok.className = cls || ''; kok.innerHTML = html; window.scrollTo(0, 0); }
  function ust(baslik, geri, ek) {
    return '<header class="ust"><button class="yuvar" data-git="' + geri + '" aria-label="Geri">' + Ciz.ik('geri') + '</button><b class="ubas">' + baslik + '</b>' + (ek || '') + '<button class="yuvar" data-ses aria-label="Sesi aç veya kapat">' + Ciz.ik(Kayit.v.ses ? 'ses' : 'sessiz') + '</button></header>';
  }
  // Konuşma balonu: harf harf yazar, dokununca tamamlar
  function konus(el, yazi, robot, bitince, resim) {
    var r = el.previousElementSibling; if (r && r.className === 'bres') r.innerHTML = resim ? Res.ciz(resim) : '';
    var i = 0, t = tur, no = (el._no || 0) + 1, durdu = false; el._no = no; el.setAttribute('aria-label', yazi);
    function son() { if (durdu) return; durdu = true; el.textContent = yazi; if (bitince) bitince(); }
    el.onclick = son;
    (function adim() { if (durdu || t !== tur || el._no !== no) return; i += 2; el.textContent = yazi.slice(0, i); if (i % 6 === 0) Ses.konus(i, robot); if (i >= yazi.length) son(); else setTimeout(adim, 28); })();
  }
  function konfeti() { var d = document.createElement('div'); d.className = 'konfeti'; for (var i = 0; i < 36; i++) d.innerHTML += '<i style="left:' + (i * 2.8) + '%;animation-delay:' + (i % 9) * .09 + 's;background:' + ['#ffc53d', '#e4572e', '#7cc4bd', '#fff'][i % 4] + '"></i>'; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 3600); }

  /* ---------- Giriş ---------- */
  function giris() {
    var l = Object.keys(Kayit.v.ustalar);
    ekran('<div class="kapi"><div class="kapisol"><h1>Çırak’ın Atölyesi</h1><div class="alt resalt">' + Res.ciz('el > simsek > saatgeri > altin') + '<p>Dene, boz, geri al, tamir et!</p></div>' +
      '<form id="gf"><label for="ad">Usta adın ne olsun?</label><div class="satir"><input id="ad" maxlength="16" autocomplete="off" placeholder="Örnek: Yıldız Usta"><button class="ana buyuk">Kapıyı aç</button></div><p class="ince">Gerçek adını yazma, kendine bir usta adı bul.</p></form>' +
      (l.length ? '<div class="ustalar"><p>Bu cihazdaki ustalar</p>' + l.slice(-12).map(function (a) { return '<button data-usta="' + kac(a) + '">' + Ciz.ik('kisi') + kac(a) + '</button>'; }).join('') + '</div>' : '') +
      '<details><summary>Usta Kodum var, kaldığım yerden devam edeceğim</summary><div class="satir"><input id="kd" maxlength="14" autocomplete="off" placeholder="XXXXX-XXXXX" aria-label="Usta Kodu"><button id="kb" type="button">Devam et</button></div><p class="ince" id="ks" aria-live="polite"></p></details>' +
      '<div class="satir alts"><button type="button" class="hakd" data-git="hakkinda">' + Res.ciz('soru') + 'Oyun Hakkında</button><button type="button" data-git="tahta">' + Res.ciz('tahta') + 'Tahta modu</button></div></div><div class="kapisag">' + Ciz.cirak('mutlu', 6) + '</div></div>', 'e-giris');
    q(kok, '#gf').addEventListener('submit', function (e) { e.preventDefault(); var a = q(kok, '#ad').value.trim(); if (!a) { q(kok, '#ad').focus(); return; } Kayit.sec(a); Ses.oldu(); atolye(); });
    q(kok, '#kb').addEventListener('click', function () {
      var r = Kayit.coz(q(kok, '#kd').value), a = q(kok, '#ad').value.trim(); if (!r) { q(kok, '#ks').textContent = 'Bu kod tutmadı. Harflerini bir daha kontrol et.'; return; }
      if (!a) { q(kok, '#ks').textContent = 'Kod doğru! Şimdi yukarıya usta adını yaz ve yeniden dokun.'; q(kok, '#ad').focus(); return; }
      Kayit.isle(Kayit.sec(a), r); atolye();
    });
  }

  /* ---------- Atölye (ana ekran) ---------- */
  function siradaki(k) { for (var i = 0; i < GOREVLER.length; i++) if (katNo(GOREVLER[i].h) === k && !u().bitti[i]) return GOREVLER[i]; return null; }
  function atolye(not) {
    if (!u()) return giris();
    var kat = u().kat || 1, n = katBitti(kat), s = siradaki(kat), a = altinSay(), acik = n >= TANIT, fin = u()[kat === 2 ? 'final2' : 'final'];
    var soz = not || (fin ? (kat === 2 ? 'Artık ben de ustayım! Sayende.' : 'Kalfa oldum usta! 2. katta yeni işler var.') : !n && kat === 2 ? '2. kata hoş geldin! Burada sunumlar, ağlar ve internet var.' : !n ? 'Hoş geldin usta! Ben Çırak. Biraz karıştırırım ama çabuk öğrenirim!' : a ? 'Bak, ' + a + ' altın çizgim var! Hepsi tamir ettiğimiz hatalar.' : 'Denemekten çekinme, zaman makinesi hazır!');
    ekran('<header class="ust seffaf"><button class="duzyazi beyaz" data-git="giris">' + Ciz.ik('kisi') + kac(u().ad) + '</button><span class="bosluk"></span><button class="duzyazi beyaz" data-git="hakkinda">' + Ciz.ik('soru') + '<span>Hakkında</span></button><button class="duzyazi beyaz" data-git="defter">' + Ciz.ik('defter') + '<span>Hata Defteri</span></button><button class="yuvar" data-git="tahta" aria-label="Tahta modu">' + Ciz.ik('tahta') + '</button><button class="yuvar tamb" data-tam aria-label="Tam ekran">' + Ciz.ik('tam') + '</button><button class="yuvar" data-ses aria-label="Sesi aç veya kapat">' + Ciz.ik(Kayit.v.ses ? 'ses' : 'sessiz') + '</button></header>' +
      '<div class="dukkan"><h1 class="tabela">Çırak’ın Atölyesi</h1><div class="katlar" role="group" aria-label="Kat seç">' + [1, 2].map(function (k) { return '<button data-kat="' + k + '" aria-pressed="' + (k === kat) + '" class="' + (k === kat ? 'secili' : '') + '"><b>' + k + '. kat</b><span>' + (k === 1 ? '7-11' : '12-16') + '. hafta</span><small>' + katBitti(k) + '/20</small></button>'; }).join('') + '</div><div class="bina">' + Object.keys(ODALAR).filter(function (h) { return katNo(h) === kat; }).map(function (h) {
        var o = ODALAR[h], l = GOREVLER.filter(function (g) { return g.h == h; });
        return '<button class="oda" data-oda="' + h + '" style="--r:' + o.renk + '">' + Ciz.oda(h) + '<span class="plaka"><b>' + o.ad + '</b><small>' + h + '. hafta</small></span><span class="lambalar" aria-label="' + l.filter(function (g) { return u().bitti[g.no]; }).length + ' / 4 iş bitti">' + l.map(function (g) { return '<i class="' + (u().bitti[g.no] || '') + '"></i>'; }).join('') + '<i class="kare ' + (u().bant[h] ? 'usta' : '') + '"></i></span></button>';
      }).join('') + '<button class="oda kepenk ' + (acik ? 'acik' : '') + '" data-git="final:' + kat + '"' + (acik ? '' : ' disabled') + '><span class="kapak">' + (acik ? (kat === 2 ? Res.ciz('megafon') : Ciz.logo()) : Ciz.ik('kilit')) + '</span><span class="plaka"><b>' + (kat === 2 ? 'Büyük Gösteri' : 'Büyük Sipariş') + '</b><small>' + (acik ? (fin ? 'Tamamlandı' : 'Kapı açıldı!') : (TANIT - n) + ' iş daha bitir') + '</small></span></button></div>' +
      '<div class="zemin">' + Ciz.cirak(not || n ? 'mutlu' : 'normal', a, rutbe()) + '<div class="balon robot"><p id="bs"></p>' + (s ? '<button class="ana buyuk" data-gorev="' + s.no + '">' + (n ? 'Sıradaki iş: ' : 'İlk iş: ') + s.ad + '</button>' : '<button class="ana buyuk" data-git="' + (fin ? 'belge' : 'final') + ':' + kat + '">' + (fin ? (kat === 2 ? 'Ustalık Belgesi' : 'Kalfalık Belgesi') : kat === 2 ? 'Büyük Gösteri’ye başla' : 'Büyük Sipariş’e başla') + '</button>') + '</div></div></div>', 'e-atolye');
    konus(q(kok, '#bs'), soz, true);
  }
  function oda(h) {
    u().kat = katNo(h);
    var o = ODALAR[h], b = u().bant[h];
    ekran(ust(o.ad, 'atolye') + '<div class="odaic" style="--r:' + o.renk + '"><div class="odares">' + Ciz.oda(h) + '<p><b>' + h + '. hafta</b> ' + o.konu + '</p></div><div class="fisler">' + GOREVLER.filter(function (g) { return g.h == h; }).map(function (g) {
      var d = u().bitti[g.no]; return '<button class="fis" data-gorev="' + g.no + '">' + Ciz.kisi(g.kim) + '<span><b>' + g.ad + '</b>' + Res.ciz(Res.G[g.no].s) + '</span><em class="rz ' + (d || '') + '">' + (d === 'altin' ? 'Altın Tamir' : d ? 'Usta Gözü' : 'Bekliyor') + '</em></button>';
    }).join('') + '<button class="fis bantf" data-bant="' + h + '">' + Ciz.ik('bant') + '<span><b>Bant Vardiyası</b><small>' + BANT[h].soru + '</small></span><em class="rz ' + (b ? 'usta' : '') + '">' + (b ? (b.seri ? 'En uzun seri ' + b.seri : 'Bitti') : 'Hızlı oyun') + '</em></button></div></div>', 'e-oda');
  }

  /* ---------- Görev akışı ---------- */
  var ADIM = ['Gözlemle', 'Tahmin et', 'İz sür', 'Düzelt', 'Yeniden test et'];
  function kur(g, geri) {
    ekran(ust(g.ad, geri, '<ol class="adimlar">' + ADIM.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ol>') +
      '<div class="gorev" style="--r:' + ODALAR[g.h].renk + '"><div class="ekip"><div class="kon musteri">' + Ciz.kisi(g.kim) + '<div class="balon"><div class="bres"></div><p id="mb"></p></div></div><div class="kon usak"><div id="cr"></div><div class="balon robot"><div class="bres"></div><p id="cb"></p></div></div></div><div class="tezgah"><div id="sh"></div><div id="alt" aria-live="polite"></div></div></div>', 'e-gorev');
  }
  function adim(n) { qa(kok, '.adimlar li').forEach(function (l, i) { l.className = i < n ? 'gecti' : i === n ? 'simdi' : ''; }); }
  function robot(m) { q(kok, '#cr').innerHTML = Ciz.cirak(m, altinSay(), rutbe()); }
  function sahne(g, c) { var k = q(kok, '#sh'); k.innerHTML = ''; var el = document.createElement('div'); el.className = 'sahne'; k.appendChild(el); var bitti = false; return g.sahne(el, { hata: function (a, ms) { if (bitti) return; bitti = true; el.classList.add('dur'); bekle(function () { c.hata(a); }, ms); }, oldu: function (ms) { if (bitti) return; bitti = true; el.classList.add('dur'); bekle(c.oldu, ms); } }); }
  function alt(h) { var a = q(kok, '#alt'); a.innerHTML = h; if (h) setTimeout(function () { try { var r = a.getBoundingClientRect(); if (r.bottom > innerHeight) a.scrollIntoView({ block: 'end', behavior: 'smooth' }); } catch (e) { } }, 60); return a; }
  function geriSar(f) {
    Ses.geri(); var d = document.createElement('div'); d.className = 'zamanm'; d.innerHTML = '<div>' + Ciz.ik('zaman') + '<b>Zaman geri alınıyor</b></div>'; document.body.appendChild(d); q(kok, '#sh').classList.add('sariliyor');
    var t = tur; setTimeout(function () { d.remove(); if (t === tur) { q(kok, '#sh').classList.remove('sariliyor'); f(); } }, 950);
  }
  function deftere(g, sandim, gordum) { var d = u().defter; for (var i = 0; i < d.length; i++) if (d[i].no === g.no && d[i].s === sandim) return; d.push({ no: g.no, s: sandim, g: gordum, o: '' }); u().hata[g.no] = 1; Kayit.yaz(); }

  function gorev(no) {
    var g = GOREVLER[no], r = Res.G[no], d = donusAra(g); if (d) return donus(d, function () { gorev(no); });
    var hs = 0, IYI = ['Hop! İyi ki denedik.', 'İşte şimdi bir şey öğrendik!', 'Olsun! Sebebini gördük ya.', 'Ustalar da böyle öğrenir.'];
    kur(g, 'oda:' + g.h); robot('normal'); adim(0); sahne(g, {}); q(kok, '.sahne').classList.add('dur');
    konus(q(kok, '#mb'), g.siparis, false, function () { bekle(function () { konus(q(kok, '#cb'), g.plan, true, sor, r.p); robot('dusun'); }, 250); }, r.s);
    function sor() {
      adim(1); alt('<div class="soru"><b>Bu plan tutar mı?</b><div class="buyukres">' + Res.ciz(r.p) + '</div><div class="araclar"><button class="arac resd" data-t="1">' + Res.ciz('onay') + 'Tutar, denesin</button><button class="arac resd" data-t="0">' + Res.ciz('hayir') + 'Tutmaz, ben yaparım</button></div></div>');
      S.dinle(q(kok, '.soru'), '[data-t]', function (b) { alt(''); adim(2); if (b.dataset.t === '1') { konus(q(kok, '#cb'), 'Yaşasın! İzle beni usta!', true); robot('mutlu'); bekle(function () { var s = sahne(g, { hata: bozuldu, oldu: dene }); q(kok, '.sahne').classList.add('dur'); bekle(function () { s.demo(); }, 500); }, 700); } else { konus(q(kok, '#cb'), 'Tamam usta, sen göster ben izleyeyim.', true); robot('normal'); dene(); } });
    }
    function dene() { q(kok, '.tezgah').classList.add('sira'); sahne(g, { hata: bozuldu, oldu: oldu }); }
    function bozuldu(a) {
      var h = g.hatalar[a]; hs++; deftere(g, h[0], h[1]); robot('saskin'); konus(q(kok, '#cb'), IYI[(hs - 1 + g.no) % 4], true); adim(3);
      alt('<div class="sonuc bozuk"><span class="hopres">' + Res.ciz('simsek') + '</span><div><b>Hop!</b><p>' + h[1] + '</p></div><button class="ana buyuk" data-z="1">' + Ciz.ik('zaman') + 'Zamanı geri al</button></div>');
      S.dinle(q(kok, '.sonuc'), '[data-z]', function (b) { b.disabled = true; geriSar(function () { alt(''); robot('normal'); konus(q(kok, '#cb'), 'Başa döndük. Başka yol dene!', true); dene(); }); });
    }
    function oldu() {
      Ses.oldu(); robot('mutlu'); adim(4); q(kok, '.tezgah').classList.remove('sira'); konus(q(kok, '#mb'), ['Harika, tam istediğim!', 'Elinize sağlık ustam!', 'Süper oldu, teşekkürler!'][g.no % 3], false);
      konus(q(kok, '#cb'), 'Vay! Bana da öğret usta!', true);
      alt('<button class="ana buyuk tek" data-o="1">Çırak’a öğret</button>'); S.dinle(q(kok, '#alt'), '[data-o]', function () { ogret({}); });
    }
    function ogret(yok) {
      var k = S.kaydir(g.kural.map(function (x, i) { return i; }));
      q(kok, '#sh').innerHTML = '<div class="sahne ders"><div class="sinavd">' + Res.ciz(r.n) + '<p><b>Çırak’ın yeni işi</b>' + g.sinav + '</p></div><h3>Hangi kuralı öğretirsin?</h3><div class="kurallar">' + k.map(function (i) { return '<button class="kural" data-k="' + i + '"' + (yok[i] ? ' disabled' : '') + '>' + Res.ciz(r.k[i]) + '<span>' + g.kural[i][0] + '</span>' + '</button>'; }).join('') + '</div></div>'; alt('');
      S.dinle(q(kok, '.ders'), '[data-k]', function (b) {
        var i = +b.dataset.k; qa(kok, '.kural').forEach(function (x) { x.disabled = true; }); b.classList.add('secili'); konus(q(kok, '#cb'), 'Anladım, deniyorum!', true, null, r.k[i]); robot('dusun');
        bekle(function () {
          if (i === 0) return bitir();
          hs++; Ses.hop(); deftere(g, g.kural[i][0], g.kural[i][1]); robot('saskin'); konus(q(kok, '#cb'), 'Öğrettiğin gibi yaptım ama olmadı!', true);
          alt('<div class="sonuc bozuk"><span class="hopres">' + Res.ciz('simsek') + '</span><div><b>Hop!</b><p>' + g.kural[i][1] + '</p></div><button class="ana buyuk" data-z="1">' + Ciz.ik('zaman') + 'Başka kural öğret</button></div>');
          S.dinle(q(kok, '.sonuc'), '[data-z]', function (z) { z.disabled = true; geriSar(function () { yok[i] = 1; robot('normal'); ogret(yok); }); });
        }, 1500);
      });
    }
    function bitir() {
      var altin = hs > 0 || u().bitti[g.no] === 'altin'; u().defter.forEach(function (d) { if (d.no === g.no) d.o = g.kural[0][0]; });
      u().bitti[g.no] = altin ? 'altin' : 'usta'; Kayit.yaz(); if (altin) Ses.altin(); else Ses.oldu(); robot('mutlu'); if (altin) q(kok, '#cr .cirak').classList.add('parla');
      konus(q(kok, '#cb'), altin ? 'Bak, yeni altın çizgim!' : 'Bir bakışta anladın usta!', true); qa(kok, '.adimlar li').forEach(function (l) { l.className = 'gecti'; });
      var s = siradaki(katNo(g.h));
      q(kok, '#sh').innerHTML = '<div class="sahne bitis"><div class="rozet ' + (altin ? 'altin' : '') + '"><b>' + (altin ? 'Altın Tamir' : 'Usta Gözü') + '</b></div><div class="kuralp resk">' + Res.ciz(r.k[0]) + '<span>' + g.kural[0][0] + '</span></div>' + (hs ? '<p>' + hs + ' hata yaptın, ' + (hs > 1 ? 'hepsini' : 'onu da') + ' tamir ettin.</p>' : '') + '</div>';
      alt('<div class="araclar"><button class="arac" data-git="oda:' + g.h + '">Odaya dön</button>' + (s ? '<button class="arac ana" data-gorev="' + s.no + '">Sıradaki iş: ' + s.ad + '</button>' : '<button class="arac ana" data-git="atolye">Atölyeye dön</button>') + '</div>');
    }
  }
  // Tamir edilen hata, başka odada yeni bir örnekle geri gelir
  function donusAra(g) { for (var i = 0; i < GOREVLER.length; i++) { var x = GOREVLER[i]; if (u().bitti[i] === 'altin' && !u().donen[i] && x.h !== g.h) return x; } return null; }
  function donus(g, sonra) {
    var k = S.kaydir([0, 1, 2]); kur(g, 'atolye'); q(kok, '.ubas').textContent = 'Eski müşteri geri geldi!'; q(kok, '.adimlar').remove(); robot('dusun');
    konus(q(kok, '#mb'), 'Yine ben! Bir sorum daha var.', false, null, Res.G[g.no].s); konus(q(kok, '#cb'), 'Bu işi hatırlıyorum usta!', true);
    q(kok, '#sh').innerHTML = '<div class="sahne ders"><div class="buyukres">' + Res.ciz(Res.G[g.no].d) + '</div><h3>' + g.donus.durum + '</h3><div class="kurallar">' + k.map(function (i) { return '<button class="kural" data-k="' + i + '">' + Res.ciz(Res.G[g.no].c[i]) + '<span>' + g.donus.sec[i][0] + '</span>' + '</button>'; }).join('') + '</div></div>';
    S.dinle(q(kok, '.ders'), '[data-k]', function (b) {
      var i = +b.dataset.k, s = g.donus.sec[i][1];
      if (i === 0) { qa(kok, '.kural').forEach(function (x) { x.disabled = true; }); b.classList.add('secili'); u().donen[g.no] = 1; Kayit.yaz(); Ses.altin(); robot('mutlu'); konus(q(kok, '#cb'), 'Bu tamir sapasağlam usta!', true); alt('<div class="sonuc"><div><p>' + s + '</p></div><button class="ana buyuk" data-d="1">İşe devam</button></div>'); S.dinle(q(kok, '.sonuc'), '[data-d]', sonra); }
      else { b.disabled = true; Ses.hop(); robot('saskin'); konus(q(kok, '#cb'), 'Tamir biraz gevşemiş, bir daha sıkalım!', true); alt('<div class="sonuc bozuk"><div><b>Ne oldu?</b><p>' + s + '</p><p class="ince">Hatırla: ' + g.kural[0][0] + '</p></div></div>'); }
    });
  }

  /* ---------- Bant Vardiyası ---------- */
  function bant(h) {
    var B = BANT[h], kuyruk = S.kaydir(B.p), seri = 0, enseri = 0, x = 0, son = 0, aktif = null, geri = 0, toplam = kuyruk.length, tam = 0, bas = 0, sakin = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
    ekran(ust('Bant Vardiyası', 'oda:' + h) + '<div class="vardiya" style="--r:' + ODALAR[h].renk + '"><h2>' + B.soru + '</h2><div class="sayac"><span id="ka"></span><span id="se"></span></div><div class="bant"><div class="serit2"></div><div id="pa" class="parca"></div></div><p class="ince" id="bn" aria-live="polite">Parça bandın sonuna gelirse düşmez, başa döner.</p><div class="kutular k' + B.kutu.length + '">' + B.kutu.map(function (k, i) { return '<button class="kutu" data-k="' + i + '"><b>' + k + '</b></button>'; }).join('') + '</div><div id="alt"></div></div>', 'e-bant');
    var pa = q(kok, '#pa'), t = tur;
    function yaz() { q(kok, '#ka').textContent = tam + ' / ' + toplam + ' parça'; q(kok, '#se').textContent = seri > 1 ? seri + ' seri!' : ''; }
    function sonraki() { aktif = kuyruk.shift(); x = 0; if (!aktif) return bitti(); pa.innerHTML = B.dosya ? Ciz.dosya(aktif[0]) + '<b>' + aktif[0] + '</b>' : '<b class="kartp">' + aktif[0] + '</b>'; pa.className = 'parca gel'; yer(); yaz(); }
    function yer() { var w = pa.parentNode.clientWidth - pa.offsetWidth; pa.style.transform = 'translateX(' + (sakin ? w / 2 : x * w) + 'px)'; }
    function don(z) { if (t !== tur || !aktif) return; var dt = Math.min(60, z - (son || z)); son = z; if (!sakin) { x += dt / (9500 - Math.min(seri, 8) * 450); if (x >= 1) { kuyruk.push(aktif); seri = 0; q(kok, '#bn').textContent = 'Bu parça başa döndü, birazdan yine gelir.'; sonraki(); } yer(); } if (aktif) requestAnimationFrame(don); }
    function bitti() {
      aktif = null; var sn = Math.round((Date.now() - bas) / 1000), e = u().bant[h] || {}; u().bant[h] = { sure: sn, seri: Math.max(enseri, e.seri || 0) }; Kayit.yaz(); Ses.bayram(); konfeti(); pa.innerHTML = ''; yaz(); q(kok, '.kutular').remove(); q(kok, '#bn').textContent = '';
      q(kok, '#alt').innerHTML = '<div class="bitis"><p class="buyukp">Bant boşaldı!</p><p>En uzun seri: ' + enseri + '. ' + (geri ? geri + ' parça geri geldi, hepsini sonunda doğru kutuya gönderdin.' : 'Hiçbir kutu parçayı geri göndermedi!') + '</p><div class="araclar"><button class="arac" data-bant="' + h + '">Bir daha</button><button class="arac ana" data-git="oda:' + h + '">Odaya dön</button></div></div>';
    }
    S.dinle(q(kok, '.kutular'), '.kutu', function (b) {
      if (!aktif) return;
      if (+b.dataset.k === aktif[1]) { tam++; seri++; enseri = Math.max(enseri, seri); Ses.koy(); b.classList.remove('evet'); void b.offsetWidth; b.classList.add('evet'); q(kok, '#bn').textContent = ''; }
      else { geri++; seri = 0; kuyruk.push(aktif); Ses.hop(); b.classList.remove('hayir'); void b.offsetWidth; b.classList.add('hayir'); q(kok, '#bn').textContent = '“' + aktif[0] + '” ' + B.kutu[b.dataset.k] + ' kutusuna sığmadı, sona geçti. Bir daha düşün!'; }
      sonraki();
    });
    bas = Date.now(); sonraki(); requestAnimationFrame(don);
  }

  /* ---------- Hata Defteri ---------- */
  function sanRes(x) { var g = GOREVLER[x.no]; for (var i = 1; i < 3; i++) if (g.kural[i][0] === x.s) return Res.G[x.no].k[i]; return Res.G[x.no].p; }
  function defter() {
    var d = u().defter, t = d.filter(function (x) { return x.o; }).length;
    ekran(ust('Hata Defteri', 'atolye') + '<div class="defter"><div class="dbas"><h2>' + (d.length ? d.length + ' hata yaptın, ' + (t === d.length ? (t > 1 ? 'hepsini' : 'onu da') : t + ' tanesini') + ' tamir ettin.' : 'Defterin daha boş.') + '</h2><p>' + (d.length ? 'Bu sayfalar senin ustalık yolun.' : 'Her hatan burada resimli bir sayfa olacak.') + '</p><p class="kodk">Usta Kodun ' + [1, 2].filter(function (k) { return k === 1 && !katBitti(2) || katBitti(k); }).map(function (k) { return '<span class="kodt">' + k + '. kat <b>' + Kayit.kod(u(), k) + '</b></span>'; }).join('') + '<small>Not al: başka bilgisayarda bununla devam edersin.</small></p></div>' +
      d.slice().reverse().map(function (x) { return '<article><h3>' + GOREVLER[x.no].ad + '</h3><div class="oncesonra"><div class="once"><b>Böyle sanıyordum</b>' + Res.ciz(sanRes(x)) + '<p>' + x.s + '</p></div><i class="ok"></i>' + (x.o ? '<div class="alt2"><b>Artık biliyorum</b>' + Res.ciz(Res.G[x.no].k[0]) + '<p>' + GOREVLER[x.no].kural[0][0] + '</p></div></div>' : '<div class="yarim"><button class="arac" data-gorev="' + x.no + '">Tamiri bitir</button></div></div>') + '</article>'; }).join('') + '</div>', 'e-defter');
  }

  /* ---------- Yönlendirme ---------- */
  function git(y) {
    var p = y.split(':'); ({ giris: giris, atolye: atolye, oda: function () { oda(p[1]); }, defter: defter, final: function () { Final.ac(+p[1] || 1); }, belge: function () { Final.belge(+p[1] || 1); }, tahta: function () { Tahta.ac(); }, hakkinda: function () { Hakkinda.ac(); } })[p[0]]();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.git) { Ses.tik(); git(d.git); } else if (d.gorev) { Ses.tik(); gorev(+d.gorev); } else if (d.kat) { u().kat = +d.kat; Kayit.yaz(); Ses.koy(); atolye(); } else if (d.oda) { Ses.koy(); oda(d.oda); } else if (d.bant) { Ses.tik(); bant(d.bant); } else if (d.usta) { Kayit.sec(d.usta); Ses.oldu(); atolye(); }
    else if ('ses' in d) { Kayit.v.ses = !Kayit.v.ses; Ses.ayar(Kayit.v.ses); Kayit.yaz(); b.innerHTML = Ciz.ik(Kayit.v.ses ? 'ses' : 'sessiz'); Ses.tik(); }
    else if ('tam' in d) { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () { }); } catch (x) { } }
  });
  Ses.ayar(Kayit.v.ses);
  return { basla: function () { u() ? atolye() : giris(); }, ekran: ekran, ust: ust, konus: konus, konfeti: konfeti, bekle: bekle, sahne: sahne, kur: kur, alt: alt, robot: robot, atolye: atolye, git: git, kac: kac, altinSay: altinSay, rutbe: rutbe, katNo: katNo };
})();

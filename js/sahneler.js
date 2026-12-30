/* Sahneler: her görevin "tezgâh" oyunu.
   Her sahne S.ad(el, c) biçimindedir. c.hata('anahtar') sonucu görülen bir hatayı, c.oldu() başarıyı bildirir.
   Dönüş: { demo: Çırak'ın kendi planını denemesi } */
var S = (function () {
  function q(e, s) { return e.querySelector(s); } function qa(e, s) { return Array.prototype.slice.call(e.querySelectorAll(s)); }
  function arac(l) { return '<div class="araclar">' + l.map(function (x) { return '<button class="arac ' + (x[2] || '') + '" data-a="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
  function dinle(el, sec, f) { el.addEventListener('click', function (e) { var b = e.target.closest(sec); if (b && el.contains(b)) { Ses.tik(); f(b); } }); }
  function pencere(baslik, ic, cls) { return '<div class="pencere ' + (cls || '') + '"><div class="pbas"><i></i><i></i><i></i><b>' + baslik + '</b></div><div class="pic">' + ic + '</div></div>'; }
  function kaydir(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0, t = l[i]; l[i] = l[j]; l[j] = t; } return l; }

  // Logo çizimi (tuvale)
  function logoCiz(x, n) {
    x.save(); x.scale(n / 100, n / 100);
    x.fillStyle = '#1f7a78'; x.fill(new Path2D('M50 4l11 13 17-4 2 17 16 7-8 15 8 15-16 7-2 17-17-4-11 13-11-13-17 4-2-17-16-7 8-15-8-15 16-7 2-17 17 4z'));
    x.fillStyle = '#ffc53d'; x.fill(new Path2D('M30 44h40l-5 28H35z')); x.strokeStyle = '#ffc53d'; x.lineWidth = 5; x.stroke(new Path2D('M34 44q0-20 16-20t16 20'));
    x.fillStyle = '#e4572e'; x.fill(new Path2D('M50 51l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z')); x.restore();
  }

  /* ---------- 7. hafta ---------- */
  function kurulum(el, c) {
    var os = false, app = {};
    function ciz(m) {
      el.innerHTML = '<div class="monitor"><div class="ekran" id="ek">' + (m || (os ? '<div class="masaustu"><b>PARDUS</b>' + Object.keys(app).map(function (a) { return '<span class="uyg">' + a + '</span>'; }).join('') + '</div>' : '<div class="siyah">_<br>Yeni bilgisayar. İçinde hiçbir yazılım yok.</div>')) + '</div></div>' +
        arac([['Oyun', 'Oyunu kur'], ['Resim', 'Resim programını kur'], ['os', 'İşletim sistemini kur (Pardus)']].filter(function (x) { return x[0] === 'os' ? !os : !app[x[0]]; }));
    }
    ciz();
    function yap(a) {
      Ses.koy();
      if (a === 'os') { os = true; ciz(); return; }
      if (!os) { ciz('<div class="siyah hataekran">Kurulum başlatılamadı.<br>İşletim sistemi bulunamadı!<br><span class="titre">:(</span></div>'); c.hata('once', 1100); return; }
      app[a] = 1; ciz(); if (app.Oyun && app.Resim) c.oldu(700);
    }
    dinle(el, '.arac', function (b) { yap(b.dataset.a); });
    return { demo: function () { yap('Oyun'); } };
  }
  function usb(el, c) {
    var d = [['odev.docx', 1], ['aile-foto.jpg', 2], ['sunum.pptx', 1], ['eski-oyun.exe', 11], ['siir.txt', 1]], s = null;
    el.innerHTML = pencere('USB BELLEK (E:)', '<div class="dosyalar">' + d.map(function (x) { return '<button class="dsy" data-f="' + x[0] + '">' + Ciz.dosya(x[0]) + '<span>' + x[0] + '</span><small>' + x[1] + ' GB</small></button>'; }).join('') + '</div><div class="dolu"><i style="width:100%"></i></div><p class="ince" id="bos">16 GB dolu, boş yer kalmadı</p>') +
      arac([['format', 'Biçimlendir'], ['sil', 'Seçili dosyayı sil']]);
    function yap(a) {
      if (a === 'format') { Ses.hop(); qa(el, '.dsy').forEach(function (b, i) { setTimeout(function () { b.classList.add('ucsun'); }, i * 110); }); q(el, '.dolu i').style.width = '0'; q(el, '#bos').textContent = '16 GB boş. Bütün dosyalar silindi!'; c.hata('format', 1500); return; }
      if (!s) { q(el, '#bos').textContent = 'Önce silinecek dosyaya dokun.'; return; }
      var b = q(el, '[data-f="' + s + '"]'); b.classList.add('ucsun'); Ses.koy();
      if (s === 'eski-oyun.exe') { q(el, '.dolu i').style.width = '31%'; q(el, '#bos').textContent = '11 GB yer açıldı, diğer dosyalar yerinde'; c.oldu(1000); }
      else { q(el, '#bos').textContent = s + ' silindi!'; c.hata('yanlis', 1100); }
    }
    dinle(el, '.dsy', function (b) { s = b.dataset.f; qa(el, '.dsy').forEach(function (x) { x.classList.toggle('secili', x === b); }); q(el, '#bos').textContent = s + ' seçildi'; });
    dinle(el, '.arac', function (b) { yap(b.dataset.a); });
    return { demo: function () { yap('format'); } };
  }
  function uzanti(el, c) {
    var u = '?';
    function ciz(ic) {
      el.innerHTML = pencere(ic ? 'Dosya açılıyor' : 'Resimlerim', ic || '<div class="tekdosya">' + Ciz.dosya('kedi.' + u) + '<b>kedi.' + u + '</b></div>') +
        '<p class="ince">Uzantıyı seç, sonra dosyayı aç.</p><div class="araclar">' + ['mp3', 'jpg', 'docx'].map(function (x) { return '<button class="arac cip ' + (x === u ? 'secili' : '') + '" data-u="' + x + '">.' + x + '</button>'; }).join('') + '<button class="arac ana" data-ac="1"' + (u === '?' ? ' disabled' : '') + '>Dosyayı aç</button></div>';
    }
    ciz();
    function ac() {
      if (u === 'jpg') { ciz('<div class="resimac">' + Ciz.kedi + '</div>'); c.oldu(1100); }
      else if (u === 'mp3') { Ses.hop(); ciz('<div class="calar"><b>Müzik çalar</b><div class="dalga duz"></div><p>Bu dosya çalınamıyor.</p></div>'); c.hata('mp3', 1500); }
      else { Ses.hop(); ciz('<div class="kagit karisik">ÿØÿà►♦JFIF☺█▒¶§┼ø╬▓Ð¿♣ÿÛ♠▒░◄Æ§»¼▓Ø╣ÿ♥Ä▒</div>'); c.hata('docx', 1500); }
    }
    dinle(el, '[data-u]', function (b) { u = b.dataset.u; ciz(); }); dinle(el, '[data-ac]', ac);
    return { demo: function () { u = 'mp3'; ciz(); setTimeout(ac, 900); } };
  }
  function cop(el, c) {
    var s = null;
    el.innerHTML = pencere('ÇÖP KUTUSU', '<div class="dosyalar">' + ['eski-liste.xls', 'karne-notlari.docx', 'deneme.txt'].map(function (x) { return '<button class="dsy" data-f="' + x + '">' + Ciz.dosya(x) + '<span>' + x + '</span></button>'; }).join('') + '</div><p class="ince" id="b">3 öğe</p>') + arac([['bosalt', 'Boşalt'], ['geri', 'Geri al']]);
    function yap(a) {
      if (a === 'bosalt') { Ses.hop(); qa(el, '.dsy').forEach(function (x) { x.classList.add('ucsun'); }); q(el, '#b').textContent = 'Çöp kutusu boş.'; c.hata('bosalt', 1300); }
      else if (!s) q(el, '#b').textContent = 'Önce geri alınacak dosyaya dokun.';
      else { var b = q(el, '[data-f="' + s + '"]'); b.classList.add('dondu'); Ses.koy(); if (/karne/.test(s)) { q(el, '#b').textContent = 'Masaüstüne geri döndü!'; c.oldu(1000); } else { q(el, '#b').textContent = s + ' geri döndü ama aranan bu değildi. Diğerlerine bak.'; s = null; } }
    }
    dinle(el, '.dsy', function (b) { s = b.dataset.f; qa(el, '.dsy').forEach(function (x) { x.classList.toggle('secili', x === b); }); });
    dinle(el, '.arac', function (b) { yap(b.dataset.a); });
    return { demo: function () { yap('bosalt'); } };
  }

  /* ---------- 8. hafta ---------- */
  function buyut(el, c) {
    var tur = 'bit', o = 1;
    el.innerHTML = '<div class="afisduvar"><canvas id="lg"></canvas><span class="adam"></span></div>' +
      '<div class="araclar"><button class="arac cip secili" data-t="bit">logo.jpg <small>bitmap</small></button><button class="arac cip" data-t="vek">logo.ai <small>vektörel</small></button></div>' +
      '<label class="surgu">Boyut <input type="range" min="1" max="10" value="1" id="sg" aria-label="Logo boyutu"><b id="ok">1 kat</b></label>' + arac([['bas', 'Dev afişi bas', 'ana']]);
    var cv = q(el, '#lg');
    function ciz() {
      var n = tur === 'bit' ? 26 : 520; cv.width = cv.height = n; var x = cv.getContext('2d'); x.clearRect(0, 0, n, n); logoCiz(x, n);
      cv.style.imageRendering = tur === 'bit' ? 'pixelated' : 'auto'; cv.style.width = (10 + o * 7.6) + '%'; q(el, '#ok').textContent = o + ' kat'; q(el, '#sg').value = o;
      qa(el, '[data-t]').forEach(function (b) { b.classList.toggle('secili', b.dataset.t === tur); });
    }
    ciz(); q(el, '#sg').addEventListener('input', function () { o = +this.value; ciz(); });
    function bas() {
      if (o < 8) { q(el, '#ok').textContent = o + ' kat, afiş için en az 8 kat olsun'; return; }
      Ses.koy(); if (tur === 'bit') c.hata('bitmap', 1300); else c.oldu(1000);
    }
    dinle(el, '[data-t]', function (b) { tur = b.dataset.t; ciz(); }); dinle(el, '[data-a]', bas);
    return { demo: function () { var i = setInterval(function () { o++; ciz(); Ses.tik(); if (o >= 10) { clearInterval(i); setTimeout(bas, 500); } }, 110); } };
  }
  var PR = { '.': '#bfe3e0', k: '#23313f', s: '#ffc53d', r: '#e4572e', b: '#ffffff' };
  var PG = ['............', '..kk....kk..', '.kssk..kssk.', '.kssskksssk.', '.kssssssssk.', '.kskssssksk.', '.kssssssssk.', '.ksssrrsssk.', '.ksbssssbsk.', '..kssssssk..', '...kkkkkk...', '............'];
  function piksel(el, c) {
    var g = PG.map(function (r) { return r.split(''); }), renk = 's';
    [[3, 3, 'r'], [5, 3, 's'], [5, 8, 'r'], [7, 6, 'k'], [2, 8, '.'], [9, 5, 'k']].forEach(function (x) { g[x[0]][x[1]] = x[2]; });
    function tab(d) { return d.map(function (r, y) { return (r.join ? r : r.split('')).map(function (p, x) { return '<i style="background:' + PR[p] + '" data-y="' + y + '" data-x="' + x + '"></i>'; }).join(''); }).join(''); }
    el.innerHTML = '<div class="pikseller"><div><div class="pgrid kucuk">' + tab(PG) + '</div><p class="ince">Aslı</p></div><div><div class="pgrid" id="pg">' + tab(g) + '</div><p class="ince" id="pn">Yanlış renkteki pikselleri bul</p></div></div>' +
      '<div class="araclar boyalar">' + ['s', 'k', 'r', 'b', '.'].map(function (r) { return '<button class="boya ' + (r === 's' ? 'secili' : '') + '" data-r="' + r + '" style="background:' + PR[r] + '" aria-label="' + ({ s: 'sarı', k: 'lacivert', r: 'kırmızı', b: 'beyaz', '.': 'açık mavi' })[r] + '"></button>'; }).join('') + '<button class="arac ana" data-a="bitti">Teslim et</button></div>';
    function kalan() { var n = 0; g.forEach(function (r, y) { r.forEach(function (p, x) { if (p !== PG[y][x]) n++; }); }); return n; }
    function bitti() { var n = kalan(); if (n) { Ses.hop(); q(el, '#pg').classList.add('uzak'); q(el, '#pn').textContent = n + ' pikselin rengi tutmuyor'; c.hata('eksik', 1500); } else c.oldu(700); }
    dinle(el, '.boya', function (b) { renk = b.dataset.r; qa(el, '.boya').forEach(function (x) { x.classList.toggle('secili', x === b); }); });
    q(el, '#pg').addEventListener('click', function (e) { var i = e.target.closest('i'); if (!i) return; g[i.dataset.y][i.dataset.x] = renk; i.style.background = PR[renk]; Ses.koy(); });
    dinle(el, '[data-a]', bitti);
    return { demo: bitti };
  }
  function cozunurluk(el, c) {
    var N = [10, 20, 40, 80, 320], s = 1, src = document.createElement('canvas'); src.width = 320; src.height = 240;
    (function (x) {
      x.fillStyle = '#9fd6d2'; x.fillRect(0, 0, 320, 240); x.fillStyle = '#5c8a4c'; x.fillRect(0, 190, 320, 50); x.fillStyle = '#c8562b'; x.fillRect(30, 60, 260, 135); x.fillStyle = '#7a2d14'; x.beginPath(); x.moveTo(15, 64); x.lineTo(160, 8); x.lineTo(305, 64); x.fill();
      x.fillStyle = '#fff3d6'; x.fillRect(46, 80, 228, 58); x.fillStyle = '#23313f'; x.textAlign = 'center'; x.font = 'bold 27px "Atkinson Hyperlegible",Arial'; x.fillText('KERMES', 160, 106); x.font = 'bold 21px "Atkinson Hyperlegible",Arial'; x.fillText('5 Mayıs, okul bahçesi', 160, 130);
      x.fillStyle = '#23313f'; x.fillRect(136, 150, 48, 45); x.fillStyle = '#ffc53d'; [60, 96, 200, 236].forEach(function (a) { x.fillRect(a, 152, 24, 26); });
    })(src.getContext('2d'));
    el.innerHTML = '<div class="foto"><canvas id="ft"></canvas></div><label class="surgu">Piksel <input type="range" min="0" max="4" value="1" id="sg" aria-label="Piksel sayısı"><b id="ok"></b></label>' + arac([['cek', 'Bu ayarla çek ve bas', 'ana']]);
    var cv = q(el, '#ft');
    function ciz() {
      var n = N[s], w = src, k = 320; cv.width = n; cv.height = n * .75; var x = cv.getContext('2d'); x.imageSmoothingEnabled = true;
      while (k / 2 >= n) { var t = document.createElement('canvas'); k /= 2; t.width = k; t.height = k * .75; t.getContext('2d').drawImage(w, 0, 0, t.width, t.height); w = t; }
      x.drawImage(w, 0, 0, n, n * .75); q(el, '#ok').textContent = (n * n * .75).toLocaleString('tr-TR') + ' piksel'; q(el, '#sg').value = s;
    }
    ciz(); q(el, '#sg').addEventListener('input', function () { s = +this.value; ciz(); Ses.tik(); });
    function cek() { Ses.koy(); cv.parentNode.classList.add('flas'); if (N[s] < 320) c.hata('az', 1300); else c.oldu(900); }
    dinle(el, '[data-a]', cek);
    return { demo: function () { s = 0; ciz(); setTimeout(cek, 800); } };
  }
  // Eşleştirme sahnesi (8. ve 9. haftada kullanılır)
  function eslestir(ayar) {
    return function (el, c) {
      var sec = null, k = {}, et = kaydir(ayar.etiket);
      function ciz() {
        el.innerHTML = '<p class="ince">Önce etikete, sonra koyacağın yere dokun.</p><div class="esler">' + ayar.is.map(function (x, i) { return '<button class="es" data-i="' + i + '"><span class="esres">' + x[1] + '</span><small>' + x[0] + '</small><b class="' + (k[i] ? '' : 'bosyer') + '">' + (k[i] || 'etiket yok') + '</b></button>'; }).join('') + '</div><div class="araclar">' +
          et.map(function (e) { return '<button class="arac cip ' + (sec === e ? 'secili' : '') + '" data-e="' + e + '">' + e + '</button>'; }).join('') + '<button class="arac ana" data-b="1"' + (Object.keys(k).length < ayar.is.length ? ' disabled' : '') + '>' + ayar.dugme + '</button></div><p class="ince" id="so" aria-live="polite"></p>';
      }
      ciz();
      function bitir() {
        var ilk = -1; ayar.is.forEach(function (x, i) { if (k[i] !== x[2]) { q(el, '[data-i="' + i + '"]').classList.add('ters'); if (ilk < 0) ilk = i; } });
        if (ilk < 0) { c.oldu(700); return; }
        Ses.hop(); q(el, '#so').textContent = ayar.sonuc(k[ilk], ayar.is[ilk][2]); c.hata('karisik', 1900);
      }
      dinle(el, '[data-e]', function (b) { sec = b.dataset.e; ciz(); });
      dinle(el, '[data-i]', function (b) { if (!sec) { q(el, '#so').textContent = 'Önce aşağıdan bir etiket seç.'; return; } k[b.dataset.i] = sec; ciz(); });
      dinle(el, '[data-b]', bitir);
      return { demo: function () { ayar.is.forEach(function (x, i) { k[i] = ayar.demo[i]; }); ciz(); setTimeout(bitir, 900); } };
    };
  }

  /* ---------- 9. hafta ---------- */
  function secenek(ayar) { // tek seçimli kayıt sahnesi: seç, gör
    return function (el, c) {
      el.innerHTML = '<div id="gor">' + ayar.bas + '</div>' + arac(ayar.sec);
      function yap(a) { Ses.koy(); var r = ayar.yap[a]; q(el, '#gor').innerHTML = r[0]; qa(el, '.arac').forEach(function (b) { b.classList.toggle('secili', b.dataset.a === a); }); if (r[1]) { setTimeout(Ses.hop, 350); c.hata(r[1], ayar.sure || 1700); } else c.oldu(ayar.sure || 1300); }
      dinle(el, '.arac', function (b) { yap(b.dataset.a); });
      return { demo: function () { yap(ayar.demo); } };
    };
  }
  function tisort(kutu) { return '<svg viewBox="0 0 260 220" class="tisort"><path d="M80 20l-62 34 20 48 26-12v118h132V90l26 12 20-48-62-34q-50 34-100 0z" fill="#e4572e" stroke="#23313f" stroke-width="4" stroke-linejoin="round"/>' + (kutu ? '<rect x="80" y="72" width="100" height="100" fill="#fff"/>' : '') + '<svg x="84" y="76" width="92" height="92" viewBox="0 0 100 100">' + (kutu === 0 ? '' : Ciz.logo().replace(/<\/?svg[^>]*>/g, '')) + '</svg></svg>'; }
  function katman(el, c) {
    var bicim = null;
    function ciz(m) {
      el.innerHTML = m === 'yarin' ? '<p class="gun">Ertesi gün</p><div class="katafis ' + bicim + '" id="ka"><div class="ktm k1"></div><div class="ktm k2">' + Ciz.logo() + '</div><button class="ktm k3" data-y="1">5 Mayıs</button></div><p class="ince" id="kn">Müşteri tarihi değiştirmek istiyor. Yazıya dokun.</p>'
        : '<p class="gun">Bugün</p><div class="katafis psd ayrik"><div class="ktm k1"></div><div class="ktm k2">' + Ciz.logo() + '</div><div class="ktm k3">5 Mayıs</div></div><p class="ince">Afişte 3 katman var: arka plan, logo, yazı. İş yarın da sürecek.</p>' + arac([['jpg', 'JPG olarak kaydet'], ['psd', 'PSD olarak kaydet']]);
    }
    ciz();
    function yap(a) { bicim = a; Ses.koy(); ciz('yarin'); }
    function dokun() {
      if (bicim === 'psd') { q(el, '.k3').textContent = '6 Mayıs'; q(el, '#ka').classList.add('ayrik'); q(el, '#kn').textContent = 'Yalnızca yazı katmanı değişti.'; c.oldu(1300); }
      else { Ses.hop(); q(el, '#ka').classList.add('tekparca'); q(el, '#kn').textContent = 'Yazı seçilemiyor, afiş tek parça bir resim olmuş!'; c.hata('jpg', 1700); }
    }
    dinle(el, '[data-a]', function (b) { yap(b.dataset.a); }); dinle(el, '[data-y]', dokun);
    return { demo: function () { yap('jpg'); setTimeout(dokun, 1100); } };
  }

  /* ---------- 10. hafta ---------- */
  function dogrula(el, c) {
    var C = [['Ankara, Türkiye’nin başkentidir.', 1, 'Türkiye’nin başkenti Ankara’dır.'], ['Ankara’nın denizi ve uzun kumsalları çok ünlüdür.', 0, 'Ankara, İç Anadolu’dadır. Denize kıyısı yoktur.'], ['Anıtkabir Ankara’dadır.', 1, 'Anıtkabir, Ankara’nın Çankaya ilçesindedir.'], ['Ankara 1723 yılında başkent oldu.', 0, 'Ankara 13 Ekim 1923’te başkent oldu.']], at = {}, bak = -1;
    function ciz() {
      el.innerHTML = '<div class="odev"><h4>Ankara (yapay zekâ taslağı)</h4>' + C.map(function (x, i) { return '<button class="cumle ' + (at[i] ? 'cizik' : '') + (bak === i ? ' secili' : '') + '" data-c="' + i + '">' + x[0] + '</button>'; }).join('') + '</div>' +
        (bak >= 0 ? '<div class="kitap"><b>Ansiklopedi</b><p>' + C[bak][2] + '</p></div>' + arac([['kal', 'Cümle kalsın'], ['cik', 'Cümleyi çıkar'], ['ver', 'Ödevi teslim et', 'ana']]) : '<p class="ince">Bir cümleye dokun, ansiklopediyle karşılaştır.</p>' + arac([['ver', 'Ödevi teslim et', 'ana']]));
    }
    ciz();
    function ver() {
      var uyd = 0, sil = 0; C.forEach(function (x, i) { if (!x[1] && !at[i]) uyd++; if (x[1] && at[i]) sil++; });
      if (!uyd && !sil) { c.oldu(700); return; } Ses.hop(); el.classList.add('sars'); c.hata(uyd ? 'uydurma' : 'silindi', 1300);
    }
    dinle(el, '[data-c]', function (b) { bak = +b.dataset.c; ciz(); });
    dinle(el, '[data-a]', function (b) { var a = b.dataset.a; if (a === 'ver') ver(); else { at[bak] = a === 'cik'; bak = -1; ciz(); } });
    return { demo: ver };
  }
  function yazim(el, c) {
    var P = ['Kermesimize ', ['herkez', ['herkes', 'herkez'], 'herkes'], ' davetlidir. Görevli ustamız ', ['Kodcan', ['Kodcan', 'Kodlan'], 'Kodcan'], ' sizi bekliyor. ', ['Yalnız', ['Yalnız', 'Yanlız'], 'Yalnız'], ' kendi bardağınızı getirin. ', ['Hiçbirşey', ['Hiçbir şey', 'Hiçbirşey'], 'Hiçbir şey'], ' israf olmasın.'], v = {}, s = -1;
    P.forEach(function (x, i) { if (x.push) v[i] = { t: x[0], ok: 0 }; }); v[5].duz = 1; // doğru yazılmış, altı çizilmemiş
    function ciz() {
      el.innerHTML = '<div class="kagit davet">' + P.map(function (x, i) { return x.push ? '<button class="kel ' + (v[i].ok || v[i].duz ? '' : 'altkirmizi') + (s === i ? ' secili' : '') + '" data-k="' + i + '">' + v[i].t + '</button>' : x; }).join('') + '</div>' +
        (s >= 0 ? '<p class="ince">Bu kelime nasıl kalsın?</p>' + arac(P[s][1].map(function (t) { return [t, t]; })) : '<p class="ince">Altı kırmızı çizili kelimelere dokun.</p>') + '<div class="araclar"><button class="arac ana" data-v="1">Davetiyeyi bas</button></div>';
    }
    ciz();
    function bas() { var y = [1, 3, 5, 7].filter(function (i) { return v[i].t !== P[i][2]; }); if (!y.length) { c.oldu(700); return; } Ses.hop(); c.hata(y.length === 1 && y[0] === 3 ? 'isim' : 'yazim', 1000); }
    dinle(el, '[data-k]', function (b) { s = +b.dataset.k; ciz(); }); dinle(el, '[data-a]', function (b) { v[s].t = b.dataset.a; v[s].ok = 1; s = -1; ciz(); }); dinle(el, '[data-v]', bas);
    return { demo: bas };
  }

  /* ---------- 11. hafta ---------- */
  function sayfasonu(el, c) {
    var y = null, ek = 0;
    function ciz() {
      var kay = y === 'enter' && ek;
      el.innerHTML = '<div class="sayfalar"><div class="sayfa"><b>Kermes duyurusu</b>' + (ek ? '<p class="yeni">Yeni eklenen iki satır:</p><p class="yeni">Yağmur yağarsa salondayız.</p>' : '') + '<p>Kermesimiz 5 Mayıs’ta.</p><p>Herkes davetlidir.</p>' + (y === 'enter' ? '<div class="enterler">' + new Array(ek ? 6 : 8).join('<i>¶</i>') + '</div>' : y ? '<div class="kesme">Sayfa Sonu</div>' : '') + '</div><div class="sayfa">' + (y ? (kay ? '<i class="para">¶</i><i class="para">¶</i>' : '') + '<b class="' + (kay ? 'kaydi' : '') + '">Program</b><p>10.00 Açılış</p><p>11.00 Yarışma</p>' : '<span class="ince">Program bu sayfanın en başında olmalı</span>') + '</div></div>' +
        (y ? (ek ? '' : arac([['ek', 'Üst sayfaya iki satır ekle', 'ana']])) : arac([['enter', 'Enter’a bas bas bas (30 kez)'], ['son', 'Ekle menüsü: Sayfa Sonu']]));
    }
    ciz();
    function yap(a) { Ses.koy(); if (a === 'ek') { ek = 1; ciz(); if (y === 'enter') { setTimeout(Ses.hop, 200); c.hata('enter', 1900); } else c.oldu(1300); } else { y = a; ciz(); } }
    dinle(el, '[data-a]', function (b) { yap(b.dataset.a); });
    return { demo: function () { yap('enter'); setTimeout(function () { yap('ek'); }, 1200); } };
  }
  function baslik(el, c) {
    var d = { b: 0, h: 'sol', bos: 0, k: 0 };
    function yazi(x) { return '<div class="kagit bel"><h5 style="font-weight:' + (x.k ? 700 : 400) + ';text-align:' + ({ sol: 'left', orta: 'center', sag: 'right' })[x.h] + ';font-size:' + (x.b ? 1.7 : 1) + 'em">' + new Array(x.bos + 1).join('&nbsp;') + 'Bahar Kermesi</h5><p></p><p></p><p class="kisa"></p></div>'; }
    function ciz() {
      el.innerHTML = '<div class="serit"><button data-f="k" class="' + (d.k ? 'secili' : '') + '" title="Kalın"><b>K</b></button><button data-f="b" class="' + (d.b ? 'secili' : '') + '" title="Yazı boyutunu artır">A<sup>+</sup></button>' + [['sol', 'Sola hizala'], ['orta', 'Ortala'], ['sag', 'Sağa hizala']].map(function (x) { return '<button data-h="' + x[0] + '" class="' + (d.h === x[0] ? 'secili' : '') + '" title="' + x[1] + '" aria-label="' + x[1] + '"><i class="hz ' + x[0] + '"></i></button>'; }).join('') + '<button data-s="1" title="Boşluk tuşu">Boşluk tuşu</button></div><div class="ikili"><div><p class="ince">İstenen</p>' + yazi({ b: 1, h: 'orta', bos: 0, k: 1 }) + '</div><div><p class="ince">Senin sayfan</p>' + yazi(d) + '</div></div>' + arac([['bas', 'Yazdır', 'ana']]);
    }
    ciz();
    function bas() { if (d.bos) { d.b = 1; d.k = 1; ciz(); Ses.hop(); c.hata('bosluk', 1700); } else if (d.b && d.k && d.h === 'orta') c.oldu(700); else { Ses.hop(); c.hata('eksik', 1100); } }
    dinle(el, '[data-f]', function (b) { d[b.dataset.f] ^= 1; ciz(); }); dinle(el, '[data-h]', function (b) { d.h = b.dataset.h; ciz(); }); dinle(el, '[data-s]', function () { d.bos = Math.min(24, d.bos + 4); ciz(); }); dinle(el, '[data-a]', bas);
    return { demo: function () { var n = 0, i = setInterval(function () { d.bos = Math.min(16, d.bos + 4); ciz(); Ses.tik(); if (++n > 3) { clearInterval(i); setTimeout(bas, 600); } }, 250); } };
  }
  function simge(el, c) {
    var H = [['H', ''], ['2', 'alt'], ['O', '']], M = [['2', ''], ['5', ''], [' ', ''], ['m', ''], ['2', 'ust']], v = { h1: '', m4: '' }, s = null;
    function yaz(d, o) { return d.map(function (x, i) { var id = o + i, b = v[id]; return x[0] === ' ' ? '&nbsp;' : '<button class="harf ' + (b || '') + (s === id ? ' secili' : '') + '" data-i="' + id + '">' + x[0] + '</button>'; }).join(''); }
    function ciz() {
      el.innerHTML = '<div class="serit"><button data-b="alt" title="Alt simge">x<sub>2</sub></button><button data-b="ust" title="Üst simge">x<sup>2</sup></button><button data-b="kucuk" title="Yazı boyutunu azalt">A<sup>−</sup></button><button data-b="" title="Biçimlendirmeyi temizle">Temizle</button></div><div class="kagit fen"><p>Suyun formülü <span class="bh">' + yaz(H, 'h') + '</span></p><p>Kermes alanı <span class="bh">' + yaz(M, 'm') + '</span></p></div><p class="ince" id="sn">Bir karaktere dokun, sonra menüden araç seç.</p>' + arac([['bas', 'Yazdır', 'ana']]);
    }
    ciz();
    function bas() { var ok = v.h1 === 'alt' && v.m4 === 'ust' && Object.keys(v).every(function (k) { return k === 'h1' || k === 'm4' || !v[k]; }); if (ok) c.oldu(700); else { Ses.hop(); c.hata(v.h1 === 'ust' || v.m4 === 'alt' ? 'ters' : 'kucuk', 1300); } }
    dinle(el, '[data-i]', function (b) { s = b.dataset.i; ciz(); }); dinle(el, '[data-b]', function (b) { if (!s) { q(el, '#sn').textContent = 'Önce bir karaktere dokun.'; return; } v[s] = b.dataset.b; ciz(); }); dinle(el, '[data-a]', bas);
    return { demo: function () { v.h1 = v.m4 = 'kucuk'; ciz(); setTimeout(bas, 800); } };
  }
  function farkli(el, c) {
    var ad = '5-A', bitti = null;
    function dv(n) { return '<div class="kucukdavet"><b>Davetiye</b><span>Sevgili <em>' + n + '</em> sınıfı, kermese bekleriz.</span></div>'; }
    function ciz() {
      el.innerHTML = pencere('Belgelerim', '<div class="dosyalar">' + (bitti ? (bitti === 'k' ? [['davetiye-5A.docx', '5-B']] : [['davetiye-5A.docx', '5-A'], ['davetiye-5B.docx', '5-B']]) : [['davetiye-5A.docx', '5-A']]).map(function (x) { return '<div class="dsy ' + (bitti && x[1] === '5-B' ? 'yenid' : '') + '">' + Ciz.dosya(x[0]) + '<span>' + x[0] + '</span><small>içinde: ' + x[1] + '</small></div>'; }).join('') + '</div>') + dv(ad) +
        (bitti ? '' : ad === '5-A' ? arac([['degis', '5-A yazısını 5-B yap', 'ana']]) : arac([['k', 'Kaydet'], ['f', 'Farklı Kaydet']]));
    }
    ciz();
    function yap(a) { Ses.koy(); if (a === 'degis') { ad = '5-B'; ciz(); return; } bitti = a; ciz(); if (a === 'k') { setTimeout(Ses.hop, 300); c.hata('kaydet', 1700); } else c.oldu(1200); }
    dinle(el, '[data-a]', function (b) { yap(b.dataset.a); });
    return { demo: function () { yap('degis'); setTimeout(function () { yap('k'); }, 900); } };
  }
  return { arac: arac, kurulum: kurulum, usb: usb, uzanti: uzanti, cop: cop, buyut: buyut, piksel: piksel, cozunurluk: cozunurluk, eslestir: eslestir, secenek: secenek, katman: katman, dogrula: dogrula, yazim: yazim, sayfasonu: sayfasonu, baslik: baslik, simge: simge, farkli: farkli, tisort: tisort, logoCiz: logoCiz, dinle: dinle, kaydir: kaydir, pencere: pencere, q: q, qa: qa };
})();

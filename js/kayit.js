/* Kayıt: her usta için ilerleme (yalnızca bu cihazda) ve Usta Kodu */
var Kayit = (function () {
  var K = 'cirak-atolyesi-1', v = { ustalar: {}, son: null, ses: true, sinif: [] };
  try { var o = JSON.parse(localStorage.getItem(K)); if (o && o.ustalar) for (var a in o) v[a] = o[a]; } catch (e) { }
  function yaz() { try { localStorage.setItem(K, JSON.stringify(v)); } catch (e) { } }
  // bitti: {gorevNo:'usta'|'altin'}, hata: {gorevNo:1}, defter: [...], bant: {hafta:{sure,seri}}, donen: {gorevNo:1}
  function yeni(ad) { return { ad: ad, bitti: {}, hata: {}, defter: [], bant: {}, donen: {}, final: 0 }; }
  function usta() { return v.son && v.ustalar[v.son]; }
  function sec(ad) { if (!Object.prototype.hasOwnProperty.call(v.ustalar, ad)) v.ustalar[ad] = yeni(ad); v.son = ad; yaz(); return v.ustalar[ad]; }

  // Usta Kodu: her kat için ayrı. 20 görev bitti + 20 görevde hata + 5 bant + 1 final + 4 kontrol = 50 bit = 10 harf.
  // 2. katın kodu "2" ile başlar (11 harf). 1. katın eski kodları aynen geçerlidir.
  var H = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ', ODA_K = { 1: [7, 8, 9, 10, 11], 2: [12, 13, 14, 15, 16] };
  function kontrol(b, kat) { var t = kat === 2 ? 11 : 7; b.forEach(function (x, i) { t = (t * 3 + (x ? i + 1 : 0)) % 251; }); return t % 16; }
  function kod(u, kat) {
    var b = [], i, t = kat === 2 ? 20 : 0; for (i = 0; i < 20; i++) b.push(u.bitti[t + i] ? 1 : 0); for (i = 0; i < 20; i++) b.push(u.hata[t + i] ? 1 : 0);
    ODA_K[kat || 1].forEach(function (h) { b.push(u.bant[h] ? 1 : 0); }); b.push(u[kat === 2 ? 'final2' : 'final'] ? 1 : 0);
    var k = kontrol(b, kat); for (i = 3; i >= 0; i--) b.push(k >> i & 1);
    var s = ''; for (i = 0; i < 50; i += 5) s += H[parseInt(b.slice(i, i + 5).join(''), 2)];
    return (kat === 2 ? '2-' : '') + s.slice(0, 5) + '-' + s.slice(5);
  }
  function coz(s) {
    s = s.toUpperCase().replace(/[^A-Z0-9]/g, ''); var kat = 1; if (s.length === 11 && s[0] === '2') { kat = 2; s = s.slice(1); } if (s.length !== 10) return null;
    var b = [], i, t = kat === 2 ? 20 : 0; for (i = 0; i < 10; i++) { var n = H.indexOf(s[i]); if (n < 0) return null; for (var j = 4; j >= 0; j--) b.push(n >> j & 1); }
    var g = b.slice(0, 46); if (kontrol(g, kat) !== parseInt(b.slice(46).join(''), 2)) return null;
    var r = { kat: kat, bitti: {}, hata: {}, bant: {}, final: g[45] };
    for (i = 0; i < 20; i++) { if (g[20 + i]) r.hata[t + i] = 1; if (g[i]) r.bitti[t + i] = g[20 + i] ? 'altin' : 'usta'; }
    ODA_K[kat].forEach(function (h, i) { if (g[40 + i]) r.bant[h] = { sure: 0 }; }); return r;
  }
  // Kodu ustaya işler, var olan ilerlemeyi silmez
  function isle(u, r) { ['bitti', 'hata', 'bant'].forEach(function (a) { for (var i in r[a]) if (!u[a][i]) u[a][i] = r[a][i]; }); if (r.final) u[r.kat === 2 ? 'final2' : 'final'] = 1; u.kat = r.kat; yaz(); }
  return { v: v, yaz: yaz, usta: usta, sec: sec, kod: kod, coz: coz, isle: isle };
})();

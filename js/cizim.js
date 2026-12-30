/* Çizimler: Çırak, müşteriler, odalar ve simgeler (hepsi SVG) */
var Ciz = (function () {
  // Altın Tamir çizgileri: her tamir edilen hata Çırak'ın gövdesine bir altın damar ekler
  var DAMAR = [
    'M52 58l-3 9 6 7-6 9', 'M136 32l-6 7 7 5-4 8', 'M70 150l10 7-3 9 9 6', 'M132 148l-9 8 5 8-10 8',
    'M96 32l5 8-7 5 4 8', 'M48 92l6 6-4 8 7 8', 'M151 84l-6 7 6 8-5 9', 'M66 184l9-4 6 7 8-3', 'M134 186l-8-5-6 6-9-4',
    'M80 36l-6 7 5 6', 'M116 34l5 7-4 7', 'M58 168l9 2', 'M142 170l-9 3', 'M100 150l-3 8 6 6', 'M70 116l5 5-3 2',
    'M150 62l-5 6 3 6', 'M88 192l3-9', 'M112 193l-2-9', 'M74 112l-9 5', 'M126 112l9 6'];
  function yuz(m) {
    var K = '#fff3d6', g = {
      normal: '<ellipse cx="82" cy="82" rx="8" ry="10"/><ellipse cx="118" cy="82" rx="8" ry="10"/>',
      mutlu: '<path d="M73 85q9-13 18 0M109 85q9-13 18 0" fill="none" stroke="' + K + '" stroke-width="5" stroke-linecap="round"/>',
      saskin: '<circle cx="82" cy="80" r="12"/><circle cx="118" cy="80" r="12"/><g fill="#23313f"><circle cx="82" cy="80" r="4"/><circle cx="118" cy="80" r="4"/></g>',
      dusun: '<ellipse cx="86" cy="77" rx="8" ry="8"/><ellipse cx="122" cy="77" rx="8" ry="8"/><path d="M74 64l16 3M112 62l18-3" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/>'
    }[m] || '';
    var a = {
      normal: '<path d="M90 101q10 6 20 0" fill="none" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/>',
      mutlu: '<path d="M86 98h28q-3 13-14 13t-14-13z" fill="#e4572e"/>',
      saskin: '<ellipse cx="100" cy="104" rx="6" ry="7" fill="#e4572e"/>',
      dusun: '<path d="M92 104h15" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/>'
    }[m] || '';
    return '<g class="goz" fill="' + K + '">' + g + '</g>' + a;
  }
  function cirak(m, damar, kalfa) {
    var s = '';
    for (var i = 0; i < Math.min(damar || 0, DAMAR.length); i++) s += '<path d="' + DAMAR[i] + '"/>';
    return '<svg class="cirak m-' + m + '" viewBox="0 0 200 240" role="img" aria-label="Çırak">' +
      '<ellipse cx="100" cy="231" rx="56" ry="7" fill="#0003"/>' +
      '<g class="bacak" fill="#4b5d6b"><rect x="72" y="200" width="16" height="26" rx="5"/><rect x="112" y="200" width="16" height="26" rx="5"/><path d="M62 220h30v10H58q0-8 4-10zM108 220h30q4 2 4 10h-34z" fill="#23313f"/></g>' +
      '<g class="kol sol"><path d="M52 138q-26 8-24 38" fill="none" stroke="#4b5d6b" stroke-width="11" stroke-linecap="round"/><circle cx="28" cy="180" r="10" fill="#ffc53d" stroke="#23313f" stroke-width="3"/></g>' +
      '<g class="kol sag"><path d="M148 138q26 8 24 38" fill="none" stroke="#4b5d6b" stroke-width="11" stroke-linecap="round"/><path d="M168 172l14-34" stroke="#8fa3b0" stroke-width="7" stroke-linecap="round"/><path d="M174 140q0-14 13-15l-3 9 7 5q-4 10-17 1z" fill="#8fa3b0"/><circle cx="172" cy="180" r="10" fill="#ffc53d" stroke="#23313f" stroke-width="3"/></g>' +
      '<rect x="52" y="122" width="96" height="84" rx="20" fill="#ffc53d" stroke="#23313f" stroke-width="4"/>' +
      '<path d="M66 140h68v46q0 16-16 16H82q-16 0-16-16z" fill="#e4572e" stroke="#23313f" stroke-width="3"/><path d="M70 140L62 124M130 140l8-16" stroke="#23313f" stroke-width="4"/><path d="M82 170h36v18q0 6-6 6H88q-6 0-6-6z" fill="#c8431d"/><path d="M92 170v-10M100 170v-14M107 170v-8" stroke="#fff3d6" stroke-width="4" stroke-linecap="round"/>' +
      (kalfa ? '<path d="M56 126q44 30 88 60l-6 12Q92 168 50 140z" fill="#fff3d6" stroke="#23313f" stroke-width="3"/><path d="M66 134l70 48" stroke="#1f7a78" stroke-width="4"/>' : '') +
      '<g class="kafa"><path d="M100 30V14" stroke="#23313f" stroke-width="5"/><circle class="lamba" cx="100" cy="11" r="8" fill="#e4572e" stroke="#23313f" stroke-width="3"/>' +
      '<rect x="34" y="68" width="14" height="28" rx="5" fill="#4b5d6b"/><rect x="152" y="68" width="14" height="28" rx="5" fill="#4b5d6b"/>' +
      '<rect x="44" y="28" width="112" height="96" rx="30" fill="#ffc53d" stroke="#23313f" stroke-width="4"/><path d="M58 50q8-14 26-14" stroke="#fff3d6" stroke-width="6" stroke-linecap="round" fill="none"/>' +
      '<rect x="58" y="56" width="84" height="58" rx="20" fill="#23313f"/>' + yuz(m) + (kalfa === 2 ? '<path d="M52 44q4-34 48-34t48 34q-48-14-96 0z" fill="#1f7a78" stroke="#23313f" stroke-width="4"/><path d="M52 44q48-15 96 0v9q-48-14-96 0z" fill="#ffe27a" stroke="#23313f" stroke-width="3"/><circle cx="100" cy="9" r="6" fill="#ffe27a" stroke="#23313f" stroke-width="3"/>' : '') + '</g>' +
      '<g class="damar" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' + s + '</g><g class="damar" fill="none" stroke="#c98a00" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' + s + '</g></svg>';
  }
  // Müşteriler: ten, saç rengi, giysi, tür
  var KISI = {
    elif: ['#f1c7a3', '#6d4aa0', '#ffc53d', 'ortu'], mert: ['#e9b48c', '#3a2a22', '#2f8f8b', 'kisa'], ayse: ['#f5d0b0', '#8a4b22', '#e4572e', 'uzun'],
    ogretmen: ['#e7b793', '#4a3a33', '#37566f', 'gozluk'], mudur: ['#eec09c', '#8c8c8c', '#23313f', 'mudur'], zeynep: ['#eebf98', '#e88fa2', '#37566f', 'ortu'],
    can: ['#d99f78', '#1f1a18', '#6d4aa0', 'kisa'], teyze: ['#f0c8a8', '#b23a48', '#5c7a4c', 'ortu'], usta: ['#e0a880', '#6b6b6b', '#8a5a2b', 'mudur']
  };
  function kisi(ad) {
    var k = KISI[ad] || KISI.mert, t = k[3], b = '';
    if (t === 'ortu') b = '<path d="M22 92Q14 20 60 16q46 4 38 76-10 16-38 16T22 92z" fill="' + k[1] + '"/><ellipse cx="60" cy="58" rx="25" ry="29" fill="' + k[0] + '"/><path d="M34 88q26 22 54-2" stroke="#0002" stroke-width="4" fill="none"/>';
    else {
      if (t === 'uzun') b += '<path d="M26 96Q18 18 60 18t34 78z" fill="' + k[1] + '"/>';
      b += '<rect x="50" y="78" width="20" height="20" fill="' + k[0] + '"/><ellipse cx="60" cy="58" rx="28" ry="31" fill="' + k[0] + '"/>';
      b += t === 'mudur' ? '<path d="M31 60q-3-26 10-32-4 10-4 30zM89 60q3-26-10-32 4 10 4 30z" fill="' + k[1] + '"/><path d="M46 70q14-9 28 0-14 5-28 0z" fill="' + k[1] + '"/>'
        : '<path d="M30 54q-2-34 32-34t28 34q-8-16-24-18-20 10-36 18z" fill="' + k[1] + '"/>';
    }
    return '<svg class="kisi" viewBox="0 0 120 130" aria-hidden="true"><path d="M8 130q2-36 34-38h36q32 2 34 38z" fill="' + k[2] + '"/>' + b +
      '<g fill="#23313f" class="goz"><circle cx="50" cy="58" r="3.6"/><circle cx="71" cy="58" r="3.6"/></g><path d="M52 75q8 7 17 0" stroke="#8a3b2a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="43" cy="68" r="5" fill="#e4572e" opacity=".22"/><circle cx="78" cy="68" r="5" fill="#e4572e" opacity=".22"/>' +
      (t === 'gozluk' ? '<g fill="none" stroke="#23313f" stroke-width="3"><circle cx="50" cy="58" r="9"/><circle cx="71" cy="58" r="9"/><path d="M59 58h3"/></g>' : '') + '</svg>';
  }
  // Dosya simgesi: uzantı renkli etiketle
  var RENK = { jpg: '#2b7de0', png: '#e0782b', gif: '#4b5d6b', bmp: '#c8431d', mp3: '#2f8f8b', wav: '#3d8a3d', mp4: '#c2478f', avi: '#2b8fb8', mkv: '#c8431d', docx: '#2456a8', doc: '#2456a8', odt: '#2f8f8b', pdf: '#c22f2f', txt: '#4b5d6b', pptx: '#c8562b', xls: '#2e7d4f', exe: '#23313f', psd: '#1f5f99', ai: '#c97a00', zip: '#a07a1f', html: '#e0782b' };
  function dosya(ad) {
    var u = (ad.split('.').pop() || '').toLowerCase();
    return '<svg class="dosya" viewBox="0 0 64 76" aria-hidden="true"><path d="M6 6q0-4 4-4h32l16 16v50q0 4-4 4H10q-4 0-4-4z" fill="#fff" stroke="#23313f" stroke-width="3"/><path d="M42 2v16h16" fill="#dfe6e6" stroke="#23313f" stroke-width="3" stroke-linejoin="round"/><path d="M15 28h34M15 36h26" stroke="#b9c6c6" stroke-width="4" stroke-linecap="round"/><rect x="0" y="46" width="' + (u.length > 3 ? 54 : 46) + '" height="20" rx="4" fill="' + (RENK[u] || '#777') + '"/><text x="' + (u.length > 3 ? 27 : 23) + '" y="61" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" font-family="Atkinson Hyperlegible,sans-serif">' + u.toUpperCase() + '</text></svg>';
  }
  var kedi = '<svg viewBox="0 0 200 150" class="tam"><rect width="200" height="150" fill="#9fd6d2"/><circle cx="165" cy="30" r="14" fill="#ffc53d"/><path d="M0 120h200v30H0z" fill="#5c8a4c"/><path d="M58 130q-4-46 40-48t42 48z" fill="#f08a3c"/><path d="M62 40l8 24 18-10zM134 40l-8 24-18-10z" fill="#f08a3c"/><ellipse cx="98" cy="74" rx="38" ry="31" fill="#f6a04d"/><path d="M98 46v12M88 48v9M108 48v9" stroke="#c8611d" stroke-width="5" stroke-linecap="round"/><g fill="#23313f"><circle cx="84" cy="72" r="5"/><circle cx="112" cy="72" r="5"/></g><path d="M93 82h10l-5 6zM98 88q-7 8-13 2M98 88q7 8 13 2" fill="#c8431d" stroke="#23313f" stroke-width="2"/><path d="M50 78h20M50 86l20-3M146 78h-20M146 86l-20-3" stroke="#fff" stroke-width="2"/></svg>';
  // Kermes logosu (atölyenin ortak müşterisi)
  function logo(cls) { return '<svg viewBox="0 0 100 100" class="' + (cls || '') + '"><path d="M50 4l11 13 17-4 2 17 16 7-8 15 8 15-16 7-2 17-17-4-11 13-11-13-17 4-2-17-16-7 8-15-8-15 16-7 2-17 17 4z" fill="#1f7a78"/><path d="M30 44h40l-5 28H35z" fill="#ffc53d"/><path d="M34 44q0-20 16-20t16 20" fill="none" stroke="#ffc53d" stroke-width="5"/><path d="M50 51l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#e4572e"/></svg>'; }

  // Oda çizimleri (ana ekran)
  var ODA = {
    7: '<rect width="320" height="190" fill="#2e6f8e"/><path d="M0 150h320v40H0z" fill="#214f66"/><g stroke="#173a4c" stroke-width="3"><path d="M20 24h130v112H20zM20 62h130M20 100h130" fill="#235a74"/><g><path d="M28 34h16v26H28zM46 38h14v22H46zM62 32h18v28H62z" fill="#ffc53d"/><path d="M84 40h16v20H84zM104 34h14v26h-14zM122 38h18v22h-18z" fill="#e4572e"/><path d="M30 72h20v26H30zM54 76h14v22H54zM100 70h18v28h-18z" fill="#fff3d6"/><path d="M72 74h22v24H72zM122 76h16v22h-16z" fill="#7cc4bd"/><path d="M28 112h30v22H28zM104 108h34v26h-34z" fill="#ffc53d"/></g></g><g stroke="#23313f" stroke-width="4"><rect x="180" y="54" width="108" height="72" rx="8" fill="#23313f"/><rect x="188" y="62" width="92" height="56" fill="#9fd6d2"/><path d="M222 126h24v16h-24zM206 142h56" fill="#4b5d6b"/></g><g><path d="M198 74h14l4 5h18v22h-36z" fill="#ffc53d"/><path d="M244 72h22v30h-22z" fill="#fff"/><path d="M248 80h14M248 87h14M248 94h9" stroke="#8fa3b0" stroke-width="3"/></g><path d="M288 148h22l-3 32h-16z" fill="#8fa3b0" stroke="#23313f" stroke-width="3"/>',
    8: '<rect width="320" height="190" fill="#c8562b"/><path d="M0 152h320v38H0z" fill="#93391a"/><g transform="translate(34 24)"><rect x="-6" y="-6" width="124" height="124" fill="#7a2d14"/><g>' + pikselKalp() + '</g></g><g stroke="#23313f" stroke-width="4"><path d="M206 164l24-120 24 120M212 132h38" fill="none"/><path d="M184 40h92v74h-92z" fill="#fff3d6"/></g><path d="M194 104q14-40 34-16t38-34" fill="none" stroke="#1f7a78" stroke-width="7" stroke-linecap="round"/><g fill="#fff" stroke="#23313f" stroke-width="3"><path d="M189 99h10v10h-10zM223 83h10v10h-10zM261 49h10v10h-10z"/></g><path d="M286 126h22v36h-22z" fill="#ffc53d" stroke="#23313f" stroke-width="3"/><path d="M291 126l-4-24M298 126v-30M304 126l5-22" stroke="#fff3d6" stroke-width="5" stroke-linecap="round"/>',
    9: '<rect width="320" height="190" fill="#4f7a3a"/><path d="M0 156h320v34H0z" fill="#375827"/><g stroke="#23313f" stroke-width="4"><path d="M100 34h110v86H100z" fill="#8fa3b0"/><path d="M118 50h74v34h-74z" fill="#23313f"/><path d="M0 120h320v18H0z" fill="#4b5d6b"/><g fill="#23313f"><circle cx="30" cy="140" r="9"/><circle cx="95" cy="140" r="9"/><circle cx="160" cy="140" r="9"/><circle cx="225" cy="140" r="9"/><circle cx="290" cy="140" r="9"/></g><path d="M140 34V12h30v22" fill="#e4572e"/></g><text x="155" y="74" font-size="20" font-weight="700" fill="#ffc53d" text-anchor="middle" font-family="Atkinson Hyperlegible,sans-serif">DÖNÜŞ</text><g fill="#ffc53d"><circle cx="116" cy="102" r="6"/><circle cx="134" cy="102" r="6" fill="#e4572e"/><circle cx="152" cy="102" r="6" fill="#7cc4bd"/></g><g font-size="15" font-weight="700" fill="#fff" text-anchor="middle" font-family="Atkinson Hyperlegible,sans-serif" stroke-width="3"><path d="M14 78h50v40H14z" fill="#c8431d" stroke="#23313f"/><text x="39" y="104">BMP</text><path d="M232 78h50v40h-50z" fill="#e0782b" stroke="#23313f"/><text x="257" y="104">PNG</text></g>',
    10: '<rect width="320" height="190" fill="#7a4a86"/><path d="M0 150h320v40H0z" fill="#573161"/><g stroke="#23313f" stroke-width="4"><path d="M40 34h72v96H40z" fill="#fff3d6"/><path d="M40 138h170v14H40z" fill="#a8682f"/><path d="M52 152v32M198 152v32" stroke-width="8"/><path d="M128 84h70l8 54h-86z" fill="#1f7a78"/><path d="M138 46h50v38h-50z" fill="#fff"/></g><path d="M52 52h48M52 66h48M52 80h34M52 94h44M52 108h24M146 58h34M146 68h24" stroke="#8fa3b0" stroke-width="4"/><g fill="#fff3d6"><circle cx="138" cy="104" r="4"/><circle cx="152" cy="104" r="4"/><circle cx="166" cy="104" r="4"/><circle cx="180" cy="104" r="4"/><circle cx="136" cy="118" r="4"/><circle cx="154" cy="118" r="4"/><circle cx="172" cy="118" r="4"/><circle cx="190" cy="118" r="4"/></g><g stroke="#23313f" stroke-width="4"><circle cx="262" cy="74" r="26" fill="#9fd6d2" fill-opacity=".7"/><path d="M280 93l20 24" stroke-width="9" stroke-linecap="round"/></g><text x="262" y="84" text-anchor="middle" font-size="30" font-weight="700" fill="#23313f" font-family="Grandstander,sans-serif">?</text>',
    11: '<rect width="320" height="190" fill="#b07a12"/><path d="M0 152h320v38H0z" fill="#7d540a"/><g stroke="#23313f" stroke-width="4"><path d="M60 70h170v72H60z" fill="#e4572e"/><path d="M84 40h122v30H84z" fill="#8fa3b0"/><path d="M96 14h98v40H96z" fill="#fff"/><path d="M76 104h138v12H76z" fill="#23313f"/><path d="M92 112h106v50H92z" fill="#fff3d6"/></g><path d="M106 26h50M106 36h70M104 126h82M104 137h60M104 148h72" stroke="#8fa3b0" stroke-width="4"/><g><circle cx="78" cy="86" r="6" fill="#7cc4bd"/><circle cx="96" cy="86" r="6" fill="#ffc53d"/></g><g stroke="#23313f" stroke-width="3"><path d="M250 128h52v10h-52zM254 118h52v10h-52zM248 108h52v10h-52zM252 98h52v10h-52zM250 88h52v10h-52z" fill="#fff3d6"/></g>'
  };
  function pikselKalp() {
    var d = ['..##..##..', '.####.###.', '##########', '##########', '.########.', '..######..', '...####...', '....##....'], o = '<rect width="112" height="112" fill="#fff3d6"/>';
    d.forEach(function (r, y) { for (var x = 0; x < 10; x++) if (r[x] === '#') o += '<rect x="' + (6 + x * 10) + '" y="' + (16 + y * 10) + '" width="9.4" height="9.4" fill="' + (x + y < 5 ? '#ff9a7a' : '#e4572e') + '"/>'; });
    return o;
  }
  var tezgah = '<svg viewBox="0 0 160 100"><rect width="160" height="100" fill="#8ec9e8"/><path d="M0 78h160v22H0z" fill="#5c8a4c"/><path d="M22 58h116v30H22z" fill="#a8682f"/><path d="M28 24h5v34h-5zM127 24h5v34h-5z" fill="#7a4a22"/><path d="M16 14h128l6 20H10z" fill="#fff"/><path d="M37 14h21l-3 20H31zM80 14h21l5 20H80zM122 14h22l6 20h-23z" fill="#e4572e"/><g fill="#ffc53d"><circle cx="44" cy="53" r="6"/><circle cx="57" cy="53" r="6"/><circle cx="50" cy="44" r="6"/></g><path d="M78 44h16v14H78zM104 48h18v10h-18z" fill="#6d4aa0"/></svg>';
  function oda(h) { return '<svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + ODA[h] + '</svg>'; }

  // Arayüz simgeleri
  var IK = {
    soru: '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 9.500q0-3 3-3t3 2.500q0 2-3 3.500v1.500M12 17v.1"/>', geri: '<path d="M15 5l-8 7 8 7"/>', ses: '<path d="M4 9v6h4l5 4V5L8 9zM16 9q3 3 0 6M18.500 6q5 6 0 12"/>', sessiz: '<path d="M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6"/>',
    defter: '<path d="M6 3h13v18H6zM3 7h5M3 12h5M3 17h5M11 8h5M11 12h5"/>', tahta: '<path d="M3 4h18v12H3zM8 21l4-5 4 5"/>', zaman: '<path d="M4 12a8 8 0 1 1 2.500 6M4 6v6h6M12 8v5l3 2"/>',
    kilit: '<path d="M5 11h14v9H5zM8 11V8q0-4 4-4t4 4v3"/>', tamam: '<path d="M4 13l5 5L20 6"/>', bant: '<path d="M3 15h18M6 19h.01M12 19h.01M18 19h.01M6 7h6v8H6z"/>', kisi: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21q0-7 8-7t8 7"/>', tam: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'
  };
  function ik(a) { return '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">' + IK[a] + '</svg>'; }
  return { ODA: ODA, cirak: cirak, kisi: kisi, dosya: dosya, kedi: kedi, tezgah: tezgah, logo: logo, oda: oda, ik: ik, RENK: RENK };
})();

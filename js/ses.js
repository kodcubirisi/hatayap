/* Sesler: dosya yok, hepsi tarayıcıda üretilir */
var Ses = (function () {
  var ac = null, acik = true;
  function ctx() { if (!ac) { var A = window.AudioContext || window.webkitAudioContext; if (A) ac = new A(); } if (ac && ac.state === 'suspended') ac.resume(); return ac; }
  function nota(f, t, s, tip, g, f2) {
    var c = acik && ctx(); if (!c) return;
    var o = c.createOscillator(), a = c.createGain(), b = c.currentTime + t;
    o.type = tip || 'triangle'; o.frequency.setValueAtTime(f, b); if (f2) o.frequency.exponentialRampToValueAtTime(f2, b + s);
    a.gain.setValueAtTime(.0001, b); a.gain.exponentialRampToValueAtTime(g || .13, b + .012); a.gain.exponentialRampToValueAtTime(.0001, b + s);
    o.connect(a); a.connect(c.destination); o.start(b); o.stop(b + s + .03);
  }
  function dizi(l, ara, s, tip, g) { l.forEach(function (f, i) { nota(f, i * ara, s, tip, g); }); }
  return {
    ayar: function (v) { acik = v; }, acikMi: function () { return acik; },
    tik: function () { nota(620, 0, .05, 'square', .035); }, koy: function () { nota(240, 0, .09, 'triangle', .16, 150); },
    hop: function () { nota(420, 0, .16, 'sawtooth', .06, 150); nota(300, .16, .3, 'sawtooth', .06, 90); },
    geri: function () { for (var i = 0; i < 9; i++) nota(300 + i * 90, i * .055, .06, 'square', .035); },
    altin: function () { dizi([659, 831, 988, 1319], .1, .45, 'sine', .13); }, oldu: function () { dizi([523, 659, 784], .09, .25, 'triangle', .13); },
    bayram: function () { dizi([523, 659, 784, 1047, 784, 1047, 1319], .12, .35, 'triangle', .14); },
    konus: function (i, robot) { nota((robot ? 480 : 250) + ((i * 67) % 160), 0, .045, robot ? 'square' : 'triangle', robot ? .018 : .035); }
  };
})();

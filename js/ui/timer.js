/* UI – rusttimer. Blijft lopen als je van pagina wisselt of herlaadt. */
window.Fit = window.Fit || {};

Fit.timer = (function () {
  var el, tik, audio;
  function T() { return Fit.store.state.timer; }
  function zet(t) { Fit.store.state.timer = t; Fit.store.save(); teken(); }
  function over() { var t = T(); return !t ? 0 : t.einde ? Math.max(0, t.einde - Date.now()) : t.rest; }

  /* Geluid mag pas na een klik van de gebruiker; daarom maken we het hier klaar */
  function maakAudio() {
    var A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    if (!audio) audio = new A();
    if (audio.state === 'suspended') audio.resume();
  }
  function piep() {
    if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate([200, 100, 200]);
    if (!audio || audio.state !== 'running') return;
    [0, 0.25, 0.5].forEach(function (t) {
      var o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.25, audio.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + t + 0.18);
      o.connect(g); g.connect(audio.destination);
      o.start(audio.currentTime + t); o.stop(audio.currentTime + t + 0.2);
    });
  }

  function start(sec) { maakAudio(); zet({ einde: Date.now() + sec * 1000, duur: sec * 1000 }); }
  function stop() { zet(null); }
  function pauze() {
    var t = T();
    if (!t) return;
    zet(t.einde ? { rest: over(), duur: t.duur } : { einde: Date.now() + t.rest, duur: t.duur });
  }
  function schuif(sec) {
    var t = T(), nieuw = over() + sec * 1000;
    if (!t) return;
    if (nieuw <= 0) return stop();
    zet(t.einde ? { einde: Date.now() + nieuw, duur: Math.max(t.duur, nieuw) } : { rest: nieuw, duur: Math.max(t.duur, nieuw) });
  }

  function klok(ms) { var s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

  function teken() {
    var t = T(), i = Fit.ui.icon;
    clearInterval(tik);
    el.classList.toggle('open', !!t);
    document.body.classList.toggle('timer-aan', !!t);
    if (!t) { el.innerHTML = ''; return; }
    el.innerHTML = '<div class="timer-balk"><i></i></div><div class="timer-in">' + i('timer') + '<span class="timer-label">Rust</span><strong role="timer"></strong>' +
      '<button type="button" class="knop-icoon" data-t="min" aria-label="15 seconden minder">−15</button>' +
      '<button type="button" class="knop-icoon" data-t="plus" aria-label="15 seconden meer">+15</button>' +
      '<button type="button" class="knop-icoon" data-t="pauze" aria-label="' + (t.einde ? 'Pauzeren' : 'Hervatten') + '">' + i(t.einde ? 'pauze' : 'speel') + '</button>' +
      '<button type="button" class="knop-icoon" data-t="stop" aria-label="Timer stoppen">' + i('x') + '</button></div>';
    loop();
    if (t.einde) tik = setInterval(loop, 200);
  }
  function loop() {
    var rest = over(), t = T();
    if (!t) return teken();
    if (rest <= 0) {
      piep();
      stop();
      Fit.ui.toast('Rust voorbij. Tijd voor je volgende set!');
      return;
    }
    el.querySelector('strong').textContent = klok(rest);
    el.querySelector('.timer-balk i').style.transform = 'scaleX(' + Math.min(1, rest / t.duur) + ')';
  }

  function init() {
    el = document.getElementById('timer');
    Fit.ui.on(el, 'click', '[data-t]', function (k) {
      ({ min: function () { schuif(-15); }, plus: function () { schuif(15); }, pauze: pauze, stop: stop })[k.dataset.t]();
    });
    /* Timer die afliep terwijl de site dicht was, gewoon opruimen */
    if (T() && T().einde && T().einde < Date.now()) Fit.store.state.timer = null;
    teken();
  }
  return { init: init, start: start, stop: stop, teken: teken };
})();

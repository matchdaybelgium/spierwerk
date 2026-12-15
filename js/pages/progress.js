/* PAGINA – Voortgang: training afvinken, gewicht, records en streak. */
(function () {
  var ui = Fit.ui, icon = ui.icon, esc = ui.esc, store = Fit.store, P = Fit.progress;
  var datum, root;

  function kommagetal(n) { return n ? String(n).replace('.', ',') : ''; }

  function weekHtml() {
    var ma = P.maandag(datum), nu = P.vandaag();
    return '<div class="week-nav"><button type="button" class="knop-icoon" data-week="-7" data-f="wv" aria-label="Vorige week">' + icon('links') + '</button><strong>' + P.toon(ma, { day: 'numeric', month: 'short' }) + ' – ' + P.toon(P.plus(ma, 6), { day: 'numeric', month: 'short' }) + '</strong>' +
      '<button type="button" class="knop-icoon" data-week="7" data-f="wn" aria-label="Volgende week"' + (ma >= P.maandag(nu) ? ' disabled' : '') + '>' + icon('rechts') + '</button></div>' +
      '<div class="weekstrip">' + Fit.days.map(function (d, i) {
        var k = P.plus(ma, i), s = P.sessie(k), klaar = s && s.klaar, t = store.state.plan.dagen[d.id].type === 'training';
        return '<button type="button" data-datum="' + k + '" data-f="d' + i + '" aria-pressed="' + (k === datum) + '" class="' + (klaar ? 'klaar ' : '') + (t ? 'training ' : '') + (k === nu ? 'vandaag' : '') + '" aria-label="' + d.naam + ', ' + (klaar ? 'voltooid' : t ? 'training' : 'rustdag') + '"><b>' + d.id + '</b>' + icon(klaar ? 'check' : t ? 'dumbbell' : 'maan') + '<small>' + P.datum(k).getDate() + '</small></button>';
      }).join('') + '</div>';
  }

  function trainingHtml() {
    var items = P.items(datum), s = P.sessie(datum), klaar = !!(s && s.klaar), dagNaam = Fit.dayName(P.dagId(datum)), toekomst = datum > P.vandaag();
    var kop = '<div class="sectie-kop"><h2>' + dagNaam + ' ' + P.toon(datum, { day: 'numeric', month: 'long' }) + '</h2>' + (klaar ? '<span class="tag vol">' + icon('check') + 'Voltooid</span>' : '') + '</div>';
    if (!items.length && !klaar) {
      var rust = store.state.plan.dagen[P.dagId(datum)].type === 'rust';
      return kop + ui.leeg(rust ? 'maan' : 'dumbbell', rust ? 'Rustdag' : 'Nog geen oefeningen', rust ? 'Er staat geen training gepland. Toch getraind? Vink de dag dan zelf af.' : 'Voeg oefeningen toe aan deze dag in je planning.',
        '<div class="acties midden"><a class="knop stil" href="#/planning">Naar mijn planning</a>' + (toekomst ? '' : '<button type="button" class="knop" data-klaar>' + icon('check') + 'Toch getraind</button>') + '</div>');
    }
    var totaal = 0, af = 0;
    var lijst = items.map(function (it) {
      var ex = Fit.exerciseById[it.ex], rijen = P.rijen(datum, it), pr = P.record(it.ex), tijd = /s$/.test(it.reps);
      totaal += rijen.length;
      af += rijen.filter(function (r) { return r.ok; }).length;
      return '<li class="oef" data-uid="' + it.uid + '"><div class="oef-kop">' + Fit.bodyView.icoon(ex.groep) + '<button type="button" class="item-naam" data-detail="' + ex.id + '"><strong>' + ex.naam + '</strong><small>Doel: ' + it.sets + ' × ' + esc(ui.reeks(it.reps)) + ' · ' + it.rust + ' s rust' + (pr ? ' · record ' + ui.nl(pr, 2) + ' kg' : '') + '</small></button><button type="button" class="knop-icoon accent" data-detail="' + ex.id + '" aria-label="Uitvoering van ' + ex.naam + ' bekijken" title="Bekijk foto’s en uitleg">' + icon('speel') + '</button></div>' +
        '<div class="sets">' + rijen.map(function (r, i) {
          return '<div class="set' + (r.ok ? ' ok' : '') + '" data-i="' + i + '"><b>' + (i + 1) + '</b><label><input data-s="kg" inputmode="decimal" maxlength="6" placeholder="0" value="' + kommagetal(r.kg) + '" aria-label="Gewicht set ' + (i + 1) + '"' + (toekomst ? ' disabled' : '') + '><i>kg</i></label>' +
            '<label><input data-s="reps" inputmode="numeric" maxlength="3" value="' + r.reps + '" aria-label="' + (tijd ? 'Seconden' : 'Herhalingen') + ' set ' + (i + 1) + '"' + (toekomst ? ' disabled' : '') + '><i>' + (tijd ? 'sec' : 'reps') + '</i></label>' +
            '<button type="button" class="set-vink" data-vink data-f="v' + it.uid + i + '" aria-pressed="' + r.ok + '" aria-label="Set ' + (i + 1) + ' van ' + ex.naam + ' afvinken"' + (toekomst ? ' disabled' : '') + '>' + icon('check') + '</button></div>';
        }).join('') + '</div></li>';
    }).join('');
    return kop + (items.length ? '<div class="voortgang dun"><i style="width:' + (totaal ? (af / totaal) * 100 : 0) + '%"></i></div><p class="zacht">' + (toekomst ? 'Deze training ligt in de toekomst. Afvinken kan op de dag zelf.' : af + ' van ' + totaal + ' sets klaar. De rusttimer start vanzelf als je een set afvinkt.') + '</p><ol class="oefs">' + lijst + '</ol>' : '<p class="zacht">Je vinkte deze dag af zonder geplande oefeningen.</p>') +
      '<div class="acties">' + (toekomst ? '' : klaar ? '<button type="button" class="knop stil" data-heropen>Training heropenen</button>' : '<button type="button" class="knop groot" data-klaar>' + icon('check') + 'Training voltooid</button>') +
      (items.length && !toekomst ? '<button type="button" class="knop stil" data-rust="60" data-f="r60">' + icon('timer') + '60 s rust</button><button type="button" class="knop stil" data-rust="120" data-f="r120">' + icon('timer') + '2 min rust</button>' : '') + '</div>';
  }

  function statsHtml() {
    var s = P.streak(), g = store.state.gewichten, n = P.getraindInWeek(P.maandag(P.vandaag()));
    var doel = Fit.days.filter(function (d) { return store.state.plan.dagen[d.id].type === 'training'; }).length;
    function st(ic, w, l) { return '<div>' + icon(ic) + '<strong>' + w + '</strong><span>' + l + '</span></div>'; }
    return st('flame', s, s === 1 ? 'week op rij getraind' : 'weken op rij getraind') + st('check', n + (doel ? ' / ' + doel : ''), 'trainingen deze week') +
      st('dumbbell', P.aantalTrainingen(), 'trainingen in totaal') + st('beker', P.records().length, 'persoonlijke records');
  }

  /* ---- Gewicht ---- */
  function gewichtHtml() {
    var g = store.state.gewichten, laatste = g[g.length - 1];
    var verschil = g.length > 1 ? laatste.kg - g[0].kg : 0;
    return '<div class="sectie-kop"><h2>' + icon('weeg') + 'Lichaamsgewicht</h2>' + (laatste ? '<p class="groot-getal"><strong>' + ui.nl(laatste.kg) + ' kg</strong>' + (g.length > 1 ? '<small>' + (verschil > 0 ? '+' : verschil < 0 ? '−' : '±') + ui.nl(Math.abs(verschil)) + ' kg sinds ' + P.toon(g[0].datum, { day: 'numeric', month: 'short' }) + '</small>' : '') + '</p>' : '') + '</div>' +
      '<form class="rijform" data-gewicht><label class="veld"><span>Datum</span><input type="date" name="datum" max="' + P.vandaag() + '" value="' + P.vandaag() + '" required></label><label class="veld"><span>Gewicht (kg)</span><input name="kg" inputmode="decimal" maxlength="5" placeholder="bv. 72,5" required></label><button class="knop">Toevoegen</button></form>' +
      '<div class="grafiek"></div>' +
      (g.length ? '<details class="lijstje"><summary>Alle metingen (' + g.length + ')</summary><ul>' + g.slice().reverse().map(function (x) {
        return '<li><span>' + P.toon(x.datum) + '</span><strong>' + ui.nl(x.kg) + ' kg</strong><button type="button" class="knop-icoon" data-gweg="' + x.datum + '" aria-label="Meting van ' + P.toon(x.datum) + ' verwijderen">' + icon('vuilbak') + '</button></li>';
      }).join('') + '</ul></details>' : '');
  }

  function mooieStap(bereik) { return [0.5, 1, 2, 5, 10, 20, 50].filter(function (s) { return bereik / s <= 5; })[0] || 100; }

  function tekenGrafiek() {
    var vak = root.querySelector('.grafiek'), g = store.state.gewichten;
    if (!vak) return;
    if (g.length < 2) { vak.innerHTML = '<p class="grafiek-leeg">' + (g.length ? 'Voeg nog een meting toe om je lijn te zien.' : 'Voeg je eerste meting toe.') + '</p>'; return; }
    var W = Math.max(260, vak.clientWidth), H = 220, m = { l: 38, r: 16, t: 14, b: 26 };
    var t0 = +P.datum(g[0].datum), t1 = +P.datum(g[g.length - 1].datum);
    var kgs = g.map(function (x) { return x.kg; }), lo = Math.min.apply(0, kgs), hi = Math.max.apply(0, kgs);
    var stap = mooieStap(Math.max(hi - lo, 2));
    lo = Math.floor(lo / stap) * stap; hi = Math.ceil(hi / stap) * stap;
    if (lo === hi) { lo -= stap; hi += stap; }
    var x = function (k) { return m.l + ((+P.datum(k) - t0) / (t1 - t0)) * (W - m.l - m.r); };
    var y = function (v) { return m.t + ((hi - v) / (hi - lo)) * (H - m.t - m.b); };
    var pts = g.map(function (p) { return [x(p.datum), y(p.kg)]; });
    var raster = '';
    for (var v = lo; v <= hi + 0.001; v += stap) raster += '<line class="raster" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text x="' + (m.l - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + ui.nl(v) + '</text>';
    var lijn = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join('L');
    var kort = { day: 'numeric', month: 'short' };
    vak.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Lijngrafiek van je gewicht van ' + P.toon(g[0].datum) + ' tot ' + P.toon(g[g.length - 1].datum) + '">' + raster +
      '<text x="' + m.l + '" y="' + (H - 6) + '">' + P.toon(g[0].datum, kort) + '</text><text x="' + (W - m.r) + '" y="' + (H - 6) + '" text-anchor="end">' + P.toon(g[g.length - 1].datum, kort) + '</text>' +
      '<path class="vlak" d="' + lijn + 'L' + pts[pts.length - 1][0] + ',' + (H - m.b) + 'L' + pts[0][0] + ',' + (H - m.b) + 'Z"/><path class="lijn" d="' + lijn + '"/>' +
      '<line class="kruis" y1="' + m.t + '" y2="' + (H - m.b) + '" hidden/><circle class="punt" r="5" cx="' + pts[pts.length - 1][0] + '" cy="' + pts[pts.length - 1][1] + '"/></svg><div class="tooltip" hidden></div>';
    var svg = vak.querySelector('svg'), kruis = vak.querySelector('.kruis'), punt = vak.querySelector('.punt'), tip = vak.querySelector('.tooltip');
    function naar(i) {
      punt.setAttribute('cx', pts[i][0]); punt.setAttribute('cy', pts[i][1]);
      kruis.setAttribute('x1', pts[i][0]); kruis.setAttribute('x2', pts[i][0]);
    }
    svg.addEventListener('pointermove', function (e) {
      var px = ((e.clientX - svg.getBoundingClientRect().left) * W) / svg.getBoundingClientRect().width, i = 0;
      pts.forEach(function (p, j) { if (Math.abs(p[0] - px) < Math.abs(pts[i][0] - px)) i = j; });
      naar(i);
      kruis.removeAttribute('hidden');
      tip.hidden = false;
      tip.innerHTML = '<strong>' + ui.nl(g[i].kg) + ' kg</strong><span>' + P.toon(g[i].datum) + '</span>';
      tip.style.left = Math.min(W - 70, Math.max(70, pts[i][0])) + 'px';
      tip.style.top = Math.max(50, pts[i][1] - 12) + 'px';
    });
    svg.addEventListener('pointerleave', function () { kruis.setAttribute('hidden', ''); tip.hidden = true; naar(pts.length - 1); });
  }

  /* ---- Records ---- */
  function recordsHtml() {
    var r = P.records();
    return '<h2>' + icon('beker') + 'Persoonlijke records</h2><p class="zacht">Je zwaarste gewicht per oefening. Afgevinkte sets tellen automatisch mee.</p>' +
      '<form class="rijform" data-recordform><label class="veld breed"><span>Oefening</span><select name="ex" required><option value="">Kies een oefening</option>' + Object.keys(Fit.muscles).map(function (g) {
        return '<optgroup label="' + Fit.muscles[g].naam + '">' + Fit.exercises.filter(function (e) { return e.groep === g && !e.opTijd; }).map(function (e) { return '<option value="' + e.id + '">' + e.naam + '</option>'; }).join('') + '</optgroup>';
      }).join('') + '</select></label><label class="veld"><span>Gewicht (kg)</span><input name="kg" inputmode="decimal" maxlength="6" required></label><button class="knop">Toevoegen</button></form>' +
      (r.length ? '<ul class="records">' + r.map(function (x) {
        return '<li><button type="button" class="item-naam" data-detail="' + x.ex + '"><strong>' + Fit.exerciseById[x.ex].naam + '</strong><small>' + P.toon(x.datum) + (x.reps ? ' · ' + x.reps + ' reps' : '') + '</small></button><strong>' + ui.nl(x.kg, 2) + ' kg</strong>' +
          (x.id ? '<button type="button" class="knop-icoon" data-rweg="' + x.ex + '" aria-label="Record van ' + Fit.exerciseById[x.ex].naam + ' verwijderen">' + icon('vuilbak') + '</button>' : '<span class="plek" title="Uit je training">' + icon('dumbbell') + '</span>') + '</li>';
      }).join('') + '</ul>' : ui.leeg('beker', 'Nog geen records', 'Vink een set met gewicht af, of voeg zelf een record toe.'));
  }

  function tekenTraining() {
    ui.vul(root.querySelector('[data-deel="week"]'), weekHtml());
    ui.vul(root.querySelector('[data-deel="training"]'), trainingHtml());
    root.querySelector('[data-deel="stats"]').innerHTML = statsHtml();
  }
  function tekenRecords() { root.querySelector('[data-deel="records"]').innerHTML = recordsHtml(); root.querySelector('[data-deel="stats"]').innerHTML = statsHtml(); }
  function tekenGewicht() {
    var vak = root.querySelector('[data-deel="gewicht"]'), open = vak.querySelector('details[open]');
    vak.innerHTML = gewichtHtml();
    if (open && vak.querySelector('details')) vak.querySelector('details').open = true;
    tekenGrafiek();
  }
  function itemVan(el) { var u = el.closest('.oef').dataset.uid; return P.items(datum).filter(function (i) { return i.uid === u; })[0]; }

  var grafiekWacht;
  window.addEventListener('resize', function () {
    clearTimeout(grafiekWacht);
    grafiekWacht = setTimeout(function () { if (root && root.isConnected) tekenGrafiek(); }, 120);
  });

  Fit.pages.voortgang = {
    titel: 'Voortgang', icoon: 'grafiek',
    render: function (el) {
      root = el;
      datum = P.vandaag();
      el.innerHTML = '<header class="pagina-kop"><div><h1>Voortgang</h1><p>Vink je training af en zie jezelf sterker worden.</p></div></header>' +
        '<div class="stats" data-deel="stats"></div><section class="kaart"><div data-deel="week"></div><div data-deel="training"></div></section>' +
        '<div class="twee"><section class="kaart" data-deel="gewicht"></section><section class="kaart" data-deel="records"></section></div>';
      tekenTraining(); tekenGewicht(); tekenRecords();

      ui.on(el, 'click', '[data-week]', function (b) {
        datum = P.plus(datum, +b.dataset.week);
        if (datum > P.vandaag() && P.maandag(datum) === P.maandag(P.vandaag())) datum = P.vandaag();
        tekenTraining();
      });
      ui.on(el, 'click', '[data-datum]', function (b) { datum = b.dataset.datum; tekenTraining(); });
      ui.on(el, 'click', '[data-detail]', function (b) { Fit.exerciseUi.detail(b.dataset.detail, { zonderKnop: true }); });
      ui.on(el, 'click', '[data-rust]', function (b) { Fit.timer.start(+b.dataset.rust); });
      ui.on(el, 'change', '[data-s]', function (inp) {
        var it = itemVan(inp), i = +inp.closest('.set').dataset.i, k = inp.dataset.s, n = inp.value.trim() === '' ? 0 : ui.getal(inp.value);
        if (!(n >= 0 && n <= 999) || (k === 'reps' && n % 1)) { ui.toast(k === 'kg' ? 'Vul een gewicht tussen 0 en 999 kg in.' : 'Vul een geheel getal in.'); }
        else { var w = {}; w[k] = n; P.wijzigRij(datum, it, i, w); tekenRecords(); }
        /* Andere velden bijwerken zonder de focus te verstoren */
        P.rijen(datum, it).forEach(function (r, j) {
          var rij = inp.closest('.sets').children[j];
          rij.querySelector('[data-s="kg"]').value = kommagetal(r.kg);
          rij.querySelector('[data-s="reps"]').value = r.reps;
        });
      });
      ui.on(el, 'click', '[data-vink]', function (b) {
        var it = itemVan(b), i = +b.closest('.set').dataset.i, rij = store.copy(P.rijen(datum, it)[i]), oud = P.record(it.ex);
        P.wijzigRij(datum, it, i, { ok: !rij.ok });
        if (!rij.ok) {
          if (datum === P.vandaag() && it.rust) Fit.timer.start(it.rust);
          if (rij.kg > oud) ui.toast(oud ? 'Nieuw record: ' + ui.nl(rij.kg, 2) + ' kg op ' + Fit.exerciseById[it.ex].naam + '!' : 'Eerste record genoteerd: ' + ui.nl(rij.kg, 2) + ' kg.');
        }
        tekenTraining(); tekenRecords();
      });
      ui.on(el, 'click', '[data-klaar]', function () {
        P.voltooi(datum, true);
        Fit.timer.stop();
        tekenTraining();
        var s = P.streak();
        ui.toast('Sterk gewerkt! ' + (s > 1 ? 'Je traint nu ' + s + ' weken op rij.' : 'Je training is bewaard.'));
      });
      ui.on(el, 'click', '[data-heropen]', function () { P.voltooi(datum, false); tekenTraining(); });
      el.addEventListener('submit', function (e) {
        e.preventDefault();
        var f = e.target, kg = ui.getal(f.elements.kg.value);
        if ('gewicht' in f.dataset) {
          var d = f.elements.datum.value;
          if (!(kg >= 35 && kg <= 250)) return ui.toast('Vul een gewicht tussen 35 en 250 kg in.');
          if (!d || d > P.vandaag()) return ui.toast('Kies een datum die niet in de toekomst ligt.');
          P.bewaarGewicht(d, kg);
          tekenGewicht();
          ui.toast('Gewicht bewaard.');
        } else {
          if (!(kg > 0 && kg <= 999)) return ui.toast('Vul een gewicht tussen 0 en 999 kg in.');
          var ex = f.elements.ex.value, vorig = P.record(ex);
          if (kg <= vorig) return ui.toast('Je huidige record is ' + ui.nl(vorig, 2) + ' kg. Vul een hoger gewicht in.');
          store.state.records.push({ id: store.uid(), ex: ex, kg: kg, datum: P.vandaag() });
          store.save();
          tekenRecords(); tekenTraining();
          ui.toast('Record bewaard.');
        }
      });
      ui.on(el, 'click', '[data-gweg]', function (b) {
        store.state.gewichten = store.state.gewichten.filter(function (g) { return g.datum !== b.dataset.gweg; });
        var l = store.state.gewichten;
        if (l.length && store.state.profiel) store.state.profiel.gewicht = l[l.length - 1].kg;
        store.save(); tekenGewicht();
      });
      ui.on(el, 'click', '[data-rweg]', function (b) {
        store.state.records = store.state.records.filter(function (r) { return r.ex !== b.dataset.rweg; });
        store.save(); tekenRecords(); tekenTraining();
      });
    }
  };
})();

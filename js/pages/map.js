/* PAGINA'S – Spierkaart en Oefeningen. */
(function () {
  var ui = Fit.ui, icon = ui.icon;
  var kant = 'voor', gekozen = null;   // blijft bewaard zolang de site open is

  Fit.pages.spierkaart = {
    titel: 'Spierkaart', icoon: 'lichaam',
    render: function (root) {
      root.innerHTML = '<header class="pagina-kop"><div><h1>Spierkaart</h1><p>Klik op een spier en ontdek de beste oefeningen per deel.</p></div></header>' +
        '<div class="kaartvlak"><section class="kaart figuur"><div class="figuur-kop"><div class="schakel" role="group" aria-label="Kant van het lichaam">' +
        '<button type="button" data-kant="voor">Voorkant</button><button type="button" data-kant="achter">Achterkant</button></div>' +
        '<button type="button" class="knop klein stil" data-draai>' + icon('draai') + 'Draai</button></div>' +
        '<div class="figuur-svg"></div><p class="figuur-naam" aria-hidden="true"></p></section>' +
        '<section class="kaart paneel" aria-live="polite" tabindex="-1"></section></div>';
      var vak = root.querySelector('.figuur-svg'), naam = root.querySelector('.figuur-naam'), paneel = root.querySelector('.paneel');

      function tekenLichaam() {
        vak.innerHTML = Fit.bodyView.svg(kant, { klikbaar: true, actief: gekozen ? [gekozen] : [] });
        root.querySelectorAll('[data-kant]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.kant === kant); });
        markeer();
      }
      function markeer() {
        var groep = gekozen && Fit.partToGroup[gekozen];
        vak.querySelectorAll('.spier').forEach(function (g) {
          var aan = g.dataset.deel === gekozen;
          g.classList.toggle('aan', aan);
          g.classList.toggle('groep', !aan && g.dataset.groep === groep);
          g.setAttribute('aria-pressed', aan);
        });
        naam.textContent = gekozen ? Fit.muscleName(gekozen) : 'Kies een spier';
      }
      function draai(naar) {
        if (naar === kant) return;
        kant = naar;
        vak.classList.add('draait');
        setTimeout(function () { if (!vak.isConnected) return; tekenLichaam(); vak.classList.remove('draait'); }, 180);
      }
      function tekenPaneel() {
        if (!gekozen) {
          paneel.innerHTML = '<h2>Of kies een spiergroep</h2><div class="spierkeuze">' + Object.keys(Fit.muscles).map(function (g) {
            return '<button type="button" data-groepkies="' + g + '">' + Fit.bodyView.icoon(g) + Fit.muscles[g].naam + '</button>';
          }).join('') + '</div>';
          return;
        }
        var g = Fit.partToGroup[gekozen], m = Fit.muscles[g], delen = Object.keys(m.delen);
        paneel.innerHTML = '<header class="paneel-kop">' + Fit.bodyView.icoon(g) + '<div><h2>' + m.naam + '</h2><p>' + m.info + '</p></div>' +
          '<button type="button" class="knop-icoon" data-sluitpaneel aria-label="Paneel sluiten">' + icon('x') + '</button></header>' +
          (delen.length > 1 ? '<div class="deel-tabs" role="group" aria-label="Delen van ' + m.naam.toLowerCase() + '">' + delen.map(function (d) {
            return '<button type="button" data-deelkies="' + d + '" aria-pressed="' + (d === gekozen) + '">' + m.delen[d] + '</button>';
          }).join('') + '</div>' : '') +
          delen.map(function (d) {
            var ex = Fit.exercises.filter(function (e) { return e.deel === d; });
            return '<section class="deel' + (d === gekozen ? ' aan' : '') + '" id="deel-' + d + '"><h3>' + m.delen[d] + '<small>' + ex.length + ' oefeningen</small></h3><ul>' + ex.map(Fit.exerciseUi.rij).join('') + '</ul></section>';
          }).join('');
      }
      function kies(deel, scroll) {
        gekozen = deel;
        markeer();
        tekenPaneel();
        var doel = paneel.querySelector('#deel-' + deel);
        var smal = window.matchMedia('(max-width: 900px)').matches;
        if (scroll && smal) (doel || paneel).scrollIntoView({ behavior: 'smooth', block: 'start' });
        else if (doel) paneel.scrollTo({ top: Math.max(0, doel.offsetTop - 130), behavior: 'smooth' });
      }

      tekenLichaam();
      tekenPaneel();

      ui.on(vak, 'click', '.spier', function (g) { if (g.dataset.deel === gekozen) { gekozen = null; markeer(); tekenPaneel(); } else kies(g.dataset.deel, true); });
      ui.on(vak, 'keydown', '.spier', function (g, e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kies(g.dataset.deel, true); } });
      ui.on(vak, 'pointerover', '.spier', function (g) { naam.textContent = Fit.muscleName(g.dataset.deel); });
      vak.addEventListener('pointerleave', function () { naam.textContent = gekozen ? Fit.muscleName(gekozen) : 'Kies een spier'; });
      ui.on(root, 'click', '[data-kant]', function (b) { draai(b.dataset.kant); });
      ui.on(root, 'click', '[data-draai]', function () { draai(kant === 'voor' ? 'achter' : 'voor'); });
      ui.on(root, 'click', '[data-sluitpaneel]', function () { gekozen = null; markeer(); tekenPaneel(); });
      ui.on(root, 'click', '[data-groepkies]', function (b) {
        var delen = Object.keys(Fit.muscles[b.dataset.groepkies].delen);
        var zichtbaar = delen.filter(function (d) { return Fit.body[kant][d]; })[0];
        if (!zichtbaar) draai(kant === 'voor' ? 'achter' : 'voor');
        kies(zichtbaar || delen.filter(function (d) { return Fit.body[kant][d]; })[0] || delen[0]);
      });
      ui.on(root, 'click', '[data-deelkies]', function (b) {
        var d = b.dataset.deelkies;
        if (!Fit.body[kant][d]) draai(kant === 'voor' ? 'achter' : 'voor');
        kies(d, true);
      });
      ui.on(root, 'click', '[data-detail]', function (b) { Fit.exerciseUi.detail(b.dataset.detail); });
      ui.on(root, 'click', '[data-plan]', function (b) { Fit.exerciseUi.kiesDag(b.dataset.plan); });
    }
  };

  Fit.pages.oefeningen = {
    titel: 'Oefeningen', icoon: 'boek',
    render: function (root) {
      root.innerHTML = '<header class="pagina-kop"><div><h1>Oefeningen</h1><p>' + Fit.exercises.length + ' oefeningen met uitleg, fouten en tips.</p></div></header><div class="bibliotheek"></div>';
      Fit.exerciseUi.lijst(root.querySelector('.bibliotheek'));
    }
  };
})();

/* PAGINA – Home: wat je vandaag moet doen en waar je staat. */
(function () {
  var ui = Fit.ui, icon = ui.icon, esc = ui.esc, store = Fit.store, P = Fit.progress;

  function groet() {
    var u = new Date().getHours();
    return u < 6 ? 'Goedenacht' : u < 12 ? 'Goedemorgen' : u < 18 ? 'Goedemiddag' : 'Goedenavond';
  }
  function volgendeTraining(nu) {
    for (var i = 1; i <= 7; i++) {
      var k = P.plus(nu, i);
      if (store.state.plan.dagen[P.dagId(k)].type === 'training') return k;
    }
    return null;
  }

  Fit.pages.home = {
    titel: 'Home', icoon: 'home',
    render: function (root) {
      var nu = P.vandaag(), plan = store.state.plan, dag = plan.dagen[P.dagId(nu)], heeftPlan = store.planHasTraining(plan);
      var s = P.sessie(nu), klaar = s && s.klaar, actief = [], kop, tekst, knoppen;
      var datum = P.toon(nu, { weekday: 'long', day: 'numeric', month: 'long' });

      if (!heeftPlan) {
        actief = ['borst', 'schouders', 'buik', 'quadriceps', 'biceps'];
        kop = 'Jouw trainingsschema, klaar in twee minuten.';
        tekst = 'Beantwoord twaalf korte vragen. Je krijgt een weekplanning, een voedingsplan en een boodschappenlijst die bij jou passen.';
        knoppen = '<a class="knop groot" href="#/auto">' + icon('wand') + 'Maak mijn planning</a><a class="knop groot stil" href="#/planning">Zelf samenstellen</a>';
      } else if (klaar) {
        actief = dag.spieren;
        kop = 'Training van vandaag: klaar!';
        tekst = 'Goed gedaan. Eet iets met eiwit, drink genoeg water en slaap goed.';
        knoppen = '<a class="knop groot" href="#/voortgang">' + icon('grafiek') + 'Bekijk je voortgang</a><a class="knop groot stil" href="#/voeding">Wat eet ik nu?</a>';
      } else if (dag.type === 'training') {
        actief = dag.spieren;
        kop = dag.spieren.length ? 'Vandaag: ' + dag.spieren.slice(0, 3).map(function (g) { return Fit.muscles[g].naam.toLowerCase(); }).join(', ').replace(/, ([^,]*)$/, ' en $1') : 'Vandaag is een trainingsdag';
        tekst = dag.items.length ? dag.items.length + (dag.items.length === 1 ? ' oefening staat' : ' oefeningen staan') + ' klaar: ' + dag.items.slice(0, 3).map(function (i) { return Fit.exerciseById[i.ex].naam; }).join(', ') + (dag.items.length > 3 ? ' en meer.' : '.') : 'Je hebt nog geen oefeningen gekozen voor vandaag.';
        knoppen = dag.items.length ? '<a class="knop groot" href="#/voortgang">' + icon('speel') + 'Start training</a><a class="knop groot stil" href="#/planning">Planning aanpassen</a>' : '<a class="knop groot" href="#/planning">' + icon('plus') + 'Oefeningen kiezen</a>';
      } else {
        var v = volgendeTraining(nu);
        kop = 'Vandaag rust je uit.';
        tekst = 'Een wandeling of wat stretchen mag altijd. ' + (v ? 'Je volgende training is ' + P.toon(v, { weekday: 'long' }) + '.' : '');
        knoppen = '<a class="knop groot" href="#/planning">' + icon('kalender') + 'Bekijk je week</a><a class="knop groot stil" href="#/spierkaart">Ontdek de spierkaart</a>';
      }

      var g = store.state.gewichten, p = store.state.profiel, streak = P.streak();
      var kcal = p && p.doel && !Fit.forms.controleLichaam(p) ? ui.nl(Fit.nutrition.bereken(p, store.state.tempo).kcal, 0) : '–';
      var doel = Fit.days.filter(function (d) { return plan.dagen[d.id].type === 'training'; }).length;
      var ma = P.maandag(nu);
      function stat(href, ic, w, l) { return '<a href="' + href + '">' + icon(ic) + '<strong>' + w + '</strong><span>' + l + '</span></a>'; }
      /* Toon de kant van het lichaam waar de meeste spieren van vandaag zichtbaar zijn */
      var achter = actief.length && actief.filter(function (x) { return ['rug', 'triceps', 'bilspieren'].indexOf(x) > -1; }).length > actief.length / 2;

      root.innerHTML = '<section class="held"><div class="held-tekst"><p class="datum">' + groet() + ' · ' + datum + '</p><h1>' + esc(kop) + '</h1><p>' + tekst + '</p><div class="acties">' + knoppen + '</div></div>' +
        '<div class="held-lichaam">' + Fit.bodyView.svg(achter ? 'achter' : 'voor', { actief: actief }) + '</div></section>' +
        '<div class="stats">' + stat('#/voortgang', 'flame', streak, streak === 1 ? 'week op rij' : 'weken op rij') +
        stat('#/voortgang', 'check', P.getraindInWeek(ma) + (doel ? ' / ' + doel : ''), 'trainingen deze week') +
        stat('#/voeding', 'voeding', kcal, 'kcal per dag') + stat('#/voortgang', 'weeg', g.length ? ui.nl(g[g.length - 1].kg) : '–', 'kg lichaamsgewicht') + '</div>' +
        (heeftPlan ? '<section class="kaart"><div class="sectie-kop"><h2>Deze week</h2><a class="knop klein stil" href="#/planning">Aanpassen</a></div><div class="weeklijst">' + Fit.days.map(function (d, i) {
          var x = plan.dagen[d.id], k = P.plus(ma, i), ses = P.sessie(k), ok = ses && ses.klaar, t = x.type === 'training';
          return '<div class="' + (k === nu ? 'vandaag ' : '') + (t ? 'training' : '') + '"><b class="dag-ic' + (t ? ' aan' : '') + '">' + d.id + '</b><span><strong>' + (t ? Fit.dayKind(x) || 'Training' : 'Rustdag') + '</strong><small>' + (t ? (x.spieren.length ? x.spieren.map(Fit.muscleName).join(', ') + ' · ' : '') + x.items.length + (x.items.length === 1 ? ' oefening' : ' oefeningen') : 'Herstel') + '</small></span>' + (ok ? '<span class="tag vol">' + icon('check') + 'Klaar</span>' : icon(t ? 'dumbbell' : 'maan')) + '</div>';
        }).join('') + '</div></section>' : '') +
        '<h2 class="tussenkop">Ga verder met</h2><div class="snel">' + [
          ['#/auto', 'wand', 'Automatische planning', 'Een schema op maat van je doel, tijd en materiaal.'],
          ['#/spierkaart', 'lichaam', 'Spierkaart', 'Klik op een spier en vind de beste oefeningen.'],
          ['#/oefeningen', 'boek', 'Oefeningen', Fit.exercises.length + ' oefeningen met uitleg stap voor stap.'],
          ['#/voeding', 'voeding', 'Voeding', 'Calorieën, macro’s, menu en boodschappenlijst.']
        ].map(function (x) { return '<a class="kaart" href="' + x[0] + '">' + icon(x[1]) + '<strong>' + x[2] + '</strong><span>' + x[3] + '</span></a>'; }).join('') + '</div>';
    }
  };
})();

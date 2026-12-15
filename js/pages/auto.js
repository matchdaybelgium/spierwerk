/* PAGINA – Automatische planning: vragenlijst in 12 stappen en het resultaat. */
(function () {
  var ui = Fit.ui, icon = ui.icon, esc = ui.esc, store = Fit.store;
  var root;

  function V() { return store.state.vragen; }
  function A() { return store.state.vragen.antwoorden; }

  function keuzes(veld, bron, meer) {
    var a = A()[veld];
    return '<div class="keuzes" role="group">' + Object.keys(bron).map(function (k) {
      var o = bron[k], aan = meer ? (a || []).indexOf(k) > -1 : String(a) === k;
      return '<button type="button" class="keuze" data-veld="' + veld + '" data-w="' + k + '"' + (meer ? ' data-meer' : '') + ' aria-pressed="' + aan + '">' +
        (o.icoon ? icon(o.icoon) : o.svg || '') + '<span><strong>' + o.naam + '</strong>' + (o.uitleg ? '<small>' + o.uitleg + '</small>' : '') + '</span></button>';
    }).join('') + '</div>';
  }
  function getalKeuzes(veld, lijst, eenheid) {
    return '<div class="getallen" role="group">' + lijst.map(function (n) {
      return '<button type="button" class="keuze getal" data-veld="' + veld + '" data-w="' + n + '" data-getal aria-pressed="' + (A()[veld] === n) + '"><strong>' + n + '</strong><small>' + eenheid + '</small></button>';
    }).join('') + '</div>';
  }
  function spierBron() {
    var b = {};
    Object.keys(Fit.muscles).forEach(function (g) { b[g] = { naam: Fit.muscles[g].naam, svg: Fit.bodyView.icoon(g) }; });
    return b;
  }

  /* Lichaamsgegevens en voeding worden ook op de voedingspagina gebruikt */
  function lichaamVelden(a) {
    function radio(k, naam) { return '<label class="radio"><input type="radio" name="geslacht" value="' + k + '"' + (a.geslacht === k ? ' checked' : '') + '><span>' + naam + '</span></label>'; }
    function num(k, label, eenheid) { return '<label class="veld"><span>' + label + '</span><span class="met-eenheid"><input name="' + k + '" inputmode="decimal" maxlength="5" value="' + esc(a[k] === undefined ? '' : String(a[k]).replace('.', ',')) + '"><i>' + eenheid + '</i></span></label>'; }
    return '<fieldset class="radios"><legend>Geslacht</legend>' + radio('man', 'Man') + radio('vrouw', 'Vrouw') + '</fieldset>' +
      '<div class="veldrij">' + num('leeftijd', 'Leeftijd', 'jaar') + num('lengte', 'Lengte', 'cm') + num('gewicht', 'Gewicht', 'kg') + '</div>' +
      '<fieldset class="radios kolom"><legend>Hoe actief ben je buiten de gym?</legend>' + Object.keys(Fit.activity).map(function (k) {
        var o = Fit.activity[k];
        return '<label class="radio"><input type="radio" name="activiteit" value="' + k + '"' + (a.activiteit === k ? ' checked' : '') + '><span>' + o.naam + '<small>' + o.uitleg + '</small></span></label>';
      }).join('') + '</fieldset>';
  }
  function leesLichaam(form, a) {
    ['geslacht', 'activiteit'].forEach(function (k) { var x = form.querySelector('[name="' + k + '"]:checked'); if (x) a[k] = x.value; });
    ['leeftijd', 'lengte', 'gewicht'].forEach(function (k) {
      var n = ui.getal(form.querySelector('[name="' + k + '"]').value);
      if (isNaN(n)) delete a[k]; else a[k] = k === 'leeftijd' ? Math.floor(n) : n;
    });
  }
  function controleLichaam(a) {
    if (!a.geslacht) return 'Kies je geslacht. We hebben dit nodig voor de calorieformule.';
    if (!(a.leeftijd >= 14 && a.leeftijd <= 90)) return 'Vul een leeftijd tussen 14 en 90 jaar in.';
    if (!(a.lengte >= 120 && a.lengte <= 230)) return 'Vul je lengte in centimeter in, tussen 120 en 230.';
    if (!(a.gewicht >= 35 && a.gewicht <= 250)) return 'Vul je gewicht in kilogram in, tussen 35 en 250.';
    if (!a.activiteit) return 'Kies hoe actief je bent buiten de gym.';
    return '';
  }
  function dieetVelden(a) {
    var d = a.dieet || [];
    return '<div class="vinkjes">' + Object.keys(Fit.dietLabels).map(function (k) {
      return '<label class="radio"><input type="checkbox" name="dieet" value="' + k + '"' + (d.indexOf(k) > -1 ? ' checked' : '') + '><span>' + Fit.dietLabels[k] + '</span></label>';
    }).join('') + '</div><label class="veld"><span>Allergieën (optioneel)</span><input name="allergie" maxlength="120" placeholder="bv. noten, gluten" value="' + esc(a.allergie || '') + '"></label><p class="zacht">Scheid meerdere allergieën met een komma.</p>';
  }
  /* "Ik eet alles" sluit de andere keuzes uit */
  function dieetKlik(form, inp) {
    form.querySelectorAll('[name="dieet"]').forEach(function (x) {
      if (inp.checked && x !== inp && (inp.value === 'alles' || x.value === 'alles')) x.checked = false;
    });
  }
  function leesDieet(form, a) {
    a.dieet = Array.prototype.map.call(form.querySelectorAll('[name="dieet"]:checked'), function (x) { return x.value; });
    a.allergie = form.querySelector('[name="allergie"]').value.trim();
  }
  Fit.forms = { lichaamVelden: lichaamVelden, leesLichaam: leesLichaam, controleLichaam: controleLichaam, dieetVelden: dieetVelden, leesDieet: leesDieet, dieetKlik: dieetKlik };

  var stappen = [
    { vraag: 'Wat is je doel?', html: function () { return keuzes('doel', Fit.goals); }, ok: function (a) { return a.doel ? '' : 'Kies een doel om verder te gaan.'; } },
    { vraag: 'Wat is je niveau?', html: function () { return keuzes('niveau', Fit.userLevels); }, ok: function (a) { return a.niveau ? '' : 'Kies je niveau om verder te gaan.'; } },
    { vraag: 'Hoeveel keer per week wil je trainen?', html: function () { return getalKeuzes('aantal', [2, 3, 4, 5, 6], 'keer'); }, ok: function (a) { return a.aantal ? '' : 'Kies hoeveel keer je wil trainen.'; } },
    { vraag: 'Hoe wil je je training verdelen?', uitleg: function () { return 'Push is duwen: borst, schouders en triceps. Pull is trekken: rug en biceps.'; }, html: function (a) { if (!a.split) a.split = 'ppl'; return keuzes('split', Fit.splitChoices) + '<p class="tip">' + icon('kalender') + '<span><strong>Jouw week:</strong> ' + (a.split === 'slim' ? Fit.splits : Fit.splitsPpl)[a.aantal].dagen.map(function (d) { return Fit.sessions[d].naam; }).join(', ') + '.</span></p>'; }, ok: function () { return ''; } },
    {
      vraag: 'Welke dagen wil je trainen?',
      uitleg: function (a) { return 'Kies precies ' + a.aantal + ' dagen.'; },
      html: function (a) {
        var d = a.dagen || [];
        return '<div class="dagkeuze" role="group">' + Fit.days.map(function (x) {
          return '<button type="button" data-dagkeuze="' + x.id + '" aria-label="' + x.naam + '" aria-pressed="' + (d.indexOf(x.id) > -1) + '"><b>' + x.id + '</b>' + icon(d.indexOf(x.id) > -1 ? 'dumbbell' : 'maan') + '</button>';
        }).join('') + '</div><p class="teller">' + d.length + ' van ' + a.aantal + ' gekozen</p>' +
          '<button type="button" class="knop stil" data-beste>' + icon('wand') + 'Verdeel slim voor mij</button>' +
          (a.split === 'slim' && a.aantal < 4 && d.length === a.aantal && Fit.generator.heeftBuren(d) ? '<p class="tip">' + icon('info') + '<span>Je traint op dagen na elkaar. We wisselen dan zware en lichte spiergroepen af. Met een rustdag ertussen herstel je beter.</span></p>' : '');
      },
      ok: function (a) { var n = (a.dagen || []).length; return n === a.aantal ? '' : n < a.aantal ? 'Kies nog ' + (a.aantal - n) + (a.aantal - n === 1 ? ' dag' : ' dagen') + '.' : 'Kies maar ' + a.aantal + ' dagen.'; }
    },
    { vraag: 'Hoeveel tijd heb je per training?', uitleg: function () { return 'Inclusief opwarming.'; }, html: function () { return getalKeuzes('tijd', [30, 45, 60, 90], 'minuten'); }, ok: function (a) { return a.tijd ? '' : 'Kies hoeveel tijd je hebt.'; } },
    { vraag: 'Wanneer train je het liefst?', html: function () { return keuzes('moment', Fit.moments); }, ok: function (a) { return a.moment ? '' : 'Kies een moment.'; } },
    { vraag: 'Waar train je?', html: function () { return keuzes('locatie', Fit.locations); }, ok: function (a) { return a.locatie ? '' : 'Kies waar je traint.'; } },
    { vraag: 'Welke spieren wil je extra aandacht geven?', uitleg: function () { return 'Meerdere keuzes mogelijk. Geen voorkeur? Ga dan gewoon verder.'; }, html: function () { return '<div class="compact">' + keuzes('focus', spierBron(), true) + '</div>'; }, ok: function () { return ''; } },
    {
      vraag: 'Heb je blessures of spieren die je moet ontzien?', uitleg: function () { return 'Optioneel. Oefeningen die deze zones belasten, laten we weg.'; },
      html: function () {
        var g = {};
        Object.keys(Fit.joints).forEach(function (k) { g[k] = { naam: Fit.joints[k] }; });
        return '<h3>Gewrichten en zones</h3><div class="compact">' + keuzes('ontzien', g, true) + '</div><h3>Spieren</h3><div class="compact">' + keuzes('ontzien', spierBron(), true) + '</div>' +
          '<p class="tip">' + icon('info') + '<span>Heb je pijn of een recente blessure? Vraag dan eerst raad aan je arts of kinesist.</span></p>';
      }, ok: function () { return ''; }
    },
    { vraag: 'Vertel iets over je lichaam', uitleg: function () { return 'We gebruiken dit om je calorieën te berekenen. Alles blijft op je eigen toestel.'; }, html: function (a) { return '<form class="vragenform">' + lichaamVelden(a) + '<button hidden></button></form>'; }, lees: leesLichaam, ok: controleLichaam },
    { vraag: 'Wat eet je graag of niet?', uitleg: function () { return 'Je kan meerdere voorkeuren combineren.'; }, html: function (a) { return '<form class="vragenform">' + dieetVelden(a) + '<button hidden></button></form>'; }, lees: leesDieet, ok: function (a) { return (a.dieet || []).length ? '' : 'Kies minstens één voorkeur. Eet je alles? Kies dan “Ik eet alles”.'; } }
  ];

  function leesForm() {
    var s = stappen[V().stap], f = root.querySelector('.vragenform');
    if (s.lees && f) { s.lees(f, A()); store.save(); }
  }

  function tekenVraag(richting) {
    var n = Math.min(V().stap, stappen.length - 1), s = stappen[n], a = A(), laatste = n === stappen.length - 1;
    root.innerHTML = '<section class="vragenlijst"><header><div class="vraag-top"><h1>Automatische planning</h1><span>Vraag ' + (n + 1) + ' van ' + stappen.length + '</span></div>' +
      '<div class="voortgang" role="progressbar" aria-label="Voortgang" aria-valuemin="1" aria-valuemax="' + stappen.length + '" aria-valuenow="' + (n + 1) + '"><i style="width:' + ((n + 1) / stappen.length) * 100 + '%"></i></div></header>' +
      '<div class="vraag ' + (richting || '') + '"><h2 tabindex="-1">' + s.vraag + '</h2>' + (s.uitleg ? '<p class="zacht">' + s.uitleg(a) + '</p>' : '') + '<div class="vraag-inhoud">' + s.html(a) + '</div></div>' +
      '<p class="foutmelding" role="alert"></p><footer class="vraag-voet"><button type="button" class="knop stil" data-vorige' + (n === 0 ? ' disabled' : '') + '>' + icon('links') + 'Vorige</button>' +
      '<button type="button" class="knop" data-volgende>' + (laatste ? icon('wand') + 'Maak mijn planning' : 'Volgende' + icon('rechts')) + '</button></footer>' +
      (store.state.autoPlan ? '<button type="button" class="tekstknop" data-terug>Terug naar mijn laatste resultaat</button>' : '') + '</section>';
  }
  function hertekenInhoud() {
    var s = stappen[V().stap], c = root.querySelector('.vraag-inhoud'), act = document.activeElement;
    var kies = act && c.contains(act) ? (act.dataset.dagkeuze ? '[data-dagkeuze="' + act.dataset.dagkeuze + '"]' : act.dataset.w ? '[data-veld="' + act.dataset.veld + '"][data-w="' + act.dataset.w + '"]' : '') : '';
    c.innerHTML = s.html(A());
    if (kies && c.querySelector(kies)) c.querySelector(kies).focus({ preventScroll: true });
    root.querySelector('.foutmelding').textContent = '';
  }

  function volgende() {
    leesForm();
    var fout = stappen[V().stap].ok(A());
    if (fout) { root.querySelector('.foutmelding').textContent = fout; return; }
    if (V().stap < stappen.length - 1) { V().stap += 1; store.save(); tekenVraag('naar-links'); naarVraag(); }
    else maakPlan(0);
  }
  function naarVraag() { window.scrollTo(0, 0); root.querySelector('.vraag h2').focus({ preventScroll: true }); }

  function maakPlan(seed) {
    var p = store.copy(A());
    p.niveau = +p.niveau;
    store.state.profiel = p;
    store.state.autoPlan = Fit.generator.maak(p, seed);
    store.state.vragen.klaar = true;
    store.state.boodschappen = {};
    if (!store.state.gewichten.length) store.state.gewichten.push({ datum: Fit.progress.vandaag(), kg: p.gewicht });
    store.save();
    tekenResultaat();
    window.scrollTo(0, 0);
  }

  function trainingHtml(t) {
    return '<article class="kaart training"><header class="dag-kop"><b class="dag-ic aan">' + t.dag + '</b><div><h3>' + Fit.dayName(t.dag) + '</h3><small>' + t.naam + ' · ongeveer ' + t.minuten + ' min</small></div></header>' +
      '<div class="dag-spieren">' + t.spieren.map(function (g) { return '<span class="chip">' + Fit.bodyView.icoon(g) + Fit.muscles[g].naam + '</span>'; }).join('') + '</div>' +
      (t.items.length ? '<ol class="schema">' + t.items.map(function (i) {
        var ex = Fit.exerciseById[i.ex];
        return '<li><button type="button" data-detail="' + ex.id + '"><strong>' + ex.naam + '</strong><small>' + Fit.muscleName(ex.deel) + '</small></button>' +
          '<span class="dosis"><strong>' + i.sets + ' × ' + ui.reeks(i.reps) + '</strong><small>' + i.rust + ' s rust</small></span>' +
          (i.licht ? '<span class="tag">Licht</span>' : i.focus ? '<span class="tag vol">Extra</span>' : '') + '</li>';
      }).join('') + '</ol>' : '<p class="dag-leeg">We vonden geen geschikte oefeningen voor deze dag. Pas de zones aan die je wil ontzien, of kies een andere plaats om te trainen.</p>') + '</article>';
  }

  function tekenResultaat() {
    var auto = store.state.autoPlan, p = store.state.profiel, v = Fit.nutrition.bereken(p, store.state.tempo);
    var licht = auto.trainingen.some(function (t) { return t.items.some(function (i) { return i.licht; }); });
    var ontzien = (p.ontzien || []).map(function (k) { return (Fit.joints[k] || Fit.muscleName(k)).toLowerCase(); });
    root.innerHTML = '<header class="pagina-kop"><div><h1>Jouw planning staat klaar</h1><p>' + auto.uitleg + '</p></div></header>' +
      '<div class="samenvatting"><div>' + icon(Fit.goals[p.doel].icoon) + '<span><small>Doel</small><strong>' + Fit.goals[p.doel].naam + '</strong></span></div>' +
      '<div>' + icon('kalender') + '<span><small>Split</small><strong>' + auto.split + '</strong></span></div>' +
      '<div>' + icon('timer') + '<span><small>Per training</small><strong>Tot ' + p.tijd + ' min</strong></span></div>' +
      '<div>' + icon('flame') + '<span><small>Per dag</small><strong>' + ui.nl(v.kcal, 0) + ' kcal</strong></span></div></div>' +
      '<div class="acties"><button type="button" class="knop groot" data-overnemen>' + icon('opslaan') + 'Opslaan als mijn planning</button>' +
      '<button type="button" class="knop stil" data-variant>' + icon('opnieuw') + 'Andere oefeningen</button>' +
      '<button type="button" class="knop stil" data-opnieuw>' + icon('potlood') + 'Antwoorden aanpassen</button></div>' +
      '<div class="weekstrip vast" aria-label="Verdeling van trainingen en rustdagen">' + Fit.days.map(function (d) {
        var t = auto.trainingen.filter(function (x) { return x.dag === d.id; })[0];
        return '<div class="' + (t ? 'training' : '') + '"><b>' + d.id + '</b>' + icon(t ? 'dumbbell' : 'maan') + '<small>' + (t ? t.naam.replace(' body', '') : 'Rust') + '</small></div>';
      }).join('') + '</div>' +
      (licht ? '<p class="tip">' + icon('info') + '<span><strong>Licht</strong> betekent: deze spier trainde je de dag ervoor al zwaar. Je doet daarom minder sets met een lager gewicht, zodat hij kan herstellen.</span></p>' : '') +
      (ontzien.length ? '<p class="tip">' + icon('info') + '<span>We hielden rekening met: ' + esc(ontzien.join(', ')) + '. Stop altijd als een oefening pijn doet.</span></p>' : '') +
      '<div class="week">' + auto.trainingen.map(trainingHtml).join('') + '</div>' +
      '<div class="twee"><section class="kaart"><h2>' + icon(Fit.moments[p.moment].icoon) + 'Tips voor ' + { ochtend: 'een ochtendtraining', middag: 'een middagtraining', avond: 'een avondtraining' }[p.moment] + '</h2><ul class="punten">' +
      Fit.momentTips[p.moment].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></section>' +
      '<section class="kaart"><h2>' + icon('trend') + 'Zo maak je vooruitgang</h2><ul class="punten"><li>Warm 5 minuten op en doe een lichte set voor je eerste oefening.</li><li>' + Fit.generalTips[p.doel] + '</li><li>Volg dit schema 8 tot 10 weken en noteer je gewichten bij Voortgang.</li></ul>' +
      '<a class="knop stil" href="#/voeding">' + icon('voeding') + 'Bekijk je voedingsplan</a></section></div>';
  }

  function overnemen() {
    var doe = function () {
      var oud = store.state.plan;
      store.state.plan = Fit.generator.naarPlan(store.state.autoPlan);
      store.save();
      location.hash = '#/planning';
      ui.toast('Opgeslagen als jouw planning.', 'Ongedaan maken', function () { store.state.plan = oud; store.save(); Fit.app.refresh(); });
    };
    var vol = Fit.days.some(function (d) { return store.state.plan.dagen[d.id].items.length; });
    if (vol) ui.bevestig('Huidige planning vervangen?', 'Je hebt al een planning. Die wordt vervangen door dit nieuwe schema. Je voortgang blijft bewaard.', 'Vervangen', doe);
    else doe();
  }

  Fit.pages.auto = {
    titel: 'Automatische planning', kort: 'Automatisch', icoon: 'wand',
    render: function (el) {
      root = el;
      V().stap = Math.min(Math.max(0, +V().stap || 0), stappen.length - 1);
      if (store.state.autoPlan && store.state.profiel && V().klaar) tekenResultaat(); else tekenVraag();

      ui.on(el, 'click', '[data-w]', function (b) {
        var a = A(), k = b.dataset.veld, w = b.dataset.w;
        if ('meer' in b.dataset) {
          var l = a[k] = a[k] || [], i = l.indexOf(w);
          if (i > -1) l.splice(i, 1);
          else {
            l.push(w);
            /* Een spier kan niet tegelijk extra aandacht krijgen en ontzien worden */
            var ander = k === 'focus' ? 'ontzien' : 'focus';
            a[ander] = (a[ander] || []).filter(function (x) { return x !== w; });
          }
        } else a[k] = 'getal' in b.dataset ? +w : w;
        if (k === 'aantal' && a.dagen && a.dagen.length > a.aantal) a.dagen = [];
        store.save();
        hertekenInhoud();
      });
      ui.on(el, 'click', '[data-dagkeuze]', function (b) {
        var a = A(), l = a.dagen = a.dagen || [], i = l.indexOf(b.dataset.dagkeuze);
        if (i > -1) l.splice(i, 1);
        else if (l.length >= a.aantal) { root.querySelector('.foutmelding').textContent = 'Je hebt al ' + a.aantal + ' dagen gekozen. Klik eerst een dag uit.'; return; }
        else l.push(b.dataset.dagkeuze);
        store.save();
        hertekenInhoud();
      });
      ui.on(el, 'click', '[data-beste]', function () { A().dagen = Fit.bestDays[A().aantal].slice(); store.save(); hertekenInhoud(); });
      ui.on(el, 'change', '.vragenform input', function (inp) {
        if (inp.name === 'dieet') dieetKlik(inp.form, inp);
        leesForm();
        root.querySelector('.foutmelding').textContent = '';
      });
      el.addEventListener('submit', function (e) { e.preventDefault(); volgende(); });
      ui.on(el, 'click', '[data-volgende]', volgende);
      ui.on(el, 'click', '[data-vorige]', function () { leesForm(); V().stap -= 1; store.save(); tekenVraag('naar-rechts'); naarVraag(); });
      ui.on(el, 'click', '[data-terug]', function () { V().klaar = true; store.save(); tekenResultaat(); });
      ui.on(el, 'click', '[data-opnieuw]', function () { V().klaar = false; V().stap = 0; store.save(); tekenVraag(); window.scrollTo(0, 0); });
      ui.on(el, 'click', '[data-variant]', function () {
        store.state.autoPlan = Fit.generator.maak(store.state.profiel, store.state.autoPlan.seed + 1);
        store.save(); tekenResultaat(); ui.toast('Nieuwe oefeningen gekozen.');
      });
      ui.on(el, 'click', '[data-overnemen]', overnemen);
      ui.on(el, 'click', '[data-detail]', function (b) { Fit.exerciseUi.detail(b.dataset.detail); });
    }
  };
})();

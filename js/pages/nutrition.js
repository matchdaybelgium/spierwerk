/* PAGINA – Voeding: calorieën, macro's, dagmenu en boodschappen. */
(function () {
  var ui = Fit.ui, icon = ui.icon, esc = ui.esc, store = Fit.store, N = Fit.nutrition;
  var dagNr = null, lijstDoel = null;

  var MACROS = [['eiwit', 'Eiwit', 4], ['koolhydraten', 'Koolhydraten', 4], ['vet', 'Vetten', 9]];

  function compleet(p) { return p && p.doel && !Fit.forms.controleLichaam(p); }

  function formulier(klaar) {
    var a = store.copy(store.state.profiel || store.state.vragen.antwoorden || {});
    ui.modal({
      titel: 'Jouw gegevens',
      html: '<form id="voedingsform" class="vragenform"><label class="veld"><span>Doel</span><select name="doel">' + Object.keys(Fit.goals).map(function (k) {
        return '<option value="' + k + '"' + (a.doel === k ? ' selected' : '') + '>' + Fit.goals[k].naam + '</option>';
      }).join('') + '</select></label>' + Fit.forms.lichaamVelden(a) + '<h3>Voedingsvoorkeur</h3>' + Fit.forms.dieetVelden(a) + '<p class="foutmelding" role="alert"></p></form>',
      voet: '<button type="button" class="knop stil" data-sluit>Annuleren</button><button type="submit" form="voedingsform" class="knop">Bereken</button>',
      klaar: function (m, sluit) {
        var f = m.querySelector('form');
        ui.on(f, 'change', '[name="dieet"]', function (i) { Fit.forms.dieetKlik(f, i); });
        f.onsubmit = function (e) {
          e.preventDefault();
          a.doel = f.elements.doel.value;
          Fit.forms.leesLichaam(f, a);
          Fit.forms.leesDieet(f, a);
          if (!a.dieet.length) a.dieet = ['alles'];
          var fout = Fit.forms.controleLichaam(a);
          if (fout) { var x = m.querySelector('.foutmelding'); x.textContent = fout; x.scrollIntoView({ block: 'nearest' }); return; }
          store.state.profiel = a;
          var v = store.state.vragen.antwoorden;
          ['doel', 'geslacht', 'leeftijd', 'lengte', 'gewicht', 'activiteit', 'dieet', 'allergie'].forEach(function (k) { v[k] = a[k]; });
          store.state.boodschappen = {};
          store.save();
          sluit();
          klaar();
        };
      }
    });
  }

  /* Cirkelgrafiek: aandeel van elke macro in de calorieën */
  function donut(d) {
    var r = 70, omtrek = 2 * Math.PI * r, start = 0;
    var tot = MACROS.reduce(function (t, m) { return t + d[m[0]] * m[2]; }, 0);
    var delen = MACROS.map(function (m) {
      var deel = (d[m[0]] * m[2]) / tot, lang = Math.max(0, deel * omtrek - 3);
      var s = '<circle class="ring" data-macro="' + m[0] + '" cx="100" cy="100" r="' + r + '" style="stroke:var(--m-' + m[0] + ')" stroke-dasharray="' + lang + ' ' + (omtrek - lang) + '" stroke-dashoffset="' + -start + '" transform="rotate(-90 100 100)"/>';
      start += deel * omtrek;
      return s;
    }).join('');
    return '<figure class="donut"><svg viewBox="0 0 200 200" role="img" aria-label="Verdeling van je calorieën over eiwit, koolhydraten en vetten">' + delen + '</svg>' +
      '<figcaption><strong>' + ui.nl(d.kcal, 0) + '</strong><span>kcal per dag</span></figcaption></figure>' +
      '<ul class="macro-lijst">' + MACROS.map(function (m) {
        return '<li data-macro="' + m[0] + '"><i style="background:var(--m-' + m[0] + ')"></i><span>' + m[1] + '</span><strong>' + d[m[0]] + ' g</strong><small>' + Math.round((d[m[0]] * m[2] * 100) / tot) + ' % · ' + ui.nl(d[m[0]] * m[2], 0) + ' kcal</small></li>';
      }).join('') + '</ul>';
  }

  Fit.pages.voeding = {
    titel: 'Voeding', icoon: 'voeding',
    render: function (root) {
      var MELDING = '<p class="melding">' + icon('info') + '<span><strong>Algemeen advies, geen medisch advies.</strong> Heb je een ziekte, een eetstoornis, ben je zwanger of neem je medicatie? Bespreek je voeding dan met je arts of een erkende diëtist.</span></p>';

      function teken() {
        var p = store.state.profiel;
        if (!compleet(p)) {
          root.innerHTML = '<header class="pagina-kop"><div><h1>Voeding</h1><p>Je calorieën, macro’s, menu en boodschappen op maat.</p></div></header>' +
            '<section class="kaart">' + ui.leeg('voeding', 'Eerst enkele gegevens', 'Vul je doel, lengte, gewicht en voorkeuren in. Daarna maken we je voedingsplan.', '<button type="button" class="knop groot" data-gegevens>Gegevens invullen</button>') + '</section>' + MELDING;
          return;
        }
        var d = N.bereken(p, store.state.tempo), w = N.water(p);
        if (dagNr === null) dagNr = Fit.days.map(function (x) { return x.id; }).indexOf(Fit.progress.dagId(Fit.progress.vandaag()));
        if (!lijstDoel) lijstDoel = p.doel === 'afvallen' ? 'afvallen' : 'aankomen';
        var week = N.weekMenu(p, d, store.state.menuVariant), menu = week[dagNr];
        var halal = (p.dieet || []).indexOf('halal') > -1;
        var lijst = N.boodschappen(week, halal), al = N.leesAllergie(p.allergie);
        var dieet = (p.dieet || []).filter(function (x) { return x !== 'alles'; }).map(function (x) { return Fit.dietLabels[x].toLowerCase(); });
        if (p.allergie && (al.tags.length || al.producten.length)) dieet.push('zonder ' + p.allergie.toLowerCase());
        var verschil = d.verschil > 5 ? ui.nl(d.verschil, 0) + ' kcal boven je onderhoud' : d.verschil < -5 ? ui.nl(-d.verschil, 0) + ' kcal onder je onderhoud' : 'Gelijk aan je onderhoud';

        ui.vul(root, '<header class="pagina-kop"><div><h1>Voeding</h1><p>Berekend voor: ' + Fit.goals[p.doel].naam.toLowerCase() + ', ' + ui.nl(p.gewicht) + ' kg.</p></div><div class="acties"><button type="button" class="knop stil" data-gegevens data-f="geg">' + icon('potlood') + 'Gegevens aanpassen</button></div></header>' + MELDING +
          d.meldingen.map(function (m) { return '<p class="melding let-op">' + icon('info') + '<span>' + m + '</span></p>'; }).join('') +
          '<div class="twee"><section class="kaart macros"><h2>Je dagdoel</h2><div class="donut-rij">' + donut(d) + '</div><p class="zacht">Eiwit: ' + ui.nl(d.perKg) + ' g per kg lichaamsgewicht.</p>' +
          '<h3>' + icon('water') + 'Water</h3><p class="water"><strong>' + ui.nl(w.rustdag) + ' liter</strong> op een rustdag, <strong>' + ui.nl(w.training) + ' liter</strong> op een trainingsdag.</p><ul class="punten">' + Fit.waterTips.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></section>' +
          '<section class="kaart"><h2>Zo berekenen we het</h2><dl class="feiten"><div><dt>In rust (Mifflin-St Jeor)</dt><dd>' + ui.nl(d.bmr, 0) + ' kcal</dd></div>' +
          '<div><dt>Activiteit: ' + Fit.activity[p.activiteit].naam.toLowerCase() + '</dt><dd>× ' + ui.nl(Fit.activity[p.activiteit].factor, 3) + '</dd></div><div><dt>Onderhoud (TDEE)</dt><dd>' + ui.nl(d.tdee, 0) + ' kcal</dd></div>' +
          '<div><dt>Jouw doel</dt><dd>' + ui.nl(d.kcal, 0) + ' kcal<small>' + verschil + '</small></dd></div></dl>' +
          (p.doel === 'aankomen' || (p.doel === 'afvallen' && d.tempoActief) ? '<h3>Tempo</h3><div class="schakel vol" role="group" aria-label="Tempo">' + [[300, 'Rustig'], [400, 'Gemiddeld'], [500, 'Sneller']].map(function (t) {
            return '<button type="button" data-tempo="' + t[0] + '" data-f="tempo' + t[0] + '" aria-pressed="' + (store.state.tempo === t[0]) + '">' + t[1] + '<small>' + (p.doel === 'afvallen' ? '−' : '+') + t[0] + '</small></button>';
          }).join('') + '</div>' : '') +
          '</section></div>' +

          '<section class="kaart"><div class="sectie-kop"><h2>Voorbeeldmenu' + (dieet.length ? ' <small>' + esc(dieet.join(', ')) + '</small>' : '') + '</h2><button type="button" class="knop klein stil" data-ander data-f="ander">' + icon('opnieuw') + 'Ander menu</button></div>' +
          (al.onbekend.length ? '<p class="melding let-op">' + icon('info') + '<span>We herkennen “' + esc(al.onbekend.join('”, “')) + '” niet als allergie. Controleer zelf of de producten veilig zijn voor jou.</span></p>' : '') +
          (p.allergie ? '<p class="zacht">Lees bij een allergie altijd het etiket: ook sporen kunnen een reactie geven.</p>' : '') +
          '<div class="deel-tabs" role="group" aria-label="Dag">' + Fit.days.map(function (x, i) { return '<button type="button" data-menudag="' + i + '" data-f="md' + i + '" aria-pressed="' + (i === dagNr) + '">' + x.naam + '</button>'; }).join('') + '</div>' +
          '<div class="menu">' + menu.maaltijden.map(function (m) {
            var t = Fit.mealTypes[m.type];
            if (m.leeg) return '<article><header>' + icon(t.icoon) + '<h3>' + t.naam + '</h3></header><p>Met jouw voorkeuren vinden we hier geen passende maaltijd.</p></article>';
            return '<article><header>' + icon(t.icoon) + '<h3>' + t.naam + '</h3><strong>' + ui.nl(m.kcal, 0) + ' kcal</strong></header><p>' + m.titel + '</p><ul>' + m.regels.map(function (r) {
              return '<li><span>' + r.food.naam + '</span><span>' + N.hoeveelheid(r.food, r.gram) + '</span></li>';
            }).join('') + '</ul><small>' + Math.round(m.p) + ' g eiwit · ' + Math.round(m.c) + ' g koolhydraten · ' + Math.round(m.f) + ' g vet</small></article>';
          }).join('') + '</div><p class="menu-totaal"><strong>Totaal: ' + ui.nl(menu.totaal.kcal, 0) + ' kcal</strong> · ' + Math.round(menu.totaal.p) + ' g eiwit · ' + Math.round(menu.totaal.c) + ' g koolhydraten · ' + Math.round(menu.totaal.f) + ' g vet</p>' +
          (menu.totaal.p < d.eiwit * 0.9 ? '<p class="tip">' + icon('info') + '<span>Dit menu zit ' + Math.round(d.eiwit - menu.totaal.p) + ' g onder je eiwitdoel. Neem een grotere portie van je eiwitbron of kies een ander menu.</span></p>' : '') +
          '<p class="zacht">Rijst, pasta, quinoa en havermout weeg je droog af. Vlees en vis weeg je rauw. Op een rustdag eet je de pre-workout gewoon als tussendoortje.</p></section>' +

          '<section class="kaart"><div class="sectie-kop"><h2>' + icon('kar') + 'Boodschappen voor een week</h2><div class="acties"><button type="button" class="knop klein stil" data-kopieerlijst data-f="kop">' + icon('kopie') + 'Kopiëren</button><button type="button" class="knop klein stil" data-uitvinken data-f="uit">Vinkjes wissen</button></div></div>' +
          '<p class="zacht">Alles voor het weekmenu hierboven, voor één persoon. Je vindt deze producten in elke Belgische supermarkt, zoals Colruyt, Delhaize, Carrefour, Aldi of Lidl.</p><div class="boodschappen">' +
          Object.keys(Fit.shopCategories).filter(function (c) { return lijst[c]; }).map(function (c) {
            return '<div><h3>' + Fit.shopCategories[c] + '</h3><ul>' + lijst[c].map(function (x) {
              return '<li><label><input type="checkbox" data-koop="' + x.id + '"' + (store.state.boodschappen[x.id] ? ' checked' : '') + '><span>' + x.naam + '</span><small>' + x.tekst + '</small></label></li>';
            }).join('') + '</ul></div>';
          }).join('') + '</div></section>' +

          '<div class="twee"><section class="kaart"><h2>Beste voedingsmiddelen</h2><div class="schakel vol" role="group" aria-label="Doel van de lijst"><button type="button" data-lijst="aankomen" data-f="la" aria-pressed="' + (lijstDoel === 'aankomen') + '">' + icon('trend') + 'Om aan te komen</button><button type="button" data-lijst="afvallen" data-f="lf" aria-pressed="' + (lijstDoel === 'afvallen') + '">' + icon('flame') + 'Om af te vallen</button></div>' +
          '<ul class="voedsel">' + N.lijst(lijstDoel, p).map(function (f) { return '<li><strong>' + f[0] + '</strong><span>' + f[1] + '</span></li>'; }).join('') + '</ul></section>' +
          '<section class="kaart"><h2>Korte tips</h2><ul class="punten">' + Fit.nutritionTips[p.doel].map(function (t) { return '<li>' + t + '</li>'; }).join('') +
          '<li>Weeg jezelf 2 tot 3 keer per week en kijk naar het gemiddelde. Verandert er na 2 weken niets? Pas dan je dagdoel met 100 tot 200 kcal aan.</li><li>Kook in één keer voor 2 à 3 dagen. Dat bespaart tijd en geld.</li></ul><a class="knop stil" href="#/voortgang">' + icon('weeg') + 'Gewicht bijhouden</a></section></div>');
      }
      teken();

      function licht(m) {
        root.querySelectorAll('.ring, .macro-lijst li').forEach(function (x) { x.classList.toggle('dim', !!m && x.dataset.macro !== m); });
      }
      ui.on(root, 'pointerover', '[data-macro]', function (x) { licht(x.dataset.macro); });
      ui.on(root, 'pointerout', '[data-macro]', function () { licht(null); });
      ui.on(root, 'click', '[data-gegevens]', function () { formulier(teken); });
      ui.on(root, 'click', '[data-tempo]', function (b) { store.state.tempo = +b.dataset.tempo; store.save(); teken(); });
      ui.on(root, 'click', '[data-menudag]', function (b) { var l = root.querySelector('.deel-tabs').scrollLeft; dagNr = +b.dataset.menudag; teken(); root.querySelector('.deel-tabs').scrollLeft = l; });
      ui.on(root, 'click', '[data-ander]', function () { store.state.menuVariant = (store.state.menuVariant + 1) % 420; store.state.boodschappen = {}; store.save(); teken(); ui.toast('Nieuw menu gekozen. Je boodschappenlijst is mee aangepast.'); });
      ui.on(root, 'click', '[data-lijst]', function (b) { lijstDoel = b.dataset.lijst; teken(); });
      ui.on(root, 'change', '[data-koop]', function (i) { if (i.checked) store.state.boodschappen[i.dataset.koop] = true; else delete store.state.boodschappen[i.dataset.koop]; store.save(); });
      ui.on(root, 'click', '[data-uitvinken]', function () { store.state.boodschappen = {}; store.save(); teken(); });
      ui.on(root, 'click', '[data-kopieerlijst]', function () {
        var tekst = Array.prototype.map.call(root.querySelectorAll('.boodschappen > div'), function (d) {
          return d.querySelector('h3').textContent + '\n' + Array.prototype.map.call(d.querySelectorAll('li'), function (l) { return '- ' + l.querySelector('span').textContent + ': ' + l.querySelector('small').textContent; }).join('\n');
        }).join('\n\n');
        var klaar = function () { ui.toast('Boodschappenlijst gekopieerd.'); };
        var reserve = function () {
          var t = document.createElement('textarea');
          t.value = tekst; t.className = 'onzichtbaar';
          document.body.appendChild(t); t.select();
          var ok = false;
          try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
          t.remove();
          if (ok) klaar(); else ui.toast('Kopiëren lukt niet in deze browser.');
        };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(tekst).then(klaar, reserve); else reserve();
      });
    }
  };
})();

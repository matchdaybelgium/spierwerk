/* PAGINA – Mijn planning: weekoverzicht dat je zelf aanpast. */
(function () {
  var ui = Fit.ui, icon = ui.icon, esc = ui.esc, store = Fit.store;
  var root;

  function dagData(id) { return store.state.plan.dagen[id]; }

  function itemHtml(it, dagId) {
    var ex = Fit.exerciseById[it.ex];
    function veld(label, k, w, extra) {
      return '<label><span>' + label + '</span><input data-veld="' + k + '" value="' + esc(w) + '" ' + extra + '></label>';
    }
    return '<li class="item" data-uid="' + it.uid + '">' +
      '<div class="item-kop"><button type="button" class="greep" data-greep data-f="greep-' + it.uid + '" aria-label="' + ex.naam + ' verplaatsen. Sleep, of gebruik pijl omhoog en omlaag." title="Versleep">' + icon('greep') + '</button>' +
      '<button type="button" class="item-naam" data-detail="' + ex.id + '"><strong>' + ex.naam + '</strong><small>' + Fit.muscleName(ex.deel) + '</small></button>' +
      '<button type="button" class="knop-icoon" data-dupliceer aria-label="' + ex.naam + ' dupliceren" title="Dupliceren">' + icon('kopie') + '</button>' +
      '<button type="button" class="knop-icoon" data-verwijder aria-label="' + ex.naam + ' verwijderen" title="Verwijderen">' + icon('vuilbak') + '</button></div>' +
      '<div class="item-velden">' +
      veld('Sets', 'sets', it.sets, 'inputmode="numeric" maxlength="2"') +
      veld('Reps', 'reps', it.reps, 'maxlength="9"') +
      veld('Kg', 'kg', it.kg ? ui.nl(it.kg, 2).replace(/\./g, '') : '', 'inputmode="decimal" maxlength="6" placeholder="–"') +
      veld('Rust (s)', 'rust', it.rust, 'inputmode="numeric" maxlength="3"') +
      '</div></li>';
  }

  function dagHtml(d) {
    var dag = dagData(d.id), training = dag.type === 'training';
    var html = '<header class="dag-kop"><b class="dag-ic' + (training ? ' aan' : '') + '">' + d.id + '</b><h2>' + d.naam + '</h2>' +
      '<div class="schakel" role="group" aria-label="Soort dag voor ' + d.naam + '">' +
      '<button type="button" data-type="training" data-f="t-' + d.id + '" aria-pressed="' + training + '">' + icon('dumbbell') + 'Training</button>' +
      '<button type="button" data-type="rust" data-f="r-' + d.id + '" aria-pressed="' + !training + '">' + icon('maan') + 'Rust</button></div></header>';
    if (!training) {
      return html + '<div class="dag-rust">' + icon('maan') + '<p>Rustdag. Je spieren herstellen en worden sterker.</p>' +
        (dag.items.length ? '<small>' + dag.items.length + (dag.items.length === 1 ? ' oefening blijft' : ' oefeningen blijven') + ' bewaard als je er weer een trainingsdag van maakt.</small>' : '') + '</div>';
    }
    var soort = Fit.dayKind(dag);
    html += '<div class="dag-spieren">' + (soort ? '<span class="tag vol soort">' + soort + '</span>' : '') + dag.spieren.map(function (g) { return '<span class="chip">' + Fit.bodyView.icoon(g) + Fit.muscles[g].naam + '</span>'; }).join('') +
      '<button type="button" class="chip knopchip" data-spieren data-f="s-' + d.id + '">' + icon(dag.spieren.length ? 'potlood' : 'plus') + (dag.spieren.length ? 'Wijzig' : 'Kies spiergroepen') + '</button></div>';
    html += dag.items.length ? '<ol class="items">' + dag.items.map(function (i) { return itemHtml(i, d.id); }).join('') + '</ol>'
      : '<p class="dag-leeg">Nog geen oefeningen op deze dag.</p>';
    return html + '<footer class="dag-voet"><button type="button" class="knop klein" data-voegtoe data-f="v-' + d.id + '">' + icon('plus') + 'Oefening</button>' +
      '<button type="button" class="knop klein stil" data-kopieer data-f="k-' + d.id + '">' + icon('kopie') + 'Kopieer dag</button>' +
      (dag.items.length ? '<button type="button" class="knop klein stil" data-dagleeg>' + icon('vuilbak') + 'Leegmaken</button>' : '') + '</footer>';
  }

  function stripHtml() {
    return Fit.days.map(function (d) {
      var dag = dagData(d.id), t = dag.type === 'training';
      return '<button type="button" data-naar="' + d.id + '" class="' + (t ? 'training' : '') + '" aria-label="Ga naar ' + d.naam + '"><b>' + d.id + '</b>' + icon(t ? 'dumbbell' : 'maan') + '<small>' + (t ? Fit.dayKind(dag) || dag.items.length + ' oef.' : 'Rust') + '</small></button>';
    }).join('');
  }

  function tekenDag(id) {
    var kaart = root.querySelector('.dag[data-dag="' + id + '"]');
    ui.vul(kaart, dagHtml(Fit.days.filter(function (d) { return d.id === id; })[0]));
    kaart.classList.toggle('rust', dagData(id).type === 'rust');
    root.querySelector('.weekstrip').innerHTML = stripHtml();
  }

  function metHerstel(tekst, dagen, oud) {
    ui.toast(tekst, 'Ongedaan maken', function () {
      dagen.forEach(function (id) { store.state.plan.dagen[id] = oud[id]; });
      store.save();
      Fit.app.refresh();
    });
  }

  /* ---- Vensters ---- */
  function kiesSpieren(dagId) {
    var dag = dagData(dagId);
    ui.modal({
      titel: 'Spiergroepen voor ' + Fit.dayName(dagId).toLowerCase(), klas: 'smal',
      html: '<h3>Snel kiezen</h3><div class="presets">' + Object.keys(Fit.dayPresets).map(function (k) {
        return '<button type="button" data-preset="' + k + '" aria-pressed="' + (Fit.presetOf(dag.spieren) === k) + '"><strong>' + Fit.dayPresets[k].naam + '</strong><small>' + Fit.dayPresets[k].uitleg + '</small></button>';
      }).join('') + '</div><h3>Of kies zelf</h3><div class="spierkeuze">' + Object.keys(Fit.muscles).map(function (g) {
        return '<button type="button" data-g="' + g + '" aria-pressed="' + (dag.spieren.indexOf(g) > -1) + '">' + Fit.bodyView.icoon(g) + Fit.muscles[g].naam + '</button>';
      }).join('') + '</div>',
      voet: '<button type="button" class="knop" data-sluit>Klaar</button>',
      klaar: function (m) {
        function bij() {
          m.querySelectorAll('[data-g]').forEach(function (x) { x.setAttribute('aria-pressed', dag.spieren.indexOf(x.dataset.g) > -1); });
          m.querySelectorAll('[data-preset]').forEach(function (x) { x.setAttribute('aria-pressed', Fit.presetOf(dag.spieren) === x.dataset.preset); });
          store.save();
        }
        ui.on(m, 'click', '[data-preset]', function (b) { dag.spieren = Fit.dayPresets[b.dataset.preset].spieren.slice(); bij(); });
        ui.on(m, 'click', '[data-g]', function (b) {
          var i = dag.spieren.indexOf(b.dataset.g);
          if (i > -1) dag.spieren.splice(i, 1); else dag.spieren.push(b.dataset.g);
          bij();
        });
      },
      bijSluiten: function () { if (root.isConnected) tekenDag(dagId); }
    });
  }

  function voegToe(dagId) {
    ui.modal({
      titel: 'Oefening voor ' + Fit.dayName(dagId).toLowerCase(), klas: 'breed hoog', html: '<div class="kieslijst"></div>',
      voet: '<button type="button" class="knop" data-sluit>Klaar</button>',
      klaar: function (m) { Fit.exerciseUi.lijst(m.querySelector('.kieslijst'), { dag: dagId }); },
      bijSluiten: function () { if (root.isConnected) tekenDag(dagId); }
    });
  }

  function kopieer(dagId) {
    ui.modal({
      titel: Fit.dayName(dagId) + ' kopiëren', klas: 'smal',
      html: '<p class="zacht">Kies één of meer dagen.</p><div class="dagkiezer">' + Fit.days.filter(function (d) { return d.id !== dagId; }).map(function (d) {
        var n = dagData(d.id).items.length;
        return '<button type="button" data-doel="' + d.id + '" aria-pressed="false"><b class="dag-ic">' + d.id + '</b><span><strong>' + d.naam + '</strong><small>' + (n ? n + (n === 1 ? ' oefening' : ' oefeningen') : 'Leeg') + '</small></span>' + icon('check') + '</button>';
      }).join('') + '</div><label class="vink"><input type="checkbox" checked data-vervang> Bestaande oefeningen op die dag vervangen</label>',
      voet: '<button type="button" class="knop stil" data-sluit>Annuleren</button><button type="button" class="knop" data-doe disabled>Kopiëren</button>',
      klaar: function (m, sluit) {
        var doelen = [], knop = m.querySelector('[data-doe]');
        ui.on(m, 'click', '[data-doel]', function (b) {
          var i = doelen.indexOf(b.dataset.doel);
          if (i > -1) doelen.splice(i, 1); else doelen.push(b.dataset.doel);
          b.setAttribute('aria-pressed', i < 0);
          knop.disabled = !doelen.length;
        });
        knop.onclick = function () {
          var oud = store.copy(store.state.plan.dagen), vervang = m.querySelector('[data-vervang]').checked;
          doelen.forEach(function (d) { store.copyDay(dagId, d, vervang); });
          sluit();
          doelen.forEach(tekenDag);
          metHerstel(Fit.dayName(dagId) + ' gekopieerd naar ' + doelen.map(function (d) { return Fit.dayName(d).toLowerCase(); }).join(', ') + '.', doelen, oud);
        };
      }
    });
  }

  function bewaar() {
    var nu = new Date().toLocaleDateString('nl-BE', { day: 'numeric', month: 'long' });
    ui.modal({
      titel: 'Planning opslaan', klas: 'smal',
      html: '<form id="bewaarform"><label class="veld"><span>Naam van je schema</span><input name="naam" maxlength="40" value="' + esc('Mijn schema van ' + nu) + '" required></label>' +
        '<p class="zacht">Je wijzigingen worden altijd automatisch bewaard. Met een naam kan je later ook terugkeren naar deze versie.</p></form>',
      voet: '<button type="button" class="knop stil" data-sluit>Annuleren</button><button type="submit" form="bewaarform" class="knop">Opslaan</button>',
      klaar: function (m, sluit) {
        var inp = m.querySelector('input');
        inp.select();
        m.querySelector('form').onsubmit = function (e) {
          e.preventDefault();
          var naam = inp.value.trim();
          if (!naam) { inp.value = ''; inp.focus(); return; }
          var s = store.state, rest = s.bewaard.filter(function (b) { return b.naam !== naam; });
          rest.unshift({ id: store.uid(), naam: naam, datum: Fit.progress.vandaag(), plan: store.copy(s.plan) });
          s.bewaard = rest;
          store.save();
          sluit();
          ui.toast('“' + naam + '” is opgeslagen.');
        };
      }
    });
  }

  function bewaardeSchemas() {
    var m = ui.modal({ titel: 'Opgeslagen schema’s', klas: 'smal', html: '<div data-lijst></div>' });
    function teken() {
      var l = store.state.bewaard;
      m.el.querySelector('[data-lijst]').innerHTML = l.length ? '<ul class="schemas">' + l.map(function (b) {
        var n = Fit.days.filter(function (d) { return b.plan.dagen[d.id] && b.plan.dagen[d.id].type === 'training'; }).length;
        return '<li><span><strong>' + esc(b.naam) + '</strong><small>' + Fit.progress.toon(b.datum) + ' · ' + n + (n === 1 ? ' trainingsdag' : ' trainingsdagen') + '</small></span>' +
          '<button type="button" class="knop klein" data-laad="' + b.id + '">Laden</button><button type="button" class="knop-icoon" data-weg="' + b.id + '" aria-label="' + esc(b.naam) + ' verwijderen">' + icon('vuilbak') + '</button></li>';
      }).join('') + '</ul>' : ui.leeg('map', 'Nog niets opgeslagen', 'Klik op “Opslaan” om je huidige planning onder een naam te bewaren.');
    }
    teken();
    ui.on(m.el, 'click', '[data-laad]', function (k) {
      var b = store.state.bewaard.filter(function (x) { return x.id === k.dataset.laad; })[0];
      var oud = store.copy(store.state.plan.dagen);
      store.state.plan = store.cleanPlan(store.copy(b.plan));
      store.save();
      m.sluit();
      Fit.app.refresh();
      metHerstel('“' + b.naam + '” is geladen.', Fit.days.map(function (d) { return d.id; }), oud);
    });
    ui.on(m.el, 'click', '[data-weg]', function (k) {
      store.state.bewaard = store.state.bewaard.filter(function (x) { return x.id !== k.dataset.weg; });
      store.save();
      teken();
    });
  }

  /* ---- Afdrukken / PDF ---- */
  function afdrukken() {
    var plan = store.state.plan;
    document.getElementById('print').innerHTML = '<h1>Mijn weekplanning</h1><p>Spierwerk · ' + new Date().toLocaleDateString('nl-BE', { day: 'numeric', month: 'long', year: 'numeric' }) + '</p>' +
      Fit.days.map(function (d) {
        var dag = plan.dagen[d.id];
        if (dag.type === 'rust') return '<section><h2>' + d.naam + ' <span>Rustdag</span></h2></section>';
        return '<section><h2>' + d.naam + ' <span>' + (Fit.dayKind(dag) ? Fit.dayKind(dag) + ': ' : '') + dag.spieren.map(Fit.muscleName).join(', ') + '</span></h2>' +
          (dag.items.length ? '<table><thead><tr><th>Oefening</th><th>Sets</th><th>Reps</th><th>Kg</th><th>Rust</th><th>Notities</th></tr></thead><tbody>' +
            dag.items.map(function (i) {
              return '<tr><td>' + Fit.exerciseById[i.ex].naam + '</td><td>' + i.sets + '</td><td>' + esc(ui.reeks(i.reps)) + '</td><td>' + (i.kg ? ui.nl(i.kg, 2) : '') + '</td><td>' + i.rust + ' s</td><td></td></tr>';
            }).join('') + '</tbody></table>' : '<p>Nog geen oefeningen.</p>') + '</section>';
      }).join('');
    window.print();
  }

  /* ---- Verslepen (muis, vinger en toetsenbord) ---- */
  function verplaats(dagId, van, naar) {
    var items = dagData(dagId).items;
    if (naar < 0 || naar >= items.length || van === naar) return;
    items.splice(naar, 0, items.splice(van, 1)[0]);
    store.save();
  }

  function startSleep(greep, e) {
    if (e.button) return;
    e.preventDefault();
    var li = greep.closest('.item'), ol = li.parentNode, dagId = li.closest('.dag').dataset.dag;
    var lis = Array.prototype.slice.call(ol.children), van = lis.indexOf(li), naar = van;
    var vakken = lis.map(function (x) { return { top: x.offsetTop, h: x.offsetHeight }; });
    var tussen = lis.length > 1 ? vakken[1].top - vakken[0].top - vakken[0].h : 0;
    var startY = e.clientY, startScroll = window.scrollY, laatsteY = e.clientY, loopt = true;
    greep.setPointerCapture(e.pointerId);
    li.classList.add('sleept');
    ol.classList.add('actief');

    function bij() {
      var dy = laatsteY - startY + window.scrollY - startScroll;
      li.style.transform = 'translateY(' + dy + 'px)';
      var boven = vakken[van].top + dy, onder = boven + vakken[van].h;
      naar = van;
      vakken.forEach(function (v, i) {
        if (i < van && boven < v.top + v.h / 2) naar = Math.min(naar, i);
        if (i > van && onder > v.top + v.h / 2) naar = Math.max(naar, i);
      });
      lis.forEach(function (x, i) {
        if (x === li) return;
        var s = i > van && i <= naar ? -1 : i < van && i >= naar ? 1 : 0;
        x.style.transform = s ? 'translateY(' + s * (vakken[van].h + tussen) + 'px)' : '';
      });
    }
    /* Scrollt mee als je de rand van het scherm raakt */
    function scroll() {
      if (!loopt) return;
      var d = laatsteY < 90 ? -8 : laatsteY > window.innerHeight - 110 ? 8 : 0;
      if (d) { window.scrollBy(0, d); bij(); }
      requestAnimationFrame(scroll);
    }
    function beweeg(ev) { laatsteY = ev.clientY; bij(); }
    function einde(ev) {
      loopt = false;
      greep.removeEventListener('pointermove', beweeg);
      greep.removeEventListener('pointerup', einde);
      greep.removeEventListener('pointercancel', einde);
      if (ev.type === 'pointerup') verplaats(dagId, van, naar);
      if (root.isConnected) tekenDag(dagId);
    }
    greep.addEventListener('pointermove', beweeg);
    greep.addEventListener('pointerup', einde);
    greep.addEventListener('pointercancel', einde);
    requestAnimationFrame(scroll);
  }

  /* ---- Invoer controleren ---- */
  function leesVeld(inp, it) {
    var k = inp.dataset.veld, v = inp.value.trim(), n = ui.getal(v), ok = true;
    if (k === 'reps') { ok = /^\d{1,3}(\s*[-–]\s*\d{1,3})?(\s*s)?$/.test(v); if (ok) it.reps = v.replace('–', '-'); }
    if (k === 'sets') { ok = n >= 1 && n <= 20 && n % 1 === 0; if (ok) it.sets = n; }
    if (k === 'rust') { ok = n >= 0 && n <= 900 && n % 1 === 0; if (ok) it.rust = n; }
    if (k === 'kg') { ok = v === '' || (n >= 0 && n <= 999); if (ok) it.kg = v === '' ? 0 : n; }
    inp.setAttribute('aria-invalid', !ok);
    return ok;
  }
  var FOUT = {
    reps: 'Vul herhalingen in als 10, 8-12 of 30-45 s.', sets: 'Vul 1 tot 20 sets in.',
    rust: 'Vul 0 tot 900 seconden rust in.', kg: 'Vul een gewicht tussen 0 en 999 kg in.'
  };

  Fit.pages.planning = {
    titel: 'Mijn planning', icoon: 'kalender',
    render: function (el) {
      root = el;
      el.innerHTML = '<header class="pagina-kop"><div><h1>Mijn planning</h1><p>Stel je week samen. Alles wordt automatisch bewaard op dit toestel.</p></div>' +
        '<div class="acties"><button type="button" class="knop" data-bewaar>' + icon('opslaan') + 'Opslaan</button>' +
        '<button type="button" class="knop stil" data-schemas>' + icon('map') + 'Mijn schema’s</button>' +
        '<button type="button" class="knop stil" data-print>' + icon('print') + 'Afdrukken / PDF</button>' +
        '<button type="button" class="knop stil" data-leeg>' + icon('vuilbak') + 'Alles leegmaken</button></div></header>' +
        '<nav class="weekstrip" aria-label="Dagen">' + stripHtml() + '</nav>' +
        '<div class="week">' + Fit.days.map(function (d) {
          return '<section class="kaart dag' + (dagData(d.id).type === 'rust' ? ' rust' : '') + '" data-dag="' + d.id + '" aria-label="' + d.naam + '">' + dagHtml(d) + '</section>';
        }).join('') + '</div>';

      function dagVan(b) { return b.closest('.dag').dataset.dag; }
      function index(b) {
        var u = b.closest('.item').dataset.uid;
        return dagData(dagVan(b)).items.findIndex(function (i) { return i.uid === u; });
      }
      ui.on(el, 'click', '[data-type]', function (b) { dagData(dagVan(b)).type = b.dataset.type; store.save(); tekenDag(dagVan(b)); });
      ui.on(el, 'click', '[data-spieren]', function (b) { kiesSpieren(dagVan(b)); });
      ui.on(el, 'click', '[data-voegtoe]', function (b) { voegToe(dagVan(b)); });
      ui.on(el, 'click', '[data-kopieer]', function (b) { kopieer(dagVan(b)); });
      ui.on(el, 'click', '[data-detail]', function (b) { Fit.exerciseUi.detail(b.dataset.detail, { zonderKnop: true }); });
      ui.on(el, 'click', '[data-dupliceer]', function (b) {
        var d = dagVan(b), i = index(b), k = store.copy(dagData(d).items[i]);
        k.uid = store.uid();
        dagData(d).items.splice(i + 1, 0, k);
        store.save(); tekenDag(d); ui.toast('Oefening gedupliceerd.');
      });
      ui.on(el, 'click', '[data-verwijder]', function (b) {
        var d = dagVan(b), oud = store.copy(store.state.plan.dagen);
        dagData(d).items.splice(index(b), 1);
        store.save(); tekenDag(d); metHerstel('Oefening verwijderd.', [d], oud);
      });
      ui.on(el, 'click', '[data-dagleeg]', function (b) {
        var d = dagVan(b), oud = store.copy(store.state.plan.dagen);
        dagData(d).items = []; dagData(d).spieren = [];
        store.save(); tekenDag(d); metHerstel(Fit.dayName(d) + ' is leeggemaakt.', [d], oud);
      });
      ui.on(el, 'click', '[data-leeg]', function () {
        ui.bevestig('Hele planning leegmaken?', 'Alle zeven dagen worden rustdagen zonder oefeningen. Je opgeslagen schema’s en je voortgang blijven bestaan.', 'Leegmaken', function () {
          var oud = store.copy(store.state.plan.dagen);
          store.state.plan = store.emptyPlan();
          store.save(); Fit.app.refresh();
          metHerstel('Je planning is leeg.', Fit.days.map(function (d) { return d.id; }), oud);
        });
      });
      ui.on(el, 'click', '[data-bewaar]', bewaar);
      ui.on(el, 'click', '[data-schemas]', bewaardeSchemas);
      ui.on(el, 'click', '[data-print]', afdrukken);
      ui.on(el, 'click', '[data-naar]', function (b) {
        el.querySelector('.dag[data-dag="' + b.dataset.naar + '"]').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      ui.on(el, 'input', '[data-veld]', function (inp) {
        if (leesVeld(inp, dagData(dagVan(inp)).items[index(inp)])) store.save();
      });
      ui.on(el, 'change', '[data-veld]', function (inp) {
        var it = dagData(dagVan(inp)).items[index(inp)], k = inp.dataset.veld;
        if (!leesVeld(inp, it)) {
          ui.toast(FOUT[k]);
          inp.value = k === 'kg' ? (it.kg ? ui.nl(it.kg, 2).replace(/\./g, '') : '') : it[k];
          inp.setAttribute('aria-invalid', false);
        }
      });
      ui.on(el, 'focusin', '[data-veld]', function (inp) { inp.select(); });
      ui.on(el, 'pointerdown', '[data-greep]', startSleep);
      ui.on(el, 'keydown', '[data-greep]', function (b, e) {
        var stap = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
        if (!stap) return;
        e.preventDefault();
        var d = dagVan(b), i = index(b);
        verplaats(d, i, i + stap);
        tekenDag(d);
      });
    }
  };
})();

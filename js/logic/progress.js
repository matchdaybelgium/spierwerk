/* LOGICA – datums, trainingssessies, records en streak. */
window.Fit = window.Fit || {};

Fit.progress = (function () {
  function S() { return Fit.store.state; }

  /* Datums altijd in lokale tijd, als JJJJ-MM-DD */
  function sleutel(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function datum(k) { var x = k.split('-'); return new Date(+x[0], x[1] - 1, +x[2]); }
  function vandaag() { return sleutel(new Date()); }
  function plus(k, n) { var d = datum(k); d.setDate(d.getDate() + n); return sleutel(d); }
  function dagId(k) { return Fit.days[(datum(k).getDay() + 6) % 7].id; }
  function maandag(k) { return plus(k, -((datum(k).getDay() + 6) % 7)); }
  function toon(k, opties) { return datum(k).toLocaleDateString('nl-BE', opties || { day: 'numeric', month: 'short', year: 'numeric' }); }

  function sessie(k) { return S().sessies[k] || null; }
  function maakSessie(k) {
    if (!S().sessies[k]) S().sessies[k] = { klaar: false, sets: {} };
    return S().sessies[k];
  }

  /* Oefeningen van een datum: de momentopname als de training klaar is, anders de planning */
  function items(k) {
    var s = sessie(k);
    if (s && s.klaar && s.items) return s.items;
    var dag = S().plan.dagen[dagId(k)];
    return dag.type === 'training' ? dag.items : [];
  }

  function eersteGetal(reps) { var m = String(reps).match(/\d+/g); return m ? +m[m.length - 1] : 0; }

  function laatsteGewicht(exId, voor) {
    var datums = Object.keys(S().sessies).filter(function (k) { return k < voor; }).sort().reverse();
    for (var i = 0; i < datums.length; i++) {
      var sets = S().sessies[datums[i]].sets, beste = 0;
      Object.keys(sets).forEach(function (u) {
        if (sets[u].ex !== exId) return;
        sets[u].rijen.forEach(function (r) { if (r.ok && r.kg > beste) beste = r.kg; });
      });
      if (beste) return beste;
    }
    return 0;
  }

  /* Rijen (sets) van één oefening op een datum, zonder iets op te slaan */
  function rijen(k, item) {
    var s = sessie(k);
    var bestaand = s && s.sets[item.uid] ? s.sets[item.uid].rijen : [];
    var uit = [], kg = item.kg || laatsteGewicht(item.ex, k);
    for (var i = 0; i < Math.max(item.sets, 1); i++) {
      uit.push(bestaand[i] || { kg: kg, reps: eersteGetal(item.reps), ok: false });
    }
    return uit;
  }

  function wijzigRij(k, item, index, nieuw) {
    var s = maakSessie(k), alle = rijen(k, item);
    Object.keys(nieuw).forEach(function (v) {
      alle[index][v] = nieuw[v];
      /* Een nieuw gewicht geldt ook voor de volgende sets die nog niet klaar zijn */
      if (v === 'kg') for (var i = index + 1; i < alle.length; i++) if (!alle[i].ok) alle[i].kg = nieuw.kg;
    });
    s.sets[item.uid] = { ex: item.ex, rijen: alle };
    Fit.store.save();
  }

  function voltooi(k, klaar) {
    if (klaar) {
      var lijst = Fit.store.copy(items(k));
      var s = maakSessie(k);
      s.klaar = true;
      s.items = lijst;
    } else if (sessie(k)) {
      S().sessies[k].klaar = false;
      delete S().sessies[k].items;
      if (!Object.keys(S().sessies[k].sets).length) delete S().sessies[k];
    }
    Fit.store.save();
  }

  /* Persoonlijke records: zwaarste gewicht per oefening uit trainingen en manuele invoer */
  function records() {
    var best = {};
    function kijk(ex, kg, reps, dat, id) {
      if (!(kg > 0) || !Fit.exerciseById[ex]) return;
      var b = best[ex];
      if (!b || kg > b.kg || (kg === b.kg && dat < b.datum)) best[ex] = { ex: ex, kg: kg, reps: reps, datum: dat, id: id || null };
    }
    Object.keys(S().sessies).forEach(function (k) {
      var sets = S().sessies[k].sets;
      Object.keys(sets).forEach(function (u) {
        sets[u].rijen.forEach(function (r) { if (r.ok) kijk(sets[u].ex, r.kg, r.reps, k); });
      });
    });
    S().records.forEach(function (r) { kijk(r.ex, r.kg, r.reps || null, r.datum, r.id); });
    return Object.keys(best).map(function (k) { return best[k]; }).sort(function (a, b) { return a.datum < b.datum ? 1 : a.datum > b.datum ? -1 : b.kg - a.kg; });
  }
  function record(exId) {
    var r = records().filter(function (x) { return x.ex === exId; })[0];
    return r ? r.kg : 0;
  }

  function getraindInWeek(ma) {
    var n = 0;
    for (var i = 0; i < 7; i++) { var s = sessie(plus(ma, i)); if (s && s.klaar) n += 1; }
    return n;
  }

  /* Weken op rij met minstens één voltooide training. De huidige week breekt de reeks niet. */
  function streak(nu) {
    var week = maandag(nu || vandaag()), n = 0;
    if (getraindInWeek(week)) n = 1;
    week = plus(week, -7);
    while (getraindInWeek(week)) { n += 1; week = plus(week, -7); }
    return n;
  }
  function aantalTrainingen() {
    return Object.keys(S().sessies).filter(function (k) { return S().sessies[k].klaar; }).length;
  }

  function bewaarGewicht(dat, kg) {
    var lijst = S().gewichten.filter(function (g) { return g.datum !== dat; });
    lijst.push({ datum: dat, kg: kg });
    lijst.sort(function (a, b) { return a.datum < b.datum ? -1 : 1; });
    S().gewichten = lijst;
    /* Het recentste gewicht stuurt ook de voedingsberekening */
    if (S().profiel) S().profiel.gewicht = lijst[lijst.length - 1].kg;
    Fit.store.save();
  }

  return {
    vandaag: vandaag, plus: plus, dagId: dagId, maandag: maandag, toon: toon, sleutel: sleutel, datum: datum,
    sessie: sessie, items: items, rijen: rijen, wijzigRij: wijzigRij, voltooi: voltooi,
    records: records, record: record, streak: streak, getraindInWeek: getraindInWeek,
    aantalTrainingen: aantalTrainingen, bewaarGewicht: bewaarGewicht
  };
})();

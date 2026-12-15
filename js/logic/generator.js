/* LOGICA – automatische planning.
   1. Kies de split op basis van het aantal dagen.
   2. Bepaal per dag welke spiergroepen zwaar of licht zijn (nooit twee dagen na elkaar zwaar).
   3. Vul elke training met oefeningen tot de gekozen tijd op is. */
window.Fit = window.Fit || {};

Fit.generator = (function () {
  var OPWARMING = 5;      // minuten
  var WISSEL = 1;         // minuut tussen oefeningen
  var MAX_OEFENINGEN = 12, MIN_OEFENINGEN = 4, MAX_PER_DEEL = 2;
  var ONDERLICHAAM = ['benen', 'bilspieren', 'buik'];
  var dagIds = Fit.days.map(function (d) { return d.id; });

  function vorige(dagId) { return dagIds[(dagIds.indexOf(dagId) + 6) % 7]; }

  /* Trainingsdagen, te beginnen na een rustdag (belangrijk als de reeks over zondag naar maandag loopt) */
  function sorteerDagen(dagen) {
    var lijst = dagIds.filter(function (d) { return dagen.indexOf(d) > -1; });
    for (var i = 0; i < lijst.length; i++) {
      if (lijst.indexOf(vorige(lijst[i])) < 0) return lijst.slice(i).concat(lijst.slice(0, i));
    }
    return lijst;
  }

  function heeftBuren(dagen) {
    return dagen.some(function (d) { return dagen.indexOf(vorige(d)) > -1; });
  }

  /* Kleine, herhaalbare "willekeur" zodat een nieuwe variant andere oefeningen geeft */
  function ruis(tekst, seed) {
    var h = seed * 7919;
    for (var i = 0; i < tekst.length; i++) h = (h * 31 + tekst.charCodeAt(i)) % 100003;
    return (h % 1000) / 1000;
  }

  function beschikbaar(ex, p, type) {
    var mag = type && Fit.typeMovements[type];
    if (mag && mag.indexOf(ex.beweging) < 0) return false;
    if (ex.niveau > p.niveau) return false;
    if (p.locatie === 'geen' && !(ex.thuis && ex.materiaal === 'lichaam')) return false;
    if (p.locatie === 'dumbbells' && !ex.thuis) return false;
    var ontzien = p.ontzien || [];
    if (ontzien.indexOf(ex.groep) > -1) return false;
    if (ex.gewrichten.some(function (g) { return ontzien.indexOf(g) > -1; })) return false;
    /* Onderrug is zowel een blessurezone als een spierdeel */
    if (ontzien.indexOf(ex.deel) > -1) return false;
    return !ex.secundair.some(function (s) { return ontzien.indexOf(s) > -1 || ontzien.indexOf(Fit.groupOf(s)) > -1; });
  }

  function score(ex, volgorde, wilCompound, p, weekGebruik, seed) {
    var s = -volgorde * 0.4;
    s += wilCompound === ex.compound ? (wilCompound ? 4 : 2) : 0;
    if (p.locatie === 'gym') {
      if (ex.materiaal === 'lichaam' && ex.groep !== 'buik') s -= { 1: 9, 2: 3, 3: 0.5 }[ex.niveau];   // in de gym liever toestellen en gewichten
      if (p.niveau === 1 && ex.materiaal === 'machine') s += 1.5;
      if (p.niveau > 1 && ex.materiaal === 'barbell') s += wilCompound ? 1.5 : 0;
      if (p.doel === 'kracht' && ex.materiaal === 'barbell') s += 2;
    }
    if (p.locatie === 'dumbbells' && ex.materiaal === 'dumbbell') s += 2;
    if (ex.niveau === p.niveau) s += 0.5;
    s -= (weekGebruik[ex.id] || 0) * 4;
    if (seed) s += ruis(ex.id, seed) * 4;
    return s;
  }

  /* Oefeningen die bijna dezelfde beweging zijn, zetten we liever niet samen in één training */
  var FAMILIES = [/romanian|rdl|good morning|^deadlift/, /lat pulldown/, /pull-up|chin-up/, /bankdrukken|chest press|floor press|dumbbell press/,
    /overhead press|shoulder press|arnold/, /hip thrust|glute bridge/, / row/, /leg curl/, /pushdown/, /crunch/, /lateral raise/, /overhead extension/,
    /lunge/, /squat/, /calf/, /fly|butterfly|pec deck/, /push-up/, /shrug/, /polscurl/, /plank/];
  function familie(ex) {
    var naam = ex.naam.toLowerCase();
    for (var i = 0; i < FAMILIES.length; i++) if (FAMILIES[i].test(naam)) return i;
    return -1;
  }

  function aantalVoorDeel(deel, vandaag) {
    return Object.keys(vandaag).filter(function (id) { return Fit.exerciseById[id].deel === deel; }).length;
  }

  function kies(deel, wilCompound, p, vandaag, week, seed, type) {
    if (aantalVoorDeel(deel, vandaag) >= MAX_PER_DEEL) return null;
    var beste = null, hoogste = -Infinity;
    var gebruikt = Object.keys(vandaag).map(function (id) { return familie(Fit.exerciseById[id]); });
    Fit.exercises.filter(function (e) { return e.deel === deel; }).forEach(function (ex, i) {
      if (vandaag[ex.id] || !beschikbaar(ex, p, type)) return;
      var f = familie(ex);
      var s = score(ex, i, wilCompound, p, week, seed) - (f > -1 && gebruikt.indexOf(f) > -1 ? 6 : 0);
      if (s > hoogste) { hoogste = s; beste = ex; }
    });
    return beste;
  }

  /* Geen oefening voor dit deel? Zoek dan in een ander deel van dezelfde spiergroep. */
  function kiesMetReserve(deel, wilCompound, p, vandaag, week, seed, type) {
    var ex = kies(deel, wilCompound, p, vandaag, week, seed, type);
    if (ex) return ex;
    var delen = Object.keys(Fit.muscles[Fit.partToGroup[deel]].delen);
    delen.sort(function (a, b) { return aantalVoorDeel(a, vandaag) - aantalVoorDeel(b, vandaag); });
    for (var i = 0; i < delen.length; i++) {
      ex = kies(delen[i], wilCompound, p, vandaag, week, seed, type);
      if (ex) return ex;
    }
    return null;
  }

  function minuten(item) {
    return (item.sets * (item.werk + item.rust)) / 60 + WISSEL;
  }

  function voorschrift(ex, hoofd, licht, p) {
    var schema = Fit.schemes[p.doel][hoofd ? 'hoofd' : 'basis'];
    var r = { sets: schema.sets[p.niveau - 1], reps: schema.reps, rust: schema.rust, werk: schema.werk };
    /* Zonder extra gewicht zijn 3 tot 6 herhalingen te licht */
    if (p.doel === 'kracht' && ex.materiaal === 'lichaam') { r.reps = '6-12'; r.rust = 90; r.werk = 40; }
    if (licht) { r.sets = 2; r.reps = '12-15'; r.rust = 60; r.werk = 40; }
    if (ex.opTijd) { r.reps = { 1: '20-30 s', 2: '30-45 s', 3: '45-60 s' }[p.niveau]; r.rust = 60; r.werk = 45; }
    return r;
  }

  /* Slots van de dag, met een extra plaats voor spieren die extra aandacht krijgen */
  function maakSlots(sessie, p, dagNr) {
    var slots = sessie.slots.map(function (s) {
      return { deel: s.replace('+', ''), compound: s.indexOf('+') > -1 };
    });
    (p.focus || []).forEach(function (groep, i) {
      if (Fit.typeGroups[sessie.type].indexOf(groep) < 0) return;
      /* 1. De eerste oefening voor deze groep komt vroeg in de training en krijgt een extra set */
      var eerste = slots.findIndex(function (s) { return Fit.partToGroup[s.deel] === groep; });
      var slot = eerste > -1 ? slots.splice(eerste, 1)[0] : { deel: Object.keys(Fit.muscles[groep].delen)[0], compound: false };
      slot.focus = true;
      slots.splice(eerste > -1 ? Math.min(eerste, 2 + i) : 2 + i, 0, slot);
      /* 2. Een tweede oefening voor een ander deel van dezelfde groep */
      var delen = Object.keys(Fit.muscles[groep].delen).filter(function (d) { return d !== slot.deel; });
      if (!delen.length) return;
      var deel = delen[(dagNr + i) % delen.length];
      slots = slots.filter(function (s) { return s.deel !== deel || s.compound || s.focus; });
      slots.splice(Math.min(5 + i, slots.length), 0, { deel: deel, compound: false, focus: true });
    });
    /* Reserve: blijft er tijd over, dan vullen we aan met de spieren van dit type training */
    Fit.typeGroups[sessie.type].forEach(function (groep) {
      Object.keys(Fit.muscles[groep].delen).forEach(function (deel) { slots.push({ deel: deel, compound: false }); });
    });
    /* Noodplan bij blessures: te weinig oefeningen? Dan vullen we aan met andere spieren. */
    ['buik', 'onderarmen', 'bilspieren', 'rug', 'benen', 'biceps', 'borst', 'triceps', 'schouders'].forEach(function (groep) {
      Object.keys(Fit.muscles[groep].delen).forEach(function (deel) { slots.push({ deel: deel, compound: false, nood: true }); });
    });
    return slots;
  }

  function maakTraining(sessieId, dagId, dagNr, lichteGroepen, p, week, seed) {
    var sessie = Fit.sessions[sessieId];
    var vandaag = {}, items = [], tijd = OPWARMING, hoofdTeller = 0;
    var maxHoofd = Fit.maxMainLifts[p.tijd];

    maakSlots(sessie, p, dagNr).forEach(function (slot) {
      if (items.length >= (slot.nood ? MIN_OEFENINGEN : MAX_OEFENINGEN)) return;
      var ex = kiesMetReserve(slot.deel, slot.compound, p, vandaag, week, seed, sessie.type);
      if (!ex) return;
      var licht = lichteGroepen.indexOf(ex.groep) > -1;
      var hoofd = !licht && slot.compound && ex.compound && hoofdTeller < maxHoofd;
      var v = voorschrift(ex, hoofd, licht, p);
      if (slot.focus && !licht) v.sets = Math.min(v.sets + 1, p.doel === 'kracht' ? 5 : 4);
      var item = { ex: ex.id, sets: v.sets, reps: v.reps, rust: v.rust, werk: v.werk, licht: licht, hoofd: hoofd, focus: !!slot.focus };
      if (tijd + minuten(item) > p.tijd) return;
      tijd += minuten(item);
      if (hoofd) hoofdTeller += 1;
      vandaag[ex.id] = true;
      week[ex.id] = (week[ex.id] || 0) + 1;
      items.push(item);
    });

    /* Nog tijd over: een extra set, tot maximaal 4 (kracht: 5 voor de hoofdoefeningen) */
    items.forEach(function (item) {
      var max = item.licht ? 2 : item.hoofd && p.doel === 'kracht' ? 5 : 4;
      var extra = (item.werk + item.rust) / 60;
      if (item.sets < max && tijd + extra <= p.tijd) { item.sets += 1; tijd += extra; }
    });

    /* Hoofdoefeningen eerst, lichte oefeningen achteraan */
    items = items.map(function (it, i) { return { it: it, i: i }; }).sort(function (a, b) {
      var rang = function (x) { return x.hoofd ? 0 : x.licht ? 2 : 1; };
      return rang(a.it) - rang(b.it) || a.i - b.i;
    }).map(function (x) { return x.it; });

    var groepen = [];
    items.forEach(function (it) {
      var g = Fit.exerciseById[it.ex].groep;
      if (groepen.indexOf(g) < 0) groepen.push(g);
    });
    return { dag: dagId, sessie: sessieId, naam: sessie.naam, items: items, spieren: groepen, minuten: Math.round(tijd) };
  }

  /* Zware spiergroepen van een training */
  function zwareGroepen(training) {
    var uit = [];
    training.items.forEach(function (it) {
      var g = Fit.exerciseById[it.ex].groep;
      if (!it.licht && uit.indexOf(g) < 0) uit.push(g);
    });
    return uit;
  }

  function maak(profiel, seed) {
    seed = seed || 0;
    var split = (profiel.split === 'slim' ? Fit.splits : Fit.splitsPpl)[profiel.aantal];
    var dagen = sorteerDagen(profiel.dagen);
    var week = {}, trainingen = {}, reeks = 0;

    dagen.forEach(function (dagId, i) {
      var sessieId = split.dagen[i];
      var gisteren = trainingen[vorige(dagId)];
      var licht = gisteren ? zwareGroepen(gisteren) : [];
      reeks = gisteren ? reeks + 1 : 0;

      /* Full body op dagen na elkaar: wissel zwaar onderlichaam en zwaar bovenlichaam af */
      var morgenOok = dagen.some(function (d) { return vorige(d) === dagId; });
      if (Fit.sessions[sessieId].type === 'full' && (gisteren || morgenOok)) {
        Object.keys(Fit.muscles).forEach(function (g) {
          var onder = ONDERLICHAAM.indexOf(g) > -1;
          if ((reeks % 2 === 0) !== onder && licht.indexOf(g) < 0) licht.push(g);
        });
      }
      trainingen[dagId] = maakTraining(sessieId, dagId, i, licht, profiel, week, seed);
    });

    return {
      split: split.naam, uitleg: split.uitleg, seed: seed,
      trainingen: dagIds.filter(function (d) { return trainingen[d]; }).map(function (d) { return trainingen[d]; })
    };
  }

  /* Zet een automatische planning om naar "Mijn planning" */
  function naarPlan(auto) {
    var plan = Fit.store.emptyPlan();
    auto.trainingen.forEach(function (t) {
      plan.dagen[t.dag] = {
        type: 'training', spieren: t.spieren.slice(),
        items: t.items.map(function (i) { return Fit.store.newItem(i.ex, { sets: i.sets, reps: i.reps, rust: i.rust }); })
      };
    });
    return plan;
  }

  return { maak: maak, naarPlan: naarPlan, heeftBuren: heeftBuren, zwareGroepen: zwareGroepen, vorige: vorige, beschikbaar: beschikbaar };
})();

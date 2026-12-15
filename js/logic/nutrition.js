/* LOGICA – calorieën, macro's, dagmenu's en boodschappenlijst. */
window.Fit = window.Fit || {};

Fit.nutrition = (function () {
  var EIWIT_PER_KG = { aankomen: 1.8, afvallen: 2.2, kracht: 2.0, fit: 1.6 };

  /* Mifflin-St Jeor */
  function bmr(p) {
    return 10 * p.gewicht + 6.25 * p.lengte - 5 * p.leeftijd + (p.geslacht === 'man' ? 5 : -161);
  }

  function bereken(p, tempo) {
    var rust = bmr(p);
    var tdee = Math.round((rust * Fit.activity[p.activiteit].factor) / 10) * 10;
    var bmi = p.gewicht / Math.pow(p.lengte / 100, 2);
    var minimum = p.geslacht === 'man' ? 1500 : 1200;
    var verschil = 0, meldingen = [];
    tempo = Math.min(500, Math.max(300, tempo || 400));

    if (p.doel === 'aankomen') verschil = tempo;
    if (p.doel === 'afvallen') {
      if (p.leeftijd < 18) {
        meldingen.push('Je bent jonger dan 18 en nog in de groei. Daarom rekenen we geen tekort uit. Wil je afvallen? Bespreek dat eerst met je huisarts of een diëtist.');
      } else if (bmi < 18.5) {
        meldingen.push('Je gewicht is al laag voor je lengte. Daarom rekenen we geen tekort uit. Praat met je huisarts als je toch wil afvallen.');
      } else {
        verschil = -tempo;
      }
    }
    var kcal = tdee + verschil;
    if (p.doel === 'afvallen' && kcal < minimum) {
      kcal = minimum;
      meldingen.push('We gaan niet lager dan ' + minimum + ' kcal per dag. Minder eten is niet gezond zonder begeleiding.');
    }
    kcal = Math.round(kcal / 10) * 10;

    /* Eiwit 1,6 tot 2,2 g per kg. Bij weinig calorieën verlagen we eerst het eiwit en dan het vet. */
    var perKg = EIWIT_PER_KG[p.doel], vetDeel = 0.28;
    if ((perKg * p.gewicht * 4) / kcal > 0.4) perKg = Math.max(1.6, (0.4 * kcal) / 4 / p.gewicht);
    var eiwit = Math.round(perKg * p.gewicht);
    if (eiwit * 4 + kcal * vetDeel > kcal * 0.8) vetDeel = 0.2;
    var vet = Math.round((kcal * vetDeel) / 9);
    var koolhydraten = Math.max(0, Math.round((kcal - eiwit * 4 - vet * 9) / 4));

    return {
      bmr: Math.round(rust), tdee: Math.round(tdee), kcal: kcal, verschil: kcal - Math.round(tdee), bmi: bmi,
      eiwit: eiwit, vet: vet, koolhydraten: koolhydraten, perKg: eiwit / p.gewicht, meldingen: meldingen,
      tempoActief: verschil !== 0
    };
  }

  /* 35 ml per kg, plus een halve liter op trainingsdagen. Begrensd op een veilige hoeveelheid. */
  function water(p) {
    var basis = Math.min(3.5, Math.max(1.5, p.gewicht * 0.035));
    return { rustdag: Math.round(basis * 10) / 10, training: Math.round((basis + 0.5) * 10) / 10 };
  }

  function normaal(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); }

  /* Vrije tekst -> kenmerken en producten die we vermijden, plus woorden die we niet kennen */
  function leesAllergie(tekst) {
    var tags = [], producten = [], onbekend = [];
    (tekst || '').split(/[,;.\n/+]|\sen\s|\sof\s/).map(normaal).filter(Boolean).forEach(function (stuk) {
      if (/^(geen|nee|niets|nvt|n\.?v\.?t)$/.test(stuk)) return;
      var gevonden = false;
      var woorden = stuk.split(/\s+/).concat([stuk]);
      Object.keys(Fit.allergyWords).forEach(function (tag) {
        if (woorden.some(function (w) { return Fit.allergyWords[tag].indexOf(w) > -1; })) {
          gevonden = true;
          if (tags.indexOf(tag) < 0) tags.push(tag);
        }
      });
      /* Geen bekende allergie? Zoek dan een product waarvan de naam zo begint. */
      if (!gevonden) Object.keys(Fit.foods).forEach(function (id) {
        var delen = normaal(Fit.foods[id].naam).split(/\s+/);
        if (woorden.some(function (w) { return w === id || (w.length > 2 && delen.some(function (d) { return d.indexOf(w) === 0; })); })) {
          gevonden = true;
          if (producten.indexOf(id) < 0) producten.push(id);
        }
      });
      if (!gevonden) onbekend.push(stuk);
    });
    return { tags: tags, producten: producten, onbekend: onbekend };
  }

  function verboden(p) {
    var a = leesAllergie(p.allergie);
    var tags = a.tags.slice(), dieet = p.dieet || [];
    if (dieet.indexOf('vegetarisch') > -1) tags.push('vlees', 'vis');
    if (dieet.indexOf('lactosevrij') > -1) tags.push('lactose');
    return { tags: tags, producten: a.producten };
  }
  function mag(voedsel, v) {
    return v.producten.indexOf(voedsel.id) < 0 && !voedsel.tags.some(function (t) { return v.tags.indexOf(t) > -1; });
  }

  /* Vult een maaltijd in met toegelaten ingrediënten, of geeft null */
  function invullen(bron, v) {
    var regels = [];
    for (var i = 0; i < bron[1].length; i++) {
      var slot = bron[1][i];
      var id = slot[0].split('|').filter(function (x) { return mag(Fit.foods[x], v); })[0];
      if (!id) {
        /* Een groente of klein extraatje mag wegvallen, de basis niet */
        if (slot[2] === 'v') continue;
        if (i > 1 && slot[1] <= 15) continue;
        return null;
      }
      regels.push({ food: Fit.foods[id], gram: slot[1], rol: slot[2], slot: i });
    }
    return { titel: bron[0], regels: regels };
  }

  function opties(type, v) {
    var gewoon = [], vangnet = [];
    Fit.mealSource[type].forEach(function (bron) {
      var m = invullen(bron, v);
      if (!m) return;
      /* Titel moet volledig in te vullen zijn */
      var nodig = (bron[0].match(/\{(\d)\}/g) || []).map(function (x) { return +x[1]; });
      if (nodig.some(function (n) { return !m.regels.some(function (r) { return r.slot === n; }); })) return;
      /* Vermeldt de vaste titel een product dat is weggevallen? Dan niet gebruiken. */
      var titelTekst = bron[0].toLowerCase();
      var weg = bron[1].filter(function (slot, i) { return !m.regels.some(function (r) { return r.slot === i; }); });
      if (weg.some(function (slot) {
        return slot[0].split('|').some(function (id) { return titelTekst.indexOf(id === 'bessen' ? 'rood fruit' : id) > -1; });
      })) return;
      (bron[2] === 'vangnet' ? vangnet : gewoon).push(m);
    });
    return gewoon.length ? gewoon : vangnet;
  }

  function som(regels, veld) {
    return regels.reduce(function (t, r) { return t + (r.gram * r.food[veld]) / 100; }, 0);
  }
  function klem(x, min, max) { return Math.min(max, Math.max(min, x)); }
  function rond(r) {
    var stap = r.food.stuk ? r.food.stuk[0] : 5;
    r.gram = Math.max(stap, Math.round(r.gram / stap) * stap);
  }

  /* Past de hoeveelheden aan zodat de maaltijd op het kcal- en eiwitdoel uitkomt */
  function schaal(maaltijd, kcalDoel, eiwitDoel) {
    var regels = maaltijd.regels.map(function (r) { return { food: r.food, gram: r.gram, rol: r.rol, slot: r.slot }; });
    var per = function (rol) { return regels.filter(function (r) { return r.rol === rol; }); };
    var P = per('p'), E = per('e'), V = per('v');
    var Kp = som(P, 'kcal'), Pp = som(P, 'p'), Ke = som(E, 'kcal'), Pe = som(E, 'p');
    var kRest = kcalDoel - som(V, 'kcal'), pRest = eiwitDoel - som(V, 'p');
    var fp = 1, det = Pp * Ke - Pe * Kp;
    if (P.length && Math.abs(det) > 1) fp = klem((pRest * Ke - Pe * kRest) / det, 0.5, 2.2);
    if (P.length && Kp * fp > kRest * 0.65) fp = Math.max(0.4, (kRest * 0.65) / Kp);
    P.forEach(function (r) { r.gram *= fp; rond(r); });
    var fe = Ke ? klem((kRest - som(P, 'kcal')) / Ke, 0.2, 4) : 1;
    E.forEach(function (r) { r.gram *= fe; if (r.food.stuk) rond(r); });
    var los = E.filter(function (r) { return !r.food.stuk; });
    if (los.length) {
      var rest = kRest - som(P, 'kcal') - som(E.filter(function (r) { return r.food.stuk; }), 'kcal');
      var f = klem(rest / som(los, 'kcal'), 0.25, 1.8);
      los.forEach(function (r) { r.gram *= f; rond(r); });
    }
    /* Nog te ver van het doel (bv. door hele sneetjes brood)? Stuur bij met de eiwitbron. */
    var fout = kcalDoel - som(regels, 'kcal'), bron = P.filter(function (r) { return !r.food.stuk; })[0];
    if (bron && Math.abs(fout) > kcalDoel * 0.04) {
      bron.gram = klem(bron.gram + (fout / bron.food.kcal) * 100, bron.gram * 0.5, bron.gram * 1.5);
      rond(bron);
    }
    return regels;
  }

  function titel(maaltijd, halal) {
    var t = maaltijd.titel.replace(/\{(\d)\}/g, function (_, n) {
      var r = maaltijd.regels.filter(function (x) { return x.slot === +n; })[0];
      var naam = r.food.naam.toLowerCase().replace(/ (natuur|in water|uit blik)$/, '');
      if (halal && r.food.tags.indexOf('vlees') > -1) naam = 'halal ' + naam;
      return naam;
    });
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  function hoeveelheid(food, gram) {
    if (food.stuk) {
      var n = Math.round((gram / food.stuk[0]) * 2) / 2, heel = Math.floor(n);
      return (heel || '') + (n % 1 ? '½' : '') + ' ' + (n <= 1 ? food.stuk[1] : food.stuk[2]) + ' (' + Math.round(gram) + ' g)';
    }
    return Math.round(gram) + (food.id === 'melk' || food.id === 'sojadrink' || food.id === 'rijstdrink' ? ' ml' : ' g');
  }

  function dagMenu(p, doel, dagNr, variant) {
    var v = verboden(p), halal = (p.dieet || []).indexOf('halal') > -1;
    var totaal = { kcal: 0, p: 0, c: 0, f: 0 };
    var maaltijden = Object.keys(Fit.mealTypes).map(function (type) {
      var lijst = opties(type, v), mt = Fit.mealTypes[type];
      if (!lijst.length) return { type: type, leeg: true };
      var m = lijst[(dagNr + variant) % lijst.length];
      var regels = schaal(m, doel.kcal * mt.kcal, doel.eiwit * mt.eiwit);
      var uit = { type: type, titel: titel(m, halal), regels: regels, kcal: som(regels, 'kcal'), p: som(regels, 'p'), c: som(regels, 'c'), f: som(regels, 'f') };
      ['kcal', 'p', 'c', 'f'].forEach(function (k) { totaal[k] += uit[k]; });
      return uit;
    });
    return { maaltijden: maaltijden, totaal: totaal };
  }

  function weekMenu(p, doel, variant) {
    return Fit.days.map(function (d, i) { return dagMenu(p, doel, i, variant || 0); });
  }

  /* Telt alle ingrediënten van de week op en rondt af naar verpakkingen of stuks */
  function boodschappen(week, halal) {
    var gram = {};
    week.forEach(function (dag) {
      dag.maaltijden.forEach(function (m) {
        (m.regels || []).forEach(function (r) { gram[r.food.id] = (gram[r.food.id] || 0) + r.gram; });
      });
    });
    var uit = {};
    Object.keys(gram).forEach(function (id) {
      var f = Fit.foods[id], g = gram[id], tekst;
      if (f.pak) {
        var n = Math.ceil(g / f.pak[0] - 0.03);
        n = Math.max(1, n);
        tekst = n + ' ' + (n === 1 ? f.pak[1] : f.pak[2]);
        if (f.pak[1] !== 'liter' && f.pak[1] !== 'stuk') tekst += ' van ' + f.pak[0] + ' g';
      } else if (f.stuk) {
        var s = Math.ceil(g / f.stuk[0]);
        if (id === 'ei') s = Math.ceil(s / 6) * 6;
        tekst = s + ' ' + (s === 1 ? 'stuk' : 'stuks');
      } else {
        var af = g < 1000 ? Math.ceil(g / 50) * 50 : Math.ceil(g / 100) * 100;
        tekst = af >= 1000 ? (af / 1000).toLocaleString('nl-BE') + ' kg' : af + ' g';
      }
      var naam = f.naam;
      if (halal && f.tags.indexOf('vlees') > -1) naam += ' (halal)';
      (uit[f.afdeling] = uit[f.afdeling] || []).push({ id: id, naam: naam, tekst: tekst });
    });
    return uit;
  }

  function lijst(doel, p) {
    var v = p ? verboden(p) : { tags: [], producten: [] };
    return Fit.foodLists[doel].filter(function (f) {
      return !f[2].split(',').some(function (t) { return t && v.tags.indexOf(t) > -1; });
    });
  }

  return { bereken: bereken, water: water, dagMenu: dagMenu, weekMenu: weekMenu, boodschappen: boodschappen, lijst: lijst, leesAllergie: leesAllergie, hoeveelheid: hoeveelheid, verboden: verboden, mag: mag };
})();

/* LOGICA – opslag in localStorage. Alles zit in één object onder één sleutel. */
window.Fit = window.Fit || {};

Fit.store = (function () {
  var KEY = 'spierwerk.v1';
  var teller = 0;

  function emptyDay() { return { type: 'rust', spieren: [], items: [] }; }
  function emptyPlan() {
    var dagen = {};
    Fit.days.forEach(function (d) { dagen[d.id] = emptyDay(); });
    return { dagen: dagen };
  }
  function defaults() {
    return {
      thema: 'donker',
      plan: emptyPlan(),
      bewaard: [],            // opgeslagen schema's: {id, naam, datum, plan}
      vragen: { stap: 0, antwoorden: {} },
      profiel: null,          // ingevulde vragenlijst
      autoPlan: null,         // laatste automatische planning
      tempo: 400,             // kcal boven of onder onderhoud
      boodschappen: {},       // afgevinkte producten
      menuVariant: 0,
      sessies: {},            // per datum: {klaar, sets: {uid: {ex, rijen}}, items}
      gewichten: [],          // {datum, kg}
      records: [],            // manuele records: {id, ex, kg, datum}
      timer: null             // {einde, duur} of {rest, duur} bij pauze
    };
  }

  function isObject(x) { return x && typeof x === 'object' && !Array.isArray(x); }

  function load() {
    var basis = defaults();
    var ruw = null;
    try { ruw = JSON.parse(localStorage.getItem(KEY)); } catch (e) { ruw = null; }
    if (!isObject(ruw)) return basis;
    Object.keys(basis).forEach(function (k) {
      if (ruw[k] === undefined || ruw[k] === null) return;
      if (Array.isArray(basis[k]) && !Array.isArray(ruw[k])) return;
      if (isObject(basis[k]) && !isObject(ruw[k])) return;
      basis[k] = ruw[k];
    });
    basis.plan = cleanPlan(basis.plan);
    if (!isObject(basis.vragen.antwoorden)) basis.vragen = { stap: 0, antwoorden: {} };
    return basis;
  }

  /* Zorgt dat een plan altijd 7 geldige dagen heeft en geen onbekende oefeningen */
  function cleanPlan(plan) {
    var schoon = emptyPlan();
    if (!plan || !isObject(plan.dagen)) return schoon;
    Fit.days.forEach(function (d) {
      var dag = plan.dagen[d.id];
      if (!isObject(dag)) return;
      schoon.dagen[d.id] = {
        type: dag.type === 'training' ? 'training' : 'rust',
        spieren: (dag.spieren || []).filter(function (g) { return Fit.muscles[g]; }),
        items: (dag.items || []).filter(function (i) { return i && Fit.exerciseById[i.ex]; })
      };
    });
    return schoon;
  }

  var state = load();
  var vol = false;

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      vol = false;
    } catch (e) {
      if (!vol && Fit.ui) Fit.ui.toast('Opslaan lukt niet: de opslag van je browser is vol of uitgeschakeld.');
      vol = true;
    }
  }

  function uid() { teller += 1; return Date.now().toString(36) + teller.toString(36) + Math.random().toString(36).slice(2, 5); }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }

  function newItem(exId, over) {
    var a = Fit.exerciseById[exId].aanbevolen;
    var item = { uid: uid(), ex: exId, sets: a.sets, reps: a.reps, kg: 0, rust: a.rust };
    Object.keys(over || {}).forEach(function (k) { item[k] = over[k]; });
    return item;
  }

  /* Voegt een oefening toe aan een dag; een rustdag wordt dan een trainingsdag */
  function addToDay(dagId, exId) {
    var dag = state.plan.dagen[dagId];
    var groep = Fit.exerciseById[exId].groep;
    dag.type = 'training';
    if (dag.spieren.indexOf(groep) < 0) dag.spieren.push(groep);
    var item = newItem(exId);
    dag.items.push(item);
    save();
    return item;
  }

  function copyDay(van, naar, vervang) {
    var bron = state.plan.dagen[van], doel = state.plan.dagen[naar];
    var items = bron.items.map(function (i) { var k = copy(i); k.uid = uid(); return k; });
    doel.type = bron.type === 'training' || (!vervang && doel.type === 'training') ? 'training' : 'rust';
    doel.items = vervang ? items : doel.items.concat(items);
    doel.spieren = vervang ? bron.spieren.slice() : doel.spieren.concat(bron.spieren.filter(function (g) { return doel.spieren.indexOf(g) < 0; }));
    save();
  }

  function planHasTraining(plan) {
    return Fit.days.some(function (d) { return plan.dagen[d.id].type === 'training'; });
  }

  /* Ander tabblad heeft iets gewijzigd: opnieuw inlezen */
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY && e.key !== null) return;
    var nieuw = load();
    Object.keys(nieuw).forEach(function (k) { state[k] = nieuw[k]; });
    if (Fit.app) Fit.app.refresh();
  });

  return {
    state: state, save: save, uid: uid, copy: copy, emptyPlan: emptyPlan, emptyDay: emptyDay, cleanPlan: cleanPlan,
    newItem: newItem, addToDay: addToDay, copyDay: copyDay, planHasTraining: planHasTraining
  };
})();

/* UI – gedeelde onderdelen voor oefeningen: lijst met filters, detailvenster en dagkiezer. */
window.Fit = window.Fit || {};

Fit.exerciseUi = (function () {
  var ui = Fit.ui, esc = ui.esc, icon = ui.icon;

  function aanbevolen(ex) {
    var a = ex.aanbevolen;
    return a.sets + ' × ' + ui.reeks(a.reps) + ' · ' + a.rust + ' s rust';
  }

  /* Twee foto's die elkaar afwisselen en samen de beweging tonen. Zonder foto blijft de videoknop over. */
  function mediaHtml(ex) {
    var f = Fit.media.voor(ex.id);
    var video = '<a class="knop stil" href="' + esc(Fit.media.video(ex)) + '" target="_blank" rel="noopener noreferrer">' + icon('speel') + 'Bekijk video’s op YouTube</a>';
    return '<section class="media" aria-label="Foto’s en video">' + (f ?
      '<div class="media-beeld" data-stand="0">' + f.urls.map(function (u, i) {
        return '<img src="' + u + '" alt="' + ex.naam + ': ' + 'houding ' + (i + 1) + '" referrerpolicy="no-referrer">';
      }).join('') + '<span class="tag media-label"></span><button type="button" class="knop-icoon media-knop"></button></div>' +
      (f.vergelijkbaar ? '<p class="zacht">De foto toont een vergelijkbare oefening. Volg de stappen hieronder voor de juiste uitvoering.</p>' : '') : '') +
      '<p class="zacht media-geen"' + (f ? ' hidden' : '') + '>Van deze oefening is geen foto beschikbaar. Bekijk een video of volg de stappen hieronder.</p>' + video + '</section>';
  }

  function startMedia(d) {
    var beeld = d.querySelector('.media-beeld');
    if (!beeld) return;
    var knop = beeld.querySelector('.media-knop'), label = beeld.querySelector('.media-label'), klok = null;
    function stand(n) { beeld.dataset.stand = n; label.textContent = n ? 'Houding 2' : 'Houding 1'; }
    function wissel() { stand(beeld.dataset.stand === '0' ? 1 : 0); }
    function speel(aan) {
      clearInterval(klok);
      klok = aan ? setInterval(function () { if (!d.isConnected) { clearInterval(klok); return; } wissel(); }, 1400) : null;
      knop.innerHTML = icon(aan ? 'pauze' : 'speel');
      knop.setAttribute('aria-label', aan ? 'Beweging pauzeren' : 'Beweging afspelen');
    }
    knop.onclick = function () { speel(!klok); };
    beeld.querySelectorAll('img').forEach(function (img) {
      img.onclick = function () { speel(false); wissel(); };
      img.onerror = function () { speel(false); beeld.remove(); d.querySelector('.media-geen').hidden = false; };
    });
    stand(0);
    speel(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* Kleine foto in de lijst; als die niet laadt, blijft het spiericoon staan */
  function miniatuur(ex) {
    var f = Fit.media.voor(ex.id);
    return '<span class="mini">' + Fit.bodyView.icoon(ex.groep) + (f ? '<img src="' + f.urls[1] + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">' : '') + '</span>';
  }

  function detail(id, opties) {
    var ex = Fit.exerciseById[id];
    opties = opties || {};
    var sec = ex.secundair.map(Fit.muscleName).join(', ') || 'Geen';
    ui.modal({
      titel: ex.naam, klas: 'breed',
      html: '<div class="detail"><div class="detail-lichaam">' +
        Fit.bodyView.svg(Fit.body.voor[ex.deel] ? 'voor' : 'achter', { actief: [ex.deel] }) + '</div><div>' + mediaHtml(ex) +
        '<dl class="feiten">' +
        '<div><dt>Spier</dt><dd>' + Fit.muscles[ex.groep].naam + ' – ' + Fit.muscles[ex.groep].delen[ex.deel] + '</dd></div>' +
        '<div><dt>Soort</dt><dd>' + Fit.movements[ex.beweging] + '</dd></div>' +
        '<div><dt>Helpt ook</dt><dd>' + sec + '</dd></div>' +
        '<div><dt>Materiaal</dt><dd>' + Fit.equipment[ex.materiaal] + '</dd></div>' +
        '<div><dt>Niveau</dt><dd>' + Fit.levels[ex.niveau] + '</dd></div>' +
        '<div><dt>Aanbevolen</dt><dd>' + aanbevolen(ex) + '</dd></div></dl>' +
        '<h3>Uitvoering</h3><ol class="stappen">' + ex.uitvoering.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' +
        '<h3>Veelgemaakte fouten</h3><ul class="fouten">' + ex.fouten.map(function (s) { return '<li>' + icon('x') + s + '</li>'; }).join('') + '</ul>' +
        '<p class="tip">' + icon('info') + '<span><strong>Tip.</strong> ' + ex.tip + '</span></p></div></div>',
      voet: opties.zonderKnop ? '' : '<button type="button" class="knop" data-toevoegen>' + icon('plus') + 'Toevoegen aan planning</button>',
      klaar: function (d, sluit) {
        startMedia(d);
        var k = d.querySelector('[data-toevoegen]');
        if (k) k.onclick = function () { sluit(); kiesDag(id); };
      }
    });
  }

  /* Venster om te kiezen op welke dag een oefening komt */
  function kiesDag(id) {
    var plan = Fit.store.state.plan;
    ui.modal({
      titel: 'Op welke dag?', klas: 'smal',
      html: '<p class="zacht">' + Fit.exerciseById[id].naam + '</p><div class="dagkiezer">' + Fit.days.map(function (d) {
        var dag = plan.dagen[d.id], n = dag.items.length;
        var info = dag.type === 'training' ? (dag.spieren.map(Fit.muscleName).join(', ') || 'Trainingsdag') + ' · ' + n + (n === 1 ? ' oefening' : ' oefeningen') : 'Rustdag, wordt een trainingsdag';
        return '<button type="button" data-dag="' + d.id + '"><b class="dag-ic">' + d.id + '</b><span><strong>' + d.naam + '</strong><small>' + info + '</small></span>' + icon('plus') + '</button>';
      }).join('') + '</div>',
      klaar: function (m, sluit) {
        ui.on(m, 'click', '[data-dag]', function (b) {
          Fit.store.addToDay(b.dataset.dag, id);
          sluit();
          ui.toast(Fit.exerciseById[id].naam + ' staat op ' + Fit.dayName(b.dataset.dag).toLowerCase() + '.', 'Bekijk', function () { ui.sluitAlles(); location.hash = '#/planning'; });
        });
      }
    });
  }

  /* Compacte rij, gebruikt in de spierkaart */
  function rij(ex) {
    return '<li class="ex-rij"><button type="button" class="ex-naam" data-detail="' + ex.id + '"><strong>' + ex.naam + '</strong><small>' +
      Fit.equipment[ex.materiaal] + ' · ' + Fit.levels[ex.niveau] + ' · ' + ex.aanbevolen.sets + ' × ' + ui.reeks(ex.aanbevolen.reps) + '</small></button>' +
      '<button type="button" class="knop klein" data-plan="' + ex.id + '" aria-label="' + ex.naam + ' toevoegen aan planning">' + icon('plus') + '<span>Toevoegen<em> aan planning</em></span></button></li>';
  }

  function filterOpties(lijst, gekozen) {
    return lijst.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === gekozen ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('');
  }

  function normaal(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ’']/g, '').replace(/-/g, ' '); }

  /* Lijst met zoekbalk en filters.
     opties.dag = kies-modus: oefeningen gaan meteen naar die dag */
  function lijst(root, opties) {
    opties = opties || {};
    var dag = opties.dag ? Fit.store.state.plan.dagen[opties.dag] : null;
    var dagSpieren = dag ? dag.spieren.slice() : [];
    /* Op een push-, pull- of legs-dag tonen we meteen alleen de juiste bewegingen */
    var preset = dag ? { Push: 'push', Pull: 'pull', Legs: 'benen' }[Fit.dayKind(dag)] || '' : '';
    var f = { zoek: '', spier: preset ? 'soort-' + preset : dagSpieren.length ? 'dag' : '', materiaal: '', niveau: '' };
    var spierOpties = '<option value="">Alle spieren</option>' +
      (dagSpieren.length ? '<option value="dag"' + (preset ? '' : ' selected') + '>Spieren van deze dag</option>' : '') +
      '<optgroup label="Soort training">' + Object.keys(Fit.movements).map(function (k) { return '<option value="soort-' + k + '"' + (preset === k ? ' selected' : '') + '>' + Fit.movements[k] + '</option>'; }).join('') + '</optgroup>' +
      Object.keys(Fit.muscles).map(function (g) {
        var m = Fit.muscles[g], delen = Object.keys(m.delen);
        return '<optgroup label="' + m.naam + '"><option value="' + g + '">' + m.naam + (delen.length > 1 ? ' (alles)' : '') + '</option>' +
          (delen.length > 1 ? delen.map(function (d) { return '<option value="' + d + '">' + Fit.muscleName(d) + '</option>'; }).join('') : '') + '</optgroup>';
      }).join('');

    root.innerHTML = '<div class="filters"><label class="zoek">' + icon('zoek') + '<input type="search" data-filter="zoek" placeholder="Zoek op naam of spier" aria-label="Zoek een oefening" autocomplete="off"></label>' +
      '<select data-filter="spier" aria-label="Filter op spier">' + spierOpties + '</select>' +
      '<select data-filter="materiaal" aria-label="Filter op materiaal">' + filterOpties([['', 'Alle materiaal']].concat(Object.keys(Fit.equipment).map(function (k) { return [k, Fit.equipment[k]]; })), '') + '</select>' +
      '<select data-filter="niveau" aria-label="Filter op niveau">' + filterOpties([['', 'Alle niveaus'], ['1', 'Beginner'], ['2', 'Gemiddeld'], ['3', 'Gevorderd']], '') + '</select></div>' +
      '<p class="teller" role="status"></p><div class="ex-grid"></div>';

    function teken() {
      var woorden = normaal(f.zoek).split(/\s+/).filter(Boolean);
      var res = Fit.exercises.filter(function (ex) {
        if (f.spier.indexOf('soort-') === 0) { if (ex.beweging !== f.spier.slice(6)) return false; }
        else if (f.spier === 'dag' ? dagSpieren.indexOf(ex.groep) < 0 : f.spier && ex.groep !== f.spier && ex.deel !== f.spier) return false;
        if (f.materiaal && ex.materiaal !== f.materiaal) return false;
        if (f.niveau && String(ex.niveau) !== f.niveau) return false;
        var tekst = normaal(ex.naam + ' ' + Fit.muscles[ex.groep].naam + ' ' + Fit.muscleName(ex.deel) + ' ' + Fit.equipment[ex.materiaal] + ' ' + Fit.movements[ex.beweging]);
        return woorden.every(function (w) { return tekst.indexOf(w) > -1; });
      });
      root.querySelector('.teller').textContent = res.length === 1 ? '1 oefening' : res.length + ' oefeningen';
      root.querySelector('.ex-grid').innerHTML = res.length ? res.map(function (ex) {
        return '<article class="ex-kaart"><button type="button" class="ex-open" data-detail="' + ex.id + '">' + miniatuur(ex) +
          '<span><strong>' + ex.naam + '</strong><small>' + Fit.muscleName(ex.deel) + '</small></span></button>' +
          '<div class="ex-onder"><span class="tag vol">' + Fit.movementShort[ex.beweging] + '</span><span class="tag">' + Fit.equipment[ex.materiaal] + '</span><span class="tag">' + Fit.levels[ex.niveau] + '</span>' +
          (opties.dag ? '<button type="button" class="knop klein" data-kies="' + ex.id + '">' + icon('plus') + 'Kies</button>'
            : '<button type="button" class="knop-icoon accent" data-plan="' + ex.id + '" aria-label="' + ex.naam + ' toevoegen aan planning">' + icon('plus') + '</button>') +
          '</div></article>';
      }).join('') : ui.leeg('zoek', 'Niets gevonden', 'Pas je zoekwoord of filters aan.', '<button type="button" class="knop stil" data-wis>Filters wissen</button>');
    }

    root.addEventListener('input', function (e) {
      var k = e.target.dataset.filter;
      if (k) { f[k] = e.target.value; teken(); }
    });
    ui.on(root, 'click', '[data-wis]', function () {
      f = { zoek: '', spier: '', materiaal: '', niveau: '' };
      root.querySelectorAll('[data-filter]').forEach(function (x) { x.value = ''; });
      teken();
    });
    ui.on(root, 'click', '[data-detail]', function (b) { detail(b.dataset.detail, { zonderKnop: !!opties.dag }); });
    ui.on(root, 'click', '[data-plan]', function (b) { kiesDag(b.dataset.plan); });
    ui.on(root, 'click', '[data-kies]', function (b) {
      Fit.store.addToDay(opties.dag, b.dataset.kies);
      b.classList.add('gekozen');
      b.innerHTML = icon('check') + 'Toegevoegd';
      setTimeout(function () { b.classList.remove('gekozen'); b.innerHTML = icon('plus') + 'Kies'; }, 1200);
      if (opties.bijKeuze) opties.bijKeuze();
    });
    teken();
  }

  return { detail: detail, kiesDag: kiesDag, rij: rij, lijst: lijst, aanbevolen: aanbevolen };
})();

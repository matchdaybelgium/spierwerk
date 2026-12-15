/* APP – navigatie tussen pagina's, thema en opstarten. */
(function () {
  var ui = Fit.ui, store = Fit.store, icon = ui.icon;
  var VOLGORDE = ['home', 'planning', 'auto', 'spierkaart', 'oefeningen', 'voeding', 'voortgang'];
  var ONDERAAN = ['home', 'planning', 'spierkaart', 'voortgang'];   // vaste knoppen op gsm, de rest zit onder "Meer"
  var main = document.getElementById('main');

  function huidige() {
    var id = location.hash.replace(/^#\/?/, '').split('?')[0];
    return Fit.pages[id] ? id : 'home';
  }

  function link(id, kort) {
    var p = Fit.pages[id];
    return '<a href="#/' + id + '" data-nav="' + id + '">' + icon(p.icoon) + '<span>' + (kort && p.kort ? p.kort : kort && id === 'planning' ? 'Planning' : p.titel) + '</span></a>';
  }

  function tekenNav() {
    document.getElementById('zijbalk-links').innerHTML = VOLGORDE.map(function (id) { return link(id); }).join('');
    document.getElementById('onderbalk').innerHTML = ONDERAAN.map(function (id) { return link(id, true); }).join('') +
      '<button type="button" data-meer>' + icon('meer') + '<span>Meer</span></button>';
  }

  function teken(nieuwePagina) {
    var id = huidige(), p = Fit.pages[id], el = document.createElement('div');
    el.className = 'pagina pagina-' + id + (nieuwePagina ? ' in' : '');
    main.innerHTML = '';
    main.appendChild(el);
    p.render(el);
    document.title = (id === 'home' ? '' : p.titel + ' · ') + 'Spierwerk';
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      if (a.dataset.nav === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.querySelector('[data-meer]').classList.toggle('aan', ONDERAAN.indexOf(id) < 0);
  }

  function zetThema() {
    var licht = store.state.thema === 'licht';
    document.documentElement.dataset.thema = licht ? 'licht' : 'donker';
    document.querySelector('meta[name="theme-color"]').content = licht ? '#f3f4f6' : '#101215';
    document.querySelectorAll('[data-thema-knop]').forEach(function (b) {
      b.innerHTML = icon(licht ? 'maan' : 'sun') + '<span>' + (licht ? 'Donker thema' : 'Licht thema') + '</span>';
      b.setAttribute('aria-label', licht ? 'Donker thema gebruiken' : 'Licht thema gebruiken');
    });
  }

  Fit.app = {
    refresh: function () {
      var y = window.scrollY;
      zetThema();
      teken(false);
      Fit.timer.teken();
      window.scrollTo(0, y);
    }
  };

  document.getElementById('sprite').innerHTML = Fit.bodyView.sprite();
  tekenNav();
  zetThema();
  Fit.timer.init();

  ui.on(document.body, 'click', '[data-thema-knop]', function () {
    store.state.thema = store.state.thema === 'licht' ? 'donker' : 'licht';
    store.save();
    zetThema();
  });
  ui.on(document.body, 'click', '[data-meer]', function () {
    ui.modal({
      titel: 'Meer', klas: 'smal', html: '<nav class="meer-menu">' + VOLGORDE.filter(function (id) { return ONDERAAN.indexOf(id) < 0; }).map(function (id) { return link(id); }).join('') + '</nav>',
      klaar: function (m, sluit) { ui.on(m, 'click', 'a', sluit); }
    });
  });
  window.addEventListener('hashchange', function () {
    ui.sluitAlles();
    teken(true);
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  });
  teken(true);
})();

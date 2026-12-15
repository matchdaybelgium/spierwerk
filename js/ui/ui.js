/* UI – iconen, vensters, meldingen en kleine hulpfuncties. */
window.Fit = window.Fit || {};
Fit.pages = {};

Fit.ui = (function () {
  var ICONEN = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
    kalender: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    wand: '<path d="M4 20L15 9M13 7l4 4"/><path d="M18 2v4M16 4h4M7 3v3M5.5 4.5h3M20 13v3M18.5 14.5h3"/>',
    lichaam: '<circle cx="12" cy="4.5" r="2.5"/><path d="M5 9c4 1.5 10 1.5 14 0M9.5 10v5L8 22M14.500 10v5L16 22M9.500 15h5"/>',
    boek: '<path d="M4 5.5A2.500 2.500 0 016.500 3H20v15H6.500A2.500 2.500 0 004 20.500z"/><path d="M4 20.500A2.500 2.500 0 006.500 21H20v-3M8 7.500h8"/>',
    voeding: '<path d="M7 3v7a3 3 0 006 0V3M10 3v18"/><path d="M18 21v-7h-2V8c0-3 1-5 2-5z"/>',
    grafiek: '<path d="M4 4v16h16"/><path d="M8 15l3.500-4 3 2.500L20 7"/>',
    meer: '<circle cx="5" cy="12" r="1.500"/><circle cx="12" cy="12" r="1.500"/><circle cx="19" cy="12" r="1.500"/>',
    dumbbell: '<path d="M8 12h8"/><rect x="5" y="7" width="3" height="10" rx="1.200"/><rect x="16" y="7" width="3" height="10" rx="1.200"/><path d="M2.500 10v4M21.500 10v4"/>',
    barbell: '<path d="M1.500 12h21"/><rect x="4" y="6" width="2.600" height="12" rx="1"/><rect x="7.400" y="8" width="2" height="8" rx="1"/><rect x="17.400" y="6" width="2.600" height="12" rx="1"/><rect x="14.600" y="8" width="2" height="8" rx="1"/>',
    maan: '<path d="M20 14.500A8.500 8.500 0 119.500 4a7 7 0 0010.500 10.500z"/>',
    moon: '<path d="M20 14.500A8.500 8.500 0 119.500 4a7 7 0 0010.500 10.500z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M19 5l-1.700 1.700M6.700 17.300L5 19"/>',
    sunrise: '<path d="M3 18h18M6 14.500a6 6 0 0112 0M12 3v4M9.500 5L12 2.700 14.500 5M3.500 12l1.500 1M20.500 12l-1.500 1M8 21.500h8"/>',
    trend: '<path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
    flame: '<path d="M12 3c1 4 6 5.500 6 11a6 6 0 01-12 0c0-2.500 1.200-4 2.500-5 .3 1.800 1 2.700 2 3C10 9 10.500 6 12 3z"/>',
    heart: '<path d="M12 20S3.500 15 3.500 8.800A4.600 4.600 0 0112 6.500a4.600 4.600 0 018.500 2.300C20.500 15 12 20 12 20z"/><path d="M7 11.500h2.500l1.300-2.500 2 4.500 1.200-2H17"/>',
    level1: '<rect x="4" y="14" width="4" height="6" rx="1" fill="currentColor"/><rect x="10" y="9" width="4" height="11" rx="1"/><rect x="16" y="4" width="4" height="16" rx="1"/>',
    level2: '<rect x="4" y="14" width="4" height="6" rx="1" fill="currentColor"/><rect x="10" y="9" width="4" height="11" rx="1" fill="currentColor"/><rect x="16" y="4" width="4" height="16" rx="1"/>',
    level3: '<rect x="4" y="14" width="4" height="6" rx="1" fill="currentColor"/><rect x="10" y="9" width="4" height="11" rx="1" fill="currentColor"/><rect x="16" y="4" width="4" height="16" rx="1" fill="currentColor"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', min: '<path d="M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
    vuilbak: '<path d="M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13M10 11v5M14 11v5"/>',
    kopie: '<rect x="8" y="8" width="12" height="12" rx="2.500"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
    greep: '<g fill="currentColor" stroke="none"><circle cx="9" cy="6" r="1.600"/><circle cx="15" cy="6" r="1.600"/><circle cx="9" cy="12" r="1.600"/><circle cx="15" cy="12" r="1.600"/><circle cx="9" cy="18" r="1.600"/><circle cx="15" cy="18" r="1.600"/></g>',
    opslaan: '<path d="M5 3h11l4 4v12a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z"/><path d="M7 3v5h8V3M7 21v-7h10v7"/>',
    print: '<path d="M7 8V3h10v5M7 17H4.500A1.500 1.500 0 013 15.500v-6A1.500 1.500 0 014.500 8h15A1.500 1.500 0 0121 9.500v6a1.500 1.500 0 01-1.500 1.500H17"/><path d="M7 14h10v7H7z"/>',
    map: '<path d="M3 6a2 2 0 012-2h4l2 3h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
    zoek: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>',
    pijl: '<path d="M5 12h14M13 6l6 6-6 6"/>', links: '<path d="M15 5l-7 7 7 7"/>', rechts: '<path d="M9 5l7 7-7 7"/>',
    draai: '<path d="M4 12a8 3.500 0 0116 0c0 1.900-3.600 3.500-8 3.500"/><path d="M14.500 12.500l-3 3 3 3"/>',
    timer: '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.500M9.500 2.500h5M12 2.500V6"/>',
    pauze: '<path d="M8 5v14M16 5v14"/>', speel: '<path d="M7 4.500l12 7.500-12 7.500z"/>',
    beker: '<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H3.500c0 3 1.500 5 4 5M17 6h3.500c0 3-1.500 5-4 5M12 14v4M8 21h8M9.500 18h5"/>',
    weeg: '<rect x="3" y="4" width="18" height="17" rx="4"/><path d="M8 10a5.500 5.500 0 018 0l-2.500 2h-3zM12 11l1-2.500"/>',
    water: '<path d="M12 3s6.500 7 6.500 11.500a6.500 6.500 0 01-13 0C5.500 10 12 3 12 3z"/>',
    appel: '<path d="M12 8c-2-2-7-1.500-7 4 0 4.500 3 8.500 5 8.500 1 0 1.200-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8.500 0-5.500-5-6-7-4z"/><path d="M12 8c0-2.500 1-4 3-5"/>',
    apple: '<path d="M12 8c-2-2-7-1.500-7 4 0 4.500 3 8.500 5 8.500 1 0 1.200-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8.500 0-5.500-5-6-7-4z"/><path d="M12 8c0-2.500 1-4 3-5"/>',
    bolt: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.500v.2"/>',
    potlood: '<path d="M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19z"/>',
    kar: '<path d="M2.500 4H5l2.500 11h10L20 7.500H6"/><circle cx="9" cy="19" r="1.600"/><circle cx="16.500" cy="19" r="1.600"/>',
    opnieuw: '<path d="M4.500 12a7.500 7.500 0 0113-5L20 9.500M20 4v5.500h-5.500"/><path d="M19.500 12a7.500 7.500 0 01-13 5L4 14.500M4 20v-5.500h5.500"/>'
  };

  function icon(naam, klas) {
    return '<svg class="ic ' + (klas || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONEN[naam] || '') + '</svg>';
  }

  function esc(s) {
    return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function nl(n, dec) { return Number(n).toLocaleString('nl-BE', { maximumFractionDigits: dec === undefined ? 1 : dec }); }
  /* Leest een getal in; een komma als decimaalteken mag ook */
  function getal(tekst) {
    var s = String(tekst).trim().replace(',', '.');
    return s === '' || isNaN(s) ? NaN : Number(s);
  }
  function reeks(reps) { return String(reps).replace(/(\d)\s*-\s*(\d)/g, '$1–$2'); }

  /* Luister naar events op elementen die pas later getekend worden */
  function on(root, type, selector, fn) {
    root.addEventListener(type, function (e) {
      var el = e.target.closest && e.target.closest(selector);
      if (el && root.contains(el)) fn(el, e);
    });
  }

  /* Vervangt HTML en zet de focus terug op hetzelfde element (via data-f) */
  function vul(el, html) {
    var actief = document.activeElement, sleutel = actief && el.contains(actief) ? actief.getAttribute('data-f') : null;
    el.innerHTML = html;
    if (sleutel) {
      var terug = el.querySelector('[data-f="' + sleutel + '"]');
      if (terug) terug.focus({ preventScroll: true });
    }
  }

  /* ---- Meldingen ---- */
  var toastTimer;
  function toast(tekst, actie, fn) {
    var el = document.getElementById('toast');
    el.innerHTML = '<span>' + esc(tekst) + '</span>' + (actie ? '<button type="button">' + esc(actie) + '</button>' : '');
    /* Als popover staat de melding ook boven open vensters */
    if (el.showPopover) { try { el.hidePopover(); } catch (e) { /* was al dicht */ } el.showPopover(); }
    el.classList.add('open');
    if (actie) el.querySelector('button').onclick = function () { sluitToast(); fn(); };
    clearTimeout(toastTimer);
    toastTimer = setTimeout(sluitToast, actie ? 6000 : 3000);
  }
  function sluitToast() {
    var el = document.getElementById('toast');
    el.classList.remove('open');
    if (el.hidePopover) { try { el.hidePopover(); } catch (e) { /* was al dicht */ } }
  }

  /* ---- Vensters ---- */
  function modal(opties) {
    var d = document.createElement('dialog');
    d.className = 'modal ' + (opties.klas || '');
    d.setAttribute('aria-label', opties.titel);
    d.innerHTML = '<div class="modal-in"><header class="modal-kop"><h2>' + esc(opties.titel) + '</h2>' +
      '<button type="button" class="knop-icoon" data-sluit aria-label="Sluiten">' + icon('x') + '</button></header>' +
      '<div class="modal-body">' + (opties.html || '') + '</div>' +
      (opties.voet ? '<footer class="modal-voet">' + opties.voet + '</footer>' : '') + '</div>';
    document.body.appendChild(d);
    var weg = false;
    /* Wordt één keer uitgevoerd: via een knop, via Escape of via de browser */
    var sluit = function () {
      if (weg) return;
      weg = true;
      if (d.open) d.close();
      d.remove();
      if (opties.bijSluiten) opties.bijSluiten();
    };
    d.sluit = sluit;
    on(d, 'click', '[data-sluit]', sluit);
    d.addEventListener('mousedown', function (e) { if (e.target === d) sluit(); });
    d.addEventListener('close', function (e) { if (e.target === d) sluit(); });

    d.showModal();
    if (opties.klaar) opties.klaar(d, sluit);
    return { el: d, sluit: sluit };
  }

  function bevestig(titel, tekst, knop, fn) {
    modal({
      titel: titel, klas: 'smal', html: '<p>' + esc(tekst) + '</p>',
      voet: '<button type="button" class="knop stil" data-sluit>Annuleren</button><button type="button" class="knop" data-ja>' + esc(knop) + '</button>',
      klaar: function (d, sluit) { d.querySelector('[data-ja]').onclick = function () { sluit(); fn(); }; }
    });
  }

  function sluitAlles() {
    Array.prototype.forEach.call(document.querySelectorAll('dialog[open]'), function (d) { if (d.sluit) d.sluit(); });
  }

  function leeg(icoon, titel, tekst, actie) {
    return '<div class="leeg">' + icon(icoon) + '<h3>' + titel + '</h3><p>' + tekst + '</p>' + (actie || '') + '</div>';
  }

  return { icon: icon, esc: esc, nl: nl, getal: getal, reeks: reeks, on: on, vul: vul, toast: toast, modal: modal, bevestig: bevestig, sluitAlles: sluitAlles, leeg: leeg };
})();

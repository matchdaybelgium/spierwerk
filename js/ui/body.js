/* UI – tekening van het lichaam en de icoontjes per spiergroep. */
window.Fit = window.Fit || {};

Fit.bodyView = (function () {
  var SPIEGEL = 'translate(400 0) scale(-1 1)';

  function dubbel(d, klas) {
    return '<path class="' + klas + '" d="' + d + '"/><path class="' + klas + '" d="' + d + '" transform="' + SPIEGEL + '"/>';
  }

  /* kant = 'voor' of 'achter'
     opties.actief = lijst van spierdelen of groepen die gekleurd zijn
     opties.klikbaar = elke spier wordt een knop */
  function svg(kant, opties) {
    opties = opties || {};
    var actief = opties.actief || [], b = Fit.body, delen = b[kant];
    var naam = kant === 'voor' ? 'Voorkant' : 'Achterkant';
    var html = '<svg class="lichaam" viewBox="55 8 290 750" ' + (opties.klikbaar ? 'role="group" aria-label="' + naam + ' van het lichaam"' : 'aria-hidden="true"') + '>';
    html += dubbel(b.omtrek, 'huid');
    html += b.details[kant].map(function (d) { return dubbel(d, 'detail'); }).join('');
    Object.keys(delen).forEach(function (deel) {
      var groep = Fit.partToGroup[deel];
      var aan = actief.indexOf(deel) > -1 || actief.indexOf(groep) > -1;
      html += '<g class="spier' + (aan ? ' aan' : '') + '" data-deel="' + deel + '" data-groep="' + groep + '"' +
        (opties.klikbaar ? ' role="button" tabindex="0" aria-pressed="' + aan + '" aria-label="' + Fit.muscleName(deel) + '"' : '') + '>' +
        dubbel(delen[deel], '') + '</g>';
    });
    html += dubbel(b.haar[kant], 'haar');
    return html + '</svg>';
  }

  /* Eén verborgen sprite met uitsnedes; icoontjes verwijzen ernaar met <use> */
  function sprite() {
    var html = '<svg width="0" height="0" class="sprite" aria-hidden="true">';
    Object.keys(Fit.body.iconen).forEach(function (groep) {
      var kant = Fit.body.iconen[groep][0], delen = Fit.body[kant];
      html += '<symbol id="spier-' + groep + '" viewBox="' + Fit.body.iconen[groep][1] + '">' + dubbel(Fit.body.omtrek, 'm-huid');
      Object.keys(delen).forEach(function (d) { html += dubbel(delen[d], Fit.partToGroup[d] === groep ? 'm-aan' : 'm-uit'); });
      html += '</symbol>';
    });
    return html + '</svg>';
  }
  function icoon(groep) { return '<svg class="spier-ic" aria-hidden="true"><use href="#spier-' + groep + '"/></svg>'; }

  return { svg: svg, sprite: sprite, icoon: icoon };
})();

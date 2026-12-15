/* DATA – spiergroepen, spierdelen en de tekening van het lichaam.
   Elke spiergroep heeft delen; elke oefening hoort bij precies één deel. */
window.Fit = window.Fit || {};

Fit.muscles = {
  borst: {
    naam: 'Borst',
    info: 'Alle duwbewegingen voor je lichaam: bankdrukken, push-ups en flyes.',
    delen: { bovenborst: 'Bovenborst', middenborst: 'Middenborst', onderborst: 'Onderborst' }
  },
  schouders: {
    naam: 'Schouders',
    info: 'Drie koppen die je arm naar voren, opzij en naar achteren heffen.',
    delen: { 'schouder-voor': 'Voorkant', 'schouder-zij': 'Zijkant', 'schouder-achter': 'Achterkant' }
  },
  rug: {
    naam: 'Rug',
    info: 'Trekbewegingen. Verticaal trekken geeft breedte, horizontaal trekken geeft dikte.',
    delen: { lats: 'Lats (breedte)', 'rug-midden': 'Midden van de rug (dikte)', trapezius: 'Trapezius', onderrug: 'Onderrug' }
  },
  biceps: {
    naam: 'Biceps',
    info: 'Buigt je elleboog en draait je onderarm.',
    delen: { 'biceps-lang': 'Lange kop', 'biceps-kort': 'Korte kop', brachialis: 'Brachialis' }
  },
  triceps: {
    naam: 'Triceps',
    info: 'Strekt je elleboog. De triceps vormt het grootste deel van je bovenarm.',
    delen: { 'triceps-lang': 'Lange kop', 'triceps-lateraal': 'Laterale kop', 'triceps-mediaal': 'Mediale kop' }
  },
  onderarmen: {
    naam: 'Onderarmen',
    info: 'Zorgen voor een sterke grip en stabiele polsen.',
    delen: { onderarm: 'Onderarmen' }
  },
  buik: {
    naam: 'Buik',
    info: 'Houdt je romp stabiel bij bijna elke oefening.',
    delen: { bovenbuik: 'Bovenbuik', onderbuik: 'Onderbuik', 'buik-schuin': 'Schuine buikspieren' }
  },
  bilspieren: {
    naam: 'Bilspieren',
    info: 'Strekken je heup en houden je bekken stabiel.',
    delen: { 'gluteus-maximus': 'Gluteus maximus', 'gluteus-medius': 'Gluteus medius' }
  },
  benen: {
    naam: 'Benen',
    info: 'De grootste spieren van je lichaam: hier verbruik je de meeste energie.',
    delen: { quadriceps: 'Quadriceps', hamstrings: 'Hamstrings', adductoren: 'Adductoren', kuiten: 'Kuiten' }
  }
};

/* Snel opzoeken: deel -> groep en id -> naam */
Fit.partToGroup = {};
Object.keys(Fit.muscles).forEach(function (g) {
  Object.keys(Fit.muscles[g].delen).forEach(function (p) { Fit.partToGroup[p] = g; });
});
Fit.groupOf = function (id) { return Fit.muscles[id] ? id : Fit.partToGroup[id]; };
Fit.muscleName = function (id) {
  if (Fit.muscles[id]) return Fit.muscles[id].naam;
  var g = Fit.partToGroup[id];
  if (!g) return id;
  var deel = Fit.muscles[g].delen[id];
  if (g === 'schouders') return 'Schouder ' + deel.toLowerCase();
  if (g === 'biceps' && id !== 'brachialis') return 'Biceps ' + deel.toLowerCase();
  if (g === 'triceps') return 'Triceps ' + deel.toLowerCase();
  return deel;
};

/* Gewrichten en zones voor de blessurevraag */
Fit.joints = {
  knie: 'Knie', onderrug: 'Onderrug', schouder: 'Schouder', elleboog: 'Elleboog',
  pols: 'Pols', heup: 'Heup', nek: 'Nek', enkel: 'Enkel'
};

/* Tekening. Alleen de rechterhelft is getekend (x van 200 tot 340);
   de linkerhelft is een spiegelbeeld rond x = 200. */
Fit.body = {
  omtrek: 'M200,20 C226,20 235,42 233,66 C232,88 220,106 213,113 L214,132 C217,143 236,148 256,152 C284,155 298,174 299,200 C306,220 312,242 312,264 C320,290 325,318 327,350 L329,376 C337,390 340,408 336,428 C332,441 321,441 318,428 C314,414 311,398 312,381 C305,352 293,320 286,291 C280,268 275,246 270,226 C268,250 262,275 254,300 C251,320 256,340 264,362 C274,396 277,440 271,490 C267,520 262,540 260,560 C269,590 271,622 263,655 C257,685 253,700 253,716 C262,730 269,738 267,746 C262,751 238,751 232,748 C230,736 232,724 232,712 C228,680 219,640 221,600 C222,580 222,570 221,556 C216,510 208,450 202,404 L200,402 Z',
  haar: {
    voor: 'M200,16 C229,16 239,38 235,62 C232,52 226,44 218,42 C210,40 204,40 200,40 Z',
    achter: 'M200,16 C229,16 239,40 235,66 C233,84 224,98 212,102 L200,104 Z'
  },
  /* Lijnen en kleine details die niet klikbaar zijn */
  details: {
    voor: ['M203,160 C222,154 244,155 262,160', 'M231,556 C234,546 250,546 253,556 C254,568 248,574 242,574 C236,574 230,568 231,556 Z',
      'M209,64 C212,62 217,62 220,64', 'M202,90 C206,91 209,90 211,88', 'M321,398 L323,424 M327,398 L329,424'],
    achter: ['M231,552 C238,558 248,558 256,552', 'M321,398 L323,424 M327,398 L329,424', 'M238,728 C242,732 246,732 250,728']
  },
  voor: {
    trapezius: 'M215,133 C219,144 236,149 251,152 C240,156 230,158 221,157 C216,150 213,142 215,133 Z',
    bovenborst: 'M203,167 C222,159 246,158 262,165 C259,174 254,181 249,184 C234,180 218,182 203,188 Z',
    middenborst: 'M203,191 C218,185 234,183 249,187 C256,183 261,177 264,171 C270,184 270,198 266,208 C246,212 222,212 203,211 Z',
    onderborst: 'M203,214 C222,215 246,215 264,211 C258,228 240,238 222,236 C212,235 205,231 203,226 Z',
    'schouder-voor': 'M265,163 C273,158 280,160 284,166 C288,180 286,198 278,212 C275,217 272,216 271,212 C273,196 271,180 265,163 Z',
    'schouder-zij': 'M281,158 C292,164 297,180 298,200 C301,212 300,224 296,230 C289,226 285,220 282,213 C289,198 290,180 287,166 C286,162 284,160 281,158 Z',
    'biceps-kort': 'M274,220 C280,217 284,219 286,224 C290,240 292,258 293,276 C288,279 286,274 285,268 C280,252 275,236 274,220 Z',
    'biceps-lang': 'M288,222 C293,229 298,234 301,242 C304,256 303,269 299,279 L296,277 C295,258 292,240 288,222 Z',
    brachialis: 'M303,238 C309,250 311,264 311,276 C309,287 303,289 299,284 C304,272 306,256 303,238 Z',
    onderarm: 'M289,285 C294,290 305,295 313,284 C319,304 323,328 325,352 L327,374 L314,378 C308,352 298,320 289,285 Z',
    bovenbuik: 'M202,237 C210,240 220,241 227,240 L228,261 L202,261 Z M202,265 L228,265 L227,287 C219,290 210,290 202,289 Z',
    onderbuik: 'M202,293 C210,294 219,294 227,291 L227,312 C219,315 210,315 202,315 Z M202,319 C210,319 219,319 227,316 C229,330 233,342 238,351 C226,367 212,385 202,393 Z',
    'buik-schuin': 'M231,240 C244,240 256,232 265,221 C264,250 258,278 251,301 C249,317 251,333 256,347 C244,341 234,331 230,317 Z',
    quadriceps: 'M247,366 C258,390 262,440 254,490 C250,510 244,520 240,524 C234,500 230,460 234,430 C238,410 237,390 233,379 Z M251,361 L262,364 C273,396 275,440 269,488 C266,510 261,528 254,538 C250,532 248,525 247,518 C262,480 266,420 251,361 Z M230,452 C230,480 234,506 238,529 C236,541 230,545 226,541 C221,524 221,500 224,484 C227,470 229,460 230,452 Z',
    adductoren: 'M205,404 C214,398 222,391 229,384 C234,410 232,440 224,480 C217,456 210,428 205,404 Z',
    kuiten: 'M257,577 C267,596 269,626 261,656 C258,672 255,684 252,697 C248,660 248,612 257,577 Z M227,578 C222,600 222,636 231,674 C237,650 239,610 235,584 C233,577 229,573 227,578 Z'
  },
  achter: {
    trapezius: 'M202,112 L211,118 C213,138 232,148 254,153 C240,164 226,176 218,196 C212,216 206,240 202,256 Z',
    'rug-midden': 'M257,159 C264,176 268,194 268,208 C252,214 232,222 214,236 C218,212 226,186 257,159 Z',
    lats: 'M269,212 C268,244 262,272 254,298 C238,300 222,296 212,284 C208,268 210,252 213,240 C232,226 252,217 269,212 Z',
    onderrug: 'M202,262 L208,252 C207,270 210,286 218,294 C230,302 243,303 252,302 C250,314 251,324 254,336 C240,340 218,344 202,358 Z',
    'schouder-achter': 'M260,157 C272,158 282,160 287,168 C284,184 278,198 271,208 C271,190 267,173 260,157 Z',
    'schouder-zij': 'M290,169 C297,180 299,200 300,212 C300,222 297,228 293,229 C285,223 279,217 275,210 C283,198 288,184 290,169 Z',
    'triceps-lang': 'M273,217 C280,222 286,228 288,234 C292,250 292,264 289,277 C283,272 280,254 273,217 Z',
    'triceps-lateraal': 'M291,233 C296,232 300,230 303,232 C309,246 311,260 311,274 C304,280 297,268 291,233 Z',
    'triceps-mediaal': 'M293,264 C297,276 303,283 310,279 C309,291 298,297 289,290 C290,281 292,272 293,264 Z',
    onderarm: 'M289,295 C297,299 307,297 314,288 C319,306 323,328 325,352 L327,374 L314,378 C308,352 298,324 289,295 Z',
    'gluteus-medius': 'M256,340 C264,352 268,366 270,381 C258,372 238,362 213,355 C226,346 242,342 256,340 Z',
    'gluteus-maximus': 'M203,362 C226,358 254,370 270,386 C275,404 271,420 262,430 C244,440 216,438 204,424 Z',
    hamstrings: 'M208,435 C220,441 230,443 238,442 C240,476 236,516 232,546 C228,552 224,550 223,544 C219,504 213,468 208,435 Z M242,442 C252,441 262,437 270,431 C275,460 271,500 263,536 C261,548 252,552 248,546 C240,512 241,476 242,442 Z',
    kuiten: 'M224,572 C218,600 220,630 230,650 C238,650 241,640 240,620 C240,600 238,584 234,572 C230,566 226,566 224,572 Z M244,572 C243,600 243,630 248,648 C256,652 264,640 267,620 C269,602 264,584 258,572 C252,565 246,566 244,572 Z M232,657 C240,652 246,656 258,654 C254,680 250,696 249,711 L236,711 C236,690 234,672 232,657 Z'
  },
  /* Uitsnede (viewBox) voor de kleine icoontjes per spiergroep */
  iconen: {
    borst: ['voor', '125 125 150 150'], schouders: ['voor', '95 110 210 210'], rug: ['achter', '105 120 190 190'],
    biceps: ['voor', '235 195 95 95'], triceps: ['achter', '235 205 95 95'], onderarmen: ['voor', '255 275 110 110'],
    buik: ['voor', '125 225 150 150'], bilspieren: ['achter', '120 310 160 160'], benen: ['voor', '60 350 280 280']
  }
};

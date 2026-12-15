/* DATA – dagen, doelen, vragenlijst-keuzes, splits en tips voor de automatische planning. */
window.Fit = window.Fit || {};

Fit.days = [
  { id: 'ma', naam: 'Maandag' }, { id: 'di', naam: 'Dinsdag' }, { id: 'wo', naam: 'Woensdag' }, { id: 'do', naam: 'Donderdag' },
  { id: 'vr', naam: 'Vrijdag' }, { id: 'za', naam: 'Zaterdag' }, { id: 'zo', naam: 'Zondag' }
];
Fit.dayName = function (id) { return Fit.days.filter(function (d) { return d.id === id; })[0].naam; };

Fit.goals = {
  aankomen: { naam: 'Aankomen', uitleg: 'Spiermassa opbouwen', icoon: 'trend' },
  afvallen: { naam: 'Afvallen', uitleg: 'Vet verliezen', icoon: 'flame' },
  kracht: { naam: 'Sterker worden', uitleg: 'Zwaarder leren tillen', icoon: 'barbell' },
  fit: { naam: 'Fit blijven', uitleg: 'Gezond en in vorm', icoon: 'heart' }
};
Fit.userLevels = {
  1: { naam: 'Beginner', uitleg: 'Minder dan 6 maanden ervaring', icoon: 'level1' },
  2: { naam: 'Gemiddeld', uitleg: '6 maanden tot 2 jaar ervaring', icoon: 'level2' },
  3: { naam: 'Gevorderd', uitleg: 'Meer dan 2 jaar ervaring', icoon: 'level3' }
};
Fit.moments = {
  ochtend: { naam: '’s Ochtends', uitleg: 'Voor de dag begint', icoon: 'sunrise' },
  middag: { naam: '’s Middags', uitleg: 'Tussen 12 en 17 uur', icoon: 'sun' },
  avond: { naam: '’s Avonds', uitleg: 'Na het werk of na school', icoon: 'moon' }
};
Fit.locations = {
  gym: { naam: 'In de gym', uitleg: 'Alle toestellen en gewichten', icoon: 'barbell' },
  dumbbells: { naam: 'Thuis met dumbbells', uitleg: 'Dumbbells en je lichaamsgewicht', icoon: 'dumbbell' },
  geen: { naam: 'Thuis zonder materiaal', uitleg: 'Alleen je lichaamsgewicht', icoon: 'home' }
};
Fit.activity = {
  zittend: { naam: 'Zittend', uitleg: 'Bureauwerk, weinig wandelen', factor: 1.2 },
  licht: { naam: 'Licht actief', uitleg: 'Regelmatig wandelen of rechtstaan', factor: 1.375 },
  actief: { naam: 'Actief', uitleg: 'Veel beweging op je werk of met de fiets', factor: 1.55 },
  zeer: { naam: 'Zeer actief', uitleg: 'Zwaar lichamelijk werk', factor: 1.725 }
};

/* Aanbevolen dagen per aantal trainingen: zo veel mogelijk rust tussen gelijke spiergroepen */
Fit.bestDays = {
  2: ['ma', 'do'], 3: ['ma', 'wo', 'vr'], 4: ['ma', 'di', 'do', 'vr'],
  5: ['ma', 'di', 'do', 'vr', 'za'], 6: ['ma', 'di', 'wo', 'do', 'vr', 'za']
};

/* Trainingen. Een slot is een spierdeel; "+" betekent: bij voorkeur een samengestelde oefening. */
Fit.sessions = {
  fullA: { naam: 'Full body A', type: 'full', slots: ['quadriceps+', 'middenborst+', 'lats+', 'hamstrings', 'schouder-zij', 'bovenbuik', 'triceps-lateraal', 'biceps-lang', 'kuiten', 'gluteus-medius', 'schouder-achter', 'onderarm'] },
  fullB: { naam: 'Full body B', type: 'full', slots: ['hamstrings+', 'schouder-voor+', 'rug-midden+', 'gluteus-maximus', 'bovenborst', 'buik-schuin', 'biceps-kort', 'triceps-lang', 'kuiten', 'trapezius', 'quadriceps', 'schouder-zij'] },
  fullC: { naam: 'Full body C', type: 'full', slots: ['gluteus-maximus+', 'lats+', 'middenborst+', 'quadriceps', 'schouder-achter', 'onderbuik', 'brachialis', 'triceps-mediaal', 'adductoren', 'onderborst', 'hamstrings', 'onderarm'] },
  upperA: { naam: 'Upper body A', type: 'upper', slots: ['middenborst+', 'rug-midden+', 'schouder-voor+', 'triceps-lateraal', 'biceps-lang', 'lats+', 'schouder-zij', 'bovenborst', 'schouder-achter', 'onderarm', 'triceps-lang', 'brachialis'] },
  upperB: { naam: 'Upper body B', type: 'upper', slots: ['lats+', 'bovenborst+', 'rug-midden+', 'triceps-lang', 'biceps-kort', 'schouder-zij', 'onderborst', 'schouder-achter', 'trapezius', 'brachialis', 'triceps-mediaal', 'onderarm'] },
  lowerA: { naam: 'Lower body A', type: 'lower', slots: ['quadriceps+', 'hamstrings+', 'gluteus-maximus+', 'kuiten', 'bovenbuik', 'quadriceps', 'hamstrings', 'adductoren', 'buik-schuin', 'gluteus-medius', 'kuiten', 'onderbuik'] },
  lowerB: { naam: 'Lower body B', type: 'lower', slots: ['hamstrings+', 'quadriceps+', 'gluteus-maximus', 'onderbuik', 'kuiten', 'gluteus-medius', 'quadriceps', 'adductoren', 'hamstrings', 'buik-schuin', 'bovenbuik', 'kuiten'] },
  pushA: { naam: 'Push A', type: 'push', slots: ['middenborst+', 'schouder-voor+', 'triceps-lateraal', 'bovenborst', 'schouder-zij', 'triceps-lang', 'onderborst', 'schouder-zij', 'middenborst', 'triceps-mediaal', 'schouder-voor', 'bovenborst'] },
  pushB: { naam: 'Push B', type: 'push', slots: ['bovenborst+', 'schouder-voor+', 'triceps-lang', 'middenborst', 'schouder-zij', 'triceps-mediaal', 'onderborst', 'schouder-zij', 'triceps-lateraal', 'middenborst', 'schouder-voor', 'bovenborst'] },
  pullA: { naam: 'Pull A', type: 'pull', slots: ['lats+', 'rug-midden+', 'biceps-lang', 'schouder-achter', 'lats', 'brachialis', 'trapezius', 'biceps-kort', 'onderarm', 'rug-midden', 'schouder-achter', 'onderarm'] },
  pullB: { naam: 'Pull B', type: 'pull', slots: ['rug-midden+', 'lats+', 'biceps-kort', 'schouder-achter', 'trapezius', 'brachialis', 'lats', 'biceps-lang', 'onderarm', 'rug-midden', 'trapezius', 'onderarm'] },
  legsA: { naam: 'Legs A', type: 'lower', slots: null, van: 'lowerA' },
  legsB: { naam: 'Legs B', type: 'lower', slots: null, van: 'lowerB' }
};
/* Voor 2 dagen per week: duwen en trekken blijven apart, de benen zijn verdeeld */
Fit.sessions.pushLegs = { naam: 'Push + legs', type: 'pushLegs', slots: ['middenborst+', 'quadriceps+', 'schouder-voor+', 'triceps-lateraal', 'bovenborst', 'schouder-zij', 'bovenbuik', 'quadriceps', 'triceps-lang', 'kuiten', 'onderborst', 'adductoren'] };
Fit.sessions.pullLegs = { naam: 'Pull + legs', type: 'pullLegs', slots: ['hamstrings+', 'lats+', 'rug-midden+', 'biceps-lang', 'schouder-achter', 'gluteus-maximus', 'onderbuik', 'brachialis', 'hamstrings', 'trapezius', 'gluteus-medius', 'onderarm'] };
Fit.sessions.legsA.slots = Fit.sessions.lowerA.slots;
Fit.sessions.legsB.slots = Fit.sessions.lowerB.slots;

/* Strikt gescheiden: op een push-dag staat nooit een trekoefening en omgekeerd */
Fit.splitsPpl = {
  2: { naam: 'Push + legs / pull + legs', uitleg: 'Duwen en trekken staan apart. Je benen zijn verdeeld over de twee dagen.', dagen: ['pushLegs', 'pullLegs'] },
  3: { naam: 'Push / pull / legs', uitleg: 'Eén dag duwen, één dag trekken en één dag benen.', dagen: ['pushA', 'pullA', 'legsA'] },
  4: { naam: 'Push / legs / pull / legs', uitleg: 'Duwen en trekken elk op een eigen dag, met twee keer benen ertussen.', dagen: ['pushA', 'legsA', 'pullA', 'legsB'] },
  5: { naam: 'Push / pull / legs + push / pull', uitleg: 'Duwen en trekken twee keer per week, benen één keer.', dagen: ['pushA', 'pullA', 'legsA', 'pushB', 'pullB'] },
  6: { naam: '2x push / pull / legs', uitleg: 'Duwen, trekken en benen: elk twee keer per week met andere oefeningen.', dagen: ['pushA', 'pullA', 'legsA', 'pushB', 'pullB', 'legsB'] }
};
Fit.splitChoices = {
  ppl: { naam: 'Push en pull apart', uitleg: 'Duwen, trekken en benen elk op een eigen dag', icoon: 'barbell' },
  slim: { naam: 'Gemengd', uitleg: 'Full body of upper/lower: duwen en trekken op dezelfde dag', icoon: 'lichaam' }
};
/* Welke bewegingen mogen er op een trainingstype? Types die hier niet staan, mogen alles. */
Fit.typeMovements = {
  push: ['push', 'buik'], pull: ['pull', 'buik'], lower: ['benen', 'buik'],
  pushLegs: ['push', 'benen', 'buik'], pullLegs: ['pull', 'benen', 'buik']
};

Fit.splits = {
  2: { naam: 'Full body', uitleg: 'Je traint je hele lichaam in elke training. Ideaal bij 2 trainingen per week.', dagen: ['fullA', 'fullB'] },
  3: { naam: 'Full body', uitleg: 'Drie keer per week je hele lichaam, telkens met andere oefeningen.', dagen: ['fullA', 'fullB', 'fullC'] },
  4: { naam: 'Upper / lower', uitleg: 'Je wisselt bovenlichaam en onderlichaam af. Elke spier traint twee keer per week.', dagen: ['upperA', 'lowerA', 'upperB', 'lowerB'] },
  5: { naam: 'Upper / lower + push / pull / legs', uitleg: 'Twee brede trainingen en daarna drie gerichte trainingen.', dagen: ['upperA', 'lowerA', 'pushB', 'pullB', 'legsB'] },
  6: { naam: '2x push / pull / legs', uitleg: 'Duwen, trekken en benen: elk twee keer per week met andere oefeningen.', dagen: ['pushA', 'pullA', 'legsA', 'pushB', 'pullB', 'legsB'] }
};

/* Welke spiergroepen passen bij een trainingstype (voor extra aandacht en om aan te vullen) */
Fit.typeGroups = {
  full: ['borst', 'rug', 'benen', 'schouders', 'bilspieren', 'biceps', 'triceps', 'buik', 'onderarmen'],
  upper: ['borst', 'rug', 'schouders', 'biceps', 'triceps', 'onderarmen'],
  lower: ['benen', 'bilspieren', 'buik'],
  push: ['borst', 'schouders', 'triceps'],
  pull: ['rug', 'biceps', 'onderarmen', 'schouders'],
  pushLegs: ['borst', 'schouders', 'triceps', 'benen', 'buik'],
  pullLegs: ['rug', 'biceps', 'benen', 'bilspieren', 'onderarmen', 'schouders', 'buik']
};

/* Sets, herhalingen en rust (seconden) per doel.
   hoofd = zware samengestelde oefening, basis = andere oefeningen. Sets per niveau 1, 2, 3. */
Fit.schemes = {
  aankomen: { hoofd: { sets: [3, 4, 4], reps: '8-12', rust: 90, werk: 40 }, basis: { sets: [3, 3, 4], reps: '8-12', rust: 60, werk: 40 } },
  afvallen: { hoofd: { sets: [3, 3, 4], reps: '10-12', rust: 60, werk: 40 }, basis: { sets: [3, 3, 3], reps: '12-15', rust: 45, werk: 45 } },
  kracht: { hoofd: { sets: [4, 4, 5], reps: '3-6', rust: 150, werk: 25 }, basis: { sets: [3, 3, 3], reps: '6-8', rust: 90, werk: 30 } },
  fit: { hoofd: { sets: [3, 3, 3], reps: '8-12', rust: 75, werk: 40 }, basis: { sets: [2, 3, 3], reps: '10-15', rust: 60, werk: 40 } }
};
Fit.maxMainLifts = { 30: 1, 45: 2, 60: 3, 90: 4 };

Fit.momentTips = {
  ochtend: [
    'Eet 30 tot 60 minuten vooraf iets licht, zoals een banaan of een boterham met honing.',
    'Geen honger? Train dan nuchter op een rustig tempo en ontbijt meteen erna.',
    'Warm 5 minuten langer op: je lichaam is ’s ochtends nog stijf.',
    'Leg je kleren en je drinkfles de avond ervoor klaar.'
  ],
  middag: [
    'Eet je lunch 2 tot 3 uur voor je training, met rijst, pasta of brood en een eiwitbron.',
    'Neem 30 tot 45 minuten vooraf een stuk fruit als je weer honger krijgt.',
    'In de namiddag ben je vaak het sterkst: plan hier je zwaarste oefeningen.',
    'Drink tussen je lunch en je training minstens een halve liter water.'
  ],
  avond: [
    'Neem 1 tot 2 uur vooraf een snack met koolhydraten en wat eiwit, zoals een boterham met beleg of fruit met yoghurt.',
    'Eet na je training een gewone maaltijd met eiwit en groenten. Je hoeft koolhydraten ’s avonds niet te schrappen.',
    'Vermijd koffie en pre-workout met cafeïne in de 6 uur voor je slaapt.',
    'Sluit af met 5 minuten rustig wandelen of stretchen, zodat je beter in slaap valt.'
  ]
};

Fit.generalTips = {
  aankomen: 'Kies een gewicht waarmee je aan het einde van elke set nog 1 à 2 herhalingen zou kunnen doen. Haal je overal 12 herhalingen? Verhoog dan het gewicht.',
  afvallen: 'Houd de rusttijden kort en blijf zo zwaar mogelijk trainen. Wandel daarnaast elke dag, bijvoorbeeld 8 000 stappen.',
  kracht: 'Bouw voor je eerste oefening op met 2 à 3 lichtere sets. Haal je in alle sets 6 herhalingen? Voeg dan 2,5 kg toe.',
  fit: 'Regelmaat is belangrijker dan intensiteit. Kies een gewicht dat vlot beweegt en verhoog rustig.'
};

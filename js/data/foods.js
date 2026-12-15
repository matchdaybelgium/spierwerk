/* DATA – voedingsmiddelen, maaltijden en lijsten.
   Waarden zijn gemiddelden per 100 g. Rijst, pasta, quinoa en couscous: droog gewogen. */
window.Fit = window.Fit || {};

Fit.dietLabels = { alles: 'Ik eet alles', vegetarisch: 'Vegetarisch', halal: 'Halal', lactosevrij: 'Lactosevrij' };

Fit.shopCategories = {
  groente: 'Groenten en fruit', vlees: 'Vlees, vis en vervangers', zuivel: 'Zuivel, eieren en plantaardig',
  brood: 'Brood en granen', droog: 'Droge voeding en conserven', kast: 'Voorraadkast'
};

/* id: [naam, kcal, eiwit, koolhydraten, vet, kenmerken, winkelafdeling, stuk?, verpakking?]
   stuk = [gram, enkelvoud, meervoud]   verpakking = [gram, enkelvoud, meervoud] */
Fit.foodSource = {
  havermout: ['Havermout', 372, 13.5, 59, 7, 'gluten', 'brood', null, [500, 'pak', 'pakken']],
  havermoutgv: ['Glutenvrije havermout', 372, 13.5, 59, 7, '', 'brood', null, [500, 'pak', 'pakken']],
  brood: ['Volkorenbrood', 240, 9.5, 41, 2.5, 'gluten', 'brood', [35, 'snee', 'sneetjes'], [800, 'brood', 'broden']],
  broodgv: ['Glutenvrij brood', 250, 5, 45, 5, '', 'brood', [35, 'snee', 'sneetjes'], [400, 'brood', 'broden']],
  wrap: ['Volkoren wraps', 300, 8.5, 48, 7, 'gluten', 'brood', [60, 'wrap', 'wraps'], [360, 'pak', 'pakken']],
  wrapgv: ['Maïstortilla’s', 290, 6, 53, 5, '', 'brood', [40, 'tortilla', 'tortilla’s'], [320, 'pak', 'pakken']],
  rijstwafel: ['Rijstwafels', 385, 8, 81, 3, '', 'brood', [8, 'wafel', 'wafels'], [130, 'pak', 'pakken']],
  rijst: ['Volkorenrijst', 355, 7.5, 75, 2.5, '', 'droog', null, [1000, 'pak', 'pakken']],
  pasta: ['Volkorenpasta', 350, 13, 64, 2.5, 'gluten', 'droog', null, [500, 'pak', 'pakken']],
  pastagv: ['Glutenvrije pasta', 355, 7, 78, 1.5, '', 'droog', null, [500, 'pak', 'pakken']],
  quinoa: ['Quinoa', 368, 14, 64, 6, '', 'droog', null, [400, 'pak', 'pakken']],
  aardappel: ['Aardappelen', 80, 2, 17, 0.1, '', 'groente', null, null],
  zoeteaardappel: ['Zoete aardappelen', 86, 1.6, 20, 0.1, '', 'groente', null, null],

  kip: ['Kipfilet', 110, 23, 0, 1.7, 'vlees', 'vlees'],
  kalkoen: ['Kalkoenfilet', 108, 24, 0, 1, 'vlees', 'vlees'],
  gehakt: ['Mager rundergehakt', 130, 21.5, 0, 5, 'vlees', 'vlees'],
  biefstuk: ['Biefstuk', 125, 22, 0, 4, 'vlees', 'vlees'],
  zalm: ['Zalmfilet', 205, 20, 0, 14, 'vis', 'vlees'],
  kabeljauw: ['Kabeljauwfilet', 80, 18, 0, 0.7, 'vis', 'vlees'],
  tonijn: ['Tonijn in water', 110, 25, 0, 1, 'vis', 'droog', null, [110, 'blikje', 'blikjes']],
  tofu: ['Tofu', 130, 14, 2, 8, 'soja', 'vlees', null, [250, 'blok', 'blokken']],
  tempeh: ['Tempeh', 190, 19, 8, 11, 'soja', 'vlees', null, [250, 'blok', 'blokken']],
  seitan: ['Seitan', 130, 24, 6, 1.5, 'gluten', 'vlees', null, [200, 'pak', 'pakken']],
  quorn: ['Quorn gehakt', 105, 14, 4, 2.5, 'ei', 'vlees', null, [300, 'pak', 'pakken']],

  ei: ['Eieren', 140, 12.5, 0.7, 10, 'ei', 'zuivel', [55, 'ei', 'eieren'], null],
  skyr: ['Skyr natuur', 62, 11, 4, 0.2, 'melk,lactose', 'zuivel', null, [450, 'pot', 'potten']],
  plattekaas: ['Magere platte kaas', 60, 9, 4, 0.2, 'melk,lactose', 'zuivel', null, [500, 'pot', 'potten']],
  yoghurtlv: ['Lactosevrije yoghurt', 58, 5, 5.5, 1.5, 'melk', 'zuivel', null, [500, 'pot', 'potten']],
  sojayoghurt: ['Sojayoghurt natuur', 50, 4, 2.5, 2.3, 'soja', 'zuivel', null, [500, 'pot', 'potten']],
  kokosyoghurt: ['Kokosyoghurt natuur', 95, 1, 6, 7.5, '', 'zuivel', null, [350, 'pot', 'potten']],
  melk: ['Halfvolle melk', 47, 3.4, 4.8, 1.5, 'melk,lactose', 'zuivel', null, [1000, 'liter', 'liter']],
  sojadrink: ['Sojadrink ongezoet', 35, 3.3, 1, 1.8, 'soja', 'zuivel', null, [1000, 'liter', 'liter']],
  rijstdrink: ['Rijstdrink', 50, 0.3, 10, 1, '', 'zuivel', null, [1000, 'liter', 'liter']],
  mozzarella: ['Light mozzarella', 165, 19, 1.5, 9, 'melk,lactose', 'zuivel', null, [125, 'bol', 'bollen']],
  feta: ['Feta', 265, 15, 1, 22, 'melk,lactose', 'zuivel', null, [200, 'blok', 'blokken']],

  linzen: ['Linzen uit blik', 100, 8, 14, 0.5, 'peulvruchten', 'droog', null, [265, 'blik', 'blikken']],
  kikkererwten: ['Kikkererwten uit blik', 130, 7.5, 17, 2.5, 'peulvruchten', 'droog', null, [265, 'blik', 'blikken']],
  bonen: ['Rode bonen uit blik', 105, 7.5, 14, 0.6, 'peulvruchten', 'droog', null, [250, 'blik', 'blikken']],
  passata: ['Tomatenpassata', 33, 1.4, 5.5, 0.2, 'tomaat', 'droog', null, [690, 'fles', 'flessen']],

  hummus: ['Hummus', 270, 7.5, 11, 21, 'sesam,peulvruchten', 'zuivel', null, [200, 'potje', 'potjes']],
  avocado: ['Avocado', 160, 2, 3, 15, '', 'groente', null, [150, 'stuk', 'stuks']],
  pindakaas: ['Pindakaas', 620, 25, 13, 50, 'pinda', 'kast', null, [350, 'pot', 'potten']],
  amandelen: ['Amandelen', 610, 21, 7, 53, 'noten', 'kast', null, [200, 'zakje', 'zakjes']],
  pompoenpitten: ['Pompoenpitten', 575, 29, 10, 47, '', 'kast', null, [150, 'zakje', 'zakjes']],
  olijfolie: ['Olijfolie', 885, 0, 0, 100, '', 'kast', null, [460, 'fles', 'flessen']],
  honing: ['Honing', 320, 0.4, 80, 0, '', 'kast', null, [350, 'pot', 'potten']],

  banaan: ['Bananen', 90, 1.1, 20, 0.3, '', 'groente', [120, 'banaan', 'bananen'], null],
  appel: ['Appels', 54, 0.3, 12, 0.2, '', 'groente', [150, 'appel', 'appels'], null],
  bessen: ['Rood fruit (diepvries)', 45, 0.9, 8, 0.4, 'roodfruit', 'groente', null, [500, 'zak', 'zakken']],
  broccoli: ['Broccoli', 34, 2.8, 4, 0.4, '', 'groente'],
  spinazie: ['Spinazie', 23, 2.9, 1.4, 0.4, '', 'groente'],
  tomaat: ['Tomaten', 20, 0.9, 3, 0.2, 'tomaat', 'groente'],
  paprika: ['Paprika', 29, 1, 5, 0.3, '', 'groente'],
  wortel: ['Wortelen', 36, 0.7, 7, 0.2, '', 'groente'],
  komkommer: ['Komkommer', 13, 0.7, 1.8, 0.1, '', 'groente'],
  sla: ['Sla', 15, 1.3, 1.5, 0.2, '', 'groente'],
  courgette: ['Courgette', 19, 1.3, 2, 0.3, '', 'groente'],
  ui: ['Uien', 37, 1.2, 7.5, 0.1, '', 'groente'],
  champignons: ['Champignons', 22, 3, 0.6, 0.3, '', 'groente'],
  boontjes: ['Groene boontjes', 30, 1.9, 4, 0.2, '', 'groente'],
  wokgroenten: ['Wokgroenten', 35, 2, 5, 0.3, '', 'groente'],
  radijs: ['Radijsjes', 15, 0.8, 2, 0.1, '', 'groente']
};

Fit.foods = {};
Object.keys(Fit.foodSource).forEach(function (id) {
  var f = Fit.foodSource[id];
  Fit.foods[id] = { id: id, naam: f[0], kcal: f[1], p: f[2], c: f[3], f: f[4], tags: f[5] ? f[5].split(',') : [], afdeling: f[6], stuk: f[7] || null, pak: f[8] || null };
});

Fit.mealTypes = {
  ontbijt: { naam: 'Ontbijt', kcal: 0.25, eiwit: 0.23, icoon: 'sunrise' },
  lunch: { naam: 'Lunch', kcal: 0.28, eiwit: 0.29, icoon: 'sun' },
  snack: { naam: 'Snack', kcal: 0.10, eiwit: 0.11, icoon: 'apple' },
  pre: { naam: 'Pre-workout', kcal: 0.09, eiwit: 0.05, icoon: 'bolt' },
  avond: { naam: 'Avondeten', kcal: 0.28, eiwit: 0.32, icoon: 'moon' }
};

/* Maaltijd: [naam, ingrediënten]. {0} = naam van ingrediënt 0.
   Ingrediënt: [alternatieven in volgorde van voorkeur, basisgram, rol]
   rol: p = eiwitbron (schaalt mee met eiwit), e = energiebron (schaalt mee met kcal), v = vast */
(function () {
  var YOG = 'skyr|plattekaas|yoghurtlv|sojayoghurt|kokosyoghurt', YOG2 = 'plattekaas|skyr|yoghurtlv|sojayoghurt|kokosyoghurt';
  var HAVER = 'havermout|havermoutgv', BROOD = 'brood|broodgv', PASTA = 'pasta|pastagv', NOOT = 'amandelen|pompoenpitten|avocado';
  Fit.mealSource = {
    ontbijt: [
      ['Havermout met {1} en banaan', [[HAVER, 60, 'e'], [YOG, 150, 'p'], ['banaan', 60, 'v'], ['melk|sojadrink|rijstdrink', 100, 'v'], [NOOT, 10, 'e']]],
      ['Boterhammen met eieren en tomaat', [[BROOD, 105, 'e'], ['ei', 110, 'p'], ['tomaat', 100, 'v'], ['appel', 150, 'v']]],
      ['{0} met rood fruit en havermout', [[YOG, 250, 'p'], [HAVER, 50, 'e'], ['bessen', 100, 'v'], ['honing', 10, 'e'], [NOOT, 12, 'e']]],
      ['Boterhammen met {1} en komkommer', [[BROOD, 105, 'e'], ['kalkoen|hummus|avocado', 80, 'p'], ['komkommer', 80, 'v'], ['banaan', 120, 'v'], ['avocado', 30, 'e']]]
    ],
    lunch: [
      ['Wrap met {1} en groenten', [['wrap|wrapgv', 120, 'e'], ['kip|tofu|kikkererwten|mozzarella|ei', 120, 'p'], ['hummus|avocado', 30, 'e'], ['sla', 50, 'v'], ['paprika', 80, 'v']]],
      ['Rijstsalade met {1}', [['rijst', 70, 'e'], ['tonijn|kip|tofu|ei|bonen', 110, 'p'], ['tomaat', 100, 'v'], ['komkommer', 80, 'v'], ['olijfolie', 8, 'e']]],
      ['Boterhammen met {1} en radijsjes', [[BROOD, 140, 'e'], ['plattekaas|yoghurtlv|ei|kalkoen|hummus|avocado', 150, 'p'], ['radijs', 60, 'v'], ['tomaat', 100, 'v'], ['avocado', 40, 'e']]],
      ['Pastasalade met {1} en courgette', [[PASTA, 70, 'e'], ['kip|mozzarella|tofu|kikkererwten|ei', 110, 'p'], ['courgette', 100, 'v'], ['tomaat', 100, 'v'], ['olijfolie', 8, 'e']]],
      ['Quinoasalade met linzen en {2}', [['quinoa', 50, 'e'], ['linzen', 180, 'p'], ['feta|ei|avocado', 45, 'e'], ['wortel', 80, 'v'], ['sla', 50, 'v'], ['olijfolie', 5, 'e']]]
    ],
    snack: [
      ['{0} met rood fruit', [[YOG2, 200, 'p'], ['bessen', 80, 'v'], ['honing', 8, 'e'], [NOOT, 8, 'e']]],
      ['Rijstwafels met {1} en appel', [['rijstwafel', 24, 'e'], ['pindakaas|hummus|avocado', 15, 'p'], ['appel', 150, 'v']]],
      ['Eitje met wortel en {2}', [['ei', 55, 'p'], ['wortel', 100, 'v'], ['hummus|avocado', 30, 'e']]],
      ['Appel met {1} en {2}', [['appel', 150, 'v'], [NOOT, 12, 'e'], [YOG, 120, 'p']]]
    ],
    pre: [
      ['Banaan met {1}', [['banaan', 120, 'e'], [YOG2, 100, 'p'], ['honing', 8, 'e']]],
      ['Boterham met honing en banaan', [[BROOD, 35, 'e'], ['honing', 10, 'e'], ['banaan', 60, 'v']]],
      ['Rijstwafels met honing en {2}', [['rijstwafel', 24, 'e'], ['honing', 12, 'e'], [YOG, 80, 'p']]]
    ],
    avond: [
      ['{0} met rijst en broccoli', [['kip|tofu|kikkererwten|ei', 150, 'p'], ['rijst', 75, 'e'], ['broccoli', 200, 'v'], ['olijfolie', 10, 'e']]],
      ['Spaghetti bolognaise met {0}', [['gehakt|quorn|linzen|tofu', 130, 'p'], [PASTA, 75, 'e'], ['passata', 150, 'v'], ['champignons', 80, 'v'], ['ui', 50, 'v'], ['olijfolie', 5, 'e']]],
      ['{0} met aardappelen en spinazie', [['zalm|kip|tofu|ei|kikkererwten', 130, 'p'], ['aardappel', 300, 'e'], ['spinazie', 200, 'v'], ['olijfolie', 8, 'e']]],
      ['Wok van {0} met rijst', [['kalkoen|tempeh|kikkererwten|ei', 140, 'p'], ['rijst', 75, 'e'], ['wokgroenten', 250, 'v'], ['olijfolie', 8, 'e']]],
      ['Chili met {0} en rijst', [['gehakt|quorn|kikkererwten|tofu', 110, 'p'], ['rijst', 60, 'e'], ['bonen|paprika', 80, 'v'], ['passata', 150, 'v'], ['paprika', 80, 'v'], ['olijfolie', 5, 'e']]],
      ['{0} met zoete aardappel en boontjes', [['kabeljauw|kip|tofu|ei|linzen', 170, 'p'], ['zoeteaardappel', 280, 'e'], ['boontjes', 200, 'v'], ['olijfolie', 12, 'e']]],
      ['Wortelstoemp met {0}', [['biefstuk|seitan|tempeh|linzen|ei', 140, 'p'], ['aardappel', 300, 'e'], ['wortel', 150, 'v'], ['ui', 40, 'v'], ['olijfolie', 10, 'e']]],
      /* Vangnet: past bij bijna elke combinatie van allergieën */
      ['Quinoa met courgette en pompoenpitten', [['pompoenpitten', 30, 'p'], ['quinoa', 80, 'e'], ['courgette', 150, 'v'], ['paprika', 80, 'v'], ['olijfolie', 8, 'e']], 'vangnet']
    ]
  };
})();

/* Woorden die mensen intypen bij allergieën -> kenmerk of product */
Fit.allergyWords = {
  noten: ['noten', 'noot', 'notenallergie', 'amandel', 'amandelen', 'walnoot', 'walnoten', 'hazelnoot', 'hazelnoten', 'cashew', 'cashewnoten', 'pistache'],
  pinda: ['pinda', 'pindas', 'pinda’s', "pinda's", 'aardnoot', 'aardnoten', 'pindakaas', 'noten', 'noot'],
  gluten: ['gluten', 'tarwe', 'coeliakie', 'glutenvrij', 'rogge', 'gerst', 'haver', 'spelt'],
  melk: ['melk', 'koemelk', 'zuivel', 'kaas', 'melkeiwit', 'koemelkeiwit', 'yoghurt'],
  lactose: ['lactose', 'lactosevrij'],
  ei: ['ei', 'eieren', 'eitje', 'kippenei'],
  soja: ['soja', 'tofu', 'soya'],
  vis: ['vis', 'zalm', 'tonijn', 'kabeljauw'],
  sesam: ['sesam', 'sesamzaad', 'tahin', 'hummus'],
  peulvruchten: ['peulvruchten', 'linzen', 'bonen', 'kikkererwten', 'lupine'],
  tomaat: ['tomaat', 'tomaten'],
  roodfruit: ['aardbei', 'aardbeien', 'framboos', 'frambozen', 'bessen', 'bosvruchten'],
  vlees: ['vlees'],
  geen: ['varken', 'varkensvlees', 'schaaldieren', 'schaaldier', 'garnaal', 'garnalen', 'weekdieren', 'mosselen', 'selder', 'selderij', 'mosterd', 'kiwi', 'sulfiet']
};

Fit.foodLists = {
  aankomen: [
    ['Havermout', 'Veel trage koolhydraten en makkelijk aan te vullen met fruit en noten.', 'gluten'],
    ['Volkorenrijst en pasta', 'Energie voor zware trainingen, makkelijk in grote porties te koken.', 'gluten'],
    ['Aardappelen', 'Goedkope koolhydraten die goed vullen na je training.', ''],
    ['Eieren', 'Volwaardig eiwit met gezonde vetten.', 'ei'],
    ['Kip en kalkoen', 'Veel eiwit, weinig vet en makkelijk klaar te maken.', 'vlees'],
    ['Zalm', 'Eiwit en omega 3 in één product, met extra calorieën.', 'vis'],
    ['Noten en pindakaas', 'Een kleine portie levert al snel 200 kcal.', 'noten,pinda'],
    ['Volle yoghurt en platte kaas', 'Eiwit dat je makkelijk combineert met muesli en fruit.', 'melk,lactose'],
    ['Olijfolie en avocado', 'Voeg ze toe aan een maaltijd voor extra gezonde calorieën.', ''],
    ['Bananen en gedroogd fruit', 'Snelle energie voor of na je training.', ''],
    ['Linzen, bonen en kikkererwten', 'Plantaardig eiwit, koolhydraten en vezels samen.', 'peulvruchten'],
    ['Tofu en tempeh', 'Volwaardig plantaardig eiwit voor wok en salades.', 'soja']
  ],
  afvallen: [
    ['Groene groenten', 'Veel volume en vezels voor heel weinig calorieën.', ''],
    ['Skyr en magere platte kaas', 'Veel eiwit, bijna geen vet en lang verzadigend.', 'melk,lactose'],
    ['Kipfilet en kalkoenfilet', 'Mager eiwit dat je spieren beschermt tijdens het afvallen.', 'vlees'],
    ['Witte vis', 'Kabeljauw en koolvis: veel eiwit voor minder dan 100 kcal per 100 g.', 'vis'],
    ['Eieren', 'Houden je na het ontbijt lang verzadigd.', 'ei'],
    ['Gekookte aardappelen', 'Vullen beter dan pasta of rijst met evenveel calorieën.', ''],
    ['Rood fruit', 'Zoet en fris, met weinig suiker en veel vezels.', ''],
    ['Linzen en bonen', 'Vezels en eiwit remmen je honger.', 'peulvruchten'],
    ['Havermout', 'Een klein kommetje vult lang door de vezels.', 'gluten'],
    ['Groentesoep', 'Een kom vooraf helpt je om minder te eten.', ''],
    ['Tofu', 'Plantaardig eiwit met weinig calorieën.', 'soja'],
    ['Water, thee en zwarte koffie', 'Dranken zonder calorieën in plaats van frisdrank.', '']
  ]
};

Fit.nutritionTips = {
  aankomen: ['Eet elke 3 tot 4 uur, zodat grote porties niet nodig zijn.', 'Drink een deel van je calorieën, bijvoorbeeld met een smoothie.', 'Mik op 0,25 tot 0,5 kg erbij per week. Sneller betekent vaak meer vet.'],
  afvallen: ['Vul de helft van je bord met groenten.', 'Mik op 0,5 tot 1 % van je gewicht per week. Sneller afvallen kost spiermassa.', 'Blijf zwaar trainen: zo behoud je je spieren.'],
  kracht: ['Eet een koolhydraatrijke maaltijd 2 tot 3 uur voor je zwaarste training.', 'Verdeel je eiwitten over 3 tot 5 maaltijden.', 'Neem je rust serieus: 7 tot 9 uur slaap per nacht.'],
  fit: ['Kies meestal onbewerkte producten en geniet af en toe van iets lekkers.', 'Eet elke dag minstens 300 g groenten en 2 stuks fruit.', 'Verdeel je eiwitten over de dag.']
};
Fit.waterTips = ['Drink een glas water bij elke maaltijd en bij het opstaan.', 'Neem een fles van een halve liter mee naar je training.', 'Donkere urine? Dan drink je waarschijnlijk te weinig.'];

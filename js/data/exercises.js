/* DATA – oefeningendatabase.
   Formaat per oefening:
   [naam, materiaal, niveau (1-3), vlaggen, secundaire spieren, belaste gewrichten, uitvoering, fouten, tip]
   Stappen en fouten zijn gescheiden door "|".
   Vlaggen: c = samengestelde oefening (compound), g = kan niet thuis (bank, stang of toestel nodig),
            t = op tijd in plaats van herhalingen.
   Barbell-, machine- en kabeloefeningen gelden altijd als gym-oefeningen. */
window.Fit = window.Fit || {};

Fit.equipment = {
  barbell: 'Barbell', dumbbell: 'Dumbbell', machine: 'Machine', kabel: 'Kabel', lichaam: 'Lichaamsgewicht'
};
Fit.levels = { 1: 'Beginner', 2: 'Gemiddeld', 3: 'Gevorderd' };

Fit.exerciseSource = {
  /* ---------------- BORST ---------------- */
  bovenborst: [
    ['Schuin bankdrukken met barbell', 'barbell', 2, 'c', 'schouder-voor,triceps', 'schouder,pols',
      'Zet de bank op 30 tot 45 graden en ga liggen met je voeten plat op de grond.|Neem de stang iets breder dan schouderbreedte vast en trek je schouderbladen samen.|Laat de stang gecontroleerd zakken tot net boven je borst.|Duw de stang omhoog tot je armen bijna gestrekt zijn.',
      'De bank te steil zetten, waardoor je schouders het werk overnemen.|De stang laten stuiteren op je borst.', 'Een hoek van 30 graden is genoeg om je bovenborst goed te raken.'],
    ['Schuine dumbbell press', 'dumbbell', 1, 'cg', 'schouder-voor,triceps', 'schouder',
      'Zet de bank op 30 graden en ga liggen met een dumbbell in elke hand.|Houd de dumbbells naast je bovenborst met je ellebogen onder je polsen.|Duw de dumbbells omhoog en een beetje naar elkaar toe.|Laat ze langzaam zakken tot je rek voelt in je borst.',
      'Je ellebogen volledig naar buiten laten wijzen.|Je onderrug hol trekken van de bank.', 'Houd je ellebogen op ongeveer 45 tot 60 graden van je romp.'],
    ['Schuine dumbbell flyes', 'dumbbell', 2, 'g', 'schouder-voor', 'schouder',
      'Ga op een schuine bank liggen en strek je armen boven je borst.|Buig je ellebogen licht en houd die hoek vast.|Laat je armen in een wijde boog opzij zakken.|Breng de dumbbells in dezelfde boog weer samen.',
      'Te zwaar gewicht nemen, waardoor het een press wordt.|Te diep zakken en je schouders overrekken.', 'Denk eraan dat je een dikke boom omhelst.'],
    ['Kabel fly van laag naar hoog', 'kabel', 2, '', 'schouder-voor', 'schouder',
      'Zet beide katrollen in de laagste stand en neem in elke hand een handvat.|Zet een stap naar voren en leun licht voorover.|Breng je handen in een boog omhoog tot voor je gezicht.|Knijp je borst even samen en ga langzaam terug.',
      'Je armen buigen en strekken tijdens de beweging.|Je schouders optrekken naar je oren.', 'Houd de spanning een seconde vast op het hoogste punt.'],
    ['Push-up met voeten op verhoging', 'lichaam', 2, 'c', 'schouder-voor,triceps,buik', 'schouder,pols',
      'Zet je voeten op een stevige stoel of bank en je handen op de grond.|Span je buik en billen op, zodat je lichaam een rechte lijn vormt.|Buig je ellebogen tot je borst bijna de grond raakt.|Duw jezelf weer omhoog.',
      'Je heupen laten doorzakken.|Je hoofd naar voren laten hangen.', 'Hoe hoger je voeten, hoe zwaarder de oefening wordt.']
  ],
  middenborst: [
    ['Bankdrukken met barbell', 'barbell', 2, 'c', 'triceps,schouder-voor', 'schouder,pols',
      'Ga op de bank liggen met je ogen onder de stang en je voeten plat op de grond.|Trek je schouderbladen samen en neem de stang iets breder dan schouderbreedte vast.|Laat de stang zakken naar het midden van je borst.|Duw de stang krachtig omhoog, licht schuin richting je schouders.',
      'Je billen van de bank tillen.|De stang scheef of met gebogen polsen vasthouden.|Zonder spotter of veiligheidssteunen tot het uiterste gaan.', 'Duw ook met je voeten tegen de grond: dat geeft meer stabiliteit.'],
    ['Machine chest press', 'machine', 1, 'c', 'triceps,schouder-voor', 'schouder',
      'Stel de zitting zo in dat de handvatten op borsthoogte staan.|Druk je rug en hoofd tegen het kussen.|Duw de handvatten naar voren tot je armen bijna gestrekt zijn.|Laat het gewicht langzaam terugkomen zonder dat het neerkomt.',
      'De zitting te laag zetten.|Je schouders mee naar voren duwen.', 'Een ideale machine om de duwbeweging veilig te leren.'],
    ['Bankdrukken met dumbbells', 'dumbbell', 1, 'cg', 'triceps,schouder-voor', 'schouder',
      'Ga op een vlakke bank liggen met een dumbbell in elke hand naast je borst.|Zet je voeten stevig neer en trek je schouderbladen samen.|Duw de dumbbells omhoog tot boven je borst.|Laat ze gecontroleerd zakken tot borsthoogte.',
      'De dumbbells tegen elkaar slaan.|Te snel zakken.', 'Breng de dumbbells met je knieën in de startpositie.'],
    ['Floor press met dumbbells', 'dumbbell', 1, 'c', 'triceps,schouder-voor', '',
      'Ga op je rug op de grond liggen met gebogen knieën.|Houd de dumbbells boven je borst met gestrekte armen.|Laat je ellebogen zakken tot je bovenarmen de grond raken.|Wacht even en duw de dumbbells weer omhoog.',
      'Je ellebogen op de grond laten vallen.|Je ellebogen te ver opzij plaatsen.', 'De vloer beperkt de beweging: dat is zacht voor je schouders.'],
    ['Push-up', 'lichaam', 1, 'c', 'triceps,schouder-voor,buik', 'pols',
      'Zet je handen iets breder dan schouderbreedte op de grond.|Maak een rechte lijn van je hoofd tot je hielen.|Zak tot je borst bijna de grond raakt, met je ellebogen schuin naar achteren.|Duw jezelf omhoog tot je armen gestrekt zijn.',
      'Doorzakken in je onderrug.|Maar halve herhalingen doen.', 'Te zwaar? Zet je knieën op de grond of je handen op een verhoging.'],
    ['Butterfly (pec deck)', 'machine', 1, '', 'schouder-voor', 'schouder',
      'Stel de zitting zo in dat je handen op borsthoogte zijn.|Druk je rug tegen het kussen en houd je ellebogen licht gebogen.|Breng de handvatten voor je borst samen.|Ga langzaam terug tot je een lichte rek voelt.',
      'Te ver naar achteren gaan.|Met een ruk starten.', 'Knijp je borst een seconde samen als de handvatten elkaar raken.'],
    ['Dumbbell flyes op de vloer', 'dumbbell', 1, '', 'schouder-voor', '',
      'Ga op je rug liggen met de dumbbells boven je borst.|Buig je ellebogen licht.|Laat je armen opzij zakken tot je bovenarmen de grond raken.|Breng de dumbbells in een boog weer samen.',
      'Je ellebogen te veel buigen.|Je armen op de vloer laten vallen.', 'Gebruik een licht gewicht en beweeg traag.']
  ],
  onderborst: [
    ['Decline bankdrukken met barbell', 'barbell', 2, 'c', 'triceps,schouder-voor', 'schouder,pols',
      'Zet de bank licht naar beneden gekanteld en haak je voeten vast.|Neem de stang iets breder dan schouderbreedte vast.|Laat de stang zakken naar de onderkant van je borst.|Duw de stang weer recht omhoog.',
      'De bank te steil naar beneden zetten.|Alleen trainen zonder veiligheidssteunen.', 'Een kanteling van 15 tot 20 graden volstaat.'],
    ['Kabel fly van hoog naar laag', 'kabel', 1, '', 'schouder-voor', 'schouder',
      'Zet de katrollen in de hoogste stand en neem de handvatten vast.|Zet een stap naar voren en leun licht voorover.|Breng je handen in een boog naar beneden, tot voor je heupen.|Ga gecontroleerd terug tot schouderhoogte.',
      'De beweging met je triceps afmaken.|Je romp heen en weer bewegen.', 'Laat je handen elkaar net kruisen voor extra samentrekking.'],
    ['Dips voor de borst', 'lichaam', 3, 'cg', 'triceps,schouder-voor', 'schouder,elleboog',
      'Steun met gestrekte armen op de dipstangen.|Leun met je bovenlichaam licht voorover.|Zak tot je bovenarmen ongeveer evenwijdig zijn met de grond.|Duw jezelf omhoog zonder je ellebogen op slot te zetten.',
      'Te diep zakken.|Je schouders naar je oren laten kruipen.', 'Hoe meer je vooroverleunt, hoe harder je borst werkt.'],
    ['Push-up met handen op verhoging', 'lichaam', 1, 'c', 'triceps,schouder-voor,buik', '',
      'Zet je handen op een stevige bank, stoel of trede.|Stap met je voeten naar achteren tot je lichaam recht is.|Laat je borst zakken tot bij de rand.|Duw jezelf weer weg.',
      'Je heupen naar achteren steken.|Een verhoging gebruiken die kan wegschuiven.', 'De beste variant om je eerste echte push-up te leren.'],
    ['Decline dumbbell press', 'dumbbell', 2, 'cg', 'triceps,schouder-voor', 'schouder',
      'Ga op een licht dalende bank liggen en haak je voeten vast.|Houd de dumbbells naast je onderborst.|Duw ze omhoog tot je armen bijna gestrekt zijn.|Laat ze langzaam zakken.',
      'De dumbbells te hoog richting je hals laten zakken.|Je polsen laten doorbuigen.', 'Vraag iemand om de dumbbells aan te geven als ze zwaar zijn.']
  ],

  /* ---------------- SCHOUDERS ---------------- */
  'schouder-voor': [
    ['Overhead press met barbell', 'barbell', 2, 'c', 'triceps,trapezius,buik', 'schouder,onderrug,pols',
      'Sta recht met de stang op schouderhoogte, handen net buiten je schouders.|Span je buik en billen op.|Duw de stang recht omhoog en beweeg je hoofd licht naar achteren.|Eindig met de stang boven het midden van je voeten en zak gecontroleerd.',
      'Achterover hangen in je onderrug.|De stang ver voor je lichaam uit duwen.', 'Knijp je billen samen: dat beschermt je onderrug.'],
    ['Machine shoulder press', 'machine', 1, 'c', 'triceps,schouder-zij', 'schouder',
      'Stel de zitting zo in dat de handvatten op schouderhoogte staan.|Druk je rug tegen het kussen.|Duw de handvatten omhoog tot je armen bijna gestrekt zijn.|Laat het gewicht langzaam zakken.',
      'Je onderrug van het kussen halen.|Je ellebogen met kracht op slot duwen.', 'Begin licht en voeg pas gewicht toe als de beweging vloeiend gaat.'],
    ['Dumbbell shoulder press', 'dumbbell', 1, 'c', 'triceps,schouder-zij', 'schouder',
      'Houd zittend of staand een dumbbell op schouderhoogte in elke hand.|Span je buik op.|Duw de dumbbells omhoog tot boven je hoofd.|Laat ze langzaam zakken tot naast je oren.',
      'Je rug hol trekken.|De dumbbells maar half laten zakken.', 'Houd je ellebogen een klein beetje voor je lichaam.'],
    ['Arnold press', 'dumbbell', 2, 'c', 'triceps,schouder-zij', 'schouder',
      'Houd de dumbbells voor je schouders met je handpalmen naar je toe.|Draai je handen naar buiten terwijl je omhoog duwt.|Eindig met je handpalmen naar voren boven je hoofd.|Draai weer terug terwijl je zakt.',
      'De draai te snel maken.|Een te zwaar gewicht kiezen.', 'Maak van de draai en de duw één vloeiende beweging.'],
    ['Front raise met dumbbells', 'dumbbell', 1, '', 'schouder-zij,bovenborst', 'schouder',
      'Sta recht met de dumbbells voor je bovenbenen.|Hef één of beide armen gestrekt naar voren tot schouderhoogte.|Wacht even bovenaan.|Laat langzaam zakken.',
      'Zwaaien met je romp.|Hoger dan schouderhoogte gaan met een zwaar gewicht.', 'Werk om de beurt met je linker- en rechterarm voor meer controle.'],
    ['Pike push-up', 'lichaam', 2, 'c', 'triceps,bovenborst', 'schouder,pols',
      'Ga in push-uphouding staan en duw je heupen omhoog in een omgekeerde V.|Plaats je handen op schouderbreedte.|Buig je ellebogen en breng je kruin richting de grond.|Duw jezelf terug omhoog.',
      'Je ellebogen opzij laten wijzen.|Je heupen laten zakken, waardoor het een gewone push-up wordt.', 'Zet je voeten op een stoel om de oefening zwaarder te maken.']
  ],
  'schouder-zij': [
    ['Lateral raise met dumbbells', 'dumbbell', 1, '', 'trapezius', 'schouder',
      'Sta recht met de dumbbells naast je lichaam.|Buig je ellebogen heel licht.|Hef je armen opzij tot schouderhoogte.|Laat ze traag zakken in twee tot drie seconden.',
      'Zwaaien om het gewicht omhoog te krijgen.|Je schouders optrekken naar je oren.', 'Leid de beweging met je ellebogen, niet met je handen.'],
    ['Kabel lateral raise', 'kabel', 2, '', 'trapezius', 'schouder',
      'Zet de katrol in de laagste stand en ga er zijdelings naast staan.|Neem het handvat vast met de hand die het verst van de katrol is.|Hef je arm opzij tot schouderhoogte.|Laat langzaam zakken en wissel daarna van kant.',
      'Met je lichaam meeleunen.|De kabel snel laten terugtrekken.', 'De kabel houdt spanning op de spier over de hele beweging.'],
    ['Machine lateral raise', 'machine', 1, '', 'trapezius', 'schouder',
      'Stel de zitting zo in dat het draaipunt op schouderhoogte staat.|Leg je onderarmen tegen de kussens.|Duw de kussens opzij omhoog tot schouderhoogte.|Laat gecontroleerd zakken.',
      'Met je handen trekken in plaats van met je ellebogen te duwen.|Te veel gewicht gebruiken.', 'Perfect om op het einde van je training veilig tot het uiterste te gaan.'],
    ['Upright row met brede greep', 'barbell', 2, '', 'trapezius,schouder-voor', 'schouder,pols',
      'Neem de stang breder dan schouderbreedte vast voor je bovenbenen.|Trek de stang langs je lichaam omhoog, met je ellebogen voorop.|Stop als je ellebogen op schouderhoogte zijn.|Laat de stang langzaam zakken.',
      'Een smalle greep gebruiken, wat je schouders meer belast.|De stang tot aan je kin trekken.', 'Voel je pijn in je schouder? Kies dan voor lateral raises.'],
    ['Plank met schoudertikken', 'lichaam', 1, '', 'buik,schouder-voor,buik-schuin', 'pols',
      'Ga in push-uphouding staan met je voeten iets breder dan heupbreedte.|Span je buik en billen op.|Tik met je rechterhand je linkerschouder aan en zet je hand terug.|Herhaal met je linkerhand.',
      'Je heupen laten draaien.|Te snel tikken.', 'Zet je voeten verder uit elkaar als je wiebelt.']
  ],
  'schouder-achter': [
    ['Reverse fly met dumbbells', 'dumbbell', 1, '', 'rug-midden,trapezius', 'onderrug',
      'Buig je heupen tot je romp bijna evenwijdig is met de grond.|Laat de dumbbells onder je schouders hangen.|Hef je armen in een wijde boog opzij.|Laat ze langzaam zakken.',
      'Je rug bol maken.|Je armen naar achteren roeien in plaats van opzij heffen.', 'Laat je voorhoofd op een bank rusten als je onderrug moe wordt.'],
    ['Face pull', 'kabel', 1, '', 'rug-midden,trapezius', '',
      'Zet de katrol op gezichtshoogte en gebruik een touw.|Neem de uiteinden vast en stap achteruit.|Trek het touw naar je gezicht met je ellebogen hoog.|Draai je handen naar achteren en ga rustig terug.',
      'Een te zwaar gewicht nemen en achterover leunen.|Je ellebogen laten zakken.', 'Uitstekend voor gezonde schouders en een goede houding.'],
    ['Reverse pec deck', 'machine', 1, '', 'rug-midden,trapezius', '',
      'Ga met je borst tegen het kussen zitten.|Neem de handvatten op schouderhoogte vast.|Duw je armen in een boog naar achteren.|Ga langzaam terug zonder het gewicht neer te zetten.',
      'Je schouderbladen te hard samenknijpen, zodat je rug overneemt.|Met een ruk beginnen.', 'Denk aan je handen ver uit elkaar duwen.'],
    ['Reverse snow angels', 'lichaam', 1, '', 'trapezius,rug-midden,onderrug', '',
      'Ga op je buik liggen met je armen gestrekt langs je lichaam.|Til je borst en armen een klein stukje van de grond.|Beweeg je armen in een wijde boog tot boven je hoofd.|Breng ze in dezelfde boog weer terug.',
      'Je nek naar achteren knikken.|Je armen laten rusten op de grond.', 'Kijk naar de grond om je nek neutraal te houden.'],
    ['Kabel reverse fly', 'kabel', 2, '', 'rug-midden', 'schouder',
      'Zet beide katrollen op schouderhoogte.|Neem met elke hand de kabel van de andere kant vast.|Trek je armen gestrekt opzij en naar achteren.|Laat ze gecontroleerd terugkeren.',
      'Je ellebogen buigen om te kunnen trekken.|Je romp naar achteren gooien.', 'Gebruik een licht gewicht en 12 tot 20 herhalingen.']
  ],

  /* ---------------- RUG ---------------- */
  lats: [
    ['Pull-up', 'lichaam', 3, 'cg', 'biceps,rug-midden,onderarm', 'schouder,elleboog',
      'Hang aan de stang met je handpalmen van je af, iets breder dan schouderbreedte.|Trek je schouders naar beneden.|Trek jezelf op tot je kin boven de stang komt.|Zak gecontroleerd tot je armen bijna gestrekt zijn.',
      'Zwaaien met je benen.|Maar half naar beneden zakken.', 'Lukt het nog niet? Doe alleen de zakkende beweging in vijf seconden.'],
    ['Lat pulldown', 'kabel', 1, 'c', 'biceps,rug-midden', 'schouder',
      'Klem je bovenbenen onder het kussen en neem de stang breed vast.|Leun licht achterover en duw je borst vooruit.|Trek de stang naar je bovenborst met je ellebogen naar beneden.|Laat de stang langzaam weer omhoog gaan.',
      'De stang achter je nek trekken.|Met je hele romp achterover zwaaien.', 'Stel je voor dat je je ellebogen in je broekzakken steekt.'],
    ['Lat pulldown met smalle greep', 'kabel', 1, 'c', 'biceps,rug-midden', '',
      'Hang een smal V-handvat aan de kabel en ga zitten.|Neem het handvat vast met je handpalmen naar elkaar.|Trek het handvat naar je borst.|Laat rustig terugkeren tot je armen gestrekt zijn.',
      'Je schouders optrekken.|Het gewicht laten vallen.', 'Deze greep is vaak comfortabeler voor je schouders.'],
    ['Chin-up', 'lichaam', 2, 'cg', 'biceps,rug-midden', 'elleboog,schouder',
      'Hang aan de stang met je handpalmen naar je toe op schouderbreedte.|Span je buik op.|Trek je borst richting de stang.|Laat jezelf langzaam zakken.',
      'Je kin naar voren steken om de stang te halen.|Met een ruk starten.', 'Een elastiek onder je knie maakt de oefening lichter.'],
    ['Eenarmige dumbbell row', 'dumbbell', 1, 'c', 'rug-midden,biceps,schouder-achter', '',
      'Steun met één hand en knie op een bank of stevige stoel.|Laat de dumbbell recht onder je schouder hangen.|Trek je elleboog langs je lichaam naar je heup.|Laat langzaam zakken en wissel daarna van kant.',
      'Je romp opendraaien.|De dumbbell naar je schouder trekken in plaats van naar je heup.', 'Houd je rug vlak als een tafelblad.'],
    ['Straight-arm pulldown', 'kabel', 2, '', 'triceps-lang,buik', 'schouder',
      'Zet de katrol hoog en neem de stang op schouderbreedte vast.|Zet een stap achteruit en buig licht voorover.|Duw de stang met bijna gestrekte armen naar je bovenbenen.|Laat de stang gecontroleerd terug omhoog gaan.',
      'Je ellebogen buigen, waardoor je triceps overnemen.|Met je romp duwen.', 'Ideaal om je lats te leren voelen voor je gaat trekken.'],
    ['Dumbbell pullover op de vloer', 'dumbbell', 2, '', 'middenborst,triceps-lang', 'schouder',
      'Ga op je rug liggen met gebogen knieën.|Houd één dumbbell met twee handen boven je borst.|Laat hem met licht gebogen armen achter je hoofd zakken.|Trek hem in een boog weer boven je borst.',
      'Je onderrug van de vloer laten komen.|Je ellebogen te veel buigen.', 'Adem in terwijl je zakt: zo voel je de rek beter.'],
    ['Pulldown op de vloer met handdoek', 'lichaam', 1, '', 'rug-midden,trapezius', '',
      'Ga op je buik op een gladde vloer liggen met een handdoek in je handen.|Strek je armen voor je uit en trek de handdoek strak uit elkaar.|Trek je ellebogen naar je ribben.|Strek je armen weer rustig uit.',
      'De spanning op de handdoek verliezen.|Je nek naar achteren trekken.', 'Trek de handdoek zo hard mogelijk uit elkaar voor meer weerstand.']
  ],
  'rug-midden': [
    ['Barbell row', 'barbell', 2, 'c', 'lats,biceps,schouder-achter,onderrug', 'onderrug',
      'Neem de stang iets breder dan schouderbreedte vast.|Buig je heupen tot je romp ongeveer 45 graden voorover staat, met een rechte rug.|Trek de stang naar je navel.|Laat de stang gecontroleerd zakken.',
      'Je rug bol maken.|Bij elke herhaling rechtkomen.', 'Houd je buik opgespannen alsof iemand je gaat porren.'],
    ['Seated cable row', 'kabel', 1, 'c', 'lats,biceps,schouder-achter', '',
      'Ga zitten met je voeten tegen de steunen en licht gebogen knieën.|Neem het handvat vast en maak je rug recht.|Trek het handvat naar je buik en knijp je schouderbladen samen.|Strek je armen langzaam.',
      'Heen en weer wiegen met je romp.|Je schouders naar voren laten vallen.', 'Houd één seconde vast als het handvat je buik raakt.'],
    ['Machine row met borststeun', 'machine', 1, 'c', 'lats,biceps,schouder-achter', '',
      'Stel het borstkussen en de zitting in.|Druk je borst tegen het kussen.|Trek de handvatten naar je toe met je ellebogen dicht bij je lichaam.|Laat rustig terugkeren.',
      'Je borst van het kussen halen.|Alleen met je armen trekken.', 'Door de borststeun blijft je onderrug ontspannen.'],
    ['T-bar row', 'barbell', 3, 'c', 'lats,biceps,onderrug', 'onderrug',
      'Ga over de stang staan en neem het handvat vast.|Buig je heupen en houd je rug recht.|Trek het gewicht naar je borst.|Laat gecontroleerd zakken tot je armen gestrekt zijn.',
      'Te grote schijven gebruiken, waardoor de beweging te kort wordt.|Je rug laten doorbuigen.', 'Kleinere schijven geven je een grotere bewegingsbaan.'],
    ['Bent-over dumbbell row', 'dumbbell', 1, 'c', 'lats,biceps,schouder-achter', 'onderrug',
      'Houd in elke hand een dumbbell en buig je heupen met een rechte rug.|Laat je armen recht naar beneden hangen.|Trek beide ellebogen naar achteren.|Knijp je schouderbladen samen en laat zakken.',
      'Rechtkomen tijdens het trekken.|Je polsen buigen.', 'Buig je knieën licht, zo hou je het langer vol.'],
    ['Inverted row onder een tafel', 'lichaam', 2, 'c', 'lats,biceps,buik', 'elleboog',
      'Ga onder een stevige, zware tafel liggen en neem de rand vast.|Span je lichaam op tot een rechte plank.|Trek je borst naar de rand van de tafel.|Laat jezelf langzaam zakken.',
      'Een lichte of wankele tafel gebruiken.|Je heupen laten hangen.', 'Test de tafel altijd eerst. Buig je knieën om het lichter te maken.']
  ],
  trapezius: [
    ['Barbell shrug', 'barbell', 1, '', 'onderarm', 'nek',
      'Sta recht met de stang voor je bovenbenen.|Trek je schouders recht omhoog naar je oren.|Houd één seconde vast.|Laat langzaam zakken.',
      'Je schouders laten rollen.|Je armen buigen.', 'Kies een gewicht waarmee je bovenaan nog even kan stilhouden.'],
    ['Dumbbell shrug', 'dumbbell', 1, '', 'onderarm', 'nek',
      'Houd een dumbbell in elke hand naast je lichaam.|Trek je schouders recht omhoog.|Houd even vast.|Laat traag zakken tot je rek voelt.',
      'Je hoofd naar voren steken.|Te snel bewegen.', 'Kijk recht vooruit en houd je kin licht ingetrokken.'],
    ['Farmer’s walk', 'dumbbell', 1, 't', 'onderarm,buik,kuiten', '',
      'Neem in elke hand een zware dumbbell en sta recht.|Trek je schouders licht naar achteren en span je buik op.|Wandel met korte, rustige stappen.|Zet de gewichten gecontroleerd neer.',
      'Scheef hangen naar één kant.|Je schouders naar voren laten vallen.', 'Geen plaats? Stap dan op één plek.'],
    ['Kabel shrug', 'kabel', 1, '', 'onderarm', 'nek',
      'Zet de katrol in de laagste stand met een rechte stang.|Sta recht met de stang voor je bovenbenen.|Trek je schouders omhoog.|Laat langzaam zakken.',
      'Met je armen trekken.|Achterover leunen.', 'De kabel geeft ook onderaan nog spanning.'],
    ['Y-raise op de vloer', 'lichaam', 1, '', 'schouder-achter,onderrug', '',
      'Ga op je buik liggen met je armen schuin voor je in een Y-vorm.|Wijs met je duimen naar het plafond.|Til je armen zo hoog mogelijk op.|Houd twee seconden vast en zak rustig.',
      'Je schouders optrekken naar je oren.|Je benen mee optillen.', 'Dit traint je onderste trapezius, belangrijk voor een rechte houding.']
  ],
  onderrug: [
    ['Deadlift', 'barbell', 3, 'c', 'hamstrings,gluteus-maximus,trapezius,onderarm', 'onderrug,heup',
      'Zet je voeten op heupbreedte met de stang boven het midden van je voeten.|Buig je heupen en knieën en neem de stang net buiten je benen vast.|Maak je rug recht en span je buik op.|Duw de grond weg en strek je heupen tot je recht staat.|Laat de stang langs je benen zakken.',
      'Je rug bol trekken.|De stang te ver van je lichaam houden.|Bovenaan achterover leunen.', 'Film jezelf van opzij om je rug te controleren.'],
    ['Hyperextension', 'lichaam', 1, 'g', 'gluteus-maximus,hamstrings', 'onderrug',
      'Stel het kussen zo in dat het net onder je heupen zit.|Kruis je armen voor je borst.|Zak met een rechte rug naar beneden.|Kom omhoog tot je lichaam een rechte lijn vormt.',
      'Bovenaan te ver doorstrekken.|Met snelheid omhoog zwaaien.', 'Span je billen op om omhoog te komen.'],
    ['Superman', 'lichaam', 1, '', 'gluteus-maximus,trapezius', 'onderrug',
      'Ga op je buik liggen met je armen gestrekt voor je.|Til je armen, borst en benen tegelijk een beetje op.|Houd twee seconden vast.|Zak rustig terug.',
      'Je hoofd naar achteren knikken.|Met een ruk omhoog komen.', 'Denk aan jezelf lang maken in plaats van hoog komen.'],
    ['Bird dog', 'lichaam', 1, '', 'buik,gluteus-maximus', '',
      'Ga op handen en knieën zitten met een vlakke rug.|Strek je rechterarm en linkerbeen tegelijk uit.|Houd twee seconden vast zonder te draaien.|Ga terug en wissel van kant.',
      'Je onderrug hol trekken.|Je heup laten opendraaien.', 'Stel je voor dat er een glas water op je onderrug staat.'],
    ['Good morning met barbell', 'barbell', 3, 'c', 'hamstrings,gluteus-maximus', 'onderrug,heup',
      'Leg een lichte stang op je bovenrug.|Buig je knieën licht.|Duw je heupen naar achteren tot je romp bijna horizontaal is.|Kom rechtop door je heupen naar voren te duwen.',
      'Te zwaar starten.|Je rug laten bollen.', 'Begin met een lege stang tot je techniek goed zit.']
  ],

  /* ---------------- BICEPS ---------------- */
  'biceps-lang': [
    ['Incline dumbbell curl', 'dumbbell', 2, 'g', 'brachialis,onderarm', 'schouder,elleboog',
      'Zet een bank op 45 tot 60 graden en leun achterover.|Laat je armen recht naar beneden hangen.|Krul de dumbbells omhoog zonder je bovenarm te bewegen.|Laat langzaam zakken tot je armen gestrekt zijn.',
      'Je ellebogen naar voren brengen.|Je schouders van de bank halen.', 'Neem een lichter gewicht dan bij een gewone curl.'],
    ['Dumbbell curl', 'dumbbell', 1, '', 'brachialis,onderarm', 'elleboog',
      'Sta recht met een dumbbell in elke hand.|Krul het gewicht omhoog en draai je handpalm naar boven.|Knijp je biceps samen bovenaan.|Laat langzaam zakken.',
      'Zwaaien met je heupen.|Je ellebogen naar voren laten schuiven.', 'Houd je ellebogen tegen je zij geplakt.'],
    ['Barbell curl met smalle greep', 'barbell', 1, '', 'brachialis,onderarm', 'pols,elleboog',
      'Neem de stang iets smaller dan schouderbreedte vast met je handpalmen naar voren.|Sta recht en span je buik op.|Krul de stang naar je borst.|Laat hem gecontroleerd zakken.',
      'Achterover leunen.|De stang laten vallen in plaats van zakken.', 'Een EZ-stang is comfortabeler voor je polsen.'],
    ['Kabel curl achter het lichaam', 'kabel', 2, '', 'brachialis', 'elleboog,schouder',
      'Zet de katrol laag en ga er met je rug naartoe staan.|Neem het handvat vast en zet een stap naar voren, zodat je arm achter je lichaam hangt.|Krul je hand naar je schouder.|Laat traag terugkeren en wissel van kant.',
      'Je elleboog mee naar voren laten komen.|Je romp draaien.', 'De rek achteraan maakt deze oefening extra doeltreffend.'],
    ['Curl met handdoek en eigen been', 'lichaam', 1, '', 'onderarm,brachialis', 'elleboog',
      'Ga zitten en leg een handdoek onder je voet.|Neem de uiteinden vast met je handpalmen omhoog.|Krul je handen omhoog terwijl je met je been tegendruk geeft.|Laat je been langzaam winnen en zak terug.',
      'Te weinig tegendruk geven.|Je rug rond maken.', 'Jij bepaalt de weerstand: duw harder met je been voor een zwaardere set.']
  ],
  'biceps-kort': [
    ['Preacher curl met machine', 'machine', 1, '', 'brachialis', 'elleboog',
      'Stel de zitting zo in dat je oksels tegen de rand van het kussen komen.|Leg je bovenarmen plat op het kussen.|Krul de handvatten omhoog.|Laat langzaam zakken tot je armen bijna gestrekt zijn.',
      'Je bovenarmen van het kussen tillen.|Onderaan te snel strekken.', 'Stop net voor je armen volledig gestrekt zijn om je pezen te sparen.'],
    ['Concentration curl', 'dumbbell', 1, '', 'brachialis', 'elleboog',
      'Ga zitten met je benen open en een dumbbell in één hand.|Laat je elleboog tegen de binnenkant van je dij rusten.|Krul het gewicht naar je schouder.|Laat rustig zakken en wissel van kant.',
      'Met je schouder meehelpen.|Je elleboog van je been laten komen.', 'Kijk naar je biceps: dat helpt om hem echt te voelen.'],
    ['Barbell curl met brede greep', 'barbell', 1, '', 'onderarm', 'pols,elleboog',
      'Neem de stang breder dan schouderbreedte vast.|Houd je ellebogen dicht bij je lichaam.|Krul de stang omhoog.|Laat hem in drie seconden zakken.',
      'Zwaaien met je rug.|Je polsen naar achteren laten knikken.', 'Sta met je rug tegen een muur als je de neiging hebt om te zwaaien.'],
    ['Kabel curl', 'kabel', 1, '', 'brachialis,onderarm', 'elleboog',
      'Zet de katrol laag met een rechte stang of EZ-stang.|Sta recht met je ellebogen naast je lichaam.|Krul de stang naar je schouders.|Laat langzaam zakken zonder het gewicht neer te zetten.',
      'Te ver van de katrol staan.|Je ellebogen optillen.', 'De constante spanning maakt dit een goede afsluiter.'],
    ['Spider curl', 'dumbbell', 2, 'g', 'brachialis', 'elleboog',
      'Ga met je borst op een schuine bank liggen.|Laat je armen recht naar beneden hangen.|Krul de dumbbells omhoog.|Laat traag zakken.',
      'Je bovenarmen naar achteren trekken.|Een te zwaar gewicht nemen.', 'Je kan hier bijna niet vals spelen: begin dus licht.']
  ],
  brachialis: [
    ['Hammer curl', 'dumbbell', 1, '', 'biceps-lang,onderarm', 'elleboog',
      'Houd de dumbbells naast je lichaam met je handpalmen naar elkaar.|Krul ze omhoog zonder je handen te draaien.|Wacht even bovenaan.|Laat langzaam zakken.',
      'Je ellebogen naar voren brengen.|Zwaaien met je romp.', 'Deze greep is vaak zachter voor gevoelige polsen.'],
    ['Kabel hammer curl met touw', 'kabel', 1, '', 'biceps-lang,onderarm', 'elleboog',
      'Bevestig een touw aan de lage katrol.|Neem het vast met je handpalmen naar elkaar.|Krul het touw omhoog en trek de uiteinden licht uit elkaar.|Laat gecontroleerd zakken.',
      'Je schouders naar voren rollen.|Te snel bewegen.', 'Houd je polsen de hele tijd recht.'],
    ['Reverse curl met barbell', 'barbell', 2, '', 'onderarm,biceps', 'pols,elleboog',
      'Neem de stang vast met je handpalmen naar beneden.|Houd je ellebogen tegen je zij.|Krul de stang omhoog tot borsthoogte.|Laat langzaam zakken.',
      'Je polsen laten doorhangen.|Te veel gewicht nemen.', 'Gebruik ongeveer de helft van je gewone curlgewicht.'],
    ['Zottman curl', 'dumbbell', 2, '', 'biceps,onderarm', 'pols,elleboog',
      'Krul de dumbbells omhoog met je handpalmen naar boven.|Draai bovenaan je handen om, met de palmen naar beneden.|Laat de dumbbells in deze greep zakken.|Draai onderaan weer terug.',
      'De draai halverwege maken.|Te snel zakken.', 'Zo train je biceps en onderarmen in één oefening.']
  ],

  /* ---------------- TRICEPS ---------------- */
  'triceps-lang': [
    ['Overhead extension met dumbbell', 'dumbbell', 1, '', 'triceps-mediaal', 'elleboog,schouder',
      'Houd één dumbbell met twee handen boven je hoofd.|Houd je ellebogen naast je oren.|Laat de dumbbell achter je hoofd zakken.|Strek je armen weer uit.',
      'Je ellebogen naar buiten laten wijzen.|Je rug hol trekken.', 'Doe deze oefening zittend als je rug snel hol wordt.'],
    ['Overhead extension met kabel', 'kabel', 1, '', 'triceps-lateraal', 'elleboog,schouder',
      'Zet de katrol laag of op heuphoogte met een touw en draai je rug ernaartoe.|Breng het touw achter je hoofd en leun licht voorover.|Strek je armen naar voren en boven je hoofd.|Ga langzaam terug tot je een goede rek voelt.',
      'Je bovenarmen bewegen.|Met je lichaam duwen.', 'De lange kop werkt het hardst met je armen boven je hoofd.'],
    ['Skull crusher', 'barbell', 2, '', 'triceps-mediaal', 'elleboog,pols',
      'Ga op een bank liggen met een EZ-stang boven je borst.|Kantel je bovenarmen licht naar achteren.|Buig je ellebogen en laat de stang achter je kruin zakken.|Strek je armen weer uit.',
      'Je ellebogen wijd laten uitwaaieren.|De stang naar je voorhoofd laten vallen.', 'Laat de stang net achter je hoofd zakken: dat spaart je ellebogen.'],
    ['Triceps kickback', 'dumbbell', 1, '', 'schouder-achter', 'elleboog',
      'Buig voorover met een rechte rug en je bovenarmen langs je romp.|Houd je ellebogen in 90 graden.|Strek je armen naar achteren.|Wacht even en buig rustig terug.',
      'Je bovenarmen laten zakken.|De dumbbells zwaaien.', 'Een licht gewicht met volledige strekking werkt het best.'],
    ['Triceps extension tegen de muur', 'lichaam', 1, '', 'buik,schouder-voor', 'elleboog,pols',
      'Zet je handen op schouderhoogte tegen een muur of aanrecht.|Stap achteruit tot je lichaam schuin en recht is.|Buig alleen je ellebogen en breng je voorhoofd naar je handen.|Strek je armen weer uit.',
      'Je heupen naar achteren steken.|Je ellebogen opzij laten gaan.', 'Hoe lager je handen staan, hoe zwaarder het wordt.']
  ],
  'triceps-lateraal': [
    ['Triceps pushdown met touw', 'kabel', 1, '', 'triceps-mediaal', 'elleboog',
      'Zet de katrol hoog en neem het touw vast.|Houd je ellebogen tegen je lichaam.|Duw het touw naar beneden en trek de uiteinden uit elkaar.|Laat langzaam terugkeren tot borsthoogte.',
      'Je ellebogen naar voren laten komen.|Met je bovenlichaam duwen.', 'Span je triceps een seconde hard op onderaan.'],
    ['Triceps pushdown met stang', 'kabel', 1, '', 'triceps-mediaal', 'elleboog,pols',
      'Hang een rechte of V-vormige stang aan de hoge katrol.|Sta recht met je ellebogen naast je lichaam.|Duw de stang naar beneden tot je armen gestrekt zijn.|Laat gecontroleerd terugkomen.',
      'Over de stang gaan hangen.|Je polsen buigen.', 'Met een stang kan je meestal meer gewicht aan dan met een touw.'],
    ['Diamond push-up', 'lichaam', 2, 'c', 'middenborst,schouder-voor', 'pols,elleboog',
      'Zet je handen onder je borst met je duimen en wijsvingers tegen elkaar.|Span je lichaam op tot een rechte lijn.|Zak tot je borst je handen bijna raakt.|Duw jezelf omhoog.',
      'Je ellebogen opzij laten wijzen.|Je heupen laten zakken.', 'Doe ze eerst op je knieën als de gewone variant te zwaar is.'],
    ['Tate press', 'dumbbell', 2, '', 'triceps-mediaal,middenborst', 'elleboog',
      'Ga op je rug op de grond of een bank liggen met de dumbbells boven je borst.|Draai je handpalmen naar je voeten.|Buig je ellebogen opzij en laat de dumbbells naar je borst zakken.|Strek je armen weer uit.',
      'De dumbbells op je borst laten vallen.|Te zwaar beginnen.', 'Houd de dumbbells de hele tijd dicht bij elkaar.'],
    ['Triceps extension machine', 'machine', 1, '', 'triceps-mediaal', 'elleboog',
      'Stel de zitting in en leg je bovenarmen op het kussen.|Neem de handvatten vast.|Strek je armen volledig uit.|Laat langzaam terugkeren.',
      'Je ellebogen van het kussen tillen.|Het gewicht laten neerkomen.', 'Zorg dat je ellebogen op dezelfde hoogte zitten als het draaipunt.']
  ],
  'triceps-mediaal': [
    ['Bankdrukken met smalle greep', 'barbell', 2, 'c', 'middenborst,schouder-voor', 'pols,elleboog,schouder',
      'Ga op de bank liggen en neem de stang op schouderbreedte vast.|Houd je ellebogen dicht bij je lichaam.|Laat de stang zakken naar je onderborst.|Duw de stang weer omhoog.',
      'Je handen te dicht bij elkaar zetten.|Je ellebogen naar buiten duwen.', 'Schouderbreedte is smal genoeg. Nog smaller belast je polsen.'],
    ['Pushdown met omgekeerde greep', 'kabel', 2, '', 'triceps-lateraal,onderarm', 'elleboog,pols',
      'Neem de stang aan de hoge katrol vast met je handpalmen naar boven.|Houd je ellebogen tegen je zij.|Duw de stang naar beneden tot je armen gestrekt zijn.|Laat langzaam omhoog komen.',
      'De stang uit je vingers laten glijden.|Je ellebogen bewegen.', 'Gebruik een lichter gewicht dan bij de gewone pushdown.'],
    ['Bench dips', 'lichaam', 1, 'c', 'schouder-voor,onderborst', 'schouder,pols,elleboog',
      'Zet je handen op de rand van een stevige bank of stoel achter je.|Schuif je billen van de rand.|Buig je ellebogen tot ongeveer 90 graden.|Duw jezelf weer omhoog.',
      'Te diep zakken, wat je schouders belast.|Je billen ver van de bank houden.', 'Buig je knieën om de oefening lichter te maken.'],
    ['Floor press met smalle greep', 'dumbbell', 1, 'c', 'middenborst,schouder-voor', 'elleboog',
      'Ga op je rug liggen met de dumbbells boven je borst, handpalmen naar elkaar.|Laat je ellebogen langs je lichaam zakken.|Raak met je bovenarmen zacht de grond.|Duw de dumbbells weer omhoog.',
      'Je ellebogen naar buiten laten gaan.|Je armen op de grond ploffen.', 'Denk bij het duwen aan het strekken van je ellebogen.']
  ],

  /* ---------------- ONDERARMEN ---------------- */
  onderarm: [
    ['Polscurl met dumbbell', 'dumbbell', 1, '', '', 'pols',
      'Ga zitten en laat je onderarmen op je bovenbenen rusten, handpalmen omhoog.|Laat de dumbbells zakken door je polsen te strekken.|Krul je polsen omhoog.|Laat langzaam zakken.',
      'Je onderarmen optillen.|Te snel bewegen.', 'Werk met 12 tot 20 herhalingen en een licht gewicht.'],
    ['Omgekeerde polscurl', 'dumbbell', 1, '', '', 'pols',
      'Laat je onderarmen op je bovenbenen rusten met je handpalmen naar beneden.|Laat je handen zakken.|Til de rug van je handen op.|Zak rustig terug.',
      'Een te zwaar gewicht gebruiken.|Je ellebogen bewegen.', 'Goed tegen overbelasting van je ellebogen als je veel trekt.'],
    ['Barbell polscurl achter de rug', 'barbell', 2, '', '', 'pols',
      'Sta recht en houd de stang achter je bovenbenen vast.|Laat de stang naar je vingertoppen rollen.|Krul je vingers en polsen omhoog.|Laat langzaam zakken.',
      'Met je ellebogen trekken.|De stang laten vallen.', 'Gebruik een rek, zodat je de stang veilig kan oppakken.'],
    ['Dead hang', 'lichaam', 1, 'gt', 'lats', 'schouder',
      'Neem een optrekstang op schouderbreedte vast.|Laat je lichaam rustig hangen.|Trek je schouders licht naar beneden.|Houd vast zolang je greep goed blijft.',
      'Volledig in je schoudergewrichten hangen.|Zwaaien.', 'Probeer elke week vijf seconden langer te hangen.'],
    ['Kabel polscurl', 'kabel', 1, '', '', 'pols',
      'Ga voor de lage katrol zitten en laat je onderarmen op je bovenbenen rusten.|Neem de stang vast met je handpalmen omhoog.|Krul je polsen omhoog.|Laat langzaam zakken.',
      'Je greep openen tijdens de set.|Met je armen helpen.', 'De kabel zorgt voor spanning over de hele beweging.'],
    ['Handdoek wringen', 'lichaam', 1, 't', 'biceps', 'pols',
      'Rol een handdoek op en neem hem met beide handen vast.|Strek je armen licht gebogen voor je uit.|Wring de handdoek zo hard mogelijk in één richting.|Wissel daarna van richting.',
      'Je schouders optrekken.|Te zacht wringen.', 'Een dikke of natte handdoek maakt het zwaarder.']
  ],

  /* ---------------- BUIK ---------------- */
  bovenbuik: [
    ['Crunch', 'lichaam', 1, '', 'buik-schuin', 'nek',
      'Ga op je rug liggen met gebogen knieën.|Leg je handen licht tegen je slapen.|Rol je schouders van de grond.|Zak langzaam terug.',
      'Aan je nek trekken.|Helemaal rechtkomen met snelheid.', 'Houd een vuist afstand tussen je kin en je borst.'],
    ['Kabel crunch', 'kabel', 2, '', 'buik-schuin', 'onderrug',
      'Kniel voor een hoge katrol met een touw naast je hoofd.|Houd je heupen stil.|Rol je bovenlichaam naar beneden alsof je een bal oprolt.|Kom langzaam terug.',
      'Met je armen trekken.|Op je hielen gaan zitten.', 'Breng je ribben naar je bekken: dat is de hele beweging.'],
    ['Crunch machine', 'machine', 1, '', 'onderbuik', 'onderrug',
      'Stel de zitting in en neem de handvatten vast.|Druk je rug tegen het kussen.|Rol je bovenlichaam naar voren.|Laat gecontroleerd terugkomen.',
      'Met je armen duwen.|Te veel gewicht gebruiken.', 'Adem uit terwijl je samentrekt.'],
    ['Plank', 'lichaam', 1, 't', 'onderbuik,schouder-voor,gluteus-maximus', '',
      'Steun op je onderarmen en tenen met je ellebogen onder je schouders.|Maak een rechte lijn van hoofd tot hielen.|Span je buik en billen op.|Blijf rustig ademen.',
      'Je heupen laten zakken of te hoog houden.|Je adem inhouden.', 'Liever 20 seconden strak dan een minuut slordig.'],
    ['Crunch met dumbbell', 'dumbbell', 2, '', 'buik-schuin', 'nek',
      'Ga op je rug liggen en houd een dumbbell tegen je borst.|Zet je voeten plat op de grond.|Rol je schouders van de grond.|Zak langzaam terug.',
      'Het gewicht met je armen optillen.|Te snel zakken.', 'Adem volledig uit bovenaan voor een hardere samentrekking.']
  ],
  onderbuik: [
    ['Reverse crunch', 'lichaam', 1, '', 'bovenbuik', '',
      'Ga op je rug liggen met je knieën boven je heupen.|Druk je onderrug in de grond.|Rol je bekken op en breng je knieën naar je borst.|Laat je benen langzaam zakken.',
      'Met je benen zwaaien.|Je onderrug laten loskomen bij het zakken.', 'De beweging is klein: je bekken kantelt, je benen volgen.'],
    ['Liggende beenheffing', 'lichaam', 2, '', 'bovenbuik', 'onderrug,heup',
      'Ga op je rug liggen met je benen gestrekt en je handen naast je heupen.|Druk je onderrug in de grond.|Hef je benen tot ze recht omhoog wijzen.|Laat ze traag zakken tot net boven de grond.',
      'Je onderrug hol trekken.|Je benen laten vallen.', 'Buig je knieën licht als je rug van de grond komt.'],
    ['Hanging leg raise', 'lichaam', 3, 'g', 'bovenbuik,onderarm', 'schouder,heup',
      'Hang aan een optrekstang met gestrekte armen.|Span je buik op en kantel je bekken.|Hef je benen of knieën tot heuphoogte of hoger.|Laat langzaam zakken zonder te zwaaien.',
      'Zwaaien met je hele lichaam.|Alleen je heupen buigen zonder je bekken te kantelen.', 'Begin met gebogen knieën.'],
    ['Dead bug', 'lichaam', 1, '', 'bovenbuik,buik-schuin', '',
      'Ga op je rug liggen met je armen omhoog en je knieën boven je heupen.|Druk je onderrug in de grond.|Laat je rechterarm en linkerbeen tegelijk zakken.|Ga terug en wissel van kant.',
      'Je onderrug laten loskomen.|Te snel wisselen.', 'Adem uit terwijl je arm en been zakken.'],
    ['Mountain climbers', 'lichaam', 1, 't', 'schouder-voor,quadriceps,buik-schuin', 'pols',
      'Ga in push-uphouding staan.|Breng één knie snel naar je borst.|Wissel meteen van been.|Blijf afwisselen in een vlot tempo.',
      'Je heupen omhoog laten komen.|Op je tenen stuiteren.', 'Ideaal om ook je hartslag omhoog te brengen.']
  ],
  'buik-schuin': [
    ['Russian twist', 'lichaam', 1, '', 'bovenbuik', 'onderrug',
      'Ga zitten met gebogen knieën en leun licht achterover.|Houd je handen samen voor je borst.|Draai je romp naar rechts.|Draai daarna naar links.',
      'Alleen je armen bewegen.|Je rug rond maken.', 'Neem een dumbbell of fles water vast om het zwaarder te maken.'],
    ['Side plank', 'lichaam', 1, 't', 'gluteus-medius,schouder-zij', 'schouder',
      'Ga op je zij liggen en steun op je onderarm.|Zet je elleboog recht onder je schouder.|Til je heupen op tot je lichaam recht is.|Houd vast en wissel daarna van kant.',
      'Je heupen laten zakken.|Naar voren draaien.', 'Steun op je onderste knie als het te zwaar is.'],
    ['Bicycle crunch', 'lichaam', 1, '', 'bovenbuik,onderbuik', 'nek',
      'Ga op je rug liggen met je handen bij je slapen.|Til je schouders en benen op.|Breng je rechterelleboog naar je linkerknie terwijl je je andere been strekt.|Wissel rustig van kant.',
      'Aan je hoofd trekken.|Te snel trappen.', 'Draai vanuit je ribben, niet vanuit je ellebogen.'],
    ['Houthakker met kabel', 'kabel', 2, '', 'schouder-voor,bovenbuik', 'onderrug',
      'Zet de katrol hoog en ga er zijdelings naast staan.|Neem het handvat met twee handen vast.|Trek de kabel schuin naar beneden naar je andere heup.|Ga gecontroleerd terug en wissel na de set van kant.',
      'Alleen met je armen trekken.|Je onderrug forceren in de draai.', 'Laat je achterste voet meedraaien.'],
    ['Pallof press', 'kabel', 1, '', 'bovenbuik,gluteus-medius', '',
      'Zet de katrol op borsthoogte en ga er zijdelings naast staan.|Houd het handvat met twee handen tegen je borst.|Duw je handen recht naar voren zonder te draaien.|Houd twee seconden vast en keer terug.',
      'Je laten meetrekken door de kabel.|Je schouders optrekken.', 'Het doel is om juist níét te bewegen.'],
    ['Side bend met dumbbell', 'dumbbell', 1, '', 'onderrug', 'onderrug',
      'Sta recht met een dumbbell in één hand.|Buig langzaam opzij naar de kant van het gewicht.|Kom recht door je andere zij aan te spannen.|Wissel na de set van kant.',
      'In beide handen een gewicht houden.|Naar voren leunen.', 'Beweeg alsof je tussen twee muren staat.']
  ],

  /* ---------------- BILSPIEREN ---------------- */
  'gluteus-maximus': [
    ['Hip thrust met barbell', 'barbell', 2, 'c', 'hamstrings,quadriceps', 'heup',
      'Zit op de grond met je bovenrug tegen een bank en de stang op je heupen.|Zet je voeten plat neer op heupbreedte.|Duw je heupen omhoog tot je romp horizontaal is.|Knijp je billen samen en zak langzaam.',
      'Je onderrug overstrekken bovenaan.|Je voeten te ver weg zetten.', 'Gebruik een kussen rond de stang om je heupen te beschermen.'],
    ['Glute bridge', 'lichaam', 1, 'c', 'hamstrings,buik', '',
      'Ga op je rug liggen met gebogen knieën en je voeten op heupbreedte.|Span je buik op.|Duw je heupen omhoog via je hielen.|Houd even vast en zak rustig.',
      'Je rug hol trekken.|Op je tenen duwen.', 'Doe het met één been als het te makkelijk wordt.'],
    ['Hip thrust met dumbbell', 'dumbbell', 1, 'c', 'hamstrings,quadriceps', 'heup',
      'Laat je bovenrug tegen een zetel of bank steunen.|Leg een dumbbell op je heupen en houd hem vast.|Duw je heupen omhoog tot je romp recht is.|Zak gecontroleerd.',
      'Je kin naar boven laten wijzen.|Te snel bewegen.', 'Kijk vooruit en houd je kin licht ingetrokken.'],
    ['Step-up met dumbbells', 'dumbbell', 1, 'c', 'quadriceps,hamstrings', 'knie',
      'Sta voor een stevige bank of trede met de dumbbells naast je.|Zet één voet volledig op de verhoging.|Duw jezelf omhoog via je hiel.|Stap langzaam terug en wissel na de set van been.',
      'Afzetten met je onderste been.|Je knie naar binnen laten vallen.', 'Leun licht voorover om je billen meer te laten werken.'],
    ['Kabel pull-through', 'kabel', 1, 'c', 'hamstrings', 'onderrug,heup',
      'Zet de katrol laag en ga er met je rug naartoe staan.|Neem het touw tussen je benen door vast.|Duw je heupen naar achteren met een rechte rug.|Kom recht door je billen krachtig aan te spannen.',
      'Met je armen trekken.|Door je knieën zakken in plaats van je heupen te buigen.', 'Een goede oefening om de heupbeweging van de deadlift te leren.'],
    ['Kabel kickback', 'kabel', 1, '', 'hamstrings', '',
      'Bevestig een enkelband aan de lage katrol.|Houd je vast en leun licht voorover.|Duw je been gestrekt naar achteren.|Laat langzaam terugkeren en wissel van been.',
      'Je onderrug hol trekken.|Met je been zwaaien.', 'Een kleine beweging met controle werkt beter dan een grote zwaai.'],
    ['Donkey kick', 'lichaam', 1, '', 'hamstrings,buik', '',
      'Ga op handen en knieën zitten.|Houd je knie in 90 graden gebogen.|Duw je voetzool richting het plafond.|Zak terug en wissel na de set van been.',
      'Je rug hol trekken.|Je heup opendraaien.', 'Stop zodra je bovenbeen in het verlengde van je rug ligt.']
  ],
  'gluteus-medius': [
    ['Abductor machine', 'machine', 1, '', 'gluteus-maximus', 'heup',
      'Ga zitten met de kussens tegen de buitenkant van je knieën.|Houd je rug recht.|Duw je benen open.|Laat ze langzaam terugkomen.',
      'Het gewicht laten terugklappen.|Schokkend bewegen.', 'Leun licht voorover om je billen meer te voelen.'],
    ['Zijwaartse beenheffing', 'lichaam', 1, '', 'gluteus-maximus', '',
      'Ga op je zij liggen met je benen gestrekt op elkaar.|Houd je heupen recht boven elkaar.|Til je bovenste been op.|Laat traag zakken en wissel na de set van kant.',
      'Naar achteren rollen.|Je voet naar boven draaien.', 'Wijs met je tenen licht naar de grond.'],
    ['Clamshell', 'lichaam', 1, '', 'gluteus-maximus', '',
      'Ga op je zij liggen met gebogen knieën en je voeten op elkaar.|Houd je voeten tegen elkaar.|Open je bovenste knie.|Sluit langzaam en wissel na de set van kant.',
      'Je bekken mee laten draaien.|Te snel bewegen.', 'Een weerstandsband rond je knieën maakt het zwaarder.'],
    ['Kabel heupabductie', 'kabel', 1, '', 'gluteus-maximus', 'heup',
      'Bevestig een enkelband aan de lage katrol en ga er zijdelings naast staan.|Houd je vast voor het evenwicht.|Breng je buitenste been opzij.|Laat langzaam terugkeren en wissel van kant.',
      'Je romp naar de andere kant gooien.|Je heup optrekken.', 'Houd je standbeen licht gebogen.'],
    ['Curtsy lunge met dumbbells', 'dumbbell', 2, 'c', 'quadriceps,adductoren', 'knie,heup',
      'Sta recht met de dumbbells naast je lichaam.|Stap met één been schuin achter je andere been.|Zak door beide knieën.|Duw jezelf terug en wissel van kant.',
      'Je voorste knie naar binnen laten vallen.|Te ver kruisen.', 'Oefen eerst zonder gewicht voor je evenwicht.'],
    ['Fire hydrant', 'lichaam', 1, '', 'gluteus-maximus,buik', '',
      'Ga op handen en knieën zitten.|Houd je knie gebogen.|Til je been opzij tot heuphoogte.|Zak rustig terug en wissel na de set van kant.',
      'Met je romp meedraaien.|Je ellebogen buigen.', 'Houd je gewicht gelijk verdeeld over beide handen.']
  ],

  /* ---------------- BENEN ---------------- */
  quadriceps: [
    ['Back squat', 'barbell', 2, 'c', 'gluteus-maximus,hamstrings,onderrug', 'knie,onderrug,heup',
      'Leg de stang op je bovenrug en zet je voeten op schouderbreedte.|Span je buik op en adem in.|Zak door je heupen en knieën tot je bovenbenen minstens horizontaal zijn.|Duw jezelf omhoog via je hele voet.',
      'Je knieën naar binnen laten vallen.|Je hielen van de grond laten komen.|Je rug bol maken onderaan.', 'Stel de veiligheidssteunen in op net onder je laagste punt.'],
    ['Leg press', 'machine', 1, 'c', 'gluteus-maximus,hamstrings', 'knie',
      'Ga zitten met je rug en billen tegen het kussen.|Zet je voeten op schouderbreedte op het platform.|Laat het platform zakken tot je knieën ongeveer 90 graden gebogen zijn.|Duw het weg zonder je knieën op slot te zetten.',
      'Je onderrug laten loskomen onderaan.|Je knieën volledig op slot duwen.', 'Zet je voeten lager op het platform om je quadriceps meer te belasten.'],
    ['Goblet squat', 'dumbbell', 1, 'c', 'gluteus-maximus,buik', 'knie',
      'Houd een dumbbell rechtop tegen je borst.|Zet je voeten op schouderbreedte.|Zak tussen je knieën met een rechte rug.|Duw jezelf weer omhoog.',
      'Voorover leunen.|Je hielen optillen.', 'De beste oefening om goed te leren squatten.'],
    ['Front squat', 'barbell', 3, 'c', 'gluteus-maximus,buik', 'knie,pols,schouder',
      'Laat de stang op de voorkant van je schouders rusten met je ellebogen hoog.|Zet je voeten op schouderbreedte.|Zak recht naar beneden.|Duw jezelf omhoog en houd je ellebogen hoog.',
      'Je ellebogen laten zakken.|Je bovenrug rond maken.', 'Kruis je armen over de stang als je polsen stijf zijn.'],
    ['Leg extension', 'machine', 1, '', '', 'knie',
      'Stel de machine zo in dat je knie gelijk staat met het draaipunt.|Leg het kussen net boven je enkels.|Strek je benen volledig.|Laat langzaam zakken in drie seconden.',
      'Je billen optillen.|Het gewicht omhoog schoppen.', 'Houd één seconde vast als je benen gestrekt zijn.'],
    ['Bulgarian split squat', 'dumbbell', 2, 'c', 'gluteus-maximus,hamstrings,adductoren', 'knie,heup',
      'Zet je achterste voet op een bank of stoel.|Houd de dumbbells naast je lichaam.|Zak recht naar beneden tot je voorste bovenbeen horizontaal is.|Duw jezelf omhoog en wissel na de set van been.',
      'Te dicht bij de bank staan.|Afduwen met je achterste been.', 'Begin met je zwakste been.'],
    ['Walking lunge met dumbbells', 'dumbbell', 1, 'c', 'gluteus-maximus,hamstrings', 'knie',
      'Sta recht met een dumbbell in elke hand.|Zet een grote stap naar voren en zak door beide knieën.|Duw via je voorste hiel.|Stap meteen door met je andere been.',
      'Te kleine stappen nemen.|Met je knie op de grond botsen.', 'Houd je romp recht en je blik vooruit.'],
    ['Squat zonder gewicht', 'lichaam', 1, 'c', 'gluteus-maximus,hamstrings', 'knie',
      'Zet je voeten op schouderbreedte met je tenen licht naar buiten.|Strek je armen voor je uit.|Zak alsof je op een stoel gaat zitten.|Duw jezelf omhoog via je hele voet.',
      'Je knieën naar binnen laten vallen.|Je hielen optillen.', 'Zak in drie tellen om het zonder gewicht toch zwaar te maken.'],
    ['Achterwaartse lunge', 'lichaam', 1, 'c', 'gluteus-maximus,hamstrings', 'knie',
      'Sta recht met je handen op je heupen.|Zet een grote stap naar achteren.|Zak tot je achterste knie bijna de grond raakt.|Duw jezelf terug en wissel van been.',
      'Je voorste hiel optillen.|Je evenwicht verliezen door een te smalle stand.', 'Deze variant is zachter voor je knieën dan een voorwaartse lunge.'],
    ['Wall sit', 'lichaam', 1, 't', 'gluteus-maximus', 'knie',
      'Ga met je rug tegen een muur staan.|Zak tot je knieën 90 graden gebogen zijn.|Druk je onderrug tegen de muur.|Houd deze houding vast.',
      'Met je handen op je benen steunen.|Te hoog blijven zitten.', 'Verdeel je gewicht over je hele voet.']
  ],
  hamstrings: [
    ['Romanian deadlift met barbell', 'barbell', 2, 'c', 'gluteus-maximus,onderrug', 'onderrug,heup',
      'Sta recht met de stang voor je bovenbenen.|Duw je heupen naar achteren met licht gebogen knieën.|Laat de stang langs je benen zakken tot je rek voelt.|Kom recht door je heupen naar voren te duwen.',
      'Je rug rond maken.|Door je knieën zakken zoals bij een squat.', 'Stop zodra je heupen niet verder naar achteren kunnen.'],
    ['Romanian deadlift met dumbbells', 'dumbbell', 1, 'c', 'gluteus-maximus,onderrug', 'onderrug,heup',
      'Sta recht met een dumbbell in elke hand.|Duw je heupen naar achteren met een rechte rug.|Laat de dumbbells dicht langs je benen zakken.|Kom recht en knijp je billen samen.',
      'De dumbbells te ver van je benen houden.|Te diep zakken met een ronde rug.', 'Doe alsof je met je billen een deur dichtduwt.'],
    ['Liggende leg curl', 'machine', 1, '', 'kuiten', 'knie',
      'Ga op je buik liggen met het kussen net boven je hielen.|Druk je heupen in de bank.|Krul je hielen naar je billen.|Laat langzaam zakken.',
      'Je heupen optillen.|Het gewicht laten vallen.', 'Houd je tenen opgetrokken voor meer kracht.'],
    ['Zittende leg curl', 'machine', 1, '', 'kuiten', 'knie',
      'Stel de machine zo in dat je knie gelijk staat met het draaipunt.|Klem het kussen vast boven je knieën.|Trek je hielen naar beneden en achteren.|Laat gecontroleerd terugkeren.',
      'Onderuitzakken.|Te snel terugkomen.', 'Leun licht voorover voor extra rek in je hamstrings.'],
    ['Single-leg RDL met dumbbell', 'dumbbell', 2, 'c', 'gluteus-maximus,gluteus-medius', 'onderrug,enkel',
      'Sta op één been met een dumbbell in de andere hand.|Buig je heup en breng je vrije been naar achteren.|Houd je rug en heupen recht.|Kom terug omhoog en wissel na de set van been.',
      'Je heup opendraaien.|Je standbeen volledig op slot zetten.', 'Houd je met je vrije hand vast aan een muur als je wiebelt.'],
    ['Nordic hamstring curl', 'lichaam', 3, '', 'gluteus-maximus,kuiten', 'knie',
      'Kniel op een mat en haak je voeten vast onder iets stevigs.|Houd je heupen gestrekt.|Laat je lichaam zo langzaam mogelijk naar voren zakken.|Vang jezelf op met je handen en duw terug.',
      'Je heupen buigen.|Je laten vallen zonder te remmen.', 'Enkel het langzaam zakken is al heel doeltreffend.'],
    ['Glijdende leg curl met handdoek', 'lichaam', 1, '', 'gluteus-maximus', 'knie',
      'Ga op je rug liggen met je hielen op een handdoek op een gladde vloer.|Til je heupen op.|Schuif je hielen langzaam van je weg.|Trek ze weer naar je billen.',
      'Je heupen laten zakken.|Te snel wegglijden.', 'Doe eerst alleen het wegschuiven als het volledig te zwaar is.'],
    ['Bridge walkout', 'lichaam', 1, '', 'gluteus-maximus,buik', '',
      'Ga in een glute bridge liggen met je heupen hoog.|Wandel met kleine stapjes op je hielen van je weg.|Stop als je benen bijna gestrekt zijn.|Wandel weer terug.',
      'Je heupen laten doorzakken.|Te grote stappen nemen.', 'Hoe verder je wandelt, hoe zwaarder het wordt.']
  ],
  adductoren: [
    ['Adductor machine', 'machine', 1, '', '', 'heup',
      'Ga zitten met de kussens tegen de binnenkant van je knieën.|Stel een stand in waarbij je lichte rek voelt.|Druk je benen samen.|Laat ze langzaam opengaan.',
      'De kussens laten terugschieten.|De stand te wijd zetten.', 'Begin licht: je liezen zijn gevoelig voor overbelasting.'],
    ['Sumo squat met dumbbell', 'dumbbell', 1, 'c', 'gluteus-maximus,quadriceps', 'knie,heup',
      'Zet je voeten breed met je tenen naar buiten.|Houd één dumbbell tussen je benen.|Zak met een rechte rug.|Duw jezelf omhoog en knijp je benen samen.',
      'Je knieën naar binnen laten vallen.|Voorover buigen.', 'Duw je knieën in de richting van je tenen.'],
    ['Kabel heupadductie', 'kabel', 1, '', '', 'heup',
      'Bevestig een enkelband aan de lage katrol aan het been het dichtst bij de katrol.|Houd je vast voor het evenwicht.|Trek je been naar je standbeen toe.|Laat langzaam terugkeren en wissel van kant.',
      'Met je romp meebewegen.|Te veel gewicht gebruiken.', 'Houd de beweging klein en gecontroleerd.'],
    ['Zijwaartse lunge', 'lichaam', 1, 'c', 'quadriceps,gluteus-medius', 'knie,heup',
      'Sta recht met je voeten samen.|Zet een grote stap opzij en zak door die knie.|Houd je andere been gestrekt.|Duw jezelf terug en wissel van kant.',
      'Je hiel optillen.|Je knie naar binnen laten vallen.', 'Duw je heup naar achteren alsof je gaat zitten.'],
    ['Copenhagen plank', 'lichaam', 3, 't', 'buik-schuin', 'heup,knie',
      'Ga op je zij liggen met je bovenste been op een bank of stoel.|Steun op je onderarm.|Til je heupen op tot je lichaam recht is.|Houd vast en wissel van kant.',
      'Je heupen laten hangen.|Meteen met je enkel op de bank beginnen.', 'Steun eerst met je knie op de bank: dat is veel lichter.'],
    ['Liggende adductie', 'lichaam', 1, '', '', '',
      'Ga op je zij liggen en zet je bovenste voet voor je onderste knie.|Strek je onderste been.|Til je onderste been op.|Laat traag zakken en wissel na de set van kant.',
      'Je been optillen met een zwaai.|Achterover rollen.', 'Houd bovenaan twee seconden vast.']
  ],
  kuiten: [
    ['Staande calf raise met machine', 'machine', 1, '', '', 'enkel',
      'Zet de bal van je voet op de rand en je schouders onder de kussens.|Zak met je hielen zo diep mogelijk.|Duw jezelf zo hoog mogelijk op je tenen.|Houd even vast en zak traag.',
      'Stuiteren onderaan.|Je knieën buigen.', 'Wacht onderaan één seconde in de rek.'],
    ['Zittende calf raise', 'machine', 1, '', '', 'enkel',
      'Ga zitten met het kussen op je bovenbenen.|Zet de bal van je voet op de rand.|Laat je hielen zakken.|Duw je hielen zo hoog mogelijk.',
      'Maar een halve beweging maken.|Te veel gewicht gebruiken.', 'Met gebogen knieën train je vooral de diepe kuitspier (soleus).'],
    ['Calf raise met dumbbells', 'dumbbell', 1, '', '', 'enkel',
      'Houd een dumbbell in elke hand en sta op de rand van een trede.|Laat je hielen zakken.|Duw jezelf op je tenen.|Zak in drie seconden.',
      'Je evenwicht zoeken door te zwaaien.|Te snel gaan.', 'Houd je met één hand vast als je evenwicht slecht is.'],
    ['Calf raise op één been', 'lichaam', 1, '', '', 'enkel',
      'Sta met één voet op de rand van een trede en houd je vast.|Laat je hiel zakken.|Duw jezelf zo hoog mogelijk.|Zak langzaam en wissel na de set van been.',
      'Je knie buigen om te helpen.|Onderaan veren.', 'Haal je 20 herhalingen? Neem dan een rugzak met gewicht.'],
    ['Calf press op de leg press', 'machine', 1, '', '', 'enkel,knie',
      'Zet de bal van je voeten onderaan op het platform.|Houd je knieën bijna gestrekt.|Laat je tenen naar je toe komen.|Duw het platform weg met je tenen.',
      'Je knieën op slot zetten.|Je voeten laten wegglijden.', 'Laat de veiligheidsvergrendeling op haar plaats.']
  ]
};

/* Soort beweging. Push = duwen, pull = trekken. De achterkant van de schouder hoort bij pull. */
Fit.movements = { push: 'Push (duwen)', pull: 'Pull (trekken)', benen: 'Legs (benen en billen)', buik: 'Buik' };
Fit.movementShort = { push: 'Push', pull: 'Pull', benen: 'Legs', buik: 'Buik' };
Fit.movementOf = function (deel, id) {
  if (id === 'upright-row-met-brede-greep') return 'pull';   // traint de schouder, maar is een trekbeweging
  if (deel === 'schouder-achter') return 'pull';
  return { borst: 'push', schouders: 'push', triceps: 'push', rug: 'pull', biceps: 'pull', onderarmen: 'pull', benen: 'benen', bilspieren: 'benen', buik: 'buik' }[Fit.partToGroup[deel]];
};
/* Spiergroepen die je in één klik kiest voor een dag */
Fit.dayPresets = {
  push: { naam: 'Push', uitleg: 'Borst, schouders, triceps', spieren: ['borst', 'schouders', 'triceps'] },
  pull: { naam: 'Pull', uitleg: 'Rug, biceps, onderarmen', spieren: ['rug', 'biceps', 'onderarmen'] },
  benen: { naam: 'Legs', uitleg: 'Benen, billen, buik', spieren: ['benen', 'bilspieren', 'buik'] }
};
Fit.presetOf = function (spieren) {
  return Object.keys(Fit.dayPresets).filter(function (k) {
    var p = Fit.dayPresets[k].spieren;
    return p.length === spieren.length && p.every(function (g) { return spieren.indexOf(g) > -1; });
  })[0] || '';
};
/* Naam van een trainingsdag, afgeleid van de oefeningen die erop staan */
Fit.dayKind = function (dag) {
  var s = {};
  dag.items.forEach(function (i) { s[Fit.exerciseById[i.ex].beweging] = true; });
  if (!dag.items.length) { var p = Fit.presetOf(dag.spieren); return p ? Fit.dayPresets[p].naam : ''; }
  if (s.push && s.pull) return s.benen ? 'Full body' : 'Upper body';
  if (s.push) return s.benen ? 'Push + legs' : 'Push';
  if (s.pull) return s.benen ? 'Pull + legs' : 'Pull';
  return s.benen ? 'Legs' : 'Buik';
};

/* Omzetten naar handige objecten */
Fit.exercises = [];
Fit.exerciseById = {};
(function () {
  function slug(s) {
    return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  Object.keys(Fit.exerciseSource).forEach(function (part) {
    Fit.exerciseSource[part].forEach(function (r) {
      var ex = {
        id: slug(r[0]), naam: r[0], deel: part, groep: Fit.partToGroup[part],
        materiaal: r[1], niveau: r[2],
        compound: r[3].indexOf('c') > -1, opTijd: r[3].indexOf('t') > -1,
        thuis: (r[1] === 'dumbbell' || r[1] === 'lichaam') && r[3].indexOf('g') < 0,
        secundair: r[4] ? r[4].split(',') : [], gewrichten: r[5] ? r[5].split(',') : [],
        uitvoering: r[6].split('|'), fouten: r[7].split('|'), tip: r[8]
      };
      ex.beweging = Fit.movementOf(part, ex.id);
      ex.aanbevolen = ex.opTijd ? { sets: 3, reps: '30-45 s', rust: 60 }
        : ex.compound ? { sets: ex.materiaal === 'lichaam' ? 3 : 4, reps: ex.materiaal === 'lichaam' ? '8-15' : '6-10', rust: ex.materiaal === 'lichaam' ? 75 : 120 }
        : { sets: 3, reps: ex.materiaal === 'lichaam' ? '12-20' : '10-15', rust: 60 };
      Fit.exercises.push(ex);
      Fit.exerciseById[ex.id] = ex;
    });
  });
})();

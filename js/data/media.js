/* DATA – foto's per oefening (twee houdingen) en de videoknop.
   De foto's komen van https://github.com/yuhonas/free-exercise-db en worden van een externe server geladen.
   LET OP: de makers van die collectie melden dat de auteursrechten op de foto's niet vaststaan.
   Zet je de site publiek online en wil je geen risico? Zet fotosAan dan op false.
   De videoknop en de uitleg blijven gewoon werken.

   Een "~" vooraan betekent: de foto toont een vergelijkbare oefening, dat staat er dan ook bij. */
window.Fit = window.Fit || {};

Fit.media = {
  fotosAan: true,
  basis: 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/',
  foto: {
    /* Borst */
    'schuin-bankdrukken-met-barbell': 'Barbell_Incline_Bench_Press_-_Medium_Grip',
    'schuine-dumbbell-press': 'Incline_Dumbbell_Press',
    'schuine-dumbbell-flyes': 'Incline_Dumbbell_Flyes',
    'kabel-fly-van-laag-naar-hoog': 'Low_Cable_Crossover',
    'push-up-met-voeten-op-verhoging': 'Push-Ups_With_Feet_Elevated',
    'bankdrukken-met-barbell': 'Barbell_Bench_Press_-_Medium_Grip',
    'machine-chest-press': 'Machine_Bench_Press',
    'bankdrukken-met-dumbbells': 'Dumbbell_Bench_Press',
    'floor-press-met-dumbbells': 'Dumbbell_Floor_Press',
    'push-up': 'Pushups',
    'butterfly-pec-deck': 'Butterfly',
    'dumbbell-flyes-op-de-vloer': '~Dumbbell_Flyes',
    'decline-bankdrukken-met-barbell': 'Decline_Barbell_Bench_Press',
    'kabel-fly-van-hoog-naar-laag': 'Cable_Crossover',
    'dips-voor-de-borst': 'Dips_-_Chest_Version',
    'push-up-met-handen-op-verhoging': 'Incline_Push-Up',
    'decline-dumbbell-press': 'Decline_Dumbbell_Bench_Press',
    /* Schouders */
    'overhead-press-met-barbell': 'Standing_Military_Press',
    'machine-shoulder-press': 'Machine_Shoulder_Military_Press',
    'dumbbell-shoulder-press': 'Dumbbell_Shoulder_Press',
    'arnold-press': 'Arnold_Dumbbell_Press',
    'front-raise-met-dumbbells': 'Front_Two-Dumbbell_Raise',
    'lateral-raise-met-dumbbells': 'Side_Lateral_Raise',
    'kabel-lateral-raise': 'Standing_Low-Pulley_Deltoid_Raise',
    'upright-row-met-brede-greep': '~Upright_Barbell_Row',
    'reverse-fly-met-dumbbells': '~Reverse_Flyes',
    'face-pull': 'Face_Pull',
    'reverse-pec-deck': 'Reverse_Machine_Flyes',
    'kabel-reverse-fly': 'Cable_Rear_Delt_Fly',
    /* Rug */
    'pull-up': 'Pullups',
    'lat-pulldown': 'Wide-Grip_Lat_Pulldown',
    'lat-pulldown-met-smalle-greep': 'V-Bar_Pulldown',
    'chin-up': 'Chin-Up',
    'eenarmige-dumbbell-row': 'One-Arm_Dumbbell_Row',
    'straight-arm-pulldown': 'Straight-Arm_Pulldown',
    'dumbbell-pullover-op-de-vloer': '~Bent-Arm_Dumbbell_Pullover',
    'barbell-row': 'Bent_Over_Barbell_Row',
    'seated-cable-row': 'Seated_Cable_Rows',
    'machine-row-met-borststeun': 'Leverage_Iso_Row',
    't-bar-row': 'T-Bar_Row_with_Handle',
    'bent-over-dumbbell-row': 'Bent_Over_Two-Dumbbell_Row',
    'inverted-row-onder-een-tafel': '~Inverted_Row',
    'barbell-shrug': 'Barbell_Shrug',
    'dumbbell-shrug': 'Dumbbell_Shrug',
    'farmers-walk': '~Farmers_Walk',
    'kabel-shrug': 'Cable_Shrugs',
    'deadlift': 'Barbell_Deadlift',
    'hyperextension': 'Hyperextensions_Back_Extensions',
    'superman': 'Superman',
    'good-morning-met-barbell': 'Good_Morning',
    /* Biceps */
    'incline-dumbbell-curl': 'Incline_Dumbbell_Curl',
    'dumbbell-curl': 'Dumbbell_Bicep_Curl',
    'barbell-curl-met-smalle-greep': 'Close-Grip_Standing_Barbell_Curl',
    'preacher-curl-met-machine': 'Machine_Preacher_Curls',
    'concentration-curl': 'Concentration_Curls',
    'barbell-curl-met-brede-greep': 'Wide-Grip_Standing_Barbell_Curl',
    'kabel-curl': 'Standing_Biceps_Cable_Curl',
    'spider-curl': '~Spider_Curl',
    'hammer-curl': 'Hammer_Curls',
    'kabel-hammer-curl-met-touw': 'Cable_Hammer_Curls_-_Rope_Attachment',
    'reverse-curl-met-barbell': 'Reverse_Barbell_Curl',
    'zottman-curl': 'Zottman_Curl',
    /* Triceps */
    'overhead-extension-met-dumbbell': 'Standing_Dumbbell_Triceps_Extension',
    'overhead-extension-met-kabel': 'Triceps_Overhead_Extension_with_Rope',
    'skull-crusher': 'EZ-Bar_Skullcrusher',
    'triceps-kickback': 'Tricep_Dumbbell_Kickback',
    'triceps-extension-tegen-de-muur': '~Body_Tricep_Press',
    'triceps-pushdown-met-touw': 'Triceps_Pushdown_-_Rope_Attachment',
    'triceps-pushdown-met-stang': 'Triceps_Pushdown',
    'diamond-push-up': '~Push-Ups_-_Close_Triceps_Position',
    'tate-press': 'Tate_Press',
    'triceps-extension-machine': 'Machine_Triceps_Extension',
    'bankdrukken-met-smalle-greep': 'Close-Grip_Barbell_Bench_Press',
    'pushdown-met-omgekeerde-greep': 'Reverse_Grip_Triceps_Pushdown',
    'bench-dips': 'Bench_Dips',
    'floor-press-met-smalle-greep': '~Close-Grip_Dumbbell_Press',
    /* Onderarmen */
    'polscurl-met-dumbbell': 'Seated_Dumbbell_Palms-Up_Wrist_Curl',
    'omgekeerde-polscurl': 'Seated_Dumbbell_Palms-Down_Wrist_Curl',
    'barbell-polscurl-achter-de-rug': 'Standing_Palms-Up_Barbell_Behind_The_Back_Wrist_Curl',
    'kabel-polscurl': 'Cable_Wrist_Curl',
    /* Buik */
    'crunch': 'Crunches',
    'kabel-crunch': 'Cable_Crunch',
    'crunch-machine': 'Ab_Crunch_Machine',
    'plank': 'Plank',
    'reverse-crunch': 'Reverse_Crunch',
    'liggende-beenheffing': '~Flat_Bench_Lying_Leg_Raise',
    'hanging-leg-raise': 'Hanging_Leg_Raise',
    'dead-bug': 'Dead_Bug',
    'mountain-climbers': 'Mountain_Climbers',
    'russian-twist': 'Russian_Twist',
    'side-plank': 'Side_Bridge',
    'bicycle-crunch': 'Air_Bike',
    'houthakker-met-kabel': 'Standing_Cable_Wood_Chop',
    'pallof-press': 'Pallof_Press',
    'side-bend-met-dumbbell': 'Dumbbell_Side_Bend',
    /* Bilspieren */
    'hip-thrust-met-barbell': 'Barbell_Hip_Thrust',
    'glute-bridge': 'Butt_Lift_Bridge',
    'hip-thrust-met-dumbbell': '~Barbell_Hip_Thrust',
    'step-up-met-dumbbells': 'Dumbbell_Step_Ups',
    'kabel-pull-through': 'Pull_Through',
    'kabel-kickback': 'One-Legged_Cable_Kickback',
    'donkey-kick': 'Glute_Kickback',
    'abductor-machine': 'Thigh_Abductor',
    'zijwaartse-beenheffing': '~Side_Leg_Raises',
    /* Benen */
    'back-squat': 'Barbell_Squat',
    'leg-press': 'Leg_Press',
    'goblet-squat': '~Goblet_Squat',
    'front-squat': 'Front_Barbell_Squat',
    'leg-extension': 'Leg_Extensions',
    'bulgarian-split-squat': 'Split_Squat_with_Dumbbells',
    'walking-lunge-met-dumbbells': 'Dumbbell_Lunges',
    'squat-zonder-gewicht': 'Bodyweight_Squat',
    'achterwaartse-lunge': '~Dumbbell_Rear_Lunge',
    'romanian-deadlift-met-barbell': 'Romanian_Deadlift',
    'romanian-deadlift-met-dumbbells': '~Stiff-Legged_Dumbbell_Deadlift',
    'liggende-leg-curl': 'Lying_Leg_Curls',
    'zittende-leg-curl': 'Seated_Leg_Curl',
    'single-leg-rdl-met-dumbbell': '~Kettlebell_One-Legged_Deadlift',
    'nordic-hamstring-curl': '~Natural_Glute_Ham_Raise',
    'glijdende-leg-curl-met-handdoek': '~Platform_Hamstring_Slides',
    'adductor-machine': 'Thigh_Adductor',
    'sumo-squat-met-dumbbell': 'Plie_Dumbbell_Squat',
    'kabel-heupadductie': 'Cable_Hip_Adduction',
    'staande-calf-raise-met-machine': 'Standing_Calf_Raises',
    'zittende-calf-raise': 'Seated_Calf_Raise',
    'calf-raise-met-dumbbells': 'Standing_Dumbbell_Calf_Raise',
    'calf-press-op-de-leg-press': 'Calf_Press_On_The_Leg_Press_Machine'
  }
};

/* Geeft {urls, vergelijkbaar} of null als er geen passende foto is */
Fit.media.voor = function (exId) {
  var map = Fit.media.foto[exId];
  if (!map || !Fit.media.fotosAan) return null;
  var lijkt = map.charAt(0) === '~';
  map = map.replace('~', '');
  return { urls: [Fit.media.basis + map + '/0.jpg', Fit.media.basis + map + '/1.jpg'], vergelijkbaar: lijkt };
};

/* Opent YouTube met de juiste zoekopdracht; zo is er nooit een dode videolink */
Fit.media.video = function (ex) {
  return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(ex.naam + ' uitvoering techniek');
};

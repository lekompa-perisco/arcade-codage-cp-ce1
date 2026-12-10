/* =====================================================================
   PARCOURS DU CAHIER ARCADE · la liste des KodeQuests
   ---------------------------------------------------------------------
   30 KodeQuests par parcours : 3 périodes de 10 KodeQuests (1 KodeQuest = 1 atelier d'une heure).
   Les KodeQuests 9-10, 19-20 et 29-30 forment le FabriKathon de fin de période.
   Une KodeQuest qui n'est pas encore dans la liste s'affiche « Bientôt » sur la carte.

   AJOUTER UNE KODEQUEST (au fur et à mesure) :
   1. Mets son dossier à côté des autres : seances/<niveau>/seance-4/ (niveau : gs, cp, ce1, ce2, cm = CM1, cm2),
      avec son index.html (SEANCE_N = 4 dedans) et son voix.json.
   2. Copie le bloc d'une KodeQuest ci-dessous dans la bonne liste, puis change n, titre, url, cle,
      resume, mot, ecrans, etapes (et la partie en: pour l'anglais).
   3. Sur ton ordinateur : menu ⚙ → « Générer les voix et publier ».
      Les nouveaux dossiers de KodeQuest sont trouvés tout seuls pour les voix.
   La KodeQuest s'ouvrira pour l'enfant dès qu'il aura réussi la KodeQuest d'avant.
   ===================================================================== */
/* =====================================================================
   LES KODEQUESTS DU CAHIER
   Pour ajouter une KodeQuest : remplis titre, url (dossier de la KodeQuest), cle
   (la clé de sauvegarde utilisée par la KodeQuest), resume, mot et etapes.
   Une KodeQuest sans url s'affiche « Bientôt ».
   ===================================================================== */
const TOTAL = 30;
/* =====================================================================
   LES NIVEAUX ET LEURS KODEQUESTS
   Le niveau de l'enfant vient de sa classe (page d'accueil) et reste
   mémorisé sur la tablette. Chaque niveau a sa propre sauvegarde.
   Pour ajouter une KodeQuest : remplis titre, url (dossier de la KodeQuest), cle
   (la clé de sauvegarde utilisée par la KodeQuest), resume, mot et etapes.
   Une KodeQuest sans url s'affiche « Bientôt ».
   ===================================================================== */
const NIVEAUX = {
  cp: {
    nom: "CP",
    lead: "CP — Apprends à coder avec le Professeur Pile Poil, une KodeQuest après l'autre.",
    foot: "Ce cahier d'activités accompagne les enfants de CP pour apprendre à coder et développer leur logique algorithmique. Chaque KodeQuest se valide automatiquement à la fin, sur cette tablette, et ouvre la suivante.",
    cahier: "arcade-cahier",
    en: {
      lead: "CP — Learn to code with Professor Pile Poil, one session at a time.",
      foot: "This activity notebook helps CP children learn to code and develop their algorithmic thinking. Each session is validated automatically at the end, on this tablet.",
    },
    seances: [
  {
    n: 1,
    titre: "Le voyage du Professeur Pile Poil",
    url: "seances/cp/seance-1/index.html",
    cle: "arcade-seance1",
    max: 20,
    image: "fusee",
    en: {titre: "Professor Pile Poil's journey", resume: "Professor Pile Poil's rocket stopped on Saturn instead of going to Earth: some instructions are missing from its program! Find the bug, fix the rocket in 3 challenges, then program the trip to Earth.", mot: "ALGORITHM",
      ecrans: {intro:"The story", step2:"The riddle", hub:"The rocket", defi1:"Challenge 1 · The wrench", defi2:"Challenge 2 · Filling up", defi3:"Challenge 3 · The ignition panel", step4:"Heading for Earth", bilan:"The summary"},
      etapes: ["The riddle: find the bug", "Challenge 1 · The wrench", "Challenge 2 · Filling up", "Challenge 3 · The ignition panel", "Heading for Earth"]},
    decor: [["saturne","left:10%;top:12%;width:22%"],["terre","right:10%;bottom:12%;width:16%"],["prof","left:38%;top:20%;width:24%"],["fusee","right:18%;top:14%;width:12%"]],
    resume: "La fusée du Professeur Pile Poil s'est arrêtée sur Saturne au lieu d'aller sur Terre : il manque des instructions dans son programme ! Trouve le bug, répare la fusée en 3 défis, puis programme le voyage jusqu'à la Terre.",
    mot: "ALGORITHME",
    ecrans: {intro:"L'histoire", step2:"La devinette", hub:"La fusée", defi1:"Défi 1 · La clé à molette", defi2:"Défi 2 · Le plein de carburant", defi3:"Défi 3 · Le panneau d'allumage", step4:"Cap sur la Terre", bilan:"Le bilan"},
    etapes: [
      {nom:"La devinette : trouve le bug", niveau:"facile", pts:["q1","q2"], img:"saturne"},
      {nom:"Défi 1 · La clé à molette", niveau:"facile", pts:["d1"], img:"fusee"},
      {nom:"Défi 2 · Le plein de carburant", niveau:"moyen", pts:["d2"], img:"fusee"},
      {nom:"Défi 3 · Le panneau d'allumage", niveau:"moyen", pts:["d3"], img:"fusee"},
      {nom:"Cap sur la Terre", niveau:"difficile", pts:["pos","trip"], img:"terre"},
    ],
  },
      {
        n: 2,
        titre: "Les ailerons perdus",
        url: "seances/cp/seance-2/index.html",
        cle: "arcade-seance2",
        max: 20,
        image: "fusee",
        decor: [["terre","left:8%;top:10%;width:18%"],["prof","left:36%;top:20%;width:24%"],["fusee","right:14%;bottom:14%;width:13%"]],
        resume: "Un coup de vent a emporté les trois ailerons de la fusée dans le parc ! Aide le Professeur à les retrouver en contournant les rochers, et répare les programmes où il manque une flèche.",
        mot: "BUG",
        en: {titre: "The lost fins", resume: "A gust of wind blew the rocket's three fins into the park! Help the Professor find them by going around the rocks, and fix the programs where an arrow is missing.", mot: "BUG",
          ecrans: {intro:"The story", step2:"The riddle", hub:"The rocket", defi1:"Challenge 1 · The rock", defi2:"Challenge 2 · The forgotten arrow", defi3:"Challenge 3 · The big park", final:"Back to the rocket", bilan:"The summary"},
          etapes: ["The riddle: the rock and the forgotten arrow", "Challenge 1 · The rock", "Challenge 2 · The forgotten arrow", "Challenge 3 · The big park", "Back to the rocket"]},
        ecrans: {intro:"L'histoire", step2:"La devinette", hub:"La fusée", defi1:"Défi 1 · Le rocher", defi2:"Défi 2 · La flèche oubliée", defi3:"Défi 3 · Le grand parc", final:"Retour à la fusée", bilan:"Le bilan"},
        etapes: [
          {nom:"La devinette : le rocher et la flèche oubliée", niveau:"facile", pts:["q1","q2"], img:"terre"},
          {nom:"Défi 1 · Le rocher", niveau:"facile", pts:["d1"], img:"fusee"},
          {nom:"Défi 2 · La flèche oubliée", niveau:"moyen", pts:["d2"], img:"fusee"},
          {nom:"Défi 3 · Le grand parc", niveau:"moyen", pts:["d3"], img:"fusee"},
          {nom:"Retour à la fusée", niveau:"difficile", pts:["trip"], img:"fusee"},
        ],
      },
      {
        n: 3,
        titre: "Les piles du cockpit",
        url: "seances/cp/seance-3/index.html",
        cle: "arcade-seance3",
        max: 20,
        image: "fusee",
        decor: [["lune","right:10%;top:10%;width:14%"],["prof","left:30%;top:20%;width:24%"],["fusee","right:16%;bottom:14%;width:13%"]],
        resume: "La nuit tombe et le cockpit de la fusée est tout noir : les piles sont vides ! Ramasse les piles neuves en chemin avant de revenir à la fusée, étape par étape.",
        mot: "ÉTAPE",
        en: {titre: "The cockpit batteries", resume: "Night is falling and the rocket's cockpit is dark: the batteries are flat! Pick up the new batteries on the way before going back to the rocket, step by step.", mot: "STEP",
          ecrans: {intro:"The story", step2:"The riddle", hub:"The rocket", defi1:"Challenge 1 · One battery", defi2:"Challenge 2 · Two batteries", defi3:"Challenge 3 · The forgotten arrow", final:"The big battery hunt", bilan:"The summary"},
          etapes: ["The riddle: the right path", "Challenge 1 · One battery", "Challenge 2 · Two batteries and a rock", "Challenge 3 · The forgotten arrow", "The big battery hunt"]},
        ecrans: {intro:"L'histoire", step2:"La devinette", hub:"La fusée", defi1:"Défi 1 · Une pile", defi2:"Défi 2 · Deux piles", defi3:"Défi 3 · La flèche oubliée", final:"La grande chasse aux piles", bilan:"Le bilan"},
        etapes: [
          {nom:"La devinette : le bon chemin", niveau:"facile", pts:["q1","q2"], img:"lune"},
          {nom:"Défi 1 · Une pile", niveau:"facile", pts:["d1"], img:"fusee"},
          {nom:"Défi 2 · Deux piles et un rocher", niveau:"moyen", pts:["d2"], img:"fusee"},
          {nom:"Défi 3 · La flèche oubliée", niveau:"moyen", pts:["d3"], img:"fusee"},
          {nom:"La grande chasse aux piles", niveau:"difficile", pts:["trip"], img:"fusee"},
        ],
      },
      // { n: 4, titre: "…", url: "seances/cp/seance-4/index.html", cle: "arcade-seance4", max: 20, image: "fusee", resume: "…", mot: "…", ecrans: {}, etapes: [] },
    ],
  },
  cm: {
    nom: "CM1",
    lead: "CM1 — Boucles, conditions, variables : programme comme un vrai informaticien avec le Professeur Pile Poil.",
    foot: "Ce cahier d'activités accompagne les enfants de CM1 pour apprendre les notions clés de la programmation (boucles, conditions, variables, débogage). Chaque KodeQuest se valide automatiquement à la fin, sur cette tablette, et ouvre la suivante.",
    cahier: "arcade-cahier-cm",
    en: {
      lead: "CM1 — Loops, conditions, variables: program like a real computer scientist with Professor Pile Poil.",
      foot: "This activity notebook helps CM1 children learn the key ideas of programming (loops, conditions, variables, debugging). Each session is validated automatically at the end, on this tablet, and opens the next one.",
    },
    seances: [
      {
        n: 1,
        titre: "La ceinture d'astéroïdes",
        url: "seances/cm/seance-1/index.html",
        cle: "arcade-cm-seance1",
        max: 30,
        image: "fusee",
        decor: [["mars","left:8%;bottom:12%;width:16%"],["asteroides","left:30%;top:10%;width:22%"],["jupiter","right:8%;top:10%;width:18%"],["prof","left:40%;top:24%;width:24%"],["fusee","right:20%;bottom:14%;width:10%"]],
        resume: "En traversant la ceinture d'astéroïdes, la fusée du Professeur Pile Poil s'écrase : son programme ne regardait jamais devant lui et son radar est cassé ! Répare le radar en 4 défis (boucles, conditions, variables, débogage), puis programme la traversée jusqu'à Jupiter.",
        mot: "VARIABLE",
        en: {titre: "The asteroid belt", resume: "While crossing the asteroid belt, Professor Pile Poil's rocket crashes: its program never looked ahead and its radar is broken! Fix the radar in 4 challenges (loops, conditions, variables, debugging), then program the crossing to Jupiter.", mot: "VARIABLE",
          ecrans: {intro:"The story", step2:"The riddle", hub:"The radar", defi1:"Challenge 1 · The antennas", defi2:"Challenge 2 · The sensor", defi3:"Challenge 3 · The fuel gauge", defi4:"Challenge 4 · Find the bug", final:"Crossing the belt", bilan:"The summary"},
          etapes: ["The riddle: why the BOOM?", "Challenge 1 · Loops", "Challenge 2 · Conditions", "Challenge 3 · Variables", "Challenge 4 · Find the bug", "Crossing the belt"]},
        ecrans: {intro:"L'histoire", step2:"La devinette", hub:"Le radar", defi1:"Défi 1 · Les antennes", defi2:"Défi 2 · Le capteur", defi3:"Défi 3 · La jauge de carburant", defi4:"Défi 4 · Trouve le bug", final:"La traversée de la ceinture", bilan:"Le bilan"},
        etapes: [
          {nom:"La devinette : pourquoi le BOUM ?", niveau:"facile", pts:["q1","q2"], img:"asteroides"},
          {nom:"Défi 1 · Les boucles", niveau:"facile", pts:["d1a","d1b"], img:"fusee"},
          {nom:"Défi 2 · Les conditions", niveau:"moyen", pts:["d2a","d2b"], img:"fusee"},
          {nom:"Défi 3 · Les variables", niveau:"moyen", pts:["d3a","d3b"], img:"fusee"},
          {nom:"Défi 4 · Trouve le bug", niveau:"difficile", pts:["d4"], img:"fusee"},
          {nom:"La traversée de la ceinture", niveau:"difficile", pts:["trip"], img:"jupiter"},
        ],
      },
      {
        n: 2,
        titre: "Les lunes de Jupiter",
        url: "seances/cm/seance-2/index.html",
        cle: "arcade-cm-seance2",
        max: 30,
        image: "fusee",
        decor: [["jupiter","right:6%;top:8%;width:34%"],["lune","left:10%;top:12%;width:10%"],["lune","left:22%;bottom:16%;width:8%"],["prof","left:30%;top:24%;width:24%"]],
        resume: "Une tempête magnétique de Jupiter a effacé l'ordinateur de bord ! Reprogramme ses 4 modules avec des défis plus difficiles (boucle dans une boucle, conditions dans 3 couloirs, deux stations de carburant, bugs cachés), puis traverse le champ des lunes.",
        mot: "BOUCLE",
        en: {titre: "Jupiter's moons", resume: "A magnetic storm from Jupiter has wiped the onboard computer! Reprogram its 4 modules with harder challenges (a loop inside a loop, conditions in 3 lanes, two fuel stations, hidden bugs), then cross the field of moons.", mot: "LOOP",
          ecrans: {intro:"The story", step2:"The riddle", hub:"The onboard computer", defi1:"Challenge 1 · Navigation", defi2:"Challenge 2 · The shield", defi3:"Challenge 3 · Energy", defi4:"Challenge 4 · The antivirus", final:"Crossing the moons", bilan:"The summary"},
          etapes: ["The riddle: revision", "Challenge 1 · A loop inside a loop", "Challenge 2 · Conditions in 3 lanes", "Challenge 3 · Variables and 2 stations", "Challenge 4 · The antivirus", "Crossing the moons"]},
        ecrans: {intro:"L'histoire", step2:"La devinette", hub:"L'ordinateur de bord", defi1:"Défi 1 · La navigation", defi2:"Défi 2 · Le bouclier", defi3:"Défi 3 · L'énergie", defi4:"Défi 4 · L'antivirus", final:"La traversée des lunes", bilan:"Le bilan"},
        etapes: [
          {nom:"La devinette : révision", niveau:"facile", pts:["q1","q2"], img:"jupiter"},
          {nom:"Défi 1 · Boucle dans une boucle", niveau:"moyen", pts:["d1a","d1b"], img:"fusee"},
          {nom:"Défi 2 · Conditions dans 3 couloirs", niveau:"moyen", pts:["d2a","d2b"], img:"fusee"},
          {nom:"Défi 3 · Variables et 2 stations", niveau:"moyen", pts:["d3a","d3b"], img:"fusee"},
          {nom:"Défi 4 · L'antivirus", niveau:"difficile", pts:["d4"], img:"fusee"},
          {nom:"La traversée des lunes", niveau:"difficile", pts:["trip"], img:"saturne"},
        ],
      },
      {
        n: 3,
        titre: "Le grand examen des Savants",
        url: "seances/cm/seance-3/index.html",
        cle: "arcade-cm-seance3",
        max: 30,
        image: "fusee",
        decor: [["saturne","left:6%;top:12%;width:30%"],["savants","right:8%;top:10%;width:22%"],["prof","left:38%;top:24%;width:24%"]],
        resume: "Pour atterrir sur leur planète, les Savants imposent un grand examen : 4 épreuves pour gagner 4 étoiles. Révise tout avec des défis encore plus difficiles, puis réussis l'atterrissage chez les Savants.",
        mot: "DÉBOGUER",
        en: {titre: "The Scientists' big exam", resume: "To land on their planet, the Scientists set a big exam: 4 tests to win 4 stars. Review everything with even harder challenges, then land safely at the Scientists' home.", mot: "DEBUG",
          ecrans: {intro:"The story", step2:"The Scientists' questions", hub:"The big exam", defi1:"Test 1 · Loops", defi2:"Test 2 · Conditions", defi3:"Test 3 · Variables", defi4:"Test 4 · Debugging", final:"The landing", bilan:"The summary"},
          etapes: ["The Scientists' questions", "Test 1 · Loops", "Test 2 · Conditions", "Test 3 · Variables", "Test 4 · Debugging", "Landing at the Scientists' home"]},
        ecrans: {intro:"L'histoire", step2:"Les questions des Savants", hub:"Le grand examen", defi1:"Épreuve 1 · Les boucles", defi2:"Épreuve 2 · Les conditions", defi3:"Épreuve 3 · Les variables", defi4:"Épreuve 4 · Le débogage", final:"L'atterrissage", bilan:"Le bilan"},
        etapes: [
          {nom:"Les questions des Savants", niveau:"moyen", pts:["q1","q2"], img:"savants"},
          {nom:"Épreuve 1 · Les boucles", niveau:"moyen", pts:["d1a","d1b"], img:"fusee"},
          {nom:"Épreuve 2 · Les conditions", niveau:"difficile", pts:["d2a","d2b"], img:"fusee"},
          {nom:"Épreuve 3 · Les variables", niveau:"difficile", pts:["d3a","d3b"], img:"fusee"},
          {nom:"Épreuve 4 · Le débogage", niveau:"difficile", pts:["d4"], img:"fusee"},
          {nom:"L'atterrissage chez les Savants", niveau:"difficile", pts:["trip"], img:"savants"},
        ],
      },
      // { n: 4, titre: "…", url: "seances/cm/seance-4/index.html", cle: "arcade-cm-seance4", max: 30, image: "fusee", resume: "…", mot: "…", ecrans: {}, etapes: [] },
    ],
  },
  /* Chaque classe a son propre parcours (clé : gs, cp, ce1, ce2, cm = CM1, cm2). Les KodeQuests de jeu s'ajoutent au fur et à mesure. */
  gs: {
    nom: "Maternelle",
    lead: "Maternelle — Joue à coder avec le Professeur Pile Poil, une KodeQuest après l'autre.",
    foot: "Ce cahier d'activités accompagne les enfants de maternelle (grande section) pour découvrir le codage en jouant : se repérer, suivre et donner des consignes. Chaque KodeQuest se valide automatiquement à la fin, sur cette tablette, et ouvre la suivante.",
    cahier: "arcade-cahier-gs",
    en: {lead: "Kindergarten — Play at coding with Professor Pile Poil, one session at a time.",
      foot: "This activity notebook helps kindergarten children discover coding through play: finding their way, following and giving instructions. Each session is validated automatically at the end, on this tablet."},
    seances: [],
  },
  ce1: {
    nom: "CE1",
    lead: "CE1 — Apprends à coder avec le Professeur Pile Poil, une KodeQuest après l'autre.",
    foot: "Ce cahier d'activités accompagne les enfants de CE1 pour apprendre à coder et développer leur logique algorithmique. Chaque KodeQuest se valide automatiquement à la fin, sur cette tablette, et ouvre la suivante.",
    cahier: "arcade-cahier-ce1",
    en: {lead: "CE1 — Learn to code with Professor Pile Poil, one session at a time.",
      foot: "This activity notebook helps CE1 children learn to code and develop their algorithmic thinking. Each session is validated automatically at the end, on this tablet."},
    seances: [],
  },
  ce2: {
    nom: "CE2",
    lead: "CE2 — Des flèches aux blocs : code avec le Professeur Pile Poil, une KodeQuest après l'autre.",
    foot: "Ce cahier d'activités accompagne les enfants de CE2 pour passer des flèches aux blocs de programmation (boucles, événements, débogage). Chaque KodeQuest se valide automatiquement à la fin, sur cette tablette, et ouvre la suivante.",
    cahier: "arcade-cahier-ce2",
    en: {lead: "CE2 — From arrows to blocks: code with Professor Pile Poil, one session at a time.",
      foot: "This activity notebook helps CE2 children move from arrows to programming blocks (loops, events, debugging). Each session is validated automatically at the end, on this tablet."},
    seances: [],
  },
  cm2: {
    nom: "CM2",
    lead: "CM2 — Crée tes propres jeux et programmes avec le Professeur Pile Poil.",
    foot: "Ce cahier d'activités accompagne les enfants de CM2 pour approfondir la programmation (boucles imbriquées, conditions, variables, débogage) et mener de vrais projets avant le collège. Chaque KodeQuest se valide automatiquement à la fin, sur cette tablette, et ouvre la suivante.",
    cahier: "arcade-cahier-cm2",
    en: {lead: "CM2 — Create your own games and programs with Professor Pile Poil.",
      foot: "This activity notebook helps CM2 children go further in programming (nested loops, conditions, variables, debugging) and lead real projects before secondary school. Each session is validated automatically at the end, on this tablet."},
    seances: [],
  },
};

/* =====================================================================
   LES BLOCS DE LA CARTE (2 KodeQuests par bloc, 5 blocs par période)
   Le 5e bloc de chaque période est le FabriKathon (rectangle doré).
   picto : seq, loop, bug, cond, star, tap, box, radar, msg, puzzle, flow, robot, pad, trophy
   fr / en : titre fun affiché sous le bloc à partir du CE2 (en maternelle → CE1 : pictogramme seul)
   ===================================================================== */
/* KodeQuests CE1 (seances/ce1/) : jeux du moteur CP · CE1, avec des liens maths, anglais, culture, géographie, histoire. */
NIVEAUX.ce1.seances = [
  {
    n: 1,
    titre: "Le robot reporter",
    url: "seances/ce1/seance-1/index.html",
    cle: "arcade-ce1-seance1",
    max: 20,
    image: "fusee",
    decor: [["prof", "left:30%;top:20%;width:24%"], ["fusee", "right:14%;bottom:14%;width:13%"]],
    resume: "Le Professeur devient reporter dans un village de France ! Aide-le à prendre trois photos (la mairie, l'école, la boulangerie) en programmant ses trajets dans le bon ordre. Avec un peu de maths, d'anglais et le drapeau français.",
    mot: "SÉQUENCE",
    en: {titre: "The robot reporter", resume: "The Professor becomes a reporter in a French village! Help him take three photos (the town hall, the school, the bakery) by programming his trips in the right order. With some maths, English and the French flag.", mot: "SEQUENCE",
      ecrans: {intro:"The story", step2:"The riddles", hub:"The photo album", defi1:"Challenge 1 · The town hall", defi2:"Challenge 2 · The school", defi3:"Challenge 3 · The bakery", final:"The big report", bilan:"The summary"},
      etapes: ["The riddles: path, maths, English, culture", "Challenge 1 · The town hall", "Challenge 2 · The school", "Challenge 3 · The bakery", "The big report"]},
    ecrans: {intro:"L'histoire", step2:"Les devinettes", hub:"L'album photo", defi1:"Défi 1 · La mairie", defi2:"Défi 2 · L'école", defi3:"Défi 3 · La boulangerie", final:"Le grand reportage", bilan:"Le bilan"},
    etapes: [
      {nom:"Les devinettes : chemin, maths, anglais, culture", niveau:"facile", pts:["q1","q2","q3","q4"], img:"terre"},
      {nom:"Défi 1 · La mairie", niveau:"facile", pts:["d1"], img:"fusee"},
      {nom:"Défi 2 · L'école", niveau:"moyen", pts:["d2"], img:"fusee"},
      {nom:"Défi 3 · La boulangerie", niveau:"moyen", pts:["d3"], img:"fusee"},
      {nom:"Le grand reportage", niveau:"difficile", pts:["trip"], img:"fusee"},
    ],
  },
  {
    n: 2,
    titre: "La rose des vents",
    url: "seances/ce1/seance-2/index.html",
    cle: "arcade-ce1-seance2",
    max: 20,
    image: "fusee",
    decor: [["terre", "left:8%;top:10%;width:16%"], ["prof", "left:34%;top:20%;width:24%"]],
    resume: "En Bretagne, la boussole du Professeur s'est cassée ! Avec la rose des vents (Nord, Sud, Est, Ouest), aide-le à retrouver les trois morceaux et à rejoindre le phare. Avec le demi-tour, « turn left » et le soleil qui se lève à l'Est.",
    mot: "DIRECTION",
    en: {titre: "The compass rose", resume: "In Brittany, the Professor's compass broke! With the compass rose (North, South, East, West), help him find the three pieces and reach the lighthouse. With the half turn, \"turn left\" and the sun rising in the East.", mot: "DIRECTION",
      ecrans: {intro:"The story", step2:"The riddles", hub:"The compass", defi1:"Challenge 1 · Head for the lighthouse", defi2:"Challenge 2 · The forgotten direction", defi3:"Challenge 3 · The pieces", final:"The great trip to the lighthouse", bilan:"The summary"},
      etapes: ["The riddles: North, half turn, English, the sun", "Challenge 1 · Head for the lighthouse", "Challenge 2 · The forgotten direction", "Challenge 3 · The pieces", "The great trip to the lighthouse"]},
    ecrans: {intro:"L'histoire", step2:"Les devinettes", hub:"La boussole", defi1:"Défi 1 · Cap au phare", defi2:"Défi 2 · La direction oubliée", defi3:"Défi 3 · Les morceaux", final:"Le grand voyage au phare", bilan:"Le bilan"},
    etapes: [
      {nom:"Les devinettes : Nord, demi-tour, anglais, soleil", niveau:"facile", pts:["q1","q2","q3","q4"], img:"terre"},
      {nom:"Défi 1 · Cap au phare", niveau:"facile", pts:["d1"], img:"fusee"},
      {nom:"Défi 2 · La direction oubliée", niveau:"moyen", pts:["d2"], img:"fusee"},
      {nom:"Défi 3 · Les morceaux", niveau:"moyen", pts:["d3"], img:"fusee"},
      {nom:"Le grand voyage au phare", niveau:"difficile", pts:["trip"], img:"fusee"},
    ],
  },
  {
    n: 3,
    titre: "L'itinéraire du facteur",
    url: "seances/ce1/seance-3/index.html",
    cle: "arcade-ce1-seance3",
    max: 20,
    image: "fusee",
    decor: [["prof", "left:30%;top:20%;width:24%"], ["lune", "right:10%;top:10%;width:12%"]],
    resume: "Colette la factrice a perdu trois lettres, et son itinéraire a des bugs ! Aide-la à trouver les flèches qui manquent, puis écris toute la tournée. Avec les centaines, « twenty » et le courrier d'autrefois, qui voyageait à cheval.",
    mot: "ITINÉRAIRE",
    en: {titre: "The postman's route", resume: "Colette the postwoman lost three letters, and her route has bugs! Help her find the missing arrows, then write the whole round. With hundreds, \"twenty\" and the mail of the past, which travelled on horseback.", mot: "ROUTE",
      ecrans: {intro:"The story", step2:"The riddles", hub:"The mailbag", defi1:"Challenge 1 · The forgotten arrow", defi2:"Challenge 2 · The long routes", defi3:"Challenge 3 · The round", final:"The big round", bilan:"The summary"},
      etapes: ["The riddles: bug, hundred, twenty, history", "Challenge 1 · The forgotten arrow", "Challenge 2 · The long routes", "Challenge 3 · The round", "The big round"]},
    ecrans: {intro:"L'histoire", step2:"Les devinettes", hub:"La sacoche", defi1:"Défi 1 · La flèche oubliée", defi2:"Défi 2 · Les longs itinéraires", defi3:"Défi 3 · La tournée", final:"La grande tournée", bilan:"Le bilan"},
    etapes: [
      {nom:"Les devinettes : bug, centaine, twenty, histoire", niveau:"facile", pts:["q1","q2","q3","q4"], img:"terre"},
      {nom:"Défi 1 · La flèche oubliée", niveau:"facile", pts:["d1"], img:"fusee"},
      {nom:"Défi 2 · Les longs itinéraires", niveau:"moyen", pts:["d2"], img:"fusee"},
      {nom:"Défi 3 · La tournée", niveau:"moyen", pts:["d3"], img:"fusee"},
      {nom:"La grande tournée", niveau:"difficile", pts:["trip"], img:"fusee"},
    ],
  }
];

const BLOCS = [
  {picto:"seq",    fr:"En avant, marche !",        en:"Forward, march!"},
  {picto:"loop",   fr:"Encore et encore !",        en:"Again and again!"},
  {picto:"bug",    fr:"Chasseurs de bugs",         en:"Bug hunters"},
  {picto:"cond",   fr:"Si… alors… sinon !",        en:"If… then… else!"},
  {picto:"star",   fr:"Projet : ma fusée",         en:"Project: my rocket"},
  {picto:"tap",    fr:"Clic, ça bouge !",          en:"Click, it moves!"},
  {picto:"box",    fr:"La boîte à secrets",        en:"The secret box"},
  {picto:"radar",  fr:"Radar en alerte",           en:"Radar on alert"},
  {picto:"msg",    fr:"Message reçu !",            en:"Message received!"},
  {picto:"star",   fr:"Projet : mon jeu d'arcade", en:"Project: my arcade game"},
  {picto:"puzzle", fr:"Le puzzle du code",         en:"The code puzzle"},
  {picto:"flow",   fr:"Le grand labyrinthe",       en:"The great maze"},
  {picto:"robot",  fr:"Mon robot obéit",           en:"My robot obeys"},
  {picto:"pad",    fr:"Game designer",             en:"Game designer"},
  {picto:"trophy", fr:"Projet : le grand défi",    en:"Project: the big challenge"},
];
window.BLOCS = BLOCS;

/* =====================================================================
   LE PERMIS DE LA SOURIS (dossier seances/permis-souris/) : 1er bloc des maternelles et des CP.
   Il se valide tout seul quand l'enfant réussit les 3 niveaux A, B et C ; la KodeQuest 1 s'ouvre ensuite.
   ===================================================================== */
const PERMIS = {
  n: 0,
  titre: "Le Permis de la Souris",
  url: "seances/permis-souris/index.html",
  resume: "Avant de coder, apprends à te servir de la souris avec le Professeur Pile Poil : déplacer, cliquer, glisser-déposer, clic droit et molette. Réussis les 3 niveaux pour gagner ton permis !",
  mot: "SOURIS",
  decor: [["prof","left:38%;top:20%;width:24%"]],
  etapes: [
    {id:"A", nom:"Niveau A · Déplacement & clic gauche", niveau:"facile", pts:[], img:"prof"},
    {id:"B", nom:"Niveau B · Maintien & glisser-déposer", niveau:"moyen", pts:[], img:"prof"},
    {id:"C", nom:"Niveau C · Clic droit & molette", niveau:"moyen", pts:[], img:"prof"},
  ],
  en: {titre: "The Mouse Licence", mot: "MOUSE",
    resume: "Before coding, learn to use the mouse with Professor Pile Poil: moving, clicking, drag and drop, right click and scroll wheel. Pass the 3 levels to win your licence!",
    etapes: ["Level A · Moving & left click", "Level B · Hold & drag and drop", "Level C · Right click & scroll wheel"]},
};
window.PERMIS = PERMIS;

/* =====================================================================
   NOTIONS, COMPÉTENCES ET OBJECTIF DE CHAQUE KODEQUEST (espace admin + fiche détaillée d'une KodeQuest)
   Clé : "cp:N" (CP · CE1), "cm:N" (CM1 · CM2) ou "permis".
   Modifiables aussi depuis l'admin (bouton « ✎ Modifier » de la KodeQuest).
   ===================================================================== */
const NOTIONS = {
  "permis": {
    objectif: "Se servir de la souris en autonomie avant de coder (niveaux A, B et C).",
    notions: ["Le pointeur de la souris", "Le clic gauche", "Maintenir et glisser-déposer", "Le clic droit", "La molette (faire défiler)"],
    competences: ["Déplacer le pointeur avec précision jusqu'à une cible", "Cliquer au bon endroit, au bon moment", "Glisser-déposer un objet à un endroit précis", "Utiliser le clic droit et la molette", "Se servir de l'ordinateur en autonomie pour la suite du parcours"],
  },
  "cp:1": {
    objectif: "Écrire sa première séquence pour aller de A à B.",
    notions: ["Algorithme : des instructions dans le bon ordre (comme une recette)", "Instruction et programme", "Bug : une instruction qui manque", "Un robot fait exactement ce qu'on lui dit", "Se déplacer sur un quadrillage : haut, bas, gauche, droite", "Un problème peut avoir plusieurs algorithmes"],
    competences: ["Lire un programme de flèches et prévoir où il mène", "Repérer qu'un programme est incomplet", "Suivre des étapes dans l'ordre pour construire un objet d'après un modèle", "Dénombrer une petite collection", "Reproduire une suite d'instructions à l'identique", "Écrire une suite de flèches pour guider la fusée jusqu'à une cible"],
  },
  "cp:2": {
    objectif: "Écrire un trajet plus long qui évite un obstacle.",
    notions: ["Bug : une flèche oubliée, ou une flèche qui fait marcher sur un obstacle", "Déboguer : trouver l'erreur, puis la réparer", "Obstacle et contournement"],
    competences: ["Écrire un chemin qui contourne un obstacle", "Prévoir le trajet avant de lancer le programme", "Repérer l'instruction qui manque dans un programme", "Corriger un programme en choisissant la bonne flèche", "Écrire un programme plus long sans marcher sur un obstacle"],
  },
  "cp:3": {
    objectif: "Trouver et réparer un bug simple (un bloc manquant).",
    notions: ["Découper un problème en étapes", "Point de passage : aller d'abord à la pile, ensuite à la fusée", "L'ordre des étapes compte", "Bug : une flèche oubliée"],
    competences: ["Planifier un trajet en plusieurs étapes", "Passer par plusieurs points de passage en évitant les obstacles", "Compléter un programme auquel il manque une flèche", "Écrire un programme long sans se perdre, étape par étape"],
  },
  "cm:1": {
    notions: ["Boucle : « répète N fois »", "Boucle qui répète plusieurs instructions", "Condition : si… alors… sinon", "Capteur (astéroïde devant / rien devant)", "Variable : une boîte avec un nom et une valeur qui change", "Mettre et ajouter (ajouter -1 enlève 1)", "Débogage : trouver la ligne qui a le bug"],
    competences: ["Remplacer une suite d'instructions répétées par une boucle", "Choisir le bon nombre de répétitions", "Compléter une condition pour que le programme décide seul", "Exécuter un programme à la main, « comme un robot »", "Suivre la valeur d'une variable ligne par ligne", "Gérer une ressource (carburant) en passant par une station", "Trouver la ligne fautive et choisir la bonne correction", "Écrire un programme court (4 lignes max) avec des boucles"],
  },
  "cm:2": {
    notions: ["Boucle dans une boucle (boucles imbriquées)", "Une condition doit marcher dans toutes les situations", "Une instruction placée hors de la condition est toujours exécutée", "Variable modifiée dans une boucle", "Débogage : nombre de tours, coût d'une action, mauvaise condition"],
    competences: ["Repérer un motif qui se répète et l'écrire avec des boucles imbriquées", "Écrire une condition valable dans les 3 couloirs", "Prévoir combien de fois une action est faite", "Calculer la valeur finale d'une variable dans une boucle", "Planifier un trajet avec peu de carburant et deux stations", "Corriger un programme : nombre de tours, valeur, condition"],
  },
  "cm:3": {
    notions: ["Révision : boucles imbriquées", "Condition + nombre exact de tours de boucle", "Comparaison (carburant < 3)", "Variables avec des boucles imbriquées", "Débogage : valeur de départ, nombre de tours, condition inversée"],
    competences: ["Réinvestir boucles, conditions et variables dans des problèmes plus complexes", "Calculer le nombre exact de tours d'une boucle", "Raisonner sur des cas pièges (condition fausse, ligne hors de la condition)", "Écrire un programme optimisé (5 lignes max)", "Trouver et corriger trois bugs de nature différente"],
  },
  "ce1:1": {
    objectif: "Écrire une séquence dans le bon ordre : passer par un endroit avant d'arriver.",
    notions: ["Séquence : des instructions dans le bon ordre", "Point de passage : la photo d'abord, le journal ensuite", "Contourner un obstacle", "Bug : une flèche oubliée"],
    competences: ["Écrire un trajet qui passe par un ou deux points de passage", "Éviter les obstacles", "Compléter un programme auquel il manque une flèche", "Additionner des dizaines (20 + 30)", "Comprendre « Hello, I'm 7! »", "Reconnaître le drapeau français"],
  },
  "ce1:2": {
    objectif: "Se diriger sur une carte avec les points cardinaux.",
    notions: ["Les points cardinaux : Nord en haut, Sud en bas, Est à droite, Ouest à gauche", "Direction et flèches du programme", "Quart de tour et demi-tour", "Bug : une direction oubliée"],
    competences: ["Associer chaque flèche à un point cardinal", "Écrire un trajet vers le Nord-Est ou le Sud-Ouest", "Compléter un programme auquel il manque une direction", "Passer par des points de passage en évitant les obstacles", "Comprendre « turn left / turn right »", "Savoir que le soleil se lève à l'Est"],
  },
  "ce1:3": {
    objectif: "Corriger un itinéraire qui n'arrive pas à la bonne adresse.",
    notions: ["Itinéraire : le chemin écrit en flèches", "Bug : une flèche oubliée", "Déboguer : trouver l'erreur, puis la réparer", "Points de passage et obstacles"],
    competences: ["Suivre un programme flèche par flèche pour prévoir où il s'arrête", "Trouver et ajouter la flèche qui manque", "Écrire un long itinéraire qui passe par plusieurs lettres", "Savoir que 100 = 10 dizaines", "Lire « twenty, thirty » en anglais", "Savoir comment voyageait le courrier autrefois"],
  }
};
window.NOTIONS = NOTIONS;

/* =====================================================================
   PROGRAMME CP · CE1 (copié de la feuille Google « CP ») : sujet, titre, notion et objectif de chaque KodeQuest.
   Affiché dans l'espace admin quand on touche un bloc. À mettre à jour si la feuille change.
   ===================================================================== */
const PROGRAMME = { cp: {
  1: {"sujet": "Séquences", "titre": "Le voyage du Professeur Pile Poil", "notion": "Séquence simple : aller de A à B. Algorithme et programme : des instructions dans le bon ordre.", "objectif": "Écrire sa première séquence. Mots : ALGORITHME, PROGRAMME."},
  2: {"sujet": "Séquences", "titre": "Les ailerons perdus", "notion": "Séquences multiples avec 1 obstacle : contourner.", "objectif": "Écrire un trajet plus long qui évite un obstacle."},
  3: {"sujet": "Séquences · Debug", "titre": "Les piles du cockpit", "notion": "Debug d'une séquence simple : 1 bloc manquant.", "objectif": "Trouver et réparer un bug simple. Mot : DEBUG."},
  4: {"sujet": "Séquences · Debug", "titre": "La pluie de météorites", "notion": "Debug d'une séquence avec 2 obstacles.", "objectif": "Déboguer un programme plus long, avec plusieurs obstacles."},
  5: {"sujet": "Séquences · Challenge", "titre": "Le chemin le plus court", "notion": "Challenge : atteindre la cible avec le minimum d'instructions.", "objectif": "Optimiser un programme : faire pareil avec moins de blocs."},
  6: {"sujet": "Séquences · Items", "titre": "Les outils du Professeur", "notion": "Récupérer un item avec un bloc particulier (« ramasser »).", "objectif": "Découvrir un nouveau bloc d'action. Mot : ITEM."},
  7: {"sujet": "Séquences · Boucle", "titre": "Les escaliers de Mars", "notion": "Introduire la boucle : « répète » (3 fois maximum).", "objectif": "Découvrir la boucle. Mot : BOUCLE."},
  8: {"sujet": "Séquences · Maze", "titre": "Le grand labyrinthe", "notion": "Maze complet : 10 séquences max, 2 changements de direction, 3 obstacles, items à collecter, boucle x2, minimum d'instructions.", "objectif": "Réinvestir toute la partie Séquences dans un défi complet."},
  9: {"sujet": "FabriKathon · Période 1", "titre": "FabriKathon (1/2) · à définir", "notion": "À définir. Réinvestir séquences, debug, items et boucle.", "objectif": ""},
  10: {"sujet": "FabriKathon · Période 1", "titre": "FabriKathon (2/2) · à définir", "notion": "À définir.", "objectif": ""},
  11: {"sujet": "Boucles", "titre": "La fusée qui se répète", "notion": "Transformer une séquence répétitive en boucle.", "objectif": "Passer naturellement de la séquence à la boucle."},
  12: {"sujet": "Boucles", "titre": "Pas plus de 4 blocs !", "notion": "Boucles avec contraintes (nombre de blocs limité, blocs imposés).", "objectif": "Utiliser la boucle comme un outil pour respecter une règle."},
  13: {"sujet": "Boucles · Debug", "titre": "La boucle cassée", "notion": "Debug : boucle ou séquence manquante.", "objectif": "Déboguer un programme qui contient une boucle."},
  14: {"sujet": "Boucles · Debug", "titre": "Le mauvais compte", "notion": "Debug : corriger une boucle (mauvais nombre de répétitions, mauvais bloc dans la boucle).", "objectif": "Corriger une boucle fausse."},
  15: {"sujet": "Boucles · Obstacles", "titre": "Slalom dans les astéroïdes", "notion": "Rassembler boucles et obstacles.", "objectif": "Combiner boucles et obstacles dans un même trajet."},
  16: {"sujet": "Boucles · Items", "titre": "La récolte des étoiles", "notion": "Boucles et items : ramasser dans une boucle.", "objectif": "Réutiliser le bloc « ramasser » avec la boucle."},
  17: {"sujet": "Boucles · Challenge", "titre": "Le défi des 5 blocs", "notion": "Challenge : minimum d'instructions avec des boucles.", "objectif": "Optimiser un programme avec des boucles."},
  18: {"sujet": "Boucles · Maze", "titre": "Le labyrinthe des boucles (proposition)", "notion": "Maze complet avec boucles : obstacles, items, debug, minimum d'instructions.", "objectif": "Réinvestir toute la partie Boucles (KodeQuest ajoutée pour compléter la période)."},
  19: {"sujet": "FabriKathon · Période 2", "titre": "FabriKathon (1/2) · à définir", "notion": "À définir. Réinvestir les boucles.", "objectif": ""},
  20: {"sujet": "FabriKathon · Période 2", "titre": "FabriKathon (2/2) · à définir", "notion": "À définir.", "objectif": ""},
  21: {"sujet": "Événements (proposition)", "titre": "Clic, ça bouge !", "notion": "Événement : « quand je clique sur le personnage, il agit ».", "objectif": "Découvrir qu'un programme peut attendre un déclencheur."},
  22: {"sujet": "Événements (proposition)", "titre": "Le drapeau vert", "notion": "Événement de départ. Plusieurs personnages qui démarrent en même temps.", "objectif": "Comprendre le début d'un programme."},
  23: {"sujet": "Événements (proposition)", "titre": "Les flèches du clavier", "notion": "Événement touche : diriger un personnage avec les flèches.", "objectif": "Programmer des commandes de jeu."},
  24: {"sujet": "Événements (proposition)", "titre": "Attention, collision !", "notion": "Événement : quand deux personnages se touchent.", "objectif": "Réagir à ce qui arrive dans le jeu."},
  25: {"sujet": "Événements (proposition)", "titre": "Message reçu !", "notion": "Envoyer et recevoir un message entre personnages.", "objectif": "Faire communiquer des personnages."},
  26: {"sujet": "Événements · Debug (proposition)", "titre": "Le mauvais déclencheur", "notion": "Debug d'événements : mauvais déclencheur, action manquante.", "objectif": "Déboguer un programme à événements."},
  27: {"sujet": "Événements · Boucles (proposition)", "titre": "L'animation sans fin", "notion": "Événements et boucles : une animation qui se répète après un clic.", "objectif": "Combiner événements et boucles."},
  28: {"sujet": "Événements · Challenge (proposition)", "titre": "Le mini-jeu des étoiles", "notion": "Challenge : un mini-jeu avec clic, flèches, collision et items.", "objectif": "Réinvestir toute la partie Événements."},
  29: {"sujet": "FabriKathon · Période 3", "titre": "FabriKathon (1/2) · à définir", "notion": "À définir. Réinvestir séquences, boucles et événements.", "objectif": ""},
  30: {"sujet": "FabriKathon · Période 3", "titre": "FabriKathon (2/2) · à définir", "notion": "À définir.", "objectif": ""}
} };
window.PROGRAMME = PROGRAMME;

/* =====================================================================
   KODEQUESTS CLÉS : celles à valider dans chaque bloc pour ouvrir le FabriKathon de la période.
   Règles de la carte : tous les blocs d'un cercle (période) sont ouverts en même temps ;
   dans un bloc, les KodeQuests se suivent ; le FabriKathon s'ouvre quand toutes les KodeQuests clés
   du cercle sont validées ; le cercle suivant s'ouvre quand le FabriKathon est validé.
   Par défaut : la 1re KodeQuest de chaque bloc. Modifier les listes ci-dessous pour en changer.
   ===================================================================== */
const SEANCES_CLES = {
  cp: [1, 3, 5, 7,  11, 13, 15, 17,  21, 23, 25, 27],
  cm: [1, 3, 5, 7,  11, 13, 15, 17,  21, 23, 25, 27],
  gs: [1, 3, 5, 7,  11, 13, 15, 17,  21, 23, 25, 27],
  ce1: [1, 3, 5, 7,  11, 13, 15, 17,  21, 23, 25, 27],
  ce2: [1, 3, 5, 7,  11, 13, 15, 17,  21, 23, 25, 27],
  cm2: [1, 3, 5, 7,  11, 13, 15, 17,  21, 23, 25, 27],
};
window.SEANCES_CLES = SEANCES_CLES;

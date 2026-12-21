/* =====================================================================
   KEYQUESTS FABRIQUÉES PAR outils/creer-keyquest.mjs (une fiche = une KeyQuest, dans outils/fiches/)
   Ne pas modifier à la main : changer la fiche, puis relancer  node outils/creer-keyquest.mjs --tout
   Les changements faits dans l'espace admin restent prioritaires (parcours-perso.js).
   ===================================================================== */
(function(){
  const D = /*DATA*/{
 "seances": {
  "ce1:4": {
   "n": 4,
   "titre": "15 instructions, 4 virages",
   "url": "seances/ce1/seance-4/index.html",
   "cle": "arcade-ce1-seance4",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Dans les Pyrénées, le vent a emporté les instruments de Margaux, la météorologue. Pour remonter le chemin de montagne, écris de longs programmes pleins de virages, sans te tromper !",
   "mot": "VIRAGE",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "La station météo",
    "defi1": "Défi 1 · Le virage oublié",
    "defi2": "Défi 2 · Le mauvais virage",
    "defi3": "Défi 3 · Les lacets",
    "final": "La grande montée",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Le virage oublié",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Le mauvais virage",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les lacets",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La grande montée",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "15 instructions, 4 turns",
    "resume": "In the Pyrenees, the wind blew away the instruments of Margaux, the weather forecaster. To climb back up the mountain path, write long programs full of turns, without making a mistake!",
    "mot": "TURN",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The weather station",
     "defi1": "Challenge 1 · The forgotten turn",
     "defi2": "Challenge 2 · The wrong turn",
     "defi3": "Challenge 3 · The hairpin bends",
     "final": "The big climb",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The forgotten turn",
     "Challenge 2 · The wrong turn",
     "Challenge 3 · The hairpin bends",
     "The big climb"
    ]
   }
  },
  "ce1:5": {
   "n": 5,
   "titre": "Le plus court chemin",
   "url": "seances/ce1/seance-5/index.html",
   "cle": "arcade-ce1-seance5",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "À Lyon, Inès la coursière à vélo doit livrer trois colis très vite. Enlève les cartes en trop, trouve les traboules, et écris le programme le plus court !",
   "mot": "OPTIMISER",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le vélo d'inès",
    "defi1": "Défi 1 · La carte en trop",
    "defi2": "Défi 2 · Le raccourci",
    "defi3": "Défi 3 · La tournée express",
    "final": "La livraison express",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · La carte en trop",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Le raccourci",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · La tournée express",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La livraison express",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The shortest path",
    "resume": "In Lyon, Inès the bike courier must deliver three parcels very fast. Remove the extra cards, find the secret passages, and write the shortest program!",
    "mot": "OPTIMISE",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "Inès's bike",
     "defi1": "Challenge 1 · The extra card",
     "defi2": "Challenge 2 · The shortcut",
     "defi3": "Challenge 3 · The express round",
     "final": "The express delivery",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The extra card",
     "Challenge 2 · The shortcut",
     "Challenge 3 · The express round",
     "The express delivery"
    ]
   }
  },
  "ce1:6": {
   "n": 6,
   "titre": "La boîte à goûter",
   "url": "seances/ce1/seance-6/index.html",
   "cle": "arcade-ce1-seance6",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Au marché de Provence, le Professeur prépare une boîte à goûter équilibrée. Utilise la nouvelle carte « ramasser » pour prendre les bons fruits, et passe à côté des bonbons !",
   "mot": "RAMASSER",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "La boîte à goûter",
    "defi1": "Défi 1 · La carte oubliée",
    "defi2": "Défi 2 · Le panier vide",
    "defi3": "Défi 3 · Au marché",
    "final": "Le grand marché",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · La carte oubliée",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Le panier vide",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Au marché",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le grand marché",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The snack box",
    "resume": "At a market in Provence, the Professor is making a healthy snack box. Use the new pick-up card to take the good fruit, and walk past the sweets!",
    "mot": "PICK UP",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The snack box",
     "defi1": "Challenge 1 · The forgotten card",
     "defi2": "Challenge 2 · The empty basket",
     "defi3": "Challenge 3 · At the market",
     "final": "The big market",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The forgotten card",
     "Challenge 2 · The empty basket",
     "Challenge 3 · At the market",
     "The big market"
    ]
   }
  },
  "ce1:7": {
   "n": 7,
   "titre": "Répète 4 fois !",
   "url": "seances/ce1/seance-7/index.html",
   "cle": "arcade-ce1-seance7",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "En Alsace, Joseph l'horloger prépare une grande fête de famille. Aide le Professeur à porter les invitations dans les longues rues de Colmar, avec une nouvelle carte magique : la boucle « répète » !",
   "mot": "BOUCLE",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "L'arbre de la famille",
    "defi1": "Défi 1 · Les longues rues",
    "defi2": "Défi 2 · La boucle boguée",
    "defi3": "Défi 3 · Les escaliers",
    "final": "La grande fête",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les longues rues",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · La boucle boguée",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les escaliers",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La grande fête",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "Repeat 4 times!",
    "resume": "In Alsace, Joseph the clockmaker is planning a big family party. Help the Professor deliver the invitations along the long streets of Colmar, with a new magic card: the repeat loop!",
    "mot": "LOOP",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The family tree",
     "defi1": "Challenge 1 · The long streets",
     "defi2": "Challenge 2 · The buggy loop",
     "defi3": "Challenge 3 · The stairs",
     "final": "The big party",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The long streets",
     "Challenge 2 · The buggy loop",
     "Challenge 3 · The stairs",
     "The big party"
    ]
   }
  },
  "ce1:8": {
   "n": 8,
   "titre": "Le labyrinthe d'Halloween",
   "url": "seances/ce1/seance-8/index.html",
   "cle": "arcade-ce1-seance8",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "C'est la nuit d'Halloween au château de Chenonceau ! Hugo le guide a caché des citrouilles dans le labyrinthe du jardin. Flèches, carte ramasser et boucle : utilise tout ce que tu sais pour en sortir !",
   "mot": "LABYRINTHE",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Les citrouilles",
    "defi1": "Défi 1 · Les bugs de la nuit",
    "defi2": "Défi 2 · La carte disparue",
    "defi3": "Défi 3 · Le maître du labyrinthe",
    "final": "La grande traversée",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les bugs de la nuit",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · La carte disparue",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le maître du labyrinthe",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La grande traversée",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The Halloween maze",
    "resume": "It's Halloween night at the Château de Chenonceau! Hugo the guide has hidden pumpkins in the garden maze. Arrows, the pick-up card and the loop: use everything you know to get out!",
    "mot": "MAZE",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The pumpkins",
     "defi1": "Challenge 1 · The night bugs",
     "defi2": "Challenge 2 · The lost card",
     "defi3": "Challenge 3 · The maze master",
     "final": "The great crossing",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The night bugs",
     "Challenge 2 · The lost card",
     "Challenge 3 · The maze master",
     "The great crossing"
    ]
   }
  },
  "ce2:1": {
   "n": 1,
   "titre": "Des flèches aux blocs",
   "url": "seances/ce2/seance-1/index.html",
   "cle": "arcade-ce2-seance1",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "La fusée du Professeur devient une machine à remonter le temps ! Arrivé dans la Préhistoire, son ordinateur ne lit plus les flèches, mais des blocs avec des mots. Écris ses trajets en blocs et retrouve l'écran, le clavier et la souris.",
   "mot": "BLOC",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "L'ordinateur",
    "defi1": "Défi 1 · Mes premiers blocs",
    "defi2": "Défi 2 · Le bloc perdu",
    "defi3": "Défi 3 · Les pierres de silex",
    "final": "Le chemin de la grotte",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Mes premiers blocs",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Le bloc perdu",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les pierres de silex",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le chemin de la grotte",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "From arrows to blocks",
    "resume": "The Professor's rocket becomes a time machine! In Prehistory, his computer no longer reads arrows, but blocks with words. Write his paths in blocks and find the screen, the keyboard and the mouse.",
    "mot": "BLOCK",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The computer",
     "defi1": "Challenge 1 · My first blocks",
     "defi2": "Challenge 2 · The lost block",
     "defi3": "Challenge 3 · The flint stones",
     "final": "The way to the cave",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · My first blocks",
     "Challenge 2 · The lost block",
     "Challenge 3 · The flint stones",
     "The way to the cave"
    ]
   }
  },
  "ce2:2": {
   "n": 2,
   "titre": "Le bon programme",
   "url": "seances/ce2/seance-2/index.html",
   "cle": "arcade-ce2-seance2",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Le vent a déchiré le plan du campement d'Oko ! Pour retrouver les morceaux, suis les traces de pas des chasseurs : trouve le programme qui fait exactement le même trajet, répare les blocs faux, puis écris le tien.",
   "mot": "PROGRAMME",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le plan d'oko",
    "defi1": "Défi 1 · Sur les traces",
    "defi2": "Défi 2 · Le mauvais bloc",
    "defi3": "Défi 3 · Le pisteur",
    "final": "Retour au campement",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Sur les traces",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Le mauvais bloc",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le pisteur",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "Retour au campement",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The right program",
    "resume": "The wind has torn the map of Oko's camp! To find the pieces, follow the hunters' footprints: find the program that makes exactly the same path, fix the wrong blocks, then write your own.",
    "mot": "PROGRAM",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "Oko's map",
     "defi1": "Challenge 1 · On the trail",
     "defi2": "Challenge 2 · The wrong block",
     "defi3": "Challenge 3 · The tracker",
     "final": "Back to the camp",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · On the trail",
     "Challenge 2 · The wrong block",
     "Challenge 3 · The tracker",
     "Back to the camp"
    ]
   }
  },
  "ce2:3": {
   "n": 3,
   "titre": "Le bloc qui cloche",
   "url": "seances/ce2/seance-3/index.html",
   "cle": "arcade-ce2-seance3",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Oko et son frère Tak partent à la cueillette, avec les programmes du Professeur. Mais dans chaque programme, un bloc cloche ! Trouve le bloc faux, répare-le, et remplis le panier de noisettes, de baies et de champignons.",
   "mot": "BUG",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le panier d'oko",
    "defi1": "Défi 1 · Le bloc faux",
    "defi2": "Défi 2 · Le bloc en trop",
    "defi3": "Défi 3 · Sans bug",
    "final": "La grande cueillette",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Le bloc faux",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Le bloc en trop",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Sans bug",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La grande cueillette",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The wrong block",
    "resume": "Oko and her brother Tak go gathering food, with the Professor's programs. But in each program, one block is wrong! Find the wrong block, fix it, and fill the basket with hazelnuts, berries and mushrooms.",
    "mot": "BUG",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "Oko's basket",
     "defi1": "Challenge 1 · The wrong block",
     "defi2": "Challenge 2 · The extra block",
     "defi3": "Challenge 3 · No bugs",
     "final": "The big gathering trip",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The wrong block",
     "Challenge 2 · The extra block",
     "Challenge 3 · No bugs",
     "The big gathering trip"
    ]
   }
  },
  "ce2:4": {
   "n": 4,
   "titre": "La grotte de Lascaux",
   "url": "seances/ce2/seance-4/index.html",
   "cle": "arcade-ce2-seance4",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Oko emmène le Professeur dans la grotte de Lascaux, où des artistes peignent des chevaux, des bisons et des cerfs. Dans le noir, il faut suivre un parcours imposé : passer par chaque torche pour l'allumer, puis aller jusqu'au mur peint.",
   "mot": "PARCOURS",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le mur peint",
    "defi1": "Défi 1 · Deux torches",
    "defi2": "Défi 2 · Le bloc dans le noir",
    "defi3": "Défi 3 · Le fond de la grotte",
    "final": "La grande salle",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Deux torches",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Le bloc dans le noir",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le fond de la grotte",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La grande salle",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The Lascaux cave",
    "resume": "Oko takes the Professor into the Lascaux cave, where artists paint horses, bison and deer. In the dark, you must follow a set route: go through every torch to light it, then go to the painted wall.",
    "mot": "ROUTE",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The painted wall",
     "defi1": "Challenge 1 · Two torches",
     "defi2": "Challenge 2 · The block in the dark",
     "defi3": "Challenge 3 · The back of the cave",
     "final": "The big room",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Two torches",
     "Challenge 2 · The block in the dark",
     "Challenge 3 · The back of the cave",
     "The big room"
    ]
   }
  },
  "ce2:5": {
   "n": 5,
   "titre": "Répète pour gagner du temps",
   "url": "seances/ce2/seance-5/index.html",
   "cle": "arcade-ce2-seance5",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "La machine du Professeur avance de quelques milliers d'années : la famille d'Oko construit le premier village ! Les chemins sont très longs. Découvre la boucle « répéter » : avec elle, tu écris de longs trajets avec très peu de blocs.",
   "mot": "BOUCLE",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "La maison",
    "defi1": "Défi 1 · Les longs chemins",
    "defi2": "Défi 2 · Le bloc tombé",
    "defi3": "Défi 3 · Les poteaux",
    "final": "Le tour du village",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les longs chemins",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Le bloc tombé",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les poteaux",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le tour du village",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "Repeat to save time",
    "resume": "The Professor's machine jumps a few thousand years ahead: Oko's family is building the first village! The paths are very long. Discover the “repeat” loop: with it, you write long paths with very few blocks.",
    "mot": "LOOP",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The house",
     "defi1": "Challenge 1 · The long paths",
     "defi2": "Challenge 2 · The fallen block",
     "defi3": "Challenge 3 · The posts",
     "final": "Round the village",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The long paths",
     "Challenge 2 · The fallen block",
     "Challenge 3 · The posts",
     "Round the village"
    ]
   }
  },
  "ce2:6": {
   "n": 6,
   "titre": "Les champs du Néolithique",
   "url": "seances/ce2/seance-6/index.html",
   "cle": "arcade-ce2-seance6",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Au village d'Oko, le blé a poussé : c'est la moisson ! Pour ramasser les épis rangée après rangée, la boucle répète plusieurs blocs à la fois : « aller à droite, ramasser ». Remplis le grenier, et fabrique le premier pain !",
   "mot": "MOTIF",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Du blé au pain",
    "defi1": "Défi 1 · Les rangées",
    "defi2": "Défi 2 · La boucle de Tak",
    "defi3": "Défi 3 · Les grands champs",
    "final": "La dernière moisson",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les rangées",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · La boucle de Tak",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les grands champs",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La dernière moisson",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The Neolithic fields",
    "resume": "In Oko's village, the wheat has grown: it's harvest time! To pick up the ears of wheat row after row, the loop repeats several blocks at once: “go right, pick up”. Fill the granary, and make the first bread!",
    "mot": "PATTERN",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "From wheat to bread",
     "defi1": "Challenge 1 · The rows",
     "defi2": "Challenge 2 · Tak's loop",
     "defi3": "Challenge 3 · The big fields",
     "final": "The last harvest",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The rows",
     "Challenge 2 · Tak's loop",
     "Challenge 3 · The big fields",
     "The last harvest"
    ]
   }
  },
  "ce2:7": {
   "n": 7,
   "titre": "Combien de tours ?",
   "url": "seances/ce2/seance-7/index.html",
   "cle": "arcade-ce2-seance7",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Tak doit ramener les moutons du village dans l'enclos. Ses programmes ont des boucles, mais elles ne font pas le bon nombre de tours : trop, et il dépasse ; pas assez, et il s'arrête trop tôt. Compte les cases, et répare les boucles !",
   "mot": "TOURS",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "L'enclos",
    "defi1": "Défi 1 · Trop ou pas assez ?",
    "defi2": "Défi 2 · Deux boucles",
    "defi3": "Défi 3 · Le berger",
    "final": "Le grand retour",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Trop ou pas assez ?",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Deux boucles",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le berger",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le grand retour",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "How many turns?",
    "resume": "Tak must bring the village sheep back to the pen. His programs have loops, but they don't do the right number of turns: too many, and he goes too far; too few, and he stops too early. Count the squares, and fix the loops!",
    "mot": "TURNS",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The pen",
     "defi1": "Challenge 1 · Too many or too few?",
     "defi2": "Challenge 2 · Two loops",
     "defi3": "Challenge 3 · The shepherd",
     "final": "The big return",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Too many or too few?",
     "Challenge 2 · Two loops",
     "Challenge 3 · The shepherd",
     "The big return"
    ]
   }
  },
  "ce2:8": {
   "n": 8,
   "titre": "Le labyrinthe du mammouth",
   "url": "seances/ce2/seance-8/index.html",
   "cle": "arcade-ce2-seance8",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Avant de rentrer, le Professeur veut voir un mammouth ! Mais un bébé mammouth s'est perdu dans un labyrinthe de glace et de rochers. Avec tes blocs, tes boucles et le bloc « ramasser », ramasse l'herbe et rejoins-le.",
   "mot": "LABYRINTHE",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le mammouth",
    "defi1": "Défi 1 · Le bug du labyrinthe",
    "defi2": "Défi 2 · Le bloc perdu",
    "defi3": "Défi 3 · L'explorateur",
    "final": "La grande traversée",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Le bug du labyrinthe",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Le bloc perdu",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · L'explorateur",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La grande traversée",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The mammoth maze",
    "resume": "Before going home, the Professor wants to see a mammoth! But a baby mammoth is lost in a maze of ice and rocks. With your blocks, your loops and the “pick up” block, gather the grass and reach it.",
    "mot": "MAZE",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The mammoth",
     "defi1": "Challenge 1 · The maze bug",
     "defi2": "Challenge 2 · The lost block",
     "defi3": "Challenge 3 · The explorer",
     "final": "The big crossing",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The maze bug",
     "Challenge 2 · The lost block",
     "Challenge 3 · The explorer",
     "The big crossing"
    ]
   }
  },
  "cm:4": {
   "n": 4,
   "titre": "La machine à nombres",
   "url": "seances/cm/seance-4/index.html",
   "cle": "arcade-cm-seance4",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Les Savants offrent au Professeur un voyage dans le temps : direction le Moyen Âge ! Là-bas, Léonard le marchand a construit une machine à nombres avec les nouveaux chiffres arabes. Programme-la : choisis un nombre, ajoute, répète… et découvre que répéter une addition, c'est multiplier.",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "La machine à nombres",
    "defi1": "Défi 1 · Les boucles",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Les variables",
    "defi4": "Défi 4 · Le débogage",
    "final": "La traversée de la ville",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les boucles",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les variables",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Le débogage",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "La traversée de la ville",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The number machine",
    "resume": "The Scientists give the Professor a trip through time: off to the Middle Ages! There, Leonardo the merchant has built a number machine with the new Arabic numerals. Program it: choose a number, add, repeat… and discover that repeating an addition is multiplying.",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The number machine",
     "defi1": "Challenge 1 · Loops",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · Variables",
     "defi4": "Challenge 4 · Debugging",
     "final": "Across the town",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Loops",
     "Challenge 2 · Conditions",
     "Challenge 3 · Variables",
     "Challenge 4 · Debugging",
     "Across the town"
    ]
   }
  },
  "cm:5": {
   "n": 5,
   "titre": "Le stylo du robot",
   "url": "seances/cm/seance-5/index.html",
   "cle": "arcade-cm-seance5",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Au Moyen Âge, le maître bâtisseur trace les plans de sa cathédrale : des carrés, des rectangles, des angles droits. Programme le stylo du robot avec des boucles pour dessiner ses figures sans te tromper !",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Les plans de la cathédrale",
    "defi1": "Défi 1 · Les boucles",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Les variables",
    "defi4": "Défi 4 · Le débogage",
    "final": "Le grand chemin",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les boucles",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les variables",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Le débogage",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le grand chemin",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The robot's pen",
    "resume": "In the Middle Ages, the master builder draws the plans of his cathedral: squares, rectangles, right angles. Program the robot's pen with loops to draw his shapes without a single mistake!",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The cathedral plans",
     "defi1": "Challenge 1 · Loops",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · Variables",
     "defi4": "Challenge 4 · Debugging",
     "final": "The big path",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Loops",
     "Challenge 2 · Conditions",
     "Challenge 3 · Variables",
     "Challenge 4 · Debugging",
     "The big path"
    ]
   }
  },
  "cm:6": {
   "n": 6,
   "titre": "Le château s'anime",
   "url": "seances/cm/seance-6/index.html",
   "cle": "arcade-cm-seance6",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Au château fort, le seigneur prépare une grande fête. Mais personne ne bouge : le garde, la cuisinière et les paysans ne savent plus quand agir ! Programme le château avec des « quand… alors… » pour que tout s'anime.",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Les tours du château",
    "defi1": "Défi 1 · Les boucles",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Les variables",
    "defi4": "Défi 4 · Le débogage",
    "final": "La traversée de la cour",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les boucles",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les variables",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Le débogage",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "La traversée de la cour",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The castle comes to life",
    "resume": "At the castle, the lord is getting a big feast ready. But nobody is moving: the guard, the cook and the peasants don't know when to act! Program the castle with “when… then…” so that everything comes to life.",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The castle towers",
     "defi1": "Challenge 1 · Loops",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · Variables",
     "defi4": "Challenge 4 · Debugging",
     "final": "Across the courtyard",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Loops",
     "Challenge 2 · Conditions",
     "Challenge 3 · Variables",
     "Challenge 4 · Debugging",
     "Across the courtyard"
    ]
   }
  },
  "cm:7": {
   "n": 7,
   "titre": "Le marché médiéval",
   "url": "seances/cm/seance-7/index.html",
   "cle": "arcade-cm-seance7",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Au grand marché du Moyen Âge, Berthe vend ses pommes, paie le péage… et ne sait plus combien de pièces il lui reste ! Aide-la avec une variable « pièces » : on l'augmente quand elle vend, on la diminue quand elle paie.",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Les bourses de berthe",
    "defi1": "Défi 1 · Les boucles",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Les variables",
    "defi4": "Défi 4 · Le débogage",
    "final": "La traversée du marché",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les boucles",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les variables",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Le débogage",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "La traversée du marché",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The medieval market",
    "resume": "At the big market in the Middle Ages, Bertha sells her apples, pays the toll… and no longer knows how many coins she has left! Help her with a “coins” variable: it goes up when she sells, and down when she pays.",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "Bertha's purses",
     "defi1": "Challenge 1 · Loops",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · Variables",
     "defi4": "Challenge 4 · Debugging",
     "final": "Across the market",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Loops",
     "Challenge 2 · Conditions",
     "Challenge 3 · Variables",
     "Challenge 4 · Debugging",
     "Across the market"
    ]
   }
  },
  "cm:8": {
   "n": 8,
   "titre": "Le message du chevalier",
   "url": "seances/cm/seance-8/index.html",
   "cle": "arcade-cm-seance8",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Le chevalier Aymeric doit porter un message au roi. Mais un lutin farceur a mis des bugs partout dans son programme de route ! Boucles, conditions, variables : trouve chaque bug et corrige-le pour que le message arrive à temps.",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le message du roi",
    "defi1": "Défi 1 · Les boucles",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Les variables",
    "defi4": "Défi 4 · Le débogage",
    "final": "Le grand galop",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les boucles",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les variables",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Le débogage",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le grand galop",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The knight's message",
    "resume": "Sir Aymeric the knight must carry a message to the king. But a mischievous goblin has put bugs all over his route program! Loops, conditions, variables: find each bug and fix it so the message arrives in time.",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The king's message",
     "defi1": "Challenge 1 · Loops",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · Variables",
     "defi4": "Challenge 4 · Debugging",
     "final": "The great gallop",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Loops",
     "Challenge 2 · Conditions",
     "Challenge 3 · Variables",
     "Challenge 4 · Debugging",
     "The great gallop"
    ]
   }
  },
  "cm2:1": {
   "n": 1,
   "titre": "Le retour du Professeur",
   "url": "seances/cm2/seance-1/index.html",
   "cle": "arcade-cm2-seance1",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Le Professeur Pile Poil revient sur Terre pour un grand tour de France ! Mais l'ordinateur de sa fusée s'est endormi pendant les vacances. Réveille-le en révisant les boucles, les conditions et les variables, puis atterris en France.",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "L'ordinateur de bord",
    "defi1": "Défi 1 · Les boucles",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Les variables",
    "defi4": "Défi 4 · Le débogage",
    "final": "L'arrivée sur Terre",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les boucles",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les variables",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Le débogage",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "L'arrivée sur Terre",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The Professor is back",
    "resume": "Professor Pile Poil is coming back to Earth for a big tour of France! But his rocket's computer fell asleep during the holidays. Wake it up by revising loops, conditions and variables, then land in France.",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The on-board computer",
     "defi1": "Challenge 1 · Loops",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · Variables",
     "defi4": "Challenge 4 · Debugging",
     "final": "Arriving on Earth",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Loops",
     "Challenge 2 · Conditions",
     "Challenge 3 · Variables",
     "Challenge 4 · Debugging",
     "Arriving on Earth"
    ]
   }
  },
  "cm2:2": {
   "n": 2,
   "titre": "La frise géante",
   "url": "seances/cm2/seance-2/index.html",
   "cle": "arcade-cm2-seance2",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Première étape du grand tour de France : un musée de Paris. Le robot peintre doit finir une frise géante de l'histoire de France, mais il répète ses motifs n'importe comment. Aide-le avec des boucles dans des boucles et des suites de nombres !",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "La frise géante",
    "defi1": "Défi 1 · Les boucles imbriquées",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Variables et suites",
    "defi4": "Défi 4 · Le débogage",
    "final": "Vers la grande frise",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les boucles imbriquées",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Variables et suites",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Le débogage",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "Vers la grande frise",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The giant timeline",
    "resume": "First stop on the big tour of France: a museum in Paris. The painter robot must finish a giant timeline of French history, but it repeats its patterns all wrong. Help it with loops inside loops and number sequences!",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The giant timeline",
     "defi1": "Challenge 1 · Nested loops",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · Variables and sequences",
     "defi4": "Challenge 4 · Debugging",
     "final": "To the giant timeline",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Nested loops",
     "Challenge 2 · Conditions",
     "Challenge 3 · Variables and sequences",
     "Challenge 4 · Debugging",
     "To the giant timeline"
    ]
   }
  },
  "cm2:3": {
   "n": 3,
   "titre": "L'Empire en chiffres",
   "url": "seances/cm2/seance-3/index.html",
   "cle": "arcade-cm2-seance3",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Le grand tour continue en Corse, à Ajaccio, où est né Napoléon. Le musée prépare l'exposition « L'Empire en chiffres », mais son robot guide compte n'importe comment. Apprends-lui à compter avec une variable compteur !",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "L'empire en chiffres",
    "defi1": "Défi 1 · Les boucles",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Le compteur",
    "defi4": "Défi 4 · Le débogage",
    "final": "Jusqu'à la maison de Napoléon",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les boucles",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le compteur",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Le débogage",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "Jusqu'à la maison de Napoléon",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The Empire in numbers",
    "resume": "The big tour carries on in Corsica, in Ajaccio, where Napoleon was born. The museum is getting ready for the exhibition “The Empire in numbers”, but its guide robot counts all wrong. Teach it to count with a counter variable!",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The empire in numbers",
     "defi1": "Challenge 1 · Loops",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · The counter",
     "defi4": "Challenge 4 · Debugging",
     "final": "To Napoleon's house",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Loops",
     "Challenge 2 · Conditions",
     "Challenge 3 · The counter",
     "Challenge 4 · Debugging",
     "To Napoleon's house"
    ]
   }
  },
  "cm2:4": {
   "n": 4,
   "titre": "Les fleuves de France",
   "url": "seances/cm2/seance-4/index.html",
   "cle": "arcade-cm2-seance4",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Le Professeur suit la Loire, le plus long fleuve de France, de sa source jusqu'à l'océan. Mais après la tempête, des troncs d'arbres bloquent la rive. Programme ses pas avec des conditions : si un tronc est devant, alors on le dégage, sinon on avance !",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Les fleuves de france",
    "defi1": "Défi 1 · Les boucles",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Les variables",
    "defi4": "Défi 4 · Le débogage",
    "final": "De la source à l'océan",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les boucles",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les variables",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Le débogage",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "De la source à l'océan",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The rivers of France",
    "resume": "The Professor is following the Loire, the longest river in France, from its source to the ocean. But after the storm, tree trunks are blocking the riverbank. Program his steps with conditions: if there's a trunk in front, then clear it, else move forward!",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The rivers of france",
     "defi1": "Challenge 1 · Loops",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · Variables",
     "defi4": "Challenge 4 · Debugging",
     "final": "From the source to the ocean",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Loops",
     "Challenge 2 · Conditions",
     "Challenge 3 · Variables",
     "Challenge 4 · Debugging",
     "From the source to the ocean"
    ]
   }
  },
  "cm2:5": {
   "n": 5,
   "titre": "Le château d'eau",
   "url": "seances/cm2/seance-5/index.html",
   "cle": "arcade-cm2-seance5",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Le château d'eau d'un village est presque vide ! Avec le Professeur, programme une simulation : une variable niveau d'eau qui monte et qui baisse, et une condition pour remplir quand c'est trop bas.",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le château d'eau",
    "defi1": "Défi 1 · Les boucles",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Les variables",
    "defi4": "Défi 4 · Le débogage",
    "final": "L'eau au village",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les boucles",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les variables",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Le débogage",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "L'eau au village",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The water tower",
    "resume": "A village water tower is almost empty! With the Professor, program a simulation: a water level variable that goes up and down, and a condition to fill up when it gets too low.",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The water tower",
     "defi1": "Challenge 1 · Loops",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · Variables",
     "defi4": "Challenge 4 · Debugging",
     "final": "Water for the village",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Loops",
     "Challenge 2 · Conditions",
     "Challenge 3 · Variables",
     "Challenge 4 · Debugging",
     "Water for the village"
    ]
   }
  },
  "cm2:6": {
   "n": 6,
   "titre": "Le pont qui s'écroule",
   "url": "seances/cm2/seance-6/index.html",
   "cle": "arcade-cm2-seance6",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Craaac ! Le vieux pont s'écroule sous les pieds du Professeur ! Comme les ingénieurs, apprends à modifier, tester et valider : lance chaque programme, trouve le bug, corrige-le, et relance jusqu'à ce que le pont tienne.",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le pont à réparer",
    "defi1": "Défi 1 · Les boucles",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Les variables",
    "defi4": "Défi 4 · Tester et corriger",
    "final": "La grande traversée",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les boucles",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les variables",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Tester et corriger",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "La grande traversée",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The collapsing bridge",
    "resume": "Craaack! The old bridge collapses under the Professor's feet! Like engineers, learn to change, test and check: run each program, find the bug, fix it, and run it again until the bridge holds.",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The bridge to repair",
     "defi1": "Challenge 1 · Loops",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · Variables",
     "defi4": "Challenge 4 · Test and fix",
     "final": "The big crossing",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Loops",
     "Challenge 2 · Conditions",
     "Challenge 3 · Variables",
     "Challenge 4 · Test and fix",
     "The big crossing"
    ]
   }
  },
  "cm2:7": {
   "n": 7,
   "titre": "Mes propres blocs",
   "url": "seances/cm2/seance-7/index.html",
   "cle": "arcade-cm2-seance7",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "C'est le 14 juillet ! Pour le défilé, le Professeur doit planter des drapeaux tout le long de la rue. Son programme répète sans arrêt les mêmes lignes : fabrique ton propre bloc, un morceau de programme qu'on écrit une seule fois et qu'on réutilise.",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le drapeau de la mairie",
    "defi1": "Défi 1 · Mes blocs",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Les variables",
    "defi4": "Défi 4 · Le débogage",
    "final": "Le parcours du défilé",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Mes blocs",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les variables",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Le débogage",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le parcours du défilé",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "My own blocks",
    "resume": "It's the 14th of July! For the parade, the Professor has to plant flags all along the street. His program keeps repeating the same lines: make your own block, a piece of program you write just once and use again and again.",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The town hall flag",
     "defi1": "Challenge 1 · My blocks",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · Variables",
     "defi4": "Challenge 4 · Debugging",
     "final": "The parade route",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · My blocks",
     "Challenge 2 · Conditions",
     "Challenge 3 · Variables",
     "Challenge 4 · Debugging",
     "The parade route"
    ]
   }
  },
  "cm2:8": {
   "n": 8,
   "titre": "Le vote de la classe",
   "url": "seances/cm2/seance-8/index.html",
   "cle": "arcade-cm2-seance8",
   "max": 30,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "La classe vote pour choisir sa sortie de fin d'année ! Avec le Professeur, organise le vote comme en République : distribue les bulletins, compte les voix avec une variable, et décide avec des conditions. Le grand défi de la période !",
   "mot": "",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "L'urne de la classe",
    "defi1": "Défi 1 · Les boucles",
    "defi2": "Défi 2 · Les conditions",
    "defi3": "Défi 3 · Les variables",
    "defi4": "Défi 4 · Le débogage",
    "final": "Le bureau de vote",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les boucles",
     "niveau": "moyen",
     "pts": [
      "d1a",
      "d1b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les conditions",
     "niveau": "moyen",
     "pts": [
      "d2a",
      "d2b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les variables",
     "niveau": "moyen",
     "pts": [
      "d3a",
      "d3b"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 4 · Le débogage",
     "niveau": "difficile",
     "pts": [
      "d4"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le bureau de vote",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The class vote",
    "resume": "The class is voting to choose its end-of-year trip! With the Professor, run the vote like in the Republic: hand out the ballots, count the votes with a variable, and decide with conditions. The big challenge of the term!",
    "mot": "",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The class ballot box",
     "defi1": "Challenge 1 · Loops",
     "defi2": "Challenge 2 · Conditions",
     "defi3": "Challenge 3 · Variables",
     "defi4": "Challenge 4 · Debugging",
     "final": "The polling station",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Loops",
     "Challenge 2 · Conditions",
     "Challenge 3 · Variables",
     "Challenge 4 · Debugging",
     "The polling station"
    ]
   }
  },
  "cp:4": {
   "n": 4,
   "titre": "La pluie de météorites",
   "url": "seances/cp/seance-4/index.html",
   "cle": "arcade-seance4",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Une pluie de météorites est tombée dans le parc, et les programmes de vol du Professeur foncent dedans ! Trouve les flèches fausses, répare-les, et ramasse trois éclats d'étoile avant le grand décollage.",
   "mot": "DÉBOGUER",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le ciel étoilé",
    "defi1": "Défi 1 · La flèche fausse",
    "defi2": "Défi 2 · La flèche oubliée",
    "defi3": "Défi 3 · Le slalom",
    "final": "Le grand décollage",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · La flèche fausse",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · La flèche oubliée",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le slalom",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le grand décollage",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The meteor shower",
    "resume": "A meteor shower fell into the park, and the Professor's flight programs crash into the meteorites! Find the wrong arrows, fix them, and pick up three star sparkles before the big take-off.",
    "mot": "DEBUG",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The starry sky",
     "defi1": "Challenge 1 · The wrong arrow",
     "defi2": "Challenge 2 · The forgotten arrow",
     "defi3": "Challenge 3 · The slalom",
     "final": "The big take-off",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The wrong arrow",
     "Challenge 2 · The forgotten arrow",
     "Challenge 3 · The slalom",
     "The big take-off"
    ]
   }
  },
  "cp:5": {
   "n": 5,
   "titre": "Le chemin le plus court",
   "url": "seances/cp/seance-5/index.html",
   "cle": "arcade-seance5",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "La fusée du Professeur s'est posée dans la cour d'une école, et son réservoir est presque vide ! Chaque flèche use une goutte de carburant : trouve le chemin le plus court, sans flèche en trop.",
   "mot": "OPTIMISER",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le réservoir",
    "defi1": "Défi 1 · Pas une de trop",
    "defi2": "Défi 2 · La flèche de trop",
    "defi3": "Défi 3 · Le raccourci",
    "final": "Le plein et c'est parti",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Pas une de trop",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · La flèche de trop",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le raccourci",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le plein et c'est parti",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The shortest path",
    "resume": "The Professor's rocket landed in a school playground, and its tank is almost empty! Every arrow uses one drop of fuel: find the shortest path, with no extra arrows.",
    "mot": "OPTIMISE",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The fuel tank",
     "defi1": "Challenge 1 · Not one too many",
     "defi2": "Challenge 2 · The extra arrow",
     "defi3": "Challenge 3 · The shortcut",
     "final": "Fill up and go",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Not one too many",
     "Challenge 2 · The extra arrow",
     "Challenge 3 · The shortcut",
     "Fill up and go"
    ]
   }
  },
  "cp:6": {
   "n": 6,
   "titre": "Les outils du Professeur",
   "url": "seances/cp/seance-6/index.html",
   "cle": "arcade-seance6",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Avant de partir pour Mars, le Professeur doit réparer sa fusée… mais ses outils ont roulé dans la cour ! Découvre le bloc « ramasser » pour récupérer chaque outil.",
   "mot": "ITEM",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "La boîte à outils",
    "defi1": "Défi 1 · La carte oubliée",
    "defi2": "Défi 2 · La carte fausse",
    "defi3": "Défi 3 · Le mécanicien",
    "final": "La grande réparation",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · La carte oubliée",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · La carte fausse",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le mécanicien",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La grande réparation",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The Professor's tools",
    "resume": "Before leaving for Mars, the Professor must fix his rocket… but his tools have rolled across the playground! Discover the « pick up » block to get each tool back.",
    "mot": "ITEM",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The toolbox",
     "defi1": "Challenge 1 · The forgotten card",
     "defi2": "Challenge 2 · The wrong card",
     "defi3": "Challenge 3 · The mechanic",
     "final": "The big repair",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The forgotten card",
     "Challenge 2 · The wrong card",
     "Challenge 3 · The mechanic",
     "The big repair"
    ]
   }
  },
  "cp:7": {
   "n": 7,
   "titre": "Les escaliers de Mars",
   "url": "seances/cp/seance-7/index.html",
   "cle": "arcade-seance7",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Le Professeur est arrivé sur Mars ! Pour appeler ses amis depuis le sommet de la montagne, il doit grimper de grands escaliers. Découvre la boucle « répète » : moins de cartes pour monter plus haut !",
   "mot": "BOUCLE",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "La montagne de mars",
    "defi1": "Défi 1 · La boucle boguée",
    "defi2": "Défi 2 · Les escaliers",
    "defi3": "Défi 3 · Le cristal",
    "final": "Le sommet de Mars",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · La boucle boguée",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Les escaliers",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le cristal",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le sommet de Mars",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The stairs of Mars",
    "resume": "The Professor has landed on Mars! To call his friends from the top of the mountain, he must climb big staircases. Discover the « repeat » loop: fewer cards to climb higher!",
    "mot": "LOOP",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The mars mountain",
     "defi1": "Challenge 1 · The buggy loop",
     "defi2": "Challenge 2 · The stairs",
     "defi3": "Challenge 3 · The crystal",
     "final": "The top of Mars",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The buggy loop",
     "Challenge 2 · The stairs",
     "Challenge 3 · The crystal",
     "The top of Mars"
    ]
   }
  },
  "cp:8": {
   "n": 8,
   "titre": "Le grand labyrinthe",
   "url": "seances/cp/seance-8/index.html",
   "cle": "arcade-seance8",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Les savants ont répondu au Professeur : « Si les enfants de la Terre sont si malins, qu'ils traversent notre grand labyrinthe ! » Flèches, bloc ramasser, boucle et chemin le plus court : utilise tout ce que tu sais !",
   "mot": "LABYRINTHE",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le plan du labyrinthe",
    "defi1": "Défi 1 · Les pièges",
    "defi2": "Défi 2 · Le long couloir",
    "defi3": "Défi 3 · Le plus malin",
    "final": "La grande traversée",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2",
      "q3"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Les pièges",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Le long couloir",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le plus malin",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La grande traversée",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The great maze",
    "resume": "The scientists answered the Professor: « If Earth children are so clever, let them cross our great maze! » Arrows, the pick-up block, the loop and the shortest path: use everything you know!",
    "mot": "MAZE",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The maze map",
     "defi1": "Challenge 1 · The traps",
     "defi2": "Challenge 2 · The long corridor",
     "defi3": "Challenge 3 · The smartest",
     "final": "The great crossing",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The traps",
     "Challenge 2 · The long corridor",
     "Challenge 3 · The smartest",
     "The great crossing"
    ]
   }
  },
  "gs:1": {
   "n": 1,
   "titre": "Le Professeur arrive à l'école",
   "url": "seances/gs/seance-1/index.html",
   "cle": "arcade-gs-seance1",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "La fusée du Professeur Pile Poil atterrit dans la cour de ton école ! Guide sa tête-robot case par case, avec des flèches, jusqu'à la porte de la classe.",
   "mot": "LA FLÈCHE",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "L'école",
    "defi1": "Défi 1 · Tout droit",
    "defi2": "Défi 2 · La flèche qui manque",
    "defi3": "Défi 3 · Le virage",
    "final": "La porte de la classe",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Tout droit",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · La flèche qui manque",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le virage",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La porte de la classe",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The Professor comes to school",
    "resume": "Professor Pile Poil's rocket lands in your school yard! Guide his robot head square by square, with arrows, to the classroom door.",
    "mot": "THE ARROW",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The school",
     "defi1": "Challenge 1 · Straight ahead",
     "defi2": "Challenge 2 · The missing arrow",
     "defi3": "Challenge 3 · The turn",
     "final": "The classroom door",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Straight ahead",
     "Challenge 2 · The missing arrow",
     "Challenge 3 · The turn",
     "The classroom door"
    ]
   }
  },
  "gs:2": {
   "n": 2,
   "titre": "Devant, derrière, à côté",
   "url": "seances/gs/seance-2/index.html",
   "cle": "arcade-gs-seance2",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Un coup de vent a fait tomber les crayons partout dans la classe ! Avec les quatre flèches, guide le Professeur vers chaque crayon, puis jusqu'à la boîte de rangement.",
   "mot": "LES 4 FLÈCHES",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "L'étagère",
    "defi1": "Défi 1 · La bonne flèche",
    "defi2": "Défi 2 · Le crayon",
    "defi3": "Défi 3 · Le plan de la classe",
    "final": "Le grand rangement",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · La bonne flèche",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Le crayon",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le plan de la classe",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le grand rangement",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "In front, behind, next to",
    "resume": "A gust of wind knocked the pencils all over the classroom! With the four arrows, guide the Professor to each pencil, then to the tidy-up box.",
    "mot": "THE 4 ARROWS",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The shelf",
     "defi1": "Challenge 1 · The right arrow",
     "defi2": "Challenge 2 · The pencil",
     "defi3": "Challenge 3 · The classroom map",
     "final": "The big tidy-up",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The right arrow",
     "Challenge 2 · The pencil",
     "Challenge 3 · The classroom map",
     "The big tidy-up"
    ]
   }
  },
  "gs:3": {
   "n": 3,
   "titre": "La main qui tourne",
   "url": "seances/gs/seance-3/index.html",
   "cle": "arcade-gs-seance3",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "C'est la récréation ! Le Professeur confond sa gauche et sa droite, et les ballons roulent partout dans la cour. Aide-le à tourner du bon côté pour les remettre dans le panier.",
   "mot": "GAUCHE · DROITE",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le panier",
    "defi1": "Défi 1 · Gauche ou droite ?",
    "defi2": "Défi 2 · L'aller-retour",
    "defi3": "Défi 3 · Les coins de la cour",
    "final": "La fin de la récré",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Gauche ou droite ?",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · L'aller-retour",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les coins de la cour",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La fin de la récré",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The turning hand",
    "resume": "It's playtime! The Professor mixes up his left and his right, and the balls roll all over the yard. Help him turn the right way to put them back in the basket.",
    "mot": "LEFT · RIGHT",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The basket",
     "defi1": "Challenge 1 · Left or right?",
     "defi2": "Challenge 2 · There and back",
     "defi3": "Challenge 3 · The yard corners",
     "final": "The end of playtime",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Left or right?",
     "Challenge 2 · There and back",
     "Challenge 3 · The yard corners",
     "The end of playtime"
    ]
   }
  },
  "gs:4": {
   "n": 4,
   "titre": "Trois flèches pour la fusée",
   "url": "seances/gs/seance-4/index.html",
   "cle": "arcade-gs-seance4",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Le Professeur veut montrer sa fusée à la classe, au bout de la cour ! Choisis trois flèches, range-les dans le bon ordre, et ramasse les étoiles tombées de la fusée.",
   "mot": "LA SÉQUENCE",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "La fusée",
    "defi1": "Défi 1 · La flèche du milieu",
    "defi2": "Défi 2 · Trois flèches",
    "defi3": "Défi 3 · Le caillou",
    "final": "En route pour la fusée",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · La flèche du milieu",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Trois flèches",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le caillou",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "En route pour la fusée",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "Three arrows for the rocket",
    "resume": "The Professor wants to show his rocket to the class, at the end of the yard! Choose three arrows, put them in the right order, and pick up the stars that fell from the rocket.",
    "mot": "THE SEQUENCE",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The rocket",
     "defi1": "Challenge 1 · The middle arrow",
     "defi2": "Challenge 2 · Three arrows",
     "defi3": "Challenge 3 · The stone",
     "final": "Off to the rocket",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The middle arrow",
     "Challenge 2 · Three arrows",
     "Challenge 3 · The stone",
     "Off to the rocket"
    ]
   }
  },
  "gs:5": {
   "n": 5,
   "titre": "Le collier du Professeur",
   "url": "seances/gs/seance-5/index.html",
   "cle": "arcade-gs-seance5",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "C'est l'automne ! Le collier du Professeur a cassé, et ses perles sont tombées dans les feuilles. Trouve ce qui vient après dans les motifs, et suis les chemins en escalier pour rapporter les perles.",
   "mot": "LE MOTIF",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le collier",
    "defi1": "Défi 1 · Le motif des flèches",
    "defi2": "Défi 2 · L'escalier de perles",
    "defi3": "Défi 3 · Le tas de feuilles",
    "final": "Le grand collier",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Le motif des flèches",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · L'escalier de perles",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le tas de feuilles",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le grand collier",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The Professor's necklace",
    "resume": "It's autumn! The Professor's necklace broke, and its beads fell into the leaves. Find what comes next in the patterns, and follow the staircase paths to bring the beads back.",
    "mot": "THE PATTERN",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The necklace",
     "defi1": "Challenge 1 · The arrow pattern",
     "defi2": "Challenge 2 · The bead staircase",
     "defi3": "Challenge 3 · The pile of leaves",
     "final": "The big necklace",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The arrow pattern",
     "Challenge 2 · The bead staircase",
     "Challenge 3 · The pile of leaves",
     "The big necklace"
    ]
   }
  },
  "gs:6": {
   "n": 6,
   "titre": "Le chemin des couleurs",
   "url": "seances/gs/seance-6/index.html",
   "cle": "arcade-gs-seance6",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Le Professeur visite le quartier de l'école avec son plan. Les chemins sont dessinés en couleurs ! Suis les flèches et les pastilles pour aller au parc, à la boulangerie et à la bibliothèque.",
   "mot": "LE CHEMIN DESSINÉ",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le plan du quartier",
    "defi1": "Défi 1 · Le chemin vert",
    "defi2": "Défi 2 · Le chemin orange",
    "defi3": "Défi 3 · Le chemin rose",
    "final": "Le retour à l'école",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Le chemin vert",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Le chemin orange",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Le chemin rose",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le retour à l'école",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "The colour path",
    "resume": "The Professor visits the school's neighbourhood with his map. The paths are drawn in colours! Follow the arrows and the dots to go to the park, the bakery and the library.",
    "mot": "THE DRAWN PATH",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The neighbourhood map",
     "defi1": "Challenge 1 · The green path",
     "defi2": "Challenge 2 · The orange path",
     "defi3": "Challenge 3 · The pink path",
     "final": "Back to school",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The green path",
     "Challenge 2 · The orange path",
     "Challenge 3 · The pink path",
     "Back to school"
    ]
   }
  },
  "gs:7": {
   "n": 7,
   "titre": "Oups, une flèche de trop !",
   "url": "seances/gs/seance-7/index.html",
   "cle": "arcade-gs-seance7",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "Le Professeur va chercher des croissants pour la classe, de l'autre côté de la rue. Mais ses programmes ont une flèche de trop ! Trouve-la et enlève-la, puis traverse au passage piéton.",
   "mot": "LE BUG",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le sac de croissants",
    "defi1": "Défi 1 · Trop loin !",
    "defi2": "Défi 2 · Juste assez",
    "defi3": "Défi 3 · Les plots",
    "final": "Le passage piéton",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · Trop loin !",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Juste assez",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les plots",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "Le passage piéton",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "Oops, one arrow too many!",
    "resume": "The Professor is going to get croissants for the class, across the street. But his programs have one arrow too many! Find it and remove it, then cross at the zebra crossing.",
    "mot": "THE BUG",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The bag of croissants",
     "defi1": "Challenge 1 · Too far!",
     "defi2": "Challenge 2 · Just enough",
     "defi3": "Challenge 3 · The cones",
     "final": "The zebra crossing",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · Too far!",
     "Challenge 2 · Just enough",
     "Challenge 3 · The cones",
     "The zebra crossing"
    ]
   }
  },
  "gs:8": {
   "n": 8,
   "titre": "Jusqu'à la case étoile",
   "url": "seances/gs/seance-8/index.html",
   "cle": "arcade-gs-seance8",
   "max": 20,
   "image": "fusee",
   "decor": [
    [
     "prof",
     "left:34%;top:20%;width:24%"
    ],
    [
     "fusee",
     "right:14%;bottom:14%;width:13%"
    ]
   ],
   "resume": "La nuit tombe sur l'école ! Pour retrouver sa fusée, le Professeur doit aller jusqu'à la case étoile. Écris des chemins de cinq flèches, sans te tromper, et ramasse les petites lunes.",
   "mot": "LE TRAJET",
   "ecrans": {
    "intro": "L'histoire",
    "step2": "Les devinettes",
    "hub": "Le ciel de nuit",
    "defi1": "Défi 1 · La flèche qui manque",
    "defi2": "Défi 2 · Cinq flèches",
    "defi3": "Défi 3 · Les nuages",
    "final": "La case étoile",
    "bilan": "Le bilan"
   },
   "etapes": [
    {
     "nom": "Les devinettes",
     "niveau": "facile",
     "pts": [
      "q1",
      "q2"
     ],
     "img": "terre"
    },
    {
     "nom": "Défi 1 · La flèche qui manque",
     "niveau": "facile",
     "pts": [
      "d1"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 2 · Cinq flèches",
     "niveau": "moyen",
     "pts": [
      "d2"
     ],
     "img": "fusee"
    },
    {
     "nom": "Défi 3 · Les nuages",
     "niveau": "moyen",
     "pts": [
      "d3"
     ],
     "img": "fusee"
    },
    {
     "nom": "La case étoile",
     "niveau": "difficile",
     "pts": [
      "trip"
     ],
     "img": "fusee"
    }
   ],
   "en": {
    "titre": "To the star square",
    "resume": "Night is falling on the school! To get back to his rocket, the Professor must reach the star square. Write paths of five arrows, without a mistake, and pick up the little moons.",
    "mot": "THE PATH",
    "ecrans": {
     "intro": "The story",
     "step2": "The riddles",
     "hub": "The night sky",
     "defi1": "Challenge 1 · The missing arrow",
     "defi2": "Challenge 2 · Five arrows",
     "defi3": "Challenge 3 · The clouds",
     "final": "The star square",
     "bilan": "The summary"
    },
    "etapes": [
     "The riddles",
     "Challenge 1 · The missing arrow",
     "Challenge 2 · Five arrows",
     "Challenge 3 · The clouds",
     "The star square"
    ]
   }
  }
 },
 "notions": {
  "ce1:4": {
   "objectif": "Écrire et relire un programme long (jusqu'à 15 instructions dont 4 virages) sans se tromper.",
   "notions": [
    "Un programme long : jusqu'à 15 instructions",
    "Un virage : la flèche change de direction",
    "Compter les cases de chaque ligne droite",
    "Additionner trois nombres",
    "La météo et les quatre saisons"
   ],
   "competences": [
    "Compter les virages d'un trajet",
    "Compléter un long programme auquel il manque une carte",
    "Trouver et réparer le mauvais virage d'un programme",
    "Écrire un trajet de 15 cartes avec 4 virages",
    "Additionner trois nombres (3 + 4 + 3)",
    "Dire « How's the weather? It's sunny. »",
    "Ranger les saisons dans l'ordre"
   ]
  },
  "ce1:5": {
   "objectif": "Optimiser un programme : atteindre le même but avec le moins d'instructions possible.",
   "notions": [
    "Optimiser : faire la même chose avec moins de cartes",
    "Le plus court chemin : pas de détour",
    "Une carte en trop fait rater l'arrivée",
    "Le compteur de blocs",
    "Comparer et ranger les nombres jusqu'à 1 000",
    "Près, loin : les distances"
   ],
   "competences": [
    "Repérer et enlever une carte en trop",
    "Écrire un trajet avec un nombre de cartes limité",
    "Choisir le meilleur ordre pour ramasser plusieurs objets",
    "Comparer des programmes selon leur longueur",
    "Comparer 305, 350 et 530",
    "Dire « It's long, it's short »"
   ]
  },
  "ce1:6": {
   "objectif": "Utiliser une action « ramasser » au bon moment dans un trajet.",
   "notions": [
    "Une action : le robot ne bouge pas, il agit",
    "La carte ramasser, seulement quand on est sur l'objet",
    "Bug : ramasser au mauvais endroit, ou oublier de ramasser",
    "La table de 2",
    "Un goûter équilibré : un fruit, un laitage, du pain"
   ],
   "competences": [
    "Placer la carte ramasser pile sur la case de l'objet",
    "Retrouver la carte oubliée (une flèche ou ramasser)",
    "Repérer et réparer une carte mal placée",
    "Écrire un trajet qui ramasse deux ou trois objets",
    "Compter de 2 en 2 (4 × 2 = 8)",
    "Dire « I like… / I don't like… »",
    "Choisir un goûter équilibré"
   ]
  },
  "ce1:7": {
   "objectif": "Utiliser la boucle « répète » pour remplacer une suite d'instructions identiques.",
   "notions": [
    "La boucle « répète » : répéter une ou deux cartes plusieurs fois",
    "Le nombre de tours de la boucle (jusqu'à 5)",
    "Une boucle écrit le même trajet avec moins de cartes",
    "Bug : trop ou pas assez de tours",
    "Multiplier, c'est répéter une addition : 4 × 3 = 3 + 3 + 3 + 3",
    "La famille et l'arbre généalogique"
   ],
   "competences": [
    "Repérer des cartes qui se répètent dans un trajet",
    "Écrire une boucle avec le bon nombre de tours",
    "Réparer une boucle qui fait trop ou pas assez de tours",
    "Écrire un escalier avec une boucle de deux cartes",
    "Calculer 4 × 3 en répétant une addition",
    "Nommer les membres de la famille en anglais",
    "Lire un arbre généalogique simple"
   ]
  },
  "ce1:8": {
   "objectif": "Réinvestir les séquences, la carte ramasser et la boucle dans un labyrinthe complet.",
   "notions": [
    "Un labyrinthe : des virages, des couloirs, des impasses",
    "La boucle pour les longs couloirs et les escaliers",
    "La carte ramasser pile sur l'objet",
    "Bug : une flèche, un ramassage ou un nombre de tours",
    "Une suite qui grandit : 1, 2, 4, 7, 11…",
    "Les fêtes d'ici et d'ailleurs"
   ],
   "competences": [
    "Écrire un long trajet avec des boucles et des virages",
    "Ramasser les objets au bon moment",
    "Réparer une flèche, une carte ramasser ou un nombre de tours",
    "Retrouver la carte qui manque dans un programme avec boucle",
    "Trouver le nombre suivant d'une suite (+1, +2, +3, +4…)",
    "Nommer des mots d'Halloween en anglais",
    "Citer une fête d'ailleurs"
   ]
  },
  "ce2:1": {
   "objectif": "Traduire un trajet écrit en flèches en un programme en blocs avec des mots.",
   "notions": [
    "Un bloc est une instruction écrite avec des mots (« aller à droite »)",
    "Une flèche = un bloc : le trajet ne change pas",
    "Lire un programme en blocs comme une phrase",
    "Les parties d'un ordinateur : écran, clavier, souris",
    "Centaines, dizaines, unités (nombres jusqu'à 1 000)"
   ],
   "competences": [
    "Traduire une suite de flèches en blocs",
    "Choisir le programme en blocs qui fait un trajet donné",
    "Retrouver le bloc qui manque dans un programme",
    "Écrire tout un trajet en blocs en évitant les obstacles",
    "Lire un nombre à trois chiffres (342)",
    "Se présenter : « My name is… I'm eight. »"
   ]
  },
  "ce2:2": {
   "objectif": "Retrouver le programme en blocs qui correspond à un trajet observé.",
   "notions": [
    "Un programme : une suite de blocs suivie dans l'ordre",
    "Deux programmes peuvent arriver au même endroit par des chemins différents",
    "Le bon programme fait exactement le trajet observé",
    "Lire un plan grâce à sa légende",
    "Les nombres jusqu'à 10 000"
   ],
   "competences": [
    "Comparer un trajet observé et un programme en blocs",
    "Compléter un programme pour qu'il suive des traces",
    "Trouver et réparer le bloc faux d'un programme",
    "Écrire un programme qui passe par des cases imposées",
    "Écrire un nombre à quatre chiffres (2 500)",
    "Dire comment on se sent : « I'm happy, I'm sad, I'm tired »"
   ]
  },
  "ce2:3": {
   "objectif": "Trouver le bloc faux d'un programme en blocs et le corriger (remplacer ou enlever un bloc).",
   "notions": [
    "Un bug : un bloc faux qui empêche d'arriver au bon endroit",
    "Déboguer : suivre le programme bloc par bloc pour trouver l'erreur",
    "Réparer un bloc : le remplacer, ou enlever un bloc de trop",
    "Les chasseurs-cueilleurs de la Préhistoire",
    "L'addition posée"
   ],
   "competences": [
    "Suivre un programme en blocs case par case",
    "Repérer le bloc qui fait sortir du bon chemin",
    "Remplacer un bloc faux par le bon bloc",
    "Enlever un bloc de trop",
    "Poser et calculer une addition (124 + 35)",
    "Comprendre un nombre en anglais jusqu'à cent (seventy-five)"
   ]
  },
  "ce2:4": {
   "objectif": "Programmer en blocs un parcours imposé qui passe par des points de passage obligatoires.",
   "notions": [
    "Un parcours imposé : un chemin avec des points de passage obligatoires",
    "Découper un long trajet en petites étapes (d'un point de passage au suivant)",
    "Un programme doit passer par tous les points de passage avant l'arrivée",
    "L'art des grottes : Lascaux, les animaux peints",
    "Mesurer des longueurs : le mètre et le centimètre"
   ],
   "competences": [
    "Écrire un programme qui passe par des cases imposées",
    "Découper un trajet en étapes",
    "Retrouver le bloc qui manque dans un parcours",
    "Éviter les obstacles sans oublier un point de passage",
    "Convertir des mètres en centimètres (2 m = 200 cm)",
    "Nommer des animaux en anglais : horse, bison, deer"
   ]
  },
  "ce2:5": {
   "objectif": "Raccourcir un programme en blocs avec la boucle « répéter N fois » (jusqu'à 9 tours).",
   "notions": [
    "Une boucle répète des blocs plusieurs fois",
    "Répéter 6 fois « aller à droite » = 6 blocs « aller à droite »",
    "Une boucle se compte : 1 bloc « répéter » + les blocs qu'elle contient",
    "Le Néolithique : les premiers villages",
    "Les tables de multiplication"
   ],
   "competences": [
    "Repérer des blocs qui se répètent dans un trajet",
    "Remplacer une suite de blocs identiques par une boucle",
    "Choisir le bon nombre de tours",
    "Écrire un trajet avec moins de blocs grâce aux boucles",
    "Calculer avec les tables (6 × 4)",
    "Dire l'heure en anglais : « It's three o'clock »"
   ]
  },
  "ce2:6": {
   "objectif": "Répéter une suite de plusieurs blocs (déplacement + action « ramasser ») avec une boucle.",
   "notions": [
    "Une boucle peut répéter une suite de plusieurs blocs",
    "Le motif qui se répète : « aller à droite, ramasser »",
    "L'ordre des blocs dans la boucle compte",
    "Le Néolithique : l'agriculture et l'élevage",
    "Multiplier par 10 et par 100"
   ],
   "competences": [
    "Repérer le motif qui se répète dans un trajet",
    "Mettre plusieurs blocs dans une boucle, dont « ramasser »",
    "Choisir le bon nombre de tours",
    "Réparer une boucle dont un bloc est faux",
    "Multiplier un nombre par 10 (34 × 10 = 340)",
    "Nommer des aliments et des animaux de la ferme en anglais"
   ]
  },
  "ce2:7": {
   "objectif": "Trouver et corriger le nombre de tours d'une boucle (trop ou pas assez de tours).",
   "notions": [
    "Le nombre de tours d'une boucle = le nombre de fois que les blocs sont répétés",
    "Trop de tours : on dépasse ; pas assez : on s'arrête trop tôt",
    "Compter les cases pour calculer le bon nombre de tours",
    "Mesurer le temps : le siècle (100 ans) et la frise chronologique",
    "Les problèmes de multiplication"
   ],
   "competences": [
    "Compter les cases d'un trajet pour choisir le nombre de tours",
    "Repérer une boucle qui a trop ou pas assez de tours",
    "Corriger le nombre de tours d'une boucle",
    "Écrire un trajet avec plusieurs boucles",
    "Résoudre un problème de multiplication (3 × 5)",
    "Répondre à « How many…? » en anglais"
   ]
  },
  "ce2:8": {
   "objectif": "Réinvestir séquences, boucles et bloc « ramasser » pour sortir d'un labyrinthe en blocs.",
   "notions": [
    "Un labyrinthe se découpe en lignes droites : une boucle par ligne droite",
    "Séquence + boucles + action « ramasser » dans un même programme",
    "Déboguer un programme long : un bloc faux ou un mauvais nombre de tours",
    "Les animaux disparus : le mammouth laineux",
    "Les problèmes en plusieurs étapes"
   ],
   "competences": [
    "Découper un labyrinthe en lignes droites",
    "Écrire un programme avec plusieurs boucles et des blocs « ramasser »",
    "Trouver le bloc ou le nombre de tours qui cloche",
    "Compléter un programme avec le bloc qui manque",
    "Résoudre un problème en deux étapes ((3 + 4) × 2)",
    "Décrire en anglais : big, small, tall"
   ]
  },
  "cm:4": {
   "objectif": "Coder un programme de calcul en blocs (mettre, ajouter, répéter) et comprendre qu'une multiplication est une addition répétée dans une boucle.",
   "notions": [
    "Programme de calcul : choisir un nombre, puis faire des opérations dans l'ordre",
    "Multiplier, c'est répéter une addition (boucle)",
    "Variable : mettre et ajouter (ajouter un nombre négatif enlève)",
    "Boucle dans une boucle",
    "Condition si… alors… sinon",
    "Les chiffres arabes et le zéro arrivent en Europe au Moyen Âge"
   ],
   "competences": [
    "Suivre un programme de calcul ligne par ligne",
    "Calculer la valeur d'une variable à la fin d'un programme",
    "Écrire une multiplication comme une addition répétée",
    "Remplacer un programme trop long par des boucles",
    "Choisir une condition qui marche dans plusieurs situations",
    "Trouver et corriger la ligne qui a un bug"
   ]
  },
  "cm:5": {
   "objectif": "Tracer un carré et un rectangle avec des boucles (une boucle par côté) et réinvestir conditions, variables et débogage.",
   "notions": [
    "Une boucle par côté pour tracer une figure",
    "Le carré : quatre côtés égaux et quatre angles droits",
    "Le rectangle : les côtés opposés ont la même longueur",
    "Boucle dans une boucle",
    "Variable : l'encre qui diminue à chaque trait",
    "Les cathédrales : la géométrie des bâtisseurs"
   ],
   "competences": [
    "Écrire le tour d'un rectangle avec une boucle par côté",
    "Reconnaître un carré et un rectangle à partir d'un programme",
    "Contourner un obstacle en répétant un motif",
    "Choisir une condition qui marche dans plusieurs situations",
    "Suivre la valeur d'une variable ligne par ligne",
    "Trouver et corriger la ligne qui a un bug"
   ]
  },
  "cm:6": {
   "objectif": "Comprendre « quand ceci arrive, alors fais cela » (un événement) à travers les conditions si… alors… sinon, et réinvestir boucles, variables et débogage.",
   "notions": [
    "Événement : quand ceci arrive, alors fais cela",
    "Condition si… alors… sinon",
    "Un message fait réagir un autre personnage",
    "Boucle dans une boucle",
    "Variable : l'énergie qui monte et qui descend",
    "Le périmètre : la longueur du tour d'une figure"
   ],
   "competences": [
    "Faire réagir un personnage à ce qu'il rencontre",
    "Choisir une condition qui marche dans plusieurs situations",
    "Écrire un motif répété avec une boucle dans une boucle",
    "Calculer un périmètre avec des additions répétées",
    "Suivre la valeur d'une variable ligne par ligne",
    "Trouver et corriger la ligne qui a un bug"
   ]
  },
  "cm:7": {
   "objectif": "Augmenter et diminuer une variable (ajouter un nombre positif ou négatif) pour suivre l'argent d'une marchande, et réinvestir boucles, conditions et débogage.",
   "notions": [
    "Variable : une boîte avec un nom (pièces) et une valeur qui change",
    "Augmenter une variable : ajouter un nombre positif",
    "Diminuer une variable : ajouter un nombre négatif",
    "Une boucle qui répète une addition (compter de 5 en 5, de 10 en 10)",
    "Condition sur une variable : si pièces < 3",
    "Se nourrir au Moyen Âge : le marché"
   ],
   "competences": [
    "Suivre la valeur d'une variable ligne par ligne",
    "Augmenter et diminuer une variable dans un programme",
    "Gérer une réserve de pièces sur un trajet",
    "Choisir une condition qui marche dans plusieurs situations",
    "Remplacer un programme trop long par des boucles",
    "Trouver et corriger la ligne qui a un bug"
   ]
  },
  "cm:8": {
   "objectif": "Déboguer des programmes qui mélangent boucles, conditions et variables : lancer, observer ce qui ne va pas, trouver la ligne fausse et choisir la bonne correction.",
   "notions": [
    "Déboguer : lancer, observer, trouver la ligne, corriger, relancer",
    "Des bugs de nature différente : valeur, nombre de tours, condition, action",
    "Boucle dans une boucle",
    "Une condition dans une autre condition",
    "Variable : l'avoine du cheval qui monte et qui descend",
    "Communiquer au Moyen Âge : messagers, parchemins et sceaux"
   ],
   "competences": [
    "Observer le résultat d'un programme pour deviner où est le bug",
    "Trouver la ligne qui a un bug et la corriger",
    "Suivre la valeur d'une variable dans une condition",
    "Compter les tours d'une boucle dans une boucle",
    "Choisir une condition qui marche dans plusieurs situations",
    "Écrire un programme court avec des boucles"
   ]
  },
  "cm2:1": {
   "objectif": "Réinvestir les notions du CM1 : boucles (répéter un groupe d'instructions), conditions si… alors… sinon, variables (mettre, ajouter) et débogage.",
   "notions": [
    "Une boucle répète une instruction ou tout un groupe d'instructions",
    "Condition si… alors… sinon",
    "Nombre de tours d'une boucle",
    "Variable : mettre et ajouter",
    "Déboguer : trouver la ligne fausse et la corriger",
    "Le territoire français : la métropole et les outre-mer"
   ],
   "competences": [
    "Remplacer un programme trop long par des boucles",
    "Choisir une condition qui marche dans plusieurs situations",
    "Suivre la valeur d'une variable ligne par ligne",
    "Gérer une réserve avec une variable (carburant, stations)",
    "Trouver et corriger la ligne qui a un bug",
    "Écrire un programme court avec des boucles"
   ]
  },
  "cm2:2": {
   "objectif": "Utiliser des boucles imbriquées (une boucle dans une boucle) pour reproduire un motif, et programmer une suite de nombres avec une boucle et une variable.",
   "notions": [
    "Boucles imbriquées : une boucle dans une boucle",
    "Motif qui se répète (frise)",
    "Suite de nombres : l'écart entre deux nombres",
    "La suite 7, 15, 31, 63 : on double et on ajoute un",
    "Variable : mettre et ajouter dans une boucle",
    "La frise historique : la Révolution, la République, l'Empire"
   ],
   "competences": [
    "Repérer un motif qui se répète, et un motif dans le motif",
    "Remplacer un programme long par des boucles imbriquées",
    "Trouver le nombre suivant d'une suite",
    "Calculer une suite avec une boucle et une variable",
    "Choisir une condition qui marche dans plusieurs couloirs",
    "Trouver et corriger un bug dans une boucle imbriquée"
   ]
  },
  "cm2:3": {
   "objectif": "Utiliser une variable comme compteur : la mettre à zéro, lui ajouter un nombre à chaque tour de boucle, la faire compter à rebours, et corriger un compteur qui compte mal.",
   "notions": [
    "Une variable compteur : mettre à zéro, puis ajouter",
    "Compter dans une boucle (et dans une boucle imbriquée)",
    "Compter à rebours : ajouter -1",
    "Un entier multiplié par une fraction (trois quarts de vingt)",
    "Déboguer un compteur",
    "Napoléon et l'Empire (1769, 1804)"
   ],
   "competences": [
    "Initialiser une variable avant de compter",
    "Prévoir la valeur d'un compteur après une boucle",
    "Calculer une fraction d'un nombre avec un programme",
    "Utiliser un compteur dans une condition",
    "Trouver et corriger la ligne qui fait mal compter",
    "Écrire un programme court avec des boucles"
   ]
  },
  "cm2:4": {
   "objectif": "Utiliser des conditions (si… alors… sinon) dans une boucle pour suivre un parcours sans savoir à l'avance où sont les obstacles, et lire une condition avec une variable (plus petit que).",
   "notions": [
    "Condition si… alors… sinon dans une boucle",
    "Un même programme qui marche dans plusieurs situations",
    "Condition vraie ou fausse : « plus petit que 3 » (3 n'est pas plus petit que 3)",
    "Variable : mettre et ajouter",
    "Les angles en degrés : un virage à angle droit fait 90°",
    "Les fleuves de France : la Seine, la Loire, la Garonne, le Rhône"
   ],
   "competences": [
    "Choisir la bonne condition et la bonne action",
    "Prévoir ce que fait un programme avec une condition",
    "Compter les tours d'une boucle avec des obstacles",
    "Gérer une réserve avec une variable (gourde, fontaines)",
    "Trouver et corriger une condition ou une action qui a un bug",
    "Écrire un programme court qui suit un tracé"
   ]
  },
  "cm2:5": {
   "objectif": "Simuler une réserve d'eau avec une variable (le niveau d'eau monte et baisse) et une condition « si le niveau est bas, alors remplir », dans des boucles.",
   "notions": [
    "Une simulation : un programme qui imite une situation réelle",
    "Variable niveau d'eau : mettre, ajouter, enlever",
    "Condition sur une variable : si niveau d'eau < 3 alors remplir",
    "Une condition dans une autre condition (sinon si…)",
    "Compter les tours d'une boucle",
    "L'eau, une ressource à partager : le château d'eau"
   ],
   "competences": [
    "Suivre la valeur d'une variable qui monte et qui baisse dans une boucle",
    "Utiliser une condition sur une variable pour déclencher une action",
    "Compter les tours nécessaires (déplacements, réparations, remplissages)",
    "Gérer une réserve avec des pompes sur un chemin",
    "Trouver et corriger la ligne qui a un bug",
    "Écrire un programme court avec des boucles"
   ]
  },
  "cm2:6": {
   "objectif": "Adopter la démarche de test : lancer un programme, observer ce qui ne va pas, modifier une seule ligne, relancer, jusqu'à valider ; avec des boucles, des conditions imbriquées et une variable.",
   "notions": [
    "Tester un programme : lancer, observer, corriger, relancer",
    "Valider : le programme marche dans toutes les situations",
    "Une condition dans une autre condition",
    "Variable énergie : elle baisse à chaque pas, une pomme la fait remonter",
    "Le nombre exact de tours d'une boucle",
    "Concevoir un objet : les ponts, la maquette à l'échelle"
   ],
   "competences": [
    "Lancer un programme et décrire ce qui ne va pas",
    "Trouver la ligne qui a le bug et choisir la bonne correction",
    "Relancer pour valider une correction",
    "Compter les tours nécessaires (pas, planches, pauses)",
    "Gérer une réserve d'énergie sur un chemin",
    "Écrire un programme court avec des boucles, et le corriger après un essai raté"
   ]
  },
  "cm2:7": {
   "objectif": "Comprendre l'idée d'un bloc personnel (sous-programme) : repérer un morceau de programme qui revient, l'écrire une seule fois et le réutiliser ; ici grâce aux boucles, avec des conditions imbriquées et une variable.",
   "notions": [
    "Un bloc personnel (sous-programme) : un morceau de programme écrit une fois, nommé, réutilisé",
    "Repérer le morceau qui se répète dans un long programme",
    "Réutiliser un morceau grâce à une boucle",
    "Conditions imbriquées : si… sinon si… sinon",
    "Variable drapeaux : planter, compter, recharger",
    "Les symboles de la République : drapeau, Marianne, devise, Marseillaise, 14 juillet"
   ],
   "competences": [
    "Découper un long programme en morceaux qui se répètent",
    "Écrire un morceau une seule fois et le réutiliser plusieurs fois",
    "Compléter une condition à plusieurs étages",
    "Suivre une variable dans des boucles imbriquées",
    "Trouver et corriger la ligne qui a un bug",
    "Citer les symboles de la République"
   ]
  },
  "cm2:8": {
   "objectif": "Réinvestir variables et conditions pour programmer un vote : compter des voix (mettre, ajouter dans des boucles), décider avec des conditions imbriquées, et corriger les bugs d'un programme de dépouillement.",
   "notions": [
    "Variable compteur : mettre à zéro, puis ajouter une voix à chaque bulletin",
    "Boucles imbriquées pour compter vite",
    "Conditions imbriquées : si… sinon si… sinon",
    "Le nombre exact de tours d'une boucle",
    "Déboguer un programme de comptage",
    "Voter en République : carte d'électeur, isoloir, urne, dépouillement, majorité"
   ],
   "competences": [
    "Compter avec une variable dans des boucles imbriquées",
    "Prévoir la valeur d'une variable quand une condition la fait changer",
    "Compléter une condition à plusieurs étages, avec ses actions",
    "Gérer une réserve sur un chemin (bulletins et paquets)",
    "Trouver et corriger la ligne qui a un bug",
    "Expliquer comment on vote en République"
   ]
  },
  "cp:4": {
   "objectif": "Déboguer un programme plus long, avec plusieurs obstacles.",
   "notions": [
    "Bug : une flèche fausse fait foncer dans un obstacle",
    "Déboguer : suivre le programme flèche par flèche, trouver l'erreur, la réparer",
    "Contourner deux obstacles",
    "Une dizaine, c'est dix unités"
   ],
   "competences": [
    "Suivre un programme pour prévoir où il s'arrête",
    "Repérer la flèche fausse et la remplacer par la bonne",
    "Compléter un long programme auquel il manque une flèche",
    "Écrire un trajet qui contourne deux ou trois obstacles",
    "Compter une dizaine et quelques unités (13)",
    "Dire « a pen, a book, a bag »"
   ]
  },
  "cp:5": {
   "objectif": "Optimiser un programme : arriver au même endroit avec le moins de flèches possible.",
   "notions": [
    "Plusieurs programmes peuvent arriver au même endroit",
    "Le programme le plus court : pas de détour, pas de flèche en trop",
    "Optimiser : faire la même chose avec moins de flèches",
    "Compter les flèches d'un programme",
    "Additionner des déplacements : 3 cases + 2 cases"
   ],
   "competences": [
    "Comparer deux programmes et trouver le plus court",
    "Écrire un trajet avec le nombre exact de flèches",
    "Repérer et enlever une flèche inutile",
    "Contourner des obstacles sans faire de détour",
    "Additionner deux déplacements (3 + 2)",
    "Dire « up, down, left, right »"
   ]
  },
  "cp:6": {
   "objectif": "Découvrir un nouveau bloc d'action : le bloc « ramasser », pour récupérer un item.",
   "notions": [
    "Un item : un objet à ramasser sur le chemin",
    "Le bloc « ramasser » : une action, pas un déplacement",
    "Ramasser seulement quand on est sur la case de l'objet",
    "Chaque métier a ses outils",
    "Dénombrer une collection jusqu'à 20"
   ],
   "competences": [
    "Placer le bloc « ramasser » au bon endroit dans un programme",
    "Compléter un programme auquel il manque une flèche ou le bloc « ramasser »",
    "Trouver et réparer une carte fausse",
    "Écrire un trajet qui ramasse deux objets en évitant les obstacles",
    "Dénombrer 17 objets (une dizaine et sept)",
    "Dire « I like bananas »"
   ]
  },
  "cp:7": {
   "objectif": "Découvrir la boucle « répète » (3 fois maximum) pour écrire un motif qui se répète.",
   "notions": [
    "Un motif qui se répète : en haut, à droite, en haut, à droite…",
    "La boucle « répète » : répéter des flèches 2 ou 3 fois",
    "Une boucle écrit le même trajet avec moins de cartes",
    "Le bon nombre de tours : ni trop, ni pas assez",
    "Une suite répétitive : trouver le 10e élément",
    "Mars, la planète rouge"
   ],
   "competences": [
    "Reconnaître un motif qui se répète dans un trajet",
    "Écrire une boucle « répète » avec 2 ou 3 tours",
    "Réparer une boucle qui fait trop ou pas assez de tours",
    "Écrire un trajet avec moins de cartes grâce à la boucle",
    "Trouver le 10e élément d'une suite rouge, bleu, rouge, bleu…",
    "Réciter « one, two, three, four, five »"
   ]
  },
  "cp:8": {
   "objectif": "Réinvestir toute la partie Séquences dans un défi complet : long trajet, obstacles, items, boucle et minimum d'instructions.",
   "notions": [
    "Un long programme avec plusieurs changements de direction",
    "Contourner trois obstacles",
    "Ramasser des items avec le bloc « ramasser »",
    "Raccourcir un programme avec la boucle « répète » (×2, ×3)",
    "Chercher le programme le plus court",
    "Le plan et la maquette : voir un lieu d'en haut ou en petit"
   ],
   "competences": [
    "Écrire un long trajet qui change plusieurs fois de direction",
    "Réparer une boucle, une flèche ou un bloc « ramasser » faux",
    "Compléter un long programme auquel il manque une carte",
    "Utiliser une ou deux boucles pour écrire un trajet avec peu de cartes",
    "Trouver un nombre manquant sur la bande numérique jusqu'à 30",
    "Dire « a cat, a dog, a bird »"
   ]
  },
  "gs:1": {
   "objectif": "Déplacer le robot de 1 à 3 cases jusqu'à une cible, en comprenant qu'une flèche fait avancer d'une case.",
   "notions": [
    "Une flèche = un déplacement d'une case",
    "Avancer d'une case, puis d'une autre",
    "Le bouton Go lance le programme",
    "Compter les cases jusqu'à 5",
    "Se repérer dans l'école : la classe, la cour, le préau"
   ],
   "competences": [
    "Toucher une flèche pour l'ajouter au programme",
    "Lancer le programme avec le bouton Go",
    "Compter les cases jusqu'à la cible",
    "Mettre autant de flèches que de cases",
    "Choisir la flèche qui manque",
    "Dire « Hello ! » et « Goodbye ! »"
   ]
  },
  "gs:2": {
   "objectif": "Connaître les 4 flèches et choisir la bonne flèche pour aller vers un objet.",
   "notions": [
    "Les 4 flèches : en haut, en bas, à gauche, à droite",
    "Choisir la flèche qui va vers l'objet",
    "Passer par un objet avant d'arriver",
    "Se situer : devant, derrière, entre, à côté",
    "Le plan de la classe : chaque chose à sa place"
   ],
   "competences": [
    "Nommer les 4 directions",
    "Choisir la flèche qui mène à un objet proche",
    "Compléter un programme avec la flèche qui manque",
    "Écrire un petit trajet qui passe par un crayon",
    "Dire où est un objet : devant, derrière, à côté",
    "Dire « up » et « down »"
   ]
  },
  "gs:3": {
   "objectif": "Distinguer la gauche de la droite pour diriger le robot et tourner du bon côté.",
   "notions": [
    "La flèche à gauche et la flèche à droite",
    "Tourner du bon côté pour atteindre la cible",
    "Aller d'un côté, puis revenir de l'autre",
    "Le rang : premier, deuxième, troisième",
    "Ma main droite, ma main gauche"
   ],
   "competences": [
    "Montrer sa main droite et sa main gauche",
    "Choisir la flèche à gauche ou à droite selon la cible",
    "Compléter un programme avec la bonne flèche",
    "Écrire un trajet qui change de côté",
    "Dire qui est premier, deuxième, troisième",
    "Dire « left » et « right »"
   ]
  },
  "gs:4": {
   "objectif": "Choisir et ranger 3 flèches dans le bon ordre pour conduire le robot jusqu'à la case cible.",
   "notions": [
    "Une séquence : des flèches les unes après les autres",
    "Trois flèches, dans le bon ordre",
    "Si l'ordre change, le chemin change",
    "Dénombrer jusqu'à 5",
    "Les jours de la semaine : toujours dans le même ordre"
   ],
   "competences": [
    "Choisir trois flèches pour aller à la cible",
    "Ranger les flèches dans le bon ordre",
    "Trouver la flèche du milieu qui manque",
    "Changer l'ordre des flèches pour éviter un caillou",
    "Compter jusqu'à 5",
    "Compter de one à five en anglais"
   ]
  },
  "gs:5": {
   "objectif": "Reconnaître et continuer un motif qui se répète, dans des couleurs et dans des flèches.",
   "notions": [
    "Un motif : une suite qui se répète",
    "Trouver ce qui vient après",
    "Un motif de flèches : à droite, en haut, à droite, en haut (l'escalier)",
    "Un motif, c'est le début d'un algorithme",
    "Les couleurs de l'automne"
   ],
   "competences": [
    "Continuer un motif de couleurs",
    "Continuer un motif de flèches",
    "Compléter un programme en escalier",
    "Écrire un trajet qui ramasse des perles en escalier",
    "Contourner un tas de feuilles",
    "Dire « red, blue, yellow »"
   ]
  },
  "gs:6": {
   "objectif": "Réaliser un trajet à partir de sa représentation : suivre un chemin dessiné avec des flèches.",
   "notions": [
    "Un chemin dessiné avec des flèches, c'est un code",
    "Lire le dessin, puis faire le trajet",
    "Suivre les pastilles de couleur, case par case",
    "Compter les cases jusqu'à 10",
    "Le quartier de l'école : les rues, les bâtiments"
   ],
   "competences": [
    "Lire un chemin dessiné avec des flèches",
    "Écrire le programme qui suit les pastilles",
    "Retrouver la flèche effacée du plan",
    "Passer à côté de la fontaine",
    "Compter les cases du trajet",
    "Dire « green, orange, pink »"
   ]
  },
  "gs:7": {
   "objectif": "Repérer la flèche de trop qui fait rater la cible, et la retirer pour réparer le programme.",
   "notions": [
    "Un bug : le programme ne fait pas ce qu'on veut",
    "Une flèche de trop fait dépasser la cible",
    "Enlever une flèche pour réparer",
    "Plus, moins, autant de flèches que de cases",
    "Traverser la rue en sécurité, au passage piéton"
   ],
   "competences": [
    "Suivre un programme avec le doigt pour trouver le bug",
    "Toucher la flèche de trop et l'enlever",
    "Mettre autant de flèches que de cases",
    "Comparer le nombre de flèches et le nombre de cases",
    "Passer à côté d'un plot",
    "Répondre « yes » ou « no »"
   ]
  },
  "gs:8": {
   "objectif": "Organiser 4 à 5 flèches (avancer, tourner) pour écrire sans erreur un trajet jusqu'à la case cible.",
   "notions": [
    "Un trajet de cinq flèches, dans le bon ordre",
    "Avancer, puis tourner",
    "Cinq, c'est trois et deux, ou quatre et un",
    "Compter les flèches avant d'appuyer sur Go",
    "Le jour et la nuit : le soleil, la lune, les étoiles"
   ],
   "competences": [
    "Écrire un trajet de cinq flèches sans se tromper",
    "Retrouver la flèche qui manque dans un programme de cinq flèches",
    "Décomposer cinq en trois et deux, quatre et un",
    "Ramasser des objets en évitant des nuages",
    "Vérifier son programme avant de le lancer",
    "Dire « star, moon, sun »"
   ]
  }
 }
}/*FIN*/;
  for (const [cle, s] of Object.entries(D.seances)){
    const N = NIVEAUX[cle.split(':')[0]]; if (!N) continue;
    const i = N.seances.findIndex(x => x.n === s.n);
    if (i >= 0) N.seances[i] = s; else N.seances.push(s);
    N.seances.sort((a, b) => a.n - b.n);
  }
  Object.assign(NOTIONS, D.notions);
})();

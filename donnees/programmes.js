/* =====================================================================
   PROGRAMMES PAR NIVEAU · une progression de 30 KodeQuests par classe
   ---------------------------------------------------------------------
   Chaque KodeQuest : une notion de code + des liens avec les autres matières
   (maths, anglais, découverte du monde : géographie, histoire, sciences, culture).
   Construit à partir des programmes officiels de l'Éducation nationale :
   - maternelle : programme du cycle 1 (BO n°41 du 31/10/2024 et BO n°19 du 7/05/2026) ;
   - CP → CE2 : mathématiques cycle 2 (BO n°41 du 31/10/2024) ;
   - CM1 · CM2 : mathématiques cycle 3 (BO n°16 du 17/04/2025) ;
   - langues vivantes (BO n°12 du 19/03/2026), sciences (BO n°24 du 11/06/2026),
     histoire-géographie (BO n°22 du 28/05/2026).
   KodeQuests 9-10, 19-20 et 29-30 : le FabriKathon de la période (FabriKathon en CM1 · CM2).
   Clés : gs (maternelle), cp, ce1, ce2, cm (CM1), cm2.
   Affiché dans l'espace admin (onglet Programme, en touchant un bloc).
   ===================================================================== */
(function(){
  const P = window.PROGRAMME = window.PROGRAMME || {};
  const champs = ['sujet', 'titre', 'notion', 'objectif', 'maths', 'anglais', 'monde'];
  const remplir = (cle, lignes) => { const o = P[cle] = P[cle] || {}; lignes.forEach((l, i) => { o[i + 1] = Object.assign(o[i + 1] || {}, Object.fromEntries(champs.map((k, j) => [k, l[j]]).filter(([, v]) => v))); }); };

  /* ---------- MATERNELLE (grande section) ---------- */
  remplir('gs', [
    ["Repérage", "Le Professeur arrive à l'école", "Avancer d'une case sur un quadrillage, puis d'une autre.", "Déplacer le robot de 1 à 3 cases jusqu'à la cible.", "Compter les cases jusqu'à 5.", "Hello ! / Goodbye !", "Se repérer dans l'école : la classe, la cour, le préau."],
    ["Repérage", "Devant, derrière, à côté", "Les 4 flèches : haut, bas, gauche, droite.", "Choisir la bonne flèche pour aller vers un objet.", "Se situer : devant, derrière, entre, à côté.", "Up / down", "Le plan de la classe : chaque chose à sa place."],
    ["Repérage · Gauche et droite", "La main qui tourne", "Distinguer la gauche de la droite pour diriger le robot.", "Tourner du bon côté pour atteindre la cible.", "Le rang : 1er, 2e, 3e.", "Left / right (en chanson)", "Mon corps : ma main droite, ma main gauche."],
    ["Séquence", "Trois flèches pour la fusée", "Une suite de 3 instructions, dans le bon ordre.", "Choisir et ranger 3 flèches pour conduire la fusée à la case cible.", "Dénombrer jusqu'à 5.", "Numbers : one to five", "Les jours de la semaine : une suite toujours dans le même ordre."],
    ["Motifs", "Le collier du Professeur", "Un motif qui se répète (rouge, bleu, rouge, bleu…) : le début d'un algorithme.", "Continuer un motif répétitif.", "Motifs organisés : trouver ce qui vient après.", "Colours : red, blue, yellow", "L'automne : les couleurs des feuilles."],
    ["Séquence", "Le chemin des couleurs", "Suivre un codage dessiné (des flèches) pour faire le trajet.", "Réaliser un trajet à partir de sa représentation.", "Compter jusqu'à 10 avec la bande numérique.", "Colours : green, orange, pink", "Le quartier de l'école : les rues, les bâtiments."],
    ["Bug", "Oups, une flèche de trop !", "Un bug : une instruction qui fait rater la cible.", "Trouver la flèche qui ne va pas et la retirer.", "Comparer deux petites quantités : plus, moins, autant.", "Yes / no", "Sur le trottoir : traverser en sécurité."],
    ["Séquence", "Jusqu'à la case étoile", "Organiser 4 à 5 instructions simples (avancer, tourner) jusqu'à une case cible.", "Écrire un trajet de 5 flèches sans se tromper.", "Décomposer les nombres jusqu'à 5 (3 et 2, 4 et 1).", "Star, moon, sun", "Le jour et la nuit."],
    ["FabriKathon · Période 1", "La chasse au trésor de l'école (1/2)", "Coder un trajet sur le plan de l'école.", "Préparer un trajet de 5 flèches jusqu'au trésor.", "Compter les pas jusqu'à 10.", "Hello song + numbers", "Le plan de l'école vu d'en haut."],
    ["FabriKathon · Période 1", "La chasse au trésor de l'école (2/2)", "Faire jouer son trajet à un camarade et vérifier.", "Lire le codage d'un autre et trouver le trésor.", "Compter et vérifier le nombre de pas.", "Well done! / Again!", "Se repérer sur un plan."],
    ["Motifs", "La danse du robot", "Un motif de gestes qui se répète.", "Inventer une danse avec un motif et la faire suivre.", "Motifs évolutifs (1 pas, 2 pas, 3 pas…).", "Head, shoulders, knees and toes", "Mon corps qui bouge."],
    ["Séquence", "Les animaux de la ferme", "Un trajet pour aller chercher un animal.", "Conduire le robot jusqu'au bon animal.", "Compter jusqu'à 10.", "Animals : cat, dog, cow, duck", "Classer les animaux : poils, plumes, écailles."],
    ["Action « ramasser »", "Le panier de fruits", "Une nouvelle instruction : ramasser un objet sur sa case.", "Ramasser un fruit en route vers le panier.", "Un de plus : ajouter 1.", "Fruits : apple, banana, orange", "Les fruits de saison."],
    ["Bug", "Le robot s'est trompé", "Trouver la flèche fausse dans un programme.", "Remplacer la mauvaise flèche par la bonne.", "Compter à rebours de 10 à 1 (le décollage).", "Ten, nine, eight… go!", "L'hiver : le froid, les vêtements chauds."],
    ["Répéter", "Encore une fois !", "Une même instruction répétée (avance, avance, avance).", "Repérer une flèche qui revient plusieurs fois.", "Compter de 2 en 2.", "Again! / Clap your hands", "La neige et la glace : l'eau change d'état."],
    ["Obstacles", "Attention, la flaque !", "Contourner un obstacle sur le quadrillage.", "Trouver un chemin qui évite la flaque.", "Comparer des longueurs : plus long, plus court.", "Weather : sunny, rainy", "L'eau : liquide ou solide."],
    ["Défi", "Le moins de flèches possible", "Le chemin le plus court.", "Atteindre la cible avec le moins de flèches.", "Comparer des nombres jusqu'à 10.", "Big / small", "Ce qui flotte, ce qui coule."],
    ["Labyrinthe", "Le labyrinthe des glaçons", "Un trajet complet avec virages et obstacles.", "Sortir du labyrinthe en codant tout le trajet.", "Les formes : carré, rond, triangle.", "Shapes : circle, square, triangle", "Les aimants : ce qu'ils attirent."],
    ["FabriKathon · Période 2", "Le parcours du petit robot (1/2)", "Créer un parcours avec obstacles et objets.", "Dessiner un parcours et le coder.", "Dénombrer les objets à ramasser.", "Animals & colours", "Les animaux en hiver."],
    ["FabriKathon · Période 2", "Le parcours du petit robot (2/2)", "Échanger les parcours et les réussir.", "Coder le parcours d'un camarade.", "Compter jusqu'à 10 et au-delà.", "My turn! / Your turn!", "Les animaux en hiver."],
    ["Cause et effet", "Quand je tape, il saute !", "Une action déclenche un mouvement (premier pas vers les événements).", "Associer un geste à une réaction du robot.", "Le rang jusqu'au 10e.", "Jump, run, stop", "Le printemps : la nature se réveille."],
    ["Séquence", "La graine qui pousse", "Remettre les étapes dans l'ordre, comme un algorithme.", "Ranger les étapes de la pousse d'une plante.", "Avant, après.", "Flower, tree, seed", "Le cycle de vie d'une plante."],
    ["Séquence", "Du poussin à la poule", "Ordonner les étapes d'une histoire.", "Retrouver l'ordre de la croissance d'un animal.", "Ranger dans l'ordre.", "Chick, hen, egg", "Le cycle de vie d'un animal."],
    ["Motifs", "Les ailes du papillon", "Reproduire un motif.", "Compléter un motif sur les deux ailes.", "Formes et couleurs.", "Butterfly + colours", "Les insectes du jardin."],
    ["Bug", "Le train à l'envers", "Un programme dans le mauvais ordre.", "Remettre les wagons-instructions dans l'ordre.", "La comptine jusqu'à 30.", "Numbers : one to ten", "Les moyens de transport."],
    ["Repérage", "Sur la carte du monde", "Se déplacer sur une grande carte quadrillée.", "Conduire la fusée jusqu'à un continent.", "Gauche, droite, haut, bas sur une carte.", "Hello, bonjour, hola (dire bonjour dans d'autres langues)", "Le planisphère : nommer un ou deux continents."],
    ["Défi", "Ville, campagne, mer", "Un trajet qui passe par plusieurs paysages.", "Passer par 2 lieux avant la cible.", "Compter jusqu'à 20.", "Sea, mountain, town", "Les paysages : ville, campagne, mer, montagne."],
    ["Labyrinthe", "Le grand jeu de l'oie", "Avancer du nombre de cases donné par le dé.", "Coder un déplacement de N cases.", "Le dé : nombres jusqu'à 6.", "Dice : one to six", "Les jeux d'ici et d'ailleurs."],
    ["FabriKathon · Période 3", "Le voyage autour du monde (1/2)", "Préparer le trajet du robot sur une carte du monde simplifiée.", "Coder un trajet qui passe par 3 lieux.", "Compter les cases du voyage.", "Goodbye / See you!", "Les continents et les océans."],
    ["FabriKathon · Période 3", "Le voyage autour du monde (2/2)", "Présenter son voyage et le faire jouer.", "Montrer son programme et l'expliquer.", "Comparer deux trajets : lequel est le plus court ?", "Hello, I'm… (se présenter)", "Le monde est grand et divers."],
  ]);

  /* ---------- CP : progression de code de la feuille « CP », avec les liens vers les autres matières ---------- */
  const lienCP = [
    ["Compter les cases jusqu'à 10.", "Hello! I'm… (se présenter)", "Autour de l'école : se repérer dans la classe."],
    ["Comparer deux trajets : le plus long, le plus court.", "Colours", "Le chemin de la maison à l'école."],
    ["Compléter jusqu'à 10 : il en manque combien ?", "Numbers : one to ten", "Le calendrier : les jours de la semaine."],
    ["10 cases, c'est une dizaine : dizaines et unités.", "School objects : pen, book, bag", "Le ciel : le jour, la nuit, les étoiles filantes."],
    ["Additionner des déplacements (3 cases + 2 cases).", "Up, down, left, right", "Le plan de la cour de récréation."],
    ["Dénombrer les objets ramassés jusqu'à 20.", "Fruits : I like / I don't like", "Les outils et les métiers."],
    ["Suites répétitives : quelle est la 10e ?", "One, two, three… (comptine)", "Mars, la planète rouge."],
    ["Les nombres jusqu'à 30 sur la bande numérique.", "Animals", "Représenter l'espace : plan et maquette."],
    ["Les nombres jusqu'à 30.", "Halloween", "L'école vue d'en haut : le plan."],
    ["Lire et écrire les nombres jusqu'à 30.", "Well done!", "L'école vue d'en haut : le plan."],
    ["Nombres jusqu'à 59 : compter de 10 en 10.", "Numbers : eleven to twenty", "Les saisons : un cycle qui se répète."],
    ["Décomposer : 4 blocs, c'est 2 + 2.", "Christmas", "Les fêtes de l'année."],
    ["Additions à trou.", "Body : head, shoulders, knees and toes", "Hygiène : les étapes pour bien se laver les mains."],
    ["Additions répétées : 3 fois 2 cases.", "How many?", "Le temps qui passe : les heures entières."],
    ["Lire un tableau de données.", "Space : star, planet, moon", "Le système solaire."],
    ["La monnaie : compter des pièces.", "I like / I don't like", "L'alimentation : les familles d'aliments."],
    ["Comparer les nombres jusqu'à 59.", "Big / small", "L'hiver et la neige."],
    ["Soustraire en cassant une dizaine.", "Animals and actions : Can you jump?", "Les animaux de la forêt."],
    ["Les nombres jusqu'à 59.", "Christmas / birthday card", "Représenter le monde : le globe."],
    ["Écrire les nombres jusqu'à 59.", "Happy birthday!", "Représenter le monde : le globe."],
    ["Les nombres jusqu'à 100.", "Click! Start! Stop!", "Les objets techniques : l'interrupteur."],
    ["Les heures entières : le départ à 3 heures.", "Days of the week", "Les drapeaux de quelques pays."],
    ["Soustractions.", "Directions", "Le planisphère : continents et océans."],
    ["Solides et figures.", "Shapes", "La sécurité dans la rue."],
    ["L'addition posée.", "Hi! Bye! Thank you!", "Communiquer : la lettre, la poste, le téléphone."],
    ["Vérifier un calcul.", "Family : mum, dad, sister, brother", "La famille et les générations."],
    ["Suites répétitives longues.", "Songs", "Le printemps : le cycle de vie des plantes."],
    ["Longueurs et masses.", "Food", "Les animaux du monde."],
    ["Les nombres jusqu'à 100.", "Hello, I'm… (présenter son jeu)", "Des représentations du monde."],
    ["Comparer et ranger les nombres jusqu'à 100.", "Goodbye! See you!", "Des représentations du monde."],
  ];
  const cp = P.cp = P.cp || {};
  lienCP.forEach(([maths, anglais, monde], i) => { cp[i + 1] = Object.assign(cp[i + 1] || {}, {maths, anglais, monde}); });

  /* ---------- CE1 ---------- */
  remplir('ce1', [
    ["Séquences", "Le robot reporter", "Une séquence : des instructions dans le bon ordre, avec des points de passage.", "Écrire un trajet qui passe par la photo avant d'arriver au journal.", "Additionner des dizaines : 20 + 30.", "Hello, I'm 7!", "Le village et sa mairie ; le drapeau bleu, blanc, rouge."],
    ["Séquences", "La rose des vents", "Les directions : haut = Nord, bas = Sud, droite = Est, gauche = Ouest.", "Programmer un trajet en suivant les points cardinaux.", "Quart de tour, demi-tour.", "Turn left / turn right", "La rose des vents ; le soleil se lève à l'Est ; les phares de Bretagne."],
    ["Séquences · Debug", "L'itinéraire du facteur", "Trouver et réparer l'erreur dans un itinéraire.", "Corriger un programme qui n'arrive pas à la bonne adresse.", "Les centaines : 100 = 10 dizaines.", "Numbers: ten, twenty, thirty…", "Les métiers du quartier ; autrefois, le courrier voyageait à cheval."],
    ["Séquences", "15 instructions, 4 virages", "Un programme long : jusqu'à 15 instructions dont 4 virages.", "Écrire un long trajet sans se tromper.", "Additionner trois nombres.", "How's the weather? It's sunny.", "La météo et les saisons."],
    ["Séquences · Challenge", "Le plus court chemin", "Optimiser : faire pareil avec moins d'instructions.", "Trouver le programme le plus court.", "Comparer et ranger les nombres jusqu'à 1 000.", "Long / short", "Près, loin : les distances."],
    ["Séquences · Items", "La boîte à goûter", "Une action « ramasser » dans un trajet.", "Ramasser les bons aliments en route.", "La table de 2.", "Food : I like… / I don't like…", "Une alimentation équilibrée."],
    ["Boucle", "Répète 4 fois !", "La boucle « répète » remplace une suite d'instructions identiques.", "Écrire un trajet avec une boucle.", "Multiplier, c'est répéter une addition (4 × 3).", "Happy Families", "La famille : l'arbre généalogique."],
    ["Maze", "Le labyrinthe d'Halloween", "Un labyrinthe complet : boucle, virages, objets.", "Réinvestir séquences et boucle.", "Suites évolutives (1, 2, 4, 7, 11…).", "Halloween", "Les fêtes d'ici et d'ailleurs."],
    ["FabriKathon · Période 1", "La visite guidée du quartier (1/2)", "Programmer une visite en 4 étapes.", "Préparer un programme qui passe par 4 lieux.", "Mesurer un trajet en cases.", "This is the school, this is the park…", "Les lieux du quartier."],
    ["FabriKathon · Période 1", "La visite guidée du quartier (2/2)", "Tester et présenter sa visite.", "Faire suivre sa visite par un camarade.", "Comparer des longueurs.", "Welcome!", "Les lieux du quartier."],
    ["Boucles", "Le carré magique", "Une boucle pour tracer un carré (répète 4 : avance, tourne).", "Tracer une figure avec une boucle.", "Le carré, l'angle droit, le quart de tour.", "Shapes", "Les maisons du monde."],
    ["Boucles", "Les parts de pizza", "Une boucle qui répète N fois.", "Choisir le bon nombre de répétitions.", "Fractions unitaires : un demi, un quart.", "Pizza, food", "Les plats du monde."],
    ["Boucles · Debug", "La boucle qui compte mal", "Bug : le mauvais nombre de tours.", "Corriger le nombre de répétitions.", "Les nombres jusqu'à 1 000.", "Numbers to one hundred", "La Terre est peuplée : villes et villages."],
    ["Boucles", "Les sens des animaux", "Une boucle avec une action « observer ».", "Répéter une suite de plusieurs actions.", "La table de 5.", "Animals : Can you…?", "Les sens des animaux."],
    ["Boucles · Obstacles", "Le slalom de la banquise", "Une boucle qui évite des obstacles réguliers.", "Repérer le motif qui se répète dans le trajet.", "L'heure et la demi-heure.", "It's snowy, it's cold", "Vivre dans les pays froids."],
    ["Boucles · Items", "Le circuit électrique", "Ramasser les pièces d'un circuit (pile, fils, ampoule).", "Combiner boucle et ramassage.", "La soustraction posée.", "On / off", "L'électricité : un circuit simple, les dangers."],
    ["Boucles · Challenge", "Pas plus de 5 blocs", "Contrainte : 5 blocs maximum.", "Utiliser la boucle pour respecter la règle.", "Les tables de 2, 5 et 10.", "Brown Bear, Brown Bear", "Les animaux du monde."],
    ["Boucles · Maze", "Le labyrinthe du désert", "Un labyrinthe avec boucles et objets.", "Réinvestir les boucles.", "Calculer des durées.", "Hot / cold", "Vivre dans le désert."],
    ["FabriKathon · Période 2", "Le tour du monde des maisons (1/2)", "Un trajet qui visite des maisons du monde, avec boucles.", "Préparer un programme avec au moins 2 boucles.", "Fractions : partager le trajet en deux.", "House, igloo, tent", "Où vivent les êtres humains ?"],
    ["FabriKathon · Période 2", "Le tour du monde des maisons (2/2)", "Tester, corriger, présenter.", "Présenter son programme.", "Fractions unitaires.", "Where do you live?", "Où vivent les êtres humains ?"],
    ["Événements", "Quand on clique, le robot part", "Un événement déclenche un programme.", "Associer un clic à une action.", "Comparer des fractions.", "Click, start", "Les objets techniques autour de nous."],
    ["Événements", "Le drapeau vert", "Le drapeau vert lance le programme.", "Démarrer un programme avec un événement.", "Les heures et les quarts d'heure.", "Months of the year", "La frise : du passé proche au passé lointain."],
    ["Événements", "Les flèches du clavier", "Chaque touche déclenche un déplacement.", "Piloter un personnage au clavier.", "Repérer une case sur un quadrillage (B3).", "Directions", "Lire une carte."],
    ["Événements", "Attention, collision !", "Un événement « quand je touche… ».", "Réagir quand deux objets se touchent.", "Les solides.", "Body and actions", "La sécurité routière."],
    ["Événements · Messages", "Message reçu !", "Un personnage envoie un message à un autre.", "Faire réagir un personnage à un message.", "Problèmes de partage.", "Hello! Thank you!", "Communiquer autrefois et aujourd'hui."],
    ["Événements · Debug", "Le mauvais déclencheur", "Bug : le programme part au mauvais moment.", "Choisir le bon événement.", "Les tables de 3 et de 4.", "My family", "Les grandes périodes de l'histoire."],
    ["Événements · Boucles", "L'animation sans fin", "Une boucle « répète indéfiniment ».", "Créer une animation qui tourne en boucle.", "Suites évolutives.", "Songs and numbers", "Les plantes ont besoin d'eau et de lumière."],
    ["Événements · Challenge", "Le mini-jeu du château fort", "Événements + boucle dans un petit jeu.", "Programmer un mini-jeu.", "La monnaie : additionner des prix.", "Castle, king, queen", "Les traces du passé : le château fort."],
    ["FabriKathon · Période 3", "Mon premier jeu vidéo (1/2)", "Imaginer et programmer un jeu (événements, boucles).", "Programmer les règles de son jeu.", "Compter les points.", "Game, play, win", "Les jeux d'autrefois."],
    ["FabriKathon · Période 3", "Mon premier jeu vidéo (2/2)", "Tester, déboguer et présenter son jeu.", "Faire jouer un camarade et corriger.", "Comparer des scores.", "Your turn! You win!", "Les jeux d'autrefois et d'aujourd'hui."],
  ]);

  /* ---------- CE2 ---------- */
  remplir('ce2', [
    ["Blocs", "Des flèches aux blocs", "Le même trajet en flèches, puis en blocs de programmation.", "Traduire des flèches en blocs.", "Révision des nombres jusqu'à 1 000.", "My name is… I'm 8.", "Les parties d'un ordinateur."],
    ["Blocs", "Le bon programme", "Retrouver le programme qui correspond à un déplacement observé.", "Choisir le programme qui fait le trajet.", "Les nombres jusqu'à 10 000.", "How do you feel?", "Lire le plan d'une ville."],
    ["Blocs · Debug", "Le bloc qui cloche", "Trouver le bloc faux dans un programme.", "Corriger un programme en blocs.", "L'addition posée.", "Numbers to one hundred", "La Préhistoire : les chasseurs-cueilleurs."],
    ["Blocs · Parcours", "La grotte de Lascaux", "Suivre un parcours imposé avec des blocs.", "Programmer un parcours simple imposé.", "Mesurer des longueurs (cm, m).", "Animals : horse, bison, deer", "L'art des grottes."],
    ["Boucles", "Répète pour gagner du temps", "La boucle « répète N fois » en blocs.", "Raccourcir un programme avec une boucle.", "Révision des tables de multiplication.", "What's the time, Mr Wolf?", "Le Néolithique : les premiers villages."],
    ["Boucles", "Les champs du Néolithique", "Boucle + action dans un trajet.", "Répéter une suite de plusieurs blocs.", "Multiplier par 10 et par 100.", "Farm, food", "Le Néolithique : l'agriculture et l'élevage."],
    ["Boucles · Debug", "Combien de tours ?", "Bug : trop ou pas assez de tours de boucle.", "Calculer le bon nombre de tours.", "Problèmes de multiplication.", "Numbers and how many?", "Mesurer le temps : le siècle, la frise."],
    ["Défi", "Le labyrinthe du mammouth", "Un labyrinthe en blocs avec boucles.", "Réinvestir séquences et boucles.", "Problèmes en plusieurs étapes.", "Big, small, tall", "Les animaux disparus."],
    ["FabriKathon · Période 1", "Raconte la Préhistoire (1/2)", "Une animation en blocs qui raconte une scène.", "Programmer une petite histoire animée.", "Ranger des dates sur une frise.", "Once upon a time…", "La Préhistoire."],
    ["FabriKathon · Période 1", "Raconte la Préhistoire (2/2)", "Tester et présenter son animation.", "Présenter son programme.", "Calculer des durées.", "The end!", "La Préhistoire."],
    ["Événements", "Quand le drapeau vert est cliqué", "Un événement lance le programme.", "Démarrer un programme avec un événement.", "Les nombres jusqu'à 10 000.", "Days and months", "Rome et la Gaule romaine."],
    ["Événements", "Les touches du clavier", "Une touche = une action.", "Piloter un personnage au clavier.", "Le sens de la division : partager.", "Go straight on, turn left", "Les voies romaines."],
    ["Boucles · Dessin", "La mosaïque romaine", "Des boucles pour dessiner un motif.", "Reproduire une figure avec des boucles.", "Reproduire une figure sur quadrillage.", "Shapes and colours", "L'art romain : les mosaïques."],
    ["Debug", "Le gladiateur perdu", "Déboguer un programme plus long.", "Trouver et corriger 2 erreurs.", "La monnaie : euros et centimes.", "How much is it?", "La vie quotidienne à Rome."],
    ["Variable (découverte)", "Le compteur de points", "Un nombre qui change : le score.", "Ajouter des points quand on gagne.", "Calcul mental : ajouter, retirer.", "Score, points", "Les Jeux olympiques de l'Antiquité."],
    ["Boucles", "Le château fort", "Boucles et événements dans un décor.", "Faire patrouiller un garde avec une boucle.", "Les contenances : litre, décilitre.", "Castle, king, knight", "Le royaume de France : les châteaux forts."],
    ["Défi", "Programme le chevalier", "Combiner événements et boucles.", "Programmer un personnage qui réagit.", "La multiplication posée.", "Body and actions", "Les chevaliers."],
    ["Maze", "Le labyrinthe du château", "Un labyrinthe avec événements et boucles.", "Réinvestir les blocs de la période.", "Problèmes en plusieurs étapes.", "Christmas", "Les fêtes au Moyen Âge."],
    ["FabriKathon · Période 2", "Le jeu du château (1/2)", "Un petit jeu avec score.", "Programmer un jeu avec un compteur de points.", "Additionner des points.", "Let's play!", "Le Moyen Âge."],
    ["FabriKathon · Période 2", "Le jeu du château (2/2)", "Tester et améliorer son jeu.", "Faire jouer un camarade et corriger.", "Comparer des scores.", "You win!", "Le Moyen Âge."],
    ["Conditions (découverte)", "Si le mur est devant…", "« Si… alors » : le programme décide.", "Écrire une première condition.", "Fractions de longueur : un demi, un quart.", "Is it…? Yes, it is. / No, it isn't.", "Se loger : les habitats en France."],
    ["Conditions", "Le robot qui choisit", "« Si… alors… sinon ».", "Faire choisir le robot entre deux chemins.", "Comparer des fractions.", "House, rooms", "Ville et campagne : où vivent les Français."],
    ["Boucles et conditions", "Le métro de Paris", "Une condition dans une boucle.", "Faire s'arrêter le métro à chaque station.", "Durées et horaires.", "Bus, train, metro", "Se déplacer pour aller travailler."],
    ["Debug", "Le feu rouge", "Bug dans une condition.", "Corriger une condition fausse.", "Lire un tableau, un graphique.", "Stop! Go!", "Les métiers."],
    ["Animation", "La métamorphose", "Enchaîner des costumes pour animer.", "Créer une animation en plusieurs étapes.", "Calculer des durées.", "Frog, butterfly", "La reproduction et le cycle de vie."],
    ["Animation", "Comment bougent les animaux ?", "Animer différents déplacements.", "Programmer marcher, nager, voler.", "Mesurer des longueurs.", "Run, swim, fly", "La locomotion des animaux."],
    ["Défi", "L'horloge du Professeur", "Une boucle et un compteur pour faire tourner une aiguille.", "Programmer une horloge simple.", "Heures et minutes.", "What's the time?", "Mesurer le temps : cadran solaire, horloge."],
    ["Recherche", "Le moteur de recherche", "Chercher une information : les mots-clés, trier.", "Trouver une information avec les bons mots.", "Ranger des nombres.", "What? Where? When?", "Utiliser un moteur de recherche en sécurité."],
    ["FabriKathon · Période 3", "Mon histoire animée (1/2)", "Une histoire avec événements, boucles et une condition.", "Programmer une histoire interactive.", "Organiser les étapes du projet.", "Once upon a time…", "Raconter une histoire d'ici ou d'ailleurs."],
    ["FabriKathon · Période 3", "Mon histoire animée (2/2)", "Tester, déboguer, présenter.", "Présenter son histoire à la classe.", "Calculer la durée de l'histoire.", "The end! Thank you!", "Raconter une histoire d'ici ou d'ailleurs."],
  ]);

  /* ---------- CM1 (les KodeQuests 1 à 3 sont les jeux déjà prêts) ---------- */
  remplir('cm', [
    ["Boucles · Conditions · Variables", "La ceinture d'astéroïdes", "Boucle « répète N fois », condition « si… sinon », variable.", "Réparer le programme de la fusée avec boucles, conditions et variables.", "Les nombres jusqu'à 6 chiffres : les distances dans l'espace.", "Space : planets, stars", "Le système solaire."],
    ["Boucles imbriquées", "Les lunes de Jupiter", "Une boucle dans une boucle ; une condition valable partout.", "Repérer un motif et l'écrire avec des boucles imbriquées.", "Fractions supérieures à 1, droite graduée.", "First, second, third", "Galilée et les lunes de Jupiter."],
    ["Révision", "Le grand examen des Savants", "Boucles, conditions et variables dans des problèmes plus difficiles.", "Réinvestir les notions de la mission.", "Comparer des fractions.", "School subjects", "Les savants et leurs découvertes."],
    ["Programme de calcul", "La machine à nombres", "Un programme de calcul : choisis un nombre, ajoute 2, multiplie par 4.", "Coder un programme de calcul en blocs.", "Programmes de calcul.", "Plus, minus, times", "Les chiffres arabes arrivent en Europe au Moyen Âge."],
    ["Géométrie", "Le stylo du robot", "Construire des figures avec des boucles.", "Tracer carré et rectangle avec une boucle.", "Angles droits et polygones.", "Shapes", "Les cathédrales : la géométrie des bâtisseurs."],
    ["Événements", "Le château s'anime", "Événements et messages entre personnages.", "Animer une scène avec plusieurs personnages.", "Le périmètre.", "Castle life", "Vivre au Moyen Âge : seigneurs et paysans."],
    ["Variables", "Le marché médiéval", "Une variable pour l'argent du marchand.", "Augmenter et diminuer une variable.", "Multiples de 2, 5 et 10.", "How much is it?", "Se nourrir hier et aujourd'hui."],
    ["Debug", "Le message du chevalier", "Déboguer un programme qui mélange tout.", "Trouver et corriger plusieurs bugs.", "Fractions décimales.", "Writing a letter : Dear…", "Communiquer au Moyen Âge."],
    ["FabriKathon · Période 1", "Mon jeu médiéval (1/2)", "Créer un jeu avec boucles, conditions et une variable.", "Concevoir les règles de son jeu.", "Organiser un projet en étapes.", "Let's create a game!", "Le Moyen Âge."],
    ["FabriKathon · Période 1", "Mon jeu médiéval (2/2)", "Tester, déboguer, présenter.", "Présenter son jeu à la classe.", "Comparer des scores.", "My game is…", "Le Moyen Âge."],
    ["Suites", "La suite secrète", "Générer une suite avec une boucle et une variable.", "Programmer une suite de nombres.", "Les décimaux : les dixièmes.", "Numbers to one thousand", "Le roi et sa cour au XVIe siècle."],
    ["Géométrie", "Les jardins de Versailles", "Construire une figure symétrique avec des blocs.", "Programmer un motif symétrique.", "La symétrie axiale.", "Garden, flowers", "Louis XIV et Versailles."],
    ["Capteurs · Conditions", "Le robot qui voit", "Un capteur envoie un signal, une condition décide.", "Faire réagir le robot à ce qu'il détecte.", "Les décimaux : les centièmes.", "The senses", "Les signaux et l'information."],
    ["Événements · Messages", "Le cerveau commande", "Un message déclenche plusieurs actions.", "Coordonner plusieurs personnages par messages.", "Diagrammes en barres.", "Body parts", "Le cerveau et les nerfs."],
    ["Variables", "Le chronomètre", "Une variable qui mesure le temps.", "Programmer un chronomètre.", "Durées et conversions.", "What time is it?", "Le mouvement : la vitesse."],
    ["Conditions", "La chaîne alimentaire", "Plusieurs conditions : qui mange qui ?", "Programmer une chaîne alimentaire.", "Multiples et diviseurs simples.", "Animals and food chains", "Les écosystèmes."],
    ["Debug", "Le bug de l'écosystème", "Trouver pourquoi la simulation déraille.", "Corriger une simulation.", "Aires en carreaux.", "Habitats", "Protéger la biodiversité."],
    ["Défi", "Le volcan en éruption", "Animation avec conditions et variables.", "Simuler une éruption.", "Les angles.", "Nature : volcano, earthquake", "La Terre, planète active."],
    ["FabriKathon · Période 2", "Simuler la nature (1/2)", "Une simulation avec capteurs, conditions et variables.", "Concevoir une simulation.", "Lire et construire un graphique.", "Nature words", "Les écosystèmes."],
    ["FabriKathon · Période 2", "Simuler la nature (2/2)", "Tester, améliorer, présenter.", "Présenter sa simulation.", "Interpréter des données.", "In my simulation…", "Les écosystèmes."],
    ["Déplacements", "La carte du quartier", "Coder un trajet dans un quartier, puis une ville.", "Programmer un itinéraire sur un plan.", "Se repérer sur un plan, échelle simple.", "Directions in town", "Se déplacer au quotidien."],
    ["Variables", "La caravelle de l'explorateur", "Des variables pour la position et le cap.", "Diriger un bateau avec des angles.", "Angles et boussole.", "North, south, east, west", "Les grandes explorations."],
    ["Boucles · Variables", "Le tour du monde de Magellan", "Boucles et variables sur un long trajet.", "Programmer un tour du monde par étapes.", "Grands nombres : les kilomètres.", "Countries", "Magellan et le premier tour du monde."],
    ["Internet", "Le paquet voyageur", "Comment un message voyage sur Internet (découpage en paquets, routes).", "Simuler l'envoi d'un message en paquets.", "Diagrammes.", "Email, message, send", "Communiquer dans le monde avec Internet."],
    ["Données", "Les inégalités dans le monde", "Trier des données avec des conditions.", "Comparer des pays à partir de données.", "Comparer de grands nombres.", "Countries and languages", "Les inégalités dans le monde."],
    ["Variables", "Le panier du monde", "Variables pour les prix et les quantités.", "Calculer le prix d'un panier.", "Décimaux et prix.", "Food from around the world", "Se nourrir dans le monde."],
    ["Debug", "La prise de la Bastille", "Remettre des événements dans l'ordre d'une frise programmée.", "Déboguer une frise animée.", "Calculer des durées en années.", "Dates and years", "1789 : la Révolution commence."],
    ["Défi", "Les droits de l'enfant", "Un quiz programmé avec score.", "Programmer un quiz.", "Construire un diagramme.", "Rights and feelings", "La Déclaration des droits de l'homme et du citoyen."],
    ["FabriKathon · Période 3", "Mon jeu d'exploration (1/2)", "Un jeu d'exploration avec carte, variables et conditions.", "Concevoir son jeu.", "Repérage et coordonnées.", "Let's explore!", "Explorer le monde."],
    ["FabriKathon · Période 3", "Mon jeu d'exploration (2/2)", "Tester, déboguer, présenter.", "Présenter son jeu.", "Comparer des résultats.", "Welcome to my game!", "Explorer le monde."],
  ]);

  /* ---------- CM2 ---------- */
  remplir('cm2', [
    ["Révision", "Le retour du Professeur", "Boucles, conditions et variables : ce qu'on sait déjà.", "Réinvestir les notions du CM1.", "Les nombres jusqu'à 6 chiffres.", "Introduce yourself", "Le territoire français, métropole et outre-mer."],
    ["Boucles imbriquées", "La frise géante", "Boucles imbriquées et suites.", "Programmer une suite (7, 15, 31, 63…).", "Suites de nombres.", "Numbers and patterns", "La frise : la République et l'Empire."],
    ["Variables", "L'Empire en chiffres", "Une variable compteur.", "Compter avec une variable.", "Un entier multiplié par une fraction.", "Dates", "Napoléon et l'Empire."],
    ["Conditions", "Les fleuves de France", "Le robot suit un fleuve grâce à des conditions.", "Programmer un parcours qui suit un tracé.", "Les angles en degrés.", "River, sea", "L'eau douce : les fleuves de France."],
    ["Événements · Variables", "Le château d'eau", "Une simulation : le niveau d'eau monte et baisse.", "Simuler une réserve d'eau.", "Contenances et conversions.", "Water, weather", "L'eau, une ressource à partager."],
    ["Debug · Tester", "Le pont qui s'écroule", "Modifier, tester et valider un programme.", "Tester un programme jusqu'à ce qu'il marche.", "Proportionnalité : l'échelle.", "Bridge, build", "Concevoir un objet : les ponts."],
    ["Mes blocs", "Mes propres blocs", "Créer son propre bloc (un sous-programme).", "Fabriquer un bloc réutilisable.", "Les décimaux : les millièmes.", "Instructions : do, don't", "Les symboles de la République."],
    ["Défi", "Le vote de la classe", "Variables et conditions pour compter des votes.", "Programmer un vote.", "Lire et construire des diagrammes.", "I like / I prefer", "Voter en République."],
    ["FabriKathon · Période 1", "Le jeu de la République (1/2)", "Un jeu avec blocs personnels, variables et conditions.", "Concevoir son jeu.", "Organiser un projet.", "Let's create!", "La République."],
    ["FabriKathon · Période 1", "Le jeu de la République (2/2)", "Tester, déboguer, présenter.", "Présenter son jeu.", "Interpréter des résultats.", "My game is…", "La République."],
    ["Boucles", "La machine à vapeur", "La boucle « répète jusqu'à ».", "Arrêter une boucle au bon moment.", "Multiples et diviseurs.", "Machines", "L'âge industriel."],
    ["Simulation", "Le train à vapeur", "Une vitesse en variable.", "Simuler un trajet de train.", "Proportionnalité : vitesse et durée.", "Train journey", "Le chemin de fer change la France."],
    ["Conditions multiples", "L'usine automatique", "« et », « ou » dans les conditions.", "Écrire une condition avec deux critères.", "Grands nombres jusqu'au milliard.", "Jobs", "Le travail à l'usine au XIXe siècle."],
    ["Codage", "La ligne télégraphique", "Coder un message : le morse.", "Programmer un traducteur en morse.", "Coder avec des nombres.", "Alphabet and spelling", "Communiquer au XIXe siècle : le télégraphe."],
    ["Codage · Variables", "Le message secret", "Chiffrer un message (code de César).", "Programmer un code secret.", "Calcul : décaler de N.", "Secret message", "Les messages secrets de la Grande Guerre."],
    ["Listes", "Le monument aux morts", "Une liste de noms et une boucle pour la parcourir.", "Utiliser une liste.", "Calculer des durées (1914-1918).", "Peace", "La Première Guerre mondiale."],
    ["Capteurs · Conditions", "Le véhicule autonome", "Un capteur de distance et des conditions.", "Programmer un véhicule qui évite les obstacles.", "Angles et distances.", "Car, road, stop", "Concevoir un objet : les véhicules."],
    ["Défi", "Le grand quiz", "Variables, score et conditions.", "Programmer un quiz complet.", "Problèmes en plusieurs étapes.", "Quiz questions", "Révision de l'histoire du XIXe siècle."],
    ["FabriKathon · Période 2", "Ma machine du futur (1/2)", "Une invention simulée avec capteurs et conditions.", "Concevoir une machine.", "Proportionnalité.", "Inventions", "Les grandes inventions."],
    ["FabriKathon · Période 2", "Ma machine du futur (2/2)", "Tester, déboguer, présenter.", "Présenter son invention.", "Interpréter des données.", "My invention is…", "Les grandes inventions."],
    ["Messages", "Radio Londres", "Des messages diffusés entre personnages.", "Coordonner une scène par messages.", "Fractions décimales.", "Radio, news", "La Seconde Guerre mondiale : la Résistance."],
    ["Algorithme de tri", "Trie les cartes", "Trier des cartes avec un algorithme.", "Programmer un tri simple.", "Comparer des décimaux.", "First, second, last", "La construction européenne."],
    ["Listes", "L'Europe en drapeaux", "Une liste de pays et de capitales.", "Programmer un jeu de drapeaux.", "Grands nombres : les populations.", "Countries and nationalities", "L'Union européenne."],
    ["Internet", "Le voyage d'un e-mail", "Les réseaux : comment voyage un e-mail.", "Simuler un réseau.", "Unités : octets, ko, Mo.", "Email words", "Communiquer avec Internet, en citoyen."],
    ["Données", "Le menu équilibré", "Des variables pour composer un menu.", "Calculer un menu équilibré.", "Proportionnalité : la recette.", "Food and recipes", "Une alimentation équilibrée."],
    ["Debug", "Le robot cuisinier", "Déboguer une recette programmée.", "Corriger l'ordre et les quantités.", "Conversions de masses.", "Cooking verbs", "D'où viennent nos aliments."],
    ["Simulation", "La conquête spatiale", "Simulation avec variables (vitesse, carburant).", "Faire décoller une fusée.", "Angles et vitesse.", "Space", "La France depuis 1945 : la fusée Ariane."],
    ["Défi", "Prêt pour le collège", "Un défi qui reprend toutes les notions.", "Réussir le défi final.", "Révision.", "My school", "Le collège : l'emploi du temps."],
    ["FabriKathon · Période 3", "Mon FabriKathon (1/2)", "Un projet libre : jeu, histoire ou simulation.", "Concevoir son FabriKathon.", "Organiser un projet.", "My project", "Un sujet choisi d'histoire, de géographie ou de sciences."],
    ["FabriKathon · Période 3", "Mon FabriKathon (2/2)", "Tester, déboguer, présenter.", "Présenter son projet à la classe.", "Interpréter des résultats.", "Thank you for listening!", "Un sujet choisi d'histoire, de géographie ou de sciences."],
  ]);

  /* Titres des blocs de la carte, par niveau (affichés à partir du CE2). Le pictogramme reste celui de BLOCS (parcours.js). */
  const B = window.BLOCS_NIVEAU = window.BLOCS_NIVEAU || {};
  const blocs = (cle, l) => { B[cle] = l.map(([fr, en]) => ({fr, en})); };
  blocs('ce2', [["Des flèches aux blocs", "From arrows to blocks"], ["La grotte de Lascaux", "The Lascaux cave"], ["Les premiers villages", "The first villages"], ["Le labyrinthe du mammouth", "The mammoth maze"], ["Projet : la Préhistoire animée", "Project: animated Prehistory"],
    ["Rome et ses routes", "Rome and its roads"], ["La mosaïque romaine", "The Roman mosaic"], ["Le compteur de points", "The score counter"], ["Au château fort", "At the castle"], ["Projet : le jeu du château", "Project: the castle game"],
    ["Si… alors !", "If… then!"], ["Métro et feux rouges", "Metro and traffic lights"], ["Les animaux en mouvement", "Animals on the move"], ["L'horloge et la recherche", "Clocks and searching"], ["Projet : mon histoire animée", "Project: my animated story"]]);
  blocs('cm', [["Mission astéroïdes", "Asteroid mission"], ["La machine à nombres", "The number machine"], ["Le château s'anime", "The castle comes alive"], ["Le marché médiéval", "The medieval market"], ["Projet : mon jeu médiéval", "Project: my medieval game"],
    ["Versailles et ses suites", "Versailles and sequences"], ["Capteurs et cerveau", "Sensors and brain"], ["Le chrono de la nature", "Nature's stopwatch"], ["Volcans et bugs", "Volcanoes and bugs"], ["Projet : simuler la nature", "Project: simulate nature"],
    ["En route, explorateur !", "On your way, explorer!"], ["Magellan et Internet", "Magellan and the Internet"], ["Nourrir le monde", "Feeding the world"], ["1789 en code", "1789 in code"], ["Projet : mon jeu d'exploration", "Project: my exploration game"]]);
  blocs('cm2', [["Le retour du Professeur", "The Professor is back"], ["L'Empire et les fleuves", "Empire and rivers"], ["L'eau et les ponts", "Water and bridges"], ["Mes propres blocs", "My own blocks"], ["Projet : le jeu de la République", "Project: the Republic game"],
    ["Vapeur et trains", "Steam and trains"], ["Usine et télégraphe", "Factory and telegraph"], ["Messages secrets", "Secret messages"], ["Le véhicule autonome", "The self-driving car"], ["Projet : ma machine du futur", "Project: my future machine"],
    ["Radio et tri", "Radio and sorting"], ["L'Europe en réseau", "Europe online"], ["Le robot cuisinier", "The robot chef"], ["Vers l'espace et le collège", "To space and to school"], ["Projet : mon FabriKathon", "Project: my big project"]]);
})();

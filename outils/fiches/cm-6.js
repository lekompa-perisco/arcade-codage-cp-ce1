/* KeyQuest 6 CM1 · Le château s'anime
   Programme : Événements — événements et messages entre personnages (animer une scène avec plusieurs personnages).
   ÉCART : le moteur cm n'a pas d'événements. « Quand… alors… » passe par les conditions (défi 2 : quand un garde
   est devant, alors montrer le laissez-passer = un message envoyé au garde, qui s'écarte) et par l'histoire.
   Fil de l'histoire CM1 (KQ 4 à 8) : le voyage au Moyen Âge continue. Le seigneur du château prépare une fête,
   mais ses gens ne savent plus quand agir : le Professeur programme le château.
   Liens : maths (le périmètre : le tour de la cour), anglais (castle life), monde (seigneurs et paysans). */
({
  niveau: 'cm', n: 6, moteur: 'cm',
  titre: "Le château s'anime",
  carte: {
    resume: ["Au château fort, le seigneur prépare une grande fête. Mais personne ne bouge : le garde, la cuisinière et les paysans ne savent plus quand agir ! Programme le château avec des « quand… alors… » pour que tout s'anime.",
             "At the castle, the lord is getting a big feast ready. But nobody is moving: the guard, the cook and the peasants don't know when to act! Program the castle with “when… then…” so that everything comes to life."],
    objectif: "Comprendre « quand ceci arrive, alors fais cela » (un événement) à travers les conditions si… alors… sinon, et réinvestir boucles, variables et débogage.",
    notions: ["Événement : quand ceci arrive, alors fais cela", "Condition si… alors… sinon", "Un message fait réagir un autre personnage", "Boucle dans une boucle", "Variable : l'énergie qui monte et qui descend", "Le périmètre : la longueur du tour d'une figure"],
    competences: ["Faire réagir un personnage à ce qu'il rencontre", "Choisir une condition qui marche dans plusieurs situations", "Écrire un motif répété avec une boucle dans une boucle", "Calculer un périmètre avec des additions répétées", "Suivre la valeur d'une variable ligne par ligne", "Trouver et corriger la ligne qui a un bug"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Cette fois, la machine à voyager dans le temps nous dépose devant un château fort. Regarde les tours, les remparts, et le pont-levis !",
           "Hello, Kompanions! This time, the time machine drops us in front of a castle. Look at the towers, the walls, and the drawbridge!"],
    s1_b: ["Ce soir, le seigneur donne une grande fête. Mais… dans le château, personne ne bouge. Le garde, la cuisinière, les paysans : tout le monde attend.",
           "Tonight, the lord is giving a big feast. But… inside the castle, nobody is moving. The guard, the cook, the peasants: everyone is waiting."],
    s2_a: ["« Voyageur ! Mes gens ne savent plus quand agir. Il leur faut des ordres : quand le cor sonne, le garde baisse le pont-levis. Quand les invités arrivent, la cuisinière sert le repas. »",
           "“Traveller! My people don't know when to act any more. They need orders: when the horn sounds, the guard lowers the drawbridge. When the guests arrive, the cook serves the meal.”"],
    s2_b: ["« Si tu programmes mon château, la fête sera la plus belle du royaume. Et tout le monde sera invité, les seigneurs comme les paysans ! »",
           "“If you program my castle, the feast will be the finest in the kingdom. And everyone will be invited, lords and peasants alike!”"],
    s3_a: ["Quand ceci arrive, alors fais cela : en programmation, on appelle ça un événement. Et ça ressemble beaucoup à une condition : si c'est vrai, alors fais ceci !",
           "When this happens, then do that: in programming, that's called an event. And it looks a lot like a condition: if it's true, then do this!"],
    s3_b: ["Kompagnon, faisons s'animer le château ! Quatre défis, et chaque personnage saura quand agir.",
           "Kompanion, let's bring the castle to life! Four challenges, and every character will know when to act.",
           "L'histoire (dessin animé)", "Scène 3 · quand… alors…"],
    // Les devinettes
    q1_q: ["Première question du seigneur. Le garde fait le tour de la cour avec ce programme. Combien de pas fait-il en tout ?",
           "The lord's first question. The guard walks round the courtyard with this program. How many steps does he take in all?"],
    q1_oa: ["Huit pas ?", "Eight steps?"],
    q1_ob: ["Seize pas ?", "Sixteen steps?"],
    q1_oc: ["Quinze pas ?", "Fifteen steps?"],
    q1_ha: ["Cinq plus trois, c'est seulement la moitié du tour : la cour a quatre côtés !", "Five plus three is only half the way round: the courtyard has four sides!"],
    q1_hc: ["Compte bien les quatre boucles : cinq, trois, cinq, trois.", "Count the four loops carefully: five, three, five, three."],
    q1_good: ["Bravo ! Cinq plus trois plus cinq plus trois, seize pas. C'est le périmètre de la cour : la longueur de son tour !",
              "Well done! Five plus three plus five plus three, sixteen steps. That's the perimeter of the courtyard: the length of the way round it!"],
    q2_q: ["Deuxième question du seigneur : que vaut énergie à la fin de ce programme ?",
           "The lord's second question: what is energy at the end of this program?"],
    q2_oa: ["Sept ?", "Seven?"],
    q2_ob: ["Deux ?", "Two?"],
    q2_oc: ["Quatre ?", "Four?"],
    q2_ha: ["Au deuxième tour, énergie vaut trois. Trois, est-ce plus petit que trois ?", "On the second turn, energy is three. Is three smaller than three?"],
    q2_hb: ["Il y a trois tours : regarde bien ce qui se passe au troisième !", "There are three turns: look carefully at what happens on the third one!"],
    q2_good: ["Exactement ! Un plus deux, trois. Trois n'est pas plus petit que trois : moins un, deux. Deux est plus petit que trois : plus deux, quatre !",
              "Exactly! One plus two is three. Three is not smaller than three: minus one, two. Two is smaller than three: plus two, four!"],
    def_1: ["Avant d'animer le château, révisons nos trois outils.", "Before bringing the castle to life, let's revise our three tools."],
    def_2: ["La boucle répète des instructions, comme le garde qui refait sa ronde.", "The loop repeats instructions, like the guard doing his rounds again and again."],
    def_3: ["La condition, c'est le quand… alors… du château : si c'est vrai, alors ceci, sinon cela.", "The condition is the castle's when… then…: if it's true, then this, else that."],
    def_4: ["La variable garde une valeur qui change, comme l'énergie des personnages. Allez, Kompagnon : que la fête commence !", "The variable keeps a value that changes, like the characters' energy. Come on, Kompanion: let the feast begin!"],
    def_mot: ["Le mot du jour, c'est événement. Répète avec moi : quand ceci arrive, alors fais cela !", "The word of the day is event. Say it with me: when this happens, then do that!", "La devinette et les 3 outils", "Mot du jour · répète avec moi"],
    ui_algo_w_h: ["LE MOT DU JOUR", "WORD OF THE DAY", "Écran · la devinette", "Titre mot du jour"],
    ui_algo_w: ["ÉVÉNEMENT", "EVENT", "Écran · la devinette", "Le mot du jour"],
    ui_algo_w_d: ["Un **événement** : **quand** ceci arrive, **alors** fais cela.", "An **event**: **when** this happens, **then** do that.", "Écran · la devinette", "Mot du jour · définition"],
    // L'écran des défis
    hub_0: ["Quatre défis pour allumer les torches des quatre tours. Appuie sur le bouton vert pour le premier !", "Four challenges to light the torches on the four towers. Press the green button for the first one!"],
    hub_1: ["La première tour s'allume ! Au tour des conditions.", "The first tower lights up! Now for conditions."],
    hub_2: ["Deux tours allumées ! Au tour des variables.", "Two towers lit! Now for variables."],
    hub_3: ["Trois tours ! Dernier défi : la chasse aux bugs.", "Three towers! Last challenge: the bug hunt."],
    hub_done: ["Les quatre tours brillent : le château est prêt pour la fête ! Appuie sur le bouton pour aller jusqu'à la grande salle.", "All four towers are shining: the castle is ready for the feast! Press the button to go to the great hall."],
    ok_1: ["Bravo ! La tour des boucles s'allume.", "Well done! The loops tower lights up."],
    ok_2: ["Bravo ! La tour des conditions s'allume.", "Well done! The conditions tower lights up."],
    ok_3: ["Bravo ! La tour des variables s'allume.", "Well done! The variables tower lights up."],
    ok_4: ["Bravo ! La dernière tour s'allume : tout le château brille !", "Well done! The last tower lights up: the whole castle is shining!"],
    // Défi 1
    d1_intro: ["Défi des boucles ! Le garde monte le grand escalier du donjon. Son programme fait quinze déplacements. Beaucoup trop long !", "The loops challenge! The guard is climbing the keep's big staircase. His program makes fifteen moves. Far too long!"],
    d1_ruleA: ["Trouve le morceau qui se répète. Attention : dans la petite boucle, il y a deux flèches, droite et monter. Remplis les trois nombres.", "Find the chunk that repeats. Careful: inside the little loop, there are two arrows, right and up. Fill in the three numbers."],
    d1_badA: ["Raté ! Cherche le morceau qui revient plusieurs fois dans le programme trop long.", "Oops! Look for the chunk that comes back several times in the long program."],
    d1_goodA: ["Pile poil ! Quinze flèches en trois lignes : droite, monter, deux fois, puis droite… et tout ça trois fois !", "Spot on! Fifteen arrows in three lines: right, up, twice, then right… and all of that three times!"],
    d1_introB: ["Deuxième partie : des gardes surveillent le chemin de ronde. Pour passer, il faut descendre et passer en dessous de chaque garde.", "Part two: guards are watching the wall walk. To get past, you have to go down and pass underneath each guard."],
    d1_ruleB: ["Choisis les cinq flèches d'un passage sous un garde, puis le nombre de passages.", "Choose the five arrows of one pass under a guard, then the number of passes."],
    d1_badB: ["Raté ! Regarde un seul garde : il faut descendre, passer dessous, puis remonter. Combien de cases à droite ?", "Oops! Look at just one guard: you have to go down, pass underneath, then come back up. How many squares to the right?"],
    d1_wall: ["Halte ! Le Professeur s'est cogné contre un garde. Change les flèches de ta boucle.", "Halt! The Professor bumped into a guard. Change the arrows in your loop."],
    d1_goodB: ["Génial ! Cinq flèches répétées trois fois : tu es passé sous les trois gardes !", "Brilliant! Five arrows repeated three times: you got past all three guards!"],
    // Défi 2
    d2_intro: ["Défi des conditions ! Des gardes sont postés dans les couloirs du château. Quand un garde est devant, alors le Professeur lui montre le laissez-passer, et le garde s'écarte.", "The conditions challenge! Guards are posted in the castle corridors. When there's a guard in front, then the Professor shows him the pass, and the guard steps aside."],
    d2_rule: ["Complète la condition, et le nombre de tours. Le programme est testé dans les trois couloirs !", "Complete the condition, and the number of turns. The program is tested in all three corridors!"],
    d2_empty: ["Il manque encore un bloc dans ta condition !", "There's still a block missing in your condition!"],
    d2_boom: ["Halte ! Le Professeur a foncé dans un garde. Quand un garde est devant, que doit-il faire ?", "Halt! The Professor walked straight into a guard. When there's a guard in front, what should he do?"],
    d2_stuck: ["Le Professeur ne s'est pas arrêté sur la grande salle dans un des couloirs. Vérifie ta condition, et compte bien les tours : chaque case et chaque laissez-passer comptent pour un tour.", "In one of the corridors, the Professor didn't stop on the great hall. Check your condition, and count the turns carefully: each square and each pass shown counts as one turn."],
    d2_goodA: ["Pile poil ! Neuf cases plus quatre gardes : il fallait treize tours. Quand un garde est là, il reçoit le message et s'écarte !", "Spot on! Nine squares plus four guards: it needed thirteen turns. When a guard is there, he gets the message and steps aside!"],
    d2_introB: ["Maintenant, c'est toi le Professeur ! Le seigneur te pose trois questions.", "Now you're the Professor! The lord asks you three questions."],
    d2b_q1: ["Un garde est juste devant. Que fait le Professeur ?", "There's a guard right in front. What does the Professor do?"],
    d2b_q2: ["Énergie vaut quatre. Combien de fois le Professeur avance-t-il ?", "Energy is four. How many times does the Professor move forward?"],
    d2b_q3: ["Énergie vaut deux. Après ce programme, que vaut énergie ?", "Energy is two. After this program, what is energy?"],
    d2b_h1a: ["Le garde est devant : la condition est vraie. Le Professeur fait ce qui est écrit après alors.", "The guard is in front: the condition is true. The Professor does what's written after then."],
    d2b_h1c: ["Il y a un alors et un sinon : le Professeur fait toujours l'un des deux !", "There's a then and an else: the Professor always does one of the two!"],
    d2b_h2a: ["Tour un : quatre, ce n'est pas plus petit que trois, il avance et enlève un. Tour deux : énergie vaut trois…", "Turn one: four is not smaller than three, so he moves and takes away one. Turn two: energy is three…"],
    d2b_h2c: ["Au troisième tour, énergie vaut deux : deux est plus petit que trois, alors il va manger du pain au lieu d'avancer.", "On the third turn, energy is two: two is smaller than three, so he goes to eat some bread instead of moving."],
    d2b_h3: ["Deux est plus petit que trois : on ajoute cinq. Mais n'oublie pas la dernière ligne !", "Two is smaller than three: we add five. But don't forget the last line!"],
    d2b_h3b: ["Deux, est-ce plus petit que trois ? Alors la condition est vraie : on fait le alors.", "Is two smaller than three? Then the condition is true: we do the then.", "Défi 2 · Le capteur (conditions)", "Question 3 · si un"],
    d2b_g1: ["Oui ! Quand un garde est devant, alors le Professeur montre le laissez-passer. Le garde reçoit le message et s'écarte.", "Yes! When there's a guard in front, then the Professor shows the pass. The guard gets the message and steps aside."],
    d2b_g2: ["Bravo ! Il avance deux fois, puis il va manger du pain pour reprendre des forces.", "Well done! He moves forward twice, then he goes to eat some bread to get his strength back."],
    d2b_g3: ["Exactement ! Deux plus cinq, sept. Puis moins un : six !", "Exactly! Two plus five is seven. Then minus one: six!"],
    o_n3: ["Trois fois", "Three times"],
    o_v6: ["Six", "Six"],
    o_v1: ["Un", "One"],
    o_v7: ["Sept", "Seven"],
    // Défi 3
    d3_intro: ["Défi des variables ! Les gens du château dépensent de l'énergie en marchant, et en reprennent en mangeant. Suis la boîte énergie.", "The variables challenge! The castle folk use up energy when they walk, and get it back when they eat. Follow the energy box."],
    d3_rule: ["Mettre remplace le nombre, ajouter le change. Attention aux boucles ! Que vaut énergie à la fin ?", "Set replaces the number, add changes it. Watch out for loops! What is energy at the end?"],
    d3_q2: ["Deuxième programme : que vaut énergie à la fin ?", "Second program: what is energy at the end?"],
    d3_q3: ["Dernier programme, avec une boucle dans une boucle. Que vaut énergie à la fin ?", "Last program, with a loop inside a loop. What is energy at the end?"],
    d3_introB: ["Maintenant, traverse la cour jusqu'au château. Tu as six d'énergie, et chaque case en coûte un.", "Now, cross the courtyard to the castle. You have six energy, and each square costs one."],
    d3_ruleB: ["Deux miches de pain ajoutent cinq chacune, et des gardes bloquent certaines cases. Trouve le bon chemin, puis pars.", "Two loaves of bread add five each, and guards block some squares. Find the right path, then go."],
    d3_panne: ["Le Professeur est épuisé ! La variable énergie est tombée à zéro. Il faut passer par les deux miches de pain.", "The Professor is worn out! The energy variable dropped to zero. You need to go past both loaves of bread."],
    d3_out: ["Oups ! Le Professeur est sorti de la cour. Change tes flèches.", "Oops! The Professor walked out of the courtyard. Change your arrows."],
    d3_ast: ["Halte ! Un garde bloque le chemin. Contourne-le !", "Halt! A guard is blocking the way. Go around him!"],
    d3_miss: ["Le Professeur ne s'est pas arrêté sur le château. Corrige ton programme.", "The Professor didn't stop on the castle. Fix your program."],
    d3_goodB: ["Pile poil ! Tu as géré la variable énergie comme un vrai chevalier.", "Spot on! You managed the energy variable like a real knight."],
    // Défi 4
    d4_intro: ["Dernier défi : trois ordres du château ont un bug. Lance chaque programme, puis touche la ligne qui a le bug.", "Last challenge: three of the castle's orders have a bug. Run each program, then tap the line with the bug."],
    d4_b1: ["Programme numéro un : le Professeur doit arriver à la grande salle sans être épuisé. Appuie sur Lancer.", "Program number one: the Professor must reach the great hall without getting worn out. Press Run."],
    d4_b2: ["Programme numéro deux : le Professeur doit avancer, et montrer le laissez-passer aux gardes. Appuie sur Lancer.", "Program number two: the Professor must move forward, and show the pass to the guards. Press Run."],
    d4_b3: ["Programme numéro trois : une boucle dans une boucle. Le Professeur doit s'arrêter pile sur la grande salle. Appuie sur Lancer.", "Program number three: a loop inside a loop. The Professor must stop right on the great hall. Press Run."],
    d4_short: ["Le Professeur s'est arrêté avant la grande salle. Quelle ligne a le bug ? Touche-la.", "The Professor stopped before the great hall. Which line has the bug? Tap it."],
    d4_far: ["Le Professeur a dépassé la grande salle, il est sorti du château !", "The Professor went past the great hall, he's out of the castle!"],
    d4_boom: ["Halte ! Le Professeur a foncé dans un garde. Quelle ligne a le bug ? Touche-la.", "Halt! The Professor walked straight into a guard. Which line has the bug? Tap it."],
    d4_stuck: ["Le Professeur montre son laissez-passer à personne, et il n'avance jamais !", "The Professor is showing his pass to nobody, and he never moves forward!"],
    d4_panne: ["Le Professeur est épuisé ! La variable énergie est tombée à zéro avant la grande salle. Quelle ligne a le bug ? Touche-la.", "The Professor is worn out! The energy variable dropped to zero before the great hall. Which line has the bug? Tap it."],
    d4_ok1: ["Pile poil ! Neuf cases, neuf d'énergie : chaque pas enlève un, pas deux.", "Spot on! Nine squares, nine energy: each step takes away one, not two."],
    d4_ok2: ["Bravo ! Quand rien n'est devant, alors le Professeur avance. Sans ça, il reste sur place !", "Well done! When there's nothing in front, then the Professor moves forward. Without that, he stays put!"],
    d4_ok3: ["Génial ! Trois fois quatre, douze tours : neuf cases plus trois gardes.", "Brilliant! Three times four, twelve turns: nine squares plus three guards."],
    // La traversée de la cour
    t_1: ["Les quatre tours brillent ! Dernière mission : traverser la cour, du village jusqu'au château, pour ouvrir la fête.", "All four towers are shining! Last mission: cross the courtyard, from the village to the castle, to open the feast."],
    t_2: ["Regarde dans la longue-vue pour voir les gardes cachés dans la cour !", "Look through the spyglass to see the guards hidden in the courtyard!"],
    t_radar: ["Je regarde bien… à gauche… à droite… voilà !", "I'm looking carefully… left… right… there!"],
    t_code: ["Voilà les gardes ! Écris le programme jusqu'au château. Cinq lignes maximum, et neuf d'énergie : passe par la miche de pain !", "There are the guards! Write the program to the castle. Five lines maximum, and nine energy: go past the loaf of bread!"],
    t_full: ["Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.", "Five lines is the maximum! Use loops to write it shorter."],
    t_out: ["Oups ! Le Professeur est sorti de la cour. Corrige ton programme.", "Oops! The Professor walked out of the courtyard. Fix your program."],
    t_ast: ["Halte ! Un garde est juste devant : le Professeur s'arrête net. Change ton programme pour le contourner !", "Halt! There's a guard right in front: the Professor stops dead. Change your program to go around him!"],
    t_panne: ["Le Professeur est épuisé ! La variable énergie est tombée à zéro. As-tu pensé à la miche de pain ?", "The Professor is worn out! The energy variable dropped to zero. Did you remember the loaf of bread?"],
    t_miss: ["Le Professeur s'est arrêté, mais pas sur le château. Corrige ton programme.", "The Professor stopped, but not on the castle. Fix your program."],
    t_win: ["Pile poil ! Le Professeur est arrivé au château : la fête peut commencer !", "Spot on! The Professor has reached the castle: the feast can begin!"],
    t_final: ["Écoute, Kompagnon : le cor sonne, le pont-levis s'abaisse, la cuisinière sert le repas ! Grâce à toi, chaque personnage sait quand agir. Seigneurs et paysans font la fête ensemble. Merci, merci, merci !",
              "Listen, Kompanion: the horn sounds, the drawbridge comes down, the cook serves the meal! Thanks to you, every character knows when to act. Lords and peasants are celebrating together. Thank you, thank you, thank you!"],
    end_p: ["Bravo, Kompagnon ! Grâce à toi, le château s'est animé !", "Well done, Kompanion! Thanks to you, the castle came to life!"],
    // Écran
    ui_title: ["Le château\ns'anime", "The castle\ncomes to life"],
    ui_i_prog: ["PROGRAMME DU CHÂTEAU", "THE CASTLE'S PROGRAM"],
    ui_i_msg: ["MESSAGE DU SEIGNEUR", "MESSAGE FROM THE LORD"],
    ui_q_h1: ["QUESTION DU SEIGNEUR (1/2)", "THE LORD'S QUESTION (1/2)"],
    ui_q_h2: ["QUESTION DU SEIGNEUR (2/2)", "THE LORD'S QUESTION (2/2)"],
    ui_tools_h: ["LES OUTILS DU CHÂTEAU", "THE CASTLE'S TOOLS"],
    ui_t1_d: ["**Répéter** des instructions, comme la **ronde du garde**.", "**Repeat** instructions, like the **guard's rounds**."],
    ui_t2_d: ["**Quand** / **si** c'est vrai, **alors** fais ceci, **sinon** fais cela.", "**When** / **if** it's true, **then** do this, **else** do that."],
    ui_tools_btn: ["Animer le château", "Bring the castle to life"],
    ui_hub_h: ["LES TOURS DU CHÂTEAU", "THE CASTLE TOWERS"],
    ui_hub_note: ["Chaque défi réussi allume une tour.", "Each challenge you complete lights up a tower."],
    ui_lv1: ["Boucles", "Loops"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Variables", "Variables"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Les boucles", "Challenge 1 · Loops"],
    ui_d1_s: ["L'escalier du donjon, la ronde des gardes", "The keep's staircase, the guards' rounds"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Quand un garde est devant…", "When there's a guard in front…"],
    ui_d3_t: ["Défi 3 · Les variables", "Challenge 3 · Variables"],
    ui_d3_s: ["L'énergie et le pain", "Energy and bread"],
    ui_d4_t: ["Défi 4 · Le débogage", "Challenge 4 · Debugging"],
    ui_d4_s: ["Trois ordres qui ne marchent pas", "Three orders that don't work"],
    ui_done_btn: ["Traverser la cour", "Cross the courtyard"],
    ui_d1_h: ["DÉFI 1 · L'ESCALIER DU DONJON", "CHALLENGE 1 · THE KEEP'S STAIRCASE"],
    ui_d1_long: ["Le programme trop long (15 flèches)", "The program that's too long (15 arrows)"],
    ui_d1_loops: ["Ton programme avec une boucle dans une boucle", "Your program with a loop inside a loop"],
    ui_d1_hB: ["DÉFI 1 · LE CHEMIN DE RONDE", "CHALLENGE 1 · THE WALL WALK"],
    ui_d2_h: ["DÉFI 2 · QUAND… ALORS…", "CHALLENGE 2 · WHEN… THEN…"],
    ui_d2_prog: ["Le programme (testé dans les 3 couloirs)", "The program (tested in the 3 corridors)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI LE PROFESSEUR", "CHALLENGE 2 · YOU'RE THE PROFESSOR"],
    ui_d3_h: ["DÉFI 3 · LES VARIABLES", "CHALLENGE 3 · VARIABLES"],
    ui_d3_q: ["Que vaut énergie à la fin ?", "What is energy at the end?"],
    ui_d3_hB: ["DÉFI 3 · LA COUR DU CHÂTEAU", "CHALLENGE 3 · THE CASTLE COURTYARD"],
    ui_d3_rules: ["Les règles de l'énergie", "The energy rules"],
    ui_d3_r1: ["à chaque case : ajouter -1 à énergie", "on each square: add -1 to energy"],
    ui_d3_r2: ["si le Professeur est sur une miche de pain : ajouter 5 à énergie (une fois par miche)", "if the Professor is on a loaf of bread: add 5 to energy (once per loaf)"],
    ui_d3_r3: ["si énergie = 0 : épuisé !", "if energy = 0: worn out!"],
    ui_d4_h: ["DÉFI 4 · LE DÉBOGAGE", "CHALLENGE 4 · DEBUGGING"],
    ui_s4_h: ["LA TRAVERSÉE DE LA COUR", "ACROSS THE COURTYARD"],
    ui_s4_radar: ["Regarder dans la longue-vue", "Look through the spyglass"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_s4_run: ["Partir", "Go"],
    ui_b_q1: ["Question 1 du seigneur", "The lord's question 1"],
    ui_b_q2: ["Question 2 du seigneur", "The lord's question 2"],
    ui_b_d1: ["Défi 1 : les boucles", "Challenge 1: loops"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : les variables", "Challenge 3: variables"],
    ui_b_d4: ["Défi 4 : le débogage", "Challenge 4: debugging"],
    ui_b_trip: ["La traversée de la cour", "Across the courtyard"],
    ui_b_tries: ["Essais pour la traversée", "Tries to cross the courtyard"],
    // Les mots des blocs
    ui_c_var: ["énergie", "energy"],
    ui_c_av: ["avancer", "move forward"],
    ui_c_laser: ["montrer le laissez-passer", "show the pass"],
    ui_c_station: ["manger du pain", "eat some bread"],
    ui_c_ast: ["garde devant", "guard ahead"],
    ui_c_low: ["énergie < 3", "energy < 3"],
    o_laser: ["Montrer le laissez-passer", "Show the pass"],
    o_station: ["Manger du pain", "Eat some bread"],
    ui_pl_ceinture: ["Astéroïdes", "Asteroids"],
    ui_pl_jupiter: ["Jupiter", "Jupiter"],
  },
})
/* @@CODE */
/* ---------- Les icônes du château (pixel art 16×16) ---------- */
const PX = b => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${b}</svg>`;
PIX.garde = PX(`<rect x="5" y="1" width="6" height="5" fill="#8a8aa8" stroke="#120a2e"/><rect x="6" y="3" width="4" height="1" fill="#120a2e"/><rect x="4" y="6" width="8" height="7" fill="#3a5ad8" stroke="#120a2e"/><rect x="5" y="13" width="2" height="2" fill="#120a2e"/><rect x="9" y="13" width="2" height="2" fill="#120a2e"/><rect x="13" y="1" width="1.5" height="14" fill="#a8642c"/><path d="M12.5 1l1.2-1 1.3 1z" fill="#cfc6ff" stroke="#120a2e" stroke-width=".5"/>`);
PIX.laissez = PX(`<rect x="2" y="3" width="10" height="11" fill="#fff1b0" stroke="#120a2e"/><path d="M4 6h6M4 8h6M4 10h3" stroke="#8a6a30"/><rect x="9" y="10" width="5" height="5" fill="#ff5a4a" stroke="#120a2e"/>`);
PIX.pain = PX(`<path d="M2 10q0-6 6-6t6 6v3h-12z" fill="#d08a4c" stroke="#120a2e"/><path d="M5 7l1 2M8 6l1 2M11 7l1 2" stroke="#fff1b0"/><text x="8" y="14" font-size="4.5" font-family="monospace" text-anchor="middle" fill="#120a2e">+5</text>`);
PIX.drapeau = PX(`<rect x="3" y="1" width="1.5" height="14" fill="#120a2e"/><path d="M4.5 2h9l-2 3 2 3h-9z" fill="#ff5a4a" stroke="#120a2e"/><rect x="2" y="14" width="5" height="1.5" fill="#120a2e"/>`);
PIX.chateau = PX(`<path d="M1 4h3v2h2v-2h4v2h2v-2h3v11h-14z" fill="#b8b0d8" stroke="#120a2e"/><rect x="6" y="10" width="4" height="5" fill="#7a4a24" stroke="#120a2e"/><rect x="2.5" y="7.5" width="1.5" height="2" fill="#120a2e"/><rect x="12" y="7.5" width="1.5" height="2" fill="#120a2e"/><rect x="7.5" y="0" width="1" height="4" fill="#120a2e"/><rect x="8.5" y="0" width="3" height="2" fill="#ff5a4a"/>`);
PIX.maison = PX(`<path d="M2 8l6-6 6 6z" fill="#d08a4c" stroke="#120a2e"/><rect x="3" y="8" width="10" height="7" fill="#fff1b0" stroke="#120a2e"/><rect x="7" y="11" width="2" height="4" fill="#7a4a24"/><rect x="4.5" y="9.5" width="2" height="2" fill="#3a8ad8"/>`);
/* ---------- Le dessin des défis : le château et ses 4 tours ---------- */
function chateauSvg(done){
  const tour = (x, c) => `<rect x="${x}" y="40" width="32" height="150" fill="#b8b0d8" stroke="#120a2e" stroke-width="3"/>
    <path d="M${x-4} 40h8v-10h8v10h8v-10h8v10h8" fill="#8a8aa8" stroke="#120a2e" stroke-width="3"/>
    <rect x="${x+9}" y="12" width="14" height="18" fill="${c}" stroke="#120a2e" stroke-width="3"/><rect x="${x+13}" y="70" width="6" height="16" fill="#120a2e"/>`;
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <rect x="8" y="100" width="154" height="110" fill="#cfc6ff" stroke="#120a2e" stroke-width="4"/>
    ${tour(10, C(0))}${tour(50, C(1))}${tour(90, C(2))}${tour(128, C(3))}
    <path d="M66 210v-40q19-20 38 0v40z" fill="#7a4a24" stroke="#120a2e" stroke-width="3"/>
    <rect x="8" y="210" width="154" height="14" fill="#3a8ad8" stroke="#120a2e" stroke-width="3"/>`);
}
/* ---------- Le décor des scènes : le château fort ---------- */
const decor = put => {
  put(`<div style="position:absolute;inset:0;background:linear-gradient(#7fd3ff,#d8f4ff)"></div>`);
  put(`<div style="position:absolute;left:0;right:0;top:74%;bottom:0;background:#5fd35a;border-top:5px solid #120a2e"></div>`);
  put(`<div class="actor" style="left:52%;top:6%;width:34%">${PIX.chateau}</div>`);
};
const seigneur = (st, cls = '') => `<img class="actor ${cls}" src="${A.tete}" alt="Le seigneur" style="${st};filter:hue-rotate(320deg) saturate(1.5)">`;
const CFG = {
  skin: {sprite:'tete', cell:'grass', obstacle:'garde', laser:'laissez', station:'pain', laneStart:'maison', laneGoal:'chateau', goal1:'drapeau', goal3:'chateau'},
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait}) => [
      async my => {
        clear('');
        decor(put);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-12%;top:38%;width:13%">`);
        await wait(100, my); p.style.left = '10%'; beep(500, 100);
        await talk('s1_a', my);
        put(`<div class="actor" style="left:36%;top:52%;width:7%">${PIX.garde}</div>`);
        put(`<div class="actor" style="left:44%;top:56%;width:6%">${PIX.maison}</div>`);
        put(`<div class="sbub big pop" style="left:34%;top:30%">…</div>`);
        await talk('s1_b', my);
      },
      async my => {
        clear('');
        decor(put);
        put(`<img class="actor" src="${A.profPixel}" alt="" style="left:6%;top:30%;width:13%">`);
        put(seigneur('left:34%;top:50%;width:10%', 'pop'));
        await talk('s2_a', my);
        put(`<div class="actor pop" style="left:58%;top:58%;width:7%">${PIX.garde}</div>`);
        put(`<div class="sbub big pop" style="left:30%;top:28%">♪ ♪ ♪</div>`);
        await talk('s2_b', my);
      },
      async my => {
        clear('');
        decor(put);
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:6%;top:30%;width:13%">`);
        put(seigneur('left:40%;top:50%;width:10%'));
        const g = put(`<div class="actor" style="left:28%;top:56%;width:7%">${PIX.garde}</div>`);
        put(`<div class="sbub big pop" style="left:22%;top:12%">${LANG === 'en' ? 'WHEN … THEN …' : 'QUAND … ALORS …'}</div>`);
        await talk('s3_a', my);
        put(`<div class="actor pop" style="left:20%;top:44%;width:7%">${PIX.laissez}</div>`);
        await wait(300, my); g.style.top = '30%'; beep(700, 100);
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear}) => { clear(''); decor(put); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:8%;top:30%;width:13%">`); put(seigneur('left:40%;top:50%;width:10%')); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'rep', n:5, body:[{t:'mv', d:'R'}]}, {t:'rep', n:3, body:[{t:'mv', d:'D'}]}, {t:'rep', n:5, body:[{t:'mv', d:'L'}]}, {t:'rep', n:3, body:[{t:'mv', d:'U'}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">8</span>`},
        {id:'q1_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">16</span>`},
        {id:'q1_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">15</span>`}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:2, hints:['q2_ha', 'q2_hb', null], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:1}, {t:'rep', n:3, body:[{t:'if', c:'low', then:[{t:'add', n:2}], els:[{t:'add', n:-1}]}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">7</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">2</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">4</span>`}]},
  ],
  hub: {svg: chateauSvg},
  d1: {
    A: {W:10, H:7, start:[0,6], goal:[9,0], long:['R','U','R','U','R','R','U','R','U','R','R','U','R','U','R'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'rep', nSlot:'b', body:[{t:'mv', d:'R'}, {t:'mv', d:'U'}]}, {t:'rep', nSlot:'c', body:[{t:'mv', d:'R'}]}]}],
        types:{b:'num', c:'num', a:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:10, H:3, start:[0,1], goal:[9,1], walls:['1,0','1,1','4,0','4,1','7,0','7,1'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}, {t:'slot', slot:'b4', type:'dir'}, {t:'slot', slot:'b5', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', b4:'dir', b5:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:10, goal:9, asts:[1,3,5,7], ms:210}, {len:10, goal:9, asts:[2,3,6,8], ms:210}, {len:10, goal:9, asts:[4,5,6,7], ms:210}],
    tpl: [{t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'slot', slot:'a2', type:'act'}]}]}],
    types: {c:'cond', a1:'act', a2:'act', n:'num'}, choices: {cond:['ast','rien','etoile'], act:['av','laser','nop'], num:[10,11,12,13,14,15]},
    items: [
      {q:'d2b_q1', prog:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}], scene:{len:3, asts:[1]}, opts:[{id:'o_laser', pic:'laser'},{id:'o_av', pic:'av'},{id:'o_rien', pic:'rien'}], correct:0, hints:[null, 'd2b_h1a', 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'rep', n:3, body:[{t:'if', c:'low', then:[{t:'station'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], fuel:4, scene:{len:4, asts:[]}, opts:[{id:'o_n3', n:3},{id:'o_n2', n:2},{id:'o_n1', n:1}], correct:1, hints:['d2b_h2c', null, 'd2b_h2a'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'add', n:-1}]}, {t:'add', n:-1}], fuel:2, opts:[{id:'o_v6', n:6},{id:'o_v1', n:1},{id:'o_v7', n:7}], correct:0, hints:[null, 'd2b_h3b', 'd2b_h3'], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:25}, {t:'rep', n:2, body:[{t:'add', n:-6}, {t:'add', n:-3}]}], ans:7},
      {prog:[{t:'set', n:3}, {t:'rep', n:4, body:[{t:'add', n:4}]}, {t:'add', n:-5}], ans:14},
      {prog:[{t:'set', n:20}, {t:'rep', n:2, body:[{t:'rep', n:2, body:[{t:'add', n:-3}]}, {t:'add', n:1}]}], ans:10},
    ],
    B: {W:10, H:6, start:[0,0], goal:[9,5], stations:[[4,1],[6,4]], rocks:[[1,1],[3,2],[5,0],[5,3],[7,5],[8,3],[2,4]], fuel:6, maxp:20, startImg:'maison'},
  },
  d4: [
    {say:'d4_b1', W:{len:10, goal:9, asts:[3,7]}, prog:[{t:'set', n:9}, {t:'rep', n:11, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-2}]}]}], path:[1,'body',0,'els',1],
      fixes:[{patch:{n:-3}}, {patch:{n:-1}}, {patch:{n:-4}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:8, goal:7, asts:[2,5]}, prog:[{t:'rep', n:9, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'nop'}]}]}], path:[0,'body',0,'els',0],
      fixes:[{patch:{t:'laser'}}, {patch:{t:'station'}}, {patch:{t:'av'}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:10, goal:9, asts:[2,5,8]}, prog:[{t:'rep', n:3, body:[{t:'rep', n:3, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}]}], path:[0,'body',0],
      fixes:[{patch:{n:4}}, {patch:{n:5}}, {patch:{n:2}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[0,6], goal:[10,2], fuel:9, maxLines:5, maxBody:3, stations:[[5,4]], startImg:'maison', goalImg:'chateau',
    asts:['0,3','1,5','3,6','5,6','3,3','6,5','7,3','8,5','9,1','6,1','2,2','4,0','10,5','8,2']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};

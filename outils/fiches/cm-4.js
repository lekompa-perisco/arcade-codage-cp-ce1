/* KeyQuest 4 CM1 · La machine à nombres
   Programme : Programme de calcul — choisis un nombre, ajoute 2, multiplie par 4 (coder un programme de calcul en blocs).
   Fil de l'histoire CM1 (KQ 4 à 8) : après l'examen, les Savants offrent au Professeur un voyage dans le temps.
   Il atterrit au Moyen Âge, en l'an 1202, et rencontre Léonard, le marchand calculateur (Fibonacci),
   qui fait connaître en Europe les chiffres arabes et le zéro.
   Le moteur n'a que « mettre » et « ajouter » : multiplier s'écrit comme une addition répétée dans une boucle.
   Liens : maths (programmes de calcul), anglais (plus, minus, times), monde (les chiffres arabes au Moyen Âge). */
({
  niveau: 'cm', n: 4, moteur: 'cm',
  titre: "La machine à nombres",
  carte: {
    resume: ["Les Savants offrent au Professeur un voyage dans le temps : direction le Moyen Âge ! Là-bas, Léonard le marchand a construit une machine à nombres avec les nouveaux chiffres arabes. Programme-la : choisis un nombre, ajoute, répète… et découvre que répéter une addition, c'est multiplier.",
             "The Scientists give the Professor a trip through time: off to the Middle Ages! There, Leonardo the merchant has built a number machine with the new Arabic numerals. Program it: choose a number, add, repeat… and discover that repeating an addition is multiplying."],
    objectif: "Coder un programme de calcul en blocs (mettre, ajouter, répéter) et comprendre qu'une multiplication est une addition répétée dans une boucle.",
    notions: ["Programme de calcul : choisir un nombre, puis faire des opérations dans l'ordre", "Multiplier, c'est répéter une addition (boucle)", "Variable : mettre et ajouter (ajouter un nombre négatif enlève)", "Boucle dans une boucle", "Condition si… alors… sinon", "Les chiffres arabes et le zéro arrivent en Europe au Moyen Âge"],
    competences: ["Suivre un programme de calcul ligne par ligne", "Calculer la valeur d'une variable à la fin d'un programme", "Écrire une multiplication comme une addition répétée", "Remplacer un programme trop long par des boucles", "Choisir une condition qui marche dans plusieurs situations", "Trouver et corriger la ligne qui a un bug"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bravo les Kompagnons ! Vous avez réussi l'examen. Pour vous remercier, les Savants m'ont fait un cadeau incroyable : une machine à voyager dans le temps !",
           "Well done, Kompanions! You passed the exam. To thank you, the Scientists gave me an incredible present: a time machine!"],
    s1_b: ["Je tourne la grande roue… direction le Moyen Âge, il y a plus de huit cents ans ! Accrochez-vous bien !",
           "I turn the big wheel… off to the Middle Ages, more than eight hundred years ago! Hold on tight!"],
    s2_a: ["Nous voilà dans une ville du Moyen Âge, en l'an mille deux cent deux. Regarde ce marchand avec son grand chapeau : c'est Léonard, le plus grand calculateur de la ville !",
           "Here we are in a town in the Middle Ages, in the year twelve hundred and two. Look at that merchant with the big hat: it's Leonardo, the greatest calculator in town!"],
    s2_b: ["« Bonjour, voyageur ! Chez les marchands arabes, j'ai appris de nouveaux chiffres : un, deux, trois… et même le zéro ! Avec eux, j'ai construit une machine à nombres. Mais elle ne sait pas encore calculer toute seule. »",
           "“Hello, traveller! From the Arab merchants, I learnt new numerals: one, two, three… and even zero! With them, I built a number machine. But it can't calculate on its own yet.”"],
    s3_a: ["Une machine à nombres ? Il lui faut un programme de calcul ! On choisit un nombre, on ajoute, on répète… Et répéter une addition, c'est multiplier !",
           "A number machine? It needs a calculation program! You choose a number, you add, you repeat… And repeating an addition is multiplying!"],
    s3_b: ["Kompagnon, aidons Léonard à programmer sa machine. Quatre défis, et la ville entière saura calculer avec les nouveaux chiffres !",
           "Kompanion, let's help Leonardo program his machine. Four challenges, and the whole town will know how to calculate with the new numerals!",
           "L'histoire (dessin animé)", "Scène 3 · on aide Léonard"],
    // Les devinettes
    q1_q: ["Première question de Léonard. La machine commence à zéro, puis elle répète quatre fois : ajouter cinq. Quel nombre sort de la machine ?",
           "Leonardo's first question. The machine starts at zero, then it repeats four times: add five. Which number comes out of the machine?"],
    q1_oa: ["Neuf ?", "Nine?"],
    q1_ob: ["Vingt ?", "Twenty?"],
    q1_oc: ["Cinq ?", "Five?"],
    q1_ha: ["La machine ne fait pas quatre plus cinq : elle ajoute cinq, et elle le fait quatre fois de suite.", "The machine doesn't do four plus five: it adds five, and it does that four times in a row."],
    q1_hc: ["La boucle répète l'addition quatre fois, pas une seule !", "The loop repeats the addition four times, not just once!"],
    q1_good: ["Bravo ! Cinq, dix, quinze, vingt. Ajouter cinq quatre fois, c'est multiplier : quatre fois cinq, vingt !",
              "Well done! Five, ten, fifteen, twenty. Adding five four times is multiplying: four times five is twenty!"],
    q2_q: ["Deuxième question de Léonard : que vaut nombre à la fin de ce programme ?",
           "Leonardo's second question: what is number at the end of this program?"],
    q2_oa: ["Trois ?", "Three?"],
    q2_ob: ["Dix ?", "Ten?"],
    q2_oc: ["Six ?", "Six?"],
    q2_ha: ["Sept moins cinq, deux. Deux, est-ce plus petit que trois ? Alors la machine fait le alors, pas le sinon.", "Seven minus five is two. Is two smaller than three? Then the machine does the then, not the else."],
    q2_hc: ["Regarde bien le alors : il y a une boucle. On ajoute quatre, deux fois !", "Look carefully at the then: there's a loop. We add four, twice!"],
    q2_good: ["Exactement ! Sept moins cinq, deux. Deux est plus petit que trois : on ajoute quatre, deux fois. Deux plus huit, dix !",
              "Exactly! Seven minus five is two. Two is smaller than three: we add four, twice. Two plus eight is ten!"],
    def_1: ["Avant d'aider Léonard, révisons nos trois outils de programmeur.", "Before we help Leonardo, let's revise our three programmer's tools."],
    def_2: ["La boucle répète des instructions. Répéter ajouter cinq, quatre fois, c'est multiplier quatre fois cinq !", "The loop repeats instructions. Repeating add five, four times, is multiplying four times five!"],
    def_3: ["La condition fait choisir la machine : si c'est vrai, alors ceci, sinon cela.", "The condition makes the machine choose: if it's true, then this, else that."],
    def_4: ["La variable, c'est la boîte où la machine garde son nombre. Allez, Kompagnon : au travail !", "The variable is the box where the machine keeps its number. Come on, Kompanion: let's get to work!"],
    def_mot: ["Le mot du jour, c'est programme. Répète avec moi : un programme de calcul, ce sont des calculs dans l'ordre !", "The word of the day is program. Say it with me: a calculation program is sums done in order!", "La devinette et les 3 outils", "Mot du jour · répète avec moi"],
    ui_algo_w_h: ["LE MOT DU JOUR", "WORD OF THE DAY", "Écran · la devinette", "Titre mot du jour"],
    ui_algo_w: ["PROGRAMME", "PROGRAM", "Écran · la devinette", "Le mot du jour"],
    ui_algo_w_d: ["Un **programme de calcul**, c'est une suite de **calculs** à faire **dans l'ordre**.", "A **calculation program** is a list of **sums** to do **in order**.", "Écran · la devinette", "Mot du jour · définition"],
    // L'écran des défis
    hub_0: ["Quatre défis pour faire marcher les quatre engrenages de la machine. Appuie sur le bouton vert pour le premier !", "Four challenges to get the machine's four gears turning. Press the green button for the first one!"],
    hub_1: ["Le premier engrenage tourne ! Au tour des conditions.", "The first gear is turning! Now for conditions."],
    hub_2: ["Deux engrenages ! Au tour des variables et des programmes de calcul.", "Two gears! Now for variables and calculation programs."],
    hub_3: ["Trois engrenages ! Dernier défi : la chasse aux bugs.", "Three gears! Last challenge: the bug hunt."],
    hub_done: ["Les quatre engrenages tournent : la machine à nombres est prête ! Appuie sur le bouton pour l'apporter à Léonard.", "All four gears are turning: the number machine is ready! Press the button to take it to Leonardo."],
    ok_1: ["Bravo ! L'engrenage des boucles tourne.", "Well done! The loops gear is turning."],
    ok_2: ["Bravo ! L'engrenage des conditions tourne.", "Well done! The conditions gear is turning."],
    ok_3: ["Bravo ! L'engrenage des variables tourne.", "Well done! The variables gear is turning."],
    ok_4: ["Bravo ! Le dernier engrenage tourne : la machine marche !", "Well done! The last gear is turning: the machine works!"],
    // Défi 1
    d1_intro: ["Défi des boucles ! Pour aller chez Léonard, le programme fait quinze déplacements. Beaucoup trop long !", "The loops challenge! To get to Leonardo's house, the program makes fifteen moves. Far too long!"],
    d1_ruleA: ["Quinze flèches, c'est trois fois le même morceau de cinq flèches. Remplis la petite boucle descendre, la petite boucle droite, puis combien de fois tout le morceau.", "Fifteen arrows is three times the same chunk of five arrows. Fill in the little down loop, the little right loop, then how many times the whole chunk."],
    d1_badA: ["Raté ! Cherche le morceau qui revient plusieurs fois dans le programme trop long.", "Oops! Look for the chunk that comes back several times in the long program."],
    d1_goodA: ["Pile poil ! Trois fois cinq flèches, quinze flèches, en trois lignes !", "Spot on! Three times five arrows, fifteen arrows, in three lines!"],
    d1_introB: ["Deuxième partie : des tonneaux de deux cases encombrent la rue. Il faut les contourner, encore et encore.", "Part two: barrels two squares wide are blocking the street. You have to go around them, again and again."],
    d1_ruleB: ["Choisis les cinq flèches d'un détour, puis le nombre de détours. Un détour fait avancer de trois cases : il faut arriver à neuf !", "Choose the five arrows of one detour, then the number of detours. One detour moves you three squares: you need to reach nine!"],
    d1_badB: ["Raté ! Regarde un seul détour autour des tonneaux : quelles cinq flèches le font ? Et combien de fois trois pour faire neuf ?", "Oops! Look at just one detour around the barrels: which five arrows make it? And how many times three makes nine?"],
    d1_wall: ["Bonk ! Le Professeur a buté contre un tonneau. Change les flèches de ta boucle.", "Bonk! The Professor bumped into a barrel. Change the arrows in your loop."],
    d1_goodB: ["Génial ! Trois détours de trois cases : trois fois trois, neuf cases !", "Brilliant! Three detours of three squares: three times three, nine squares!"],
    // Défi 2
    d2_intro: ["Défi des conditions ! Les rues sont pleines de tonneaux. Quand un tonneau est devant, il faut le rouler sur le côté.", "The conditions challenge! The streets are full of barrels. When there's a barrel in front, you have to roll it aside."],
    d2_rule: ["Complète la condition, et le nombre de tours. Le programme est testé dans les trois rues !", "Complete the condition, and the number of turns. The program is tested in all three streets!"],
    d2_empty: ["Il manque encore un bloc dans ta condition !", "There's still a block missing in your condition!"],
    d2_boom: ["Bonk ! Le Professeur a avancé dans un tonneau. Quand un tonneau est devant, que doit-il faire ?", "Bonk! The Professor walked into a barrel. When there's a barrel in front, what should he do?"],
    d2_stuck: ["Le Professeur ne s'est pas arrêté sur la tour dans une des rues. Vérifie ta condition, et compte bien les tours : chaque case et chaque tonneau roulé comptent pour un tour.", "In one of the streets, the Professor didn't stop on the tower. Check your condition, and count the turns carefully: each square and each barrel rolled counts as one turn."],
    d2_goodA: ["Pile poil ! Huit cases plus trois tonneaux : il fallait onze tours. Et ta condition marche dans toutes les rues !", "Spot on! Eight squares plus three barrels: it needed eleven turns. And your condition works in every street!"],
    d2_introB: ["Maintenant, c'est toi la machine ! Léonard te pose trois questions.", "Now you're the machine! Leonardo asks you three questions."],
    d2b_q1: ["La variable nombre vaut deux. Après ce programme, que vaut nombre ?", "The variable number is two. After this program, what is number?"],
    d2b_q2: ["Il y a un tonneau juste devant. Combien de fois le Professeur avance-t-il ?", "There's a barrel right in front. How many times does the Professor move forward?"],
    d2b_q3: ["Nombre vaut quatre, et il y a un tonneau un peu plus loin. Après ce programme, que vaut nombre ?", "Number is four, and there's a barrel a bit further on. After this program, what is number?"],
    d2b_h1a: ["Deux, est-ce plus petit que trois ? Alors la condition est vraie : la machine fait le alors.", "Is two smaller than three? Then the condition is true: the machine does the then."],
    d2b_h1c: ["Le programme ne s'arrête pas avant la condition : il faut faire le alors ou le sinon !", "The program doesn't stop before the condition: you have to do the then or the else!"],
    d2b_h2a: ["Tour un : le tonneau est devant, le Professeur le roule. Tour deux et tour trois : qu'y a-t-il devant ?", "Turn one: the barrel is in front, the Professor rolls it. Turns two and three: what's in front?"],
    d2b_h2c: ["Au premier tour, le Professeur n'avance pas : il roule le tonneau.", "On the first turn, the Professor doesn't move forward: he rolls the barrel."],
    d2b_h3: ["Tour un : rien devant, le Professeur avance et enlève un. Tour deux : le tonneau est devant, il le roule sans rien enlever.", "Turn one: nothing in front, the Professor moves and takes away one. Turn two: the barrel is in front, he rolls it without taking anything away."],
    d2b_g1: ["Oui ! Deux est plus petit que trois : on ajoute cinq. Deux plus cinq, sept.", "Yes! Two is smaller than three: we add five. Two plus five is seven."],
    d2b_g2: ["Bravo ! Il roule le tonneau, puis il avance deux fois.", "Well done! He rolls the barrel, then he moves forward twice."],
    d2b_g3: ["Exactement ! Il avance une seule fois : quatre moins un, trois.", "Exactly! He moves forward only once: four minus one is three."],
    o_v7: ["Sept", "Seven"],
    o_v1: ["Un", "One"],
    o_v2: ["Deux", "Two"],
    o_n3: ["Trois fois", "Three times"],
    // Défi 3
    d3_intro: ["Défi des variables ! Voici les programmes de calcul de Léonard. Suis la boîte nombre ligne par ligne.", "The variables challenge! Here are Leonardo's calculation programs. Follow the number box line by line."],
    d3_rule: ["Mettre remplace le nombre, ajouter le change. Et pour multiplier, la boucle répète l'addition ! Que vaut nombre à la fin ?", "Set replaces the number, add changes it. And to multiply, the loop repeats the addition! What is number at the end?"],
    d3_q2: ["Deuxième programme de calcul : que vaut nombre à la fin ?", "Second calculation program: what is number at the end?"],
    d3_q3: ["Dernier programme, avec une boucle dans une boucle. Que vaut nombre à la fin ?", "Last program, with a loop inside a loop. What is number at the end?"],
    d3_introB: ["Maintenant, apporte la machine jusqu'à la tour de Léonard. La machine part avec le nombre cinq, et chaque case lui enlève un.", "Now, carry the machine to Leonardo's tower. The machine starts with the number five, and each square takes one away."],
    d3_ruleB: ["Deux bouliers ajoutent cinq chacun, et des tonneaux bloquent certaines cases. Si nombre tombe à zéro, la machine s'arrête. Trouve le bon chemin, puis lance.", "Two abacuses add five each, and barrels block some squares. If number drops to zero, the machine stops. Find the right path, then go."],
    d3_panne: ["La machine s'est arrêtée ! La variable nombre est tombée à zéro. Il faut passer par les deux bouliers.", "The machine stopped! The number variable dropped to zero. You need to go past both abacuses."],
    d3_out: ["Oups ! Le Professeur est sorti de la ville. Change tes flèches.", "Oops! The Professor walked out of town. Change your arrows."],
    d3_ast: ["Bonk ! Un tonneau bloque le chemin. Contourne-le !", "Bonk! A barrel is blocking the way. Go around it!"],
    d3_miss: ["Le Professeur ne s'est pas arrêté sur la tour de Léonard. Corrige ton programme.", "The Professor didn't stop on Leonardo's tower. Fix your program."],
    d3_goodB: ["Pile poil ! Tu as géré la variable nombre comme un vrai calculateur.", "Spot on! You managed the number variable like a real calculator."],
    // Défi 4
    d4_intro: ["Dernier défi : trois programmes de la machine ont un bug. Lance chaque programme, puis touche la ligne qui a le bug.", "Last challenge: three of the machine's programs have a bug. Run each program, then tap the line with the bug."],
    d4_b1: ["Programme numéro un : le programme de calcul doit donner sept, pour faire sept pas jusqu'à la tour. Appuie sur Lancer.", "Program number one: the calculation program must give seven, to take seven steps to the tower. Press Run."],
    d4_b2: ["Programme numéro deux : le Professeur doit arriver à la tour en roulant les tonneaux. Appuie sur Lancer.", "Program number two: the Professor must reach the tower, rolling the barrels away. Press Run."],
    d4_b3: ["Programme numéro trois : le Professeur doit avancer et rouler les tonneaux au bon moment. Appuie sur Lancer.", "Program number three: the Professor must move forward and roll the barrels at the right moment. Press Run."],
    d4_short: ["Le Professeur s'est arrêté avant la tour. Quelle ligne a le bug ? Touche-la.", "The Professor stopped before the tower. Which line has the bug? Tap it."],
    d4_far: ["Le Professeur a dépassé la tour, il est sorti de la ville !", "The Professor went past the tower, he's left the town!"],
    d4_boom: ["Bonk ! Le Professeur a foncé dans un tonneau. Quelle ligne a le bug ? Touche-la.", "Bonk! The Professor crashed into a barrel. Which line has the bug? Tap it."],
    d4_stuck: ["Le Professeur roule des tonneaux qui n'existent pas, et il n'avance jamais !", "The Professor is rolling barrels that aren't there, and he never moves forward!"],
    d4_panne: ["La machine s'est arrêtée ! La variable nombre est tombée à zéro avant la tour. Quelle ligne a le bug ? Touche-la.", "The machine stopped! The number variable dropped to zero before the tower. Which line has the bug? Tap it."],
    d4_ok1: ["Pile poil ! Un, plus trois, plus trois : sept. Deux fois trois, c'est six, et un plus six, sept !", "Spot on! One, plus three, plus three: seven. Two times three is six, and one plus six is seven!"],
    d4_ok2: ["Bravo ! Huit cases plus trois tonneaux : onze tours de boucle.", "Well done! Eight squares plus three barrels: eleven turns of the loop."],
    d4_ok3: ["Génial ! Si un tonneau est devant, alors on le roule. Sinon, on avance !", "Brilliant! If there's a barrel in front, then we roll it. Else, we move forward!"],
    // La traversée de la ville
    t_1: ["La machine à nombres marche ! Dernière mission : la porter à travers toute la ville, jusqu'à la tour de Léonard.", "The number machine works! Last mission: carry it right across town, to Leonardo's tower."],
    t_2: ["Regarde dans la longue-vue pour voir les tonneaux cachés dans les rues !", "Look through the spyglass to see the barrels hidden in the streets!"],
    t_radar: ["Je regarde bien… à gauche… à droite… voilà !", "I'm looking carefully… left… right… there!"],
    t_code: ["Voilà les tonneaux ! Écris le programme jusqu'à la tour de Léonard. Cinq lignes maximum, et douze au départ dans la boîte nombre : passe par le boulier !", "There are the barrels! Write the program to Leonardo's tower. Five lines maximum, and twelve in the number box at the start: go past the abacus!"],
    t_full: ["Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.", "Five lines is the maximum! Use loops to write it shorter."],
    t_out: ["Oups ! Le Professeur est sorti de la ville. Corrige ton programme.", "Oops! The Professor walked out of town. Fix your program."],
    t_ast: ["Bonk ! Un tonneau est juste devant : le Professeur s'arrête net. Change ton programme pour le contourner !", "Bonk! There's a barrel right in front: the Professor stops dead. Change your program to go around it!"],
    t_panne: ["La machine s'est arrêtée ! La variable nombre est tombée à zéro. As-tu pensé au boulier ?", "The machine stopped! The number variable dropped to zero. Did you remember the abacus?"],
    t_miss: ["Le Professeur s'est arrêté, mais pas sur la tour de Léonard. Corrige ton programme.", "The Professor stopped, but not on Leonardo's tower. Fix your program."],
    t_win: ["Pile poil ! La machine à nombres est arrivée à la tour de Léonard !", "Spot on! The number machine has arrived at Leonardo's tower!"],
    t_final: ["Écoute, Kompagnon : Léonard est ravi ! Grâce à toi, sa machine calcule avec les nouveaux chiffres. Et toute l'Europe va bientôt compter comme nous ! Merci, merci, merci !",
              "Listen, Kompanion: Leonardo is delighted! Thanks to you, his machine calculates with the new numerals. And soon the whole of Europe will count like us! Thank you, thank you, thank you!"],
    end_p: ["Bravo, Kompagnon ! Tu as programmé la machine à nombres de Léonard !", "Well done, Kompanion! You programmed Leonardo's number machine!"],
    // Écran
    ui_title: ["La machine\nà nombres", "The number\nmachine"],
    ui_i_prog: ["PROGRAMME DE LA MACHINE", "THE MACHINE'S PROGRAM"],
    ui_i_msg: ["MESSAGE DE LÉONARD", "MESSAGE FROM LEONARDO"],
    ui_q_h1: ["QUESTION DE LÉONARD (1/2)", "LEONARDO'S QUESTION (1/2)"],
    ui_q_h2: ["QUESTION DE LÉONARD (2/2)", "LEONARDO'S QUESTION (2/2)"],
    ui_tools_h: ["LES OUTILS DU CALCULATEUR", "THE CALCULATOR'S TOOLS"],
    ui_t1_d: ["**Répéter** une addition, c'est **multiplier**.", "**Repeating** an addition is **multiplying**."],
    ui_tools_btn: ["Programmer la machine", "Program the machine"],
    ui_hub_h: ["LA MACHINE À NOMBRES", "THE NUMBER MACHINE"],
    ui_hub_note: ["Chaque défi réussi fait tourner un engrenage.", "Each challenge you complete turns a gear."],
    ui_lv1: ["Boucles", "Loops"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Variables", "Variables"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Les boucles", "Challenge 1 · Loops"],
    ui_d1_s: ["Trois fois le même morceau, détours de tonneaux", "Three times the same chunk, detours round barrels"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Si un tonneau est devant…", "If there's a barrel in front…"],
    ui_d3_t: ["Défi 3 · Les variables", "Challenge 3 · Variables"],
    ui_d3_s: ["Les programmes de calcul de Léonard", "Leonardo's calculation programs"],
    ui_d4_t: ["Défi 4 · Le débogage", "Challenge 4 · Debugging"],
    ui_d4_s: ["Trois bugs dans la machine", "Three bugs in the machine"],
    ui_done_btn: ["Porter la machine à Léonard", "Take the machine to Leonardo"],
    ui_d1_h: ["DÉFI 1 · LES BOUCLES", "CHALLENGE 1 · LOOPS"],
    ui_d1_long: ["Le programme trop long (15 flèches)", "The program that's too long (15 arrows)"],
    ui_d1_loops: ["Ton programme avec une boucle dans une boucle", "Your program with a loop inside a loop"],
    ui_d1_hB: ["DÉFI 1 · LES DÉTOURS", "CHALLENGE 1 · THE DETOURS"],
    ui_d2_h: ["DÉFI 2 · LES CONDITIONS", "CHALLENGE 2 · CONDITIONS"],
    ui_d2_prog: ["Le programme (testé dans les 3 rues)", "The program (tested in the 3 streets)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI LA MACHINE", "CHALLENGE 2 · YOU'RE THE MACHINE"],
    ui_d3_h: ["DÉFI 3 · LES PROGRAMMES DE CALCUL", "CHALLENGE 3 · CALCULATION PROGRAMS"],
    ui_d3_q: ["Que vaut nombre à la fin ?", "What is number at the end?"],
    ui_d3_hB: ["DÉFI 3 · LA TOUR DE LÉONARD", "CHALLENGE 3 · LEONARDO'S TOWER"],
    ui_d3_rules: ["Les règles de la machine", "The machine's rules"],
    ui_d3_r1: ["à chaque case : ajouter -1 à nombre", "on each square: add -1 to number"],
    ui_d3_r2: ["si la machine est sur un boulier : ajouter 5 à nombre (une fois par boulier)", "if the machine is on an abacus: add 5 to number (once per abacus)"],
    ui_d3_r3: ["si nombre = 0 : la machine s'arrête !", "if number = 0: the machine stops!"],
    ui_d4_h: ["DÉFI 4 · LE DÉBOGAGE", "CHALLENGE 4 · DEBUGGING"],
    ui_s4_h: ["LA TRAVERSÉE DE LA VILLE", "ACROSS THE TOWN"],
    ui_s4_radar: ["Regarder dans la longue-vue", "Look through the spyglass"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_s4_run: ["Partir", "Go"],
    ui_b_q1: ["Question 1 de Léonard", "Leonardo's question 1"],
    ui_b_q2: ["Question 2 de Léonard", "Leonardo's question 2"],
    ui_b_d1: ["Défi 1 : les boucles", "Challenge 1: loops"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : les variables", "Challenge 3: variables"],
    ui_b_d4: ["Défi 4 : le débogage", "Challenge 4: debugging"],
    ui_b_trip: ["La traversée de la ville", "Across the town"],
    ui_b_tries: ["Essais pour la traversée", "Tries to cross the town"],
    // Les mots des blocs
    ui_c_var: ["nombre", "number"],
    ui_c_av: ["avancer", "move forward"],
    ui_c_laser: ["rouler le tonneau", "roll the barrel"],
    ui_c_station: ["aller au boulier", "go to the abacus"],
    ui_c_ast: ["tonneau devant", "barrel ahead"],
    ui_c_low: ["nombre < 3", "number < 3"],
    o_laser: ["Rouler le tonneau", "Roll the barrel"],
    o_station: ["Aller au boulier", "Go to the abacus"],
    ui_pl_terre: ["Terre", "Earth"],
    ui_pl_mars: ["Mars", "Mars"],
    ui_pl_ceinture: ["Astéroïdes", "Asteroids"],
    ui_pl_jupiter: ["Jupiter", "Jupiter"],
  },
})
/* @@CODE */
/* ---------- Les icônes du Moyen Âge (pixel art 16×16) ---------- */
const PX = b => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${b}</svg>`;
PIX.tonneau = PX(`<rect x="3" y="2" width="10" height="12" fill="#a8642c" stroke="#120a2e"/><rect x="3" y="4" width="10" height="1.5" fill="#5a5470"/><rect x="3" y="10.5" width="10" height="1.5" fill="#5a5470"/><rect x="5" y="2.5" width="1.5" height="11" fill="#d08a4c"/>`);
PIX.roule = PX(`<rect x="1" y="4" width="6" height="8" fill="#a8642c" stroke="#120a2e"/><rect x="1" y="6" width="6" height="1" fill="#5a5470"/><path d="M8 8h6M11 5l3 3-3 3" stroke="#ffd23f" stroke-width="2" fill="none"/>`);
PIX.boulier = PX(`<rect x="1" y="2" width="14" height="12" fill="#fff1b0" stroke="#7a4a24" stroke-width="1.5"/><path d="M2 5h12M2 8h12" stroke="#7a4a24"/><rect x="3" y="4" width="2" height="2" fill="#ff5a4a"/><rect x="5" y="4" width="2" height="2" fill="#ff5a4a"/><rect x="4" y="7" width="2" height="2" fill="#3a8ad8"/><text x="10" y="13.5" font-size="5" font-family="monospace" text-anchor="middle" fill="#120a2e">+5</text>`);
PIX.parchemin = PX(`<rect x="3" y="3" width="10" height="10" fill="#fff1b0" stroke="#120a2e"/><rect x="2" y="2" width="12" height="2" fill="#e0c870" stroke="#120a2e"/><rect x="2" y="12" width="12" height="2" fill="#e0c870" stroke="#120a2e"/><path d="M5 6.5h6M5 8.5h6M5 10.5h4" stroke="#8a6a30"/>`);
PIX.maison = PX(`<path d="M2 8l6-6 6 6z" fill="#ff5a4a" stroke="#120a2e"/><rect x="3" y="8" width="10" height="7" fill="#fff1b0" stroke="#120a2e"/><rect x="7" y="11" width="2" height="4" fill="#7a4a24"/><rect x="4.5" y="9.5" width="2" height="2" fill="#3a8ad8"/>`);
PIX.tour = PX(`<rect x="4" y="5" width="8" height="10" fill="#b8b0d8" stroke="#120a2e"/><path d="M3 1h2v2h2v-2h2v2h2v-2h2v4h-10z" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><rect x="7" y="7" width="2" height="3" fill="#120a2e"/><rect x="6" y="12" width="4" height="3" fill="#7a4a24"/>`);
/* ---------- Le dessin des défis : la machine à nombres et ses 4 engrenages ---------- */
function machineSvg(done){
  const cog = (x, y, c) => `<g stroke="#120a2e" stroke-width="3"><rect x="${x-20}" y="${y-7}" width="40" height="14" fill="${c}"/><rect x="${x-7}" y="${y-20}" width="14" height="40" fill="${c}"/><rect x="${x-14}" y="${y-14}" width="28" height="28" fill="${c}"/></g><rect x="${x-4}" y="${y-4}" width="8" height="8" fill="#120a2e"/>`;
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <rect x="10" y="14" width="150" height="206" fill="#a8642c" stroke="#120a2e" stroke-width="4"/>
    <rect x="24" y="26" width="122" height="34" fill="#fff1b0" stroke="#120a2e" stroke-width="3"/>
    <text x="85" y="50" font-family="Press Start 2P, monospace" font-size="14" fill="#120a2e" text-anchor="middle">${done >= 4 ? '20' : '0123'}</text>
    ${cog(52, 104, C(0))}${cog(118, 104, C(1))}${cog(52, 172, C(2))}${cog(118, 172, C(3))}`);
}
/* ---------- Le décor des scènes : une ville du Moyen Âge ---------- */
const ville = put => {
  put(`<div style="position:absolute;inset:0;background:linear-gradient(#7fd3ff,#d8f4ff)"></div>`);
  put(`<div style="position:absolute;left:0;right:0;top:74%;bottom:0;background:#c8a46a;border-top:5px solid #120a2e"></div>`);
  put(`<div class="actor" style="left:58%;top:30%;width:13%">${PIX.maison}</div>`);
  put(`<div class="actor" style="left:72%;top:14%;width:15%">${PIX.tour}</div>`);
  put(`<div class="actor" style="left:86%;top:34%;width:11%">${PIX.maison}</div>`);
};
const leonard = (st, cls = '') => `<img class="actor ${cls}" src="${A.tete}" alt="Léonard" style="${st};filter:hue-rotate(150deg) saturate(1.4)">`;
const CFG = {
  skin: {sprite:'tete', cell:'grass', obstacle:'tonneau', laser:'roule', station:'boulier', laneStart:'maison', laneGoal:'tour', goal1:'parchemin', goal3:'tour'},
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait}) => [
      async my => {
        clear('sky');
        put(`<img class="actor" src="${A.savants}" alt="La planète des Savants" style="left:60%;top:10%;width:26%">`);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:12%;top:14%;width:13%">`);
        const roue = put(`<div class="actor pop" style="left:34%;top:24%;width:14%">${PIX.parchemin}</div>`);
        await talk('s1_a', my);
        roue.classList.add('shake'); beep(400, 120); setTimeout(() => beep(800, 160), 200);
        const flash = put(`<div style="position:absolute;inset:0;background:#fff;opacity:0;transition:opacity 1.5s"></div>`);
        await talk('s1_b', my);
        flash.style.opacity = '.9'; await wait(1500, my);
      },
      async my => {
        clear('');
        ville(put);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-12%;top:38%;width:13%">`);
        await wait(100, my); p.style.left = '10%'; beep(500, 100);
        put(leonard('left:38%;top:52%;width:9%', 'pop'));
        await talk('s2_a', my);
        put(`<div class="sbub big pop" style="left:30%;top:30%">1 2 3 … 0 !</div>`);
        await talk('s2_b', my);
      },
      async my => {
        clear('');
        ville(put);
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:8%;top:30%;width:13%">`);
        put(leonard('left:46%;top:52%;width:9%'));
        put(`<div class="actor pop" style="left:26%;top:40%;width:16%">${PIX.boulier}</div>`);
        await talk('s3_a', my);
        put(`<div class="sbub big pop" style="left:24%;top:16%">5 + 5 + 5 + 5 = 4 × 5</div>`);
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear}) => { clear(''); ville(put); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:10%;top:30%;width:13%">`); put(leonard('left:40%;top:52%;width:9%')); put(`<div class="actor" style="left:24%;top:40%;width:14%">${PIX.boulier}</div>`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'set', n:0}, {t:'rep', n:4, body:[{t:'add', n:5}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">9</span>`},
        {id:'q1_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">20</span>`},
        {id:'q1_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">5</span>`}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:7}, {t:'add', n:-5}, {t:'if', c:'low', then:[{t:'rep', n:2, body:[{t:'add', n:4}]}], els:[{t:'add', n:1}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">3</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">10</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">6</span>`}]},
  ],
  hub: {svg: machineSvg},
  d1: {
    A: {W:10, H:7, start:[0,0], goal:[9,6], long:['D','D','R','R','R','D','D','R','R','R','D','D','R','R','R'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'rep', nSlot:'b', body:[{t:'mv', d:'D'}]}, {t:'rep', nSlot:'c', body:[{t:'mv', d:'R'}]}]}],
        types:{b:'num', c:'num', a:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:10, H:4, start:[0,2], goal:[9,2], walls:['1,2','2,2','4,2','5,2','7,2','8,2'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}, {t:'slot', slot:'b4', type:'dir'}, {t:'slot', slot:'b5', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', b4:'dir', b5:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:9, goal:8, asts:[1,2,5], ms:240}, {len:9, goal:8, asts:[3,6,7], ms:240}, {len:9, goal:8, asts:[2,4,7], ms:240}],
    tpl: [{t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'slot', slot:'a2', type:'act'}]}]}],
    types: {c:'cond', a1:'act', a2:'act', n:'num'}, choices: {cond:['ast','rien','etoile'], act:['av','laser','nop'], num:[8,9,10,11,12,13]},
    items: [
      {q:'d2b_q1', prog:[{t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'add', n:-1}]}], fuel:2, opts:[{id:'o_v1', n:1},{id:'o_v7', n:7},{id:'o_v2', n:2}], correct:1, hints:['d2b_h1a', null, 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'rep', n:3, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], scene:{len:4, asts:[1]}, opts:[{id:'o_n3', n:3},{id:'o_n1', n:1},{id:'o_n2', n:2}], correct:2, hints:['d2b_h2a', 'd2b_h2c', null], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:2, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], fuel:4, scene:{len:4, asts:[2]}, opts:[{id:'o_v3', n:3},{id:'o_v2', n:2},{id:'o_v4', n:4}], correct:0, hints:[null, 'd2b_h3', 'd2b_h3'], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:3}, {t:'add', n:2}, {t:'rep', n:3, body:[{t:'add', n:5}]}], ans:20},
      {prog:[{t:'set', n:6}, {t:'rep', n:2, body:[{t:'add', n:4}, {t:'add', n:-1}]}], ans:12},
      {prog:[{t:'set', n:2}, {t:'rep', n:2, body:[{t:'rep', n:3, body:[{t:'add', n:3}]}, {t:'add', n:-2}]}], ans:16},
    ],
    B: {W:10, H:6, start:[9,5], goal:[0,0], stations:[[5,5],[2,2]], rocks:[[7,4],[4,3],[1,4],[3,1],[6,1]], fuel:5, maxp:20, startImg:'maison'},
  },
  d4: [
    {say:'d4_b1', W:{len:8, goal:7, asts:[2,5]}, prog:[{t:'set', n:1}, {t:'rep', n:2, body:[{t:'add', n:2}]}, {t:'rep', n:9, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[1,'body',0],
      fixes:[{patch:{n:3}}, {patch:{n:1}}, {patch:{n:-1}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:9, goal:8, asts:[2,4,6]}, prog:[{t:'rep', n:8, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], path:[0],
      fixes:[{patch:{n:11}}, {patch:{n:10}}, {patch:{n:12}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:8, goal:7, asts:[3,6]}, prog:[{t:'rep', n:9, body:[{t:'if', c:'rien', then:[{t:'laser'}], els:[{t:'av'}]}]}], path:[0,'body',0],
      fixes:[{patch:{c:'ast'}}, {patch:{c:'etoile'}}, {patch:{c:'low'}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[0,6], goal:[10,0], fuel:12, maxLines:5, maxBody:3, stations:[[6,4]], startImg:'maison', goalImg:'tour',
    asts:['0,3','1,4','3,6','5,6','2,2','4,1','6,0','8,4','9,3','10,4','7,5','3,0','9,0','0,1']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};

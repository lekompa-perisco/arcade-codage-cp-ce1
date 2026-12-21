/* KeyQuest 6 CM2 · Le pont qui s'écroule
   Programme : Debug · Tester — modifier, tester et valider un programme (tester jusqu'à ce qu'il marche).
   Fil de l'histoire CM2 (KQ 1 à 8) : « Le grand tour de France du Professeur ». Après le château d'eau (KQ5), il doit
   traverser une rivière : le vieux pont en bois s'écroule. L'ingénieure du village lui apprend la méthode des
   ingénieurs : une maquette à l'échelle, puis modifier, tester, valider. Variable : l'énergie du Professeur.
   Apparence : le Professeur (tête) sur l'herbe, trous du pont, planches, pommes, pont.
   Liens : maths (l'échelle), anglais (Bridge, build), monde (concevoir un objet : les ponts). */
({
  niveau: 'cm2', n: 6, moteur: 'cm',
  titre: "Le pont qui s'écroule",
  carte: {
    resume: ["Craaac ! Le vieux pont s'écroule sous les pieds du Professeur ! Comme les ingénieurs, apprends à modifier, tester et valider : lance chaque programme, trouve le bug, corrige-le, et relance jusqu'à ce que le pont tienne.",
             "Craaack! The old bridge collapses under the Professor's feet! Like engineers, learn to change, test and check: run each program, find the bug, fix it, and run it again until the bridge holds."],
    objectif: "Adopter la démarche de test : lancer un programme, observer ce qui ne va pas, modifier une seule ligne, relancer, jusqu'à valider ; avec des boucles, des conditions imbriquées et une variable.",
    notions: ["Tester un programme : lancer, observer, corriger, relancer", "Valider : le programme marche dans toutes les situations", "Une condition dans une autre condition", "Variable énergie : elle baisse à chaque pas, une pomme la fait remonter", "Le nombre exact de tours d'une boucle", "Concevoir un objet : les ponts, la maquette à l'échelle"],
    competences: ["Lancer un programme et décrire ce qui ne va pas", "Trouver la ligne qui a le bug et choisir la bonne correction", "Relancer pour valider une correction", "Compter les tours nécessaires (pas, planches, pauses)", "Gérer une réserve d'énergie sur un chemin", "Écrire un programme court avec des boucles, et le corriger après un essai raté"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Grâce à vous, le village a de l'eau. Notre tour de France continue : il faut traverser cette rivière. Heureusement, voici un vieux pont en bois.",
           "Hello, Kompanions! Thanks to you, the village has water. Our tour of France goes on: we need to cross this river. Luckily, here's an old wooden bridge."],
    s1_b: ["Allez, on traverse ! Un pas, deux pas… Craaac ! Le pont s'écroule ! Il y a des trous partout !",
           "Come on, let's cross! One step, two steps… Craaack! The bridge is collapsing! There are holes everywhere!"],
    s2_a: ["« Professeur ! Je suis l'ingénieure du village. Avant de construire un pont, on fabrique d'abord une maquette, beaucoup plus petite. Un centimètre sur la maquette, c'est un mètre en vrai : c'est l'échelle. »",
           "“Professor! I'm the village engineer. Before building a bridge, we first make a model, much smaller. One centimetre on the model is one metre in real life: that's the scale.”"],
    s2_b: ["« Ensuite, on teste la maquette. Si elle casse, on cherche pourquoi, on modifie, et on teste encore. Jusqu'à ce qu'elle tienne ! »",
           "“Then, we test the model. If it breaks, we look for why, we change it, and we test it again. Until it holds!”"],
    s3_a: ["Modifier, tester, valider : c'est exactement ce que font les programmeurs ! Un programme marche rarement du premier coup.",
           "Change, test, check: that's exactly what programmers do! A program rarely works the first time."],
    s3_b: ["Kompagnon, on lance, on regarde ce qui ne va pas, on corrige une ligne, et on relance. Quatre défis pour réparer le pont. C'est parti !",
           "Kompanion, we run it, we look at what's wrong, we fix one line, and we run it again. Four challenges to repair the bridge. Let's go!",
           "L'histoire (dessin animé)", "Scène 3 · la méthode des ingénieurs"],
    // Les devinettes
    q1_q: ["Première question : voici le programme d'une arche du pont, avec une boucle dans une boucle. Quel chemin fait le Professeur ?",
           "First question: here's the program for one arch of the bridge, with a loop inside a loop. Which path does the Professor take?"],
    q1_oa: ["Monter, droite, droite, descendre, une seule fois ?", "Up, right, right, down, just once?"],
    q1_ob: ["Monter, droite, descendre, puis encore droite, droite ?", "Up, right, down, then right, right again?"],
    q1_oc: ["Deux arches : monter, droite, droite, descendre, deux fois ?", "Two arches: up, right, right, down, twice?"],
    q1_ha: ["La grande boucle dit : répète deux fois. Tout son contenu se fait deux fois !", "The big loop says: repeat twice. Everything inside it happens twice!"],
    q1_hb: ["La petite boucle droite fait ses deux pas d'abord, puis on descend. Et la grande boucle recommence tout.", "The little right loop takes its two steps first, then we go down. And the big loop starts it all again."],
    q1_good: ["Bravo ! Monter, deux pas à droite, descendre : une arche. Et la grande boucle en fait deux !", "Well done! Up, two steps right, down: one arch. And the big loop makes two of them!"],
    q2_q: ["Deuxième question : on teste ce programme. Que vaut énergie à la fin ?", "Second question: we test this program. What is energy at the end?"],
    q2_oa: ["Huit ?", "Eight?"],
    q2_ob: ["Deux ?", "Two?"],
    q2_oc: ["Six ?", "Six?"],
    q2_ha: ["Suis bien la boucle : à chaque tour, la condition est vérifiée de nouveau !", "Follow the loop carefully: on each turn, the condition is checked again!"],
    q2_hb: ["Tour un : deux est plus petit que trois, on ajoute six, ça fait huit. Tour deux : huit, est-ce plus petit que trois ?", "Turn one: two is smaller than three, so we add six, that makes eight. Turn two: is eight smaller than three?"],
    q2_good: ["Exactement ! Tour un : deux, c'est bas, on ajoute six : huit. Tour deux : huit n'est pas bas, on enlève deux : six !", "Exactly! Turn one: two is low, so we add six: eight. Turn two: eight isn't low, so we take away two: six!"],
    // Les 3 outils
    def_1: ["Un bon ingénieur a de bons outils. Voici les trois nôtres.", "A good engineer has good tools. Here are our three."],
    def_2: ["La boucle répète : une arche, puis une autre, puis une autre.", "The loop repeats: one arch, then another, then another."],
    def_3: ["La condition choisit : si un trou est devant, alors on pose une planche, sinon on avance.", "The condition chooses: if there's a hole ahead, then we lay a plank, else we move forward."],
    def_4: ["Et la variable énergie garde l'énergie du Professeur. Et surtout : on teste, on corrige, on relance ! Allez, Kompagnon, au travail !", "And the energy variable keeps the Professor's energy. And above all: we test, we fix, we run it again! Come on, Kompanion, let's get to work!"],
    // L'écran des défis
    hub_0: ["Le pont a perdu quatre grandes planches. Appuie sur le bouton vert pour le premier défi !", "The bridge has lost four big planks. Press the green button for the first challenge!"],
    hub_1: ["Première planche posée ! Au tour des conditions.", "First plank laid! Now for conditions."],
    hub_2: ["Deux planches posées ! Au tour des variables.", "Two planks laid! Now for variables."],
    hub_3: ["Trois planches posées ! Le grand défi : tester et corriger.", "Three planks laid! The big challenge: testing and fixing."],
    hub_done: ["Le pont est réparé ! Appuie sur le bouton pour la grande traversée.", "The bridge is repaired! Press the button for the big crossing."],
    ok_1: ["Bravo ! La planche des boucles est posée.", "Well done! The loops plank is laid."],
    ok_2: ["Bravo ! La planche des conditions est posée.", "Well done! The conditions plank is laid."],
    ok_3: ["Bravo ! La planche des variables est posée.", "Well done! The variables plank is laid."],
    ok_4: ["Bravo ! Testé, corrigé, validé : le pont tient bon !", "Well done! Tested, fixed, checked: the bridge holds firm!"],
    // Défi 1
    d1_intro: ["Défi numéro un : les boucles. La maquette du pont a trois arches. Le programme fait dix-huit déplacements : beaucoup trop long !",
               "Challenge number one: loops. The bridge model has three arches. The program makes eighteen moves: far too long!"],
    d1_ruleA: ["Une arche, c'est : monter, aller à droite, descendre. Remplis les trois petites boucles, puis combien d'arches. Ensuite, teste !",
               "An arch is: go up, go right, go down. Fill in the three little loops, then how many arches. Then, test it!"],
    d1_badA: ["Raté ! Ce n'est pas grave : c'est un test. Regarde une seule arche dans le programme trop long, compte ses pas, et corrige.", "Oops! That's OK: it's a test. Look at just one arch in the long program, count its steps, and fix it."],
    d1_goodA: ["Pile poil ! Dix-huit déplacements en quatre lignes !", "Spot on! Eighteen moves in four lines!"],
    d1_introB: ["Deuxième partie : le Professeur doit traverser le vieux pont. Il est plein de trous, et il faut sauter par-dessus !", "Part two: the Professor has to cross the old bridge. It's full of holes, and he has to jump over them!"],
    d1_ruleB: ["Un saut, c'est cinq flèches. Choisis-les dans le bon ordre, puis le nombre de sauts. Attention : sous le pont, il y a la rivière !", "A jump is five arrows. Choose them in the right order, then the number of jumps. Careful: under the bridge, there's the river!"],
    d1_badB: ["Raté ! Teste encore : regarde un seul saut, du début jusqu'au trou suivant. Quelles cinq flèches ?", "Oops! Test again: look at just one jump, from the start to the next hole. Which five arrows?"],
    d1_wall: ["Plouf ! Le Professeur est tombé dans un trou. Change les flèches de ta boucle, et relance.", "Splash! The Professor fell into a hole. Change the arrows in your loop, and run it again."],
    d1_goodB: ["Génial ! Cinq flèches répétées trois fois : quinze déplacements en une seule boucle !", "Brilliant! Five arrows repeated three times: fifteen moves in a single loop!"],
    // Défi 2
    d2_intro: ["Défi numéro deux : les conditions. Le Professeur part avec quatre d'énergie, et chaque pas lui en coûte un. Sur le pont, il y a des trous.",
               "Challenge number two: conditions. The Professor sets off with four energy, and each step costs him one. On the bridge, there are holes."],
    d2_rule: ["Si un trou est devant, que faut-il faire ? Sinon, si l'énergie est basse, on mange une pomme. Sinon, on avance. Complète, choisis le nombre de tours, et teste dans les trois ponts !",
              "If there's a hole ahead, what should he do? Else, if energy is low, he eats an apple. Else, he moves forward. Complete it, choose the number of turns, and test it on all three bridges!"],
    d2_boom: ["Plouf ! Le Professeur est tombé dans un trou. Quand un trou est devant, que doit-il faire ?", "Splash! The Professor fell into a hole. When there's a hole ahead, what should he do?"],
    d2_stuck: ["Sur un des ponts, ça ne marche pas. Observe bien : où s'est-il arrêté ? Puis corrige : chaque pas, chaque planche et chaque pomme comptent pour un tour.",
               "On one of the bridges, it doesn't work. Look carefully: where did he stop? Then fix it: each step, each plank and each apple counts as one turn."],
    d2_goodA: ["Pile poil ! Neuf pas, trois planches et deux pommes : il fallait quatorze tours. Testé dans les trois ponts : validé !", "Spot on! Nine steps, three planks and two apples: it needed fourteen turns. Tested on all three bridges: checked!"],
    d2_introB: ["Maintenant, c'est toi le robot ! Avant de lancer, prévois ce que va faire le programme.", "Now you're the robot! Before running it, predict what the program will do."],
    d2b_q1: ["Un trou est juste devant. Que fait le Professeur ?", "There's a hole right in front. What does the Professor do?"],
    d2b_h1b: ["La condition demande : rien devant ? Ici, il y a un trou. Alors la condition est fausse !", "The condition asks: nothing ahead? Here, there's a hole. So the condition is false!"],
    d2b_h1c: ["Il y a un sinon : quand la condition est fausse, le Professeur fait ce qui est écrit après sinon.", "There's an else: when the condition is false, the Professor does what's written after else."],
    d2b_g1: ["Oui ! Rien devant, c'est faux : le Professeur fait le sinon. Il pose une planche !", "Yes! Nothing ahead is false: the Professor does the else. He lays a plank!"],
    d2b_q2: ["L'énergie vaut cinq, et la boucle fait deux tours. Que vaut énergie à la fin ?", "Energy is five, and the loop makes two turns. What is energy at the end?"],
    d2b_h2a: ["Tour un : cinq n'est pas bas, il avance et enlève deux. Il reste trois. Tour deux : trois, est-ce plus petit que trois ?", "Turn one: five isn't low, so he moves forward and takes away two. Three is left. Turn two: is three smaller than three?"],
    d2b_h2c: ["Attention, la boucle fait deux tours, pas un seul !", "Careful, the loop makes two turns, not just one!"],
    d2b_g2: ["Bravo ! Trois n'est pas plus petit que trois : il avance encore. Cinq moins deux, moins deux : un !", "Well done! Three is not smaller than three: he moves forward again. Five minus two, minus two: one!"],
    d2b_q3: ["Un trou est à deux cases, et la boucle fait quatre tours. Combien de fois le Professeur avance-t-il ?", "There's a hole two squares away, and the loop makes four turns. How many times does the Professor move forward?"],
    d2b_h3: ["Suis-le tour par tour. Tour un : rien devant, il avance. Tour deux : qu'y a-t-il devant, maintenant ?", "Follow him turn by turn. Turn one: nothing ahead, he moves forward. Turn two: what's ahead now?"],
    d2b_g3: ["Exactement ! Il avance, il pose une planche, puis il avance deux fois. Trois fois !", "Exactly! He moves forward, he lays a plank, then he moves forward twice. Three times!"],
    o_v1: ["Un", "One", "Défi 2 · Le capteur (conditions)", "o_v1"],
    o_n3: ["Trois fois", "Three times", "Défi 2 · Le capteur (conditions)", "o_n3"],
    o_n4: ["Quatre fois", "Four times", "Défi 2 · Le capteur (conditions)", "o_n4"],
    o_laser: ["Poser une planche", "Lay a plank"],
    o_station: ["Manger une pomme", "Eat an apple"],
    o_av: ["Avancer", "Move forward"],
    // Défi 3
    d3_intro: ["Défi numéro trois : les variables. Avant de lancer chaque programme, prévois la valeur de la boîte énergie.", "Challenge number three: variables. Before running each program, predict the value of the energy box."],
    d3_rule: ["Mettre remplace le nombre, ajouter le change. Suis la boucle tour par tour. Que vaut énergie à la fin ?", "Set replaces the number, add changes it. Follow the loop turn by turn. What is energy at the end?"],
    d3_q2: ["Deuxième programme : attention, la condition est vérifiée à chaque tour. Que vaut énergie à la fin ?", "Second program: careful, the condition is checked on every turn. What is energy at the end?"],
    d3_q3: ["Dernier programme : une boucle dans une boucle, et une condition. Que vaut énergie à la fin ?", "Last program: a loop inside a loop, and a condition. What is energy at the end?"],
    d3_hint: ["Presque ! Suis le programme ligne par ligne avec moi, et regarde la boîte énergie.", "Almost! Follow the program line by line with me, and watch the energy box."],
    d3_introB: ["Maintenant, rejoins le pont de l'autre côté de la rivière. Tu as cinq d'énergie, et chaque case en coûte une.", "Now, get to the bridge on the other side of the river. You have five energy, and each square costs one."],
    d3_ruleB: ["Deux pommiers ajoutent cinq chacun, et des trous bloquent certaines cases. Prévois ton chemin, puis teste-le.", "Two apple trees add five each, and holes block some squares. Plan your path, then test it."],
    d3_panne: ["Le Professeur est épuisé ! L'énergie est tombée à zéro. Il faut passer par les deux pommiers.", "The Professor is worn out! Energy dropped to zero. You need to go through both apple trees."],
    d3_out: ["Oups ! Le Professeur est sorti de la carte. Change tes flèches.", "Oops! The Professor went off the map. Change your arrows."],
    d3_ast: ["Attention ! Un trou bloque le chemin. Contourne-le !", "Careful! A hole is blocking the way. Go around it!"],
    d3_miss: ["Le Professeur ne s'est pas arrêté sur le pont. Corrige ton programme, et teste encore.", "The Professor didn't stop on the bridge. Fix your program, and test it again."],
    d3_goodB: ["Pile poil ! Testé, et validé du premier coup… ou presque !", "Spot on! Tested, and checked on the first try… or nearly!"],
    // Défi 4 (le défi central de cette KeyQuest)
    d4_intro: ["Le grand défi : trois programmes du pont ont un bug. Pour chacun : lance-le, observe ce qui ne va pas, touche la ligne qui a le bug, corrige-la, puis relance pour valider.",
               "The big challenge: three bridge programs have a bug. For each one: run it, see what goes wrong, tap the line with the bug, fix it, then run it again to check."],
    d4_b1: ["Programme numéro un : le Professeur doit traverser en posant des planches, et en mangeant quand il est fatigué. Lance le test !", "Program number one: the Professor must cross by laying planks, and eating when he's tired. Run the test!"],
    d4_b2: ["Programme numéro deux : le Professeur doit poser une planche quand un trou est devant. Lance le test, et regarde bien !", "Program number two: the Professor must lay a plank when there's a hole ahead. Run the test, and watch carefully!"],
    d4_b3: ["Programme numéro trois : tout a l'air juste… Lance le test, et surveille la boîte énergie.", "Program number three: everything looks right… Run the test, and keep an eye on the energy box."],
    d4_ok1: ["Pile poil ! Neuf pas, deux planches et deux pommes : treize tours. Validé !", "Spot on! Nine steps, two planks and two apples: thirteen turns. Checked!"],
    d4_ok2: ["Bravo ! Si un trou est devant, alors une planche. Sinon, on avance. Validé !", "Well done! If there's a hole ahead, then a plank. Else, we move forward. Checked!"],
    d4_ok3: ["Génial ! Avec trois d'énergie au départ, il y a juste deux pommes à manger, et le compte de tours est bon. Validé !", "Brilliant! With three energy at the start, there are just two apples to eat, and the number of turns is right. Checked!"],
    d4_short: ["Le Professeur s'est arrêté avant le bout du pont. Quelle ligne a le bug ? Touche-la.", "The Professor stopped before the end of the bridge. Which line has the bug? Tap it."],
    d4_far: ["Le Professeur a dépassé le bout du pont ! Quelle ligne a le bug ? Touche-la.", "The Professor went past the end of the bridge! Which line has the bug? Tap it."],
    d4_boom: ["Plouf ! Le Professeur est tombé dans un trou. Quelle ligne a le bug ? Touche-la.", "Splash! The Professor fell into a hole. Which line has the bug? Tap it."],
    d4_stuck: ["Le Professeur pose des planches dans le vide, et n'avance jamais !", "The Professor keeps laying planks over nothing, and never moves forward!"],
    d4_panne: ["Le Professeur est épuisé ! L'énergie est tombée à zéro avant le bout du pont. Quelle ligne a le bug ? Touche-la.", "The Professor is worn out! Energy dropped to zero before the end of the bridge. Which line has the bug? Tap it."],
    d4_fix: ["Bien vu, le bug est ici ! Choisis la bonne correction : je relance le test tout de suite.", "Well spotted, the bug is here! Choose the right fix: I'll run the test again straight away."],
    d4_badfix: ["Le test dit non : ça ne marche toujours pas. Choisis une autre correction.", "The test says no: it still doesn't work. Choose another fix."],
    // Le défi final
    t_1: ["Le pont est réparé ! Dernière mission : traverser la rivière jusqu'au nouveau pont. Mais des trous sont cachés sous les feuilles.",
          "The bridge is repaired! Last mission: cross the river to the new bridge. But some holes are hidden under the leaves."],
    t_2: ["Allume le détecteur pour voir les trous cachés !", "Switch on the detector to see the hidden holes!"],
    t_radar: ["Bip… bip… bip… Le détecteur cherche les trous…", "Beep… beep… beep… The detector is looking for holes…"],
    t_code: ["Voilà les trous ! Écris le programme jusqu'au pont. Cinq lignes maximum, et treize d'énergie : passe par le pommier ! Et si ça rate : corrige, et relance.",
             "There are the holes! Write the program to get to the bridge. Five lines maximum, and thirteen energy: go through the apple tree! And if it fails: fix it, and run it again."],
    t_full: ["Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.", "Five lines is the maximum! Use loops to write it shorter."],
    t_out: ["Oups ! Le Professeur est sorti de la carte. Corrige ton programme.", "Oops! The Professor went off the map. Fix your program."],
    t_ast: ["Bip bip bip ! Le détecteur a vu un trou juste devant : le Professeur s'arrête net. Modifie ton programme, et teste encore !", "Beep beep beep! The detector saw a hole right in front: the Professor stops dead. Change your program, and test it again!"],
    t_panne: ["Le Professeur est épuisé ! L'énergie est tombée à zéro. As-tu mangé au pommier ?", "The Professor is worn out! Energy dropped to zero. Did you eat at the apple tree?"],
    t_miss: ["Le Professeur s'est arrêté, mais pas sur le pont. Corrige ton programme, et relance.", "The Professor stopped, but not on the bridge. Fix your program, and run it again."],
    t_win: ["Pile poil ! Le Professeur est sur le nouveau pont. Validé !", "Spot on! The Professor is on the new bridge. Checked!"],
    t_final: ["Écoute, Kompagnon : l'ingénieure applaudit ! Le nouveau pont tient bon. Tu as travaillé comme un vrai ingénieur : modifier, tester, valider !",
              "Listen, Kompanion: the engineer is clapping! The new bridge holds firm. You worked like a real engineer: change, test, check!"],
    end_p: ["Bravo, Kompagnon ! Tu sais tester et corriger un programme jusqu'à ce qu'il marche !", "Well done, Kompanion! You know how to test and fix a program until it works!"],
    // Écran : les blocs de code
    ui_c_var: ["énergie", "energy"],
    ui_c_low: ["énergie < 3", "energy < 3"],
    ui_c_laser: ["poser une planche", "lay a plank"],
    ui_c_ast: ["trou devant", "hole ahead"],
    ui_c_station: ["manger une pomme", "eat an apple"],
    ui_c_etoile: ["oiseau devant", "bird ahead"],
    // Écran
    ui_pts: ["KodXP", "KodXP"],
    ui_title: ["Le pont\nqui s'écroule", "The collapsing\nbridge"],
    ui_i_msg: ["L'INGÉNIEURE DU VILLAGE", "THE VILLAGE ENGINEER"],
    ui_i_prog: ["MODIFIER · TESTER · VALIDER", "CHANGE · TEST · CHECK"],
    ui_i_echelle: ["MAQUETTE · ÉCHELLE 1 CM = 1 M", "MODEL · SCALE 1 CM = 1 M", "Écran · l'histoire", "Étiquette maquette"],
    ui_q_h1: ["L'ARCHE DU PONT (1/2)", "THE BRIDGE ARCH (1/2)"],
    ui_q_h2: ["LE TEST DE L'ÉNERGIE (2/2)", "THE ENERGY TEST (2/2)"],
    ui_tools_h: ["LES 3 OUTILS DE L'INGÉNIEUR", "THE ENGINEER'S 3 TOOLS"],
    ui_t1_d: ["**Répéter** un groupe d'instructions, même une autre boucle.", "**Repeat** a group of instructions, even another loop."],
    ui_tools_btn: ["Réparer le pont", "Repair the bridge"],
    ui_hub_h: ["LE PONT À RÉPARER", "THE BRIDGE TO REPAIR"],
    ui_hub_note: ["Chaque défi réussi pose une planche.", "Each challenge you pass lays a plank."],
    ui_lv1: ["Boucles", "Loops"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Variables", "Variables"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Les boucles", "Challenge 1 · Loops"],
    ui_d1_s: ["Les arches, puis les sauts", "The arches, then the jumps"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Trous, pommes et tours", "Holes, apples and turns"],
    ui_d3_t: ["Défi 3 · Les variables", "Challenge 3 · Variables"],
    ui_d3_s: ["Prévoir l'énergie", "Predict the energy"],
    ui_d4_t: ["Défi 4 · Tester et corriger", "Challenge 4 · Test and fix"],
    ui_d4_s: ["Lancer, corriger, relancer", "Run, fix, run again"],
    ui_done_btn: ["La grande traversée", "The big crossing"],
    ui_d1_h: ["DÉFI 1 · LES ARCHES", "CHALLENGE 1 · THE ARCHES"],
    ui_d1_long: ["Le programme trop long (18 déplacements)", "The program that's too long (18 moves)"],
    ui_d1_loops: ["Ton programme avec une boucle dans une boucle", "Your program with a loop inside a loop"],
    ui_d1_hB: ["DÉFI 1 · LES TROUS DU PONT", "CHALLENGE 1 · THE HOLES IN THE BRIDGE"],
    ui_d2_h: ["DÉFI 2 · LES CONDITIONS", "CHALLENGE 2 · CONDITIONS"],
    ui_d2_prog: ["Le programme (testé sur les 3 ponts)", "The program (tested on the 3 bridges)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI LE ROBOT", "CHALLENGE 2 · YOU'RE THE ROBOT"],
    ui_d3_h: ["DÉFI 3 · LES VARIABLES", "CHALLENGE 3 · VARIABLES"],
    ui_d3_q: ["Que vaut énergie à la fin ?", "What is energy at the end?"],
    ui_d3_hB: ["DÉFI 3 · VERS LE PONT", "CHALLENGE 3 · TO THE BRIDGE"],
    ui_d3_rules: ["Les règles du Professeur", "The Professor's rules"],
    ui_d3_r1: ["à chaque case : ajouter -1 à énergie", "on each square: add -1 to energy"],
    ui_d3_r2: ["si le Professeur est sur un pommier : ajouter 5 à énergie (une fois par pommier)", "if the Professor is on an apple tree: add 5 to energy (once per apple tree)"],
    ui_d3_r3: ["si énergie = 0 : le Professeur est épuisé !", "if energy = 0: the Professor is worn out!"],
    ui_d4_h: ["DÉFI 4 · TESTER ET CORRIGER", "CHALLENGE 4 · TEST AND FIX"],
    ui_d4_run: ["Tester", "Test"],
    ui_s4_h: ["LA GRANDE TRAVERSÉE", "THE BIG CROSSING"],
    ui_s4_radar: ["Allumer le détecteur", "Switch on the detector"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_s4_run: ["Tester", "Test"],
    ui_b_q1: ["Question 1 : l'arche", "Question 1: the arch"],
    ui_b_q2: ["Question 2 : l'énergie", "Question 2: energy"],
    ui_b_d1: ["Défi 1 : les boucles", "Challenge 1: loops"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : les variables", "Challenge 3: variables"],
    ui_b_d4: ["Défi 4 : tester et corriger", "Challenge 4: test and fix"],
    ui_b_trip: ["La grande traversée", "The big crossing"],
    ui_b_tries: ["Essais pour la traversée", "Tries for the crossing"],
    ui_pl_ceinture: ["Les trous", "The holes"],
    ui_pl_jupiter: ["Le pont", "The bridge"],
  },
})
/* @@CODE */
/* icônes pixel de la KeyQuest */
PIX.trou = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="2" width="16" height="12" fill="#a8743a" stroke="#120a2e" stroke-width="1"/><path d="M4 4h7l2 3-1 4-3 2H5l-2-3 1-3z" fill="#2a6fd6" stroke="#120a2e" stroke-width="1"/><path d="M5 8h2M8 10h3" stroke="#bfe6ff" stroke-width="1"/></svg>`;
PIX.planche = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="5" width="14" height="6" fill="#d8a060" stroke="#120a2e" stroke-width="1"/><path d="M2 7h5M9 9h5" stroke="#8a5420" stroke-width="1"/><rect x="2.5" y="6.5" width="1" height="1" fill="#120a2e"/><rect x="12.5" y="8.5" width="1" height="1" fill="#120a2e"/></svg>`;
PIX.pomme = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 5h3l1 1 1-1h3l2 2v4l-2 3H4l-2-3V7z" fill="#ff5a4a" stroke="#120a2e" stroke-width="1"/><path d="M8 2v4" stroke="#6a4a2a" stroke-width="1.5"/><path d="M9 3h3v2h-3z" fill="#5fd35a"/><rect x="4" y="7" width="2" height="2" fill="#ffb0a8"/><text x="8" y="13" font-size="4" font-family="monospace" text-anchor="middle" fill="#fff">+5</text></svg>`;
PIX.pont = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="11" width="16" height="5" fill="#2a6fd6"/><path d="M0 6h16v2H0z" fill="#d8a060" stroke="#120a2e" stroke-width="1"/><path d="M1 8v6M15 8v6M2 14c0-4 4-6 6-6s6 2 6 6" stroke="#8a8aa8" stroke-width="1.6" fill="none"/><path d="M1 3v3M8 3v3M15 3v3M1 3h14" stroke="#ff5a4a" stroke-width="1"/></svg>`;
PIX.rive = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="7" y="9" width="2" height="6" fill="#8a5420" stroke="#120a2e" stroke-width="1"/><path d="M8 1l4 3 1 4-2 2H5L3 8l1-4z" fill="#2e9a36" stroke="#120a2e" stroke-width="1"/><rect x="5" y="4" width="2" height="2" fill="#5fd35a"/></svg>`;

/* le pont de l'écran des défis : 4 planches à poser */
function pontSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <rect x="0" y="150" width="170" height="80" fill="#2a6fd6"/>
    <path d="M6 168h40M90 190h50M30 210h60" stroke="#bfe6ff" stroke-width="4"/>
    <g stroke="#120a2e" stroke-width="3">
      <rect x="6" y="96" width="14" height="120" fill="#8a8aa8"/><rect x="150" y="96" width="14" height="120" fill="#8a8aa8"/>
      <rect x="20" y="96" width="32" height="20" fill="${C(0)}"/><rect x="52" y="96" width="33" height="20" fill="${C(1)}"/>
      <rect x="85" y="96" width="33" height="20" fill="${C(2)}"/><rect x="118" y="96" width="32" height="20" fill="${C(3)}"/>
    </g>
    <path d="M6 70h158M13 70v26M57 70v26M113 70v26M157 70v26" stroke="#ff5a4a" stroke-width="4"/>
    ${done >= 4 ? '<text x="85" y="50" font-family="Press Start 2P, monospace" font-size="9" fill="#2e9a36" text-anchor="middle">' + (LANG === 'en' ? 'CHECKED!' : 'VALIDÉ !') + '</text>' : ''}`);
}
/* décor : le ciel, l'herbe, la rivière et le pont (avec ou sans trous) */
const riviere = (put, ground, trous) => {
  put(`<div class="actor" style="left:0;top:0;width:100%;height:100%;background:#7ec8ff"></div>`);
  put(ground('#4f8a3a', '#6aa84a'));
  put(`<div class="actor" style="left:0;top:72%;width:100%;height:16%;background:#2a6fd6;box-shadow:inset 0 4px 0 #7ff7ff"></div>`);
  put(`<div class="actor" style="left:14%;top:60%;width:72%;height:7%;background:#d8a060;border:3px solid #120a2e"></div>`);
  [20, 50, 80].forEach(x => put(`<div class="actor" style="left:${x}%;top:66%;width:2%;height:20%;background:#8a5420;border:2px solid #120a2e"></div>`));
  (trous || []).forEach(x => put(`<div class="actor pop" style="left:${x}%;top:60%;width:7%;height:7%;background:#2a6fd6;border:3px solid #120a2e"></div>`));
  [[4,40],[90,38]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:7%">${PIX.rive}</span>`));
};
const CFG = {
  skin: {sprite:'tete', obstacle:'trou', laneStart:'rive', laneGoal:'pont', cell:'grass', laser:'planche', station:'pomme', goal1:'pont', goal3:'pont'},
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear(''); riviere(put, ground);
        const p = put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:2%;top:26%;width:13%">`);
        await talk('s1_a', my);
        p.classList.remove('bob'); p.style.left = '30%'; beep(500, 100); await wait(1100, my);
        put(`<div class="sbub big pop" style="left:46%;top:14%">CRAAAC !</div>`);
        riviere(put, ground, [30, 44, 62]); put(`<img class="actor shake" src="${A.profPixel}" alt="" style="left:30%;top:26%;width:13%">`); buzz();
        await talk('s1_b', my);
      },
      async my => {
        clear(''); riviere(put, ground, [30, 44, 62]);
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:2%;top:26%;width:13%">`);
        put(`<img class="actor" src="${A.tete}" alt="L'ingénieure du village" style="left:84%;top:40%;width:8%;filter:hue-rotate(250deg)">`);
        const box = put(`<div class="screenbox pop" style="left:22%;top:4%;width:56%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_echelle')}</div>
          <div style="width:60%;padding:4% 0">${PIX.pont}</div></div>`);
        beep(900, 80);
        await talk('s2_a', my);
        box.classList.add('shake'); buzz(); await wait(700, my); box.classList.remove('shake'); beep(700, 80);
        await talk('s2_b', my);
      },
      async my => {
        clear('sky lab');
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:4%;top:8%;width:12%">`);
        const box = put(`<div class="screenbox pop" style="left:24%;top:8%;width:66%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_prog')}</div>
          <div class="st" style="font-family:var(--f-pixel);font-size:clamp(14px,2.6vw,30px);color:var(--muted);padding:4% 0">✗ ✗ ✓</div></div>`);
        await talk('s3_a', my);
        const st = $('.st', box); st.style.color = 'var(--yellow)'; beep(800, 80);
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear(''); riviere(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:44%;top:24%;width:13%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:2, hints:['q1_ha', 'q1_hb', null], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'rep', n:2, body:[{t:'mv', d:'U'}, {t:'rep', n:2, body:[{t:'mv', d:'R'}]}, {t:'mv', d:'D'}]}])); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:() => miniBoard(5, 3, {start:[0,2], path:['U','R','R','D'], who:A.tete, grass:true})},
        {id:'q1_ob', pic:() => miniBoard(5, 3, {start:[0,2], path:['U','R','D','R','R'], who:A.tete, grass:true})},
        {id:'q1_oc', pic:() => miniBoard(5, 3, {start:[0,2], path:['U','R','R','D','U','R','R','D'], who:A.tete, grass:true})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:2, hints:['q2_hb', 'q2_ha', null], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:2}, {t:'rep', n:2, body:[{t:'if', c:'low', then:[{t:'add', n:6}], els:[{t:'add', n:-2}]}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">8</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">2</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">6</span>`}]},
  ],
  hub: {svg: pontSvg},
  d1: {
    A: {W:7, H:4, start:[0,3], goal:[6,3], long:['U','U','R','R','D','D','U','U','R','R','D','D','U','U','R','R','D','D'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'rep', nSlot:'b', body:[{t:'mv', d:'U'}]}, {t:'rep', nSlot:'c', body:[{t:'mv', d:'R'}]}, {t:'rep', nSlot:'d', body:[{t:'mv', d:'D'}]}]}],
        types:{b:'num', c:'num', d:'num', a:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:10, H:3, start:[0,1], goal:[9,1], walls:['2,1','5,1','8,1','2,2','5,2','8,2'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}, {t:'slot', slot:'b4', type:'dir'}, {t:'slot', slot:'b5', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', b4:'dir', b5:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:10, goal:9, asts:[2,5,7], ms:200, goalImg:'pont'}, {len:10, goal:9, asts:[1,4,8], ms:200, goalImg:'pont'}, {len:10, goal:9, asts:[3,6,7], ms:200, goalImg:'pont'}],
    tpl: [{t:'set', n:4}, {t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c1', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'if', cSlot:'c2', then:[{t:'station'}, {t:'add', n:4}], els:[{t:'av'}, {t:'add', n:-1}]}]}]}],
    types: {c1:'cond', a1:'act', c2:'cond', n:'num'}, choices: {cond:['ast','low','rien'], act:['av','laser','nop'], num:[12,13,14,15,16]},
    items: [
      {q:'d2b_q1', prog:[{t:'if', c:'rien', then:[{t:'av'}], els:[{t:'laser'}]}], scene:{len:3, asts:[1]}, opts:[{id:'o_laser', pic:'laser'},{id:'o_av', pic:'av'},{id:'o_rien', pic:'rien'}], correct:0, hints:[null, 'd2b_h1b', 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'rep', n:2, body:[{t:'if', c:'low', then:[{t:'station'}, {t:'add', n:4}], els:[{t:'av'}, {t:'add', n:-2}]}]}], fuel:5, scene:{len:4, asts:[]}, opts:[{id:'o_v3', n:3},{id:'o_v1', n:1},{id:'o_v5', n:5}], correct:1, hints:['d2b_h2a', null, 'd2b_h2c'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:4, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], scene:{len:5, asts:[2]}, opts:[{id:'o_n2', n:2},{id:'o_n3', n:3},{id:'o_n4', n:4}], correct:1, hints:['d2b_h3', null, 'd2b_h3'], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:12}, {t:'rep', n:3, body:[{t:'add', n:-3}, {t:'add', n:1}]}], ans:6},
      {prog:[{t:'set', n:2}, {t:'rep', n:3, body:[{t:'if', c:'low', then:[{t:'add', n:6}], els:[{t:'add', n:-4}]}]}], ans:0},
      {prog:[{t:'set', n:8}, {t:'rep', n:2, body:[{t:'rep', n:2, body:[{t:'add', n:-3}]}, {t:'if', c:'low', then:[{t:'add', n:7}]}]}], ans:3},
    ],
    B: {W:10, H:6, start:[0,0], goal:[9,5], stations:[[4,0],[6,4]], rocks:[[2,1],[3,1],[5,1],[5,2],[7,3],[8,4],[4,4],[6,5]], fuel:5, maxp:20, startImg:'rive'},
  },
  d4: [
    {say:'d4_b1', W:{len:10, goal:9, asts:[3,7], goalImg:'pont'}, prog:[{t:'set', n:3}, {t:'rep', n:11, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'if', c:'low', then:[{t:'station'}, {t:'add', n:4}], els:[{t:'av'}, {t:'add', n:-1}]}]}]}], path:[1],
      fixes:[{patch:{n:13}}, {patch:{n:12}}, {patch:{n:10}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:10, goal:9, asts:[2,6], goalImg:'pont'}, prog:[{t:'set', n:9}, {t:'rep', n:11, body:[{t:'if', c:'rien', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[1,'body',0],
      fixes:[{patch:{c:'ast'}}, {patch:{c:'low'}}, {patch:{c:'etoile'}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:10, goal:9, asts:[4,8], goalImg:'pont'}, prog:[{t:'set', n:1}, {t:'rep', n:13, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'if', c:'low', then:[{t:'station'}, {t:'add', n:4}], els:[{t:'av'}, {t:'add', n:-1}]}]}]}], path:[0],
      fixes:[{patch:{n:3}}, {patch:{n:2}}, {patch:{n:0}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[0,0], goal:[10,6], fuel:13, maxLines:5, maxBody:3, stations:[[5,3]], startImg:'rive', goalImg:'pont',
    asts:['2,0','1,2','3,1','4,3','5,2','6,4','7,3','8,5','9,4','2,5','10,4','6,1','4,6','8,1']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};

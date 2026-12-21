/* KeyQuest 5 CM2 · Le château d'eau
   Programme : Événements · Variables — une simulation : le niveau d'eau monte et baisse (simuler une réserve d'eau).
   Fil de l'histoire CM2 (KQ 1 à 8) : « Le grand tour de France du Professeur ». Après les fleuves (KQ4), il continue
   à pied : un village dont le château d'eau se vide. Variable : le niveau d'eau ; condition « niveau d'eau < 3 » : remplir.
   Apparence : le Professeur (tête) sur l'herbe, fuites, tuyaux, pompes, château d'eau.
   Liens : maths (contenances), anglais (Water, weather), monde (l'eau, une ressource à partager). */
({
  niveau: 'cm2', n: 5, moteur: 'cm',
  titre: "Le château d'eau",
  carte: {
    resume: ["Le château d'eau d'un village est presque vide ! Avec le Professeur, programme une simulation : une variable niveau d'eau qui monte et qui baisse, et une condition pour remplir quand c'est trop bas.",
             "A village water tower is almost empty! With the Professor, program a simulation: a water level variable that goes up and down, and a condition to fill up when it gets too low."],
    objectif: "Simuler une réserve d'eau avec une variable (le niveau d'eau monte et baisse) et une condition « si le niveau est bas, alors remplir », dans des boucles.",
    notions: ["Une simulation : un programme qui imite une situation réelle", "Variable niveau d'eau : mettre, ajouter, enlever", "Condition sur une variable : si niveau d'eau < 3 alors remplir", "Une condition dans une autre condition (sinon si…)", "Compter les tours d'une boucle", "L'eau, une ressource à partager : le château d'eau"],
    competences: ["Suivre la valeur d'une variable qui monte et qui baisse dans une boucle", "Utiliser une condition sur une variable pour déclencher une action", "Compter les tours nécessaires (déplacements, réparations, remplissages)", "Gérer une réserve avec des pompes sur un chemin", "Trouver et corriger la ligne qui a un bug", "Écrire un programme court avec des boucles"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Après les fleuves de France, notre grand tour continue, à pied cette fois. Nous voici dans un petit village. Regardez cette grande tour toute ronde : c'est un château d'eau !",
           "Hello, Kompanions! After the rivers of France, our big tour goes on, on foot this time. Here we are in a little village. Look at that big round tower: it's a water tower!"],
    s1_b: ["Un château d'eau, c'est une grande réserve d'eau, perchée tout en haut. L'eau redescend toute seule dans les tuyaux, jusqu'aux robinets des maisons.",
           "A water tower is a big store of water, perched high up. The water flows down by itself through the pipes, all the way to the taps in the houses."],
    s2_a: ["« Professeur, au secours ! Notre château d'eau est presque vide. Le niveau d'eau baisse, baisse… Demain, plus une goutte au robinet ! »",
           "“Professor, help! Our water tower is almost empty. The water level keeps going down and down… Tomorrow, not a drop from the taps!”"],
    s2_b: ["« Il faut amener l'eau de la rivière jusqu'au château d'eau, avec des tuyaux et des pompes. Mais il y a des fuites partout ! »",
           "“We need to bring water from the river to the water tower, with pipes and pumps. But there are leaks everywhere!”"],
    s3_a: ["L'eau est précieuse : il faut la partager, et ne pas la gaspiller. Kompagnon, nous allons programmer une simulation, avec une variable : le niveau d'eau. Il monte, il baisse…",
           "Water is precious: we must share it, and not waste it. Kompanion, we're going to program a simulation, with a variable: the water level. It goes up, it goes down…"],
    s3_b: ["Et si le niveau est trop bas, alors on remplit ! Quatre défis, et le village aura de l'eau. C'est parti !",
           "And if the level is too low, then we fill up! Four challenges, and the village will have water. Let's go!",
           "L'histoire (dessin animé)", "Scène 3 · la simulation"],
    // Les devinettes
    q1_q: ["Première question : voici le programme qui pose les tuyaux, avec une boucle dans une boucle. Quel chemin fait le Professeur ?",
           "First question: here's the program that lays the pipes, with a loop inside a loop. Which path does the Professor take?"],
    q1_oa: ["Droite, droite, monter, monter, et c'est tout ?", "Right, right, up, up, and that's all?"],
    q1_ob: ["Deux marches : droite, droite, monter, monter, deux fois ?", "Two steps: right, right, up, up, twice?"],
    q1_oc: ["Quatre fois à droite, puis quatre fois monter ?", "Four times right, then four times up?"],
    q1_ha: ["La grande boucle dit : répète deux fois. Tout son contenu se fait deux fois, pas une seule !", "The big loop says: repeat twice. Everything inside it happens twice, not just once!"],
    q1_hc: ["La grande boucle fait tout son contenu dans l'ordre : les pas à droite, puis les pas en haut. Et ensuite, elle recommence.", "The big loop does everything inside it in order: the steps right, then the steps up. And then, it starts again."],
    q1_good: ["Bravo ! Deux pas à droite, deux pas en haut… et la grande boucle répète tout ça deux fois. Un bel escalier de tuyaux !", "Well done! Two steps right, two steps up… and the big loop repeats all that twice. A lovely staircase of pipes!"],
    q2_q: ["Deuxième question : que vaut le niveau d'eau à la fin de ce programme ?", "Second question: what is the water level at the end of this program?"],
    q2_oa: ["Un ?", "One?"],
    q2_ob: ["Sept ?", "Seven?"],
    q2_oc: ["Zéro ?", "Zero?"],
    q2_ha: ["Le programme ne s'arrête pas après la boucle : il reste encore la condition !", "The program doesn't stop after the loop: there's still the condition!"],
    q2_hc: ["Après la boucle, le niveau d'eau vaut un. Un, est-ce plus petit que trois ? Alors on fait le alors, pas le sinon !", "After the loop, the water level is one. Is one smaller than three? So we do the then, not the else!"],
    q2_good: ["Exactement ! Cinq moins deux, moins deux : il reste un. Un est plus petit que trois : on remplit, on ajoute six. Un plus six, sept !", "Exactly! Five minus two, minus two: one is left. One is smaller than three: we fill up, we add six. One plus six, seven!"],
    // Les 3 outils
    def_1: ["Pour notre simulation, nous avons besoin de nos trois outils de programmeurs.", "For our simulation, we need our three programmer's tools."],
    def_2: ["La boucle répète : à chaque tour, l'eau coule un peu plus.", "The loop repeats: on each turn, a little more water flows."],
    def_3: ["La condition choisit : si le niveau est bas, alors on remplit, sinon on continue.", "The condition chooses: if the level is low, then we fill up, else we carry on."],
    def_4: ["Et la variable niveau d'eau garde le niveau, qui monte et qui baisse. Allez, Kompagnon : sauvons le village !", "And the water level variable keeps the level, which goes up and down. Come on, Kompanion: let's save the village!"],
    // L'écran des défis
    hub_0: ["Le château d'eau a quatre étages à remplir. Appuie sur le bouton vert pour le premier défi !", "The water tower has four levels to fill. Press the green button for the first challenge!"],
    hub_1: ["Le premier étage est plein ! Au tour des conditions.", "The first level is full! Now for conditions."],
    hub_2: ["Deux étages pleins ! Au tour des variables.", "Two levels full! Now for variables."],
    hub_3: ["Trois étages pleins ! Dernier défi : la chasse aux bugs.", "Three levels full! Last challenge: the bug hunt."],
    hub_done: ["Le château d'eau est plein ! Appuie sur le bouton pour la dernière mission.", "The water tower is full! Press the button for the last mission."],
    ok_1: ["Bravo ! Le premier étage du château d'eau se remplit.", "Well done! The water tower's first level is filling up."],
    ok_2: ["Bravo ! Le deuxième étage est plein.", "Well done! The second level is full."],
    ok_3: ["Bravo ! Le troisième étage est plein.", "Well done! The third level is full."],
    ok_4: ["Bravo ! Plus aucun bug : le château d'eau est rempli jusqu'en haut !", "Well done! No more bugs: the water tower is full to the top!"],
    // Défi 1
    d1_intro: ["Défi numéro un : les boucles. Le Professeur pose un tuyau de la rivière jusqu'à la pompe. Son programme fait quinze déplacements : beaucoup trop long !",
               "Challenge number one: loops. The Professor is laying a pipe from the river to the pump. His program makes fifteen moves: far too long!"],
    d1_ruleA: ["Trouve le morceau qui se répète : des pas à droite, puis des pas en haut. Remplis les deux petites boucles, puis combien de fois tout le morceau.",
               "Find the chunk that repeats: some steps right, then some steps up. Fill in the two little loops, then how many times the whole chunk."],
    d1_badA: ["Raté ! Regarde le programme trop long : combien de pas à droite avant de monter ? Et combien de fois ce morceau revient-il ?", "Oops! Look at the long program: how many steps right before going up? And how many times does that chunk come back?"],
    d1_goodA: ["Pile poil ! Quinze déplacements en trois lignes !", "Spot on! Fifteen moves in three lines!"],
    d1_introB: ["Deuxième partie : des fuites d'eau coupent le chemin. Le Professeur doit sauter par-dessus, encore et encore.", "Part two: water leaks cut across the path. The Professor has to jump over them, again and again."],
    d1_ruleB: ["Choisis les quatre flèches d'un saut, dans le bon ordre, puis le nombre de sauts.", "Choose the four arrows of one jump, in the right order, then the number of jumps."],
    d1_badB: ["Raté ! Regarde un seul saut au-dessus d'une fuite : quelles quatre flèches le font ? Et combien y a-t-il de fuites ?", "Oops! Look at just one jump over a leak: which four arrows make it? And how many leaks are there?"],
    d1_wall: ["Splash ! Le Professeur a marché dans une fuite. Change les flèches de ta boucle.", "Splash! The Professor stepped into a leak. Change the arrows in your loop."],
    d1_goodB: ["Génial ! Quatre flèches répétées quatre fois : seize déplacements en une seule boucle !", "Brilliant! Four arrows repeated four times: sixteen moves in a single loop!"],
    // Défi 2
    d2_intro: ["Défi numéro deux : les conditions. Le tuyau part avec trois de niveau d'eau, et chaque case en coûte un. Attention : il y a deux conditions, l'une dans l'autre !",
               "Challenge number two: conditions. The pipe starts with three water level, and each square costs one. Careful: there are two conditions, one inside the other!"],
    d2_rule: ["Si le niveau est bas, il faut remplir. Sinon, si une fuite est devant, il faut la réparer. Sinon, on avance. Complète les deux conditions et le nombre de tours : le programme est testé dans les trois tuyaux !",
              "If the level is low, we must fill up. Else, if there's a leak ahead, we must fix it. Else, we move forward. Complete both conditions and the number of turns: the program is tested in all three pipes!"],
    d2_boom: ["Splash ! Le Professeur a avancé dans une fuite. Quand une fuite est devant, que faut-il faire ?", "Splash! The Professor moved into a leak. When there's a leak ahead, what should he do?"],
    d2_stuck: ["Dans un des tuyaux, ça ne marche pas : l'eau manque, ou le Professeur ne s'arrête pas sur le château d'eau. Vérifie tes conditions, et compte bien les tours : chaque pas, chaque réparation et chaque remplissage comptent pour un tour.",
               "In one of the pipes, it doesn't work: the water runs out, or the Professor doesn't stop on the water tower. Check your conditions, and count the turns carefully: each step, each repair and each fill-up counts as one turn."],
    d2_goodA: ["Pile poil ! Huit pas, deux réparations et deux remplissages : il fallait douze tours. Ta simulation marche dans les trois tuyaux !", "Spot on! Eight steps, two repairs and two fill-ups: it needed twelve turns. Your simulation works in all three pipes!"],
    d2_introB: ["Maintenant, c'est toi le robot ! Lis le programme, regarde le niveau d'eau, et dis-moi ce qui se passe.", "Now you're the robot! Read the program, look at the water level, and tell me what happens."],
    d2b_q1: ["Le niveau d'eau vaut deux. Que fait le Professeur ?", "The water level is two. What does the Professor do?"],
    d2b_h1b: ["Deux, est-ce plus petit que trois ? Alors la condition est vraie, ou fausse ?", "Is two smaller than three? So is the condition true, or false?"],
    d2b_h1c: ["La condition est vraie : le Professeur fait ce qui est écrit après alors.", "The condition is true: the Professor does what's written after then."],
    d2b_g1: ["Exactement ! Deux est plus petit que trois : la condition est vraie, le Professeur va remplir à la pompe.", "Exactly! Two is smaller than three: the condition is true, so the Professor goes to fill up at the pump."],
    d2b_q2: ["Le niveau d'eau vaut quatre. Après ce programme, que vaut le niveau d'eau ?", "The water level is four. After this program, what is the water level?"],
    d2b_h2a: ["Attention, il y a encore la condition après la première ligne ! Quatre moins deux, ça fait combien ? Et c'est plus petit que trois ?", "Careful, there's still the condition after the first line! Four minus two makes how much? And is that smaller than three?"],
    d2b_h2c: ["Presque ! Quatre moins deux, deux. Deux est plus petit que trois : il faut aussi ajouter cinq.", "Nearly! Four minus two is two. Two is smaller than three: you also need to add five."],
    d2b_g2: ["Bravo ! Quatre moins deux, deux. C'est bas : on ajoute cinq. Deux plus cinq, sept !", "Well done! Four minus two is two. That's low: we add five. Two plus five, seven!"],
    d2b_q3: ["Le niveau d'eau vaut trois, et la boucle fait trois tours. Combien de fois le Professeur avance-t-il ?", "The water level is three, and the loop makes three turns. How many times does the Professor move forward?"],
    d2b_h3: ["Suis le niveau tour par tour. Tour un : trois, ce n'est pas bas, il avance, et il reste deux. Tour deux : deux, c'est bas…", "Follow the level turn by turn. Turn one: three isn't low, so he moves forward, and two is left. Turn two: two is low…"],
    d2b_g3: ["Bravo ! Tour un, il avance. Tour deux, il remplit. Tour trois, il avance. Deux fois !", "Well done! Turn one, he moves forward. Turn two, he fills up. Turn three, he moves forward. Twice!"],
    o_v2: ["Deux", "Two", "Défi 2 · Le capteur (conditions)", "o_v2"],
    o_v7: ["Sept", "Seven", "Défi 2 · Le capteur (conditions)", "o_v7"],
    o_n3: ["Trois fois", "Three times", "Défi 2 · Le capteur (conditions)", "o_n3"],
    o_station: ["Remplir à la pompe", "Fill up at the pump"],
    o_laser: ["Réparer la fuite", "Fix the leak"],
    o_av: ["Avancer", "Move forward"],
    // Défi 3
    d3_intro: ["Défi numéro trois : les variables. Suis la boîte niveau d'eau dans la simulation du château d'eau.", "Challenge number three: variables. Follow the water level box through the water tower simulation."],
    d3_rule: ["Mettre remplace le nombre, ajouter le change. Et attention : la condition peut faire remonter le niveau ! Que vaut le niveau d'eau à la fin ?",
              "Set replaces the number, add changes it. And careful: the condition can make the level go back up! What is the water level at the end?"],
    d3_q2: ["Deuxième simulation : la condition est dans la boucle. Elle est vérifiée à chaque tour ! Que vaut le niveau d'eau à la fin ?", "Second simulation: the condition is inside the loop. It's checked on every turn! What is the water level at the end?"],
    d3_q3: ["Dernière simulation : le niveau monte, puis baisse, puis monte… Que vaut le niveau d'eau à la fin ?", "Last simulation: the level goes up, then down, then up… What is the water level at the end?"],
    d3_hint: ["Presque ! Suis le programme ligne par ligne avec moi, et regarde la boîte niveau d'eau.", "Almost! Follow the program line by line with me, and watch the water level box."],
    d3_introB: ["Maintenant, amène l'eau jusqu'au château d'eau. Le tuyau part avec cinq de niveau d'eau, et chaque case en coûte un.", "Now, bring the water to the water tower. The pipe starts with five water level, and each square costs one."],
    d3_ruleB: ["Deux pompes ajoutent cinq chacune, et des fuites bloquent certaines cases. Trouve le bon chemin, puis lance l'eau.", "Two pumps add five each, and leaks block some squares. Find the right path, then let the water flow."],
    d3_panne: ["Plus une goutte ! Le niveau d'eau est tombé à zéro. Il faut passer par les deux pompes.", "Not a drop left! The water level dropped to zero. You need to go through both pumps."],
    d3_out: ["Oups ! Le Professeur est sorti de la carte. Change tes flèches.", "Oops! The Professor went off the map. Change your arrows."],
    d3_ast: ["Attention ! Une fuite bloque le chemin. Contourne-la !", "Careful! A leak is blocking the way. Go around it!"],
    d3_miss: ["Le Professeur ne s'est pas arrêté sur le château d'eau. Corrige ton programme.", "The Professor didn't stop on the water tower. Fix your program."],
    d3_goodB: ["Pile poil ! Tu as géré le niveau d'eau comme un vrai fontainier.", "Spot on! You managed the water level like a real water engineer."],
    // Défi 4
    d4_intro: ["Dernier défi : trois simulations ont un bug. Lance chaque programme, regarde le niveau d'eau, puis touche la ligne qui a le bug.", "Last challenge: three simulations have a bug. Run each program, watch the water level, then tap the line with the bug."],
    d4_b1: ["Simulation numéro un : l'eau doit arriver au château d'eau sans manquer. Appuie sur Lancer.", "Simulation number one: the water must reach the water tower without running out. Press Run."],
    d4_b2: ["Simulation numéro deux : quand le niveau est bas, il faut remplir. Appuie sur Lancer, et regarde bien la boîte niveau d'eau.", "Simulation number two: when the level is low, we must fill up. Press Run, and watch the water level box carefully."],
    d4_b3: ["Simulation numéro trois : remplir quand c'est bas, réparer les fuites, sinon avancer. Appuie sur Lancer.", "Simulation number three: fill up when it's low, fix the leaks, else move forward. Press Run."],
    d4_ok1: ["Pile poil ! Huit cases à parcourir : il fallait huit de niveau d'eau au départ.", "Spot on! Eight squares to travel: it needed eight water level at the start."],
    d4_ok2: ["Bravo ! Remplir, c'est ajouter cinq, pas enlever cinq. Le niveau remonte enfin !", "Well done! Filling up means adding five, not taking five away. The level finally goes back up!"],
    d4_ok3: ["Génial ! Quand une fuite est devant, on la répare. Sinon, on avance !", "Brilliant! When there's a leak ahead, we fix it. Else, we move forward!"],
    d4_short: ["Le Professeur s'est arrêté avant le château d'eau. Quelle ligne a le bug ? Touche-la.", "The Professor stopped before the water tower. Which line has the bug? Tap it."],
    d4_far: ["Le Professeur a dépassé le château d'eau ! Quelle ligne a le bug ? Touche-la.", "The Professor went past the water tower! Which line has the bug? Tap it."],
    d4_boom: ["Splash ! Le Professeur a marché dans une fuite. Quelle ligne a le bug ? Touche-la.", "Splash! The Professor walked into a leak. Which line has the bug? Tap it."],
    d4_stuck: ["Le Professeur répare dans le vide, et n'avance jamais !", "The Professor keeps fixing nothing, and never moves forward!"],
    d4_panne: ["Plus une goutte ! Le niveau d'eau est tombé à zéro avant le château d'eau. Quelle ligne a le bug ? Touche-la.", "Not a drop left! The water level dropped to zero before the water tower. Which line has the bug? Tap it."],
    // Le défi final
    t_1: ["Le château d'eau est plein ! Dernière mission : amener l'eau de la rivière jusqu'au château d'eau, à travers tout le village. Mais des fuites sont cachées sous la terre.",
          "The water tower is full! Last mission: bring the water from the river to the water tower, right across the village. But some leaks are hidden underground."],
    t_2: ["Allume le détecteur de fuites pour les voir !", "Switch on the leak detector to see them!"],
    t_radar: ["Bip… bip… bip… Le détecteur cherche les fuites…", "Beep… beep… beep… The detector is looking for leaks…"],
    t_code: ["Voilà les fuites ! Écris le programme jusqu'au château d'eau. Cinq lignes maximum, et treize de niveau d'eau : passe par la pompe !",
             "There are the leaks! Write the program to get to the water tower. Five lines maximum, and thirteen water level: go through the pump!"],
    t_full: ["Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.", "Five lines is the maximum! Use loops to write it shorter."],
    t_out: ["Oups ! Le Professeur est sorti de la carte. Corrige ton programme.", "Oops! The Professor went off the map. Fix your program."],
    t_ast: ["Bip bip bip ! Le détecteur a trouvé une fuite juste devant : le Professeur s'arrête net. Change ton programme pour la contourner !", "Beep beep beep! The detector found a leak right in front: the Professor stops dead. Change your program to go around it!"],
    t_panne: ["Plus une goutte ! Le niveau d'eau est tombé à zéro. As-tu rempli à la pompe ?", "Not a drop left! The water level dropped to zero. Did you fill up at the pump?"],
    t_miss: ["Le Professeur s'est arrêté, mais pas sur le château d'eau. Corrige ton programme.", "The Professor stopped, but not on the water tower. Fix your program."],
    t_win: ["Pile poil ! L'eau arrive au château d'eau !", "Spot on! The water reaches the water tower!"],
    t_final: ["Écoute, Kompagnon : les robinets coulent dans tout le village ! Merci ! Et souviens-toi : l'eau est précieuse. On ferme le robinet quand on se brosse les dents !",
              "Listen, Kompanion: the taps are running all over the village! Thank you! And remember: water is precious. We turn off the tap while we brush our teeth!"],
    end_p: ["Bravo, Kompagnon ! Grâce à ta simulation, le village a de l'eau !", "Well done, Kompanion! Thanks to your simulation, the village has water!"],
    // Écran : les blocs de code
    ui_c_var: ["niveau d'eau", "water level"],
    ui_c_low: ["niveau d'eau < 3", "water level < 3"],
    ui_c_laser: ["réparer la fuite", "fix the leak"],
    ui_c_ast: ["fuite devant", "leak ahead"],
    ui_c_station: ["remplir à la pompe", "fill up at the pump"],
    ui_c_etoile: ["nuage devant", "cloud ahead"],
    // Écran
    ui_pts: ["KodXP", "KodXP"],
    ui_title: ["Le château\nd'eau", "The water\ntower"],
    ui_i_msg: ["MESSAGE DE LA MAIRE DU VILLAGE", "MESSAGE FROM THE VILLAGE MAYOR"],
    ui_i_prog: ["LA SIMULATION DU CHÂTEAU D'EAU", "THE WATER TOWER SIMULATION"],
    ui_i_niveau: ["NIVEAU D'EAU", "WATER LEVEL", "Écran · l'histoire", "Étiquette jauge du château d'eau"],
    ui_q_h1: ["LES TUYAUX (1/2)", "THE PIPES (1/2)"],
    ui_q_h2: ["LE NIVEAU D'EAU (2/2)", "THE WATER LEVEL (2/2)"],
    ui_tools_h: ["LES 3 OUTILS DE LA SIMULATION", "THE 3 SIMULATION TOOLS"],
    ui_t1_d: ["**Répéter** un groupe d'instructions, même une autre boucle.", "**Repeat** a group of instructions, even another loop."],
    ui_t2_d: ["**Si** le niveau est bas **alors** remplir, **sinon** avancer.", "**If** the level is low **then** fill up, **else** move forward."],
    ui_tools_btn: ["Sauver le village", "Save the village"],
    ui_hub_h: ["LE CHÂTEAU D'EAU", "THE WATER TOWER"],
    ui_hub_note: ["Chaque défi réussi remplit un étage.", "Each challenge you pass fills a level."],
    ui_lv1: ["Boucles", "Loops"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Variables", "Variables"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Les boucles", "Challenge 1 · Loops"],
    ui_d1_s: ["Les tuyaux, puis les fuites", "The pipes, then the leaks"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Remplir, réparer ou avancer", "Fill up, fix or move forward"],
    ui_d3_t: ["Défi 3 · Les variables", "Challenge 3 · Variables"],
    ui_d3_s: ["Le niveau d'eau et les pompes", "The water level and the pumps"],
    ui_d4_t: ["Défi 4 · Le débogage", "Challenge 4 · Debugging"],
    ui_d4_s: ["Trois simulations à corriger", "Three simulations to fix"],
    ui_done_btn: ["Amener l'eau au village", "Bring water to the village"],
    ui_d1_h: ["DÉFI 1 · LES TUYAUX", "CHALLENGE 1 · THE PIPES"],
    ui_d1_long: ["Le programme trop long (15 déplacements)", "The program that's too long (15 moves)"],
    ui_d1_loops: ["Ton programme avec une boucle dans une boucle", "Your program with a loop inside a loop"],
    ui_d1_hB: ["DÉFI 1 · LES FUITES", "CHALLENGE 1 · THE LEAKS"],
    ui_d2_h: ["DÉFI 2 · LES CONDITIONS", "CHALLENGE 2 · CONDITIONS"],
    ui_d2_prog: ["La simulation (testée dans les 3 tuyaux)", "The simulation (tested in the 3 pipes)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI LE ROBOT", "CHALLENGE 2 · YOU'RE THE ROBOT"],
    ui_d3_h: ["DÉFI 3 · LES VARIABLES", "CHALLENGE 3 · VARIABLES"],
    ui_d3_q: ["Que vaut niveau d'eau à la fin ?", "What is water level at the end?"],
    ui_d3_hB: ["DÉFI 3 · JUSQU'AU CHÂTEAU D'EAU", "CHALLENGE 3 · TO THE WATER TOWER"],
    ui_d3_rules: ["Les règles du tuyau", "The pipe's rules"],
    ui_d3_r1: ["à chaque case : ajouter -1 à niveau d'eau", "on each square: add -1 to water level"],
    ui_d3_r2: ["si le Professeur est sur une pompe : ajouter 5 à niveau d'eau (une fois par pompe)", "if the Professor is on a pump: add 5 to water level (once per pump)"],
    ui_d3_r3: ["si niveau d'eau = 0 : plus une goutte !", "if water level = 0: not a drop left!"],
    ui_d4_h: ["DÉFI 4 · LE DÉBOGAGE", "CHALLENGE 4 · DEBUGGING"],
    ui_d4_bug: ["Simulation", "Simulation"],
    ui_s4_h: ["DE LA RIVIÈRE AU CHÂTEAU D'EAU", "FROM THE RIVER TO THE WATER TOWER"],
    ui_s4_radar: ["Allumer le détecteur", "Switch on the detector"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_s4_run: ["Lancer l'eau", "Let the water flow"],
    ui_b_q1: ["Question 1 : les tuyaux", "Question 1: the pipes"],
    ui_b_q2: ["Question 2 : le niveau d'eau", "Question 2: the water level"],
    ui_b_d1: ["Défi 1 : les boucles", "Challenge 1: loops"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : les variables", "Challenge 3: variables"],
    ui_b_d4: ["Défi 4 : le débogage", "Challenge 4: debugging"],
    ui_b_trip: ["L'eau au village", "Water for the village"],
    ui_b_tries: ["Essais pour amener l'eau", "Tries to bring the water"],
    ui_pl_ceinture: ["Les fuites", "The leaks"],
    ui_pl_jupiter: ["Le château d'eau", "The water tower"],
  },
})
/* @@CODE */
/* icônes pixel de la KeyQuest */
PIX.chateau = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="1" width="10" height="6" fill="#d8d0c0" stroke="#120a2e" stroke-width="1"/><rect x="4" y="3" width="8" height="3" fill="#4fa8ff"/><rect x="6" y="7" width="4" height="8" fill="#b8b0a0" stroke="#120a2e" stroke-width="1"/><rect x="7" y="9" width="2" height="2" fill="#120a2e"/><rect x="4" y="14" width="8" height="1.5" fill="#8a8aa8"/></svg>`;
PIX.goutte = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 1l2 4 2 3v3l-1 2-2 1H7l-2-1-1-2V8l2-3z" fill="#4fa8ff" stroke="#120a2e" stroke-width="1"/><rect x="6" y="8" width="1.5" height="3" fill="#bfe6ff"/></svg>`;
PIX.fuite = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="6" width="6" height="4" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><rect x="10" y="6" width="6" height="4" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><path d="M7 3l1 2 1-2M6 7h4M7 10l-2 4M9 10l2 4M8 10v5" stroke="#4fa8ff" stroke-width="1.4"/></svg>`;
PIX.cle = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 2h4v2h-2v2h2v-2h2v4l-2 2h-1l-4 4-2-2 4-4v-1l-2-2z" fill="#cfc6ff" stroke="#120a2e" stroke-width="1"/></svg>`;
PIX.pompe = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="4" y="4" width="7" height="11" fill="#ff5a4a" stroke="#120a2e" stroke-width="1"/><rect x="5" y="6" width="5" height="3" fill="#4fa8ff" stroke="#120a2e" stroke-width=".8"/><path d="M11 6h3v4" stroke="#120a2e" stroke-width="1.5" fill="none"/><rect x="6" y="1" width="3" height="3" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><text x="7.5" y="13.5" font-size="4" font-family="monospace" text-anchor="middle" fill="#fff">+5</text></svg>`;
PIX.riviere = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="0" width="16" height="16" fill="#2a6fd6"/><path d="M1 4h4l2 2h4l2-2h2M1 10h3l2 2h4l2-2h3" stroke="#bfe6ff" stroke-width="1.2" fill="none"/></svg>`;

/* le château d'eau de l'écran des défis : 4 étages qui se remplissent */
function chateauSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <g stroke="#120a2e" stroke-width="3">
      <rect x="20" y="14" width="130" height="122" fill="#d8d0c0"/>
      <rect x="62" y="136" width="46" height="80" fill="#b8b0a0"/>
      <rect x="40" y="212" width="90" height="12" fill="#8a8aa8"/>
      <rect x="30" y="106" width="110" height="24" fill="${C(0)}"/>
      <rect x="30" y="80" width="110" height="24" fill="${C(1)}"/>
      <rect x="30" y="54" width="110" height="24" fill="${C(2)}"/>
      <rect x="30" y="28" width="110" height="24" fill="${C(3)}"/>
    </g>
    <rect x="76" y="160" width="18" height="24" fill="#120a2e"/>
    ${done >= 4 ? '<text x="85" y="46" font-family="Press Start 2P, monospace" font-size="9" fill="#120a2e" text-anchor="middle">' + (LANG === 'en' ? 'FULL!' : 'PLEIN !') + '</text>' : ''}`);
}
/* décor : le ciel du jour, l'herbe, le village et son château d'eau */
const village = (put, ground, niveau) => {
  put(`<div class="actor" style="left:0;top:0;width:100%;height:100%;background:#7ec8ff"></div>`);
  put(ground('#4f8a3a', '#6aa84a'));
  put(`<span class="actor" style="left:66%;top:8%;width:20%">${PIX.chateau}</span>`);
  if (niveau != null) put(`<div class="actor" style="left:70%;top:5%;width:12%;text-align:center"><span class="tiny" style="color:#120a2e">${UE('ui_i_niveau')} : ${niveau}</span></div>`);
  [[10,52],[22,56],[34,52]].forEach(([x,y]) => put(`<div class="actor" style="left:${x}%;top:${y}%;width:8%;height:12%;background:#f4e4c4;border:3px solid #120a2e;box-shadow:inset 0 -40% 0 #e0c870"></div>`));
};
const CFG = {
  skin: {sprite:'tete', obstacle:'fuite', laneStart:'riviere', laneGoal:'chateau', cell:'grass', laser:'cle', station:'pompe', goal1:'pompe', goal3:'chateau'},
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear(''); village(put, ground);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-12%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '44%'; beep(500, 100);
        await wait(1000, my); p.classList.add('bob');
        await talk('s1_a', my);
        const g = put(`<span class="actor pop" style="left:74%;top:44%;width:4%">${PIX.goutte}</span>`);
        await wait(100, my); g.style.top = '58%'; beep(900, 60);
        await talk('s1_b', my);
      },
      async my => {
        clear(''); village(put, ground, 1);
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:44%;top:22%;width:14%">`);
        const box = put(`<div class="screenbox pop" style="left:4%;top:6%;width:38%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_msg')}</div>
          <img src="${A.tete}" alt="La maire du village" style="width:24%;filter:hue-rotate(160deg)"></div>`);
        beep(900, 80); setTimeout(() => beep(700, 120), 150);
        await talk('s2_a', my);
        [[18,72],[30,78],[52,74]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop shake" style="left:${x}%;top:${y}%;width:6%">${PIX.fuite}</span>`); buzz(); }, i*400));
        await talk('s2_b', my);
      },
      async my => {
        clear('sky lab');
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:4%;top:8%;width:12%">`);
        const box = put(`<div class="screenbox pop" style="left:24%;top:8%;width:66%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_prog')}</div>
          <div class="lvl" style="font-family:var(--f-pixel);font-size:clamp(16px,3vw,34px);color:var(--yellow);padding:4% 0">${UE('ui_i_niveau')} : 3</div></div>`);
        await talk('s3_a', my);
        const lv = $('.lvl', box);
        for (const v of [2, 1, 6, 5]){ lv.textContent = UE('ui_i_niveau') + ' : ' + v; beep(300 + v*80, 90); await wait(500, my); }
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear(''); village(put, ground, 6); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:44%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'rep', n:2, body:[{t:'rep', n:2, body:[{t:'mv', d:'R'}]}, {t:'rep', n:2, body:[{t:'mv', d:'U'}]}]}])); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:() => miniBoard(5, 5, {start:[0,4], path:['R','R','U','U'], who:A.tete, grass:true})},
        {id:'q1_ob', pic:() => miniBoard(5, 5, {start:[0,4], path:['R','R','U','U','R','R','U','U'], who:A.tete, grass:true})},
        {id:'q1_oc', pic:() => miniBoard(5, 5, {start:[0,4], path:['R','R','R','R','U','U','U','U'], who:A.tete, grass:true})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:5}, {t:'rep', n:2, body:[{t:'add', n:-2}]}, {t:'if', c:'low', then:[{t:'add', n:6}], els:[{t:'add', n:-1}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">1</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">7</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">0</span>`}]},
  ],
  hub: {svg: chateauSvg},
  d1: {
    A: {W:10, H:7, start:[0,6], goal:[9,0], long:['R','R','R','U','U','R','R','R','U','U','R','R','R','U','U'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'rep', nSlot:'b', body:[{t:'mv', d:'R'}]}, {t:'rep', nSlot:'c', body:[{t:'mv', d:'U'}]}]}],
        types:{b:'num', c:'num', a:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:9, H:4, start:[0,3], goal:[8,3], walls:['1,3','3,3','5,3','7,3','2,1','6,1'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}, {t:'slot', slot:'b4', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', b4:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:9, goal:8, asts:[2,6], ms:220, goalImg:'chateau'}, {len:9, goal:8, asts:[4,5], ms:220, goalImg:'chateau'}, {len:9, goal:8, asts:[1,7], ms:220, goalImg:'chateau'}],
    tpl: [{t:'set', n:3}, {t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c1', then:[{t:'add', n:5}], els:[{t:'if', cSlot:'c2', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}]}],
    types: {c1:'cond', c2:'cond', n:'num'}, choices: {cond:['low','ast','rien'], num:[10,11,12,13,14]},
    items: [
      {q:'d2b_q1', prog:[{t:'if', c:'low', then:[{t:'station'}], els:[{t:'av'}]}], fuel:2, opts:[{id:'o_station', pic:'station'},{id:'o_av', pic:'av'},{id:'o_rien', pic:'rien'}], correct:0, hints:[null, 'd2b_h1b', 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'add', n:-2}, {t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'av'}]}], fuel:4, opts:[{id:'o_v2', n:2},{id:'o_v7', n:7},{id:'o_v5', n:5}], correct:1, hints:['d2b_h2c', null, 'd2b_h2a'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:3, body:[{t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'av'}, {t:'add', n:-1}]}]}], fuel:3, scene:{len:4, asts:[]}, opts:[{id:'o_n1', n:1},{id:'o_n2', n:2},{id:'o_n3', n:3}], correct:1, hints:['d2b_h3', null, 'd2b_h3'], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:8}, {t:'rep', n:3, body:[{t:'add', n:-2}]}, {t:'if', c:'low', then:[{t:'add', n:10}], els:[{t:'add', n:1}]}], ans:12},
      {prog:[{t:'set', n:4}, {t:'rep', n:3, body:[{t:'add', n:-2}, {t:'if', c:'low', then:[{t:'add', n:5}]}]}], ans:3},
      {prog:[{t:'set', n:0}, {t:'rep', n:4, body:[{t:'if', c:'low', then:[{t:'add', n:4}], els:[{t:'add', n:-3}]}]}], ans:2},
    ],
    B: {W:9, H:6, start:[0,5], goal:[8,0], stations:[[3,4],[6,2]], rocks:[[1,3],[2,4],[5,3],[7,1],[4,1],[6,4]], fuel:5, maxp:20, startImg:'riviere'},
  },
  d4: [
    {say:'d4_b1', W:{len:9, goal:8, asts:[3,6], goalImg:'chateau'}, prog:[{t:'set', n:5}, {t:'rep', n:10, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[0],
      fixes:[{patch:{n:8}}, {patch:{n:6}}, {patch:{n:3}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:9, goal:8, asts:[], goalImg:'chateau'}, prog:[{t:'set', n:3}, {t:'rep', n:10, body:[{t:'if', c:'low', then:[{t:'add', n:-5}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[1,'body',0,'then',0],
      fixes:[{patch:{n:5}}, {patch:{n:-1}}, {patch:{n:1}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:9, goal:8, asts:[2,5], goalImg:'chateau'}, prog:[{t:'set', n:3}, {t:'rep', n:12, body:[{t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'if', c:'rien', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}]}], path:[1,'body',0,'els',0],
      fixes:[{patch:{c:'ast'}}, {patch:{c:'etoile'}}, {patch:{c:'low'}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[0,6], goal:[10,0], fuel:13, maxLines:5, maxBody:3, stations:[[5,3]], startImg:'riviere', goalImg:'chateau',
    asts:['1,6','3,5','0,3','3,1','4,5','6,4','8,2','9,4','10,3','2,1','7,5','9,2','4,0']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};
